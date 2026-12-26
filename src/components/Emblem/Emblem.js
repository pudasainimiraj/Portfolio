import React from 'react';

import evaluation from '../../data/evaluation.json';
import { spokes } from '../../lib/emblem.mjs';

// The mark of the site, made of the 25 evaluation questions: the length of a spoke is the score.
// It is in the exported page, so no script draws it.
export const EmblemMark = () => (
  <svg viewBox="-100 -100 200 200" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="8" aria-hidden="true">
    <path d={spokes(evaluation.questions, 34, 100).map(({ from, to }) => `M${from}L${to}`).join('')} />
  </svg>
);
