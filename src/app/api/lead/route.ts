import { CONSENT_TEXT, CONSENT_VERSION } from "@/config/site";
import { leadSchema, MIN_SECONDS_ON_PAGE, normalizeIndianPhone, type Lead } from "@/lib/lead-schema";
import { rateLimit } from "@/lib/rate-limit";
import { logLeadFallback, sendLead } from "@/lib/send-lead";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 20_000;
const RATE = { limit: 5, windowMs: 60 * 60 * 1000 };

function json(body: Record<string, unknown>, status = 200, headers?: Record<string, string>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

/** Browsers send Origin on POST. If it is present it must be this site. */
function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ ok: false, code: "forbidden" }, 403);

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, code: "too_large" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, code: "bad_request" }, 400);
  }

  // Honeypot: pretend it worked so bots learn nothing, deliver nothing.
  if (
    body &&
    typeof body === "object" &&
    typeof (body as Record<string, unknown>).bm_trap === "string" &&
    ((body as Record<string, unknown>).bm_trap as string).trim() !== ""
  ) {
    return json({ ok: true });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return json({ ok: false, code: "validation", fieldErrors }, 422);
  }
  const input = parsed.data;

  const now = Date.now();
  if (now - input.startedAt < MIN_SECONDS_ON_PAGE * 1000) {
    return json({ ok: false, code: "too_fast" }, 400);
  }

  const limit = rateLimit(clientIp(req), RATE, now);
  if (!limit.allowed) {
    return json({ ok: false, code: "rate_limited" }, 429, { "Retry-After": String(limit.retryAfterSeconds) });
  }

  const lead: Lead = {
    name: input.name,
    email: input.email,
    phone: normalizeIndianPhone(input.phone) ?? input.phone,
    consultancy: input.consultancy,
    city: input.city ?? "",
    clientCount: input.clientCount ?? "",
    teamSize: input.teamSize ?? "",
    interests: input.interests,
    message: input.message ?? "",
    consent: true,
    consentText: CONSENT_TEXT,
    consentVersion: CONSENT_VERSION,
    pageUrl: input.pageUrl ?? "",
    utmSource: input.utmSource ?? "",
    utmMedium: input.utmMedium ?? "",
    utmCampaign: input.utmCampaign ?? "",
    submittedAt: new Date(now).toISOString(),
  };

  const result = await sendLead(lead);
  if (result.ok) return json({ ok: true });

  logLeadFallback(lead, result);
  // The enquiry is in the server log, and the visitor is shown the email and WhatsApp links.
  return json({ ok: false, code: "delivery_failed", fallback: true }, 502);
}
