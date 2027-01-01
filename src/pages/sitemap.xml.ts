// /sitemap.xml: the landing page, what is coming, the font, every doc, the blog and every article,
// each with when git last changed it.
import type { APIRoute } from "astro";
import { fileURLToPath } from "node:url";
import { lastChanged, shallowBoundary } from "../docs/git";
import { href, ordered } from "../docs/pages";
import { href as postHref, posts } from "../blog/posts";

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("https://oyez.sh");
  const root = fileURLToPath(new URL("../..", import.meta.url));
  const oldest = await shallowBoundary(root);
  const landing = await lastChanged(root, ["src/pages/index.astro", "src/sections"], oldest);
  const roadmap = await lastChanged(root, ["src/pages/roadmap.astro", "src/roadmap.ts"], oldest);
  const font = await lastChanged(root, ["src/pages/font.astro", "src/content/font"], oldest);
  const articles = await posts();
  // An article's day, or the day git last changed it, whichever is later.
  const latest = (...days: (string | undefined)[]) =>
    days
      .filter((day): day is string => Boolean(day))
      .sort()
      .pop();
  const pages = [
    { url: base.href, lastmod: landing },
    { url: new URL("/roadmap", base).href, lastmod: roadmap },
    { url: new URL("/font", base).href, lastmod: font },
    ...(await ordered()).map((doc) => ({
      url: new URL(href(doc), base).href,
      lastmod: doc.data.updated,
    })),
    {
      url: new URL("/blog", base).href,
      lastmod: latest(...articles.map((post) => post.data.date)),
    },
    ...articles.map((post) => ({
      url: new URL(postHref(post), base).href,
      lastmod: latest(post.data.date, post.data.updated?.slice(0, 10)),
    })),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map(
      (page) =>
        `  <url><loc>${page.url}</loc>${page.lastmod ? `<lastmod>${page.lastmod.slice(0, 10)}</lastmod>` : ""}</url>`,
    ),
    "</urlset>",
    "",
  ];
  return new Response(xml.join("\n"), {
    headers: { "content-type": "application/xml; charset=utf-8" },
  });
};
