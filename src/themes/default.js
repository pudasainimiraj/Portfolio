export default {
  // Display face for headings, a plain readable face for everything else.
  fonts: {
    title: "'Space Grotesk', 'Space Grotesk Fallback', Arial, sans-serif",
    main: "'Inter', 'Inter Fallback', Arial, sans-serif",
  },
  // Pale green page and one accent colour (green). Orange is only for the line and the figures: as
  // text on a light page it must be so dark that it is brown.
  colors: {
    text: "#263E33",
    textStrong: "#102D23",
    background1: "#ECF8EF",
    accent1: "#1B6549",
    surface: "#FAFEFA",
    fillSubtle: "rgba(46, 115, 79, 0.09)",
    fill: "rgba(46, 115, 79, 0.13)",
    fillHover: "rgba(46, 115, 79, 0.21)",
    // Input and select edges: 3.53:1 against surface (WCAG 1.4.11 needs 3:1).
    border: "rgba(16, 45, 35, 0.55)",
    // Lines and markers in the figures: opaque, so that a line ends at the edge of its marker.
    line: "#A3C2AD",
    // The quiet cubes of the role figure.
    cube: "#90B5A0",
    // Marks in the figures. The pair is safe for colour-blind readers (OKLab distance 23).
    right: "#D1741C",
    miss: "#3677BB",
    textMuted: "rgba(16, 45, 35, 0.8)",
    textSubtle: "rgba(16, 45, 35, 0.68)",
    // The page colour behind the header: at the top of the page, and during a scroll.
    header: "rgba(236, 248, 239, 0.6)",
    headerScrolled: "rgba(236, 248, 239, 0.92)",
  },
  // Breakpoints for responsive design
  breakpoints: {
    sm: 'screen and (max-width: 640px)',
    md: 'screen and (max-width: 768px)',
    lg: 'screen and (max-width: 1024px)',
    xl: 'screen and (max-width: 1280px)',
    // Every window that is not "lg" or smaller. Here a part of the page fits in one window.
    wide: 'screen and (min-width: 1025px)',
    // A wide and low window: a laptop, or a browser with many bars on a monitor.
    low: 'screen and (min-width: 1025px) and (max-height: 940px)'
  },
  header: {
    desktop: '85px',
    mobile: '70px',
  },
  // Height of the section bar on phones.
  dock: '60px',
}
