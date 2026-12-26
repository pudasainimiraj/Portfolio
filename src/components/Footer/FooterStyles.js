import styled from 'styled-components';

export const FooterWrap = styled.footer`
  background: ${(props) => props.theme.colors.surface};
`;

// Three equal columns. With large browser text a column goes to the next row.
export const FooterGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem 5vw;
  padding: 3rem 0 2rem;

  @media ${(props) => props.theme.breakpoints.md} {
    flex-flow: column nowrap;
    gap: 1.5rem;
    padding: 2rem 0 1.5rem;
  }
`;

export const Column = styled.div`
  flex: 1 0 12.5rem;

  @media ${(props) => props.theme.breakpoints.md} {
    flex: none;
  }
`;

export const ColumnTitle = styled.h2`
  margin-bottom: 0.5rem;
  font-size: 1rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const FooterLink = styled.a`
  display: block;
  padding: 0.375rem 0;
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
  gap: 1rem;
  min-height: 2.5rem;
  padding-bottom: 1.5rem;
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.textSubtle};
`;
