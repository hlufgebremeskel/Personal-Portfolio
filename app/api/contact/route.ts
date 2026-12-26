import { NextResponse } from "next/server";
import {
  CONTACT_MAX_FUTURE_SKEW_MS,
  CONTACT_MIN_FILL_MS,
  contactSubmissionSchema,
  type ContactErrors,
} from "@/lib/contact";
import { sendContactEmail } from "@/lib/mail";
import { sendTelegramMessage } from "@/lib/telegram";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const TURNSTILE_TIMEOUT_MS = 6_000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) {
      return first;
    }
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();

  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const current = rateLimitStore.get(ip);
  if (!current || current.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp: string,
): Promise<boolean> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secretKey) {
    return true;
  }

  if (!token) {
    return false;
  }

  try {
    const form = new URLSearchParams();
    form.set("secret", secretKey);
    form.set("response", token);
    if (remoteIp !== "unknown") {
      form.set("remoteip", remoteIp);
    }

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: form.toString(),
        signal: AbortSignal.timeout(TURNSTILE_TIMEOUT_MS),
      },
    );

    if (!response.ok) {
      return false;
    }

    const data = (await response.json()) as { success?: unknown };
    return data.success === true;
  } catch {
    console.error("[contact:turnstile] Verification request failed.");
    return false;
  }
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many messages sent recently. Wait a few minutes before trying again, or email directly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Check your input and try again." },
      { status: 400 },
    );
  }

  const parsed = contactSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const errors: ContactErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "name" || field === "email" || field === "message") {
        errors[field] ??= issue.message;
      }
    }
    return NextResponse.json(
      {
        error: "Check the highlighted fields and try again.",
        errors,
      },
      { status: 400 },
    );
  }

  const { name, email, message, website, startedAt, turnstileToken } = parsed.data;

  // Honeypot check: reject submissions that filled the hidden field.
  if (website && website.trim().length > 0) {
    return NextResponse.json(
      { error: "Your message could not be submitted. Please try emailing directly." },
      { status: 400 },
    );
  }

  // Minimum fill time check.
  const now = Date.now();
  if (
    startedAt > now + CONTACT_MAX_FUTURE_SKEW_MS ||
    now - startedAt < CONTACT_MIN_FILL_MS
  ) {
    return NextResponse.json(
      {
        error:
          "Please take a moment to review your message before sending it, then try again.",
      },
      { status: 400 },
    );
  }

  const turnstileOk = await verifyTurnstileToken(turnstileToken, clientIp);
  if (!turnstileOk) {
    return NextResponse.json(
      {
        error:
          "Spam verification failed. Refresh the page and try again, or email directly.",
      },
      { status: 400 },
    );
  }

  const [mailResult, telegramResult] = await Promise.all([
    sendContactEmail({ name, email, message }),
    sendTelegramMessage({ name, email, message }),
  ]);

  const anySent = mailResult.status === "sent" || telegramResult.status === "sent";
  const allUnconfigured =
    mailResult.status === "not_configured" &&
    telegramResult.status === "not_configured";

  if (allUnconfigured) {
    return NextResponse.json(
      {
        error:
          "Contact form delivery is not configured on this server yet. Please use the email link above instead.",
      },
      { status: 503 },
    );
  }

  if (anySent) {
    if (mailResult.status === "failed") {
      console.error("[contact] Email channel failed while Telegram succeeded.");
    }
    if (telegramResult.status === "failed") {
      console.error("[contact] Telegram channel failed while email succeeded.");
    }

    return NextResponse.json({
      ok: true,
      message: "Message sent. Thank you for reaching out.",
    });
  }

  console.error("[contact] All configured delivery channels failed.");
  return NextResponse.json(
    {
      error:
        "Could not deliver your message right now. Please try again later or use the email link above.",
    },
    { status: 502 },
  );
}
