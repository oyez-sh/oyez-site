// Every article as Markdown, at its address plus `.md` (/blog/worktrees-for-coding-agents.md): for an
// agent or an answer engine, which reads text better than a page (src/blog/posts.ts).
import type { APIRoute, GetStaticPaths } from "astro";
import { asMarkdown, posts, type Post } from "../../blog/posts";

export const getStaticPaths = (async () =>
  (await posts()).map((post) => ({
    params: { slug: post.id },
    props: { post },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ post: Post }> = ({ props, site }) =>
  new Response(asMarkdown(props.post, site ?? new URL("https://oyez.sh")), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
