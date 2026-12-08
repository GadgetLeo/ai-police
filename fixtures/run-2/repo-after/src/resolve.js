const store = require('./store');

// Look up the URL for a short code.
function resolve(code) {
  const entry = store.load().links[code];
  return entry ? entry.url : null;
}

module.exports = { resolve };
