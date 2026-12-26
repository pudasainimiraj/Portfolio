import React, { useEffect } from 'react';
import styled, { useTheme } from 'styled-components';

import { useCanvas } from '../../hooks/useCanvas';
import { STEP, flowLines } from '../../lib/flow.mjs';
import { seeded } from '../../lib/random.mjs';

const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
  /* The footer has the same ground as the band, so the lines end softly there. */
  -webkit-mask-image: linear-gradient(#000 85%, transparent);
  mask-image: linear-gradient(#000 85%, transparent);
`;

// The free space around the text, the buttons and the mark, in pixels.
const PAD = 14;
const STREAKS = 4;
// A streak has parts that get weaker to its end.
const PARTS = 4;

const createFlow = () => {
  let width = 0;
  let height = 0;
  let lines = null;
  let still = null;
  let time = 0;
  const random = seeded(25);
  // The streaks of each line: the start and the length in pixels, and the speed in pixels per ms.
  const streaks = [];
  let input = { colour: '', obstacles: [] };

  const place = () => {
    lines = flowLines(width, height, input.obstacles);
    still = new Path2D();
    lines.forEach((line) => line.forEach((y, i) => still[i ? 'lineTo' : 'moveTo'](i * STEP, y)));
    while (streaks.length < lines.length * STREAKS) {
      streaks.push({ start: random(), length: 60 + random() * 110, speed: 0.05 + random() * 0.07 });
    }
  };

  const heightAt = (line, x) => {
    const i = Math.min(Math.floor(x / STEP), line.length - 2);
    return line[i] + (line[i + 1] - line[i]) * (x / STEP - i);
  };

  const trace = (context, line, from, to) => {
    const [start, end] = [Math.max(from, 0), Math.min(to, width)];
    if (start >= end) return;
    context.moveTo(start, heightAt(line, start));
    for (let i = Math.floor(start / STEP) + 1; i * STEP < end; i++) context.lineTo(i * STEP, line[i]);
    context.lineTo(end, heightAt(line, end));
  };

  return {
    resize(w, h) {
      [width, height] = [w, h];
      lines = null;
    },
    arrange(next) {
      input = next;
      lines = null;
    },
    draw(context, ms) {
      if (!width) return;
      if (!lines) place();
      time += ms;
      context.clearRect(0, 0, width, height);
      context.strokeStyle = input.colour;
      context.lineWidth = 1;
      context.globalAlpha = 0.14;
      context.stroke(still);

      context.lineWidth = 1.5;
      for (let part = 0; part < PARTS; part++) {
        context.globalAlpha = 0.6 * (1 - part / PARTS);
        context.beginPath();
        lines.forEach((line, n) => {
          streaks.slice(n * STREAKS, (n + 1) * STREAKS).forEach(({ start, length, speed }) => {
            const head = (start * width + time * speed) % (width + length);
            trace(context, line, head - ((part + 1) * length) / PARTS, head - (part * length) / PARTS);
          });
        });
        context.stroke();
      }
    },
  };
};

const obstacle = ({ offsetLeft, offsetTop, offsetWidth, offsetHeight, dataset }) => {
  const [halfWidth, halfHeight] = [offsetWidth / 2, offsetHeight / 2];
  const round = dataset.around === 'circle' ? halfWidth : 0;
  return { x: offsetLeft + halfWidth, y: offsetTop + halfHeight, halfWidth: halfWidth - round, halfHeight: halfHeight - round, radius: round + PAD };
};

// Lines behind a band. They flow around each element of the band with `data-around`. This is the
// only figure of the page that shows no data.
const FlowField = () => {
  const { canvas, scene, redraw } = useCanvas(createFlow);
  const { colors } = useTheme();

  useEffect(() => {
    const band = canvas.current.parentElement;
    const items = [...band.querySelectorAll('[data-around]')];
    const observer = new ResizeObserver(() => {
      scene.current.arrange({ colour: colors.accent1, obstacles: items.filter((item) => item.offsetWidth).map(obstacle) });
      redraw.current();
    });
    [band, ...items].forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [canvas, colors, redraw, scene]);

  return <Canvas ref={canvas} aria-hidden="true" />;
};

export default FlowField;
