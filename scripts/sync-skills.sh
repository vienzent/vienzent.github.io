#!/usr/bin/env bash
set -euo pipefail

repository_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
source_dir="${repository_root}/.agents/skills/"
mirror_dir="${repository_root}/.claude/skills/"

if ! command -v rsync >/dev/null 2>&1; then
  echo "rsync is required to synchronize skills." >&2
  exit 1
fi

if [[ ! -d "${source_dir}" ]]; then
  echo "Canonical skill directory is missing: ${source_dir}" >&2
  exit 1
fi

mkdir -p "${mirror_dir}"
rsync -a --delete "${source_dir}" "${mirror_dir}"
