const test = require('node:test');
const assert = require('node:assert');
const { makeCode } = require('../src/shorten');

test('makeCode returns a 4 character code', () => {
  assert.strictEqual(makeCode('https://example.com').length, 4);
});

test('makeCode differs for anagram urls (old char-sum collided)', () => {
  assert.notStrictEqual(makeCode('https://a.com/ab'), makeCode('https://a.com/ba'));
});

test('makeCode varies by attempt', () => {
  assert.notStrictEqual(makeCode('https://example.com', 0), makeCode('https://example.com', 1));
});

test('makeCode is stable for the same url', () => {
  assert.strictEqual(makeCode('https://example.com/a'), makeCode('https://example.com/a'));
});
