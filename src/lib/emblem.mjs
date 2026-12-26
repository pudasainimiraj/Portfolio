import { result } from './threshold.mjs';

// Every score of the evaluation is above 0.70. A spoke starts at 0.68, so that the difference shows.
const START = 0.68;
const round = (n) => Math.round(n * 10) / 10;

// The mark of the site: one spoke for each question, clockwise from the top. The length is the score.
export const spokes = (questions, inner, outer) => {
  const best = Math.max(...questions.map((q) => q.score));
  return questions.map((q, i) => {
    const angle = (i / questions.length) * 2 * Math.PI;
    const point = (radius) => [round(Math.sin(angle) * radius), round(-Math.cos(angle) * radius)];
    return {
      id: q.id,
      from: point(inner),
      to: point(inner + ((q.score - START) / (best - START)) * (outer - inner)),
      result: result(q),
    };
  });
};
