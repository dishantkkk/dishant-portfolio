"use client";
import { useEffect, useState } from "react";
export default function Typed({ words }) {
  const [txt, setTxt] = useState(words[0]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, c = 0, del = false, id;
    const tick = () => {
      const w = words[i]; c += del ? -1 : 1; setTxt(w.slice(0, c));
      let d = del ? 32 : 70;
      if (!del && c === w.length) { del = true; d = 1600; } else if (del && c === 0) { del = false; i = (i + 1) % words.length; d = 350; }
      id = setTimeout(tick, d);
    };
    c = words[0].length; del = true; id = setTimeout(tick, 1400);
    return () => clearTimeout(id);
  }, [words]);
  return <span className="text-accent font-semibold">{txt}<span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-signal animate-blink" /></span>;
}
