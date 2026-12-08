// Click counts, persisted alongside each link in the store.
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

module.exports = { hit, get };
