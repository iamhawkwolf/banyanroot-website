import { z } from "zod";
import type { Lead } from "./lead-schema";

/**
 * Posting to a Google Form's /formResponse address is a widely used but
 * unofficial method. It can break silently when a question is edited or its
 * entry id changes. See docs/lead-setup.md for how to re-map the ids.
 */

export const LEAD_FIELD_KEYS = [
  "name",
  "email",
  "phone",
  "consultancy",
  "city",
  "clientCount",
  "teamSize",
  "interests",
  "message",
  "consent",
  "consentText",
  "pageUrl",
  "utmSource",
  "utmMedium",
  "utmCampaign",
  "submittedAt",
] as const;
export type LeadFieldKey = (typeof LEAD_FIELD_KEYS)[number];

/** Field -> "entry.123456789" (the bare number is accepted too). */
export type EntryMap = Partial<Record<LeadFieldKey, string>>;

export const DEFAULT_GOOGLE_BASE = "https://docs.google.com/forms/d/e";

const entriesSchema = z.record(z.string(), z.string());

export type GoogleConfig = { formId: string; entries: EntryMap; baseUrl: string };

/** Reads GOOGLE_FORM_ID and GOOGLE_FORM_ENTRIES (JSON). Returns null when not set up. */
export function getGoogleConfig(env: Record<string, string | undefined> = process.env): GoogleConfig | null {
  const formId = (env.GOOGLE_FORM_ID || "").trim();
  const raw = (env.GOOGLE_FORM_ENTRIES || "").trim();
  if (!formId || !raw) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    console.error("[lead] GOOGLE_FORM_ENTRIES is not valid JSON");
    return null;
  }
  const result = entriesSchema.safeParse(parsed);
  if (!result.success) {
    console.error("[lead] GOOGLE_FORM_ENTRIES must be an object of field: entry id");
    return null;
  }
  const entries: EntryMap = {};
  for (const key of LEAD_FIELD_KEYS) {
    const v = result.data[key];
    if (v && v.trim()) entries[key] = v.trim();
  }
  return {
    formId,
    entries,
    baseUrl: (env.GOOGLE_FORM_BASE_URL || DEFAULT_GOOGLE_BASE).replace(/\/$/, ""),
  };
}

export function entryKey(id: string): string {
  return id.startsWith("entry.") ? id : `entry.${id}`;
}

/** "03 Dec 2026, 3:04 pm IST" for the owner's Sheet. */
export function formatIst(iso: string): string {
  const d = new Date(iso);
  const date = d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  const time = d
    .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" })
    .toLowerCase();
  return `${date}, ${time} IST`;
}

/** Builds the x-www-form-urlencoded body. Multi-select values repeat the same key. */
export function buildGooglePayload(lead: Lead, entries: EntryMap): URLSearchParams {
  const body = new URLSearchParams();
  const put = (field: LeadFieldKey, value: string | string[]) => {
    const id = entries[field];
    if (!id) return;
    const values = Array.isArray(value) ? value : [value];
    for (const v of values) if (v !== "") body.append(entryKey(id), v);
  };

  put("name", lead.name);
  put("email", lead.email);
  put("phone", lead.phone);
  put("consultancy", lead.consultancy);
  put("city", lead.city);
  put("clientCount", lead.clientCount);
  put("teamSize", lead.teamSize);
  put("interests", lead.interests);
  put("message", lead.message);
  put("consent", "Yes");
  put("consentText", `${lead.consentText} (version ${lead.consentVersion})`);
  put("pageUrl", lead.pageUrl);
  put("utmSource", lead.utmSource);
  put("utmMedium", lead.utmMedium);
  put("utmCampaign", lead.utmCampaign);
  put("submittedAt", formatIst(lead.submittedAt));
  return body;
}

export function googleFormUrl(config: GoogleConfig): string {
  return `${config.baseUrl}/${encodeURIComponent(config.formId)}/formResponse`;
}
