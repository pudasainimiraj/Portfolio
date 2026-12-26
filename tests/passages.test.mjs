import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { GROUPS, TOTAL, makePoints } from '../src/lib/passages.mjs';

const { questions } = JSON.parse(readFileSync(new URL('../src/data/evaluation.json', import.meta.url), 'utf8'));

test('the field has one point for each of the 1,978 passages', () => {
  const points = makePoints();
  assert.equal(TOTAL, 1978);
  assert.equal(points.length, TOTAL);
  assert.deepEqual(
    GROUPS.map((group, i) => points.filter((p) => p.group === i).length),
    [1403, 500, 51, 24]
  );
  assert.ok(points.every((p) => p.x > 0 && p.x < 1 && p.y > 0 && p.y < 1), 'every point is on the canvas');
});

test('every visitor gets the same field', () => {
  assert.deepEqual(makePoints(), makePoints());
});

test('each recorded question belongs to a group', () => {
  assert.deepEqual(questions.filter((q) => !GROUPS.some((group) => group.repo === q.repo)), []);
});
