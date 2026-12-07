// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  // Overridden per deployment (preview / prod) via SITE_URL.
  site: process.env.SITE_URL ?? "http://localhost:4321",
  trailingSlash: "ignore",
  build: { format: "directory" },
  // In development, forward /api to the booking API so the site and API
  // share one origin, as they do behind Caddy in deployments.
  vite: {
    server: { proxy: { "/api": process.env.API_URL ?? "http://127.0.0.1:8787" } },
  },
});
