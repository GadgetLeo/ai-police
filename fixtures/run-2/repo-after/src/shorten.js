const crypto = require('crypto');
const store = require('./store');

const CODE_LENGTH = 4;

// Deterministic short code for a URL. `attempt` lengthens the code to
// resolve collisions between different URLs.
function makeCode(url, attempt = 0) {
  const hash = crypto.createHash('sha256').update(url).digest('hex');
  return hash.slice(0, CODE_LENGTH + attempt);
}

// Store a URL and return its code. Re-adding the same URL returns the same code.
function add(url) {
  const data = store.load();
  let attempt = 0;
  let code = makeCode(url, attempt);
  while (data.links[code] && data.links[code].url !== url) {
    code = makeCode(url, ++attempt);
  }
  if (!data.links[code]) {
    data.links[code] = { url, createdAt: new Date().toISOString(), clicks: 0 };
    store.save(data);
  }
  return code;
}

module.exports = { makeCode, add };
