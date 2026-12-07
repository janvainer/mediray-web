import { Hono } from "hono";
import type { Sql } from "postgres";

// The app is built from a factory so tests can pass their own database.
export function createApp(sql: Sql, environment: string) {
  const app = new Hono().basePath("/api");

  app.get("/health", async (c) => {
    try {
      await sql`select 1`;
      return c.json({ ok: true, environment, db: "up" });
    } catch {
      return c.json({ ok: false, environment, db: "down" }, 503);
    }
  });

  // Booking endpoints (availability, bookings, staff admin, integration API)
  // come here once the booking rules are agreed.

  return app;
}
