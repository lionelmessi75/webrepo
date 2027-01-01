---
"mattpocock-skills": patch
---

Adapt the skills for the Arena coding agent: `scripts/load-skill.sh` loads a skill by name (the default catalog lists the promoted set and marks user-invoked skills), operative "call the Skill tool" steps now run the loader, invocation is enforced by `AGENTS.md` rather than harness exclusion, and `.agents/arena-harness.md` translates fresh-session, subagent, worktree, and `/compact` steps to what this harness can actually do. Loader tests run in CI beside the frontmatter check.
