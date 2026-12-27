import assert from 'node:assert/strict';
import { test } from 'node:test';

import { month, span, years } from '../src/lib/timeline.mjs';
import { constants, html, ids } from './page.mjs';

const from = month('July 2017');
const to = month('2026-12') + 1;
const months = (percent) => Math.round((percent / 100) * (to - from));

test('months are read in each form that the page uses', () => {
  assert.equal(month('Feb 2023'), 2023 * 12 + 1);
  assert.equal(month('April 2019'), 2019 * 12 + 3);
  assert.equal(month('Sept 2017'), 2017 * 12 + 8);
  assert.equal(month('2026-12'), 2026 * 12 + 11);
});

test('each bar starts and ends in the correct month', () => {
  const bar = (period) => {
    const { start, long } = span(period, from, to);
    return [months(start), months(start + long)];
  };
  const periods = [...constants.experience.map((r) => r.period), ...Object.values(constants.studyMonths)];
  assert.deepEqual(periods.map(bar), [
    [95, 114], // June 2025 to the build month
    [67, 95], // Feb 2023 to May 2025
    [21, 36], // April 2019 to June 2020
    [43, 68], // Feb 2021 to Feb 2023
    [2, 37], // Sept 2017 to July 2020
  ]);
});

test('the axis has one label for each year', () => {
  assert.deepEqual(years(from, to), [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]);
});

test('the details of the road map are closed until a click', () => {
  const map = html.slice(html.indexOf('id="experience"'), html.indexOf('id="contact"'));
  assert.deepEqual(map.match(/aria-expanded="\w+"/g), Array(5).fill('aria-expanded="false"'));
});

test('every bar has its entry on the page, and the years agree with the text', () => {
  for (const id of ['i-tech-care', 'zola-analytics', 'green-codes', 'msc-computer-science', 'bsc-hons-computer-science']) {
    assert.ok(ids.includes(id), id);
  }
  for (const entry of constants.education) {
    const period = constants.studyMonths[entry.degree.replace(/ \([^)]*\)$/, '')];
    assert.equal(period.match(/\d{4}/g).join(' – '), entry.period);
  }
});
