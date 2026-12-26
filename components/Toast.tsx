"use client";
import { useEffect, useState } from "react";
export const toast = (text: string) => window.dispatchEvent(new CustomEvent("toast", { detail: text }));
export default function Toast() {
  const [t, setT] = useState<{ text: string; id: number } | null>(null);
  useEffect(() => {
    const on = (e: Event) => setT({ text: (e as CustomEvent<string>).detail, id: Date.now() });
    window.addEventListener("toast", on);
    return () => window.removeEventListener("toast", on);
  }, []);
  useEffect(() => { if (!t) return; const id = setTimeout(() => setT(null), 5000); return () => clearTimeout(id); }, [t]);
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-[90] flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      {t && <p key={t.id} className="max-w-md rounded-lg bg-ink px-4 py-3 text-sm font-medium text-bg shadow-lg">{t.text}</p>}
    </div>
  );
}
