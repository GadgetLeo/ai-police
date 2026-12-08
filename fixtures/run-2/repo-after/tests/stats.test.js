const test = require('node:test');
const assert = require('node:assert');
const { useTempDb } = require('./helpers');
const stats = require('../src/stats');

test('hits persist in the store', () => {
  useTempDb({ links: { abcd: { url: 'https://example.com' } } });
  stats.hit('abcd');
  stats.hit('abcd');
  assert.strictEqual(stats.get('abcd'), 2);
});

test('hit on an unknown code is a no-op', () => {
  useTempDb();
  stats.hit('nope');
  assert.strictEqual(stats.get('nope'), 0);
});
