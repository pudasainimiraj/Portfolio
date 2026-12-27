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

// The width of the content and the size of the text in a window, as in globals.js and `column`.
const page = (window) => {
  const text = Math.min(Math.max(10 + window * 0.0042, 16), 22);
  const margin = window <= 640 ? 16 : Math.min(Math.max(window * 0.05, 32), 96);
  return { width: Math.floor(Math.min(window - margin * 2, text * 105)), scale: text / 16 };
};

const draw = (window) => {
  const { width, scale } = page(window);
  const { hubs, items } = mapBoxes(skills, places, evidence, width < 940 * scale, scale);
  const map = layoutMap(hubs, items, width, Math.round(620 * scale));
  return { width, boxes: [...hubs, ...items].map((box) => ({ ...box, ...map.get(box.id) })) };
};

test('the map has 61 boxes, and in no window from 320 to 3000 px do two of them overlap', () => {
  for (let window = 320; window <= 3000; window += 20) {
    const { width, boxes } = draw(window);
    assert.equal(boxes.length, 61);
    const overlaps = boxes.flatMap((a, i) =>
      boxes
        .slice(i + 1)
        .filter((b) => Math.abs(a.x - b.x) < (a.width + b.width) / 2 - 1 && Math.abs(a.y - b.y) < (a.height + b.height) / 2 - 1)
        .map((b) => `${a.id} and ${b.id}`)
    );
    assert.deepEqual(overlaps, [], `${window} px`);
    assert.deepEqual(boxes.filter((b) => b.x - b.width / 2 < -1 || b.x + b.width / 2 > width + 1), [], `${window} px`);
  }
});

test('the map is the same each time', () => {
  assert.deepEqual(draw(705), draw(705));
});
