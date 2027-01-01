import test from "node:test";
import assert from "node:assert/strict";
import { simulateRequest as sim, closedBreaker, tickBreaker, COOLDOWN_MS } from "../lib/sim/request.ts";
import { newWorld, start, step, running, verdict, type Mode, type World } from "../lib/sim/seat.ts";
import { runCommand } from "../lib/terminal.ts";
import { yearsSince } from "../lib/dates.ts";

const race = (mode: Mode, lead = 0): World => {
  let w = start(newWorld(mode), "asha");
  for (let i = 0; i < lead; i++) w = step(w, "asha");
  w = start(w, "rahul");
  for (let i = 0; i < 40 && running(w); i++) { w = step(w, "asha"); w = step(w, "rahul"); }
  assert.equal(running(w), false);
  return w;
};
const tickets = (w: World) => [w.asha, w.rahul].filter((t) => t.outcome === "booked").length;

test("no lock: simultaneous bookings sell the seat twice", () => { const w = race("none"); assert.equal(tickets(w), 2); assert.equal(verdict(w)?.good, false); });
test("no lock: a slow second click is fine", () => assert.equal(tickets(race("none", 5)), 1));
for (const m of ["pessimistic", "optimistic"] as const) for (const lead of [0, 1, 2, 3, 4, 5]) test(`${m}, head start ${lead}: exactly one ticket`, () => assert.equal(tickets(race(m, lead)), 1));

test("cache hit skips the database, even when it is down", () => { const t = sim({ cacheHit: true, dbDown: true, breaker: closedBreaker, now: 0 }); assert.equal(t.status, 200); assert.equal(t.attempts, 0); });
test("breaker opens on the 5th failure, fails fast, then recovers", () => {
  const a = sim({ cacheHit: false, dbDown: true, breaker: closedBreaker, now: 0 });
  assert.deepEqual([a.status, a.attempts, a.breaker.state], [503, 3, "closed"]);
  const b = sim({ cacheHit: false, dbDown: true, breaker: a.breaker, now: 1 });
  assert.deepEqual([b.attempts, b.breaker.state], [2, "open"]);
  const c = sim({ cacheHit: false, dbDown: true, breaker: b.breaker, now: 2 });
  assert.equal(c.attempts, 0); assert.ok(c.total < 60 && a.total > 400);
  assert.equal(tickBreaker(b.breaker, 1 + COOLDOWN_MS).state, "half-open");
  const d = sim({ cacheHit: false, dbDown: true, breaker: b.breaker, now: 1 + COOLDOWN_MS });
  assert.deepEqual([d.attempts, d.breaker.state], [1, "open"]);
  const e = sim({ cacheHit: false, dbDown: false, breaker: d.breaker, now: 2 + 2 * COOLDOWN_MS });
  assert.deepEqual([e.status, e.breaker.state, e.breaker.failures], [200, "closed", 0]);
});
test("spans stay inside the trace", () => { for (const cacheHit of [true, false]) for (const dbDown of [true, false]) { const t = sim({ cacheHit, dbDown, breaker: closedBreaker, now: 0 }); for (const s of t.spans) assert.ok(s.start >= 0 && s.start + s.ms <= t.total); } });

const ctx = { github: "g", linkedin: "l", youtube: "y", instagram: "i", resume: "r", since: "2021-01-01" };
test("terminal only answers from its list", () => {
  assert.equal(runCommand("  WHOAMI ", ctx).lines[0], "Dishant Kushwaha. Backend engineer.");
  assert.deepEqual(runCommand("sudo hire dishant", ctx).action, { type: "go", href: "/#contact" });
  assert.deepEqual(runCommand("duck", ctx).action, { type: "go", href: "/#debug-singh" });
  assert.match(runCommand("alert(1)", ctx).lines[0], /command not found/);
  assert.match(runCommand("constructor", ctx).lines[0], /command not found/);
});
test("experience is counted in whole years", () => { assert.equal(yearsSince("2021-01-01", new Date("2026-12-26")), 5); assert.equal(yearsSince("2021-01-01", new Date("2027-01-01")), 6); });
