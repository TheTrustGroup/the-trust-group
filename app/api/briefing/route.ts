import { NextResponse } from "next/server";
import { sendEmailJs, isEmailJsConfigured } from "@/lib/emailjs-server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit-ip";
import { isTurnstileRequired, verifyTurnstileToken } from "@/lib/turnstile-verify";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(s: unknown, max: number): string {
  if (typeof s !== "string") return "";
  return s.trim().slice(0, max);
}

const WINDOW_MS = Number(process.env.BRIEFING_RATE_LIMIT_WINDOW_MS ?? 15 * 60 * 1000);
const MAX_REQ = Number(process.env.BRIEFING_RATE_LIMIT_MAX ?? "5");

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limited = checkRateLimit(`briefing:${ip}`, MAX_REQ, WINDOW_MS);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const o = body as Record<string, unknown>;

  // Accept the short form (name) and the previous long form (firstName + lastName).
  const name =
    sanitize(o.name, 160) ||
    [sanitize(o.firstName, 80), sanitize(o.lastName, 80)].filter(Boolean).join(" ");
  const workEmail = sanitize(o.workEmail, 254).toLowerCase();
  const organization = sanitize(o.organization, 200);
  const projectOverview = sanitize(o.projectOverview, 12000);
  const requiresNda = Boolean(o.requiresNda);
  const turnstileToken =
    typeof o.turnstileToken === "string" ? o.turnstileToken.slice(0, 2048) : undefined;

  if (name.length < 1) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL_RE.test(workEmail)) return NextResponse.json({ error: "Please enter a valid work email." }, { status: 400 });
  if (organization.length < 1) return NextResponse.json({ error: "Please enter your organization." }, { status: 400 });
  if (projectOverview.length < 20) {
    return NextResponse.json({ error: "Please describe what you are building in at least 20 characters." }, { status: 400 });
  }

  if (isTurnstileRequired()) {
    const secret = process.env.TURNSTILE_SECRET_KEY!;
    const human = await verifyTurnstileToken(turnstileToken, secret, ip);
    if (!human) {
      return NextResponse.json({ error: "Human verification failed. Please try again." }, { status: 400 });
    }
  }

  if (!isEmailJsConfigured()) {
    return NextResponse.json(
      { error: "Form is temporarily unavailable. Please email us directly." },
      { status: 503 }
    );
  }

  const briefingTemplateId =
    process.env.EMAILJS_BRIEFING_TEMPLATE_ID?.trim() ||
    process.env.NEXT_PUBLIC_EMAILJS_BRIEFING_TEMPLATE_ID?.trim() ||
    process.env.EMAILJS_TEMPLATE_ID?.trim() ||
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();

  if (!briefingTemplateId) {
    return NextResponse.json({ error: "Server configuration error" }, { status: 503 });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "info@thetrustgroupsolutions.com";

  try {
    await sendEmailJs(
      {
        // Same variable names as the existing EmailJS template, so the template needs no change.
        first_name: name,
        last_name: "",
        from_email: workEmail,
        phone: "Not asked",
        organization,
        role: "Not asked",
        service_area: "Not asked",
        budget: "Not asked",
        project_overview: projectOverview,
        requires_nda: requiresNda ? "Yes" : "No",
        to_email: toEmail,
        reply_to: workEmail,
      },
      briefingTemplateId
    );
  } catch {
    return NextResponse.json({ error: "Could not deliver your request. Please try again later." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
