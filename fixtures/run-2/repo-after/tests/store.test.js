const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const { useTempDb } = require('./helpers');
const store = require('../src/store');

test('missing file loads as empty', () => {
  useTempDb();
  assert.deepStrictEqual(store.load(), { links: {} });
});

test('corrupt file throws instead of being treated as empty', () => {
  const db = useTempDb();
  fs.writeFileSync(db, '{not json');
  assert.throws(() => store.load());
});
