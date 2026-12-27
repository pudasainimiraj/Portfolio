import styled, { css, keyframes } from 'styled-components';

export const Box = styled.div`
  scroll-margin-top: 24px;
  width: 100%;
  padding: 24px;
  border-radius: 16px;
  background: ${(props) => props.theme.colors.surface};

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 16px;
  }

  /* The questions and each answer have the same height, so the box stays in its place. */
  @media ${(props) => props.theme.breakpoints.wide} {
    display: flex;
    flex-direction: column;
    min-height: 31rem;
  }

  @media ${(props) => props.theme.breakpoints.low} {
    min-height: 27rem;
    padding: 18px 20px;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Label = styled.label`
  font-size: 1rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Field = styled.div`
  display: flex;
  gap: 12px;

  &[hidden] {
    display: none;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
  }
`;

const control = (props) => `
  min-height: 48px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid ${props.theme.colors.border};
  background: ${props.theme.colors.background1};
  font-family: ${props.theme.fonts.main};
  font-size: 1rem;
  color: ${props.theme.colors.textStrong};
`;

export const Select = styled.select`
  ${control}
  flex: 0 0 auto;
  max-width: 40%;

  @media ${(props) => props.theme.breakpoints.sm} {
    max-width: none;
  }
`;

export const Input = styled.input`
  ${control}
  flex: 1 1 auto;
  min-width: 0;

  &::placeholder {
    color: ${(props) => props.theme.colors.textSubtle};
  }
`;

// The accent button of the first screen is "View work".
export const Submit = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 28px;
  border: 0;
  border-radius: 999px;
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 1rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.textStrong};
  background: ${(props) => props.theme.colors.fillHover};
  cursor: pointer;
  transition: transform 0.2s ease;

  @media (hover: hover) {
    &:hover {
      transform: scale(1.03);
    }
  }

  &[aria-disabled='true'] {
    opacity: 0.7;
    cursor: wait;
    transform: none;
  }
`;

export const Recorded = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-top: 12px;
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.textMuted};
`;

// One list, so that five questions are one thing to look at.
export const QuestionList = styled.ul`
  flex: 1;
  display: grid;
  gap: 2px;
  margin-top: 8px;
  overflow: hidden;
  border-radius: 12px;
`;

export const Question = styled.button`
  width: 100%;
  height: 100%;
  min-height: 38px;
  padding: 7px 14px;
  border: 0;
  background: ${(props) => props.theme.colors.fillSubtle};
  font-family: ${(props) => props.theme.fonts.main};
  font-size: 0.9375rem;
  line-height: 1.4;
  text-align: left;
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;

  @media ${(props) => props.theme.breakpoints.md} {
    min-height: 44px;
  }

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.fillHover};
    }
  }

  /* The list cuts off everything outside of it, so the ring is inside. */
  &:focus-visible {
    outline-offset: -3px;
  }
`;

const small = css`
  margin-top: 12px;
  font-size: 0.9375rem;
  line-height: 1.6;
`;

export const Reply = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0 16px;

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-wrap: wrap;
  }
`;

export const Message = styled.p`
  ${small}
  color: ${(props) => props.theme.colors.textStrong};

  &:empty {
    margin: 0;
  }
`;

export const Back = styled.button`
  ${small}
  flex: none;
  padding: 0;
  border: 0;
  background: none;
  font-family: ${(props) => props.theme.fonts.main};
  font-weight: 600;
  color: ${(props) => props.theme.colors.textStrong};
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
`;

export const ResultList = styled.ol`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
  transition: opacity 0.2s ease;

  &[aria-busy='true'] {
    opacity: 0.5;
  }
`;

const arrive = keyframes`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
`;

export const Result = styled.li`
  animation: ${arrive} 0.35s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;

  &:nth-child(2) {
    animation-delay: 0.07s;
  }

  &:nth-child(3) {
    animation-delay: 0.14s;
  }

  flex: 1;
  padding: 9px 14px;
  border-radius: 12px;
  background: ${(props) => props.theme.colors.background1};
  font-size: 0.9375rem;
  /* Long URLs in excerpts must wrap, or the item widens the page at 320px. */
  overflow-wrap: anywhere;
`;

export const ResultHead = styled.div`
  display: flex;
  align-items: center;
  gap: 2px 8px;

  @media ${(props) => props.theme.breakpoints.lg} {
    flex-wrap: wrap;
  }
`;

// One line, so that all answers have the same height. The link opens the full text.
export const ResultTitle = styled.a`
  min-width: 0;
  overflow: hidden;
  font-weight: 600;
  line-height: 1.6;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${(props) => props.theme.colors.textStrong};

  @media ${(props) => props.theme.breakpoints.lg} {
    white-space: normal;
  }

  @media (hover: hover) {
    &:hover {
      color: ${(props) => props.theme.colors.accent1};
    }
  }
`;

export const Labelled = styled.span`
  flex: none;
  padding: 0 8px;
  border-radius: 6px;
  background: ${(props) => props.theme.colors.accent1};
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.background1};
`;

export const ResultMeta = styled.p`
  margin-bottom: 2px;
  font-size: 0.875rem;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.textSubtle};
`;

// The start of the passage. Its title is the link to the full text.
export const ResultText = styled.p`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  line-height: 1.45;
  color: ${(props) => props.theme.colors.textMuted};

  @media ${(props) => props.theme.breakpoints.low} {
    -webkit-line-clamp: 1;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    -webkit-line-clamp: 4;
  }
`;

export const Caption = styled.p`
  margin-top: 12px;
  font-size: 0.875rem;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.textSubtle};

  a {
    color: ${(props) => props.theme.colors.textMuted};
    text-decoration: underline;
    text-underline-offset: 3px;

    @media (hover: hover) {
      &:hover {
        color: ${(props) => props.theme.colors.textStrong};
      }
    }
  }
`;
