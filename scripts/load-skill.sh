#!/usr/bin/env bash
# The Skill tool for this harness: load a SKILL.md by name, or list the catalog.
#
# Usage:
#   bash scripts/load-skill.sh list            # promoted catalog (engineering + productivity)
#   bash scripts/load-skill.sh list --all      # every bucket, incl. misc/ and in-progress/
#   bash scripts/load-skill.sh <name>          # print the SKILL.md (<name> or <bucket>/<name>)
#   bash scripts/load-skill.sh --path <name>   # print its repo-relative path
#   bash scripts/load-skill.sh --dir <name>    # print its repo-relative directory
set -euo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
skills_dir="$repo/skills"

usage() {
  printf 'Usage: bash scripts/load-skill.sh list [--all] | [--path|--dir] <name>\n' >&2
  exit 1
}

[[ "$#" -ge 1 ]] || usage

if [[ "$1" == "list" ]]; then
  buckets=(engineering productivity)
  if [[ "$#" -eq 2 && "$2" == "--all" ]]; then
    buckets=("$skills_dir"/*)
    buckets=("${buckets[@]##*/}")
  elif [[ "$#" -ne 1 ]]; then
    usage
  fi
  {
    for bucket in "${buckets[@]}"; do
      for file in "$skills_dir/$bucket"/*/SKILL.md; do
        [[ -f "$file" ]] || continue
        name="$(basename "$(dirname "$file")")"
        description="$(awk '
          /^---$/ { if (++fences == 2) exit; next }
          fences == 1 && /^description:/ {
            sub(/^description:[[:space:]]*/, "")
            gsub(/^"|"$/, "")
            gsub(/\\"/, "\"")
            print
            exit
          }
        ' "$file")"
        marker=""
        if grep -q '^disable-model-invocation:[[:space:]]*true' "$file"; then
          marker=" [user-invoked]"
        fi
        printf '%s/%s\t%s%s\n' "$bucket" "$name" "$description" "$marker"
      done
    done
  } | sort
  exit 0
fi

mode="print"
case "$1" in
  --path) mode="path"; shift ;;
  --dir) mode="dir"; shift ;;
esac
[[ "$#" -eq 1 && -n "$1" ]] || usage

query="$1"
matches=()
if [[ "$query" == */* ]]; then
  candidate="$skills_dir/$query/SKILL.md"
  [[ -f "$candidate" ]] && matches+=("$candidate")
else
  for candidate in "$skills_dir"/*/"$query"/SKILL.md; do
    [[ -f "$candidate" ]] && matches+=("$candidate")
  done
fi

if [[ "${#matches[@]}" -eq 0 ]]; then
  printf 'Unknown skill: %s (run "bash scripts/load-skill.sh list" to see the catalog)\n' "$query" >&2
  exit 1
fi
if [[ "${#matches[@]}" -gt 1 ]]; then
  printf 'Ambiguous skill %s: %s\n' "$query" "${matches[*]}" >&2
  exit 1
fi

file="${matches[0]}"
rel="${file#"$repo"/}"
case "$mode" in
  path) printf '%s\n' "$rel" ;;
  dir) printf '%s\n' "$(dirname "$rel")" ;;
  print) printf '# %s\n\n' "$rel"; cat "$file" ;;
esac
