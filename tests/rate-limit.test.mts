import assert from "node:assert/strict";
import test from "node:test";
import { getClientIp, rateLimit } from "../src/lib/rate-limit.ts";

// The tests target the in-memory store: any Redis configuration present in the
// developer or CI environment is neutralized first.
for (const name of [
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "KV_REST_API_URL",
  "KV_REST_API_TOKEN",
]) {
  delete process.env[name];
}

test("rate limiting blocks once the quota is reached", async () => {
  const key = `test:${crypto.randomUUID()}`;

  const first = await rateLimit(key, 2, 60_000);
  assert.equal(first.allowed, true);
  assert.equal(first.remaining, 1);

  const second = await rateLimit(key, 2, 60_000);
  assert.equal(second.allowed, true);
  assert.equal(second.remaining, 0);

  const blocked = await rateLimit(key, 2, 60_000);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.retryAfterSeconds > 0);
});

test("distinct keys have independent counters", async () => {
  const prefix = `test:${crypto.randomUUID()}`;

  assert.equal((await rateLimit(`${prefix}:a`, 1, 60_000)).allowed, true);
  assert.equal((await rateLimit(`${prefix}:b`, 1, 60_000)).allowed, true);
  assert.equal((await rateLimit(`${prefix}:a`, 1, 60_000)).allowed, false);
});

test("the primary IP is the first entry of x-forwarded-for", () => {
  const request = new Request("https://example.test/api/contact", {
    headers: { "x-forwarded-for": "203.0.113.10, 10.0.0.1" },
  });

  assert.equal(getClientIp(request), "203.0.113.10");
});
