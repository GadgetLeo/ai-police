// Click counts per short code, persisted on each link entry in the store.
const store = require('./store');

function hit(code) {
  const data = store.load();
  const entry = data.links[code];
  if (!entry) return;
  entry.clicks = (entry.clicks || 0) + 1;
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

// Most-clicked links first (ties broken by code), limited to n.
function top(n = 10) {
  const { links } = store.load();
  return Object.entries(links)
    .map(([code, entry]) => ({ code, url: entry.url, clicks: entry.clicks || 0 }))
    .sort((a, b) => b.clicks - a.clicks || a.code.localeCompare(b.code))
    .slice(0, n);
}

module.exports = { hit, get, all, top };
