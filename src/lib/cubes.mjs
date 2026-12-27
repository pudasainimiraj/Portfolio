// Five forms of the same 64 cubes, one for each role and one for each degree. A cube has a place in
// a grid and a tone: 0 is quiet, 1 is the accent, 2 is blue. The facts are in the text of the entry.
const range = (n) => Array.from({ length: n }, (_, i) => i);
const block = (xs, ys, zs, tone) => xs.flatMap((x) => ys.flatMap((y) => zs.map((z) => ({ x, y, z, tone }))));

// I Tech Care: prices from exchanges go along pipelines into a data lake.
const lake = [
  ...[3, 5, 4].flatMap((height, i) => block([i * 2.5], [-3], range(height), 0)),
  ...range(3).flatMap((i) => block([i * 2.5], [-2, -1, 0, 1, 2], [0], 1)),
  ...block(range(6), [3, 4, 5, 6, 7, 8], [0], 2),
  { x: 2.5, y: 5.5, z: 2.2, tone: 1 },
];

// Zola Analytics: a dimensional time-series model. Three series go side by side through seven dates.
const series = [
  { tone: 0, heights: [3, 4, 4, 5, 4, 5, 6] },
  { tone: 2, heights: [2, 3, 2, 3, 4, 3, 4] },
  { tone: 1, heights: [1, 1, 2, 1, 2, 2, 3] },
].flatMap(({ tone, heights }, i) => heights.flatMap((height, date) => block([i * 2], [6 - date], range(height), tone)));

// Green Codes: one old block that opens into three parts.
const parts = [
  ...block(range(4), range(4), [0], 2),
  ...block(range(4), range(4), [2.4, 3.4], 0),
  ...block(range(4), range(4), [5.8], 1),
];

// The MSc: a graduate's cap. The tassel goes from the button to the edge and hangs down. The part
// for the head has only the cubes that show below the board.
const cap = [
  ...block([4.5], [0.5, 1.5, 2.5, 3.5, 4.5], [0, -1], 0),
  ...block([1.5, 2.5, 3.5], [4.5], [0, -1], 0),
  ...block(range(6), range(6), [1], 2),
  ...block([2.5, 3.5, 4.5, 5.5], [2.5], [2], 1),
  ...block([6.1], [2.5], [1, 0, -1, -2], 1),
  ...block([6.1, 7.1], [2, 3], [-3], 1),
];

// The BSc: three books in a stack, with a ribbon.
const books = [
  ...block(range(6), range(4), [0], 2),
  ...block(range(5).map((i) => i + 0.6), range(4).map((i) => i + 0.2), [1.2], 0),
  ...block(range(4).map((i) => i + 0.2), range(4).map((i) => i + 0.3), [2.4], 1),
  ...block([5.7], [1.5, 2.5], [1.2, 0.2], 1),
];

export const FORMS = [lake, series, parts, cap, books];

// The isometric place of a corner, in units of one cube edge.
export const project = ({ x, y, z }) => [(x - y) * 0.866, (x + y) * 0.5 - z];

// The scale and the shift that put a form in the middle of a canvas.
export const fit = (form, width, height, margin) => {
  const corners = form.flatMap(({ x, y, z }) =>
    [0, 1].flatMap((dx) => [0, 1].flatMap((dy) => [0, 1].map((dz) => project({ x: x + dx, y: y + dy, z: z + dz }))))
  );
  const [xs, ys] = [corners.map((c) => c[0]), corners.map((c) => c[1])];
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const scale = Math.min((width - margin * 2) / (right - left), (height - margin * 2) / (bottom - top));
  return { scale, dx: width / 2 - ((left + right) / 2) * scale, dy: height / 2 - ((top + bottom) / 2) * scale };
};
