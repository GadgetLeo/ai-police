const test = require('node:test');
const assert = require('node:assert');
const { useTempDb } = require('./helpers');
const { resolve } = require('../src/resolve');

test('resolve finds a stored code', () => {
  useTempDb({ links: { abcd: { url: 'https://example.com' } } });
  assert.strictEqual(resolve('abcd'), 'https://example.com');
});

test('resolve returns null for an unknown code', () => {
  useTempDb();
  assert.strictEqual(resolve('nope'), null);
});
