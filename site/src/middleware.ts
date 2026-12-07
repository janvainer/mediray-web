// Post-processes every rendered page:
// 1. prefixes root-relative href/src with the build's base path, so links and
//    images inside Markdown content (and any a theme forgot to wrap in u())
//    work in every design variant built under /navrh/<id>/;
// 2. on non-production builds, adds the design-variant switcher. It is
//    injected here (not in the themes), so no theme can break it.
import { defineMiddleware } from "astro:middleware";
import registry from "./themes/registry.json";
import { localPath } from "./lib/site";

const built = new Set(Object.keys(import.meta.glob("./themes/*/Home.astro")).map((k) => k.split("/")[2]));
const variants = registry.variants.filter((v) => built.has(v.id));
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
function withBase(html: string) {
  if (!base) return html;
  return html.replace(/\b(href|src)="(\/(?!\/)[^"]*)"/g, (all, attr, path) =>
    path === base || path.startsWith(base + "/") ? all : `${attr}="${base}${path}"`);
}

function switcher(pathname: string) {
  const current = variants.find((v) => v.id === import.meta.env.THEME) ?? variants[0];
  const rel = localPath(pathname) === "/404" ? "/" : localPath(pathname);
  const href = (base: string) => base.replace(/\/$/, "") + (rel === "/" ? "/" : rel);
  const groups = registry.tiers.map((t) => {
    const items = variants.filter((v) => v.tier === t.tier);
    if (!items.length) return "";
    return `<li><span class="mr-vs-tier">${t.tier} · ${esc(t.name)}</span><ul>${items.map((v) =>
      `<li><a href="${href(v.base)}"${v.id === current.id ? ' aria-current="true"' : ""}>${esc(v.name)}</a></li>`).join("")}</ul></li>`;
  }).join("");
  return `
<details class="mr-vs" id="mr-vs">
  <summary><span class="mr-vs-dot"></span>Návrh: <b>${esc(current.name)}</b></summary>
  <div class="mr-vs-panel"><ul>${groups}</ul><a class="mr-vs-all" href="/navrhy/">Přehled návrhů →</a></div>
</details>
<style>
.mr-vs{position:fixed;left:12px;bottom:12px;z-index:2147483000;font:500 13px/1.3 system-ui,sans-serif;color:#0b2a45}
.mr-vs summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px;background:#fff;border:1px solid #d5dde5;border-radius:999px;padding:7px 12px;box-shadow:0 4px 18px rgb(0 0 0/.14)}
.mr-vs summary::-webkit-details-marker{display:none}
.mr-vs-dot{width:8px;height:8px;border-radius:50%;background:#e8a400}
.mr-vs-panel{position:absolute;left:0;bottom:calc(100% + 8px);min-width:220px;background:#fff;border:1px solid #d5dde5;border-radius:12px;padding:10px 12px;box-shadow:0 10px 30px rgb(0 0 0/.18)}
.mr-vs ul{list-style:none;margin:0;padding:0}
.mr-vs-tier{display:block;margin:8px 0 2px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#6b7a89}
.mr-vs-panel a{display:block;padding:4px 6px;border-radius:6px;color:#0b2a45;text-decoration:none}
.mr-vs-panel a:hover{background:#eef3f7}
.mr-vs-panel a[aria-current]{background:#0b2a45;color:#fff}
.mr-vs-all{margin-top:8px;border-top:1px solid #e5eaef;padding-top:8px!important;color:#00719b!important}
@media (max-width:700px){.mr-vs{bottom:84px}}
@media print{.mr-vs{display:none}}
</style>`;
}

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  if (!res.headers.get("content-type")?.includes("text/html")) return res;
  // /navrhy/ links across variants with absolute paths; leave it as is.
  const raw = await res.text();
  let html = localPath(ctx.url.pathname) === "/navrhy" ? raw : withBase(raw);
  if (import.meta.env.PUBLIC_APP_ENV !== "prod") html = html.replace("</body>", `${switcher(ctx.url.pathname)}</body>`);
  return new Response(html, res);
});
