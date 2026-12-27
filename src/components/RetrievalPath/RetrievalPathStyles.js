import styled, { keyframes } from 'styled-components';

export const Figure = styled.div`
  padding-top: 24px;
`;

export const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
  margin-bottom: 16px;
`;

export const Title = styled.h4`
  font-size: 1.125rem;
  line-height: 1.3;
  font-weight: 700;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Again = styled.button`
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

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

const travel = keyframes`
  0% { offset-distance: 0%; opacity: 0; }
  10%, 90% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
`;

const grow = keyframes`
  from { transform: scaleY(0.15); }
`;

const pop = keyframes`
  from { opacity: 0; transform: scale(0); }
`;

const light = keyframes`
  from { fill: var(--quiet); transform: scale(0.6); }
`;

const draw = keyframes`
  from { stroke-dashoffset: 1; }
`;

const arrive = keyframes`
  from { opacity: 0; transform: translateX(-16px); }
`;

// Every rule without an animation is the finished figure. It is what a visitor sees with reduced
// motion or without script.
export const Scene = styled.div`
  --quiet: ${(props) => props.theme.colors.textSubtle};

  svg {
    display: block;
    width: 100%;
    height: auto;
  }

  svg:last-child {
    display: none;
    max-width: 380px;
    margin: 0 auto;
  }

  @media ${(props) => props.theme.breakpoints.lg} {
    svg:first-child {
      display: none;
    }

    svg:last-child {
      display: block;
    }
  }

  text {
    font-family: ${(props) => props.theme.fonts.main};
    font-size: 14px;
    fill: ${(props) => props.theme.colors.text};
    /* A ring in the colour of the card, so that a line behind a label does not cross its letters. */
    stroke: ${(props) => props.theme.colors.surface};
    stroke-width: 6px;
    paint-order: stroke;
  }

  svg:last-child text {
    font-size: 16px;
  }

  circle,
  rect,
  .passage {
    transform-box: fill-box;
    transform-origin: center;
  }

  .solid {
    fill: ${(props) => props.theme.colors.line};
  }

  .faint {
    fill: ${(props) => props.theme.colors.textSubtle};
  }

  .mark {
    fill: var(--quiet);
  }

  .lit,
  .found,
  .query {
    fill: ${(props) => props.theme.colors.accent1};
  }

  .query {
    stroke: ${(props) => props.theme.colors.textStrong};
    stroke-width: 3;
  }

  .edge,
  .near {
    fill: none;
    stroke-width: 2;
    stroke: ${(props) => props.theme.colors.line};
  }

  .near {
    stroke: ${(props) => props.theme.colors.accent1};
    stroke-dasharray: 1;
  }

  .token {
    fill: ${(props) => props.theme.colors.textStrong};
    opacity: 0;
  }

  .token.lit {
    fill: ${(props) => props.theme.colors.accent1};
  }

  &[data-phase='play'] {
    .token {
      animation: ${travel} var(--long) cubic-bezier(0.45, 0, 0.35, 1) var(--start) backwards;
    }

    .vector rect:not(.solid) {
      animation: ${grow} 0.4s ease-out calc(1s + var(--i) * 25ms) backwards;
    }

    .vector rect.lit {
      animation-delay: calc(2.6s + var(--i) * 25ms);
    }

    .new {
      animation: ${pop} 0.35s cubic-bezier(0.2, 0.7, 0.2, 1) 1.55s backwards;
    }

    .query {
      animation: ${pop} 0.35s cubic-bezier(0.2, 0.7, 0.2, 1) 3.1s backwards;
    }

    .near {
      animation: ${draw} 0.35s ease-out 3.4s backwards;
    }

    .found {
      animation: ${light} 0.3s ease-out 3.6s backwards;
    }

    .passage {
      animation: ${arrive} 0.35s cubic-bezier(0.2, 0.7, 0.2, 1) calc(3.8s + var(--i) * 0.1s) backwards;
    }
  }
`;
