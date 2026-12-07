import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { Sql } from "postgres";

// Minimal migration runner: applies migrations/*.sql in name order, each in
// its own transaction, and records what ran. Plain SQL keeps the schema
// readable for anyone integrating with the database directly.
const dir = fileURLToPath(new URL("../migrations/", import.meta.url));

export async function migrate(sql: Sql) {
  await sql`create table if not exists schema_migrations (
    name text primary key,
    applied_at timestamptz not null default now()
  )`;
  const done = new Set((await sql`select name from schema_migrations`).map((r) => r.name));
  const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
  for (const file of files) {
    if (done.has(file)) continue;
    const body = await readFile(dir + file, "utf8");
    await sql.begin(async (tx) => {
      await tx.unsafe(body);
      await tx`insert into schema_migrations (name) values (${file})`;
    });
    console.log(`migrated ${file}`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { sql } = await import("./db.ts");
  await migrate(sql);
  await sql.end();
}
