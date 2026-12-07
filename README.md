# Mediray web

New website for Mediray s.r.o. (mediray.cz) with online booking.

- `site/` – static website (Astro). Content is Markdown in `site/src/content`, clinic details in `site/src/data/clinic.json`.
- `api/` – booking API (Hono + PostgreSQL). Schema in `api/migrations/*.sql`.
- `deploy/Caddyfile` – serves the site and forwards `/api` to the API; same file for every environment.
- `deploy/shuttle/up.sh` – runs an environment on the shuttle without Docker or root.

## Develop

```sh
nix develop            # Node 24 + Postgres (or install Node 24 yourself)
npm install
DATABASE_URL=postgres://mediray@127.0.0.1:5433/mediray npm run dev:api
npm run dev:site       # http://localhost:4321, /api proxied to the API
```
