"use client";
import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number };
type Packet = { a: Node; b: Node; k: number; s: number };

// A tiny service mesh: nodes drift, edges form between neighbours, packets travel along them,
// and nodes shy away from the cursor. Sending a request in the hero ("mesh:burst") sends real packets here too.
export default function NetworkCanvas({ className = "" }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, nodes: Node[] = [], packets: Packet[] = [], raf = 0, t = 0, visible = true, burst = 0;
    const mouse = { x: -999, y: -999 };
    const col = { a: "110,141,255", s: "255,180,84" };
    const read = () => {
      const s = getComputedStyle(document.documentElement);
      col.a = s.getPropertyValue("--accent").trim().split(/\s+/).join(",");
      col.s = s.getPropertyValue("--signal").trim().split(/\s+/).join(",");
    };
    const build = () => {
      const r = c.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(38, Math.max(10, (w * h) / 28000)));
      nodes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, r: 1.4 + Math.random() * 2.2 }));
      packets = [];
    };
    const draw = () => {
      t++; ctx.clearRect(0, 0, w, h);
      const maxD = Math.min(200, w / 3.5), edges: [Node, Node][] = [];
      for (const p of nodes) {
        if (!reduce) {
          p.x += p.vx; p.y += p.vy;
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 150 && d > 0) { p.x += (dx / d) * 0.9; p.y += (dy / d) * 0.9; }
        }
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < maxD) {
          edges.push([a, b]);
          ctx.strokeStyle = `rgba(${col.a},${(1 - d / maxD) * 0.3})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      if (!reduce && edges.length && (burst > 0 || (t % 90 === 0 && packets.length < 5))) {
        burst = Math.max(0, burst - 1);
        const e = edges[(Math.random() * edges.length) | 0];
        packets.push({ a: e[0], b: e[1], k: 0, s: 0.011 + Math.random() * 0.012 });
      }
      packets = packets.filter((p) => p.k < 1);
      for (const p of packets) {
        p.k += p.s;
        const x = p.a.x + (p.b.x - p.a.x) * p.k, y = p.a.y + (p.b.y - p.a.y) * p.k;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 11);
        g.addColorStop(0, `rgba(${col.s},.95)`); g.addColorStop(1, `rgba(${col.s},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill();
      }
      for (const p of nodes) { ctx.fillStyle = `rgba(${col.a},.9)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
    };
    const loop = () => { if (visible) draw(); raf = requestAnimationFrame(loop); };
    const move = (e: MouseEvent) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    read(); build();
    if (reduce) draw(); else raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);
    const ro = new ResizeObserver(() => { build(); if (reduce) draw(); });
    ro.observe(c);
    const mo = new MutationObserver(() => { read(); if (reduce) draw(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const fire = () => { burst = 14; };
    window.addEventListener("mousemove", move); window.addEventListener("mesh:burst", fire);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); mo.disconnect(); window.removeEventListener("mousemove", move); window.removeEventListener("mesh:burst", fire); };
  }, []);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
