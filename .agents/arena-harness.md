# Arena harness adaptation

These skills were written for harnesses with a native Skill tool, subagents, and slash commands. This agent has none of those, so it reaches the same material through repo-local files and bash. This document is the single translation table: when a skill uses one of the terms below, apply the meaning in the right column.

## Loading a skill

The loader is the Skill tool here. One skill per call, always:

```bash
bash scripts/load-skill.sh list            # promoted catalog (engineering + productivity)
bash scripts/load-skill.sh <name>          # print that SKILL.md
bash scripts/load-skill.sh --dir <name>    # print its directory, to resolve sibling files it links to
bash scripts/load-skill.sh list --all      # also misc/ and in-progress/ (explicit use only)
```

A two-skill step is two calls, run in the order the step names them. After loading, follow the printed SKILL.md; resolve its relative links against the directory `--dir` printed.

## Invocation in this harness

There is no harness-side exclusion to lean on, so the marker is behavioural, and `AGENTS.md` carries it:

- **Model-invoked** (no marker in the catalog): load autonomously when the task matches the skill's `description`, or when another loaded skill tells you to load it.
- **User-invoked** (`[user-invoked]` in the catalog, from `disable-model-invocation: true`): load only when the user names the skill or asks for its workflow in those terms. A skill you are already running never chains into a user-invoked one; if a step needs one, ask the user to invoke it by name and wait.

`/name` mentions in router prose (`ask-matt`, bucket READMEs) are labels for the human, as upstream. In this harness the human invokes by writing the name, with or without the slash, in their message.

## Translations

| Skill says | Here it means |
| --- | --- |
| Call the Skill tool with "x" | Run `bash scripts/load-skill.sh x` and follow the printed SKILL.md. |
| Fresh session / fresh context window | A new turn, or one isolated pass seeded only by files: a short brief naming the goal, the input paths, and the done criterion. State that must survive lives in files and commits, never only in conversation. |
| Subagent, background agent | Dispatch one only if a real subagent tool exists in this harness. Otherwise run one isolated sequential pass: write its brief and its output to separate notes, finish it before resuming, and say in the report that it ran sequentially. Never claim a subagent ran when it did not. |
| Parallel sub-agents | Sequential passes with separate briefs and separate outputs, kept apart until aggregation. Concurrency is not promised. |
| Own worktree / own branch per ticket | Only when the workspace allows extra branches and worktrees. Otherwise: sequential ticket passes on the current or integration branch, one commit per ticket, frontier recomputed from the tracker files after each. Workspace branch instructions outrank skill branch steps. |
| `/clear` | Start the next pass or turn with no carried context beyond the files the skill names (ticket, spec, handoff). Write a handoff first if anything undecided lives only in conversation. |
| `/compact` | Write a handoff document (the `handoff` skill, when the user invokes it) or a dated summary file, and seed the next session from it. Verify its claims about branches, PRs, and issues before acting on them. |
| Run `/setup-matt-pocock-skills` first | It is user-invoked: ask the user to name it, then load it. Do not auto-run it as another skill's precondition. |
| Install via plugin, `link-skills.sh`, `agents/openai.yaml` | Upstream packaging for Claude Code, Codex, and other harnesses. This agent uses the loader above and needs no install. Touch packaging only when the user asks to publish or install elsewhere. |
| Claude Code hooks, `claude --bg`, ``claude agents`` | Upstream-only mechanics (for example `misc/git-guardrails-claude-code`, `in-progress/claude-handoff`). This agent cannot run them: use the portable equivalent instead (the `handoff` skill for hand-offs, repo checks and hooks files for guardrails) and say what you substituted. |

## Done means

- The right skills were loaded (or deliberately not loaded, per invocation), one per call, and their steps were followed rather than paraphrased from memory.
- Any fallback above (sequential instead of parallel, no worktree, no background agent) is named in the final report when it changed what the user would otherwise assume.
- The checks the loaded skill demands actually ran, and their output, not just their intention, is what got reported.
