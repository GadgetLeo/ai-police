const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

process.env.MINI_LINKS_DB = path.join(
  fs.mkdtempSync(path.join(os.tmpdir(), 'mini-links-')),
  'links.json'
);

const store = require('../src/store');
const stats = require('../src/stats');
const { add } = require('../src/shorten');

test('hits persist across store reloads', () => {
  const code = add('https://example.com/stats');
  stats.hit(code);
  stats.hit(code);
  assert.strictEqual(stats.get(code), 2);
  assert.strictEqual(store.load().links[code].clicks, 2);
});

test('unknown codes are ignored', () => {
  stats.hit('zzzz');
  assert.strictEqual(stats.get('zzzz'), 0);
  assert.strictEqual(store.load().links.zzzz, undefined);
});

test('old-format entries read as 0 clicks', () => {
  store.save({ links: { old1: { url: 'https://old.example', createdAt: 'x' } } });
  assert.strictEqual(stats.get('old1'), 0);
  assert.deepStrictEqual(stats.all(), { old1: 0 });
});

test('re-adding a url keeps its clicks', () => {
  store.save({ links: {} });
  const code = add('https://example.com/keep');
  stats.hit(code);
  add('https://example.com/keep');
  assert.strictEqual(stats.get(code), 1);
});
