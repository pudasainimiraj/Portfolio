// Lines that flow from left to right around obstacles. An obstacle is a box with round corners:
// { x, y, halfWidth, halfHeight, radius }. A circle is a box without a width and a height.

// The distance between two points of a line.
export const STEP = 4;
// The distance between two lines where nothing bends them.
const GAP = 14;
// The distance at which an obstacle starts to bend the lines.
const REACH = 140;
// A line goes up or down less than this from one point to the next.
const JUMP = 40;

const smooth = (t) => t * t * (3 - 2 * t);
// Math.hypot is five times slower, and this runs 200,000 times for a wide screen.
const distance = ({ x, y, halfWidth, halfHeight, radius }, px, py) => {
  const dx = Math.max(Math.abs(px - x) - halfWidth, 0);
  const dy = Math.max(Math.abs(py - y) - halfHeight, 0);
  return Math.max(Math.sqrt(dx * dx + dy * dy) - radius, 0);
};
const waves = (x, y) => Math.sin(x * 0.006 + y * 0.011) * 14 + Math.sin(x * 0.013 - y * 0.007) * 8;

// Each line keeps one value of this function. The value is 0 at the edge of an obstacle, so no
// line can go into it.
const level = (obstacles, middle, x, y) =>
  obstacles.reduce((value, obstacle) => value * smooth(Math.min(distance(obstacle, x, y) / REACH, 1)), y - middle + waves(x, y));

// The lines, each as a list of heights at x = 0, STEP, 2 * STEP ... The value of `level` grows
// from the top to the bottom, so a search in halves finds the place of a line.
export const flowLines = (width, height, obstacles) => {
  const middle = height / 2;
  const count = Math.ceil(middle / GAP);
  return Array.from({ length: count * 2 }, (_, i) => {
    const target = (i - count + 0.5) * GAP;
    const line = [];
    for (let x = 0; x < width + STEP; x += STEP) {
      const before = line[line.length - 1];
      let [above, below] = line.length ? [before - JUMP, before + JUMP] : [-middle, height + middle];
      while (below - above > 0.1) {
        const y = (above + below) / 2;
        if (level(obstacles, middle, x, y) < target) above = y;
        else below = y;
      }
      line.push(below);
    }
    return line;
  });
};
