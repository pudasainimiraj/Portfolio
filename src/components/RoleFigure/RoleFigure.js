import React, { useEffect } from 'react';
import styled, { useTheme } from 'styled-components';

import { useCanvas } from '../../hooks/useCanvas';
import { FORMS, fit, project } from '../../lib/cubes.mjs';

// Out of the flow: the script sets the size of the canvas from its box. If the canvas could also
// push its box, the two would grow without end.
const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
`;

// The time of one move, and the time between two cubes that leave, in ms.
const MOVE = 900;
const WAIT = 5;
const CUBES = FORMS[0].length;
// The part of its place that a cube fills. The gap keeps the cubes apart.
const EDGE = 0.94;

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a, b, t) => a + (b - a) * t;
const mixKeys = (a, b, t) => Object.fromEntries(Object.keys(b).map((key) => [key, mix(a[key], b[key], t)]));

const createCubes = () => {
  let width = 0;
  let height = 0;
  let age = MOVE;
  // The state on the screen, and the state when the last move began.
  let now = null;
  let from = null;
  // Set by the component: the form, and the three tones as { r, g, b }.
  const input = { form: 0, tones: null };

  const face = (context, colour, corners) => {
    const { scale, dx, dy } = now.view;
    context.fillStyle = colour;
    context.beginPath();
    corners.forEach((corner) => {
      const [x, y] = project(corner);
      context.lineTo(x * scale + dx, y * scale + dy);
    });
    context.fill();
  };

  return {
    input,
    resize(w, h) {
      [width, height] = [w, h];
      age = MOVE;
    },
    // Starts the move from the state on the screen to `input.form`.
    start() {
      from = now;
      age = 0;
    },
    draw(context, ms) {
      if (!input.tones || !width) return false;
      age = ms && from ? age + ms : MOVE;
      const form = FORMS[input.form];
      const goal = { view: fit(form, width, height, 12), cubes: form.map(({ x, y, z, tone }) => ({ x, y, z, ...input.tones[tone] })) };
      now =
        age >= MOVE
          ? goal
          : {
              view: mixKeys(from.view, goal.view, ease(age / MOVE)),
              cubes: goal.cubes.map((cube, i) => {
                const t = ease(Math.min(Math.max((age - i * WAIT) / (MOVE - CUBES * WAIT), 0), 1));
                const next = mixKeys(from.cubes[i], cube, t);
                // A cube goes up a little on its way.
                return { ...next, z: next.z + Math.sin(t * Math.PI) * 1.4 };
              }),
            };

      context.clearRect(0, 0, width, height);
      [...now.cubes]
        .sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z))
        .forEach(({ x, y, z, r, g, b }) => {
          const [right, front, top] = [x + EDGE, y + EDGE, z + EDGE];
          const shade = (light) => `rgb(${[r, g, b].map((c) => Math.round(c * light))})`;
          face(context, shade(1), [{ x, y, z: top }, { x: right, y, z: top }, { x: right, y: front, z: top }, { x, y: front, z: top }]);
          face(context, shade(0.72), [{ x, y: front, z: top }, { x: right, y: front, z: top }, { x: right, y: front, z }, { x, y: front, z }]);
          face(context, shade(0.5), [{ x: right, y, z: top }, { x: right, y: front, z: top }, { x: right, y: front, z }, { x: right, y, z }]);
        });
      // At rest there is no work until the next change.
      return age < MOVE;
    },
  };
};

const rgb = (hex) => Object.fromEntries(['r', 'g', 'b'].map((key, i) => [key, parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16)]));

// One figure for the role on the screen. The same 64 cubes take a new form for the next role.
const RoleFigure = ({ form }) => {
  const { canvas, scene, redraw } = useCanvas(createCubes);
  const { colors } = useTheme();

  useEffect(() => {
    const { input, start } = scene.current;
    input.tones = [colors.cube, colors.right, colors.miss].map(rgb);
    if (input.form !== form) start();
    input.form = form;
    redraw.current();
  }, [colors, form, redraw, scene]);

  return <Canvas ref={canvas} aria-hidden="true" />;
};

export default RoleFigure;
