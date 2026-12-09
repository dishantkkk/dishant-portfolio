"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/lib/data";
import Reveal from "./Reveal";

export default function Timeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <div ref={ref} className="relative pl-8 sm:pl-12">
      <div className="absolute bottom-0 left-[7px] top-2 w-[2px] bg-line sm:left-[15px]" />
      <motion.div style={{ scaleY: h }} className="absolute bottom-0 left-[7px] top-2 w-[2px] origin-top bg-gradient-to-b from-accent to-signal sm:left-[15px]" />
      {experience.map((e, i) => (
        <Reveal key={e.company} delay={0.05} className="relative pb-10 last:pb-0">
          <span className="absolute -left-8 top-2 h-4 w-4 rounded-full border-[3px] border-accent bg-bg shadow-[0_0_0_6px_rgb(var(--accent)/.15)] sm:-left-12 sm:h-[18px] sm:w-[18px]" />
          <div className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{e.company}</h3>
              <span className="chip">{e.type}{e.place ? ` · ${e.place}` : ""}</span>
            </div>
            <ul className="mt-3 space-y-1">
              {e.roles.map((r) => <li key={r.title} className="flex flex-wrap justify-between gap-x-4 text-sm"><span className="font-semibold text-accent">{r.title}</span><span className="font-mono text-xs text-signal">{r.period}</span></li>)}
            </ul>
            <ul className="mt-5 space-y-2.5 text-sm leading-6 text-muted">
              {e.points.map((p) => <li key={p} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{p}</li>)}
            </ul>
            <div className="mt-5 flex flex-wrap gap-1.5">{e.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
