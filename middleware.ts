// GET /releases/latest.txt from a copy up to 0.3.0, counted (`old-copies-checks-counted`). Those
// copies read the static feed, never /latest, but say their version in their user agent
// (`oyez/0.3.0`); this sends them to the update check, api/latest.ts, which answers with the same
// bytes and counts the version when the feed lists it. Anything else (newer copies' fallback, which
// sends `oyez` alone, a browser) passes through to the static file, uncounted.
//
// Vercel Routing Middleware, as vercel.json cannot do it: its rewrites run only after the static
// files, so the file would always win. Middleware runs before them, and only on this one path.
// Removed when the feed switches to oyez-sh (`oyez/feed-switches-to-oyez-sh`): by then no
// copy up to 0.3.0 is left to count.

export const config = { runtime: "nodejs", matcher: "/releases/latest.txt" };

const OLD_COPY = /^oyez\/(\d+\.\d+\.\d+)$/;

// The answers are what `rewrite()` and `next()` of @vercel/functions return, without the
// dependency: Vercel serves the check in place of the file, at the same address, or goes on to it.
export default function middleware(request: Request): Response {
  const version = OLD_COPY.exec(request.headers.get("user-agent") ?? "")?.[1];
  if (version === undefined) return new Response(null, { headers: { "x-middleware-next": "1" } });
  const check = new URL("/api/latest", request.url);
  check.searchParams.set("v", version);
  return new Response(null, { headers: { "x-middleware-rewrite": check.toString() } });
}
