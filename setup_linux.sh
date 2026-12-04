#!/usr/bin/env bash
set -Eeuo pipefail
trap 'status=$?; printf "Setup failed (exit %s). See the error above.\n" "$status" >&2; exit "$status"' ERR
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

source ./scripts/node_runtime.bash
require_node_runtime || exit 1

if ! node -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit((major === 22 && minor >= 12) || major === 24 || major >= 26 ? 0 : 1)'; then
  printf 'Unsupported Node.js version %s. Use Node.js 26 or a version supported by package.json.\n' "$(node -v)" >&2
  exit 1
fi

for required in package.json package-lock.json; do
  if [[ ! -f "$required" ]]; then
    printf '%s is missing. Extract the complete project and run setup again.\n' "$required" >&2
    exit 1
  fi
done

printf 'Installing locked dependencies with Node.js %s and npm %s…\n' "$(node -v)" "$(npm -v)"
npm ci
printf 'Setup complete. Run ./start_linux.sh to open For Eirah.\n'
