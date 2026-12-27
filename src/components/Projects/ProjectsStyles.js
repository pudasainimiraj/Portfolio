import styled from 'styled-components';

import { Card } from '../../styles/GlobalComponents';

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const WideCard = styled(Card)`
  grid-column: 1 / -1;
`;

export const Stack = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
`;

// The project text with its picture at the right. The picture goes below the text on a phone, and
// where the text has less than 320 px beside it.
export const Beside = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  gap: 32px 56px;

  > :first-child {
    flex: 1 1 320px;
    min-width: 0;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    > :first-child {
      flex-basis: 100%;
    }
  }
`;

export const Description = styled.p`
  max-width: 65ch;
  font-size: 1rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textMuted};

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.0625rem;
  }
`;

export const Metric = styled.p`
  padding: 16px 20px;
  border-radius: 10px;
  background: rgba(254, 197, 118, 0.1);
  font-size: 1.125rem;
  /* The same height for a line with a figure and a line without one. */
  line-height: 2.5rem;
  color: ${(props) => props.theme.colors.textStrong};

  strong {
    font-family: ${(props) => props.theme.fonts.title};
    font-size: 2.5rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: ${(props) => props.theme.colors.accent1};
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 12px 16px;
    font-size: 1.0625rem;
    line-height: 2.25rem;

    strong {
      font-size: 2.125rem;
    }
  }
`;

export const Sources = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.textMuted};

  p {
    font-weight: 600;
    line-height: 32px;
    color: ${(props) => props.theme.colors.text};
  }

  ol {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    counter-reset: source;
  }

  li {
    counter-increment: source;
    transition: color 0.2s ease;

    &::before {
      content: counter(source);
      margin-right: 6px;
      font-weight: 600;
      color: ${(props) => props.theme.colors.accent1};
    }

    &[data-lit] {
      color: ${(props) => props.theme.colors.textStrong};
    }
  }

  a {
    display: inline-block;
    line-height: 32px;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

export const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: auto;
`;
