# Shared by the Linux setup and startup scripts after they enter the project root.
require_node_runtime() {
  if command -v node >/dev/null 2>&1 && command -v npm >/dev/null 2>&1; then
    return 0
  fi

  local nvm_dir="${NVM_DIR:-${XDG_CONFIG_HOME:+$XDG_CONFIG_HOME/nvm}}"
  nvm_dir="${nvm_dir:-${HOME:-}/.nvm}"
  local node_executable
  if [[ -r "$nvm_dir/nvm.sh" ]] && node_executable="$(
    exec 2>/dev/null
    set +u
    export NVM_DIR="$nvm_dir"
    source "$nvm_dir/nvm.sh" --no-use && nvm which 26
  )" && [[ -x "$node_executable" ]]; then
    export PATH="${node_executable%/*}:$PATH"
    if command -v node >/dev/null 2>&1 && command -v npm >/dev/null 2>&1; then
      return 0
    fi
  fi

  if ! command -v node >/dev/null 2>&1; then
    printf 'Node.js was not found on PATH in this terminal. Activate your Node.js 26 installation and reopen the terminal if needed.\n' >&2
  else
    printf 'npm was not found on PATH in this terminal. Activate a Node.js 26 installation that includes npm.\n' >&2
  fi
  if [[ -n "${WSL_DISTRO_NAME:-}${WSL_INTEROP:-}" ]]; then
    printf 'In WSL, use Node.js from the Linux distro. For an existing Windows installation, run the npm commands from PowerShell instead. See README.md.\n' >&2
  fi
  printf 'Verify with node --version and npm --version in the same terminal.\n' >&2
  return 1
}
