const test = require('node:test');
const assert = require('node:assert');
const { useTempDb } = require('./helpers');
const { makeCode, add } = require('../src/shorten');
const { resolve } = require('../src/resolve');

test('makeCode returns a 4 character code', () => {
  assert.strictEqual(makeCode('https://example.com').length, 4);
});

test('makeCode is stable for the same url', () => {
  assert.strictEqual(makeCode('https://example.com/a'), makeCode('https://example.com/a'));
});

test('add round-trips through resolve', () => {
  useTempDb();
  assert.strictEqual(resolve(add('https://example.com/x')), 'https://example.com/x');
});

test('add is idempotent for the same url', () => {
  useTempDb();
  assert.strictEqual(add('https://example.com/x'), add('https://example.com/x'));
});

test('add does not overwrite a different url on code collision', () => {
  const db = useTempDb();
  const a = 'https://example.com/a';
  const b = 'https://example.com/b';
  // Pre-seed b's natural code with a different URL to force a collision.
  require('fs').writeFileSync(db, JSON.stringify({ links: { [makeCode(b)]: { url: a } } }));
  const code = add(b);
  assert.notStrictEqual(code, makeCode(b));
  assert.strictEqual(resolve(code), b);
  assert.strictEqual(resolve(makeCode(b)), a);
});
