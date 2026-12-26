import React from 'react';
import styled from 'styled-components';

import { split } from '../../lib/marks.mjs';

// The number of the source comes from CSS, so the sentence stays equal for a screen reader, for
// copy and paste, and for the content lock.
const Citation = styled.a`
  counter-increment: citation;
  text-decoration: underline dotted;
  text-decoration-color: ${(props) => props.theme.colors.textSubtle};
  text-underline-offset: 4px;
  transition: color 0.2s ease, text-decoration-color 0.2s ease;

  &::after {
    content: counter(citation);
    margin-left: 2px;
    font-size: 0.7em;
    font-weight: 600;
    vertical-align: super;
    line-height: 0;
    color: ${(props) => props.theme.colors.accent1};
  }

  &[data-lit] {
    color: ${(props) => props.theme.colors.textStrong};
    text-decoration-color: ${(props) => props.theme.colors.accent1};
  }
`;

const MarkedText = ({ text, marks, lit, onLit }) =>
  split(text, marks).map((part) => {
    if (part.href) {
      return (
        <Citation
          key={part.text}
          href={part.href}
          target="_blank"
          rel="noopener noreferrer"
          data-lit={lit === part.href || undefined}
          onPointerEnter={() => onLit(part.href)}
          onPointerLeave={() => onLit('')}
          onFocus={() => onLit(part.href)}
          onBlur={() => onLit('')}
        >
          {part.text}
        </Citation>
      );
    }
    return part.marked ? <strong key={part.text}>{part.text}</strong> : part.text;
  });

export default MarkedText;
