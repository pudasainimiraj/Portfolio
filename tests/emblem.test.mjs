import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { spokes } from '../src/lib/emblem.mjs';
import { html } from './page.mjs';

const { questions } = JSON.parse(readFileSync(new URL('../src/data/evaluation.json', import.meta.url), 'utf8'));

test('the mark has a spoke for each question, and the length follows the score', () => {
  const length = ({ from, to }) => Math.hypot(to[0] - from[0], to[1] - from[1]);
  const marks = spokes(questions, 24, 93);
  assert.equal(marks.length, 25);
  const byScore = [...marks.keys()].sort((a, b) => questions[a].score - questions[b].score);
  byScore.slice(1).forEach((i, n) => assert.ok(length(marks[i]) > length(marks[byScore[n]]) - 0.2));
  assert.ok(Math.min(...marks.map(length)) > 5, 'a spoke is too short to see');
});

test('the exported page has the mark in the header and in the contact band', () => {
  const marks = [...html.matchAll(/<svg[^>]*viewBox="-100 -100 200 200"[\s\S]*?<\/svg>/g)].map((m) => m[0]);
  assert.equal(marks.length, 2);
  assert.equal(marks[0].match(/M[-\d.,]+L/g).length, 25);
  assert.equal(marks[1].match(/data-result=/g).length, 25);
});
