"use client";
import { useState, useSyncExternalStore } from "react";
import { bugLines } from "@/content/microcopy";
import { toast } from "./Toast";
import { Bug } from "./Icons";

const fmt = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
const every = (cb: () => void) => { const id = setInterval(cb, 15000); return () => clearInterval(id); };
export function LocalTime() {
  const t = useSyncExternalStore(every, () => fmt.format(new Date()), () => "");
  return <p>{t ? `${t} in Bengaluru` : "Bengaluru, India"}</p>;
}
export function FooterBug() {
  const [n, setN] = useState(0);
  const bugs = [1, 2, 4, 0][n];
  if (!bugs) return null;
  return (
    <span className="flex">
      {Array.from({ length: bugs }, (_, i) => (
        <button key={i} aria-label="Fix this bug" onClick={() => { toast(bugLines[n]); setN(n + 1); }} className="grid h-10 w-10 place-items-center text-muted/80 hover:text-signal"><Bug style={{ rotate: `${i * 47}deg` }} /></button>
      ))}
    </span>
  );
}
