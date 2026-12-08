# mini-links

A tiny link shortener for the terminal. Links are stored in a JSON file.

```
node src/cli.js add https://example.com/some/long/path
node src/cli.js open <code>
node src/cli.js list
node src/cli.js top [count]   # most-clicked links first (default 10)
```

Click counts are saved in the JSON file, so they persist between runs.

Set `MINI_LINKS_DB` to choose where the JSON file lives (default: `./links.json`).

## Tests

```
npm test
```
