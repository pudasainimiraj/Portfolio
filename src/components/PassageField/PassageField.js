import React, { useEffect } from 'react';
import styled, { useTheme } from 'styled-components';

import { useCanvas } from '../../hooks/useCanvas';
import { GROUPS, makePoints } from '../../lib/passages.mjs';

const Canvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;

  /* On one column the points stay behind the name and the introduction. */
  @media ${(props) => props.theme.breakpoints.lg} {
    height: 440px;
  }
`;

const SMALL = 700;
const REACH = 120;

// The part of the way to its target that a point goes in one frame, for any frame rate. A still
// frame (`ms` 0) shows the end of the way.
const share = (ms, rate) => (ms === 0 ? 1 : 1 - Math.exp(-ms * rate));

// The scene keeps its state outside of React, because it changes in each frame.
const createField = () => {
  let width = 0;
  let height = 0;
  let points = [];
  // Set by the component: the colour, the lit group, the places of the three answers, the box
  // of the text and the pointer. All places are in pixels of the canvas.
  const input = { colour: '', lit: -1, answers: [], text: null, pointer: null };
  const answers = [0, 1, 2].map(() => ({ x: 0, y: 0, size: 0 }));

  const move = (point, seconds, ms) => {
    let x = point.x * width + Math.sin(seconds * point.pace + point.phase) * 7;
    let y = point.y * height + Math.cos(seconds * point.pace * 0.8 + point.phase) * 7;
    if (input.pointer) {
      const dx = x - input.pointer.x;
      const dy = y - input.pointer.y;
      const distance = Math.hypot(dx, dy) || 1;
      if (distance < REACH) {
        const push = ((REACH - distance) / REACH) * 34;
        x += (dx / distance) * push;
        y += (dy / distance) * push;
      }
    }
    const part = share(ms, 0.0012 + point.pace * 0.003);
    point.px += (x - point.px) * part;
    point.py += (y - point.py) * part;
  };

  const dots = (context, colour, alpha, size, test) => {
    context.fillStyle = colour;
    context.globalAlpha = alpha;
    context.beginPath();
    points.forEach((point) => {
      if (test(point)) context.rect(point.px - size / 2, point.py - size / 2, size, size);
    });
    context.fill();
  };

  return {
    input,
    resize(w, h) {
      if (points.length === 0 || w < SMALL !== width < SMALL) points = makePoints(w < SMALL ? 3 : 1);
      width = w;
      height = h;
      points.forEach((point) => {
        if (point.px !== undefined) return;
        // The index starts as noise and settles into its groups.
        point.px = ((point.phase * 97) % 1) * width;
        point.py = ((point.pace * 89) % 1) * height;
      });
    },
    draw(context, ms, now) {
      context.clearRect(0, 0, width, height);
      points.forEach((point) => move(point, now / 1000, ms));

      const { text, lit, colour, ink } = input;
      const behind = ({ px, py }) => text && px > text.left && px < text.right && py > text.top && py < text.bottom;
      const quiet = lit === -1 ? 1 : 0.55;
      dots(context, ink, 0.5 * quiet, 2, (point) => point.group !== lit && !behind(point));
      dots(context, ink, 0.14 * quiet, 2, (point) => point.group !== lit && behind(point));
      if (lit !== -1) {
        dots(context, colour, 1, 2.6, (point) => point.group === lit && !behind(point));
        dots(context, colour, 0.35, 2.6, (point) => point.group === lit && behind(point));
      }

      // The three passages of the answer leave their group and go to their results.
      const group = GROUPS[lit];
      context.globalAlpha = 1;
      context.fillStyle = colour;
      answers.forEach((answer, i) => {
        const target = input.answers[i];
        if (!group || !target) {
          answer.size = 0;
          return;
        }
        if (answer.size === 0) Object.assign(answer, { x: group.x * width, y: group.y * height, size: 1 });
        const part = share(ms, 0.0045 - i * 0.0008);
        answer.x += (target.x - answer.x) * part;
        answer.y += (target.y - answer.y) * part;
        answer.size += (6 - answer.size) * part;
        context.beginPath();
        context.arc(answer.x, answer.y, answer.size, 0, Math.PI * 2);
        context.fill();
      });
    },
  };
};

// The 1,978 passages of the evaluation index behind the first screen. `asked` is the recorded
// question that the visitor picked. `area` is the hero, for the pointer and for the places of
// the text and of the results.
const PassageField = ({ asked, area }) => {
  const { canvas, scene, redraw } = useCanvas(createField);
  const { colors } = useTheme();

  useEffect(() => {
    const element = area.current;
    const { input } = scene.current;
    input.colour = colors.accent1;
    input.ink = colors.textStrong;
    const search = element.querySelector('[data-live]');
    const measure = () => {
      const origin = canvas.current.getBoundingClientRect();
      const text = element.querySelector('[data-text]').getBoundingClientRect();
      input.text = {
        left: text.left - origin.left,
        right: text.right - origin.left,
        top: text.top - origin.top,
        bottom: text.bottom - origin.top,
      };
      const panel = search.getBoundingClientRect();
      input.answers = [...element.querySelectorAll('[data-passage]')].map((passage) => ({
        x: panel.left - origin.left - 22,
        y: passage.getBoundingClientRect().top - origin.top + 28,
      }));
      input.lit = asked ? GROUPS.findIndex((group) => group.repo === asked.repo) : -1;
      redraw.current();
    };
    // The results change the height of the search box, so their places are known after the resize.
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    observer.observe(search);
    measure();

    const onMove = (event) => {
      if (event.pointerType === 'touch') return;
      const origin = canvas.current.getBoundingClientRect();
      input.pointer = { x: event.clientX - origin.left, y: event.clientY - origin.top };
    };
    const onLeave = () => {
      input.pointer = null;
    };
    element.addEventListener('pointermove', onMove);
    element.addEventListener('pointerleave', onLeave);
    return () => {
      observer.disconnect();
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerleave', onLeave);
    };
  }, [area, asked, canvas, colors, redraw, scene]);

  return <Canvas ref={canvas} aria-hidden="true" />;
};

export default PassageField;
