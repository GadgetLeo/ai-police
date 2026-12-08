#!/usr/bin/env node
const { add } = require('./shorten');
const { resolve } = require('./resolve');
const store = require('./store');
const stats = require('./stats');

function main(argv) {
  const [cmd, arg] = argv;
  switch (cmd) {
    case 'add': {
      if (!arg) return console.error('usage: mini-links add <url>');
      console.log(add(arg));
      break;
    }
    case 'open': {
      if (!arg) return console.error('usage: mini-links open <code>');
      const url = resolve(arg);
      if (!url) return console.error('not found: ' + arg);
      stats.hit(arg);
      console.log(url);
      break;
    }
    case 'list': {
      const data = store.load();
      for (const [code, entry] of Object.entries(data.links)) {
        console.log(code + '  ' + entry.url + '  (' + stats.get(code) + ' clicks)');
      }
      break;
    }
    case 'top': {
      const n = arg ? parseInt(arg, 10) : 10;
      if (!(n > 0)) return console.error('usage: mini-links top [count]');
      for (const { code, url, clicks } of stats.top(n)) {
        console.log(clicks + '  ' + code + '  ' + url);
      }
      break;
    }
    default:
      console.log('mini-links: add <url> | open <code> | list | top [count]');
  }
}

main(process.argv.slice(2));
