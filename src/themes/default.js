export default {
  // Display face for headings, a plain readable face for everything else.
  fonts: {
    title: "'Space Grotesk', 'Space Grotesk Fallback', Arial, sans-serif",
    main: "'Inter', 'Inter Fallback', Arial, sans-serif",
  },
  // One accent colour (amber). Everything else is the page navy and white at four strengths.
  colors: {
    text: "hsl(204,23.8%,95.9%)",
    textStrong: "#fff",
    background1: "#0F1624",
    accent1: "hsl(34.9,98.6%,72.9%)",
    surface: "#141C2E",
    fillSubtle: "rgba(255, 255, 255, 0.06)",
    fill: "rgba(255, 255, 255, 0.08)",
    fillHover: "rgba(255, 255, 255, 0.14)",
    // Input and select edges: 3.58:1 against surface (WCAG 1.4.11 needs 3:1).
    border: "rgba(255, 255, 255, 0.4)",
    // Lines and markers in the figures: opaque, so that a line ends at the edge of its marker.
    line: "#2A3347",
    // The quiet cubes of the role figure.
    cube: "#8C96AE",
    // Marks in the figures. The pair is safe for colour-blind readers (OKLab distance 27).
    right: "#D58A1B",
    miss: "#4B8FE8",
    textMuted: "rgba(255, 255, 255, 0.72)",
    textSubtle: "rgba(255, 255, 255, 0.5)",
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
