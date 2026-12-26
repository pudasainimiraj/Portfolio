import styled from 'styled-components';

export const FooterWrap = styled.footer`
  background: ${(props) => props.theme.colors.surface};
`;

// Three equal columns. With large browser text a column goes to the next row.
export const FooterGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  max-width: 900px;
  padding: 48px 0 32px;

  @media ${(props) => props.theme.breakpoints.md} {
    flex-flow: column nowrap;
    gap: 24px;
    padding: 32px 0 24px;
  }
`;

export const Column = styled.div`
  flex: 1 0 200px;

  @media ${(props) => props.theme.breakpoints.md} {
    flex: none;
  }
`;

export const ColumnTitle = styled.h2`
  margin-bottom: 8px;
  font-size: 1rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const FooterLink = styled.a`
  display: block;
  padding: 6px 0;
  overflow-wrap: break-word;
  font-size: 1rem;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.textMuted};
  transition: color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      color: ${(props) => props.theme.colors.textStrong};
    }
  }
`;

export const Bottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 40px;
  margin-bottom: 24px;
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.textSubtle};
`;
