"use client";
import { useState } from "react";
import { toast } from "./Toast";
export default function CopyButton({ text, label, done, className = "" }: { text?: string; label: string; done: string; className?: string }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text ?? window.location.href); setOk(true); toast(done); setTimeout(() => setOk(false), 2000); }
    catch { toast("Your browser blocked copying. Select the text and copy it instead."); }
  };
  return <button onClick={copy} className={`min-h-[44px] px-4 text-sm font-semibold hover:text-accent ${className}`}>{ok ? "Copied" : label}</button>;
}
