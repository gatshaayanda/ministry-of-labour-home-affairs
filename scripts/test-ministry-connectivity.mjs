import test from "node:test";
import assert from "node:assert/strict";
import { probeMinistryConnectivity } from "../src/lib/ministry-connectivity.mjs";

test("reports reachable only for the expected no-store probe response", async () => {
  let request;
  const result = await probeMinistryConnectivity(async (url, options) => {
    request = { url, options };
    return new Response(JSON.stringify({ ok: true, service: "ministry-os-connectivity" }), {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  });
  assert.equal(result, true);
  assert.equal(request.url, "/api/connectivity");
  assert.equal(request.options.method, "GET");
  assert.equal(request.options.cache, "no-store");
  assert.equal(request.options.headers.Accept, "application/json");
});

test("reports unreachable for a non-success response", async () => {
  assert.equal(await probeMinistryConnectivity(async () => new Response("unavailable", { status: 503 })), false);
});

test("reports unreachable for malformed or unexpected probe payloads", async () => {
  assert.equal(await probeMinistryConnectivity(async () => new Response("{}", { status: 200 })), false);
  assert.equal(await probeMinistryConnectivity(async () => new Response("not-json", { status: 200 })), false);
});

test("reports unreachable when the request fails", async () => {
  assert.equal(await probeMinistryConnectivity(async () => { throw new TypeError("network down"); }), false);
});
