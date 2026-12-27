import styled, { keyframes } from 'styled-components';

import { FOLD } from '../../styles/GlobalComponents';

// On a wide screen the time runs from left to right, on a phone from top to bottom. 48em is 768px,
// and more when the visitor set a larger text in the browser, because the names then need the room.
const phone = 'screen and (max-width: 48em)';

export const Frame = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  /* The two lanes keep the same small gap as two bars that follow each other. */
  gap: 2px;

  @media ${phone} {
    grid-template-columns: 44px repeat(2, minmax(0, 1fr));
    gap: 0 12px;
  }
`;

export const Lane = styled.div`
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr);
  align-items: center;

  @media ${phone} {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 32px 400px;
  }
`;

export const LaneName = styled.p`
  font-weight: 600;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Track = styled.ol`
  position: relative;
  height: 3rem;
  /* The arrow of the open entry ends at the margin of the page. */
  margin-right: 14px;

  @media ${phone} {
    height: 100%;
    margin-right: 0;
  }
`;

const pass = keyframes`
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
`;

const passDown = keyframes`
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 0 0); }
`;

export const Bar = styled.button`
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--start);
  /* Two bars that follow each other keep a small gap. */
  width: calc(var(--long) - 2px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 14px;
  border: 0;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.line};
  font-family: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.25;
  text-align: left;
  /* A long name takes two lines in a short bar. */
  overflow-wrap: anywhere;
  color: ${(props) => props.theme.colors.textStrong};
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.textStrong};
      color: ${(props) => props.theme.colors.background1};
    }
  }

  &[data-on] {
    background: ${(props) => props.theme.colors.accent1};
    color: ${(props) => props.theme.colors.background1};
  }

  /* The sign of the folders: this bar opens something. */
  svg {
    flex: none;
    transition: transform ${FOLD};
  }

  &[data-on] svg {
    transform: rotate(135deg);
  }

  /* The arrow says that this entry goes on. */
  &[data-open] {
    border-radius: 8px 0 0 8px;
  }

  &[data-open]::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    /* One pixel lies below the bar, so that no line shows between the two. */
    left: calc(100% - 1px);
    width: 15px;
    background: inherit;
    clip-path: polygon(0 0, 100% 50%, 0 100%);
  }

  [data-phase='wait'] & {
    clip-path: inset(0 100% 0 0);
  }

  /* The bars grow as if the years pass: 1.8 seconds for the full axis. */
  [data-phase='play'] & {
    animation: ${pass} calc(var(--for) * 1.8s) linear calc(var(--from) * 1.8s) backwards;
  }

  [data-phase='play'] &[data-open]::after {
    animation: ${pass} 0.15s linear 1.8s backwards;
  }

  @media ${(props) => props.theme.breakpoints.lg} {
    padding: 0 8px;
    font-size: 0.875rem;

    /* The name needs the full width of a short bar. */
    svg {
      position: absolute;
      top: 6px;
      right: 6px;
      width: 12px;
      height: 12px;
    }
  }

  @media ${phone} {
    top: var(--start);
    right: 0;
    bottom: auto;
    left: 0;
    width: auto;
    height: calc(var(--long) - 2px);
    align-items: flex-start;
    padding: 10px 12px;

    &[data-open] {
      border-radius: 8px 8px 0 0;
    }

    &[data-open]::after {
      top: 100%;
      right: 0;
      bottom: auto;
      left: 0;
      width: auto;
      height: 14px;
      clip-path: polygon(0 0, 100% 0, 50% 100%);
    }

    [data-phase='play'] & {
      animation-name: ${passDown};
    }
  }
`;

// Only a pointer or the Tab key on a bar shows its label. The label lies over the page, above the
// work or below the study, so the lanes keep no space for it. Its shift grows with its place, so it
// never leaves the axis. On a phone the details say the same.
export const Label = styled.div`
  position: absolute;
  z-index: 2;
  left: calc(var(--at) * 1%);
  /* One line, so that it does not reach the text above the card. */
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.75rem;
  width: max-content;
  max-width: 100%;
  padding: 0.375rem 0.875rem;
  border-radius: 10px;
  background: ${(props) => props.theme.colors.textStrong};
  font-size: 0.875rem;
  line-height: 1.4;
  color: ${(props) => props.theme.colors.background1};
  transform: translateX(calc(var(--at) * -1%));
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s ease, visibility 0.15s;

  ${Bar}:focus-visible + & {
    opacity: 1;
    visibility: visible;
  }

  @media (hover: hover) {
    ${Bar}:hover + &,
    &:hover {
      opacity: 1;
      visibility: visible;
    }
  }

  @media ${phone} {
    display: none;
  }

  /* The arrow to the bar. */
  &::after {
    content: '';
    position: absolute;
    left: clamp(14px, calc(var(--at) * 1%), calc(100% - 14px));
    width: 12px;
    height: 7px;
    margin-left: -6px;
    background: inherit;
  }

  &[data-lane='Work'] {
    bottom: calc(100% + 8px);

    &::after {
      top: 100%;
      clip-path: polygon(0 0, 100% 0, 50% 100%);
    }
  }

  &[data-lane='Study'] {
    top: calc(100% + 8px);

    &::after {
      bottom: 100%;
      clip-path: polygon(50% 0, 100% 100%, 0 100%);
    }
  }
`;

export const Years = styled.div`
  position: relative;
  height: 24px;
  margin: 4px 14px 0 4.5rem;

  @media ${phone} {
    grid-row: 1;
    grid-column: 1;
    height: 400px;
    margin: 32px 0 0;
  }
`;

export const Year = styled.span`
  position: absolute;
  left: var(--start);
  font-size: 0.875rem;
  line-height: 24px;
  font-variant-numeric: tabular-nums;
  color: ${(props) => props.theme.colors.textMuted};

  @media ${phone} {
    top: var(--start);
    left: 0;
    line-height: 1;
  }
`;
