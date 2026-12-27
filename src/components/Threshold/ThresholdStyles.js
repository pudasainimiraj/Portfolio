import styled, { css, keyframes } from 'styled-components';

// In a wide window the three results stand beside the plot, so that the visitor sees them change
// while the line moves.
export const Figure = styled.div`
  @media ${(props) => props.theme.breakpoints.wide} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 15rem;
    column-gap: 2.5rem;

    > * {
      grid-column: 1;
    }
  }
`;

export const Heading = styled.h4`
  font-size: 1.25rem;
  line-height: 1.3;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Intro = styled.p`
  max-width: 90ch;
  margin-top: 4px;
  color: ${(props) => props.theme.colors.textMuted};
`;

export const Legend = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  margin: 16px 0;
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.text};

  li {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  @media ${(props) => props.theme.breakpoints.wide} {
    margin: 4px 0 0;
  }
`;

// The outcome has a shape and a colour: a dot, a diamond or an open ring.
const shape = css`
  &::before {
    content: '';
    display: block;
    width: 12px;
    height: 12px;
  }

  &[data-result='right']::before {
    border-radius: 50%;
    background: ${(props) => props.theme.colors.right};
  }

  &[data-result='miss']::before {
    width: 10px;
    height: 10px;
    transform: rotate(45deg);
    background: ${(props) => props.theme.colors.miss};
  }

  &[data-result='none']::before {
    border: 2px solid ${(props) => props.theme.colors.textStrong};
    border-radius: 50%;
  }
`;

export const Key = styled.span`
  ${shape}
`;

export const Plot = styled.div`
  position: relative;
  /* Room for half a mark and half a slider thumb at each end. */
  margin: 0 12px;
  padding-top: 8px;
`;

export const Refused = styled.div`
  position: absolute;
  top: 0;
  bottom: 28px;
  left: -12px;
  width: calc(var(--line) + 12px);
  border-radius: 8px 0 0 8px;
  background: ${(props) => props.theme.colors.background1};
`;

export const RowLabel = styled.p`
  position: relative;
  margin: 8px 0;
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.textMuted};
`;

export const Row = styled.div`
  position: relative;

  /* Each row draws its own part of the line, so the line never crosses a row label. */
  &::before {
    content: '';
    position: absolute;
    top: -4px;
    bottom: -8px;
    left: var(--line);
    width: 2px;
    margin-left: -1px;
    background: ${(props) => props.theme.colors.accent1};
  }
`;

const pop = keyframes`
  from {
    opacity: 0;
    transform: translate(-50%, -24px);
  }
`;

export const Mark = styled.button`
  position: absolute;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  transform: translateX(-50%);
  transition: opacity 0.2s ease;
  ${shape}

  /* The target is larger than the mark. */
  &::after {
    content: '';
    position: absolute;
    inset: -5px;
  }

  &[data-off] {
    opacity: 0.35;
  }

  &[data-shown]::before {
    outline: 2px solid ${(props) => props.theme.colors.textStrong};
    outline-offset: 2px;
  }

  [data-phase='wait'] & {
    opacity: 0;
  }

  [data-phase='play'] & {
    animation: ${pop} 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) calc(var(--i) * 25ms) backwards;
  }
`;

const thumb = css`
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: 50%;
  background: ${(props) => props.theme.colors.accent1};
  cursor: grab;
`;

const track = css`
  height: 4px;
  border-radius: 2px;
  background: ${(props) => props.theme.colors.fillHover};
`;

export const Slider = styled.input`
  position: relative;
  display: block;
  width: calc(100% + 24px);
  height: 44px;
  margin: 8px -12px 0;
  background: none;
  appearance: none;

  &::-webkit-slider-runnable-track {
    ${track}
  }

  &::-moz-range-track {
    ${track}
  }

  &::-webkit-slider-thumb {
    ${thumb}
    margin-top: -10px;
    appearance: none;
  }

  &::-moz-range-thumb {
    ${thumb}
  }
`;

export const Axis = styled.div`
  position: relative;
  height: 20px;
`;

export const Tick = styled.span`
  position: absolute;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
  color: ${(props) => props.theme.colors.textMuted};
  transform: translateX(-50%);
`;

// The height of the longest text at each width, so that nothing below it moves.
export const Readout = styled.p`
  min-height: 3.2em;
  margin-top: 12px;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.text};

  span {
    color: ${(props) => props.theme.colors.textMuted};
  }

  @media screen and (min-width: 1536px) {
    min-height: 1.6em;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    min-height: 6.4em;
  }

  @media screen and (max-width: 350px) {
    min-height: 8em;
  }
`;

// The three presets and the table share a line where there is room.
export const Tools = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 24px;
  margin-top: 8px;
`;

export const Presets = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Preset = styled.button`
  min-height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.fill};
  font-family: ${(props) => props.theme.fonts.main};
  font-size: 0.9375rem;
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  transition: background 0.2s ease;

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.fillHover};
    }
  }

  &[aria-pressed='true'] {
    background: ${(props) => props.theme.colors.accent1};
    color: ${(props) => props.theme.colors.background1};
  }
`;

export const Counters = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 24px;

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  @media ${(props) => props.theme.breakpoints.wide} {
    grid-area: 1 / 2 / span 6 / auto;
    grid-template-columns: 1fr;
    align-content: center;
    gap: 1.25rem;
    margin: 0;
  }
`;

export const Counter = styled.li`
  line-height: 1.4;
  color: ${(props) => props.theme.colors.textMuted};

  strong {
    display: block;
    margin-bottom: 4px;
    font-family: ${(props) => props.theme.fonts.title};
    font-size: 2.5rem;
    line-height: 1;
    color: ${(props) => props.theme.colors.textStrong};
  }
`;

export const Table = styled.details`
  /* The open table needs the full width. */
  &[open] {
    flex: 0 0 100%;
    min-width: 0;
  }

  summary {
    display: inline-block;
    padding: 10px 0;
    font-weight: 600;
    color: ${(props) => props.theme.colors.text};
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
  }

  div {
    overflow-x: auto;
  }

  table {
    width: 100%;
    min-width: 640px;
    border-collapse: collapse;
    font-size: 0.875rem;
    text-align: left;
  }

  th,
  td {
    padding: 8px 16px 8px 0;
    vertical-align: top;
    color: ${(props) => props.theme.colors.textMuted};
  }

  th {
    color: ${(props) => props.theme.colors.textStrong};
  }

  td:nth-child(3) {
    font-variant-numeric: tabular-nums;
  }
`;

export const Source = styled.p`
  max-width: 65ch;
  margin-top: 8px;
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.textMuted};

  a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  @media ${(props) => props.theme.breakpoints.wide} {
    max-width: none;
    margin-top: 0;
  }
`;
