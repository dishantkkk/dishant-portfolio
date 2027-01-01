"use client";
import { useEffect, useRef, useState } from "react";
import { closedBreaker, explain, rateLimitedTrace, simulateRequest, tickBreaker, COOLDOWN_MS, type Trace } from "@/lib/sim/request";
import { duckOnTrace, rateLimited, type DuckLine } from "@/content/microcopy";
import Duck, { usePoses } from "./Duck";

// The first few are sensible. After that, the API gets to know you.
const endpoints: [string, number?, string?][] = [
  ["/api/dishant"], ["/api/experience"], ["/api/projects"],
  ["/api/infinite-patience", 404, "Not Found"], ["/api/weekend", 302, "Found, at /api/monday"],
  ["/api/motivation"], ["/api/meeting-that-could-be-an-email", 409, "Conflict"], ["/api/side-project-ideas"],
];
const names: Record<number, string> = { 200: "OK", 429: "Too Many Requests", 503: "Service Unavailable" };
const PLAY_MS = 900;
type Run = { trace: Trace; path: string; status: number; label: string; id: number };
const first: Run = { trace: simulateRequest({ cacheHit: false, dbDown: false, breaker: closedBreaker, now: 0 }), path: "/api/dishant", status: 200, label: "OK", id: 0 };

