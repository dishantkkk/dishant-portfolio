import { NextResponse } from "next/server";
import { site } from "@/content/site";

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Best effort: each server instance keeps its own count. Enough to stop a bored script.
const WINDOW = 10 * 60_000, LIMIT = 4;
const seen = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), hits = (seen.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (seen.size > 1000) seen.clear();
  seen.set(ip, [...hits, now]);
  return hits.length >= LIMIT;
}

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return bad("The request wasn’t valid JSON."); }
  if (!b || typeof b !== "object") return bad("The request wasn’t valid JSON.");
  // Hidden field filled in, or sent faster than anyone can type: pretend it worked.
  if (b.company || (typeof b.elapsed === "number" && b.elapsed < 1500)) return NextResponse.json({ ok: true });
  const name = text(b.name, 80).replace(/[\r\n]+/g, " "), email = text(b.email, 120), message = text(b.message, 2000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad("Please fill in your name, a valid email and a message.");
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown")) return bad("That’s a few messages in a short time. Please try again in ten minutes.", 429);

  const to = process.env.CONTACT_TO_EMAIL || site.email, key = process.env.RESEND_API_KEY, subject = `Portfolio message from ${name}`;
  let ok = false;
  try {
    if (key) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({ from: "Portfolio <onboarding@resend.dev>", to: [to], reply_to: email, subject, html: `<p><b>${esc(name)}</b> (${esc(email)})</p><p>${esc(message).replace(/\n/g, "<br>")}</p>` }),
      });
      ok = r.ok;
    } else {
      // No key needed: FormSubmit forwards to the inbox (it asks for a one-time email confirmation on first use).
      const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({ name, email, message, _replyto: email, _subject: subject, _template: "table", _captcha: "false" }),
      });
      const j = await r.json().catch(() => ({}));
      ok = r.ok && String(j.success) === "true";
    }
  } catch (e) { console.error("contact: delivery failed", e instanceof Error ? e.name : "unknown"); }
  return ok ? NextResponse.json({ ok: true }) : bad("The message couldn’t be delivered right now.", 502);
}
