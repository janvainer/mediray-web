#!/usr/bin/env bash
# Builds and (re)starts one environment of the site on the shuttle, without
# Docker or root: user-owned Postgres + API process + Caddy, all via Nix.
#   deploy/shuttle/up.sh <name> <port>     e.g.  up.sh main 7810
#   BIND=$(tailscale ip -4) deploy/shuttle/up.sh main 7810   # reachable on the tailnet
# Who on the tailnet may open it is set in the homelab Tailscale policy
# (group:mediray, tcp:7810). State lives in ~/.local/share/mediray/<name>.
set -euo pipefail
NAME=${1:?name}; PORT=${2:?port}; API_PORT=$((PORT + 1000))
# Bind address: 127.0.0.1 by default; BIND=$(tailscale ip -4) to reach it over the tailnet.
BIND=${BIND:-127.0.0.1}
REPO=$(cd "$(dirname "$0")/../.." && pwd)
STATE=$HOME/.local/share/mediray; RUN=$STATE/envs/$NAME; PGD=$STATE/pg
mkdir -p "$RUN"
export ASTRO_TELEMETRY_DISABLED=1
NIX="nix shell nixpkgs#nodejs_24 nixpkgs#caddy nixpkgs#postgresql_17 -c"

# Shared Postgres instance (one database per environment).
if ! pg_ctl -D "$PGD" status >/dev/null 2>&1; then
  pg_ctl -D "$PGD" -o "-p 5433 -k $PGD -c listen_addresses=127.0.0.1" -l "$STATE/pg.log" start
fi
DB=mediray_${NAME//-/_}
psql -h 127.0.0.1 -p 5433 -U mediray -d postgres -tAc "select 1 from pg_database where datname='$DB'" | grep -q 1 \
  || createdb -h 127.0.0.1 -p 5433 -U mediray "$DB"

# Build the site from this checkout.
cd "$REPO"
$NIX npm ci --silent
PUBLIC_APP_ENV=$NAME $NIX npm run build -w site --silent
rm -rf "$RUN/site" && cp -r site/dist "$RUN/site"

stop() { [ -f "$RUN/$1.pid" ] && kill -- "-$(cat "$RUN/$1.pid")" 2>/dev/null || true; rm -f "$RUN/$1.pid"; }
stop api; stop caddy; sleep 1

DATABASE_URL=postgres://mediray@127.0.0.1:5433/$DB PORT=$API_PORT APP_ENV=$NAME \
  setsid nohup $NIX npm start -w api >"$RUN/api.log" 2>&1 < /dev/null &
echo $! > "$RUN/api.pid"
XDG_CONFIG_HOME=$RUN XDG_DATA_HOME=$RUN BIND=$BIND LISTEN=http://:$PORT SITE_ROOT=$RUN/site API_UPSTREAM=127.0.0.1:$API_PORT CADDY_GLOBAL_OPTIONS="auto_https off" \
  setsid nohup $NIX caddy run --config deploy/Caddyfile --adapter caddyfile >"$RUN/caddy.log" 2>&1 < /dev/null &
echo $! > "$RUN/caddy.pid"

for _ in $(seq 30); do curl -fs "http://$BIND:$PORT/api/health" >/dev/null && break; sleep 1; done
curl -fsS "http://$BIND:$PORT/api/health" && echo && echo "up: $NAME on $BIND:$PORT"
