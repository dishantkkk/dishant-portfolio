"use client";
import { useEffect, useState } from "react";
import { Sun, Moon } from "./Icons";
export default function ThemeToggle() {
  const [t, setT] = useState("dark");
  useEffect(() => setT(document.documentElement.dataset.theme || "dark"), []);
  const flip = () => { const n = t === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = n; try { localStorage.setItem("theme", n); } catch (e) {} setT(n); };
  return <button onClick={flip} aria-label={`Switch to ${t === "dark" ? "light" : "dark"} theme`} className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/70 transition hover:border-accent">{t === "dark" ? <Sun /> : <Moon />}</button>;
}
