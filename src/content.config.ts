// The docs: one collection, a page a Markdown file under src/content/docs (./docs/loader.ts).
// Every page has a title and a description, checked here as the site builds: they are its
// <title>, its meta description, its line in llms.txt and its Open Graph card. The blog: an
// article a Markdown file in src/content/blog (./blog/loader.ts), checked the same way.
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { blogLoader } from "./blog/loader";
import { kindIds } from "./blog/kinds";
import { docsLoader } from "./docs/loader";
import { sectionIds } from "./docs/sections";

const docs = defineCollection({
  loader: docsLoader(),
  schema: z.object({
    /** The page's name: its h1, the sidebar's line, its <title> before `· oyez docs`. */
    title: z.string().min(2).max(60),
    /** Its answer in a sentence or two: the meta description, and llms.txt's line. */
    description: z.string().min(50).max(170),
    section: z.enum(sectionIds),
    /** Where in its section, smaller first. */
    order: z.number(),
    /** A shorter name for the sidebar, when the title is long. */
    nav: z.string().optional(),
    /** The FAQ: its h2s are questions, each answered by what follows (FAQPage, for search). */
    faq: z.boolean().default(false),
    /** When git last changed the file: the loader's, never written by hand. */
    updated: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: blogLoader(),
  schema: z.object({
    /** The article's title, the question it answers or what it shows: its h1, its <title>, its card. */
    title: z.string().min(10).max(70),
    /** Its answer, the lede: the meta description, the feed's and llms.txt's line, word for word. */
    description: z.string().min(50).max(170),
    /** The day it goes out, `2027-01-14`: the index's order, the feed's date, `datePublished`. */
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    kind: z.enum(kindIds),
    /** Who wrote it: the byline, and `author` in its structured data. */
    author: z.string().default("David Baussart"),
    /** Not out yet: shown under `pnpm dev`, left out of the build. */
    draft: z.boolean().default(false),
    /** When git last changed the file: the loader's, never written by hand. */
    updated: z.string().optional(),
  }),
});

export const collections = { docs, blog };
