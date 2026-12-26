// Reads the exported page the way a visitor does: text, links, headings and metadata.
import { readFileSync } from 'node:fs';

export const html = readFileSync(new URL('../out/index.html', import.meta.url), 'utf8');

// constants.js is an ES module in a package without "type": "module", so Node needs a data URL.
const source = readFileSync(new URL('../src/constants/constants.js', import.meta.url), 'utf8');
export const constants = await import(`data:text/javascript,${encodeURIComponent(source)}`);

const ENTITIES ={ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&(\w+);/g, (all, name) => ENTITIES[name] ?? all);

const body = html
  .slice(html.indexOf('<body'), html.indexOf('<script id="__NEXT_DATA__"'))
  .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, '');

export const lines = (fragment = body) =>
  decode(
    fragment
      // React writes a comment between two parts of one sentence, so no space may take its place.
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<\/a><a\b/g, '</a>\n<a')
      .replace(/<\/?(a|b|em|i|small|span|strong|sup)\b[^>]*>/g, '')
      .replace(/<[^>]*>/g, '\n')
  )
    // The footer prints the current year.
    .replace(/© \d{4}/g, '© YEAR')
    .split('\n')
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

const all = (source, pattern) => [...source.matchAll(pattern)].map((m) => decode(m[1]));

export const headings = [...body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => lines(m[2]).join(' '));
export const hrefs = all(body, /<a\b[^>]*?\shref="([^"]*)"/g);
export const ids = all(body, /\sid="([^"]*)"/g);
export const placeholders = all(body, /\splaceholder="([^"]*)"/g);
export const meta = [
  ...all(html, /<title>([^<]*)<\/title>/g),
  ...[...html.matchAll(/<(?:meta (?:name|property)|link rel)="(description|canonical|og:\w+|twitter:\w+)" (?:content|href)="([^"]*)"/g)].map(
    (m) => `${m[1]}: ${decode(m[2])}`
  ),
];
