// All configuration comes from environment variables, so the same code runs
// on a laptop, the shuttle, a PR preview and production.
export const config = {
  port: Number(process.env.PORT ?? 8787),
  // Only reachable through Caddy by default; containers set HOST=0.0.0.0.
  host: process.env.HOST ?? "127.0.0.1",
  databaseUrl: process.env.DATABASE_URL ?? "postgres://localhost/mediray",
  // Which deployment this is: "dev", "preview-<n>", "prod". Shown in /api/health.
  environment: process.env.APP_ENV ?? "dev",
};
