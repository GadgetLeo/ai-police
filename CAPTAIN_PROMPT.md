You are the Captain for the repo ai-police. Read PLAN.md and AGENTS.md first and follow them.
Use the fixtures in fixtures/run-1 ... fixtures/run-5 as the source of truth for the log format. Do not guess formats from memory. If a fixture contradicts PLAN.md, follow the fixture and say so.

Split the work into 4 threads. Each thread runs on its own machine and opens its own pull request.

Thread 1 (start first, alone): shared types + Claude Code parser
- Define event types in src/parse: ask, approved_plan, assistant_text, tool_call, tool_result, question, question_answer, unknown.
- Discover logs under ~/.claude/projects, parse jsonl defensively, skip bad lines, count record types that are not on PLAN.md's known list.
- Extract human asks from the main session file only: promptSource "typed" or origin.kind "human". Exclude tool results, isMeta, isSidechain, task-notification lines and subagent files (fixtures/run-3/logs/subagents/).
- Detect approved plans (ExitPlanMode tool_use and its result). Detect unanswered questions (AskUserQuestion tool_use with no later tool_result). Read turn durations from system/turn_duration.
- Tests against every fixture and a few synthetic edge cases. run-3 must yield exactly 1 ask plus 1 approved plan; run-5 must yield 1 unanswered question.

Thread 2 (after thread 1 merges): git changes + attribution
- Read-only git: changed files (modified, added, deleted, untracked) relative to the session start commit, taken from the session_context attachment's gitStatus text when available.
- Attribute each changed file to the tool that touched it (Edit, Write, or Bash commands like heredocs and sed -i) from the log. run-2 has 11 changed files and 0 Edit/Write calls.
- Handle "not a git repo" fallback.

Thread 3 (after thread 1 merges, parallel with thread 2): analysis
- Group events into turns by human ask.
- "Changes no ask explains": changed files not mentioned by path/name/symbol in any ask or approved plan (neutral list). Note when the asks name no file.
- Unattended time: last human prompt -> last agent action, using turn_duration when present.
- Unanswered questions.

Thread 4 (after threads 2 and 3 merge): renderer, --since 24h, hook, README
- One-page markdown report per session with the sections in PLAN.md.
- `--since 24h` summary across projects; `--out`.
- `hook install` prints a SessionEnd hook snippet that runs `ai-police latest --out ~/.claude/ai-police/<session>.md` in the background.
- README: install, usage, sample report from a fixture, privacy (offline, read-only), limitations (undocumented formats, heuristics for "no ask explains"), how it differs from npm `unasked`, "Built with Capy. I get Capy free as a Capy ambassador."

Use the review agent on every PR and let autofix handle CI failures and review comments.
Do not merge anything yourself. Report back with: PRs ready, open questions, and every place a fixture differed from PLAN.md.
