// Two people, one seat. Each call to `step` runs one statement for one person,
// so the outcome depends on how the two transactions really interleave.
export type Mode = "none" | "pessimistic" | "optimistic";
export type Who = "asha" | "rahul";
export type Tx = { phase: "idle" | "begin" | "read" | "check" | "write" | "done"; free: boolean; version: number; waiting: boolean; retried: boolean; outcome: null | "booked" | "sold-out"; log: { text: string; tone: "sql" | "note" | "bad" | "good" }[] };
export type World = { mode: Mode; bookedBy: Who | null; version: number; lock: Who | null; asha: Tx; rahul: Tx };

const idle = (): Tx => ({ phase: "idle", free: false, version: 0, waiting: false, retried: false, outcome: null, log: [] });
export const newWorld = (mode: Mode): World => ({ mode, bookedBy: null, version: 1, lock: null, asha: idle(), rahul: idle() });
export const start = (w: World, who: Who): World => (w[who].phase === "idle" ? { ...w, [who]: { ...w[who], phase: "begin" } } : w);
export const running = (w: World) => [w.asha, w.rahul].some((t) => t.phase !== "idle" && t.phase !== "done");

export function step(w: World, who: Who): World {
  const tx: Tx = { ...w[who], log: [...w[who].log] };
  const n: World = { ...w, [who]: tx };
  const say = (text: string, tone: Tx["log"][number]["tone"] = "sql") => tx.log.push({ text, tone });

  switch (tx.phase) {
    case "begin": say("BEGIN"); tx.phase = "read"; break;
    case "read": {
      if (w.mode === "pessimistic") {
        if (w.lock && w.lock !== who) { if (!tx.waiting) { say("SELECT … FOR UPDATE"); say("Row is locked. Waiting.", "note"); tx.waiting = true; } break; }
        n.lock = who;
        if (tx.waiting) say("Got the lock.", "note"); else say("SELECT … FOR UPDATE");
        tx.waiting = false;
      } else say(w.mode === "optimistic" ? "SELECT status, version" : "SELECT status");
      tx.free = w.bookedBy === null; tx.version = w.version; tx.phase = "check"; break;
    }
    case "check":
      if (tx.free) { say(w.mode === "optimistic" ? `Seat is free, version ${tx.version}.` : "Seat is free.", "note"); tx.phase = "write"; }
      else { say("Seat is taken. ROLLBACK", "bad"); if (n.lock === who) n.lock = null; tx.phase = "done"; tx.outcome = "sold-out"; }
      break;
    case "write":
      if (w.mode === "optimistic") {
        say(`UPDATE … WHERE version = ${tx.version}`);
        if (w.version !== tx.version) { say("0 rows updated. Someone got there first.", "bad"); tx.retried = true; tx.phase = "read"; break; }
      } else say("UPDATE seat SET booked");
      n.bookedBy = who; n.version = w.version + 1; if (n.lock === who) n.lock = null;
      say("COMMIT. Ticket sent.", "good"); tx.phase = "done"; tx.outcome = "booked"; break;
  }
  return n;
}

export function verdict(w: World): { text: string; good: boolean } | null {
  const both = w.asha.phase === "done" && w.rahul.phase === "done";
  if (!both) return null;
  const tickets = [w.asha, w.rahul].filter((t) => t.outcome === "booked").length;
  if (tickets === 2) return { good: false, text: "Two tickets for one seat. Both people read “free” before either one wrote. Enjoy the interval drama." };
  if (w.mode === "none") return { good: true, text: "One ticket, but only because you clicked slowly. Try both at once." };
  if (w.mode === "pessimistic") return { good: true, text: "One ticket. The second person had to wait for the lock, then found the seat gone. Safe, but a queue forms behind every popular seat." };
  return { good: true, text: "One ticket. Nobody waited, and a late write is refused because the version has moved on. Great until everyone wants the same seat and keeps retrying." };
}
