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

const draw = (width) => {
  const { hubs, items } = mapBoxes(skills, places, evidence, width < 900);
  const map = layoutMap(hubs, items, width, 620);
  return [...hubs, ...items].map((box) => ({ ...box, ...map.get(box.id) }));
};

test('the map has 41 boxes, and at no width from 288 to 1088 px do two of them overlap', () => {
  for (let width = 288; width <= 1088; width += 8) {
    const boxes = draw(width);
    assert.equal(boxes.length, 41);
    const overlaps = boxes.flatMap((a, i) =>
      boxes
        .slice(i + 1)
        .filter((b) => Math.abs(a.x - b.x) < (a.width + b.width) / 2 - 1 && Math.abs(a.y - b.y) < (a.height + b.height) / 2 - 1)
        .map((b) => `${a.id} and ${b.id}`)
    );
    assert.deepEqual(overlaps, [], `${width} px`);
    assert.deepEqual(boxes.filter((b) => b.x - b.width / 2 < -1 || b.x + b.width / 2 > width + 1), [], `${width} px`);
  }
});

test('the map is the same each time', () => {
  assert.deepEqual(draw(705), draw(705));
});
