import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { profile } from "@/data/profile";

// Best-effort in-memory rate limit per IP (resets across serverless cold starts)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_REQUEST_BYTES = 10_000;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  // Prune expired entries occasionally so the map stays bounded on long-lived servers
  if (requestLog.size > 500) {
    for (const [key, list] of requestLog.entries()) {
      const fresh = list.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) requestLog.delete(key);
      else requestLog.set(key, fresh);
    }
  }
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
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_REQUEST_BYTES) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_REQUEST_BYTES) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    }
    const body = await Promise.resolve().then(() => JSON.parse(rawBody)).catch(() => null);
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
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

    // Option 1: Deliver securely via Resend API
    if (resendApiKey) {
      if (!fromEmail) {
        return NextResponse.json(
          { error: "Email service is temporarily unavailable.", notConfigured: true },
          { status: 503 }
        );
      }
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
          text: `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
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
        const errBody = await resendRes.json().catch(() => null);
        console.error(
          "[contact] Resend API error:",
          resendRes.status,
          errBody?.name || "",
          errBody?.message || ""
        );
        return NextResponse.json(
          {
            error: "Message could not be delivered. Please try again.",
          },
          { status: 502 }
        );
      }

      const sendData = await resendRes.json().catch(() => null);
      if (!sendData?.id) {
        return NextResponse.json(
          { error: "Message could not be delivered. Please try again." },
          { status: 502 }
        );
      }
      console.info("[contact] Resend email accepted:", sendData.id);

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
      { error: "Email service is temporarily unavailable.", notConfigured: true },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your message." },
      { status: 500 }
    );
  }
}
