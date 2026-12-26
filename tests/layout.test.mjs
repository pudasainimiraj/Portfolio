import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { layoutMap } from '../src/lib/layout.mjs';
import { mapBoxes, placesOf } from '../src/lib/usage.mjs';
import { constants } from './page.mjs';

const source = readFileSync(new URL('../src/constants/usage.js', import.meta.url), 'utf8');
const { evidence } = await import(`data:text/javascript,${encodeURIComponent(source)}`);
const places = placesOf(constants.projects, constants.experience);
const skills = constants.skills.flatMap((group) => group.items);

for (const [name, width, height, small] of [
  ['desktop', 1088, 620, false],
  ['tablet', 705, 620, true],
  ['phone', 358, 600, true],
  ['small phone', 288, 600, true],
]) {
  test(`the map on a ${name} has 41 boxes, and none overlap`, () => {
    const { hubs, items } = mapBoxes(skills, places, evidence, small);
    const map = layoutMap(hubs, items, width, height);
    const boxes = [...hubs, ...items].map((box) => ({ ...box, ...map.get(box.id) }));
    assert.equal(boxes.length, 41);
    const overlaps = boxes.flatMap((a, i) =>
      boxes
        .slice(i + 1)
        .filter((b) => Math.abs(a.x - b.x) < (a.width + b.width) / 2 - 1 && Math.abs(a.y - b.y) < (a.height + b.height) / 2 - 1)
        .map((b) => `${a.id} and ${b.id}`)
    );
    assert.deepEqual(overlaps, []);
    assert.deepEqual(boxes.filter((b) => b.x - b.width / 2 < -1 || b.x + b.width / 2 > width + 1), []);
    assert.deepEqual([...layoutMap(hubs, items, width, height)], [...map], 'the same map each time');
  });
}
