import styled, { keyframes } from 'styled-components';

import { Card, Container, SectionHeader } from '../../styles/GlobalComponents';

// In a wide window the title, the switch and the picture of the layers stand at the left, and the
// three groups at the right. The map needs the full width, so it stands below the title.
export const Layout = styled(Container)`
  @media ${(props) => props.theme.breakpoints.wide} {
    display: grid;
    grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr);
    grid-template-rows: auto auto minmax(0, 1fr);
    column-gap: 5%;

    > * {
      grid-column: 1;
    }

    > [role='radiogroup'] {
      justify-self: start;
    }

    ${SectionHeader} {
      margin-bottom: 20px;
    }
  }
`;

// The picture of the layers above the groups. In a wide window its two parts are cells of the
// layout above.
export const List = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  margin-top: 16px;

  @media ${(props) => props.theme.breakpoints.wide} {
    display: contents;
  }
`;

export const Groups = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media ${(props) => props.theme.breakpoints.wide} {
    grid-area: 1 / 2 / span 3 / auto;
  }
`;

export const MapPlace = styled.div`
  margin-top: 32px;

  @media ${(props) => props.theme.breakpoints.wide} {
    && {
      grid-column: 1 / -1;
    }
  }
`;

export const Group = styled(Card)`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 14px;
`;

export const Items = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const SkillButton = styled.button`
  position: relative;
  min-height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.fill};
  font-family: ${(props) => props.theme.fonts.main};
  font-size: 0.9375rem;
  line-height: 1.2;
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, transform 0.2s cubic-bezier(0.2, 0.7, 0.2, 1);

  /* The target reaches half of the space to the next button. */
  &::after {
    content: '';
    position: absolute;
    inset: -4px;
  }

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.fillHover};
      transform: translateY(-2px);
    }
  }

  &[aria-pressed='true'] {
    background: ${(props) => props.theme.colors.accent1};
    color: ${(props) => props.theme.colors.background1};
  }
`;

const open = keyframes`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
`;

export const Panel = styled.div`
  /* After a jump from the palette, the skills just above the panel are on the screen too. */
  scroll-margin-top: 140px;
  padding: 16px;
  border-radius: 12px;
  background: ${(props) => props.theme.colors.background1};
  animation: ${open} 0.25s cubic-bezier(0.2, 0.7, 0.2, 1);

  p {
    font-weight: 600;
    color: ${(props) => props.theme.colors.textStrong};
  }

  /* The places stand side by side where there is room, so that the panel stays low. */
  ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(15rem, 100%), 1fr));
    gap: 12px 24px;
    margin-top: 12px;
  }

  li {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    font-size: 0.875rem;
    line-height: 1.5;
    color: ${(props) => props.theme.colors.textMuted};
  }

  a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  a:first-child {
    font-size: 1rem;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent1};
  }
`;
