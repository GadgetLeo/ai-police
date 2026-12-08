// Click counts per short code, persisted on each link entry in the store.
const store = require('./store');

function hit(code) {
  const data = store.load();
  const entry = data.links[code];
  if (!entry) return;
  entry.clicks = (entry.clicks || 0) + 1;
  entry.lastClickAt = new Date().toISOString();
  store.save(data);
}

function get(code) {
  const entry = store.load().links[code];
  return (entry && entry.clicks) || 0;
}

function all() {
  const out = {};
  for (const [code, entry] of Object.entries(store.load().links)) {
    out[code] = entry.clicks || 0;
  }
  return out;
}

module.exports = { hit, get, all };
