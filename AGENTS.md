# Agent instructions

## Use the skills in this repo

This repo is a skill catalog, and the agent working here is expected to run these skills, not just edit them.

- **Check the catalog before acting.** When a task could match a skill (coding, debugging, planning, review, research, teaching, handoff), run `bash scripts/load-skill.sh list` and load every model-invoked skill whose description matches, one call per skill. If the flow is unclear, load `ask-matt`, the router, first.
- **Invocation is behavioural here.** Model-invoked skills load autonomously on a description match. User-invoked skills (marked `[user-invoked]` in the catalog) load only when the user names them or asks for their workflow in those terms, and a running skill never chains into another user-invoked skill: ask the user to invoke it by name instead. See [.agents/invocation.md](./.agents/invocation.md).
- **Sibling files** a SKILL.md links to resolve against `bash scripts/load-skill.sh --dir <name>`.
- **Harness translations.** Skills here were written for harnesses with a Skill tool, subagents, and slash commands. Whenever one says fresh session, subagent, background agent, worktree, `/clear`, or `/compact`, apply [.agents/arena-harness.md](./.agents/arena-harness.md) instead of improvising.

Done when: the matching skills were actually loaded and followed, and any fallback the translation table required is named in the report.

## Maintaining this repo

Skills live in bucket folders under `skills/`: `engineering/` (daily code work), `productivity/` (daily non-code workflow), `misc/` (kept, rarely used), `in-progress/` (beta, public, not shipped), `deprecated/` (retired). The first two are the **promoted** set: exactly what the loader's default `list` shows and what `.claude-plugin/plugin.json` ships.

- Every promoted skill needs a linked entry in the top-level `README.md` and in `plugin.json`'s `skills` array, and a human-facing docs page at `docs/<bucket>/<skill-name>.md` following [.agents/writing-docs.md](./.agents/writing-docs.md). Non-promoted skills appear in none of those.
- Bucket READMEs list their skills grouped into **User-invoked** and **Model-invoked** (promoted buckets) or flat (others), skill names linked to their `SKILL.md`.
- [`ask-matt`](./skills/engineering/ask-matt/SKILL.md) is the router map. Whenever a skill is added, renamed, removed, or re-routed, re-read it and update it in the same change: a stale router lies.
- Install wording lives in [.agents/install-block.md](./.agents/install-block.md) and is copied verbatim; [ADR 0002](./.agents/adr/0002-ship-as-a-claude-code-plugin.md) records why. Run `claude plugin validate . --strict` after touching either plugin manifest.
- `scripts/link-skills.sh` symlinks skills into local Claude Code (`~/.claude/skills`) and Codex (`~/.agents/skills`) directories for maintainers on those harnesses. This agent needs no install: it uses `scripts/load-skill.sh` against the repo itself.
- No em-dashes in any prose in this repo. Rewrite the sentence with a comma, colon, period, parentheses, or conjunction, whichever it actually wants; never a blind character substitution.
- Triage labels are canonical and unchanged: see `docs/agents/triage-labels.md`. Issues are judged against [`SCOPE.md`](./SCOPE.md).

After changing the loader, run `bash scripts/test-load-skill.sh`. After touching skill frontmatter, run `npm run check-frontmatter` (needs `npm ci` first).
