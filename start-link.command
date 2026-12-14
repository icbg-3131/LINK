#!/bin/sh
set -eu
cd "$(dirname "$0")"
if ! command -v npm >/dev/null || ! node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 24 ? 0 : 1)'; then
  echo "Install Node.js 24.13.1 or newer with npm, then reopen this launcher."
  exit 1
fi
if [ ! -x node_modules/.bin/vite ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
  HUSKY=0 npm ci --no-audit --no-fund
fi
[ "$#" -gt 0 ] || set -- --open
exec npm start -- "$@"
