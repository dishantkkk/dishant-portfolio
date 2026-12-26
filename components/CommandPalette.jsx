"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { projects, posts, site } from "@/lib/data";
import { Search } from "./Icons";

export default function CommandPalette({ open, setOpen }) {
  const router = useRouter();
  const [q, setQ] = useState(""), [i, setI] = useState(0);
  const input = useRef(null);
  const items = useMemo(() => [
    ...["about", "experience", "projects", "skills", "videos", "writing", "contact"].map((s) => ({ g: "Go to", l: s[0].toUpperCase() + s.slice(1), run: () => router.push(`/#${s}`) })),
    ...projects.map((p) => ({ g: "Project", l: p.title, run: () => router.push(`/projects/${p.slug}`) })),
    ...posts.map((p) => ({ g: "Writing", l: p.title, run: () => router.push(`/blog/${p.slug}`) })),
    { g: "Links", l: "Resume", run: () => router.push("/resume") },
  { g: "Links", l: "GitHub", run: () => window.open(site.github, "_blank") },
    { g: "Links", l: "LinkedIn", run: () => window.open(site.linkedin, "_blank") },
    { g: "Links", l: `YouTube: ${site.channel}`, run: () => window.open(site.youtube, "_blank") },
    { g: "Links", l: "Instagram", run: () => window.open(site.instagram, "_blank") },
    { g: "Links", l: "Send an email", run: () => (window.location.href = `mailto:${site.email}`) },
  ], [router]);
  const list = items.filter((x) => x.l.toLowerCase().includes(q.toLowerCase()) || x.g.toLowerCase().includes(q.toLowerCase())).slice(0, 9);
  useEffect(() => {
    const k = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); } if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [setOpen]);
  useEffect(() => { if (open) { setQ(""); setI(0); setTimeout(() => input.current?.focus(), 30); } }, [open]);
  const go = (x) => { setOpen(false); x?.run(); };
  const key = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(n + 1, list.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(n - 1, 0)); }
    if (e.key === "Enter") go(list[i]);
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex items-start justify-center bg-bg/70 px-4 pt-[14vh] backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div role="dialog" aria-label="Command palette" className="card w-full max-w-xl bg-surface shadow-2xl" initial={{ y: -16, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: -10, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 border-b border-line px-4 py-3"><Search className="text-muted" />
              <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={key} placeholder="Jump to a section, project or post" className="w-full bg-transparent text-sm outline-none placeholder:text-muted" />
              <kbd className="rounded border border-line px-1.5 text-[10px] text-muted">esc</kbd></div>
            <ul className="max-h-80 overflow-auto p-2">
              {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nothing matches “{q}”.</li>}
              {list.map((x, n) => (
                <li key={x.g + x.l}><button onMouseEnter={() => setI(n)} onClick={() => go(x)} className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm ${n === i ? "bg-accent/15 text-ink" : "text-muted"}`}>
                  <span>{x.l}</span><span className="text-xs text-muted">{x.g}</span></button></li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
