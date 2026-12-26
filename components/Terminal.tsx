"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site, social } from "@/content/site";
import { commands, runCommand } from "@/lib/terminal";
import { Close } from "./Icons";

type Line = { cmd?: string; lines: string[] };
const ctx = { ...social, resume: "/resume", since: site.inProductionSince };
const starters = ["help", "whoami", "projects", "status", "contact"];

export default function Terminal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const dlg = useRef<HTMLDialogElement>(null), input = useRef<HTMLInputElement>(null), out = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState(""), [log, setLog] = useState<Line[]>([]), [past, setPast] = useState<string[]>([]), [at, setAt] = useState(-1);

  useEffect(() => { const d = dlg.current; if (d && !d.open) d.showModal(); input.current?.focus(); }, []);
  useEffect(() => { out.current?.scrollTo({ top: out.current.scrollHeight }); }, [log]);

  const typed = q.trim().toLowerCase();
  const matches = typed ? commands.filter((c) => !c.hidden && c.name.startsWith(typed) && c.name !== typed) : [];
  const run = (text: string) => {
    if (!text.trim()) return;
    const r = runCommand(text, ctx);
    setQ(""); setAt(-1); setPast((p) => [text, ...p].slice(0, 30));
    if (r.action?.type === "clear") { setLog([]); return; }
    if (r.action?.type === "close") { dlg.current?.close(); return; }
    setLog((l) => [...l, { cmd: text, lines: r.lines }]);
    if (r.action?.type === "open") window.open(r.action.url, "_blank", "noopener");
    if (r.action?.type === "go") { const { href } = r.action; setTimeout(() => { dlg.current?.close(); router.push(href); }, 550); }
  };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "Tab" && !e.shiftKey && matches[0]) { e.preventDefault(); setQ(matches[0].name); }
    if (e.key === "ArrowUp" && past.length) { e.preventDefault(); const n = Math.min(at + 1, past.length - 1); setAt(n); setQ(past[n]); }
    if (e.key === "ArrowDown") { e.preventDefault(); const n = at - 1; setAt(Math.max(n, -1)); setQ(n >= 0 ? past[n] : ""); }
  };
  const chips = typed ? matches.slice(0, 5).map((c) => c.name) : starters;

  return (
    <dialog ref={dlg} onClose={onClose} onClick={(e) => e.target === dlg.current && dlg.current?.close()} aria-label="Portfolio terminal"
      className="m-0 mx-auto mt-[max(4.5rem,10svh)] w-[min(42rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-xl border border-line bg-surface p-0 text-ink shadow-2xl">
      <div className="flex max-h-[min(30rem,70svh)] flex-col">
        <div className="flex items-center justify-between border-b border-line pl-4">
          <p className="text-sm text-muted">A pretend terminal. Real answers.</p>
          <button onClick={() => dlg.current?.close()} aria-label="Close the terminal" className="grid h-11 w-11 place-items-center text-muted hover:text-ink"><Close /></button>
        </div>
        <div ref={out} role="log" tabIndex={0} aria-label="Terminal output" className="min-h-[9rem] flex-1 overflow-y-auto px-4 py-3 font-mono text-sm leading-6">
          {!log.length && <p className="text-muted">Type a command, or pick one below. Try help.</p>}
          {log.map((l, i) => <div key={i} className="mb-3"><p><span className="text-accent">› </span>{l.cmd}</p>{l.lines.map((t, n) => <p key={n} className="min-h-[1.5rem] whitespace-pre-wrap text-muted">{t}</p>)}</div>)}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); run(q); }} className="flex items-center gap-2 border-t border-line px-4">
          <span className="font-mono text-accent" aria-hidden="true">›</span>
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} aria-label="Command" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="go" maxLength={60} className="min-h-[48px] w-full bg-transparent font-mono text-base outline-none sm:text-sm" />
        </form>
        <div className="flex min-h-[52px] flex-wrap gap-x-1 border-t border-line px-2 py-1">
          {chips.map((c) => <button key={c} onClick={() => { run(c); input.current?.focus(); }} className="min-h-[40px] rounded px-2.5 font-mono text-sm text-muted hover:text-accent">{c}</button>)}
        </div>
      </div>
    </dialog>
  );
}
