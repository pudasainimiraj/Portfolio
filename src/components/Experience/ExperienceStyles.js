import styled from 'styled-components';

// All entries lie in one place, so the card keeps its height when the visitor picks another one.
// On a phone the card is as high as the open entry.
export const Details = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px 48px;
  margin-top: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid ${(props) => props.theme.colors.line};

  @media ${(props) => props.theme.breakpoints.wide} {
    grid-template-columns: minmax(0, 1fr) clamp(260px, 23vw, 460px);
  }
`;

export const Entry = styled.div`
  grid-area: 1 / 1;
  display: grid;
  grid-template-columns: minmax(200px, 0.42fr) minmax(0, 1fr);
  gap: 16px 48px;
  align-content: start;
  /* After a jump to an entry, the road map above it is on the screen too. */
  scroll-margin: 17rem 0 24px;

  &:not([data-on]) {
    visibility: hidden;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: minmax(0, 1fr);
    scroll-margin-top: 24px;

    &:not([data-on]) {
      display: none;
    }
  }
`;

export const Figure = styled.div`
  height: 15rem;

  @media ${(props) => props.theme.breakpoints.wide} {
    grid-area: 1 / 2;
    height: auto;
    min-height: 18rem;
  }
`;

export const Meta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const RoleTitle = styled.h3`
  font-size: 1.375rem;
  line-height: 1.3;
  font-weight: 700;
  text-wrap: balance;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Company = styled.p`
  font-size: 1rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Period = styled.p`
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.textMuted};
`;

export const Bullets = styled.ul`
  max-width: 60ch;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 14px;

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
      background: ${(props) => props.theme.colors.textSubtle};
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
