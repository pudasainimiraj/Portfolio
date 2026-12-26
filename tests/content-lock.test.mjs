// The portfolio content must not change by accident. content-lock.json holds the text, the
// headings, the links and the metadata of the page. New text is allowed; lost text is not.
// To record a wanted change: npm run build && UPDATE_CONTENT_LOCK=1 npm test
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { test } from 'node:test';

import { headings, hrefs, ids, lines, meta, placeholders } from './page.mjs';

const file = new URL('./content-lock.json', import.meta.url);
// How many times each full line or link is on the page. A part of a line does not count:
// "SQL" must not hide behind "PostgreSQL".
const tally = (list) => Object.fromEntries([...new Set(list)].map((item) => [item, list.filter((i) => i === item).length]));
const lost = (locked, now) => Object.entries(locked).filter(([item, times]) => (now[item] || 0) < times);

if (process.env.UPDATE_CONTENT_LOCK) {
  const lock = { text: tally(lines()), headings, links: tally(hrefs), placeholders, meta };
  writeFileSync(file, `${JSON.stringify(lock, null, 2)}\n`);
}

const lock = JSON.parse(readFileSync(file, 'utf8'));

test('every locked text is on the page', () => {
  assert.deepEqual(lost(lock.text, tally(lines())), [], 'lost or changed text');
});

test('a highlight or a link inside a sentence does not change it', () => {
  assert.deepEqual(lines('<p>Hit@3 <strong>0.65</strong>, <a href="x">read</a> it<!-- -->.</p>'), ['Hit@3 0.65, read it.']);
});

test('the locked headings keep their order', () => {
  let from = 0;
  const moved = lock.headings.filter((heading) => {
    const at = headings.indexOf(heading, from);
    if (at === -1) return true;
    from = at + 1;
    return false;
  });
  assert.deepEqual(moved, [], 'lost, changed or moved headings');
});

test('every locked link is on the page', () => {
  assert.deepEqual(lost(lock.links, tally(hrefs)), [], 'lost or changed links');
});

test('the placeholders and the metadata are the same', () => {
  assert.deepEqual(lock.placeholders.filter((p) => !placeholders.includes(p)), []);
  assert.deepEqual(meta, lock.meta);
});

test('every link inside the page has a target', () => {
  const broken = hrefs.filter((href) => href.startsWith('#') && !ids.includes(href.slice(1)));
  assert.deepEqual(broken, []);
});
