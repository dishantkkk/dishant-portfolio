import { NextResponse } from "next/server";

const bad = (error, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return bad("Invalid request."); }
  if (b.company) return NextResponse.json({ ok: true }); // honeypot
  const name = String(b.name || "").trim().slice(0, 80), email = String(b.email || "").trim().slice(0, 120), message = String(b.message || "").trim().slice(0, 2000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad("Please fill in your name, a valid email and a message.");
  const to = process.env.CONTACT_TO_EMAIL || "dishantkushwaha71@gmail.com";
  const key = process.env.RESEND_API_KEY;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let ok = false;
  try {
    if (key) {
      // Preferred: Resend (set RESEND_API_KEY in Vercel).
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>", to: [to], reply_to: email,
          subject: `Portfolio message from ${name}`, html: `<p><b>${esc(name)}</b> (${esc(email)})</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
        }),
      });
      ok = r.ok;
    } else {
      // No key needed: FormSubmit forwards the message to your inbox (one-time email confirmation on first use).
      const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message, _replyto: email, _subject: `Portfolio message from ${name}`, _template: "table", _captcha: "false" }),
      });
      const j = await r.json().catch(() => ({}));
      ok = r.ok && String(j.success) !== "false";
    }
  } catch { ok = false; }
  if (!ok) return bad("Couldn’t send the message right now.", 502);
  return NextResponse.json({ ok: true });
}
