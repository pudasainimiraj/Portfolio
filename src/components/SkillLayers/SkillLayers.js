import React, { useRef, useState } from 'react';
import styled from 'styled-components';

import { useEntrance } from '../../hooks/useEntrance';
import { useSkill } from '../Skill/SkillContext';

const Figure = styled.div`
  --unit: 1px;
  --gap: calc(var(--unit) * 92);
  position: relative;
  height: calc(var(--unit) * 420);
  /* The layers are wider than their flat size, and a small screen must not scroll sideways. */
  overflow: hidden;

  &[data-phase='wait'] {
    --gap: calc(var(--unit) * 14);
  }

  @media ${(props) => props.theme.breakpoints.lg} {
    --unit: 0.86px;
  }

  @media ${(props) => props.theme.breakpoints.wide} {
    --unit: 0.066rem;
    grid-column: 1;
    height: calc(var(--unit) * 380);
  }
`;

const Space = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: calc(var(--unit) * 240);
  height: calc(var(--unit) * 184);
  margin: calc(var(--unit) * -92) 0 0 calc(var(--unit) * -120);
  transform: rotateX(56deg) rotateZ(45deg);
  transform-style: preserve-3d;
`;

const Layer = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  /* Room for 20 skills. */
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: calc(var(--unit) * 5);
  padding: calc(var(--unit) * 12);
  border-radius: 14px;
  background: ${(props) => props.theme.colors.surface};
  /* Solid steps to the right and down are the edge of the plate. */
  box-shadow: 1px 1px 0 ${(props) => props.theme.colors.line}, 2px 2px 0 ${(props) => props.theme.colors.line},
    3px 3px 0 ${(props) => props.theme.colors.line}, 4px 4px 0 ${(props) => props.theme.colors.line},
    5px 5px 0 ${(props) => props.theme.colors.line};
  transform: translateZ(calc((var(--level) - 1) * var(--gap) + var(--lift, 0px)));
  transform-style: preserve-3d;
  transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1), background 0.3s ease;

  &[data-lifted] {
    background: ${(props) => props.theme.colors.line};
  }

  /* The layers above the selected skill open up, so that its tile is in view. */
  &[data-above] {
    --lift: calc(var(--unit) * 58);
    transition-duration: 0.45s, 0.3s;
  }
`;

const Tile = styled.span`
  border-radius: 7px;
  background: ${(props) => props.theme.colors.fillHover};
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1), background 0.3s ease;

  &[data-near] {
    background: ${(props) => props.theme.colors.border};
    transform: translateZ(calc(var(--unit) * 8));
  }

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.textStrong};
      transform: translateZ(calc(var(--unit) * 12));
    }
  }

  &[data-on] {
    background: ${(props) => props.theme.colors.accent1};
    transform: translateZ(calc(var(--unit) * 30));
  }
`;

const Name = styled.p`
  position: absolute;
  bottom: 0;
  left: 0;
  font-weight: 600;
  color: ${(props) => props.theme.colors.textStrong};
`;

// The skill groups as plates in space, the first group on top. One tile is one skill. `lifted`
// is the group that the visitor points at. Its plate gets lighter. `near` holds the skills that were used in the same
// places as the selected skill. The skill buttons do the same, so this is a picture only.
const SkillLayers = ({ groups, lifted, near }) => {
  const [skill, setSkill] = useSkill();
  const figure = useRef(null);
  const phase = useEntrance(figure);
  const [pointed, setPointed] = useState('');
  const open = groups.findIndex(({ items }) => items.includes(skill));

  return (
    <Figure ref={figure} data-phase={phase} aria-hidden="true">
      <Space>
        {groups.map(({ group, items }, i) => (
          <Layer
            key={group}
            data-lifted={lifted === group || undefined}
            data-above={i < open || undefined}
            style={{ '--level': groups.length - 1 - i }}
          >
            {items.map((item) => (
              <Tile
                key={item}
                data-tile
                data-on={item === skill || undefined}
                data-near={(item !== skill && near.has(item)) || undefined}
                onPointerEnter={() => setPointed(item)}
                onPointerLeave={() => setPointed('')}
                onClick={() => setSkill(item === skill ? '' : item)}
              />
            ))}
          </Layer>
        ))}
      </Space>
      <Name>{pointed || skill}</Name>
    </Figure>
  );
};

export default SkillLayers;
