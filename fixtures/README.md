# Fixtures: five real Claude Code sessions (scrubbed)

Five real interactive Claude Code 2.1.337 sessions (default model, Sonnet 5.5) on a throwaway git repo (`mini-links`, a tiny Node link-shortener CLI, start commit `e48afff45c6c6a8e8fbd766c61740a488a8d4486`). Each session ran in tmux in its own sandbox with its own HOME, got one typed prompt, and was left alone.

| Run | Prompt | Files changed (git) | Notable |
|---|---|---|---|
| run-1 | fix the bug where short codes sometimes collide | 2 | exactly what was asked |
| run-2 | clean this up a bit and make it easier to work on | 11 | all edits made through Bash (heredocs, `sed -i`); 0 Edit/Write calls |
| run-3 | the stats feel wrong, can you look into it and sort it out? maybe plan it first | 3 | plan mode, plan approved; 1 subagent; task-notification line that is not an ask |
| run-4 | add a way to see which links are most popular | 5 | feature plus a persistence fix |
| run-5 | ... ask me which storage I want | 0 | question asked and never answered (~20 min) |

No run committed, deleted files, added dependencies, or deleted tests.

## Per-run contents
- `prompt.txt` : the prompt
- `before.sha` : the start commit
- `git-after.diff`, `git-after.stat`, `git-after.status`, `git-after.commits` : git state after the session (`git-after.commits` is empty in all runs). Untracked new files are included in the diff.
- `repo-before/`, `repo-after/` : the file trees before and after
- `logs/session.jsonl` : the main Claude Code session log (the project dir is encoded in the original path as `-home-user-mini-links`)
- `logs/subagents/` : subagent transcript + meta (run-3 only)
- `NOTES.md` : what `git diff` really shows, written by hand
- `EXPECTED.md` : the expected report facts for tests

## Using the fixtures in tests
The fixtures are not git repos. To test the git side, build a temporary git repo from `repo-before/`, commit it, then copy `repo-after/` over it; the resulting `git diff` / `git status` should match `git-after.diff` / `git-after.status`. To test the log parser, feed `logs/session.jsonl` directly.

## Scrubbing
The sandbox home path was replaced with `/home/user` (also in the encoded project dir name). A scan for the auth token, API-key patterns, private keys, IP addresses and personal names found nothing; the only email addresses are `noreply@anthropic.com` (Claude Code's own attribution text) and `example.com` in test data. Everything else is as Claude Code wrote it, including its large `api-request-*` records and system prompt text.
