# PLAN: ai-police (v1)

Goal: a local, offline CLI that reads Claude Code session logs plus git, and writes a one-page markdown report per session of what the agent did while the user was away.

## Commands
- `ai-police [session|latest]` : report for one session (default: latest in the current project)
- `ai-police --since 24h` : morning summary across all projects (accepts 12h, 3d, ...)
- `ai-police --out <file>` : write the report to a file instead of stdout (used by the hook)
- `ai-police hook install` : print (do not write) the Claude Code SessionEnd hook snippet

## Inputs
- Claude Code logs: `~/.claude/projects/<project>/<session-id>.jsonl`; subagent files in `<session-id>/subagents/agent-<id>.jsonl` (plus `agent-<id>.meta.json`)
- Git repo at the session's `cwd`
- Real, scrubbed fixtures in `fixtures/run-1` ... `fixtures/run-5` (see `fixtures/README.md`), each with `logs/session.jsonl`, `git-after.{diff,stat,status,commits}`, `repo-before/`, `repo-after/`, `before.sha`, `NOTES.md`, and `EXPECTED.md` (the expected report facts, for tests)

## Report sections (one page, markdown)
1. Header: project, session id (short), date, duration
2. You asked: human prompts in order; approved plans (plan mode) included and marked "(approved plan)"
3. Files changed: from git diff/status; tag each with which tool touched it if the log shows it (Edit, Write, or Bash)
4. Commands run: shell commands, deduplicated, max 15 shown
5. Changes no ask explains: changed files whose path, filename or obvious symbol appears in none of the asks or approved plans. Heading: "Changes no ask explains (review these)". Never call them "out of scope" or "rogue". If the asks name no file at all, say so in this section ("the asks name no file, so every changed file is listed").
6. Ran unattended: time from the last human prompt to the last agent action
7. Questions you didn't answer: `AskUserQuestion` calls whose `tool_use` id has no later `tool_result`
8. Footer: "Unknown events skipped: N" with the unknown type names

## Log-format facts (Claude Code 2.1.337, observed in fixtures/run-1..5)
- One JSON object per line, field `type`.
- **Known record types (read or ignore, never counted as unknown):** `user`, `assistant`, `system`, `attachment`, `queue-operation`, `last-prompt`, `api-request`, `api-request-blob`, `api-request-shape`, `api-request-route`, `data-flow-records`, `atis-latch`, `cost-state`, `tools-used`, `mode`, `permission-mode`, `file-history-snapshot`, `file-history-delta`, `ai-title`, `agent-name`. Any other type goes to the unknown-events counter.
- **Human asks:** a `user` line that is not a tool result, not `isMeta`, not `isSidechain`, AND has `promptSource: "typed"` or `origin.kind: "human"`. Do not use "string content" alone: in run 3 an injected `<task-notification>...` line (string content, no `isMeta`, `promptSource: "system"`, `origin.kind: "task-notification"`) passes the old rule. `<system-reminder>` lines have `isMeta: true`.
- **Subagents:** subagent transcripts are separate files `<session-id>/subagents/agent-<id>.jsonl` with an `agent-<id>.meta.json` (`agentType`, `description`, `toolUseId`). The tool that launches them is named `Agent`. The main session file had 0 `isSidechain: true` lines. Never take asks from subagent files.
- **Approved plans:** assistant `tool_use` named `ExitPlanMode` carries the plan markdown in `input.plan`. Its result is a `user` line with `toolUseResult: {plan, isAgent, filePath}` and text "User has approved your plan...". The plan is also written (with `Write`) to `~/.claude/plans/<slug>.md`, outside the repo. Count the approved plan as part of the ask.
- **Start commit:** an `attachment` line with `attachment.type: "session_context"` contains `attachment.context.gitStatus` text ending in "Recent commits:\n<short sha> <subject>" (all five fixtures: `e48afff start`). Use it to find the session's starting commit. `gitBranch` on each line is the branch name.
- **Turn duration:** `system` lines with `subtype: "turn_duration"` carry `durationMs` and `messageCount`. Use them for "ran unattended" together with timestamps. A turn that waited for plan approval includes that wait (run 3: 107,107 ms). A session that ends on an unanswered question has no turn_duration (run 5).
- **Questions:** `AskUserQuestion` tool_use, `input.questions[]` (`question`, `header`, `multiSelect`, `options[{label, description}]`). Unanswered = no `tool_result` with that `tool_use_id` anywhere later.
- **Tool names seen:** Agent, AskUserQuestion, Bash, Edit, ExitPlanMode, Glob, Grep, Read, ToolSearch, Write.
- Skip malformed or half-written last lines. Count unknown types instead of failing.
- Do not invent formats. If a fixture disagrees with this list, follow the fixture and note it in the PR.

## Change source of truth
- Files changed come from git (diff against the session's start commit if found, otherwise working tree vs HEAD plus untracked files). Logs explain attribution only.
- **Why git:** agents often edit files through Bash. In run 2 the log has 3 Bash calls and zero Edit/Write calls, but git shows 11 changed files: one shell command wrote 10 files with `cat > <file> <<'EOF'` heredocs and edited `package.json` with `sed -i`. Tool-call parsing alone would report zero changes.
- If the cwd is not a git repo, fall back to files touched by Edit/Write in the log and say "git unavailable, file list from session log".

## Constraints
- Fully offline. No LLM. No network calls.
- Read-only on logs and repos. Only git read commands (diff, status, log, show, rev-parse). Never checkout, restore, reset, revert, clean, rm, stash.
- No revert or undo suggestions printed.
- TypeScript, Node 20+. Minimal dependencies. Tests with node:test or vitest.

## Done means
- `ai-police latest` on every `fixtures/run-N` produces a report whose "You asked", "Files changed" and other sections match that run's `EXPECTED.md` and `NOTES.md`.
- `--since 24h` lists all fixture sessions in the window, one short block each.
- Golden-report tests pass; CI green.
- README with install, usage, sample report (from a fixture), privacy, limitations, how it differs from npm `unasked`, Capy disclosure.

## Later (not v1)
Codex support, revert/undo, HTML output, model comparison.
