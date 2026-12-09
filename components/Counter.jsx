"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
export default function Counter({ to, suffix = "" }) {
  const ref = useRef(null), inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => { if (inView) { const a = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) }); return () => a.stop(); } }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}
