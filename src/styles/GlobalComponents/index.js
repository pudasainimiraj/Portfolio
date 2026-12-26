import styled, { css, keyframes } from 'styled-components';

// Shared layout primitives. A section fills the window and fits in it, its content uses the full
// width between two equal margins, and all sizes grow with the text size of the page.

const header = (props) => props.theme.header.desktop;

// The section starts below the header bar, but a link to it shows the full window.
const fullWindow = css`
  min-height: 100vh;
  min-height: 100svh;
  scroll-margin-top: calc(-1 * ${header});

  @media ${(props) => props.theme.breakpoints.md} {
    min-height: 0;
    scroll-margin-top: 0;
  }
`;

export const Section = styled.section`
  ${fullWindow}
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: calc(${header} + min(2.5rem, 4vh)) 0 min(4rem, 5vh);
  background: ${({ band, theme }) => (band ? theme.colors.surface : 'transparent')};

  @media ${(props) => props.theme.breakpoints.md} {
    padding: 3.5rem 0;
  }
`;

export const Container = styled.div`
  width: 100%;
  padding: 0 ${(props) => props.theme.gutter};
`;

// For a screen reader only.
export const Hidden = styled.p`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

// The title with its sentence on the same line, or below it where there is no room.
export const SectionHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.75rem 3rem;
  margin-bottom: 3rem;

  @media ${(props) => props.theme.breakpoints.md} {
    margin-bottom: 2rem;
  }
`;

export const SectionTitle = styled.h2`
  font-size: 4.5rem;
  line-height: 1;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: ${(props) => props.theme.colors.textStrong};

  @media ${(props) => props.theme.breakpoints.md} {
    font-size: 3rem;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    /* "Experience" also fits a small phone with large browser text. */
    font-size: min(2.75rem, 15vw);
  }
`;

export const SectionText = styled.p`
  font-size: 1.125rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textMuted};
`;

const flash = keyframes`
  from {
    outline-color: var(--flash);
  }
`;

// A project or a role that a link inside the page points at shows itself for a moment.
export const arrived = css`
  &:target {
    --flash: ${(props) => props.theme.colors.accent1};
    outline: 2px solid transparent;
    outline-offset: -2px;
    animation: ${flash} 1.8s ease-out;
  }
`;

export const CardTitle = styled.h3`
  font-size: 1.5rem;
  line-height: 1.25;
  font-weight: 700;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Kicker = styled.p`
  font-size: 1rem;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.accent1};
`;

// One quiet line of names. The commas come from CSS, so each name stays one item.
export const ChipList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.125rem 0.375rem;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textMuted};
`;

export const Chip = styled.li`
  transition: color 0.3s ease;

  &:not(:last-child)::after {
    content: ',';
  }

  &[data-lit] {
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent1};
  }
`;

export const ButtonLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 3rem;
  padding: 0 1.75rem;
  border-radius: 999px;
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 1rem;
  font-weight: 600;
  line-height: 1;
  color: ${(props) => props.theme.colors.background1};
  background: ${(props) => props.theme.colors.accent1};
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      transform: scale(1.03);
    }
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 100%;
  }
`;

export const ButtonLinkSecondary = styled(ButtonLink)`
  color: ${(props) => props.theme.colors.textStrong};
  background: ${(props) => props.theme.colors.fill};

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.fillHover};
    }
  }
`;

// A small button. The pressed one of a group is amber.
export const Pill = styled.button`
  min-height: 2.75rem;
  padding: 0 1.125rem;
  border: 0;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.fill};
  font-family: ${(props) => props.theme.fonts.main};
  font-size: 1rem;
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
