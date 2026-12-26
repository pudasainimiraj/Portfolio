import React from 'react';

import { split } from '../../lib/marks.mjs';

// A sentence with its measured figures in bold. The sentence itself stays equal.
const MarkedText = ({ text, marks }) =>
  split(text, marks).map((part) => (part.marked ? <strong key={part.text}>{part.text}</strong> : part.text));

export default MarkedText;
