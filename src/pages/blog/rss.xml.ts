// /blog/rss.xml: the blog as an RSS 2.0 feed, newest first, each article whole, so a reader needs no
// visit to read it. Written here, no dependency: a feed is a few lines of XML.
import type { APIRoute } from "astro";
import { unmarked } from "../../docs/inline";
import { href, posts } from "../../blog/posts";

const escape = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c] ?? c,
  );

/** RFC 822, as RSS dates are: noon UTC on the article's day. */
const rfc822 = (date: string) => new Date(`${date}T12:00:00Z`).toUTCString();

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("https://oyez.sh");
  const all = await posts();
  const items = all.map((post) => {
    const url = new URL(href(post), base).href;
    // Its HTML as the page renders it, its links made whole so they hold in a reader, without
    // the page's own buttons and heading links.
    const html = (post.rendered?.html ?? "")
      .replace(/ href="\//g, ` href="${base.origin}/`)
      .replace(/<a class="anchor"[^>]*><\/a>/g, "")
      .replace(/<button class="copy"[^>]*>Copy<\/button>/g, "");
    return [
      "    <item>",
      `      <title>${escape(post.data.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rfc822(post.data.date)}</pubDate>`,
      `      <dc:creator>${escape(post.data.author)}</dc:creator>`,
      `      <description>${escape(unmarked(post.data.description))}</description>`,
      `      <content:encoded><![CDATA[${html.replace(/]]>/g, "]]]]><![CDATA[>")}]]></content:encoded>`,
      "    </item>",
    ].join("\n");
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    "    <title>oyez blog</title>",
    `    <link>${new URL("/blog", base).href}</link>`,
    `    <atom:link href="${new URL("/blog/rss.xml", base).href}" rel="self" type="application/rss+xml"/>`,
    "    <description>How to run coding agents in parallel, and how oyez is made.</description>",
    "    <language>en</language>",
    ...(all[0] ? [`    <lastBuildDate>${rfc822(all[0].data.date)}</lastBuildDate>`] : []),
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ];
  return new Response(xml.join("\n"), {
    headers: { "content-type": "application/rss+xml; charset=utf-8" },
  });
};
