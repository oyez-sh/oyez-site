// The blog's articles against what each needs beside its Markdown: its card, drawn by
// scripts/og.mjs (the build cannot draw it: Vercel has no Chrome), so an article out without one
// fails the check, not a shared link. `node --test`, in `pnpm check`.
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";

const blog = new URL("../src/content/blog/", import.meta.url);
const cards = new URL("../public/og/blog/", import.meta.url);
const articles = existsSync(blog) ? readdirSync(blog).filter((name) => name.endsWith(".md")) : [];

test("every article has its card", () => {
  const missing = articles
    .map((name) => name.replace(/\.md$/, ".png"))
    .filter((card) => !existsSync(new URL(card, cards)));
  assert.deepEqual(missing, [], "run node scripts/og.mjs, then commit public/og/blog");
});

test("every card has its article", () => {
  const drawn = existsSync(cards) ? readdirSync(cards).filter((name) => name.endsWith(".png")) : [];
  const orphans = drawn.filter((card) => !articles.includes(card.replace(/\.png$/, ".md")));
  assert.deepEqual(orphans, [], "a card whose article is gone: remove it from public/og/blog");
});
