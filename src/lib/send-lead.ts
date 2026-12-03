import type { Lead } from "./lead-schema";
import { buildGooglePayload, getGoogleConfig, googleFormUrl, type GoogleConfig } from "./lead-google";

export type SendResult =
  | { ok: true; destination: string }
  | { ok: false; destination: string; reason: "not_configured" | "timeout" | "network" | "rejected"; status?: number };

export type SendDeps = {
  fetchImpl?: typeof fetch;
  config?: GoogleConfig | null;
  timeoutMs?: number;
};

export const GOOGLE_TIMEOUT_MS = 5000;

/**
 * The only function the route calls to deliver a lead. To use another
 * destination (Web3Forms, Formspree, an Apps Script), change or chain it here.
 */
export async function sendLead(lead: Lead, deps: SendDeps = {}): Promise<SendResult> {
  return sendToGoogleForm(lead, deps);
}

async function sendToGoogleForm(lead: Lead, deps: SendDeps): Promise<SendResult> {
  const destination = "google-form";
  const config = deps.config === undefined ? getGoogleConfig() : deps.config;
  if (!config) return { ok: false, destination, reason: "not_configured" };

  const fetchImpl = deps.fetchImpl ?? fetch;
  try {
    const res = await fetchImpl(googleFormUrl(config), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: buildGooglePayload(lead, config.entries).toString(),
      redirect: "manual", // a 302 to the confirmation page counts as success
      signal: AbortSignal.timeout(deps.timeoutMs ?? GOOGLE_TIMEOUT_MS),
      cache: "no-store",
    });
    if (res.status === 200 || res.status === 302 || res.status === 303) {
      return { ok: true, destination };
    }
    return { ok: false, destination, reason: "rejected", status: res.status };
  } catch (err) {
    const name = err instanceof Error ? err.name : "";
    const reason = name === "TimeoutError" || name === "AbortError" ? "timeout" : "network";
    return { ok: false, destination, reason };
  }
}

/**
 * Fallback record so no enquiry is lost when delivery fails.
 * The free-text message is never logged.
 */
export function logLeadFallback(lead: Lead, result: Extract<SendResult, { ok: false }>) {
  const { message: _message, ...rest } = lead;
  void _message;
  console.error(
    "[lead-fallback]",
    JSON.stringify({ reason: result.reason, status: result.status ?? null, destination: result.destination, lead: rest }),
  );
}
