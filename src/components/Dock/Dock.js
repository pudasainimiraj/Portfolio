import React from 'react';
import { FiBriefcase, FiCpu, FiFolder, FiMail } from 'react-icons/fi';

import { sections } from '../../constants/constants';
import { Bar, Item } from './DockStyles';

const ICONS = { projects: FiFolder, skills: FiCpu, experience: FiBriefcase, contact: FiMail };

// The section links at the bottom edge of a phone, where the header has no room for them.
const Dock = ({ active }) => (
  <Bar aria-label="Sections on this page">
    {sections.map(({ id, name }) => {
      const Icon = ICONS[id];
      return (
        <Item key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
          <Icon size={20} aria-hidden="true" />
          {name}
        </Item>
      );
    })}
  </Bar>
);

export default Dock;
