import { createGlobalStyle } from 'styled-components';
import { normalize } from 'styled-normalize';

// Arial with the widths of the web fonts, measured on the text of this page. It stands in until the
// web fonts arrive, so no line breaks in a new place and nothing moves.
const standIn = (family, weight, local, size, ascent, descent) => `
  @font-face {
    font-family: '${family} Fallback';
    font-weight: ${weight};
    src: ${local.map((name) => `local('${name}')`).join(', ')};
    size-adjust: ${size}%;
    ascent-override: ${ascent}%;
    descent-override: ${descent}%;
    line-gap-override: 0%;
  }
`;
const REGULAR = ['Arial', 'ArialMT'];
const BOLD = ['Arial Bold', 'Arial-BoldMT'];

const GlobalStyles = createGlobalStyle`
  ${standIn('Inter', '100 500', REGULAR, 106.5, 91.1, 22.5)}
  ${standIn('Inter', '600 900', BOLD, 101.2, 95.9, 23.7)}
  ${standIn('Space Grotesk', '100 500', REGULAR, 108.7, 90.2, 26.7)}
  ${standIn('Space Grotesk', '600 900', BOLD, 101.4, 96.7, 28.6)}
  ${normalize};

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html {
    /* The text grows with the window: 16px up to 1430px, 18px at 1920px, and 22px at most. The
       percentages keep a larger text size that the visitor set in the browser. */
    font-size: clamp(100%, calc(62.5% + 0.42vw), 137.5%);
    scroll-behavior: smooth;
    scroll-padding-top: ${(props) => props.theme.header.desktop};

    @media ${(props) => props.theme.breakpoints.md} {
      scroll-padding-top: ${(props) => props.theme.header.mobile};
      scroll-padding-bottom: calc(${(props) => props.theme.dock} + env(safe-area-inset-bottom));
    }
  }
  /* The page stays in place behind an open dialog. The free space of the scrollbar stays too. */
  html:has(dialog[open]) {
    overflow: hidden;
    scrollbar-gutter: stable;
  }
  body {
    padding: 0 env(safe-area-inset-right) 0 env(safe-area-inset-left);
    font-family: ${(props) => props.theme.fonts.main};
    font-size: 1rem;
    line-height: 1.65;
    background: ${(props) => props.theme.colors.background1};
    color: ${(props) => props.theme.colors.text};
    -webkit-font-smoothing: antialiased;

    @media ${(props) => props.theme.breakpoints.md} {
      padding-bottom: calc(${(props) => props.theme.dock} + env(safe-area-inset-bottom));
    }

    @media ${(props) => props.theme.breakpoints.sm} {
      font-size: 1.0625rem;
    }
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: ${(props) => props.theme.fonts.title};
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  li {
    list-style: none;
  }
  :focus-visible {
    outline: 2px solid ${(props) => props.theme.colors.accent1};
    outline-offset: 3px;
    border-radius: 4px;
  }
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
      animation-delay: 0s !important;
      animation-iteration-count: 1 !important;
    }
  }
`;

export default GlobalStyles;
