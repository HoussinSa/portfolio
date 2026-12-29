import { getCollection } from "astro:content";

/** Published posts, newest first. Drafts never reach the built site. */
export const posts = async () =>
  (await getCollection("writing", (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);

export const day = (d: Date) =>
  d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
