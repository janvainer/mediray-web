// Shared content access for every design theme. Themes render; they never
// load or reshape content themselves, so all variants show the same data.
import { getCollection, getEntry, render, type CollectionEntry } from "astro:content";
import clinic from "../data/clinic.json";

export { clinic };
export type NewsEntry = CollectionEntry<"news">;

/** A Markdown page from src/content/pages with its rendered body. */
export async function getPage(slug: string) {
  const entry = await getEntry("pages", slug);
  if (!entry) throw new Error(`missing content: pages/${slug}.md`);
  const { Content, headings } = await render(entry);
  return { ...entry.data, Content, headings, body: entry.body ?? "" };
}

/** Published news, newest first. */
export async function getNews() {
  return (await getCollection("news", (n) => !n.data.draft))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function renderNews(entry: NewsEntry) {
  return (await render(entry)).Content;
}

/** Listing text: the summary if set, else the article's first text paragraph. */
export function excerpt(n: NewsEntry) {
  return n.data.summary ?? (n.body ?? "").split(/\n\s*\n/)
    .find((p) => p.trim() && !p.startsWith("!["))
    ?.replace(/[*_\[\]]|\(http[^)]*\)/g, "") ?? "";
}

/** The three service pages under /o-nas/. */
export const serviceSlugs = ["mamocentrum", "ultrazvuk", "rentgen"] as const;
