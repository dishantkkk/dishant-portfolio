"use client";
import { useState } from "react";
import { site } from "@/lib/data";

export default function ContactForm() {
  const [s, setS] = useState("idle"), [msg, setMsg] = useState("");
  async function submit(e) {
    e.preventDefault(); setS("sending"); setMsg("");
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fd) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { setS("done"); e.target.reset(); } else { setS("error"); setMsg(j.error || "Something went wrong."); }
    } catch { setS("error"); setMsg("Network error."); }
  }
  const f = "w-full rounded-2xl border border-line bg-bg/60 px-4 py-3 text-sm outline-none transition focus:border-accent placeholder:text-muted";
  return (
    <form onSubmit={submit} className="card mx-auto max-w-2xl space-y-4 p-6 text-left sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm"><span className="mb-1.5 block text-muted">Your name</span><input name="name" required maxLength={80} className={f} placeholder="Ada Lovelace" /></label>
        <label className="text-sm"><span className="mb-1.5 block text-muted">Your email</span><input name="email" type="email" required maxLength={120} className={f} placeholder="ada@example.com" /></label>
      </div>
      <label className="block text-sm"><span className="mb-1.5 block text-muted">Message</span><textarea name="message" required rows={5} maxLength={2000} className={f} placeholder="Tell me about the role or project" /></label>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-4">
        <button disabled={s === "sending"} className="btn btn-p disabled:opacity-60">{s === "sending" ? "Sending…" : "Send message"}</button>
        <p role="status" aria-live="polite" className="text-sm">
          {s === "done" && <span className="text-green-400">Message sent. I’ll reply soon.</span>}
          {s === "error" && <span className="text-red-400">{msg} You can also email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</span>}
        </p>
      </div>
    </form>
  );
}
