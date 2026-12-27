import styled from 'styled-components';

import { column } from '../../styles/GlobalComponents';

export const Bar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  padding: 0 env(safe-area-inset-right) 0 env(safe-area-inset-left);
  height: ${(props) => props.theme.header.desktop};
  background: ${(props) => props.theme.colors.header};
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: background 0.2s ease;

  /* An attribute and not a prop: a prop adds a rule during the scroll, and the browser then
     computes the style of the full page again. */
  &[data-scrolled] {
    background: ${(props) => props.theme.colors.headerScrolled};
  }

  @media ${(props) => props.theme.breakpoints.md} {
    height: ${(props) => props.theme.header.mobile};
  }
`;

export const Inner = styled.div`
  ${column}
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  /* The name, the four links and the four actions fill a small tablet. */
  @media screen and (max-width: 860px) {
    gap: 12px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    gap: 8px;
  }
`;

export const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 1.125rem;
  font-weight: 700;
  /* With large browser text the name takes two lines. */
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: ${(props) => props.theme.colors.textStrong};

  svg {
    flex: none;
  }

  /* The smallest phones, and the smallest screens with the section links, have no room for the mark. */
  @media screen and (max-width: 350px), screen and (min-width: 769px) and (max-width: 860px) {
    svg {
      display: none;
    }
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;

  @media ${(props) => props.theme.breakpoints.md} {
    display: none;
  }
`;

export const NavLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  font-size: 1rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.textMuted};
  transition: color 0.2s ease, background 0.2s ease;

  @media screen and (max-width: 860px) {
    padding: 0 8px;
  }

  &[aria-current] {
    color: ${(props) => props.theme.colors.accent1};
  }

  @media (hover: hover) {
    &:hover {
      color: ${(props) => props.theme.colors.textStrong};
      background: ${(props) => props.theme.colors.fillSubtle};
    }
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const IconLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  color: ${(props) => props.theme.colors.textMuted};
  transition: color 0.2s ease, background 0.2s ease;

  @media (hover: hover) {
    &:hover {
      color: ${(props) => props.theme.colors.textStrong};
      background: ${(props) => props.theme.colors.fillSubtle};
    }
  }
`;

// On a phone the search is in the bar at the bottom.
export const SearchButton = styled(IconLink).attrs({ as: 'button' })`
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;

  @media ${(props) => props.theme.breakpoints.md} {
    display: none;
  }
`;

export const CvLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  margin-left: 8px;
  padding: 0 18px;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.fill};
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 1rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.textStrong};
  white-space: nowrap;
  transition: background 0.2s ease;

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.fillHover};
    }
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    margin-left: 4px;
    padding: 0 14px;
  }
`;
