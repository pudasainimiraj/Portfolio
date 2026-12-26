import styled, { keyframes } from 'styled-components';

import { ButtonLinkSecondary, Container } from '../../styles/GlobalComponents';

export const HeroSection = styled.section`
  position: relative;
  overflow: hidden;
  padding: 112px 0 64px;

  @media ${(props) => props.theme.breakpoints.md} {
    padding: 98px 0 48px;
  }
`;

// The content stands in front of the passage field.
export const Front = styled(Container)`
  position: relative;
  container-type: inline-size;
`;

// "Miraj Pudasaini" is 6.76em wide at this spacing, and "Pudasaini" is 4.33em. The name fills the
// page column on one line, and on a phone on two lines. "cqw" is the width of the column without
// a scrollbar; the "vw" line is for a browser that does not know it.
export const Title = styled.h1`
  width: max-content;
  max-width: 100%;
  /* The stem of the "M" stands on the left edge of the text below it. */
  margin: 0 0 0 -0.05em;
  font-size: min(160px, calc((100vw - 81px) / 6.8));
  font-size: min(160px, calc(100cqw / 6.8));
  line-height: 0.95;
  font-weight: 700;
  color: ${(props) => props.theme.colors.textStrong};
  cursor: default;

  @media ${(props) => props.theme.breakpoints.sm} {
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
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  gap: 48px 64px;
  align-items: start;
  margin-top: 40px;

  @media ${(props) => props.theme.breakpoints.lg} {
    grid-template-columns: minmax(0, 1fr);
    margin-top: 32px;
  }
`;

export const Intro = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
`;

export const Sub = styled.p`
  max-width: 34ch;
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 1.5rem;
  line-height: 1.35;
  font-weight: 500;
  text-wrap: balance;
  color: ${(props) => props.theme.colors.textStrong};

  @media ${(props) => props.theme.breakpoints.lg} {
    max-width: 48ch;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.25rem;
  }
`;

export const Body = styled.p`
  max-width: 65ch;
  font-size: 1.125rem;
  line-height: 1.7;
  color: ${(props) => props.theme.colors.text};

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.0625rem;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  margin-top: 8px;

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

export const Note = styled.p`
  max-width: 48ch;
  font-size: 0.875rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textMuted};
`;

export const Tertiary = styled.p`
  font-size: 1rem;
  color: ${(props) => props.theme.colors.textMuted};

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-decoration: underline;
    text-underline-offset: 4px;

    @media (hover: hover) {
      &:hover {
        color: ${(props) => props.theme.colors.textStrong};
      }
    }
  }
`;
