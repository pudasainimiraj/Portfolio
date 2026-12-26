import styled from 'styled-components';

import { CardTitle, Container, Pill, SectionHeader, arrived } from '../../styles/GlobalComponents';

const header = (props) => props.theme.header.desktop;
const gutter = (props) => props.theme.gutter;

// The title of the section and the first project share one window.
const OPENING = '5.5rem';

export const Wrap = styled.section`
  scroll-margin-top: calc(-1 * ${header});

  @media ${(props) => props.theme.breakpoints.md} {
    scroll-margin-top: 0;
  }
`;

export const Opening = styled(SectionHeader)`
  height: calc(${header} + ${OPENING});
  align-content: center;
  margin: 0;
  padding: ${header} ${gutter} 0;

  @media ${(props) => props.theme.breakpoints.md} {
    height: auto;
    padding: 3.5rem ${gutter} 0.5rem;
  }
`;

export const Window = styled.article`
  scroll-margin-top: calc(-1 * ${header});

  @media ${(props) => props.theme.breakpoints.lg} {
    scroll-margin-top: 0;
  }

  /* A link to the first project shows the title of the section too. */
  ${Opening} + & {
    scroll-margin-top: ${OPENING};
  }
`;

// The text of a project at the left and its picture at the right, or two projects. Together they
// fill the window. On a tablet and on a phone the picture comes below the text.
export const Split = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  min-height: 100vh;
  min-height: 100svh;

  ${Opening} + ${Window} > & {
    min-height: calc(100vh - ${header} - ${OPENING});
    min-height: calc(100svh - ${header} - ${OPENING});
  }

  @media ${(props) => props.theme.breakpoints.lg} {
    grid-template-columns: minmax(0, 1fr);

    &,
    ${Opening} + ${Window} > & {
      min-height: 0;
    }
  }
`;

export const Side = styled.div`
  scroll-margin-top: calc(-1 * ${header});
  ${arrived}
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: min(1.5rem, 2.4vh);
  padding: calc(${header} + min(1.5rem, 2.5vh)) 4vw min(2.5rem, 4vh) ${gutter};

  /* The title of the section stands above the first project, so the header is not in its way. */
  ${Opening} + ${Window} > ${Split} > & {
    scroll-margin-top: ${OPENING};
    padding-top: 0.5rem;
    padding-bottom: 1.5rem;
  }

  /* Two projects start at the same height, and the second has its own ground. */
  [data-two] > & {
    justify-content: flex-start;
    padding-top: calc(${header} + 13vh);
  }

  & + & {
    padding-right: ${gutter};
    padding-left: ${gutter};
    background: ${(props) => props.theme.colors.surface};
  }

  @media ${(props) => props.theme.breakpoints.lg} {
    scroll-margin-top: 0;

    &,
    [data-two] > &,
    ${Opening} + ${Window} > ${Split} > & {
      padding: 3.5rem ${gutter};
    }
  }

  @media ${(props) => props.theme.breakpoints.md} {
    ${Opening} + ${Window} > ${Split} > & {
      scroll-margin-top: 0;
    }
  }
`;

export const Title = styled(CardTitle)`
  margin-bottom: 0.5rem;
  font-size: min(4rem, 8vh);
  line-height: 1;
  letter-spacing: -0.03em;

  &[data-small] {
    font-size: 2.5rem;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: min(2.75rem, 12vw);

    &[data-small] {
      font-size: 2rem;
    }
  }
`;

// In a low window the text is a little smaller, so that a project still fits in it.
const TEXT = 'clamp(1rem, 2.15vh, 1.125rem)';

export const Description = styled.p`
  max-width: 62ch;
  font-size: ${TEXT};
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textMuted};
`;

export const Metric = styled.p`
  max-width: 62ch;
  font-size: ${TEXT};
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textStrong};

  strong {
    font-weight: 700;
    color: ${(props) => props.theme.colors.accent1};
  }
`;

export const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
`;

// The arrow says that the button opens something below it.
export const Toggle = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  min-height: 3rem;
  padding: 0;
  border: 0;
  background: none;
  font-family: ${(props) => props.theme.fonts.main};
  font-size: 1rem;
  font-weight: 600;
  text-align: left;
  color: ${(props) => props.theme.colors.text};
  text-decoration: underline;
  text-decoration-color: ${(props) => props.theme.colors.textSubtle};
  text-underline-offset: 5px;
  cursor: pointer;
  transition: color 0.2s ease;

  &::after {
    content: '';
    flex: none;
    width: 0.5rem;
    height: 0.5rem;
    margin-top: -0.25rem;
    border: solid currentColor;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
    transition: transform 0.2s ease;
  }

  &[aria-expanded='true']::after {
    transform: translateY(0.25rem) rotate(-135deg);
  }

  @media (hover: hover) {
    &:hover {
      color: ${(props) => props.theme.colors.accent1};
    }
  }
`;

// An open detail fills the window below the header.
export const Panel = styled(Container)`
  min-height: calc(100vh - ${header});
  min-height: calc(100svh - ${header});
  padding-top: 2.5rem;
  padding-bottom: 3.5rem;
  background: ${(props) => props.theme.colors.surface};

  &[hidden] {
    display: none;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    min-height: 0;
    padding-top: 2rem;
  }
`;

export const Close = Pill;

export const PanelHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: min(1.5rem, 2.4vh);
  margin-bottom: 2rem;

  h4 {
    font-size: 2.25rem;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: ${(props) => props.theme.colors.textStrong};
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    align-items: flex-start;
    margin-bottom: 1.5rem;

    h4 {
      font-size: 1.5rem;
    }
  }
`;

// Each claim with the file that proves it.
export const Sources = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
  gap: 2rem 3rem;

  span {
    display: block;
    font-size: 1.125rem;
    line-height: 1.5;
    color: ${(props) => props.theme.colors.textStrong};

    &::first-letter {
      text-transform: uppercase;
    }
  }

  a {
    display: inline-block;
    padding: 0.5rem 0;
    text-decoration: underline;
    text-underline-offset: 4px;
    color: ${(props) => props.theme.colors.accent1};
  }
`;
