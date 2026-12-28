// GET /latest (vercel.json rewrites it here): the update check. It answers with the signed feed,
// byte for byte public/releases/latest.txt, and counts the check, one row of its time and its
// version, when `v` is a version the feed lists. Nothing else about the request is read, kept or
// logged. A plain Vercel Function beside the static build, so the site needs no adapter
// (astro.config.mjs).
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Each release commits the file, which redeploys the site, so this answer and
// /releases/latest.txt always say the same release (vercel.json bundles the file with the function).
const feed = new Uint8Array(readFileSync(join(process.cwd(), "public/releases/latest.txt")));

// The versions the feed lists: the release and every one before it. Anything else (junk, a
// version not yet released) is answered and not counted.
const release = JSON.parse(new TextDecoder().decode(feed).split("\n", 1)[0] ?? "") as {
  version: string;
  earlier?: { version: string }[];
};
const listed = new Set([release.version, ...(release.earlier ?? []).map((e) => e.version)]);

// How long counting may hold the answer back. The row is written before the reply, as a function
// may be stopped once it has answered. A cold connection from Washington to the database in
// Ireland takes about 350 ms, so this is far past it; with the database down, a check is at most
// this much slower, and nobody waits on it (it runs in the background, once a day, and the app
// gives it 20 s).
const COUNT_TIMEOUT_MS = 2000;

export async function GET(request: Request): Promise<Response> {
  const version = new URL(request.url).searchParams.get("v");
  if (version !== null && listed.has(version)) await count(version);
  return new Response(feed, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      // A cache would answer checks without counting them.
      "Cache-Control": "no-store",
    },
  });
}

// One row in Turso (`received_at` is the database's own), through its HTTP API: one POST, so no
// client library. Any failure is silent: counting never breaks updates.
async function count(version: string): Promise<void> {
  const url = process.env["TURSO_DATABASE_URL"];
  const token = process.env["TURSO_AUTH_TOKEN"];
  if (!url || !token) return;
  try {
    const response = await fetch(new URL("/v2/pipeline", url.replace(/^libsql:/, "https:")), {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        requests: [
          {
            type: "execute",
            stmt: {
              sql: "INSERT INTO pings (version) VALUES (?)",
              args: [{ type: "text", value: version }],
            },
          },
          { type: "close" },
        ],
      }),
      signal: AbortSignal.timeout(COUNT_TIMEOUT_MS),
    });
    await response.body?.cancel();
  } catch {
    // Unreachable, slow or refused: the check is answered all the same.
  }
}
