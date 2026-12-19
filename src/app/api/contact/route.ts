import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { profile } from "@/data/profile";

// Best-effort in-memory rate limit per IP (resets across serverless cold starts)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages sent recently. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Please check your input fields.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message, website, formStartedAt } = parsed.data;

    // Honeypot check
    if (website && website.length > 0) {
      return NextResponse.json({ error: "Spam detected." }, { status: 400 });
    }

    // Timing heuristic (reject instant automated submissions < 1.5s)
    if (typeof formStartedAt === "number" && formStartedAt > 0) {
      const elapsed = Date.now() - formStartedAt;
      if (elapsed < 1500) {
        return NextResponse.json(
          { error: "Submission was too fast. Please try again." },
          { status: 400 }
        );
      }
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";

    // Option 1: Deliver securely via Resend API
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Portfolio Contact <${fromEmail}>`,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          html: `
            <div style="font-family:Inter,Arial,sans-serif;line-height:1.6;color:#111;">
              <h2 style="margin-bottom:8px;">New message from your portfolio</h2>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
              <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0;" />
              <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            error: "The email provider rejected the delivery request. Please try emailing directly.",
            notConfigured: true,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Message sent successfully! I'll get back to you soon.",
      });
    }

    // Option 2: Deliver via configured HTTPS webhook (e.g., Formspree)
    if (webhookUrl && /^https:\/\//.test(webhookUrl)) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!hookRes.ok) {
        return NextResponse.json(
          {
            error: "The configured contact webhook failed. Please reach out directly by email.",
            notConfigured: true,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Message sent successfully! Thank you for reaching out.",
      });
    }

    // Honest response when no email transport is configured — NEVER fake success!
    return NextResponse.json(
      {
        error:
          "Email delivery isn't configured on this server yet (set RESEND_API_KEY or CONTACT_WEBHOOK_URL). Please use the direct email link below.",
        notConfigured: true,
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your message." },
      { status: 500 }
    );
  }
}
