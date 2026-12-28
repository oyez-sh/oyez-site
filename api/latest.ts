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
// client library. Counting never breaks updates: the check is answered whatever happens here. A
// row not written is logged (the version and the database's reason, nothing of the request), so a
// lost one shows in Vercel's logs: "no row" when the database surely has none, "row not confirmed"
// when it may have written it all the same.
async function count(version: string): Promise<void> {
  const url = process.env["TURSO_DATABASE_URL"];
  const token = process.env["TURSO_AUTH_TOKEN"];
  if (!url || !token) {
    console.error(`no row for ${version}: no database configured`);
    return;
  }
  const endpoint = new URL("/v2/pipeline", url.replace(/^libsql:/, "https:"));
  const body = JSON.stringify({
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
  });
  // Tried again only when the connection was never made, so nothing reached the database: after
  // any other failure (no answer in time, an answer cut short, a server error) the row may be
  // written, and a second try could count the check twice. Both tries share the one deadline.
  const deadline = AbortSignal.timeout(COUNT_TIMEOUT_MS);
  let failure = await insert(endpoint, token, body, deadline);
  if (failure?.unsent) failure = await insert(endpoint, token, body, deadline);
  if (!failure) return;
  const lost = failure.unsent || failure.refused;
  console.error(`${lost ? "no row for" : "row not confirmed for"} ${version}: ${failure.reason}`);
}

// Why a row was not written, when it was not: `unsent` when the connection was never made,
// `refused` when the database answered that it did not write it. Neither: it may have.
type Failure = { reason: string; unsent: boolean; refused: boolean };

// The errors of a connection never made (the system's and fetch's own): nothing was sent.
const UNSENT = new Set([
  "ECONNREFUSED",
  "ENOTFOUND",
  "EAI_AGAIN",
  "ENETUNREACH",
  "EHOSTUNREACH",
  "UND_ERR_CONNECT_TIMEOUT",
]);

async function insert(
  endpoint: URL,
  token: string,
  body: string,
  deadline: AbortSignal,
): Promise<Failure | undefined> {
  const failed = (reason: string, how: Partial<Failure> = {}): Failure => ({
    reason,
    unsent: false,
    refused: false,
    ...how,
  });
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body,
      signal: deadline,
    });
  } catch (error) {
    if (deadline.aborted) return failed(`no answer within ${COUNT_TIMEOUT_MS} ms`);
    const cause = (error as { cause?: { code?: unknown } }).cause;
    const code = typeof cause?.code === "string" ? cause.code : "";
    return failed(`${error} (${code || cause})`, { unsent: UNSENT.has(code) });
  }
  let answer: string;
  try {
    answer = await response.text();
  } catch {
    answer = "(answer cut short)";
  }
  // A 4xx is the request refused before it ran (a bad token, a malformed request); a 5xx may come
  // after the row was written.
  if (!response.ok) {
    const refused = response.status < 500;
    return failed(`HTTP ${response.status} ${answer.slice(0, 200)}`, { refused });
  }
  // Turso answers 200 with each statement's own result: a refused insert is an error in it.
  let results: TursoResult[] | undefined;
  try {
    results = (JSON.parse(answer) as { results?: TursoResult[] }).results;
  } catch {
    // Read below as no result.
  }
  const [result] = results ?? [];
  if (result?.type === "ok") return undefined;
  if (result?.type === "error")
    return failed(result.error?.message ?? "refused", { refused: true });
  return failed(`no result in ${answer.slice(0, 200)}`);
}

type TursoResult = { type: string; error?: { message?: string } };
