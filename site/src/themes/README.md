# Design themes

Every route in `src/pages/` is a thin wrapper that renders a view from the
active theme (`@theme/…`, chosen by the `THEME` env var at build time). The
baseline design is `base/`. Each other design variant is a folder next to it,
built under `/navrh/<id>/` and listed in `registry.json`.

## A theme must provide these views

A theme may also add pages of its own: `extra/<slug>.astro` becomes `/<slug>`
(e.g. `objednani/extra/objednat.astro` → `/objednat`).

| File | Route(s) | Props |
|---|---|---|
| `Home.astro` | `/` | – |
| `About.astro` | `/o-nas` | – |
| `ServicePage.astro` | `/o-nas/mamocentrum`, `/o-nas/ultrazvuk`, `/o-nas/rentgen` | `slug: string` |
| `Questionnaire.astro` | `/dotaznik` | – |
| `NewsList.astro` | `/aktualne` | – |
| `NewsArticle.astro` | `/aktualne/<id>` | `entry: NewsEntry` |
| `Gallery.astro` | `/galerie` | – |
| `Contact.astro` | `/kontakt` | – |
| `NotFound.astro` | 404 | – |

Each view renders a complete HTML document (usually through the theme's own
layout). Everything else in the folder (layouts, components, styles, assets,
scripts) is up to the theme. Themes are self-contained: never import from
another theme, and never edit files outside your own theme folder.

## Content

- Get all content from `src/lib/content.ts` (`clinic`, `getPage(slug)`,
  `getNews()`, `renderNews(entry)`, `excerpt(n)`, `serviceSlugs`). Content
  lives in `src/content/` (Markdown) and `src/data/clinic.json`. Pages:
  `uvod` (home intro, its `title` is the home H1), `o-nas`, `mamocentrum`,
  `ultrazvuk`, `rentgen`, `dotaznik`.
- Tiers 0–2: show exactly the original text. Don't write new copy, taglines,
  labels, statistics or headings. UI labels come from the original site:
  "Objednat zde", "Více zde", "Číst dále …", "Provozní doba", "Objednání:",
  "Náš tým", "Lékaři", the nav labels. "Objednat zde" links to `/kontakt`
  (online booking does not exist yet). You may leave out an exact duplicate on
  a page and you may reorder content, but no text may disappear from the site.
- Tier 3 only: content may be restructured, shortened or reworded where the
  design needs it. Never invent medical facts, prices, times or claims. Put
  changed copy in your theme folder (not in `src/content/`) and list every
  change in `CHANGES.md` in your theme folder.

## Links and assets

- Every internal link and asset path goes through `u()` from `src/lib/site.ts`:
  `href={u("/kontakt")}`, `src={u(d.photo)}`. The build also rewrites stray
  root-relative `href`/`src` in the final HTML, but URLs built in client-side
  JS (e.g. a lightbox image list) must use `u()`.
- Use `localPath(Astro.url.pathname)` for "is this the current page" checks.
- Photos are in `public/images/` (see `src/data/clinic.json` for doctors,
  services icons, gallery). `pozadi.jpg` is the original hero photo. The logo
  SVGs are in `base/assets/` (copy them into your theme if you use them; you
  may recolour). Favicons are shared (`/favicon.svg` etc.).
- The page must keep these in `<head>`: `<html lang="cs">`, viewport meta,
  title, description, favicon links (copy from `base/layouts/Base.astro`), and
  `<meta name="robots" content="noindex, nofollow">` when
  `import.meta.env.PUBLIC_APP_ENV !== "prod"`.

## Fonts

Installed (import in your CSS, e.g. `@import "@fontsource-variable/fraunces";`):
Jost, Fraunces, Cormorant Garamond, Playfair Display, Inter, Manrope,
Plus Jakarta Sans, DM Sans, Outfit, Source Serif 4, Instrument Serif, Figtree,
Onest, Lora, Montserrat, Space Grotesk (variable where available). All cover
Czech. Do not run `npm install`; if you need something else, say so in your
report.

## Must keep working

- Phones first: everything usable at 360–390 px wide, tap targets ≥ 44 px,
  phone numbers as `tel:` links, a booking action easy to reach.
- Keyboard and screen readers: visible focus, semantic headings, alt text
  for meaningful images, `prefers-reduced-motion` respected.
- The gallery lightbox with ←/→ keys, on-screen prev/next, swipe, Esc, counter
  (you may restyle it or reuse `base/Gallery.astro`'s script).
- Contact page: Google Maps embed (see `base/Contact.astro`).
- Today's opening hours highlighted (see the small script in
  `base/layouts/Base.astro`).
- No third-party scripts or CDNs; no tracking.
- The design-variant switcher is injected bottom-left by the build; keep
  that corner free of essential UI.

## Commands (safe to run while other themes build)

```sh
site/scripts/theme.sh build   <id>          # → /tmp/mediray-build/<id>
site/scripts/theme.sh preview <id> <port>   # serves http://127.0.0.1:<port>/navrh/<id>/
/tmp/mediray-tools/shoot.sh <url> <out.png> [width] [height] [--full] [--mobile]
```
