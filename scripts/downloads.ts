// Saves GitHub's download totals of every oyez release asset to Turso, one row an asset a day:
// GitHub keeps only the running total, so a day's downloads are its total minus the day before's.
// Run once a day by .github/workflows/downloads.yml (`node scripts/downloads.ts`); running it
// again the same day replaces that day's rows. A failure, GitHub's or Turso's, throws, which
// fails the run. Through Turso's HTTP API, as api/latest.ts, so no client library.
//
// The table, made once by hand in Turso. The index keeps one row an asset a UTC day, the day being
// the date of `recorded_at`, and is what the insert's ON CONFLICT names:
//
//   CREATE TABLE downloads (
//     tag TEXT NOT NULL,         -- the release's tag: v0.4.0
//     asset TEXT NOT NULL,       -- the asset's name: oyez.dmg
//     count INTEGER NOT NULL,    -- GitHub's download_count, the running total
//     recorded_at TEXT NOT NULL  -- when the run read it, UTC: 2026-12-29T09:51:07.000Z
//   ) STRICT;
//   CREATE UNIQUE INDEX downloads_daily ON downloads (date(recorded_at), tag, asset);

const REPO = "oyez-sh/oyez";
// GitHub's API answers a page of 100 releases at most.
const PAGE = 100;
// Each request's own limit, so a hung one fails the run instead of holding it.
const TIMEOUT_MS = 30_000;

export type Release = { tag_name: string; assets: { name: string; download_count: number }[] };
export type Row = { tag: string; asset: string; count: number; recordedAt: string };

// GitHub's releases to rows, all read at `now`.
export function rows(releases: Release[], now: Date): Row[] {
  const recordedAt = now.toISOString();
  return releases.flatMap((release) =>
    release.assets.map((asset) => ({
      tag: release.tag_name,
      asset: asset.name,
      count: asset.download_count,
      recordedAt,
    })),
  );
}

// The rows to the body of one POST to /v2/pipeline: a single statement, so the day's rows are
// written all together or not at all.
export function pipeline(rows: Row[]): string {
  const values = rows.map(() => "(?, ?, ?, ?)").join(", ");
  const text = (value: string) => ({ type: "text", value });
  return JSON.stringify({
    requests: [
      {
        type: "execute",
        stmt: {
          sql:
            `INSERT INTO downloads (tag, asset, count, recorded_at) VALUES ${values} ` +
            "ON CONFLICT (date(recorded_at), tag, asset) DO UPDATE SET count = excluded.count, recorded_at = excluded.recorded_at",
          args: rows.flatMap((row) => [
            text(row.tag),
            text(row.asset),
            // Hrana sends an integer as a string.
            { type: "integer", value: String(row.count) },
            text(row.recordedAt),
          ]),
        },
      },
      { type: "close" },
    ],
  });
}

// Every release, page after page, through GitHub's API.
async function releases(api: string, token: string): Promise<Release[]> {
  const all: Release[] = [];
  for (let page = 1; ; page++) {
    const url = new URL(`/repos/${REPO}/releases`, api);
    url.searchParams.set("per_page", String(PAGE));
    url.searchParams.set("page", String(page));
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const answer = await response.text();
    if (!response.ok) throw new Error(`GitHub: HTTP ${response.status} ${answer.slice(0, 200)}`);
    const releases = JSON.parse(answer) as Release[];
    all.push(...releases);
    if (releases.length < PAGE) return all;
  }
}

async function write(database: string, token: string, rows: Row[]): Promise<void> {
  const endpoint = new URL("/v2/pipeline", database.replace(/^libsql:/, "https:"));
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: pipeline(rows),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const answer = await response.text();
  if (!response.ok) throw new Error(`Turso: HTTP ${response.status} ${answer.slice(0, 200)}`);
  // Turso answers 200 with each statement's own result: a refused insert is an error in it.
  const [result] = (JSON.parse(answer) as { results?: TursoResult[] }).results ?? [];
  if (result?.type !== "ok")
    throw new Error(`Turso: ${result?.error?.message ?? `no result in ${answer.slice(0, 200)}`}`);
}

type TursoResult = { type: string; error?: { message?: string } };

// The whole run: read, write, and say what was written.
export async function record(env: NodeJS.ProcessEnv, now = new Date()): Promise<Row[]> {
  const need = (name: string) => {
    const value = env[name];
    if (!value) throw new Error(`${name} is not set`);
    return value;
  };
  // Actions sets GITHUB_API_URL; a run on this Mac reads github.com's.
  const api = env["GITHUB_API_URL"] || "https://api.github.com";
  const github = need("GITHUB_TOKEN");
  const database = need("TURSO_DATABASE_URL");
  const turso = need("TURSO_AUTH_TOKEN");
  const found = rows(await releases(api, github), now);
  if (found.length === 0) throw new Error(`GitHub: no release assets in ${REPO}`);
  await write(database, turso, found);
  return found;
}

if (import.meta.main) {
  for (const row of await record(process.env))
    console.log(`${row.recordedAt} ${row.tag} ${row.asset} ${row.count}`);
}
