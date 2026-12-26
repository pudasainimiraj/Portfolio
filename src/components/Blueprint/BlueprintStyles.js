import styled from 'styled-components';

export const Wrap = styled.div`
  margin-top: 8px;
`;

export const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
`;

export const Title = styled.h4`
  font-size: 1.125rem;
  line-height: 1.3;
  font-weight: 700;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

export const Passes = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-right: 8px;
`;

export const Pass = styled.button`
  min-height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.fill};
  font-family: ${(props) => props.theme.fonts.main};
  font-size: 0.9375rem;
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;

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

export const Control = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: ${(props) => props.theme.colors.fill};
  color: ${(props) => props.theme.colors.textStrong};
  cursor: pointer;
  transition: background 0.2s ease, transform 0.15s ease;

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.fillHover};
    }
  }

  &:active {
    transform: scale(0.94);
  }
`;

export const Now = styled.p`
  min-height: 3.2em;
  margin-top: 16px;
  font-size: 1.125rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textStrong};

  @media ${(props) => props.theme.breakpoints.sm} {
    min-height: 4.8em;
    font-size: 1.0625rem;
  }
`;

export const Stage = styled.div`
  position: relative;
  margin-top: 16px;
`;

export const Steps = styled.ol`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  /* The line between two rows runs in the row gap and at the right edge. */
  gap: 80px 32px;
  padding-right: 24px;
  counter-reset: step;

  @media ${(props) => props.theme.breakpoints.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: 1fr;
    gap: 32px;
    padding-right: 0;
  }
`;

export const Step = styled.li`
  counter-increment: step;
  font-size: 1rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textMuted};
  transition: color 0.3s ease;

  strong {
    color: ${(props) => props.theme.colors.textStrong};
  }

  [data-live] > &[data-on] {
    color: ${(props) => props.theme.colors.textStrong};
  }

  @media ${(props) => props.theme.breakpoints.md} {
    padding-left: 56px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.0625rem;
  }
`;

export const Marker = styled.button`
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin-bottom: 12px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: ${(props) => props.theme.colors.line};
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 1rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.textStrong};
  cursor: pointer;
  transition: background 0.25s ease, color 0.25s ease, transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);

  &::before {
    content: counter(step);
  }

  /* The marker lights up when the request arrives, not when it leaves. */
  [data-forward] > [data-on] > & {
    transition-delay: 0.6s;
  }

  [data-live] > [data-on] > & {
    background: ${(props) => props.theme.colors.accent1};
    color: ${(props) => props.theme.colors.background1};
    transform: scale(1.15);
  }

  [data-live] > [data-on] > &[data-outcome='refused'] {
    background: ${(props) => props.theme.colors.background1};
    color: ${(props) => props.theme.colors.textStrong};
    box-shadow: inset 0 0 0 2px ${(props) => props.theme.colors.textStrong};

    &::before {
      content: '×';
      font-size: 1.5rem;
    }
  }

  [data-live] > [data-on] > &[data-outcome='passed']::before {
    content: '✓';
    font-size: 1.25rem;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    float: left;
    margin: -6px 0 0 -56px;
  }
`;

export const Lines = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;

  svg {
    display: block;
    overflow: visible;
  }

  path {
    stroke: ${(props) => props.theme.colors.line};
  }

  path + path {
    stroke: ${(props) => props.theme.colors.accent1};
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
  }

  path[data-done] {
    stroke-dashoffset: 0;
    /* The line stays behind the moving point. */
    transition: stroke-dashoffset 0.7s cubic-bezier(0.5, 0, 0.2, 1) 0.05s;
  }
`;

export const Dot = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: ${(props) => props.theme.colors.textStrong};
  opacity: 0;
`;
