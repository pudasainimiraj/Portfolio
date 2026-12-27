import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { numbered, split } from '../src/lib/marks.mjs';
import { constants, hrefs } from './page.mjs';

const source = readFileSync(new URL('../src/constants/marks.js', import.meta.url), 'utf8');
const { marks } = await import(`data:text/javascript,${encodeURIComponent(source)}`);
const project = (title) => constants.projects.find((p) => p.title === title);
const texts = Object.entries(marks).flatMap(([title, fields]) =>
  Object.entries(fields).map(([field, list]) => ({ text: project(title)[field], list }))
);

test('every mark is in its sentence, in order, and the sentence stays equal', () => {
  for (const { text, list } of texts) {
    const parts = split(text, list);
    assert.deepEqual(parts.filter((p) => p.marked).map((p) => p.text), list.map((m) => m.text));
    assert.equal(parts.map((p) => p.text).join(''), text);
  }
});

test('the footnotes of a project have one row of numbers through all its texts', () => {
  const { description, metric } = marks['lob-m-e'];
  const [first, second] = numbered(description, metric);
  assert.deepEqual([...first, ...second].map((m) => m.number), [1, 2, 3, 4, 5, undefined, undefined, undefined, 6, 7]);
  assert.deepEqual(numbered(undefined, []), [[], []]);
});

test('every citation opens a file at a fixed commit, and the page has the link', () => {
  const links = texts.flatMap(({ list }) => list).filter((m) => m.href).map((m) => m.href);
  assert.equal(links.length, 16);
  for (const href of links) {
    assert.match(href, /\/(blob|tree)\/[0-9a-f]{40}\//);
    assert.equal(hrefs.filter((h) => h === href).length, 2, `${href}: in the text and in the list`);
  }
});

test('no link opens a file that holds credentials', () => {
  assert.deepEqual(hrefs.filter((h) => /docker-compose\.yml|frameprove\.py|\.env/.test(h)), []);
});
