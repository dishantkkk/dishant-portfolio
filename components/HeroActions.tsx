"use client";
import { useState } from "react";
import { heroHints as h } from "@/content/microcopy";
import { site } from "@/content/site";
import { Download } from "./Icons";
type K = keyof typeof h;
export default function HeroActions() {
  const [k, setK] = useState<K>("idle");
  const on = (key: K) => ({ onMouseEnter: () => setK(key), onFocus: () => setK(key), onMouseLeave: () => setK("idle"), onBlur: () => setK("idle") });
  return (
    <>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className="btn btn-p" {...on("work")}>Explore my work</a>
        <a href={site.resumePdf} download className="btn" {...on("resume")}><Download /> Download resume</a>
        <a href="#contact" className="btn" {...on("connect")}>Let’s connect</a>
      </div>
      <p className="mt-4 min-h-[1.5rem] text-sm text-muted">{h[k]}</p>
    </>
  );
}
