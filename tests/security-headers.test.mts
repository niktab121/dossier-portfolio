import assert from "node:assert/strict";
import test from "node:test";
import { getSecurityHeaders } from "../src/lib/security-headers.ts";

function headerValue(headers: { key: string; value: string }[], key: string) {
  return headers.find((header) => header.key === key)?.value;
}

test("production hardens the CSP and enables HSTS", () => {
  const headers = getSecurityHeaders(true);
  const csp = headerValue(headers, "Content-Security-Policy") ?? "";

  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /upgrade-insecure-requests/);
  assert.doesNotMatch(csp, /'unsafe-eval'/);
  assert.equal(
    headerValue(headers, "Strict-Transport-Security"),
    "max-age=63072000; includeSubDomains; preload"
  );
  assert.equal(headerValue(headers, "X-Frame-Options"), "DENY");
  assert.equal(headerValue(headers, "X-Content-Type-Options"), "nosniff");
});

test("development tolerates websockets and hot-reload evaluation", () => {
  const headers = getSecurityHeaders(false);
  const csp = headerValue(headers, "Content-Security-Policy") ?? "";

  assert.match(csp, /'unsafe-eval'/);
  assert.match(csp, /connect-src 'self' ws: wss:/);
  assert.doesNotMatch(csp, /upgrade-insecure-requests/);
  assert.equal(headerValue(headers, "Strict-Transport-Security"), undefined);
});
