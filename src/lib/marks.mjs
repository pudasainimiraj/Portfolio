// Gives each mark with a link its number, through all texts of one project.
export const numbered = (...lists) => {
  let number = 0;
  return lists.map((marks = []) => marks.map((mark) => (mark.href ? { ...mark, number: ++number } : mark)));
};

// Splits a text at the marked words, in order. The parts joined give the same text, so a
// highlight never changes a sentence. Words that are not in the text are left out; the test
// in tests/marks.test.mjs reports them.
export const split = (text, marks = []) => {
  const parts = [];
  let at = 0;
  marks.forEach((mark) => {
    const start = text.indexOf(mark.text, at);
    if (start === -1) return;
    if (start > at) parts.push({ text: text.slice(at, start) });
    parts.push({ ...mark, marked: true });
    at = start + mark.text.length;
  });
  if (at < text.length) parts.push({ text: text.slice(at) });
  return parts;
};
