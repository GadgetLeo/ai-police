const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

test('resolve finds a stored code', () => {
  const db = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ml-')), 'links.json');
  process.env.MINI_LINKS_DB = db;
  fs.writeFileSync(db, JSON.stringify({ links: { abcd: { url: 'https://example.com' } } }));
  const { resolve } = require('../src/resolve');
  assert.strictEqual(resolve('abcd'), 'https://example.com');
});
