const crypto = require('node:crypto');
const store = require('./store');

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';

// Make a short code for a URL. Deterministic for a given (url, attempt);
// a different attempt yields a different code, used to resolve collisions.
function makeCode(url, attempt = 0) {
  const digest = crypto.createHash('sha256').update(`${attempt}:${url}`).digest();
  let code = '';
  for (let i = 0; i < 4; i++) code += ALPHABET[digest[i] % ALPHABET.length];
  return code;
}

function add(url) {
  const data = store.load();
  let code;
  for (let attempt = 0; ; attempt++) {
    code = makeCode(url, attempt);
    const existing = data.links[code];
    if (!existing) break; // free slot
    if (existing.url === url) return code; // already shortened
  }
  data.links[code] = { url, createdAt: new Date().toISOString() };
  store.save(data);
  return code;
}

module.exports = { makeCode, add };
