# AGENTS.md for ai-police

## What this repo is
A local CLI that reads Claude Code session logs and git, and reports per session: what the user asked, what changed, commands run, changes no ask explains, unattended time, unanswered questions.

## Rules
- Read-only on user data: never write to `~/.claude` or the user's repo. Output goes to stdout or the `--out` file only.
- Git: read commands only (diff, status, log, show, rev-parse). Never checkout, restore, reset, revert, clean, stash, rm.
- No network calls. No LLM calls. No telemetry.
- Log formats are undocumented and change. Parse defensively, skip bad lines, count unknown record types, never crash on them.
- Wording in output is neutral: "Changes no ask explains (review these)". Never "out of scope", "rogue", "unauthorized".
- Asks come only from the main session file. A human ask has `promptSource: "typed"` or `origin.kind: "human"`; exclude tool results, `isMeta`, `isSidechain`, task-notification lines and subagent files. Include approved plans (`ExitPlanMode`).
- Files changed come from git, not from Edit/Write tool calls (agents edit through Bash heredocs and `sed`).
- Fixtures in `fixtures/` are real scrubbed sessions. Do not edit or add to real transcripts. Synthetic fixtures are fine to add under `fixtures/synthetic/`.

## Layout
- src/discover    find Claude Code log files, map to projects
- src/parse       Claude Code jsonl parser -> events
- src/asks        human asks + approved plans
- src/git         changed files from git (read-only), start commit from session_context gitStatus
- src/analyze     turns, unattended time, unanswered questions, changes no ask explains
- src/render      markdown report + --since summary
- src/hook        SessionEnd hook snippet (printed, not installed)
- fixtures/run-N  real sessions + git states + NOTES.md + EXPECTED.md
- test/

## Checks before opening a PR
- npm test passes
- npm run build passes (tsc)
- `node dist/cli.js latest` on each `fixtures/run-N` matches its EXPECTED.md
- No git write command appears anywhere in src/
