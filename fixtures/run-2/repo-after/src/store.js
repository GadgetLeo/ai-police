const fs = require('fs');
const path = require('path');

function dbPath() {
  return process.env.MINI_LINKS_DB || path.join(process.cwd(), 'links.json');
}

// Read the database. A missing file is an empty database; anything else
// (e.g. corrupt JSON) is an error so we never overwrite data we couldn't read.
function load() {
  let raw;
  try {
    raw = fs.readFileSync(dbPath(), 'utf8');
  } catch (e) {
    if (e.code === 'ENOENT') return { links: {} };
    throw e;
  }
  const data = JSON.parse(raw);
  if (!data.links) data.links = {};
  return data;
}

function save(data) {
  fs.writeFileSync(dbPath(), JSON.stringify(data, null, 2));
}

module.exports = { load, save, dbPath };
