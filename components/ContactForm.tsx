"use client";
import { useRef, useState } from "react";
import { site } from "@/content/site";
import Duck from "./Duck";

type State = { s: "idle" | "sending" | "done" } | { s: "error"; msg: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactForm() {
  const [st, setSt] = useState<State>({ s: "idle" }), [err, setErr] = useState<Errors>({});
  const openedAt = useRef(0);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const bad: Errors = {};
    if (!d.name.trim()) bad.name = "Please add your name, so I know who to thank.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) bad.email = "Even distributed systems need an address. Please enter a valid email.";
    if (!d.message.trim()) bad.message = "The message is empty. Please add a line or two.";
    setErr(bad);
    const firstBad = Object.keys(bad)[0];
    if (firstBad) { form.querySelector<HTMLElement>(`[name=${firstBad}]`)?.focus(); return; }
    setSt({ s: "sending" });
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, elapsed: Date.now() - openedAt.current }) });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      if (r.ok) { setSt({ s: "done" }); form.reset(); } else setSt({ s: "error", msg: j.error || "The message couldn’t be sent." });
    } catch { setSt({ s: "error", msg: "The network didn’t respond, so the message wasn’t sent." }); }
  }
  const field = (name: keyof Errors) => ({ name, id: `c-${name}`, "aria-invalid": !!err[name], "aria-describedby": err[name] ? `e-${name}` : undefined, className: "field" });
  const note = (name: keyof Errors) => err[name] && <p id={`e-${name}`} className="mt-1.5 text-sm text-bad">{err[name]}</p>;
  return (
    <form onSubmit={submit} onFocus={() => { openedAt.current ||= Date.now(); }} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold">Your name</label><input {...field("name")} autoComplete="name" maxLength={80} required />{note("name")}</div>
        <div><label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold">Your email</label><input {...field("email")} type="email" autoComplete="email" maxLength={120} required />{note("email")}</div>
      </div>
      <div><label htmlFor="c-message" className="mb-1.5 block text-sm font-semibold">Message</label><textarea {...field("message")} rows={5} maxLength={2000} required />{note("message")}</div>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button disabled={st.s === "sending"} title="POST /api/contact" className="btn btn-p disabled:opacity-60">{st.s === "sending" ? "Sending…" : "Send message"}</button>
      <div role="status" className="min-h-[3rem] text-sm">
        {st.s === "done" && <div className="flex items-center gap-4"><Duck pose="laughing" size={88} className="w-[88px] shrink-0" /><p className="text-good">200 OK. Your message is on its way to my inbox, queued for a human response. The duck has been informed.</p></div>}
        {st.s === "error" && <p className="text-bad">{st.msg} You can also write to <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>}
      </div>
    </form>
  );
}
