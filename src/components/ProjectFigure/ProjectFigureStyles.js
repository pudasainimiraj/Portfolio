import styled, { keyframes } from 'styled-components';

// The picture of a project on a flat ground. It fills its half of the window to the edge.
export const Stage = styled.figure`
  position: relative;
  display: grid;
  align-content: center;
  justify-items: center;
  padding: ${({ $note }) => ($note ? '6rem 2rem 4.5rem' : '2rem')};
  background: ${({ theme, $ground }) => theme.colors[$ground]};
  color: ${(props) => props.theme.colors.background1};

  @media ${(props) => props.theme.breakpoints.lg} {
    min-height: 36rem;
    padding: 3rem 1rem ${({ $note }) => ($note ? '4.5rem' : '3rem')};
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    min-height: 30rem;
  }
`;

export const Note = styled.figcaption`
  position: absolute;
  bottom: 1.5rem;
  left: 0;
  width: 100%;
  padding: 0 1.5rem;
  font-size: 0.9375rem;
  line-height: 1.4;
  text-align: center;
  text-wrap: balance;
`;

const peek = keyframes`
  45%, 60% { transform: translateY(calc(var(--screen) * -0.68)); }
`;

// The phone is as high as the window allows.
export const Phone = styled.a`
  --screen: min(38rem, 62vh);
  --screen: min(38rem, 62svh);
  display: block;
  box-sizing: content-box;
  width: calc(var(--screen) * 0.536);
  height: var(--screen);
  overflow: hidden;
  border: 0.5rem solid ${(props) => props.theme.colors.background1};
  border-radius: 2.25rem;

  @media ${(props) => props.theme.breakpoints.lg} {
    --screen: min(28rem, 130vw);
  }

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
export const Page = styled.img`
  display: block;
  width: min(100%, 36rem, 66vh);
  width: min(100%, 36rem, 66svh);
  height: auto;
  border: 0.5rem solid ${(props) => props.theme.colors.background1};
  border-radius: 1rem;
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
