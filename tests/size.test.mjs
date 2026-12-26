import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';

import { html } from './page.mjs';

const LIMIT_KB = 140;

test(`the first load needs at most ${LIMIT_KB} KB of gzipped JavaScript`, () => {
  const scripts = [...html.matchAll(/<script\b([^>]*)\ssrc="(\/_next\/[^"]+)"([^>]*)>/g)]
    // Browsers that know modules skip the polyfills.
    .filter((m) => !/nomodule/i.test(m[1] + m[3]))
    .map((m) => m[2]);
  assert.ok(scripts.length > 0, 'found no scripts in the page');
  const bytes = scripts.reduce((sum, src) => sum + gzipSync(readFileSync(new URL(`../out${src}`, import.meta.url))).length, 0);
  assert.ok(bytes <= LIMIT_KB * 1024, `${(bytes / 1024).toFixed(1)} KB`);
});
