"use client";
import { useEffect, useRef } from "react";
export default function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia("(hover:hover)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current; let x = 0, y = 0, tx = 0, ty = 0, raf;
    const mv = (e) => { tx = e.clientX; ty = e.clientY; el.style.opacity = 1; };
    const loop = () => { x += (tx - x) * 0.12; y += (ty - y) * 0.12; el.style.transform = `translate(${x - 260}px,${y - 260}px)`; raf = requestAnimationFrame(loop); };
    window.addEventListener("mousemove", mv); raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", mv); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-0 h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-500" style={{ background: "radial-gradient(circle, rgb(var(--accent) / .13), transparent 65%)" }} />;
}
