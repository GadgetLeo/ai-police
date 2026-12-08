# mini-links

A tiny link shortener for the terminal. Links are stored in a JSON file.

```
node src/cli.js add https://example.com/some/long/path
node src/cli.js open <code>
node src/cli.js list
```

Set `MINI_LINKS_DB` to choose where the JSON file lives (default: `./links.json`).

## Tests

```
npm test
```
