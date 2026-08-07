#!/usr/bin/env bash
set -euo pipefail

repository_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
source_dir="${repository_root}/.agents/skills/"
mirror_dir="${repository_root}/.claude/skills/"

if ! command -v rsync >/dev/null 2>&1; then
  echo "rsync is required to check skill synchronization." >&2
  exit 1
fi

if [[ ! -d "${source_dir}" || ! -d "${mirror_dir}" ]]; then
  echo "Both canonical and mirror skill directories must exist." >&2
  exit 1
fi

if ! rsync -ani --delete "${source_dir}" "${mirror_dir}" | grep -q .; then
  echo "Skill directories are synchronized."
  exit 0
fi

echo ".claude/skills is not an exact mirror of .agents/skills." >&2
rsync -ani --delete "${source_dir}" "${mirror_dir}" >&2
exit 1
