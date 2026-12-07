import { serve } from "@hono/node-server";
import { createApp } from "./app.ts";
import { config } from "./config.ts";
import { sql } from "./db.ts";
import { migrate } from "./migrate.ts";

await migrate(sql);
const app = createApp(sql, config.environment);
const server = serve({ fetch: app.fetch, port: config.port, hostname: config.host }, (info) => {
  console.log(`api listening on :${info.port} (${config.environment})`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, async () => {
    server.close();
    await sql.end({ timeout: 5 });
    process.exit(0);
  });
}
