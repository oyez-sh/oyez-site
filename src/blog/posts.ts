// The blog as the site reads it: its articles, newest first, each with its address, its Markdown
// and how long it takes to read.
import { getCollection, type CollectionEntry } from "astro:content";
import { plain } from "../docs/text";

export type Post = CollectionEntry<"blog">;

/** Its address: /blog/<its file's name>, never with a trailing slash. */
export const href = (post: Post): string => `/blog/${post.id}`;

/** Its Markdown's address: the same, plus `.md`. */
export const markdownHref = (post: Post): string => `${href(post)}.md`;

/** Its card, for a link shared: drawn from its title by scripts/og.mjs. */
export const cardHref = (post: Post): string => `/og/blog/${post.id}.png`;

/** Every article out, newest first; a draft too under `pnpm dev`, so it can be read before it goes. */
export async function posts(): Promise<Post[]> {
  return (await getCollection("blog"))
    .filter((post) => import.meta.env.DEV || !post.data.draft)
    .sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
}

/** Minutes to read, at 220 words a minute, the code blocks counted too: `9 min`. */
export const minutes = (post: Post): number =>
  Math.max(1, Math.round(plain(post.body ?? "").split(" ").length / 220));

/** A day as the page says it: `14 January 2027`, or short, `14 Jan 2027`. */
export const day = (date: string, short = false): string =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: short ? "short" : "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** The article as Markdown, for an agent or an answer engine: its title, its answer, its source, its body. */
export function asMarkdown(post: Post, site: URL): string {
  const body = (post.body ?? "")
    .replace(/<!--[\s\S]*?-->\n?/g, "")
    .replace(/\]\(\//g, `](${site.origin}/`)
    .trim();
  const by = `${post.data.author}, ${day(post.data.date)}`;
  return `# ${post.data.title}\n\n${post.data.description}\n\nBy ${by}. Source: ${new URL(href(post), site).href}\n\n${body}\n`;
}
