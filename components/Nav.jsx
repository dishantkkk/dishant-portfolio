"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import CommandPalette from "./CommandPalette";
import { Menu, Close, Search } from "./Icons";

const links = ["about", "experience", "projects", "skills", "videos", "writing", "contact"];

export default function Nav() {
  const [open, setOpen] = useState(false), [pal, setPal] = useState(false), [active, setActive] = useState(""), [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(scrollY > 20); onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all ${solid ? "border-b border-line bg-bg/75 backdrop-blur-xl" : ""}`} style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        <div className="wrap flex h-16 items-center justify-between">
          <Link href="/" className="text-lg font-extrabold tracking-tight">dishant<span className="text-accent">.dev</span></Link>
          <nav className="hidden items-center gap-7 text-sm text-muted md:flex" aria-label="Main">
            {links.map((l) => (
              <Link key={l} href={`/#${l}`} className={`relative capitalize transition-colors hover:text-ink ${active === l ? "text-ink" : ""}`}>
                {l}{active === l && <motion.i layoutId="dot" className="absolute -bottom-2 left-0 right-0 mx-auto h-[3px] w-5 rounded-full bg-accent" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setPal(true)} className="hidden items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-2 text-xs text-muted transition hover:border-accent sm:flex" aria-label="Open command palette"><Search /> Search <kbd className="rounded border border-line px-1.5">Ctrl K</kbd></button>
            <ThemeToggle />
            <button onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/70 md:hidden">{open ? <Close /> : <Menu />}</button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-b border-line bg-bg/95 backdrop-blur-xl md:hidden" aria-label="Mobile">
              <div className="wrap flex flex-col gap-1 py-4">
                {links.map((l) => <Link key={l} href={`/#${l}`} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-lg capitalize text-muted hover:bg-surface hover:text-ink">{l}</Link>)}
                <button onClick={() => { setOpen(false); setPal(true); }} className="rounded-xl px-3 py-3 text-left text-lg text-muted hover:bg-surface">Search…</button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <CommandPalette open={pal} setOpen={setPal} />
    </>
  );
}
