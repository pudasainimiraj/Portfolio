import assert from 'node:assert/strict';
import { test } from 'node:test';

import { FORMS, fit, project } from '../src/lib/cubes.mjs';
import { constants } from './page.mjs';

test('there is one form for each role and each degree, and each form has the same 64 cubes', () => {
  assert.equal(FORMS.length, constants.experience.length + constants.education.length);
  for (const form of FORMS) {
    assert.equal(form.length, 64);
    assert.equal(new Set(form.map(({ x, y, z }) => `${x},${y},${z}`)).size, 64, 'two cubes in one place');
  }
});

test('each form fits in its canvas', () => {
  for (const form of FORMS) {
    const { scale, dx, dy } = fit(form, 300, 320, 12);
    for (const cube of form) {
      const [x, y] = project(cube);
      assert.ok(x * scale + dx >= 0 && x * scale + dx <= 300 && y * scale + dy >= 0 && y * scale + dy <= 320);
    }
  }
});
