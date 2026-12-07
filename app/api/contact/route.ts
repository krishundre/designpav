import { BUDGETS, isKnownService } from "@/lib/services";

/*
 * Contact form endpoint. Sends each enquiry by email through Resend
 * (https://resend.com) using its REST API, so no extra dependency is needed.
 *
 * Environment variables:
 *   RESEND_API_KEY      required in production
 *   CONTACT_TO_EMAIL    inbox that receives enquiries (default chef@designpav.in)
 *   CONTACT_FROM_EMAIL  verified sender (default Resend's test sender)
 *
 * Without RESEND_API_KEY the enquiry is logged to the server console in
 * development and rejected in production, so leads are never silently lost.
 */

const LIMITS = { name: 100, email: 254, message: 5000, services: 20 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Best-effort per-instance rate limit: 5 enquiries per IP per 10 minutes. */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_MAX;
}

type Enquiry = {
  name: string;
  email: string;
  budget: string;
  message: string;
  services: string[];
};

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

function validate(body: unknown): { data: Enquiry } | { error: string } {
  if (!body || typeof body !== "object") return { error: "Invalid request." };
  const b = body as Record<string, unknown>;

  const name = str(b.name);
  const email = str(b.email);
  const message = str(b.message);
  const budget = str(b.budget);
  const services = Array.isArray(b.services)
    ? [...new Set(b.services.filter((s): s is string => typeof s === "string" && isKnownService(s)))]
    : [];

  if (!name || !email || !message) return { error: "Please fill in all required fields." };
  if (name.length > LIMITS.name) return { error: "Name is too long." };
  if (email.length > LIMITS.email || !EMAIL_RE.test(email))
    return { error: "Please enter a valid email address." };
  if (message.length > LIMITS.message) return { error: "Project details are too long." };
  if (!(BUDGETS as readonly string[]).includes(budget)) return { error: "Please choose a budget." };
  if (services.length > LIMITS.services) return { error: "Too many services selected." };

  return { data: { name, email, budget, message, services } };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderEmail(e: Enquiry) {
  const services = e.services.length ? e.services.join(", ") : "None selected";
  const text = [
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `Budget: ${e.budget}`,
    `Services: ${services}`,
    "",
    e.message,
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#666">${label}</td><td style="padding:4px 0">${escapeHtml(value)}</td></tr>`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;color:#111">
<h2 style="margin:0 0 12px">New project enquiry</h2>
<table style="border-collapse:collapse">${row("Name", e.name)}${row("Email", e.email)}${row("Budget", e.budget)}${row("Services", services)}</table>
<p style="white-space:pre-wrap;margin-top:16px">${escapeHtml(e.message)}</p>
</div>`;

  return { text, html };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill the "website" field.
  if (body && typeof body === "object" && str((body as Record<string, unknown>).website)) {
    return Response.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { error: "Too many messages. Please try again later or email us directly." },
      { status: 429 }
    );
  }

  const result = validate(body);
  if ("error" in result) {
    return Response.json({ error: result.error }, { status: 400 });
  }
  const enquiry = result.data;
  const { text, html } = renderEmail(enquiry);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY not set; enquiry not emailed:\n" + text);
      return Response.json({ ok: true });
    }
    console.error("[contact] RESEND_API_KEY is not configured");
    return Response.json(
      { error: "Our form is temporarily unavailable. Please email us directly." },
      { status: 503 }
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "DesignPav <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || "chef@designpav.in"],
      reply_to: enquiry.email,
      subject: `New enquiry from ${enquiry.name} (${enquiry.budget})`,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return Response.json(
      { error: "We couldn't send your message. Please email us directly." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
