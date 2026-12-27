import styled, { keyframes } from 'styled-components';

const peek = keyframes`
  45%, 60% { transform: translateY(-300px); }
`;

export const Phone = styled.a`
  /* As high as an open folder allows. */
  --screen: clamp(440px, calc(100vh - 380px), 640px);
  display: block;
  box-sizing: content-box;
  width: calc(var(--screen) * 0.536);
  max-width: calc(100% - 16px);
  height: var(--screen);
  overflow: hidden;
  border: 8px solid ${(props) => props.theme.colors.line};
  border-radius: 34px;

  img {
    display: block;
    width: 100%;
    height: auto;
    transition: transform 1.2s cubic-bezier(0.3, 0, 0.2, 1);
  }

  @media (prefers-reduced-motion: no-preference) {
    &[data-phase='play'] img {
      animation: ${peek} 4.6s cubic-bezier(0.4, 0, 0.3, 1) 0.4s;
    }

    &:hover img,
    &:focus-visible img {
      transform: translateY(calc(-100% + var(--screen)));
      transition: transform 9s cubic-bezier(0.35, 0.1, 0.5, 1);
      animation: none;
    }
  }
`;

// A page of an app on a computer, in the frame of the phone.
export const Page = styled.figure`
  /* A high picture must leave room for the rest of its folder. */
  width: min(100%, 27rem, 48vh);

  &[data-wide] {
    width: min(100%, 44rem, 80vh);
  }

  img {
    display: block;
    width: 100%;
    height: auto;
    border: 8px solid ${(props) => props.theme.colors.line};
    border-radius: 16px;
  }
`;

const travel = keyframes`
  0% { offset-distance: 0%; opacity: 0; }
  12%, 92% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
`;

const fill = keyframes`
  from { opacity: 0.15; }
`;

const read = keyframes`
  from { opacity: 0.2; }
  40% { fill: var(--accent); opacity: 1; }
`;

// The rules without an animation are the finished figure.
export const Scene = styled.div`
  --accent: ${(props) => props.theme.colors.accent1};
  width: 100%;
  max-width: 44rem;

  svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }

  .route {
    fill: none;
    stroke: ${(props) => props.theme.colors.line};
    stroke-width: 1.5;
  }

  .solid {
    fill: ${(props) => props.theme.colors.line};
  }

  .station,
  .task,
  .tweet {
    fill: ${(props) => props.theme.colors.textSubtle};
  }

  .cell {
    fill: ${(props) => props.theme.colors.accent1};
  }

  .record {
    fill: ${(props) => props.theme.colors.accent1};
    opacity: 0;
  }

  &[data-phase='play'] {
    .record {
      animation: ${travel} 1.6s cubic-bezier(0.45, 0, 0.35, 1) calc(var(--i) * 0.16s) backwards;
    }

    .cell {
      animation: ${fill} 0.3s ease-out calc(1.4s + var(--i) * 0.085s) backwards;
    }

    .tweet {
      animation: ${read} 0.6s ease-out calc(var(--i) * 0.035s) backwards;
    }
  }
`;

export const Stations = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr) minmax(0, 1.2fr) minmax(0, 1.1fr);
  gap: 8px;
  margin-top: 12px;
  font-size: 0.875rem;
  line-height: 1.35;
  color: ${(props) => props.theme.colors.textMuted};

  /* Four names stand below the drawing, also on a phone. */
  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr) minmax(0, 1.15fr) minmax(0, 1.2fr);
    gap: 6px;
    font-size: 0.8125rem;
  }

  @media screen and (max-width: 360px) {
    font-size: 0.75rem;
    gap: 4px;
  }

  span:nth-child(2) {
    text-align: center;
  }

  span:nth-child(3) {
    text-align: center;
  }

  span:nth-child(4) {
    text-align: right;
  }
`;

export const Caption = styled.p`
  margin-top: 12px;
  font-size: 0.875rem;
  line-height: 1.35;
  color: ${(props) => props.theme.colors.textMuted};
`;
