import styled from 'styled-components';

export const Bar = styled.nav`
  display: none;

  @media ${(props) => props.theme.breakpoints.md} {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 10;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
    background: ${(props) => props.theme.colors.surface};
  }
`;

export const Item = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: ${(props) => props.theme.dock};
  padding: 0;
  border: 0;
  background: none;
  font-family: inherit;
  /* Larger browser text grows until the five names touch. */
  font-size: min(0.75rem, 3.75vw);
  line-height: 1;
  font-weight: 500;
  color: ${(props) => props.theme.colors.textMuted};
  transition: color 0.2s ease;

  svg {
    transition: transform 0.25s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  &[aria-current] {
    color: ${(props) => props.theme.colors.accent1};

    svg {
      transform: translateY(-2px) scale(1.15);
    }
  }

  &:focus-visible {
    outline-offset: -4px;
  }
`;
