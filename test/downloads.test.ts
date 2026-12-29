// The daily download counts (scripts/downloads.ts) against one stand-in on this Mac for both
// GitHub's API and Turso's: what it reads, what it writes, and that a failure throws.
// `node --test`, in `pnpm check`.
import assert from "node:assert/strict";
import { createServer, type IncomingMessage } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, beforeEach, test } from "node:test";
import { pipeline, record, rows, type Release } from "../scripts/downloads.ts";

const now = new Date("2026-12-29T09:51:07Z");
const releases: Release[] = [
  { tag_name: "v0.4.0", assets: [{ name: "oyez.dmg", download_count: 5 }] },
  { tag_name: "font-1.0", assets: [{ name: "OyezDisplay.zip", download_count: 4 }] },
  { tag_name: "v0.0.1", assets: [] },
];

type Received = { method: string | undefined; url: string | undefined; auth: string | undefined };
let received: Received[] = [];
let posted: unknown[] = [];
// What the stand-in answers: GitHub's pages in turn, and Turso's one answer.
let pages: (Release[] | number)[] = [];
let turso: "write" | "fail" | "refuse" = "write";

const server = createServer(async (req: IncomingMessage, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  received.push({ method: req.method, url: req.url, auth: req.headers.authorization });
  res.setHeader("content-type", "application/json");
  if (req.url?.startsWith("/repos/")) {
    const page = pages.shift() ?? [];
    if (typeof page === "number") {
      res.statusCode = page;
      res.end('{"message":"Server Error"}');
    } else res.end(JSON.stringify(page));
    return;
  }
  posted.push(JSON.parse(body));
  if (turso === "fail") {
    res.statusCode = 503;
    res.end('{"error":"unavailable"}');
  } else if (turso === "refuse") {
    res.end(
      '{"baton":null,"results":[{"type":"error","error":{"message":"no such table: downloads"}}]}',
    );
  } else {
    res.end(
      '{"baton":null,"results":[{"type":"ok","response":{"type":"execute","result":{"affected_row_count":2}}},{"type":"ok","response":{"type":"close"}}]}',
    );
  }
});

let env: NodeJS.ProcessEnv;

before(async () => {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  env = {
    GITHUB_API_URL: `http://127.0.0.1:${port}`,
    GITHUB_TOKEN: "github-token",
    TURSO_DATABASE_URL: `http://127.0.0.1:${port}`,
    TURSO_AUTH_TOKEN: "turso-token",
  };
});
after(() => {
  server.closeAllConnections();
  server.close();
});
beforeEach(() => {
  received = [];
  posted = [];
  pages = [releases];
  turso = "write";
});

test("makes one row an asset, on the UTC day of the run", () => {
  assert.deepEqual(rows(releases, now), [
    {
      day: "2026-12-29",
      tag: "v0.4.0",
      asset: "oyez.dmg",
      count: 5,
      recordedAt: "2026-12-29T09:51:07.000Z",
    },
    {
      day: "2026-12-29",
      tag: "font-1.0",
      asset: "OyezDisplay.zip",
      count: 4,
      recordedAt: "2026-12-29T09:51:07.000Z",
    },
  ]);
  // Past midnight in Paris, still the day before in UTC.
  assert.equal(rows(releases, new Date("2026-12-29T23:30:00Z"))[0]?.day, "2026-12-29");
});

test("writes the rows in one statement that replaces the day's", () => {
  assert.deepEqual(JSON.parse(pipeline(rows(releases.slice(0, 1), now))), {
    requests: [
      {
        type: "execute",
        stmt: {
          sql:
            "INSERT INTO downloads (day, tag, asset, count, recorded_at) VALUES (?, ?, ?, ?, ?) " +
            "ON CONFLICT (day, tag, asset) DO UPDATE SET count = excluded.count, recorded_at = excluded.recorded_at",
          args: [
            { type: "text", value: "2026-12-29" },
            { type: "text", value: "v0.4.0" },
            { type: "text", value: "oyez.dmg" },
            { type: "integer", value: "5" },
            { type: "text", value: "2026-12-29T09:51:07.000Z" },
          ],
        },
      },
      { type: "close" },
    ],
  });
});

test("reads GitHub with its token, then writes Turso with its own", async () => {
  const written = await record(env, now);
  assert.equal(written.length, 2);
  assert.deepEqual(received, [
    {
      method: "GET",
      url: "/repos/oyez-sh/oyez/releases?per_page=100&page=1",
      auth: "Bearer github-token",
    },
    { method: "POST", url: "/v2/pipeline", auth: "Bearer turso-token" },
  ]);
  assert.deepEqual(posted, [JSON.parse(pipeline(written))]);
});

test("reads every page of releases", async () => {
  const full = Array.from({ length: 100 }, (_, i) => ({
    tag_name: `v0.0.${i}`,
    assets: [{ name: "oyez.dmg", download_count: i }],
  }));
  pages = [full, releases];
  const written = await record(env, now);
  assert.equal(written.length, 102);
  assert.deepEqual(
    received.map((r) => r.url),
    [
      "/repos/oyez-sh/oyez/releases?per_page=100&page=1",
      "/repos/oyez-sh/oyez/releases?per_page=100&page=2",
      "/v2/pipeline",
    ],
  );
});

test("throws when GitHub fails, and writes nothing", async () => {
  pages = [502];
  await assert.rejects(record(env, now), /^Error: GitHub: HTTP 502/);
  assert.deepEqual(posted, []);
});

test("throws when GitHub lists no assets, and writes nothing", async () => {
  pages = [[]];
  await assert.rejects(record(env, now), /no release assets/);
  assert.deepEqual(posted, []);
});

test("throws when Turso fails", async () => {
  turso = "fail";
  await assert.rejects(record(env, now), /^Error: Turso: HTTP 503/);
});

test("throws when Turso refuses the insert, in a 200", async () => {
  turso = "refuse";
  await assert.rejects(record(env, now), /^Error: Turso: no such table: downloads$/);
});

test("throws when a secret is missing, before reading anything", async () => {
  await assert.rejects(record({ ...env, GITHUB_TOKEN: "" }, now), /GITHUB_TOKEN is not set/);
  assert.deepEqual(received, []);
});
