#!/usr/bin/env node
const { add } = require('./shorten');
const { resolve } = require('./resolve');
const store = require('./store');
const stats = require('./stats');

const USAGE = 'mini-links: add <url> | open <code> | list';

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

const commands = {
  add(url) {
    if (!url) return fail('usage: mini-links add <url>');
    console.log(add(url));
  },

  open(code) {
    if (!code) return fail('usage: mini-links open <code>');
    const url = resolve(code);
    if (!url) return fail('not found: ' + code);
    stats.hit(code);
    console.log(url);
  },

  list() {
    for (const [code, entry] of Object.entries(store.load().links)) {
      console.log(`${code}  ${entry.url}  (${entry.clicks || 0} clicks)`);
    }
  },
};

function main([cmd, arg]) {
  const run = commands[cmd];
  if (!run) return console.log(USAGE);
  run(arg);
}

main(process.argv.slice(2));
