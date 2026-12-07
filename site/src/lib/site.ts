import clinic from "../data/clinic.json";

/**
 * Site-relative URL for this build. Each design variant is built under its
 * own base path (e.g. /navrh/klasik/), so every internal link and asset in
 * a theme must go through u(): href={u("/kontakt")}, src={u(d.photo)}.
 */
export function u(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base + path;
}

export const nav = [
  { href: "/", label: "Úvod" },
  { href: "/aktualne", label: "Aktuálně" },
  {
    href: "/o-nas", label: "O nás",
    children: [
      { href: "/o-nas/mamocentrum", label: "Mamocentrum" },
      { href: "/o-nas/ultrazvuk", label: "Ultrazvuk" },
      { href: "/o-nas/rentgen", label: "Rentgen" },
    ],
  },
  { href: "/galerie", label: "Galerie" },
  { href: "/kontakt", label: "Kontakt" },
];

/** "378 218 469" -> "tel:+420378218469" */
export const tel = (n: string) => `tel:+420${n.replace(/\D/g, "")}`;

export const primaryPhone = clinic.bookingPhones[0].numbers[0];

/** Czech date, e.g. "19. 2. 2026" */
export const formatDate = (d: Date) =>
  d.toLocaleDateString("cs-CZ", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Europe/Prague" });

/**
 * Current path within this build, without the base (for "is this the
 * current page" checks): "/navrh/klasik/o-nas/" -> "/o-nas".
 */
export function localPath(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const p = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return p.replace(/\/$/, "") || "/";
}
