"use client";
import { Sun, Moon } from "./Icons";
export default function ThemeToggle() {
  const flip = () => {
    const root = document.documentElement, next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* private mode: the choice lasts until reload */ }
  };
  // Both icons are rendered and CSS picks one, so there is no flash or hydration mismatch.
  return (
    <button onClick={flip} aria-label="Switch between light and dark theme" className="grid h-11 w-11 place-items-center rounded-lg text-muted transition-colors hover:text-accent">
      <Sun className="[html[data-theme=light]_&]:hidden" /><Moon className="hidden [html[data-theme=light]_&]:block" />
    </button>
  );
}
