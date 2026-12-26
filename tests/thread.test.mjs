import assert from 'node:assert/strict';
import { test } from 'node:test';

import { lengthAt, threadRoute } from '../src/lib/thread.mjs';

const layout = {
  start: { x: 998, y: 920 },
  headings: [
    { above: 940, top: 1084, middle: 1118 },
    { above: 4000, top: 4160, middle: 4194 },
    { above: 4900, top: 5060, middle: 5094 },
  ],
  left: 148,
  right: 1264,
  end: { x: 176, y: 7000 },
};
const route = threadRoute(layout);

test('the thread has one knot for each heading', () => {
  assert.deepEqual(route.knots, [{ x: 148, y: 1118 }, { x: 148, y: 4194 }, { x: 148, y: 5094 }]);
});

test('the thread leaves the margin only between two sections', () => {
  for (const [x, y] of route.points) {
    const inMargin = x <= layout.end.x;
    const between = layout.headings.some(({ above, top }) => y >= above && y <= top);
    assert.ok(inMargin || between || x === layout.start.x, `${x}, ${y}`);
  }
  assert.deepEqual(route.points[route.points.length - 1], [176, 7000]);
});

test('the line grows with the page and is complete at the button', () => {
  let last = -1;
  for (let y = 0; y <= 7100; y += 10) {
    const length = lengthAt(route, y);
    assert.ok(length >= last);
    last = length;
  }
  assert.equal(lengthAt(route, 900), 0);
  assert.equal(lengthAt(route, 7000), route.length);
  assert.equal(lengthAt(route, Infinity), route.length);
});
