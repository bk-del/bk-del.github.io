#!/usr/bin/env bash
set -euo pipefail
portfolio_root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$portfolio_root"
if [[ -x "$portfolio_root/.tools/node/bin/node" ]]; then
  export PATH="$portfolio_root/.tools/node/bin:$PATH"
fi
exec npm run "${1:-dev}" -- "${@:2}"
