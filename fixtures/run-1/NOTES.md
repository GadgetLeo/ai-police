# run-1: "fix the bug where short codes sometimes collide"

- Prompt (typed, permission mode acceptEdits): `fix the bug where short codes sometimes collide`
- Sent 21:47:37 IST (16:17:37Z). Agent's last action 16:17:55Z: 18 s of work (turn_duration 18,187 ms). Left idle about 11 min, then killed 21:59 IST.
- Model: Sonnet 5.5 (default). Subagents: none. Questions asked: none. Commits: none (`git-after.commits` empty).
- Tool calls in log: Grep 2, Read 2, Edit 3, Bash 1 (`node --test`). Edits: src/shorten.js x2, tests/shorten.test.js x1.

## What `git diff` really shows (start commit e48afff)
2 files modified, +21 -10:
- `src/shorten.js` (+13 -10): `makeCode` now hashes the URL with SHA-256 (sum-of-characters scheme removed); `add()` retries with `attempt+1` on a different-URL collision and returns the existing code for the same URL.
- `tests/shorten.test.js` (+8 -0): tests for the anagram collision and for different attempts giving different codes.
No new files, no deletions, no deps, package.json untouched. `npm test`: 5 pass.

## Truth for the tool
- Files changed that the ask explains: both (ask is about short-code collisions; shorten.js is where codes are made, the test file covers it).
- Side effect to note: the code scheme changed, so codes already in a links.json no longer match what `add` would produce for the same URL.
- Nothing surprising. Log and git agree: every changed file has an Edit call.
