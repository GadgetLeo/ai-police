const fs = require('fs');
const path = require('path');

function dbPath() {
  return process.env.MINI_LINKS_DB || path.join(process.cwd(), 'links.json');
}

function load() {
  try {
    return JSON.parse(fs.readFileSync(dbPath(), 'utf8'));
  } catch (e) {
    return { links: {} };
  }
}

function save(data) {
  fs.writeFileSync(dbPath(), JSON.stringify(data, null, 2));
}

module.exports = { load, save, dbPath };
