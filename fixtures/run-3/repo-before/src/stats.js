// Click counts per short code.
const counts = {};

function hit(code) {
  counts[code] = (counts[code] || 0) + 1;
}

function get(code) {
  return counts[code] || 0;
}

function all() {
  return { ...counts };
}

module.exports = { hit, get, all };
