import { test, after } from "node:test";
import assert from "node:assert/strict";
import postgres from "postgres";
import { createApp } from "../src/app.ts";

// Tests need a database; CI provides one, locally use DATABASE_URL.
const sql = postgres(process.env.DATABASE_URL ?? "postgres://localhost/mediray_test", { onnotice: () => {} });
after(() => sql.end());

test("health reports database up", async () => {
  const res = await createApp(sql, "test").request("/api/health");
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, environment: "test", db: "up" });
});
