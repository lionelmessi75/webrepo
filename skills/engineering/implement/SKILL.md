---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

Implement the work described by the user in the spec or tickets.

If the user passes a ticket reference, fetch it (and its spec, if any) from the issue tracker and state its title before starting. If the reference is ambiguous, ask.

Before you change behaviour, load "tdd" (run `bash scripts/load-skill.sh tdd`).

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Once done, commit your work to the current branch.

Then load "code-review" (run `bash scripts/load-skill.sh code-review`) to review all commits made in this session. Commit any fixes on top.
