import styled, { keyframes } from 'styled-components';

import { arrived } from '../../styles/GlobalComponents';

const MOVE = '0.5s cubic-bezier(0.2, 0.7, 0.2, 1)';

// Folders that stand one behind the other. The tab of a folder covers the lower edge of the folder
// behind it.
export const Stack = styled.div`
  --tab: 2.75rem;
  --line: 2.5rem;
  /* The script moves the window while a folder opens, so the browser must not do it too. */
  overflow-anchor: none;
`;

// The paper gets lighter from the back of the stack to the front. The place beside a tab belongs to
// the folder behind, so only the tab and the paper take the pointer.
export const Folder = styled.div`
  ${arrived}
  scroll-margin-top: 12px;
  --paper: hsl(221.5deg 39% calc(12.9% + var(--place) * 2.4% + var(--lit, 0%)));
  position: relative;
  pointer-events: none;

  &:not(:first-child) {
    margin-top: calc(-1 * var(--tab));
  }

  @media (hover: hover) {
    &:not([data-open]):hover {
      --lit: 3%;
    }
  }
`;

export const Tab = styled.button`
  display: block;
  min-height: var(--tab);
  /* The five tabs share the width of the stack. */
  margin-left: calc(var(--place) * max(0px, 100% - 17rem) / 4);
  padding: 0 1.5rem;
  border: 0;
  border-radius: 14px 14px 0 0;
  background: var(--paper);
  font: inherit;
  font-size: 1.25rem;
  color: inherit;
  cursor: pointer;
  pointer-events: auto;
  transition: background 0.2s ease;

  /* The visible part of the paper opens a closed folder too. In an open one it is the first line. */
  &::after {
    content: '';
    position: absolute;
    top: var(--tab);
    right: 0;
    bottom: 0;
    left: 0;
  }

  [data-open] &::after {
    bottom: auto;
    height: var(--line);
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    margin-left: calc(var(--place) * max(0px, 100% - 15.5rem) / 4);
    padding: 0 1rem;
    font-size: 1.125rem;
  }
`;

export const Paper = styled.div`
  padding-bottom: calc(var(--tab) + 0.5rem);
  border-radius: 16px;
  background: var(--paper);
  pointer-events: auto;
  transition: background 0.2s ease;

  ${Folder}:first-child > & {
    border-top-left-radius: 0;
  }

  ${Folder}:last-child > & {
    padding-bottom: 1rem;
  }
`;

export const Line = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: var(--line);
  padding: 0.5rem 1.5rem 0;

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 0.5rem 1rem 0;
  }
`;

export const Sign = styled.span`
  flex: none;
  display: grid;
  color: ${(props) => props.theme.colors.accent1};
  transition: transform ${MOVE};

  [data-open] & {
    transform: rotate(135deg);
  }
`;

export const Inside = styled.div`
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows ${MOVE}, visibility 0s 0.5s;

  [data-open] & {
    grid-template-rows: 1fr;
    visibility: visible;
    transition-delay: 0s;
  }
`;

export const Clip = styled.div`
  min-height: 0;
  overflow: hidden;
`;

const pop = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px);
  }
`;

// In a wide window an open folder is as high as the window, so the visitor sees one project.
export const Room = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem 1.5rem 0.5rem;

  [data-open] & {
    animation: ${pop} 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) 0.1s backwards;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 0.75rem 1rem 0.5rem;
  }

  @media ${(props) => props.theme.breakpoints.wide} {
    min-height: calc(100vh - ${(props) => props.theme.header.desktop} - 9rem);
  }
`;

export const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 2rem;
`;

export const Place = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;

  &[hidden] {
    display: none;
  }
`;

// The project text with its picture at the right, or above the picture where the window is small.
export const Overview = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem 4rem;
  align-items: center;

  @media ${(props) => props.theme.breakpoints.wide} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

// About 75 letters in a line.
export const Description = styled.p`
  max-width: 56ch;
  font-size: 1.25rem;
  line-height: 1.7;
  text-wrap: pretty;
  color: ${(props) => props.theme.colors.text};

  @media ${(props) => props.theme.breakpoints.lg} {
    font-size: 1.125rem;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.0625rem;
  }
`;

export const Picture = styled.div`
  display: grid;
  justify-items: center;
`;

export const Metric = styled.p`
  max-width: 60ch;
  font-size: clamp(1.5rem, 1.9vw, 2.25rem);
  line-height: 1.75;
  text-wrap: balance;
  color: ${(props) => props.theme.colors.textStrong};

  strong {
    font-family: ${(props) => props.theme.fonts.title};
    font-size: 1.7em;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
    color: ${(props) => props.theme.colors.accent1};
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.125rem;
  }
`;

// The technologies at the left, and the files that prove the text at the right.
export const Work = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem 4rem;
  align-items: start;

  @media ${(props) => props.theme.breakpoints.wide} {
    grid-template-columns: minmax(0, 0.7fr) minmax(0, 1fr);
  }

  h4 {
    margin-bottom: 0.75rem;
    font-size: 1.125rem;
    line-height: 1.3;
    color: ${(props) => props.theme.colors.textStrong};
  }

  ul {
    margin-bottom: 1.5rem;
    font-size: 1.0625rem;
  }
`;

// The numbers are those of the footnotes in the text.
export const Proofs = styled.ol`
  counter-reset: proof;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.625rem;
  color: ${(props) => props.theme.colors.textMuted};

  li {
    counter-increment: proof;
    position: relative;
    padding-left: 1.75rem;

    &::before {
      content: counter(proof);
      position: absolute;
      left: 0;
      font-weight: 600;
      color: ${(props) => props.theme.colors.text};
    }
  }

  a {
    display: block;
    width: fit-content;
    overflow-wrap: anywhere;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent1};
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;
