const test = require('node:test');
const assert = require('node:assert');
const { makeCode } = require('../src/shorten');

test('makeCode returns a 4 character code', () => {
  assert.strictEqual(makeCode('https://example.com').length, 4);
});

test('makeCode is stable for the same url', () => {
  assert.strictEqual(makeCode('https://example.com/a'), makeCode('https://example.com/a'));
});
