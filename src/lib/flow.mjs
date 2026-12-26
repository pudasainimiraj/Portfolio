// Lines that flow from left to right around obstacles. An obstacle is a box with round corners:
// { x, y, halfWidth, halfHeight, radius }. A circle is a box without a width and a height.
// shortcut: the obstacles must stand around the middle height, as in the contact band. A line can
// go through a box that is far above or below it. For such a box, follow the flow step by step.

// The distance between two points of a line.
export const STEP = 4;
// The distance between two lines where nothing bends them.
const GAP = 14;
// A line goes up or down less than this from one point to the next.
const JUMP = 100;

const smooth = (t) => t * t * (3 - 2 * t);
// Math.hypot is five times slower, and this runs 200,000 times for a wide screen.
const distance = ({ x, y, halfWidth, halfHeight, radius }, px, py) => {
  const dx = Math.max(Math.abs(px - x) - halfWidth, 0);
  const dy = Math.max(Math.abs(py - y) - halfHeight, 0);
  return Math.max(Math.sqrt(dx * dx + dy * dy) - radius, 0);
};
const waves = (x, y) => Math.sin(x * 0.006 + y * 0.011) * 14 + Math.sin(x * 0.013 - y * 0.007) * 8;

// The lines, each as a list of heights at x = 0, STEP, 2 * STEP ...
export const flowLines = (width, height, obstacles) => {
  const middle = height / 2;
  // The distance at which an obstacle starts to bend the lines. High boxes need a longer way.
  const reach = height / 4;
  // Each line keeps one value of this function. The value is 0 at the edge of an obstacle, so a
  // line does not go into it.
  const level = (x, y) =>
    obstacles.reduce((value, obstacle) => value * smooth(Math.min(distance(obstacle, x, y) / reach, 1)), y - middle + waves(x, y));

  const count = Math.ceil(middle / GAP);
  return Array.from({ length: count * 2 }, (_, i) => {
    const target = (i - count + 0.5) * GAP;
    const line = [];
    for (let x = 0; x < width + STEP; x += STEP) {
      // The value grows from the top to the bottom, so a search in halves finds the place.
      const before = line[line.length - 1];
      let [above, below] = line.length ? [before - JUMP, before + JUMP] : [-middle, height + middle];
      while (below - above > 0.1) {
        const y = (above + below) / 2;
        if (level(x, y) < target) above = y;
        else below = y;
      }
      line.push(below);
    }
    return line;
  });
};