export default function RequestTrace() {
  const [run, setRun] = useState<Run>(first), [cacheHit, setCache] = useState(false), [dbDown, setDown] = useState(false);
  const [breaker, setBreaker] = useState(closedBreaker), [picked, setPicked] = useState<string | null>(null);
  const sends = useRef<number[]>([]), count = useRef(0);
  const [says, setSays] = useState<DuckLine>(duckOnTrace.idle), verdict = useRef(0);
  usePoses();
  useEffect(() => () => clearTimeout(verdict.current), []);
  // He waits for the bars to finish before giving his verdict.
  const report = (line: DuckLine) => { clearTimeout(verdict.current); setSays(duckOnTrace.working); verdict.current = window.setTimeout(() => setSays(line), PLAY_MS); };

  // Let an open circuit become half-open on its own, so the state on screen is never stale.
  useEffect(() => {
    if (breaker.state !== "open") return;
    const id = setTimeout(() => setBreaker((b) => tickBreaker(b, b.openedAt + COOLDOWN_MS)), COOLDOWN_MS);
    return () => clearTimeout(id);
  }, [breaker]);

  const send = () => {
    const now = Date.now();
    sends.current = [...sends.current.filter((t) => now - t < 3000), now];
    count.current++; setPicked(null);
    if (sends.current.length > 7) { setRun({ trace: { ...rateLimitedTrace(breaker), summary: rateLimited }, path: "/api/dishant", status: 429, label: names[429], id: count.current }); report(duckOnTrace.spam); return; }
    const trace = simulateRequest({ cacheHit, dbDown, breaker, now });
    const [path, code, label] = endpoints[(count.current - 1) % endpoints.length];
    const status = trace.status === 200 ? code ?? 200 : trace.status;
    setBreaker(trace.breaker);
    setRun({ trace, path, status, label: trace.status === 200 ? label ?? names[200] : names[503], id: count.current });
    report(trace.status !== 200 ? (trace.attempts ? duckOnTrace.down : duckOnTrace.breaker) : status !== 200 ? duckOnTrace.silly : trace.attempts ? duckOnTrace.fine : duckOnTrace.cached);
    window.dispatchEvent(new Event("mesh:burst"));
  };

  const { trace } = run, scale = PLAY_MS / trace.total;
  const tone = run.status < 400 ? "text-good" : "text-bad";
  return (
    <div>
      <div className="flex items-end justify-end gap-4 pr-2 sm:pr-5">
        <p className="bubble mb-10 max-w-[15rem] text-sm leading-5"><span className="block text-xs text-muted">Debug Singh, bug detective</span>{says.line}</p>
        <Duck pose={says.pose} size={150} priority className="relative z-10 -mb-1.5 w-[116px] shrink-0 sm:w-[150px]" />
      </div>
    <div className="panel overflow-hidden shadow-[0_24px_60px_-36px_rgb(0_0_0/.7)]" role="group" aria-label="Simulated request trace">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
        <button onClick={send} className="btn btn-p">Click me</button>
        <div className="flex gap-1" role="group" aria-label="Conditions">
          <Toggle on={cacheHit} set={setCache}>Cache hit</Toggle>
          <Toggle on={dbDown} set={setDown}>Break the database</Toggle>
        </div>
      </div>
      <p className="flex min-h-[3.25rem] flex-wrap items-center justify-between gap-x-3 px-4 py-2 font-mono text-[13px]">
        <span className="min-w-0 break-all">GET {run.path}</span>
        <span key={run.id} className={`${tone} ${run.id ? "span-label" : ""}`} style={{ "--w": `${PLAY_MS}ms` } as React.CSSProperties}>{run.status} {run.label}</span>
      </p>
      <div className="min-h-[16rem] px-2">
        {trace.spans.map((s) => {
          const on = picked === s.id;
          const css = { left: `${(s.start / trace.total) * 100}%`, width: `max(3px, ${(s.ms / trace.total) * 100}%)`, "--w": `${s.start * scale}ms`, "--d": `${Math.max(60, s.ms * scale)}ms` } as React.CSSProperties;
          return (
            <button key={`${run.id}-${s.id}`} onClick={() => setPicked(on ? null : s.id)} aria-pressed={on}
              className={`grid w-full grid-cols-[7.2rem_1fr_3.6rem] items-center gap-2 rounded px-2 py-[5px] text-left text-[13px] hover:bg-bg/70 ${on ? "bg-bg/70" : ""}`}>
              <span className="truncate text-muted" style={{ paddingLeft: `${s.depth * 0.6}rem` }}>{s.name}<span className="sr-only">: </span></span>
              <span className="relative h-2.5">{s.kind !== "skip" && <span className={`absolute inset-y-0 rounded-sm ${run.id ? "span-bar" : ""} ${s.kind === "fail" ? (s.id.startsWith("db") ? "span-fail" : "bg-bad/40") : s.depth === 2 ? "bg-signal" : s.id === "gateway" || s.id === "service" ? "bg-accent/50" : "bg-accent"}`} style={css} />}</span>
              <span className="text-right font-mono text-xs tabular-nums text-muted">{s.kind === "skip" ? "skipped" : `${s.ms} ms`}<span className="sr-only">{s.kind === "fail" && ", failed"}, explain</span></span>
            </button>
          );
        })}
      </div>
      <p role="status" className="min-h-[6.25rem] border-t border-line px-4 py-3 text-sm leading-6 sm:min-h-[4.75rem]">
        {picked ? explain[picked.startsWith("db") ? "db" : picked] : trace.summary}
      </p>
      <p className="flex flex-wrap justify-between gap-x-4 border-t border-line px-4 py-2.5 text-xs text-muted">
        <span>A simulation. The timings are illustrative.</span>
        <span>Circuit breaker: <span className={breaker.state === "closed" ? "text-good" : breaker.state === "open" ? "text-bad" : "text-signal"}>{breaker.state}</span></span>
      </p>
    </div>
    </div>
  );
}

function Toggle({ on, set, children }: { on: boolean; set: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <button role="switch" aria-checked={on} onClick={() => set(!on)} className="flex min-h-[44px] items-center gap-2 rounded-lg px-1.5 text-[13px] text-muted hover:text-ink">
      <span className={`flex h-[18px] w-8 items-center rounded-full border p-[2px] transition-colors ${on ? "border-accent bg-accent" : "border-muted"}`}><span className={`h-3 w-3 rounded-full transition-transform ${on ? "translate-x-[14px] bg-on-accent" : "bg-muted"}`} /></span>{children}
    </button>
  );
}
