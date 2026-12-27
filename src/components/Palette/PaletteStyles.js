import styled, { keyframes } from 'styled-components';

const open = keyframes`
  from {
    opacity: 0;
    transform: translateY(-12px) scale(0.98);
  }
`;

export const Dialog = styled.dialog`
  width: min(600px, calc(100vw - 32px));
  max-width: none;
  margin: 12vh auto auto;
  padding: 0;
  border: 0;
  border-radius: 16px;
  background: ${(props) => props.theme.colors.surface};
  box-shadow: 0 24px 80px rgba(16, 45, 35, 0.3);
  color: ${(props) => props.theme.colors.text};
  animation: ${open} 0.2s cubic-bezier(0.2, 0.7, 0.2, 1);

  &::backdrop {
    background: rgba(16, 45, 35, 0.5);
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    margin-top: 16px;
  }
`;

// Fills the dialog, so that a click on the dialog itself is a click outside of the content.
export const Box = styled.div`
  padding: 8px;
`;

export const Field = styled.input`
  width: 100%;
  height: 52px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: ${(props) => props.theme.colors.background1};
  font-family: ${(props) => props.theme.fonts.main};
  font-size: 1.125rem;
  color: ${(props) => props.theme.colors.textStrong};

  &::placeholder {
    color: ${(props) => props.theme.colors.textMuted};
  }

  &:focus-visible {
    outline-offset: -2px;
    border-radius: 10px;
  }
`;

export const List = styled.div`
  max-height: min(440px, 50vh);
  margin-top: 8px;
  overflow-y: auto;
  overscroll-behavior: contain;
`;

export const Option = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 48px;
  padding: 8px 16px;
  border-radius: 10px;
  line-height: 1.35;

  small {
    flex: none;
    font-size: 0.875rem;
    color: ${(props) => props.theme.colors.textMuted};
  }

  &[aria-selected='true'] {
    background: ${(props) => props.theme.colors.fillHover};
    color: ${(props) => props.theme.colors.textStrong};
  }
`;

export const Empty = styled.p`
  padding: 16px;
  color: ${(props) => props.theme.colors.textMuted};
`;
