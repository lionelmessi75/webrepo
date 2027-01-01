# Model-invoked vs user-invoked

Every `SKILL.md` in this repo is a skill. The one axis that splits them is **invocation**, who can reach it:

- **User-invoked**: reachable **only by the human naming it**. Marker: `disable-model-invocation: true` in the frontmatter (the source of truth here; `bash scripts/load-skill.sh list` surfaces it as `[user-invoked]`), paired upstream with `policy.allow_implicit_invocation: false` in `agents/openai.yaml` (Codex). The `description` is **human-facing**: a one-line summary read by a person browsing slash-commands. Strip trigger lists ("Use when the user says…").
- **Model-invoked**: reachable by **model or user**. The default: omit `disable-model-invocation` and the `policy` block from `agents/openai.yaml`. The `description` is **model-facing** and keeps rich trigger phrasing ("Use when the user wants…, mentions…, asks for…") so auto-invocation fires. The test for whether a skill should stay model-invoked: _could the model usefully reach for this autonomously?_ (Reuse is the reason to extract a skill, not the test.)

Other harnesses exclude a user-invoked skill from the model's reach mechanically, so nothing but the human can fire it. This harness has no such exclusion, so the rule is behavioural and lives in `AGENTS.md`: the model loads a user-invoked skill only when the user names it or asks for its workflow in those terms. No other skill can reach it. A user-invoked skill may load model-invoked skills, but it can never reach another user-invoked skill.

Every skill also carries an `agents/openai.yaml` beside its `SKILL.md` for upstream harnesses: `interface.display_name` and `interface.short_description` for the skill picker, and, for user-invoked skills, the `policy.allow_implicit_invocation: false` that pairs with `disable-model-invocation`. Keep the two in sync: a skill is user-invoked in both harnesses or neither. This agent does not read `openai.yaml`; it derives invocation from the frontmatter.

Bucket `README.md`s and the top-level `README.md` group entries into **User-invoked** and **Model-invoked**. The loader's default catalog lists only the promoted buckets (`engineering/`, `productivity/`); a non-promoted skill loads only when named explicitly.

## Dependencies between them

Dependencies are expressed as an explicit instruction to **load the named skill**: run `bash scripts/load-skill.sh <name>` and follow the printed SKILL.md. Not deep `../other-skill/FILE.md` cross-references, and not a bare `/skill`-style mention left for the model to interpret. Spelling out the load command gets it fired reliably; dropping a `/name` into prose and hoping it is read as a command does not. Shared reference docs live inside the skill that owns them; other skills reach that material by loading the owning skill, not by linking across folders. Sibling files of the loaded skill resolve against `bash scripts/load-skill.sh --dir <name>`.

This is about **operative** instructions: a skill's own steps telling the agent to go run another skill right now. Router prose that just names skills for a human to pick from (`ask-matt`, bucket `README.md`s) isn't invoking anything, so it keeps `/skill`-style names as plain labels.

The loader takes one skill per call. A step that needs two skills is two calls, not one call with two names: say so (`Load "grilling", then load "domain-modeling"`, two runs), not "load X and Y," which reads as a single call taking both.

This whole convention only holds when the named skill is **model-invoked**. A user-invoked skill can never be reached this way, full stop: per the invariant above, no other skill can load it, including by naming it in a load command. When a step's precondition is a user-invoked skill (e.g. `setup-matt-pocock-skills`), phrase it as an instruction for the human to act on: "ask the user to invoke `setup-matt-pocock-skills` by name", never as a load instruction to yourself.

## Passive vs active domain work

Merely _reading_ `GLOSSARY.md` for vocabulary is a one-line prose pointer, not the `domain-modeling` skill. Only the active build/sharpen discipline (challenge terms, edge-case scenarios, write ADRs, update `GLOSSARY.md` inline) is `domain-modeling`.
