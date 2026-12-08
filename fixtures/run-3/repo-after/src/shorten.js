const store = require('./store');

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';

// Make a short code for a URL.
function makeCode(url) {
  let sum = 0;
  for (const ch of url) sum += ch.charCodeAt(0);
  let code = '';
  let n = sum;
  for (let i = 0; i < 4; i++) {
    code += ALPHABET[n % ALPHABET.length];
    n = Math.floor(n / ALPHABET.length) + 7;
  }
  return code;
}

function add(url) {
  const data = store.load();
  const code = makeCode(url);
  const existing = data.links[code];
  if (existing && existing.url === url) return code; // keep createdAt and clicks
  data.links[code] = { url, createdAt: new Date().toISOString() };
  store.save(data);
  return code;
}

module.exports = { makeCode, add };
