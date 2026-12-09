"use client";
import { useEffect, useRef, useState } from "react";

const EP = [["POST", "/api/documents", 201], ["GET", "/api/documents/42", 200], ["PUT", "/api/tasks/8/status", 200], ["GET", "/api/tasks?owner=me", 200], ["POST", "/api/workflows/start", 202], ["DELETE", "/api/documents/17", 204], ["GET", "/actuator/health", 200]];
const stamp = () => new Date().toISOString().slice(11, 19);

function make(n) {
  if (Math.random() < 0.3) return { k: n, t: stamp(), kafka: true, off: 1000 + n * 3 };
  const e = EP[(Math.random() * EP.length) | 0];
  return { k: n, t: stamp(), m: e[0], p: e[1], s: e[2], ms: 8 + ((Math.random() * 70) | 0) };
}

export default function Terminal() {
  const [rows, setRows] = useState([]);
  const n = useRef(0);
  useEffect(() => {
    setRows(Array.from({ length: 8 }, () => make(n.current++)));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setRows((r) => [...r.slice(-11), make(n.current++)]), 950);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="card font-mono text-[11px] sm:text-xs shadow-[0_30px_80px_-40px_rgb(var(--accent)/.6)]" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="ml-auto text-muted">live request stream</span>
      </div>
      <div className="flex h-[280px] flex-col justify-end gap-1.5 overflow-hidden p-4">
        {rows.map((r) => (
          <div key={r.k} className="truncate text-ink/90 animate-[in_.4s_ease]">
            <span className="text-muted">{r.t}</span>{" "}
            {r.kafka ? <><span className="text-signal">kafka</span> topic=workflow.events offset={r.off} <span className="text-green-400">ack</span></>
              : <>{r.m} {r.p} <span className="text-green-400">{r.s}</span> <span className="text-muted">{r.ms}ms</span></>}
          </div>
        ))}
      </div>
      <style>{`@keyframes in{from{opacity:0;transform:translateX(-12px)}}`}</style>
    </div>
  );
}
