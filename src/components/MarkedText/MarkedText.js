import React from 'react';
import styled from 'styled-components';

import { split } from '../../lib/marks.mjs';

// The words are the link, but only the number of the source shows it, so the sentence stays easy
// to read. The number comes from CSS, so the sentence stays equal for a screen reader, for copy
// and paste, and for the content lock.
const Citation = styled.a`
  text-underline-offset: 4px;

  &::after {
    content: attr(data-number);
    margin-left: 2px;
    font-size: 0.7em;
    font-weight: 600;
    vertical-align: super;
    line-height: 0;
    color: ${(props) => props.theme.colors.text};
  }

  &:focus-visible {
    text-decoration: underline;
  }

  @media (hover: hover) {
    &:hover {
      color: ${(props) => props.theme.colors.textStrong};
      text-decoration: underline;
    }
  }
`;

const MarkedText = ({ text, marks }) =>
  split(text, marks).map((part) => {
    if (part.href) {
      return (
        <Citation key={part.text} href={part.href} data-number={part.number} title={`Source: ${part.file}`} target="_blank" rel="noopener noreferrer">
          {part.text}
        </Citation>
      );
    }
    return part.marked ? <strong key={part.text}>{part.text}</strong> : part.text;
  });

export default MarkedText;
