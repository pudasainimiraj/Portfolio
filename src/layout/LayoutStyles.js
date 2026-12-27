import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

// The first stop of the Tab key. It is on the screen only while it has the focus.
export const SkipLink = styled.a`
  position: fixed;
  top: 12px;
  left: 16px;
  z-index: 11;
  padding: 12px 20px;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.accent1};
  font-weight: 600;
  color: ${(props) => props.theme.colors.background1};

  &:not(:focus) {
    clip-path: inset(50%);
  }
`;

export const Main = styled.main`
  position: relative;
  flex: 1;
`;
