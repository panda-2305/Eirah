#!/usr/bin/env bash
set -Eeuo pipefail
trap 'status=$?; printf "Startup failed (exit %s). See the error above.\n" "$status" >&2; exit "$status"' ERR
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

source ./scripts/node_runtime.bash
require_node_runtime || exit 1

if [[ ! -x node_modules/.bin/vite ]]; then
  printf 'Run ./setup_linux.sh to install dependencies before starting For Eirah.\n' >&2
  exit 1
fi

printf 'Local URL: http://localhost:5173/\n'
printf 'On your phone, join the same Wi-Fi and open a Network URL printed below by Vite.\n'
npm run dev -- --host 0.0.0.0 --port 5173 --strictPort
