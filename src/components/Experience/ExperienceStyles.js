import styled from 'styled-components';

import { arrived } from '../../styles/GlobalComponents';

// Below this width the text needs the full column.
const WIDE = 'screen and (min-width: 1140px)';

export const Roles = styled.div`
  @media ${WIDE} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 280px;
    gap: 48px;
  }
`;

export const Figure = styled.div`
  display: none;

  @media ${WIDE} {
    position: sticky;
    top: calc(50vh - 170px);
    display: block;
    height: 340px;
  }
`;

export const RoleList = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 56px;

  @media ${(props) => props.theme.breakpoints.md} {
    gap: 40px;
  }
`;

export const Role = styled.li`
  ${arrived}
  transition: background 0.2s ease, box-shadow 0.2s ease;

  &[data-pointed] {
    border-radius: 2px;
    background: ${(props) => props.theme.colors.surface};
    box-shadow: 0 0 0 16px ${(props) => props.theme.colors.surface};
  }

  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  gap: 24px 48px;

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

export const Meta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const RoleTitle = styled.h3`
  font-size: 1.5rem;
  line-height: 1.3;
  font-weight: 700;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Company = styled.p`
  font-size: 1rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.accent1};
`;

export const Period = styled.p`
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.textSubtle};
`;

export const Bullets = styled.ul`
  max-width: 65ch;
  display: flex;
  flex-direction: column;
  gap: 10px;

  li {
    position: relative;
    padding-left: 20px;
    font-size: 1rem;
    line-height: 1.6;
    color: ${(props) => props.theme.colors.textMuted};

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.65em;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: ${(props) => props.theme.colors.accent1};
    }

    strong {
      font-weight: 700;
      color: ${(props) => props.theme.colors.textStrong};
    }
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    li {
      font-size: 1.0625rem;
    }
  }
`;

export const StackRow = styled.div`
  margin-top: 16px;
`;

export const SubTitle = styled.h3`
  margin: 88px 0 32px;
  font-size: 2.25rem;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.colors.textStrong};

  @media ${(props) => props.theme.breakpoints.md} {
    margin: 80px 0 24px;
    font-size: 1.75rem;
  }
`;
