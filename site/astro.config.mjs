// @ts-check
import { defineConfig } from "astro/config";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Design variants: THEME picks src/themes/<THEME>/ (the views every route
// renders), BASE is where that build lives. The baseline ("base") is built
// at "/", other variants under /navrh/<id>/ (see scripts/build-all.mjs).
const THEME = process.env.THEME ?? "base";
const BASE = process.env.BASE ?? "/";
const themeDir = fileURLToPath(new URL(`./src/themes/${THEME}/`, import.meta.url));
if (!existsSync(themeDir + "Home.astro")) throw new Error(`unknown theme "${THEME}" (no ${themeDir}Home.astro)`);

export default defineConfig({
  // Overridden per deployment (preview / prod) via SITE_URL.
  site: process.env.SITE_URL ?? "http://localhost:4321",
  base: BASE,
  outDir: process.env.OUT_DIR ?? "./dist",
  // Separate caches so several themes can build at the same time.
  cacheDir: `./node_modules/.astro-${THEME}`,
  trailingSlash: "ignore",
  build: { format: "directory" },
  vite: {
    resolve: { alias: { "@theme": themeDir } },
    define: { "import.meta.env.THEME": JSON.stringify(THEME) },
    // In development, forward /api to the booking API so the site and API
    // share one origin, as they do behind Caddy in deployments.
    server: { proxy: { "/api": process.env.API_URL ?? "http://127.0.0.1:8787" } },
  },
});
