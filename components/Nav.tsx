"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { devMode, consoleNote } from "@/content/microcopy";
import ThemeToggle from "./ThemeToggle";
import { toast } from "./Toast";
import { Menu, Close, Prompt } from "./Icons";

// The terminal's code is only downloaded when somebody opens it.
const Terminal = dynamic(() => import("./Terminal"), { ssr: false });

export default function Nav() {
  const [menu, setMenu] = useState(false), [term, setTerm] = useState(false), [active, setActive] = useState("");
  const clicks = useRef<number[]>([]);

  useEffect(() => {
    console.log(`%c${consoleNote}`, "font-family:monospace;line-height:1.6");
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setMenu(false); setTerm((o) => !o); } if (e.key === "Escape") setMenu(false); };
    window.addEventListener("keydown", key);
    // A link to a collapsed section should open it.
    const reveal = () => { const el = location.hash && document.getElementById(location.hash.slice(1)); if (el instanceof HTMLDetailsElement) el.open = true; };
    reveal(); window.addEventListener("hashchange", reveal);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("hashchange", reveal); };
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(`/#${e.target.id}`)), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("section[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const logo = () => {
    const now = Date.now();
    clicks.current = [...clicks.current.filter((t) => now - t < 2500), now];
    if (clicks.current.length < 5) return;
    clicks.current = [];
    const on = document.documentElement.toggleAttribute("data-dev");
    toast(on ? devMode.on : devMode.off);
  };

  return (
    <>
      <a href="#main" className="sr-only z-[70] rounded-lg bg-accent px-4 py-3 text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-3">Skip to content</a>
      <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/95" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link href="/" onClick={logo} className="flex min-h-[44px] select-none items-center gap-1.5 whitespace-nowrap text-lg font-bold tracking-tight">Dishant <span className="font-normal text-muted">in beta</span></Link>
          <nav className="hidden items-center gap-6 text-sm lg:flex" aria-label="Main">
            {nav.map((l) => <Link key={l.href} href={l.href} aria-current={active === l.href ? "location" : undefined} className={`py-2 transition-colors hover:text-ink ${active === l.href ? "text-ink underline decoration-accent decoration-2 underline-offset-8" : "text-muted"}`}>{l.label}</Link>)}
          </nav>
          <div className="flex items-center">
            <button onClick={() => setTerm(true)} aria-label="Open the terminal" aria-keyshortcuts="Meta+K Control+K" title="Terminal (Ctrl or ⌘ + K)" className="grid h-11 w-11 place-items-center rounded-lg text-muted transition-colors hover:text-accent"><Prompt /></button>
            <ThemeToggle />
            <Link href="/resume" className="btn ml-2 hidden sm:inline-flex">Resume</Link>
            <button onClick={() => setMenu((o) => !o)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="mobile-nav" className="grid h-11 w-11 place-items-center rounded-lg lg:hidden">{menu ? <Close /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-nav" className="wrap max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line/70 py-3 lg:hidden" aria-label="Mobile">
            {[...nav, { label: "Writing", href: "/blog" }, { label: "Resume", href: "/resume" }].map((l) => <Link key={l.href} href={l.href} onClick={() => setMenu(false)} className="block py-3 text-lg font-medium text-muted hover:text-ink">{l.label}</Link>)}
          </nav>
        )}
      </header>
      {term && <Terminal onClose={() => setTerm(false)} />}
    </>
  );
}
