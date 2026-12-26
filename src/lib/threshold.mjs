// What happens to a recorded question when ContextTrace refuses every answer below `line`.
export const result = ({ answerable, rank }) => {
  if (!answerable) return 'none';
  return rank && rank <= 3 ? 'right' : 'miss';
};

export const counts = (questions, line) => ({
  right: questions.filter((q) => result(q) === 'right' && q.score >= line).length,
  refused: questions.filter((q) => !q.answerable && q.score < line).length,
  lost: questions.filter((q) => q.answerable && q.score < line).length,
});

// Marks that would touch go to the next lane. `xs` are ascending positions in pixels.
export const lanes = (xs, gap) => {
  const ends = [];
  return xs.map((x) => {
    const free = ends.findIndex((end) => x - end >= gap);
    const lane = free === -1 ? ends.length : free;
    ends[lane] = x;
    return lane;
  });
};
