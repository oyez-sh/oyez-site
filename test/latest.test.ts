// The update check (api/latest.ts) against a stand-in for Turso's HTTP API on this Mac: what it
// answers, and when it counts. `node --test test/`, in `pnpm check`.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer, type IncomingMessage } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, beforeEach, mock, test } from "node:test";

const feed = readFileSync("public/releases/latest.txt");
const listed = JSON.parse(feed.toString("utf8").split("\n", 1)[0] ?? "") as {
  version: string;
  earlier: { version: string }[];
};

type Received = { url: string | undefined; auth: string | undefined; body: unknown };
let received: Received[] = [];
// What the stand-in does with each request, in turn, then answers: write the row, hold it past the
// function's timeout, fail as a server, or refuse the statement as Turso does (200, an error in it).
type Turn = "write" | "hang" | "fail" | "refuse";
let turns: Turn[] = [];
// What the function logged: a row not written, and why.
let logged: string[] = [];

const turso = createServer(async (req: IncomingMessage, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  received.push({ url: req.url, auth: req.headers.authorization, body: JSON.parse(body) });
  const turn = turns.shift() ?? "write";
  if (turn === "hang") return;
  res.setHeader("content-type", "application/json");
  if (turn === "fail") {
    res.statusCode = 503;
    res.end('{"error":"unavailable"}');
  } else if (turn === "refuse") {
    res.end(
      '{"baton":null,"results":[{"type":"error","error":{"message":"no such table: pings"}}]}',
    );
  } else {
    res.end(
      '{"baton":null,"results":[{"type":"ok","response":{"type":"execute","result":{"affected_row_count":1}}},{"type":"ok","response":{"type":"close"}}]}',
    );
  }
});

let GET: typeof import("../api/latest.ts").GET;

before(async () => {
  await new Promise<void>((resolve) => turso.listen(0, "127.0.0.1", resolve));
  const { port } = turso.address() as AddressInfo;
  process.env["TURSO_DATABASE_URL"] = `http://127.0.0.1:${port}`;
  process.env["TURSO_AUTH_TOKEN"] = "token";
  mock.method(console, "error", (line: string) => logged.push(line));
  ({ GET } = await import("../api/latest.ts"));
});
after(() => {
  turso.closeAllConnections();
  turso.close();
});
beforeEach(() => {
  received = [];
  turns = [];
  logged = [];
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
  assert.deepEqual(logged, []);
});

test("counts nothing without a listed version", async () => {
  for (const query of ["", "?v=", "?v=junk", "?v=9.9.9", "?version=0.3.0"]) {
    const response = await check(query);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), feed);
  }
  assert.deepEqual(received, []);
});

test("answers within the timeout when the database hangs, and logs the row unconfirmed", async () => {
  turns = ["hang"];
  const start = performance.now();
  const response = await check(`?v=${listed.version}`);
  assert.ok(performance.now() - start < 2500);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), feed);
  assert.equal(received.length, 1);
  assert.deepEqual(logged, [`row not confirmed for ${listed.version}: no answer within 2000 ms`]);
});

test("does not try again after a server error, which may follow a row written", async () => {
  turns = ["fail", "write"];
  const response = await check(`?v=${listed.version}`);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), feed);
  assert.equal(received.length, 1);
  assert.deepEqual(logged, [
    `row not confirmed for ${listed.version}: HTTP 503 {"error":"unavailable"}`,
  ]);
});

test("logs a refused insert, in a 200, as no row, and does not try it again", async () => {
  turns = ["refuse", "write"];
  const response = await check(`?v=${listed.version}`);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), feed);
  assert.equal(received.length, 1);
  assert.deepEqual(logged, [`no row for ${listed.version}: no such table: pings`]);
});

test("tries again when the connection was never made", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", globalThis.fetch);
  fetch.mock.mockImplementationOnce(async () => {
    const cause = Object.assign(new Error("connect ECONNREFUSED"), { code: "ECONNREFUSED" });
    throw new TypeError("fetch failed", { cause });
  });
  await check(`?v=${listed.version}`);
  assert.equal(fetch.mock.callCount(), 2);
  assert.equal(received.length, 1);
  assert.deepEqual(logged, []);
});

test("answers when the database refuses the connection, and logs no row", async () => {
  const url = process.env["TURSO_DATABASE_URL"];
  // A port just freed: nothing listens on it.
  const closed = createServer();
  await new Promise<void>((resolve) => closed.listen(0, "127.0.0.1", resolve));
  const { port } = closed.address() as AddressInfo;
  await new Promise((resolve) => closed.close(resolve));
  process.env["TURSO_DATABASE_URL"] = `http://127.0.0.1:${port}`;
  try {
    const response = await check(`?v=${listed.version}`);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), feed);
    assert.deepEqual(logged, [
      `no row for ${listed.version}: TypeError: fetch failed (ECONNREFUSED)`,
    ]);
  } finally {
    process.env["TURSO_DATABASE_URL"] = url;
  }
});

test("logs the row lost when no database is configured", async () => {
  const token = process.env["TURSO_AUTH_TOKEN"];
  delete process.env["TURSO_AUTH_TOKEN"];
  try {
    const response = await check(`?v=${listed.version}`);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), feed);
    assert.deepEqual(received, []);
    assert.deepEqual(logged, [`no row for ${listed.version}: no database configured`]);
  } finally {
    process.env["TURSO_AUTH_TOKEN"] = token;
  }
});
