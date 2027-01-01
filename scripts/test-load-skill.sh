#!/usr/bin/env bash
# Tests the public CLI seam of scripts/load-skill.sh:
# arguments in, skill text / path / catalog out, exit status for errors.
set -uo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
loader="$repo/scripts/load-skill.sh"
passed=0
failed=0

check() {
  local label="$1"
  shift
  if "$@"; then
    printf 'ok   %s\n' "$label"
    passed=$((passed + 1))
  else
    printf 'FAIL %s\n' "$label"
    failed=$((failed + 1))
  fi
}

out="$("$loader" list)"
check "list includes engineering/tdd" grep -q '^engineering/tdd' <<< "$out"
check "list includes productivity/grilling" grep -q '^productivity/grilling' <<< "$out"
check "list marks user-invoked skills" grep -q '^engineering/ask-matt.*\[user-invoked\]' <<< "$out"
check "list leaves model-invoked skills unmarked" bash -c '
  line="$(grep "^engineering/tdd" <<< "$1")"
  [[ -n "$line" && "$line" != *"[user-invoked]"* ]]
' _ "$out"
check "default list excludes non-promoted buckets" bash -c '
  ! grep -q "^misc/" <<< "$1" && ! grep -q "^in-progress/" <<< "$1"
' _ "$out"

out_all="$("$loader" list --all)"
check "list --all includes non-promoted buckets" grep -q '^misc/git-guardrails-claude-code' <<< "$out_all"

out="$("$loader" tdd)"
check "loading a skill prints its SKILL.md content" bash -c '
  grep -q "^# skills/engineering/tdd/SKILL.md$" <<< "$1" &&
  grep -q "^name: tdd$" <<< "$1" &&
  grep -q "^# Test-Driven Development$" <<< "$1"
' _ "$out"

check "--path resolves a skill" bash -c '[[ "$("$1" --path tdd)" == "skills/engineering/tdd/SKILL.md" ]]' _ "$loader"
check "--dir resolves a skill" bash -c '[[ "$("$1" --dir tdd)" == "skills/engineering/tdd" ]]' _ "$loader"
check "bucket-qualified name resolves" bash -c '[[ "$("$1" --path engineering/tdd)" == "skills/engineering/tdd/SKILL.md" ]]' _ "$loader"

check "unknown skill fails" bash -c '! "$1" no-such-skill 2>/dev/null' _ "$loader"
check "missing argument fails" bash -c '! "$1" 2>/dev/null' _ "$loader"

printf '\n%d passed, %d failed\n' "$passed" "$failed"
[[ "$failed" -eq 0 ]]
