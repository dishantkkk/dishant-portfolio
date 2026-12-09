"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/lib/data";
import TiltCard from "./TiltCard";
import { Arrow } from "./Icons";

const cats = ["All", "Backend", "Full-stack", "Cloud", "College"];

export default function ProjectsGrid() {
  const [f, setF] = useState("All");
  const list = projects.filter((p) => f === "All" || p.cat.includes(f));
  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={f === c} onClick={() => setF(c)} className={`relative rounded-full border px-4 py-2 text-sm transition ${f === c ? "border-accent text-white" : "border-line text-muted hover:text-ink"}`}>
            {f === c && <motion.span layoutId="pill" className="absolute inset-0 -z-0 rounded-full bg-accent" />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.35 }}>
              <TiltCard className="card h-full">
                <Link href={`/projects/${p.slug}`} className="flex h-full flex-col gap-4 p-6">
                  <div className="flex items-center justify-between text-xs text-muted"><span className="font-mono text-signal">{p.year}</span><span>{p.cat[0]}</span></div>
                  <h3 className="text-xl font-bold leading-snug tracking-tight">{p.title}</h3>
                  <p className="text-sm leading-6 text-muted">{p.summary}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">{p.stack.slice(0, 4).map((s) => <span key={s} className="chip">{s}</span>)}</div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">View project <Arrow /></span>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
