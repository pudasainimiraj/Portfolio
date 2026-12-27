import styled, { css, keyframes } from 'styled-components';

// Shared layout primitives. Sections share one vertical rhythm, one container
// width per content type, one heading pattern and one card anatomy.

export const Section = styled.section`
  padding: 80px 0;
  background: ${({ band, theme }) => (band ? theme.colors.surface : 'transparent')};

  @media ${(props) => props.theme.breakpoints.md} {
    padding: 48px 0;
  }
`;

// The content goes from margin to margin. In a very wide window it stops at 105rem, because a longer
// row is hard to follow.
export const column = css`
  --margin: clamp(32px, 5vw, 96px);
  width: 100%;
  max-width: calc(105rem + 2 * var(--margin));
  margin: 0 auto;
  padding: 0 var(--margin);

  @media ${(props) => props.theme.breakpoints.sm} {
    --margin: 16px;
  }
`;

export const Container = styled.div`
  ${column}
`;

// For a screen reader only.
export const Hidden = styled.p`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

export const SectionHeader = styled.div`
  max-width: 720px;
  margin: 0 0 28px;
`;

export const SectionTitle = styled.h2`
  font-size: 4rem;
  line-height: 1.05;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.colors.textStrong};
  margin-bottom: 16px;

  @media ${(props) => props.theme.breakpoints.md} {
    font-size: 3rem;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    /* "Experience" also fits a small phone with large browser text. */
    font-size: min(2.5rem, 15vw);
    margin-bottom: 12px;
  }
`;

export const SectionText = styled.p`
  font-size: 1.125rem;
  line-height: 1.7;
  color: ${(props) => props.theme.colors.textMuted};

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.0625rem;
  }
`;

const flash = keyframes`
  from {
    outline-color: var(--flash);
  }
`;

// A card or a role that a link inside the page points at shows itself for a moment.
export const arrived = css`
  scroll-margin-top: 24px;

  &:target {
    --flash: ${(props) => props.theme.colors.accent1};
    border-radius: 16px;
    outline: 2px solid transparent;
    outline-offset: 8px;
    animation: ${flash} 1.8s ease-out;
  }
`;

export const Card = styled.div`
  padding: 1.25rem 1.5rem;
  background: ${(props) => props.theme.colors.surface};
  border-radius: 16px;

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 1rem;
  }
`;

// The time and the curve of a fold and of its sign.
export const FOLD = '0.5s cubic-bezier(0.2, 0.7, 0.2, 1)';

// The part of a folder or of the road map that opens. The parent has `data-open` while it is open.
export const Inside = styled.div`
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows ${FOLD}, visibility 0s 0.5s;

  [data-open] & {
    grid-template-rows: 1fr;
    visibility: visible;
    transition-delay: 0s;
  }
`;

export const Clip = styled.div`
  min-height: 0;
  overflow: hidden;
  /* A jump to an entry inside must move the page, and not the content of this box. */
  overflow: clip;
`;

export const CardTitle = styled.h3`
  font-size: 1.5rem;
  line-height: 1.25;
  font-weight: 700;
  color: ${(props) => props.theme.colors.textStrong};
`;

export const Kicker = styled.p`
  font-size: 1rem;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.textMuted};
`;

export const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.accent1};
  /* The accent also marks a measured number, so links keep an underline. */
  text-decoration: underline;
  text-underline-offset: 4px;
`;

export const ButtonLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 28px;
  border-radius: 999px;
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 1rem;
  font-weight: 600;
  line-height: 1;
  color: ${(props) => props.theme.colors.background1};
  background: ${(props) => props.theme.colors.accent1};
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      transform: scale(1.03);
    }
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 100%;
  }
`;

export const ButtonLinkSecondary = styled(ButtonLink)`
  color: ${(props) => props.theme.colors.textStrong};
  background: ${(props) => props.theme.colors.fill};

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.fillHover};
    }
  }
`;
