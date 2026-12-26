"use client";
import { useEffect, useState } from "react";
import { newWorld, running, start, step, verdict, type Mode, type Who, type World } from "@/lib/sim/seat";

const modes: { id: Mode; name: string; about: string }[] = [
  { id: "none", name: "No protection", about: "Read the seat, see that it’s free, book it. What could go wrong?" },
  { id: "pessimistic", name: "Pessimistic lock", about: "Lock the row while you look at it. Everyone else waits their turn." },
  { id: "optimistic", name: "Optimistic lock", about: "Don’t lock anything. Check a version number when you write." },
];
const people: { id: Who; name: string }[] = [{ id: "asha", name: "Asha" }, { id: "rahul", name: "Rahul" }];
const tones = { sql: "text-ink", note: "text-muted", bad: "text-bad", good: "text-good" };

export default function SeatRace() {
  const [w, setW] = useState<World>(() => newWorld("none"));
  const live = running(w), v = verdict(w);
  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setW((x) => step(step(x, "asha"), "rahul")), 750);
    return () => clearInterval(id);
  }, [live]);
  const both = () => setW((x) => start(start(x.asha.phase === "idle" && x.rahul.phase === "idle" ? x : newWorld(x.mode), "asha"), "rahul"));
  const used = w.asha.phase !== "idle" || w.rahul.phase !== "idle";
  const owners = people.filter((p) => w[p.id].outcome === "booked");

  return (
    <div className="panel mt-8 overflow-hidden">
      <div role="radiogroup" aria-label="Locking strategy" className="grid border-b border-line sm:grid-cols-3">
        {modes.map((m) => (
          <button key={m.id} role="radio" aria-checked={w.mode === m.id} onClick={() => setW(newWorld(m.id))}
            className={`border-line p-4 text-left transition-colors max-sm:border-b max-sm:last:border-b-0 sm:border-r sm:last:border-r-0 ${w.mode === m.id ? "bg-accent text-on-accent" : "hover:text-accent"}`}>
            <span className="block font-semibold">{m.name}</span>
            <span className={`mt-1 block text-sm ${w.mode === m.id ? "" : "text-muted"}`}>{m.about}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-8 p-4 sm:p-6 lg:grid-cols-[13rem_1fr]">
        <div>
          <div className="mx-auto w-44 lg:mx-0" aria-hidden="true">
            <div className="h-1.5 rounded-full bg-muted/50" /><p className="mb-3 mt-1 text-center text-xs text-muted">screen this way</p>
            <div className="grid grid-cols-6 gap-1.5">
              {Array.from({ length: 24 }, (_, i) => <span key={i} className={`h-5 rounded-t-md rounded-b-sm transition-colors ${i !== 15 ? "bg-muted/30" : owners.length > 1 ? "bg-bad" : owners.length ? "bg-good" : w.lock ? "bg-signal" : "bg-accent"}`} />)}
            </div>
          </div>
          <p className="mt-4 text-center text-sm lg:text-left"><span className="font-semibold">Seat C4:</span> {owners.length ? `sold to ${owners.map((o) => o.name).join(" and ")}` : w.lock ? `locked by ${w.lock === "asha" ? "Asha" : "Rahul"}` : "the last one free"}</p>
          <button onClick={both} disabled={live} className="btn btn-p mt-4 w-full disabled:opacity-50">Both click at once</button>
          <button onClick={() => setW(newWorld(w.mode))} disabled={!used} className="btn mt-2 w-full disabled:opacity-50">Reset</button>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-6">
          {people.map((p) => (
            <div key={p.id} className="min-w-0">
              <button onClick={() => setW((x) => start(x, p.id))} disabled={w[p.id].phase !== "idle"} className="btn w-full !px-2 disabled:opacity-50">Book as {p.name}</button>
              <ol className="mt-3 min-h-[12.5rem] space-y-1 border-l-2 border-line pl-2.5 font-mono text-xs leading-5 sm:pl-3 sm:text-[13px] sm:leading-6" aria-label={`${p.name}'s transaction`}>
                {w[p.id].log.map((l, i) => <li key={i} className={`break-words ${tones[l.tone]}`}>{l.text}</li>)}
                {!w[p.id].log.length && <li className="font-sans text-sm text-muted">{p.name} hasn’t clicked yet.</li>}
              </ol>
            </div>
          ))}
        </div>
      </div>
      <p role="status" className={`min-h-[5.5rem] border-t border-line px-4 py-4 sm:min-h-[4.5rem] sm:px-6 ${v ? (v.good ? "text-good" : "text-bad") : "text-muted"}`}>{v?.text ?? "Click fast or click slow. The order in which the two transactions interleave decides who gets the seat."}</p>
    </div>
  );
}
