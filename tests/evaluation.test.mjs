// The recorded ContextTrace data must agree with the numbers that the page states.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { closestQuestions } from '../src/lib/closest.mjs';

const read = (name) => JSON.parse(readFileSync(new URL(`../src/data/${name}.json`, import.meta.url), 'utf8'));
const { questions } = read('evaluation');
const answers = read('recordedAnswers');

test('the recorded run gives Hit@3 0.65 on the 20 answerable questions', () => {
  const answerable = questions.filter((q) => q.answerable);
  assert.equal(questions.length, 25);
  assert.equal(answerable.length, 20);
  assert.equal(answerable.filter((q) => q.rank && q.rank <= 3).length / 20, 0.65);
});

test('each question has three passages with a GitHub link, an author and a score', () => {
  for (const q of questions) {
    assert.equal(answers[q.id].length, 3, q.id);
    assert.equal(answers[q.id][0].score, q.score, q.id);
    assert.equal(answers[q.id].findIndex((r) => r.labelled) + 1, q.rank && q.rank <= 3 ? q.rank : 0, q.id);
    for (const r of answers[q.id]) assert.ok(r.url.startsWith('https://github.com/sindresorhus/') && r.author, q.id);
  }
});

test('the suggestions share words with the typed text', () => {
  assert.equal(closestQuestions('Why does the queue stop after one task fails?', questions)[0].id, 'q03');
  assert.deepEqual(closestQuestions('how is the weather', questions), []);
});
