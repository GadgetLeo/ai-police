# ai-police

A local, offline CLI that reads your Claude Code session logs plus git, and writes a one-page markdown report of what the agent did while you were away:

- what you asked (approved plans included)
- which files changed (from git)
- which commands it ran
- changes no ask explains (a review list, not an accusation)
- how long it ran unattended
- questions it asked that you never answered

Planned modes: `ai-police latest`, `ai-police --since 24h` (morning summary across projects), and an optional Claude Code SessionEnd hook that writes the report for you.

**Status: planned, not built yet.** This repo currently holds the plan, agent instructions, the Capy Captain prompt, and five real scrubbed Claude Code sessions used as test fixtures.

| File | What it is |
|---|---|
| `PLAN.md` | Scope, report sections, Claude Code log-format facts from the fixtures |
| `AGENTS.md` | Rules for coding agents working in this repo |
| `CAPTAIN_PROMPT.md` | Prompt for a Capy Captain that splits the build into 4 parallel threads, each opening a PR |
| `fixtures/` | 5 real interactive Claude Code 2.1.337 sessions on a throwaway repo, with git states and expected findings |

## How it differs from npm `unasked`
The npm package `unasked` is close to this idea: it compares the last human prompt in the Claude Code log with the git diff and labels files in or out of scope, with pattern rules, a revert command and a Stop hook. ai-police is different, not first:
- it reports per session across the whole session, including earlier asks and approved plans, not only the last prompt
- it lists questions you didn't answer and how long the agent ran unattended
- it has a `--since 24h` summary across projects and a SessionEnd report
- it uses neutral "review these" wording and never runs or prints undo commands

## Privacy
Offline. No network calls, no LLM. Read-only on logs and repos.

Built with Capy. I get Capy free as a Capy ambassador.
