import assert from 'node:assert/strict';
import { test } from 'node:test';

import { START, createReducer, segment } from '../src/lib/route.mjs';
import { constants } from './page.mjs';

const { steps, passes } = constants.projects.find((p) => p.passes);
const reduce = createReducer(passes);
const run = (state, ...types) => types.reduce((s, type) => reduce(s, { type }), state);

test('the passes follow the real order of the system', () => {
  const names = passes.map((pass) => pass.stops.map((s) => steps[s.step].name));
  const start = ['Queue', 'Lease', 'Workflow', 'Model call'];
  assert.deepEqual(names, [[...start, 'Approval'], [...start, 'Quality gate'], [...start, 'Quality gate']]);
  assert.deepEqual(passes.map((pass) => pass.stops[4].outcome), [undefined, 'refused', 'passed']);
});

test('the controls go through all passes and pause the automatic play', () => {
  const end = run(START, 'play', 'next', 'next', 'next', 'next');
  assert.deepEqual([end.pass, end.stop, end.playing], [0, 4, false]);
  assert.deepEqual([run(end, 'next').pass, run(end, 'next').stop], [1, 0]);
  assert.deepEqual([run(START, 'previous').pass, run(START, 'previous').stop], [2, 4]);
});

test('the figure does not start by itself after a manual action', () => {
  assert.equal(run(START, 'start').playing, true);
  assert.equal(run(START, 'next', 'start').playing, false);
  assert.equal(run(START, 'next', 'play').playing, true);
});

test('the automatic play stops after two full cycles', () => {
  const state = run(START, 'play', ...Array(29).fill('tick'));
  assert.equal(state.playing, true);
  assert.equal(run(state, 'tick').playing, false);
});

test('a step that is not in the pass opens the first pass that has it', () => {
  const gate = reduce(START, { type: 'step', step: 4 });
  assert.deepEqual([gate.pass, gate.stop], [1, 4]);
});

test('the line bows around a step that the pass skips', () => {
  const row = [{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 200, y: 0 }];
  assert.equal(segment(row, 0, 1, 300), 'M0 0 H100');
  assert.match(segment(row, 0, 2, 300), /C60 -44/);
});
