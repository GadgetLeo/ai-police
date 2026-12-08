const fs = require('fs');
const os = require('os');
const path = require('path');

// Point the store at a fresh temp file and return its path.
function useTempDb(initial) {
  const db = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ml-')), 'links.json');
  process.env.MINI_LINKS_DB = db;
  if (initial) fs.writeFileSync(db, JSON.stringify(initial));
  return db;
}

module.exports = { useTempDb };
