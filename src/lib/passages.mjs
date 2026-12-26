import { seeded } from './random.mjs';

// The passages of the evaluation index of ContextTrace, by repository. Source: the table "Per
// repository" in docs/EVALUATION.md of the ContextTrace repo. The place and the spread of a group
// are shares of the picture.
export const GROUPS = [
  { repo: 'p-queue', passages: 1403, x: 0.4, y: 0.38, spreadX: 0.14, spreadY: 0.105 },
  { repo: 'p-limit', passages: 500, x: 0.7, y: 0.71, spreadX: 0.085, spreadY: 0.062 },
  { repo: 'yocto-queue', passages: 51, x: 0.26, y: 0.79, spreadX: 0.03, spreadY: 0.024 },
  { repo: 'p-defer', passages: 24, x: 0.8, y: 0.26, spreadX: 0.022, spreadY: 0.017 },
];
export const TOTAL = GROUPS.reduce((sum, group) => sum + group.passages, 0);

// One point for each passage, or for each `every`-th passage on a small screen, and the place in
// the noise that it comes from. It is a drawing of four groups with their true sizes, not a map
// of the embeddings.
export const makePoints = (every = 1) => {
  const random = seeded(1978);
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  // A far point is drawn again, so that it does not go into the name of its group.
  const near = () => {
    const [dx, dy] = [normal(), normal()];
    return Math.hypot(dx, dy) < 2.4 ? [dx, dy] : near();
  };
  const points = [];
  GROUPS.forEach((group, index) => {
    for (let i = 0; i < group.passages; i++) {
      const [dx, dy] = near();
      const point = {
        group: index,
        x: group.x + dx * group.spreadX,
        y: group.y + dy * group.spreadY,
        from: { x: random(), y: random() },
      };
      if (i % every === 0) points.push(point);
    }
  });
  return points;
};
