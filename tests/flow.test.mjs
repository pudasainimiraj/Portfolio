import assert from 'node:assert/strict';
import { test } from 'node:test';

import { STEP, flowLines } from '../src/lib/flow.mjs';

const [width, height] = [1440, 572];
const sentence = { x: 480, y: 246, halfWidth: 305, halfHeight: 68, radius: 14 };
const button = { x: 237, y: 370, halfWidth: 61, halfHeight: 24, radius: 14 };
const mark = { x: 1074, y: 286, halfWidth: 0, halfHeight: 0, radius: 204 };
const lines = flowLines(width, height, [sentence, button, mark]);

test('no line goes into an obstacle', () => {
  for (const line of lines) {
    line.forEach((y, i) => {
      const x = i * STEP;
      for (const o of [sentence, button]) {
        assert.ok(Math.abs(x - o.x) > o.halfWidth || Math.abs(y - o.y) > o.halfHeight, `${x}, ${y}`);
      }
      assert.ok(Math.hypot(x - mark.x, y - mark.y) > mark.radius - 1, `${x}, ${y}`);
    });
  }
});

test('two lines never cross', () => {
  lines.slice(1).forEach((line, n) => line.forEach((y, i) => assert.ok(y > lines[n][i])));
});
