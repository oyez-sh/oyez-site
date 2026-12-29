// The old copies' rule (middleware.ts): which requests for /releases/latest.txt go to the update
// check, and with which version. `node --test`, in `pnpm check`.
import assert from "node:assert/strict";
import { test } from "node:test";
import middleware from "../middleware.ts";

const asked = (agent?: string) =>
  middleware(
    new Request("https://oyez.sh/releases/latest.txt", {
      headers: agent === undefined ? {} : { "user-agent": agent },
    }),
  );

test("sends a copy up to 0.3.0 to the check, with its version", () => {
  for (const version of ["0.1.0", "0.3.0", "9.9.9"]) {
    const response = asked(`oyez/${version}`);
    assert.equal(
      response.headers.get("x-middleware-rewrite"),
      `https://oyez.sh/api/latest?v=${version}`,
    );
    assert.equal(response.headers.get("x-middleware-next"), null);
  }
});

test("lets anything else through to the static file", () => {
  for (const agent of [
    undefined,
    "",
    "oyez",
    "curl/8.7.1",
    "oyez/0.3",
    "oyez/0.3.0 x",
    "Xoyez/0.3.0",
  ]) {
    const response = asked(agent);
    assert.equal(response.headers.get("x-middleware-next"), "1");
    assert.equal(response.headers.get("x-middleware-rewrite"), null);
  }
});
