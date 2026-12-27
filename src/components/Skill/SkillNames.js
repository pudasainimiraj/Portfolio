import React from 'react';
import styled from 'styled-components';

import { useSkill } from './SkillContext';

// One line of text and no pills, because a pill on this page is always a button.
const Names = styled.ul`
  display: flex;
  flex-wrap: wrap;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textMuted};

  li {
    transition: color 0.3s ease;
  }

  li:not(:last-child)::after {
    content: ',';
    margin-right: 0.4em;
  }

  li[data-lit] {
    color: ${(props) => props.theme.colors.accent1};
  }
`;

// The technologies of one project or role. The selected skill lights up.
const SkillNames = ({ items }) => {
  const [skill] = useSkill();

  return (
    <Names aria-label="Stack">
      {items.map((item) => (
        <li key={item} data-lit={item === skill || undefined}>
          {item}
        </li>
      ))}
    </Names>
  );
};

export default SkillNames;
