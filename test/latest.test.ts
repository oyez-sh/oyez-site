// The update check (api/latest.ts) against a stand-in for Turso's HTTP API on this Mac: what it
// answers, and when it counts. `node --test test/`, in `pnpm check`.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer, type IncomingMessage } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, beforeEach, test } from "node:test";

const feed = readFileSync("public/releases/latest.txt");
const listed = JSON.parse(feed.toString("utf8").split("\n", 1)[0] ?? "") as {
  version: string;
  earlier: { version: string }[];
};

type Received = { url: string | undefined; auth: string | undefined; body: unknown };
let received: Received[] = [];
// What the stand-in does with the next request: answer, or hold it past the function's timeout.
let hang = false;

const turso = createServer(async (req: IncomingMessage, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  received.push({ url: req.url, auth: req.headers.authorization, body: JSON.parse(body) });
  if (hang) return;
  res.setHeader("content-type", "application/json");
  res.end('{"baton":null,"results":[]}');
});

let GET: typeof import("../api/latest.ts").GET;

before(async () => {
  await new Promise<void>((resolve) => turso.listen(0, "127.0.0.1", resolve));
  const { port } = turso.address() as AddressInfo;
  process.env["TURSO_DATABASE_URL"] = `http://127.0.0.1:${port}`;
  process.env["TURSO_AUTH_TOKEN"] = "token";
  ({ GET } = await import("../api/latest.ts"));
});
after(() => {
  turso.closeAllConnections();
  turso.close();
});
beforeEach(() => {
  received = [];
  hang = false;
});

const check = (query = "") => GET(new Request(`https://oyez.sh/latest${query}`));

test("answers with latest.txt, byte for byte, never cached", async () => {
  const response = await check();
  assert.equal(response.status, 200);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), feed);
  assert.equal(response.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("counts a version the feed lists, once, with nothing but the version", async () => {
  for (const version of [listed.version, ...listed.earlier.map((e) => e.version)]) {
    received = [];
    await check(`?v=${version}`);
    assert.deepEqual(received, [
      {
        url: "/v2/pipeline",
        auth: "Bearer token",
        body: {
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
        },
      },
    ]);
  }
});

test("counts nothing without a listed version", async () => {
  for (const query of ["", "?v=", "?v=junk", "?v=9.9.9", "?version=0.3.0"]) {
    const response = await check(query);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), feed);
  }
  assert.deepEqual(received, []);
});

test("answers within the timeout when the database hangs", async () => {
  hang = true;
  const start = performance.now();
  const response = await check(`?v=${listed.version}`);
  assert.ok(performance.now() - start < 2500);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), feed);
  assert.equal(received.length, 1);
});

test("answers when the database is unreachable", async () => {
  const url = process.env["TURSO_DATABASE_URL"];
  process.env["TURSO_DATABASE_URL"] = "http://127.0.0.1:9";
  try {
    const response = await check(`?v=${listed.version}`);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), feed);
  } finally {
    process.env["TURSO_DATABASE_URL"] = url;
  }
});
