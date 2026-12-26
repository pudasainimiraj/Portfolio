import styled, { keyframes } from 'styled-components';

// On a wide screen the time runs from left to right, on a phone from top to bottom.
const phone = (props) => props.theme.breakpoints.md;

export const Frame = styled.div`
  margin-bottom: 5rem;

  @media ${phone} {
    display: grid;
    grid-template-columns: 44px repeat(2, minmax(0, 1fr));
    gap: 0 12px;
    margin-bottom: 3rem;
  }
`;

export const Lane = styled.div`
  display: grid;
  grid-template-columns: 5rem minmax(0, 1fr);
  align-items: center;
  margin-bottom: 0.5rem;

  @media ${phone} {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 32px 480px;
    margin: 0;
  }
`;

export const LaneName = styled.p`
  font-weight: 600;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Track = styled.ol`
  position: relative;
  height: 3.5rem;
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

export const Bar = styled.a`
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--start);
  /* Two bars that follow each other keep a small gap. */
  width: calc(var(--long) - 2px);
  display: flex;
  align-items: center;
  padding: 0 1rem;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.line};
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.25;
  overflow-wrap: anywhere;
  color: ${(props) => props.theme.colors.textStrong};
  transition: background 0.2s ease, color 0.2s ease;

  &[data-open] {
    border-radius: 8px 0 0 8px;
    background: ${(props) => props.theme.colors.accent1};
    color: ${(props) => props.theme.colors.background1};
  }

  /* The arrow says that this entry goes on. */
  &[data-open]::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 100%;
    width: 14px;
    background: inherit;
    clip-path: polygon(0 0, 100% 50%, 0 100%);
  }

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.textStrong};
      color: ${(props) => props.theme.colors.background1};
    }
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
    padding: 0 10px;
    font-size: 0.875rem;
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
    white-space: normal;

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

export const Years = styled.div`
  position: relative;
  height: 1.5rem;
  margin: 0.25rem 14px 0 5rem;

  @media ${phone} {
    grid-row: 1;
    grid-column: 1;
    height: 480px;
    margin: 32px 0 0;
  }
`;

export const Year = styled.span`
  position: absolute;
  left: var(--start);
  font-size: 0.9375rem;
  line-height: 1.5rem;
  font-variant-numeric: tabular-nums;
  color: ${(props) => props.theme.colors.textMuted};

  @media ${phone} {
    top: var(--start);
    left: 0;
    line-height: 1;
  }
`;
