import React from 'react';

import { Chip, ChipList } from '../../styles/GlobalComponents';
import { useSkill } from './SkillContext';

// The technologies of one project or role. The selected skill lights up.
const SkillChips = ({ items }) => {
  const [skill] = useSkill();

  return (
    <ChipList aria-label="Stack">
      {items.map((item) => (
        <Chip key={item} data-lit={item === skill || undefined}>
          {item}
        </Chip>
      ))}
    </ChipList>
  );
};

export default SkillChips;
