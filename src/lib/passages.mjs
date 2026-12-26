import { seeded } from './random.mjs';

// The passages of the evaluation index of ContextTrace, by repository. Source: the table "Per
// repository" in docs/EVALUATION.md of the ContextTrace repo.
export const GROUPS = [
  { repo: 'p-queue', passages: 1403, x: 0.3, y: 0.2, spreadX: 0.2, spreadY: 0.13 },
  { repo: 'p-limit', passages: 500, x: 0.8, y: 0.15, spreadX: 0.12, spreadY: 0.08 },
  { repo: 'yocto-queue', passages: 51, x: 0.27, y: 0.93, spreadX: 0.07, spreadY: 0.025 },
  { repo: 'p-defer', passages: 24, x: 0.484, y: 0.62, spreadX: 0.008, spreadY: 0.09 },
];
export const TOTAL = GROUPS.reduce((sum, group) => sum + group.passages, 0);

// One point for each passage, or for each `every`-th passage on a small screen. The place is a
// share of the canvas. It is a drawing of four groups with their true sizes, not a map of the
// embeddings.
export const makePoints = (every = 1) => {
  const random = seeded(1978);
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  // A place outside of the canvas is drawn again, so that every passage is in the picture.
  const inside = (centre, spread) => {
    const place = centre + normal() * spread;
    return place > 0 && place < 1 ? place : inside(centre, spread);
  };
  const points = [];
  GROUPS.forEach((group, index) => {
    for (let i = 0; i < group.passages; i++) {
      const point = {
        group: index,
        x: inside(group.x, group.spreadX),
        y: inside(group.y, group.spreadY),
        phase: random() * Math.PI * 2,
        pace: 0.25 + random() * 0.5,
      };
      if (i % every === 0) points.push(point);
    }
  });
  return points;
};
