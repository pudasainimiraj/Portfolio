import React, { useEffect, useMemo, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';

import { evidence } from '../../constants/usage';
import { layoutMap } from '../../lib/layout.mjs';
import { mapBoxes } from '../../lib/usage.mjs';
import { useSkill } from '../Skill/SkillContext';

// Below this width a skill is a point, because the names have no room. Both sizes are for text of
// 16 pixels, and they grow with the text.
const SMALL = 940;
const HEIGHT = 620;

const Frame = styled.div`
  position: relative;
`;

const Links = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;

  line {
    stroke: ${(props) => props.theme.colors.fill};
    stroke-width: 1.5;
    transition: stroke 0.2s ease;
  }

  line[data-lit] {
    stroke: ${(props) => props.theme.colors.accent1};
  }
`;

const appear = keyframes`
  from { opacity: 0; transform: translate(-50%, -50%) scale(0.6); }
`;

const Box = styled.a`
  position: absolute;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.line};
  font-family: ${(props) => props.theme.fonts.main};
  font-size: 0.875rem;
  white-space: nowrap;
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  transform: translate(-50%, -50%);
  transition: opacity 0.2s ease, background 0.2s ease, color 0.2s ease;
  animation: ${appear} 0.4s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;

  /* Quiet by colour and not by transparency, so that no line shines through a box. */
  &[data-quiet] {
    background: ${(props) => props.theme.colors.surface};
    color: ${(props) => props.theme.colors.textSubtle};
  }

  &[aria-pressed='true'],
  &[data-focus] {
    background: ${(props) => props.theme.colors.accent1};
    color: ${(props) => props.theme.colors.background1};
  }
`;

const Hub = styled(Box)`
  border-radius: 10px;
  background: ${(props) => props.theme.colors.textStrong};
  font-family: ${(props) => props.theme.fonts.title};
  font-weight: 700;
  color: ${(props) => props.theme.colors.background1};

  &[data-small] {
    font-size: 0.75rem;
  }
`;

// A point of 12 px in a target of 24 px.
const Point = styled(Box)`
  background: none;

  &::before {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${(props) => props.theme.colors.textMuted};
    transition: background 0.2s ease, transform 0.2s ease;
  }

  /* A quiet point is small. Its colour keeps a contrast of 3:1 or more, because it is a button. */
  &[data-quiet]::before {
    background: ${(props) => props.theme.colors.textSubtle};
    transform: scale(0.6);
  }

  &[data-quiet],
  &[aria-pressed='true'],
  &[data-focus] {
    background: none;
  }

  &[aria-pressed='true']::before,
  &[data-focus]::before {
    background: ${(props) => props.theme.colors.accent1};
    transform: scale(1.4);
  }
`;

const Name = styled.p`
  min-height: 1.6em;
  margin-top: 12px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.textStrong};
`;

// The projects and roles as centres, and each skill between the places where it was used. The
// list view of the section gives the same facts as text.
const SkillMap = ({ skills, places }) => {
  const [skill, setSkill] = useSkill();
  const frame = useRef(null);
  const [{ width, scale }, setSize] = useState({ width: 0, scale: 1 });
  const [pointed, setPointed] = useState('');
  const small = width < SMALL * scale;
  const height = Math.round(HEIGHT * scale);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setSize({ width: Math.floor(entry.contentRect.width), scale: parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 })
    );
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  const { hubs, items } = useMemo(() => mapBoxes(skills, places, evidence, small, scale), [skills, places, small, scale]);
  const at = useMemo(() => (width > 0 ? layoutMap(hubs, items, width, height) : null), [hubs, items, width, height]);

  // The point under the pointer comes first, then the selected skill.
  const focus = pointed || (skill && `skill-${skill}`);
  const touches = (item, id) => item.id === id || item.hubs.includes(id);
  const lit = new Set(items.filter((item) => touches(item, focus)).flatMap((item) => (item.id === focus ? [item.id, ...item.hubs] : [item.id, focus])));
  const quiet = (id) => (focus && !lit.has(id)) || undefined;
  const handlers = (id) => ({
    onPointerEnter: () => setPointed(id),
    onPointerLeave: () => setPointed(''),
    onFocus: () => setPointed(id),
    onBlur: () => setPointed(''),
    'data-quiet': quiet(id),
    'data-focus': id === focus || undefined,
  });

  return (
    <>
      <Frame ref={frame} style={{ height }}>
        {at && (
          <>
            <Links aria-hidden="true">
              {items.flatMap((item) =>
                item.hubs.map((hub) => (
                  <line
                    key={`${item.id}-${hub}`}
                    x1={at.get(item.id).x}
                    y1={at.get(item.id).y}
                    x2={at.get(hub).x}
                    y2={at.get(hub).y}
                    data-lit={(focus && (item.id === focus || hub === focus)) || undefined}
                  />
                ))
              )}
            </Links>
            {hubs.map((hub) => (
              <Hub
                key={hub.id}
                href={`#${hub.id}`}
                data-small={small || undefined}
                style={{ left: at.get(hub.id).x, top: at.get(hub.id).y, width: hub.width, height: hub.height }}
                {...handlers(hub.id)}
              >
                {hub.name}
              </Hub>
            ))}
            {items.map((item) => {
              const Item = small ? Point : Box;
              return (
                <Item
                  key={item.id}
                  as="button"
                  type="button"
                  aria-label={`${item.name}, used in ${item.hubs.length === 1 ? 'one place' : `${item.hubs.length} places`}`}
                  aria-pressed={item.name === skill}
                  onClick={() => setSkill(item.name === skill ? '' : item.name)}
                  style={{ left: at.get(item.id).x, top: at.get(item.id).y, width: item.width, height: item.height }}
                  {...handlers(item.id)}
                >
                  {!small && item.name}
                </Item>
              );
            })}
          </>
        )}
      </Frame>
      {small && <Name aria-hidden="true">{(items.find((item) => item.id === focus) || {}).name}</Name>}
    </>
  );
};

export default SkillMap;
