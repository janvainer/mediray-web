import clinic from "../data/clinic.json";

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
