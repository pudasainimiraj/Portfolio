import styled, { css } from 'styled-components';

import { arrived } from '../../styles/GlobalComponents';

export const RoleTitle = styled.h3`
  font-size: 1.75rem;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: ${(props) => props.theme.colors.textStrong};
  transition: color 0.2s ease;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.5rem;
  }
`;

// An entry that a link goes to, or whose bar in the timeline is under the pointer.
const entry = css`
  ${arrived}
  scroll-margin-top: 1.5rem;

  &:target {
    outline-offset: 1rem;
  }

  &[data-pointed] ${RoleTitle} {
    color: ${(props) => props.theme.colors.accent1};
  }
`;

export const RoleList = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 4.5rem;

  @media ${(props) => props.theme.breakpoints.md} {
    gap: 3rem;
  }
`;

// The role at the left and what I did at the right, across the window.
export const Role = styled.li`
  ${entry}
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr);
  gap: 1.5rem 5vw;

  @media ${(props) => props.theme.breakpoints.lg} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Meta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
`;

export const Company = styled.p`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.accent1};
`;

export const Period = styled.p`
  font-size: 1rem;
  color: ${(props) => props.theme.colors.textMuted};
`;

export const Bullets = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem 4vw;
  align-content: start;

  li {
    max-width: 60ch;
    font-size: 1.0625rem;
    line-height: 1.6;
    color: ${(props) => props.theme.colors.textMuted};
  }

  strong {
    font-weight: 700;
    color: ${(props) => props.theme.colors.textStrong};
  }

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
`;

export const SubTitle = styled.h3`
  margin: 5rem 0 1.5rem;
  font-size: 2.25rem;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.colors.textStrong};

  @media ${(props) => props.theme.breakpoints.md} {
    margin: 4rem 0 1.25rem;
    font-size: 1.75rem;
  }
`;

export const Degrees = styled.ol`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem 5vw;

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Degree = styled.li`
  ${entry}
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
`;
