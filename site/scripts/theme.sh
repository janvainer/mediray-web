#!/usr/bin/env bash
# Work on one design variant in isolation (safe to run for several themes at once).
#   scripts/theme.sh build   <id>          → /tmp/mediray-build/<id>
#   scripts/theme.sh preview <id> <port>   → http://127.0.0.1:<port>/navrh/<id>/  (runs in foreground)
set -euo pipefail
cmd=${1:?build|preview}; id=${2:?theme id}
cd "$(dirname "$0")/.."
base=$([ "$id" = base ] && echo / || echo "/navrh/$id/")
export THEME=$id BASE=$base OUT_DIR=/tmp/mediray-build/$id ASTRO_TELEMETRY_DISABLED=1 HOME=${MEDIRAY_HOME:-/tmp/mediray-home}
mkdir -p "$HOME"
case $cmd in
  build)   exec nix shell nixpkgs#nodejs_24 -c npx astro build ;;
  preview) exec nix shell nixpkgs#nodejs_24 -c npx astro preview --host 127.0.0.1 --port "${3:?port}" ;;
  *) echo "unknown command $cmd" >&2; exit 2 ;;
esac
