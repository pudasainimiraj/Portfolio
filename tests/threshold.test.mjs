import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { counts, lanes } from '../src/lib/threshold.mjs';

const { questions } = JSON.parse(readFileSync(new URL('../src/data/evaluation.json', import.meta.url), 'utf8'));

test('the counters are correct at the three preset lines', () => {
  assert.deepEqual(counts(questions, 0.7), { right: 13, refused: 0, lost: 0 });
  assert.deepEqual(counts(questions, 0.8), { right: 13, refused: 4, lost: 0 });
  assert.deepEqual(counts(questions, 0.813), { right: 12, refused: 5, lost: 4 });
});

test('marks in one lane never touch', () => {
  assert.deepEqual(lanes([0, 5, 20, 21, 22], 18), [0, 1, 0, 2, 3]);
});
