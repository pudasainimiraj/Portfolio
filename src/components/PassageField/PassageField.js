import React from 'react';
import styled from 'styled-components';

import { projectFigures } from '../../constants/constants';
import { useCanvas } from '../../hooks/useCanvas';
import { GROUPS, makePoints } from '../../lib/passages.mjs';
import theme from '../../themes/default';

const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
`;

const Name = styled.p`
  position: absolute;
  font-family: ${(props) => props.theme.fonts.title};
  font-size: min(1.125rem, 5vw);
  font-weight: 700;
  line-height: 1.3;
  white-space: nowrap;
  transform: translateX(-50%);
`;

const SMALL = 700;
// The index starts as noise and settles into its groups in this time, in ms. Then it stands still.
const SETTLE = 2200;

const createField = () => {
  let width = 0;
  let height = 0;
  let points = [];
  let age = 0;

  return {
    resize(w, h) {
      if (points.length === 0 || w < SMALL !== width < SMALL) points = makePoints(w < SMALL ? 3 : 1);
      width = w;
      height = h;
    },
    draw(context, ms) {
      age = ms === 0 ? 1 : Math.min(age + ms / SETTLE, 1);
      const way = 1 - (1 - age) ** 4;
      const size = Math.max(3, width / 280);
      context.clearRect(0, 0, width, height);
      context.fillStyle = theme.colors.background1;
      context.beginPath();
      points.forEach(({ x, y, from }) => {
        context.rect((from.x + (x - from.x) * way) * width, (from.y + (y - from.y) * way) * height, size, size);
      });
      context.fill();
      return age < 1;
    },
  };
};

// The passages of the evaluation index, one point for each, in four groups with their true sizes.
const PassageField = () => {
  const { canvas } = useCanvas(createField);

  return (
    <>
      <Canvas ref={canvas} role="img" aria-label={projectFigures.passages} />
      {GROUPS.map(({ repo, passages, x, y, spreadY }) => (
        <Name key={repo} style={{ left: `${x * 100}%`, top: `${(y + spreadY * 2.7) * 100}%` }}>
          {repo} {passages.toLocaleString('en-GB')}
        </Name>
      ))}
    </>
  );
};

export default PassageField;
