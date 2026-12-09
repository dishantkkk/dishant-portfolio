import { NextResponse } from "next/server";

const bad = (error, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return bad("Invalid request."); }
  if (b.company) return NextResponse.json({ ok: true }); // honeypot
  const name = String(b.name || "").trim().slice(0, 80), email = String(b.email || "").trim().slice(0, 120), message = String(b.message || "").trim().slice(0, 2000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad("Please fill in your name, a valid email and a message.");
  const key = process.env.RESEND_API_KEY;
  if (!key) return bad("The contact form isn’t set up yet.", 503);
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>", to: [process.env.CONTACT_TO_EMAIL || "dishantkushwaha71@gmail.com"], reply_to: email,
      subject: `Portfolio message from ${name}`, html: `<p><b>${esc(name)}</b> (${esc(email)})</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });
  if (!r.ok) return bad("Couldn’t send the message right now.", 502);
  return NextResponse.json({ ok: true });
}
