/**
 * Key-based rate limiting (IP or recipient).
 *
 * Optional shared store: when `UPSTASH_REDIS_REST_URL`/`UPSTASH_REDIS_REST_TOKEN`
 * (or the `KV_REST_API_*` variables) are set, the counter lives in Redis and
 * stays consistent across serverless instances. Without configuration, or when
 * Redis is unreachable, it falls back to an in-memory Map: a guard against
 * opportunistic abuse, not a guarantee, since every instance has its own
 * counter reset on cold start.
 */

type Hit = { count: number; resetAt: number };

interface RedisConfig {
  url: string;
  token: string;
}

const MEMORY_SWEEP_THRESHOLD = 500;
const REDIS_TIMEOUT_MS = 1000;
const REDIS_KEY_PREFIX = "portfolio:ratelimit:";

// Atomic fixed window: INCR then PEXPIRE on the first hit, TTL returned to
// compute Retry-After. Everything runs inside Redis, so two concurrent
// requests cannot race.
const INCREMENT_SCRIPT = `
local count = redis.call('INCR', KEYS[1])
if count == 1 then
  redis.call('PEXPIRE', KEYS[1], ARGV[1])
end
local ttl = redis.call('PTTL', KEYS[1])
return {count, ttl}
`;

const buckets = new Map<string, Hit>();
let redisFailureLogged = false;

function getRedisConfig(): RedisConfig | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

// Lazy sweep: keeps the Map from growing forever on a long-lived instance.
function sweep(now: number) {
  if (buckets.size < MEMORY_SWEEP_THRESHOLD) return;
  for (const [key, hit] of buckets) {
    if (hit.resetAt <= now) buckets.delete(key);
  }
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

function rateLimitInMemory(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  sweep(now);

  const hit = buckets.get(key);

  if (!hit || hit.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
  }

  if (hit.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil((hit.resetAt - now) / 1000),
    };
  }

  hit.count += 1;
  return {
    allowed: true,
    remaining: limit - hit.count,
    retryAfterSeconds: 0,
  };
}

async function rateLimitInRedis(
  config: RedisConfig,
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  const response = await fetch(`${config.url}/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      "EVAL",
      INCREMENT_SCRIPT,
      "1",
      `${REDIS_KEY_PREFIX}${key}`,
      String(windowMs),
    ]),
    signal: AbortSignal.timeout(REDIS_TIMEOUT_MS),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Redis answered ${response.status}`);
  }

  const data = (await response.json()) as { result?: unknown; error?: unknown };
  if (data.error) {
    throw new Error(`Redis : ${String(data.error)}`);
  }

  const [rawCount, rawTtl] = Array.isArray(data.result) ? data.result : [];
  const count = Number(rawCount);
  const ttl = Number(rawTtl);

  if (!Number.isFinite(count) || count < 1) {
    throw new Error("Unexpected Redis response");
  }

  const retryAfterSeconds = Math.max(
    1,
    Math.ceil((Number.isFinite(ttl) && ttl > 0 ? ttl : windowMs) / 1000)
  );

  if (count > limit) {
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  return {
    allowed: true,
    remaining: limit - count,
    retryAfterSeconds: 0,
  };
}

function reportRedisFailure(error: unknown) {
  if (redisFailureLogged) return;
  redisFailureLogged = true;
  console.error("Rate limit Redis unavailable, falling back to memory:", error);
}

/**
 * Increments the counter for `key` and tells whether the request is allowed.
 * Asynchronous because the shared store (when configured) is queried over HTTP.
 */
export async function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  const config = getRedisConfig();
  if (!config) return rateLimitInMemory(key, limit, windowMs);

  try {
    return await rateLimitInRedis(config, key, limit, windowMs);
  } catch (error) {
    reportRedisFailure(error);
    return rateLimitInMemory(key, limit, windowMs);
  }
}

/**
 * Client IP from proxy headers. These headers are forgeable when reached
 * directly, but behind a proxy that rewrites `x-forwarded-for` (Vercel does),
 * the first entry is the address seen by the edge.
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
