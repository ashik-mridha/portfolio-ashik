import { site } from "@/lib/site";
import { validateContact } from "@/lib/validation";

// In-memory, per-instance rate limit: 5 messages / 10 minutes / IP.
// On serverless this resets per cold start; it is a basic abuse guard, not a hard limit.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map();

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [key, times] of hits) if (!times.some((t) => now - t < WINDOW_MS)) hits.delete(key);
  }
  return recent.length > MAX_HITS;
}

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

async function sendWithResend({ name, email, subject, message }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || site.email],
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
  });
  return res.ok;
}

async function sendWithFormspree({ name, email, subject, message }) {
  const res = await fetch(process.env.FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ name, email, subject, message }),
  });
  return res.ok;
}

export async function POST(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ message: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry.
  if (body?.website) return Response.json({ ok: true });

  const { values, errors, ok } = validateContact(body);
  if (!ok) return Response.json({ message: "Please fix the highlighted fields.", errors }, { status: 400 });

  const provider = process.env.RESEND_API_KEY ? "resend" : process.env.FORMSPREE_ENDPOINT ? "formspree" : null;
  if (!provider) {
    return Response.json({ code: "not_configured", message: "Email sending is not configured." }, { status: 503 });
  }

  try {
    const sent = provider === "resend" ? await sendWithResend(values) : await sendWithFormspree(values);
    if (!sent) return Response.json({ message: "Couldn't send your message. Please try again or email me directly." }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ message: "Couldn't send your message. Please try again or email me directly." }, { status: 502 });
  }
}
