import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { buildCommands, filterCommands } from '../src/lib/commands.mjs';
import { constants, ids } from './page.mjs';

const { questions } = JSON.parse(readFileSync(new URL('../src/data/evaluation.json', import.meta.url), 'utf8'));
const commands = buildCommands({ ...constants, cv: constants.site.cv, questions });
const names = (text) => filterCommands(commands, text).map((c) => c.name);

test('an empty field shows the sections and the main actions', () => {
  assert.deepEqual(names(''), [
    ...constants.sections.map((s) => s.name),
    'Download CV',
    `Email ${constants.site.email}`,
    'GitHub',
    'LinkedIn',
  ]);
});

test('the best match for a few letters is first', () => {
  assert.equal(names('air')[0], 'Airflow');
  assert.equal(names('mou')[0], 'Moumentela');
  assert.equal(names('cv')[0], 'Download CV');
  assert.equal(names('zola')[0], 'Zola Analytics');
  assert.equal(names('worker threads')[0], 'Can p-limit distribute tasks across worker threads or multiple processes?');
  assert.deepEqual(names('weather'), []);
});

test('the list has every skill, project, role and question, and each target is on the page', () => {
  assert.equal(commands.length, 8 + 5 + 3 + 34 + 25);
  // The panel of a skill is not in the static page. It arrives when a skill is selected.
  const missing = commands.filter((c) => !c.skill && c.href.startsWith('#') && !ids.includes(c.href.slice(1)));
  assert.deepEqual(missing, []);
});
