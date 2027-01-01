import { sendEmail } from "@/lib/email";
import { parseContact } from "@/lib/validation";

const reply = (status: number, message: string, headers?: HeadersInit) =>
  Response.json({ message }, { status, headers });

// Basic in-memory sliding-window rate limiter (per-instance readiness).
// Replace with Redis/Upstash for multi-instance production deployments.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 1000) {
    const oldest = hits.keys().next().value;
    if (oldest) hits.delete(oldest);
  }
  return false;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return reply(429, "Too many requests. Please wait a few minutes and try again.", {
      "Retry-After": "600",
    });
  }

  const raw = await request.text();
  if (raw.length > 10_000) return reply(413, "Message is too large.");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, "Invalid request payload.");
  }

  // Honeypot: hidden field humans leave blank.
  if ((body as { website?: unknown } | null)?.website) {
    return reply(400, "Invalid request.");
  }

  const input = parseContact(body);
  if (!input) {
    return reply(
      422,
      "Please provide a valid name (2+ chars), email address, and message (10+ chars)."
    );
  }

  const sent = await sendEmail(input);
  if (!sent) {
    return reply(
      501,
      "Email delivery is not configured on this server yet. Your message was NOT sent — please email phaneendhra2508@gmail.com directly."
    );
  }

  return reply(200, "Message sent successfully. Thank you for reaching out!");
}
