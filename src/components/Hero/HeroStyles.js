import styled, { keyframes } from 'styled-components';

import { ButtonLinkSecondary, Container } from '../../styles/GlobalComponents';

export const HeroSection = styled.section`
  display: flex;
  min-height: 100vh;
  min-height: 100svh;
  padding: calc(${(props) => props.theme.header.desktop} + 1rem) 0 3rem;

  @media ${(props) => props.theme.breakpoints.md} {
    min-height: 0;
    padding: calc(${(props) => props.theme.header.mobile} + 1.75rem) 0 3rem;
  }
`;

// The name stands at the top of the window and the two columns at its end.
export const Front = styled(Container)`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  container-type: inline-size;
`;

// "Miraj Pudasaini" is 6.76em wide at this spacing, and "Pudasaini" is 4.33em. The name fills the
// window on one line, and on a phone on two lines. "cqw" is the width without the margins; the
// "vw" line is for a browser that does not know it. In a low window the name leaves room for the
// text below it.
export const Title = styled.h1`
  width: max-content;
  max-width: 100%;
  white-space: nowrap;
  /* The stem of the "M" stands on the left edge of the text below it. */
  margin: 0 0 0 -0.05em;
  font-size: min(34vh, calc(88vw / 6.72));
  font-size: min(34svh, calc(100cqw / 6.72));
  line-height: 0.95;
  font-weight: 700;
  color: ${(props) => props.theme.colors.textStrong};
  cursor: default;

  @media ${(props) => props.theme.breakpoints.sm} {
    white-space: normal;
    font-size: calc((100vw - 49px) / 4.36);
    font-size: calc(100cqw / 4.36);
  }
`;

export const Word = styled.span`
  display: inline-block;
  white-space: nowrap;
`;

const settle = keyframes`
  from { font-weight: 300; }
`;

export const Letter = styled.span`
  display: inline-block;
  text-align: center;
  transition: font-weight 0.2s ease-out;
  animation: ${settle} 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) calc(var(--i) * 45ms) backwards;
`;

export const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.5rem 5vw;
  align-items: end;

  @media ${(props) => props.theme.breakpoints.lg} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Intro = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
`;

export const Sub = styled.p`
  max-width: 44ch;
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 1.75rem;
  line-height: 1.3;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: ${(props) => props.theme.colors.textStrong};

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.25rem;
  }
`;

export const Body = styled.p`
  max-width: 65ch;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: ${(props) => props.theme.colors.textMuted};
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  width: 100%;
  margin-top: 0.5rem;

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
  }
`;

// The amber button of the first screen is "Search". On a phone it is further down, so this link
// takes the colour there.
export const WorkLink = styled(ButtonLinkSecondary)`
  @media ${(props) => props.theme.breakpoints.sm} {
    &,
    &:hover {
      color: ${(props) => props.theme.colors.background1};
      background: ${(props) => props.theme.colors.accent1};
    }
  }
`;

export const Tertiary = styled.p`
  font-size: 1rem;
  color: ${(props) => props.theme.colors.textMuted};

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    overflow-wrap: anywhere;
    text-decoration: underline;
    text-underline-offset: 4px;

    @media (hover: hover) {
      &:hover {
        color: ${(props) => props.theme.colors.textStrong};
      }
    }
  }
`;
