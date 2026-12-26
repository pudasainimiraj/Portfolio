// Words that say nothing about the topic of a question.
const STOP = new Set(
  'a an and are as at be but by can do does for from how i if in into is it my not of on or so than that the then there this to up use was what when which why will with you your'.split(' ')
);

export const words = (text) => new Set((text.toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => !STOP.has(w)));

// The recorded questions that share the most words with the typed text, best first. The page
// offers them as suggestions; it never answers a typed question with another one.
export const closestQuestions = (text, questions, max = 3) => {
  const typed = words(text);
  return questions
    .map((question) => ({ question, shared: [...words(question.question)].filter((w) => typed.has(w)).length }))
    .filter((q) => q.shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, max)
    .map((q) => q.question);
};
