import React from 'react';
import styled from 'styled-components';

import evaluation from '../../data/evaluation.json';
import { spokes } from '../../lib/emblem.mjs';

const Figure = styled.svg`
  display: block;
  width: 100%;
  overflow: visible;
  stroke: ${(props) => props.theme.colors.textSubtle};
  stroke-width: 1.5;
  stroke-linecap: round;

  /* The same shapes and colours as in the threshold figure. */
  [data-result] {
    stroke: none;
  }

  [data-result='right'] {
    fill: ${(props) => props.theme.colors.right};
  }

  [data-result='miss'] {
    fill: ${(props) => props.theme.colors.miss};
  }

  [data-result='none'] {
    fill: ${(props) => props.theme.colors.surface};
    stroke: ${(props) => props.theme.colors.textStrong};
  }
`;

const DOT = 'M-5,0a5,5 0 1,0 10,0a5,5 0 1,0 -10,0';
const ENDS = { right: DOT, miss: 'M0,-6L6,0L0,6L-6,0z', none: DOT };

// The mark of the site, made of the 25 evaluation questions: the length of a spoke is the score,
// and its end is the outcome. It is in the exported page, so no script draws it.
const Emblem = () => (
  <Figure viewBox="-100 -100 200 200" aria-hidden="true">
    {spokes(evaluation.questions, 24, 93).map(({ id, from, to, result }) => (
      <React.Fragment key={id}>
        <path d={`M${from}L${to}`} />
        <path d={ENDS[result]} data-result={result} transform={`translate(${to})`} />
      </React.Fragment>
    ))}
  </Figure>
);

// The same mark for a small size: one colour and no ends.
export const EmblemMark = () => (
  <svg viewBox="-100 -100 200 200" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="8" aria-hidden="true">
    <path d={spokes(evaluation.questions, 34, 100).map(({ from, to }) => `M${from}L${to}`).join('')} />
  </svg>
);

export default Emblem;
