const POINTS = 48;
const round = (n) => Math.round(n * 10) / 10;

// A curve between two points that starts and ends straight down and is level in its middle.
const swing = ([x0, y0], [x1, y1]) =>
  Array.from({ length: POINTS }, (_, i) => {
    const t = (i + 1) / POINTS;
    return [x0 + (x1 - x0) * t * t * (3 - 2 * t), y0 + (y1 - y0) * (t * t * t + 3 * t * (1 - t) * (1 - t))];
  });

const corner = ([x, y], radius) =>
  Array.from({ length: POINTS / 4 }, (_, i) => {
    const angle = ((i + 1) / (POINTS / 4)) * (Math.PI / 2);
    return [x + radius * (1 - Math.cos(angle)), y + radius * Math.sin(angle)];
  });

// The way of the thread down the page. It starts below the search box, goes down in the margin at
// `left`, and ends at the left side of the button. It leaves the margin only between the end of a
// section (`above`) and the next heading (`top`). `middle` is the height of the knot.
export const threadRoute = ({ start, headings, left, right, end }) => {
  const radius = end.x - left;
  const parts = [[[start.x, headings[0].above]], swing([start.x, headings[0].above], [left, headings[0].top])];
  headings.slice(1).forEach(({ above, top }) => {
    const apex = [right, (above + top) / 2];
    parts.push([[left, above]], [...swing([left, above], apex), ...swing(apex, [left, top])]);
  });
  parts.push([[left, end.y - radius]], corner([left, end.y - radius], radius));

  // The length of the line at the end of each part, with the height of the page there.
  const points = [[start.x, start.y]];
  const marks = [{ y: start.y, length: 0 }];
  let length = 0;
  parts.forEach((part) => {
    part.forEach((point) => {
      const [x, y] = points[points.length - 1];
      length += Math.hypot(point[0] - x, point[1] - y);
      points.push(point);
    });
    marks.push({ y: points[points.length - 1][1], length });
  });

  return { points: points.map((point) => point.map(round)), marks, length, knots: headings.map(({ middle }) => ({ x: left, y: middle })) };
};

// The length of the line that is drawn when the reader is at the height `y` of the page.
export const lengthAt = ({ marks, length }, y) => {
  const next = marks.findIndex((mark) => mark.y > y);
  if (next === 0) return 0;
  if (next === -1) return length;
  const [from, to] = [marks[next - 1], marks[next]];
  return from.length + ((to.length - from.length) * (y - from.y)) / (to.y - from.y);
};
