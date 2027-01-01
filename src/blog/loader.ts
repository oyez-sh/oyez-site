// The blog collection's loader: every Markdown file in src/content/blog, an article a file, its id
// its file's name (src/content/blog/worktrees-for-coding-agents.md is /blog/worktrees-for-coding-agents).
// Rendered as the docs are (../docs/loader.ts): Astro's Markdown, then the docs' finish (each
// heading's link to itself, each code block's frame), and the date git last changed the file. So
// an article's page, its `.md`, the feed and llms.txt are one text. Under `pnpm dev`, a change to
// an article loads again.
import type { Loader, LoaderContext } from "astro/loaders";
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { lastChanged, shallowBoundary } from "../docs/git";
import { finish } from "../docs/html";
import { split } from "../docs/loader";

export function blogLoader(): Loader {
  return {
    name: "oyez-blog",
    load: async (context: LoaderContext) => {
      const root = fileURLToPath(context.config.root);
      const folder = new URL("src/content/blog/", context.config.root);

      const loadAll = async () => {
        const oldest = await shallowBoundary(root);
        // No folder is no article yet, not an error.
        const names = await readdir(folder).catch(() => [] as string[]);
        const files = names.filter((name) => name.endsWith(".md")).sort();
        context.store.clear();
        for (const name of files) {
          const filePath = `src/content/blog/${name}`;
          const source = await readFile(new URL(name, folder), "utf8");
          const { frontmatter, body } = split(source);
          const rendered = await context.renderMarkdown(`---\n${frontmatter}\n---\n${body}`, {
            fileURL: new URL(name, folder),
          });
          const id = name.replace(/\.md$/, "");
          const updated = await lastChanged(root, [filePath], oldest);
          const data = await context.parseData({
            id,
            data: { ...rendered.metadata?.frontmatter, ...(updated ? { updated } : {}) },
            filePath,
          });
          context.store.set({
            id,
            data,
            body,
            rendered: { ...rendered, html: finish(rendered.html) },
            filePath,
            digest: context.generateDigest(source),
          });
        }
      };

      await loadAll();
      context.watcher?.add(fileURLToPath(folder));
      context.watcher?.on("all", (_, path) => {
        if (path.startsWith(fileURLToPath(folder))) void loadAll();
      });
    },
  };
}
