import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { neighbours, placesOf, slug, usedIn } from '../src/lib/usage.mjs';
import { constants, ids } from './page.mjs';

const source = readFileSync(new URL('../src/constants/usage.js', import.meta.url), 'utf8');
const { evidence } = await import(`data:text/javascript,${encodeURIComponent(source)}`);
const { experience, projects, skills } = constants;
const places = placesOf(projects, experience);
const all = skills.flatMap((group) => group.items);

test('every skill was used in one place or more', () => {
  assert.equal(all.length, 53);
  assert.deepEqual(all.filter((skill) => usedIn(skill, places, evidence).length === 0), []);
});

test('every hand-made proof is in the text of its project or role', () => {
  const text = (name) => {
    const project = projects.find((p) => p.title === name);
    if (project) return [project.tagline, project.description, project.metric, ...(project.steps || []).map((s) => s.text)].join('\n');
    return experience.find((r) => r.company === name).bullets.join('\n');
  };
  for (const [skill, proofs] of Object.entries(evidence)) {
    assert.ok(all.includes(skill), skill);
    for (const [name, proof] of Object.entries(proofs)) {
      if (!proof.startsWith('https://github.com/pudasainimiraj/')) assert.ok(text(name).includes(proof), `${skill}: ${proof}`);
    }
  }
});

test('every technology of a project or a role is in the skills section', () => {
  const named = [...projects.flatMap((p) => p.tags), ...experience.flatMap((r) => r.stack)];
  assert.deepEqual(named.filter((name) => !all.includes(name)), []);
});

test('the match is exact', () => {
  const names = (skill) => usedIn(skill, places, evidence).map((p) => p.name);
  assert.deepEqual(names('Airflow'), ['OpenAQ Data Platform', 'I Tech Care']);
  assert.deepEqual(names('SQL'), ['I Tech Care', 'Zola Analytics']);
});

test('neighbours share a place with the skill', () => {
  const near = neighbours('Java', all, places, evidence);
  assert.deepEqual([...near].sort(), ['AWS', 'Next.js', 'Node.js', 'React', 'Serverless CI/CD', 'Spring Boot']);
  assert.equal(neighbours('', all, places, evidence).size, 0);
});

test('every place has a target on the page', () => {
  assert.deepEqual(places.filter((p) => !ids.includes(p.id)), []);
  assert.equal(slug('OpenAQ Data Platform'), 'openaq-data-platform');
});
