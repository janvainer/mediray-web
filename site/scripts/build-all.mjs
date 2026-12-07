// Builds the baseline at / and every other finished variant under
// /navrh/<id>/ into one dist/ folder (one Caddy site serves them all).
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const registry = JSON.parse(readFileSync(new URL("../src/themes/registry.json", import.meta.url)));
const ready = registry.variants.filter((v) => existsSync(new URL(`../src/themes/${v.id}/Home.astro`, import.meta.url)));
const build = (v, outDir) => {
  console.log(`\n▶ ${v.id} → ${v.base}`);
  execFileSync("npx", ["astro", "build", "--silent"], {
    stdio: "inherit",
    env: { ...process.env, THEME: v.id, BASE: v.base, OUT_DIR: outDir, ASTRO_TELEMETRY_DISABLED: "1" },
  });
};
// Baseline first: its build empties dist/.
build(ready.find((v) => v.id === "base"), "./dist");
for (const v of ready.filter((v) => v.id !== "base")) build(v, `./dist${v.base}`);
console.log(`\nbuilt: ${ready.map((v) => v.id).join(", ")}`);
