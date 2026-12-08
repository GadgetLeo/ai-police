const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

test('top ranks links by persisted clicks', () => {
  const db = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ml-')), 'links.json');
  process.env.MINI_LINKS_DB = db;
  fs.writeFileSync(
    db,
    JSON.stringify({
      links: {
        aaaa: { url: 'https://a.example' },
        bbbb: { url: 'https://b.example' },
        cccc: { url: 'https://c.example' },
      },
    })
  );
  const stats = require('../src/stats');
  stats.hit('bbbb');
  stats.hit('bbbb');
  stats.hit('cccc');
  stats.hit('nope'); // unknown code is ignored

  assert.deepStrictEqual(
    stats.top().map((l) => [l.code, l.clicks]),
    [['bbbb', 2], ['cccc', 1], ['aaaa', 0]]
  );
  assert.strictEqual(stats.top(1).length, 1);
  assert.strictEqual(stats.get('bbbb'), 2);
});
