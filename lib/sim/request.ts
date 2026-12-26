// A small, honest model of one request. No network calls: every number here is illustrative.
export const FAILURE_THRESHOLD = 5;
export const COOLDOWN_MS = 8000;
const MAX_ATTEMPTS = 3, DB_TIMEOUT = 100, BACKOFF = 50;

export type Breaker = { state: "closed" | "open" | "half-open"; failures: number; openedAt: number };
export type SpanKind = "ok" | "fail" | "skip" | "wait";
export type Span = { id: string; name: string; start: number; ms: number; kind: SpanKind; depth: number };
export type Trace = { spans: Span[]; total: number; status: number; breaker: Breaker; attempts: number; summary: string };

export const closedBreaker: Breaker = { state: "closed", failures: 0, openedAt: 0 };

/** Moves an open breaker to half-open once the cool-down has passed. */
export function tickBreaker(b: Breaker, now: number): Breaker {
  return b.state === "open" && now - b.openedAt >= COOLDOWN_MS ? { ...b, state: "half-open" } : b;
}

export function simulateRequest(opts: { cacheHit: boolean; dbDown: boolean; breaker: Breaker; now: number }): Trace {
  const { cacheHit, dbDown, now } = opts;
  let b = tickBreaker(opts.breaker, now);
  const spans: Span[] = [];
  let t = 0, attempts = 0, ok = false, skipped = false;
  const add = (id: string, name: string, ms: number, kind: SpanKind = "ok", depth = 0) => { spans.push({ id, name, start: t, ms, kind, depth }); t += ms; };

  add("dns", "DNS", 12);
  add("edge", "CDN edge", 18);
  const gatewayStart = t; t += 4;
  const serviceStart = t; t += 5;

  if (cacheHit) { add("redis", "Redis", 2, "ok", 2); ok = true; }
  else {
    add("redis", "Redis miss", 2, "ok", 2);
    while (attempts < MAX_ATTEMPTS) {
      if (b.state === "open") { add(`db${attempts}`, "Postgres", 0, "skip", 2); skipped = true; break; }
      attempts++;
      const label = attempts === 1 ? "Postgres" : `Retry ${attempts - 1}`;
      if (!dbDown) { add(`db${attempts}`, label, 38, "ok", 2); b = closedBreaker; ok = true; break; }
      add(`db${attempts}`, label, DB_TIMEOUT, "fail", 2);
      const failures = b.failures + 1;
      // One failed trial is enough to reopen a half-open breaker.
      b = b.state === "half-open" || failures >= FAILURE_THRESHOLD ? { state: "open", failures, openedAt: now } : { ...b, failures };
      if (b.state !== "open" && attempts < MAX_ATTEMPTS) t += BACKOFF * 2 ** (attempts - 1);
    }
  }
  t += 3; const serviceEnd = t; t += 2; const gatewayEnd = t;
  const kind: SpanKind = ok ? "ok" : "fail";
  spans.splice(2, 0,
    { id: "gateway", name: "API gateway", start: gatewayStart, ms: gatewayEnd - gatewayStart, kind, depth: 0 },
    { id: "service", name: "Service", start: serviceStart, ms: serviceEnd - serviceStart, kind, depth: 1 });

  const n = attempts === 1 ? "1 try" : `${attempts} tries`;
  const summary =
    cacheHit && dbDown ? "The database is down and nobody noticed. Redis had the answer."
    : cacheHit ? "Redis already knew. The database got to stay asleep."
    : ok && opts.breaker.state !== "closed" ? "The trial call worked, so the circuit closed. Back to normal."
    : ok ? "Redis had nothing, so Postgres did the work."
    : skipped && attempts === 0 ? `The circuit is open, so it failed in ${t} ms instead of making you wait for a timeout.`
    : b.state === "open" && opts.breaker.state !== "closed" ? "The trial call failed too. The circuit stays open for another 8 seconds."
    : b.state === "open" ? `Too many failures. The circuit opened after ${n}, and the next request won't bother the database.`
    : `The database timed out on ${n}, with a longer pause before each one.`;
  return { spans, total: t, status: ok ? 200 : 503, breaker: b, attempts, summary };
}

/** What a gateway does to someone who keeps clicking. */
export function rateLimitedTrace(breaker: Breaker): Trace {
  return {
    spans: [
      { id: "dns", name: "DNS", start: 0, ms: 12, kind: "ok", depth: 0 },
      { id: "edge", name: "CDN edge", start: 12, ms: 18, kind: "ok", depth: 0 },
      { id: "gateway", name: "API gateway", start: 30, ms: 2, kind: "fail", depth: 0 },
      { id: "service", name: "Service", start: 32, ms: 0, kind: "skip", depth: 1 },
    ], total: 32, status: 429, breaker, attempts: 0, summary: "",
  };
}

export const explain: Record<string, string> = {
  dns: "DNS turns a name into an address. It's the phone book, if phone books were cached everywhere and occasionally wrong.",
  edge: "The CDN edge is the server closest to you. If it already has the page, the request ends here.",
  gateway: "The API gateway is the front door. It checks who you are, how often you've knocked, and where you're going.",
  service: "The service holds the business logic. Its time includes everything it waits for.",
  redis: "Redis keeps recent answers in memory. A hit skips the database completely.",
  db: "Postgres is the source of truth. If it fails, the service retries with growing pauses, then a circuit breaker stops it asking.",
};
