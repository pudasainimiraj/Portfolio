import styled, { keyframes } from 'styled-components';

// The picture of the layers beside the groups, or above them on a phone.
export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 420px) minmax(0, 1fr);
  gap: 32px 64px;
  align-items: start;

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Views = styled.div`
  display: inline-flex;
  margin-bottom: 32px;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.surface};

  label {
    cursor: pointer;
  }

  input {
    position: absolute;
    opacity: 0;
  }

  span {
    display: block;
    padding: 0 20px;
    border-radius: 999px;
    line-height: 44px;
    transition: background 0.2s ease, color 0.2s ease;
  }

  input:checked + span {
    background: ${(props) => props.theme.colors.fillHover};
    color: ${(props) => props.theme.colors.textStrong};
  }

  input:focus-visible + span {
    outline: 2px solid ${(props) => props.theme.colors.accent1};
    outline-offset: 2px;
  }
`;

export const Groups = styled.div`
  display: flex;
  flex-direction: column;
  gap: 36px;
`;

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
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
  /* After a jump from the palette, the selected skill above the panel is on the screen too. */
  scroll-margin-top: 140px;
  padding: 16px;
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
    margin-top: 12px;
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
