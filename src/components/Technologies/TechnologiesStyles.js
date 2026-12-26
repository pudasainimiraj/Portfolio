import styled, { keyframes } from 'styled-components';

// Three groups across the window, one below the other on a phone.
export const Groups = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 3rem 5vw;

  @media ${(props) => props.theme.breakpoints.lg} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Group = styled.div`
  h3 {
    margin-bottom: 1rem;
    color: ${(props) => props.theme.colors.accent1};
  }
`;

// Two names on each line, and three on a tablet.
export const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(10.5rem, 46%), 1fr));
  column-gap: 1.5rem;
`;

export const SkillButton = styled.button`
  display: block;
  width: 100%;
  min-height: min(2.5rem, 4.8vh);
  padding: 0;
  border: 0;
  background: none;
  font-family: ${(props) => props.theme.fonts.main};
  font-size: 1.125rem;
  line-height: 1.3;
  text-align: left;
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  transition: color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      color: ${(props) => props.theme.colors.accent1};
      text-decoration: underline;
      text-underline-offset: 5px;
    }
  }

  &[aria-pressed='true'] {
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent1};
  }

  @media ${(props) => props.theme.breakpoints.lg} {
    min-height: 2.75rem;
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
  scroll-margin-top: 9rem;
  margin-top: 1rem;
  padding: 1.25rem;
  border-radius: 12px;
  background: ${(props) => props.theme.colors.surface};
  animation: ${open} 0.25s cubic-bezier(0.2, 0.7, 0.2, 1);

  p {
    font-weight: 600;
    color: ${(props) => props.theme.colors.textStrong};
  }

  li {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin-top: 0.75rem;
    font-size: 0.9375rem;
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
