import { z } from "zod";

/**
 * One schema, used by the browser form and by /api/lead.
 * Option labels are the exact strings sent to the Google Form, so a Form
 * dropdown or checkbox question must list these same labels.
 */
export const CLIENT_COUNT_OPTIONS = ["1 to 5", "6 to 25", "26 to 50", "50+"] as const;
export const TEAM_SIZE_OPTIONS = ["Just me", "2 to 5", "6 to 10", "11+"] as const;
export const INTEREST_OPTIONS = [
  "Resume upload",
  "Pipeline",
  "Client portal",
  "Compliance",
  "Performance",
  "Pricing",
  "Something else",
] as const;

/**
 * Accepts the ways people write an Indian mobile number and returns
 * "+91XXXXXXXXXX", or null when it is not a valid 10-digit mobile.
 */
export function normalizeIndianPhone(raw: string): string | null {
  let d = raw.replace(/[\s\-().]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  if (d.startsWith("0091")) d = d.slice(4);
  else if (d.startsWith("91") && d.length === 12) d = d.slice(2);
  else if (d.startsWith("0") && d.length === 11) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? `+91${d}` : null;
}

/** "+919876543210" -> "+91 98765 43210". Returns the input when it is not valid. */
export function formatIndianPhone(raw: string): string {
  const n = normalizeIndianPhone(raw);
  return n ? `+91 ${n.slice(3, 8)} ${n.slice(8)}` : raw;
}

const optionalChoice = <T extends readonly [string, ...string[]]>(values: T) =>
  z.union([z.enum(values), z.literal(""), z.null()]).optional();

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please enter your name" })
    .max(80, { error: "Please keep your name under 80 characters" }),
  email: z
    .string()
    .trim()
    .min(1, { error: "Please enter your work email" })
    .max(120, { error: "That email is too long" })
    .pipe(z.email({ error: "Enter a valid email, like name@company.com" })),
  phone: z
    .string()
    .trim()
    .min(1, { error: "Please enter your phone or WhatsApp number" })
    .max(25, { error: "That number is too long" })
    .refine((v) => normalizeIndianPhone(v) !== null, {
      error: "Enter a 10-digit Indian mobile number, like 98765 43210",
    }),
  consultancy: z
    .string()
    .trim()
    .min(2, { error: "Please enter your consultancy's name" })
    .max(120, { error: "Please keep this under 120 characters" }),
  city: z.string().trim().max(60, { error: "Please keep this under 60 characters" }).optional(),
  clientCount: optionalChoice(CLIENT_COUNT_OPTIONS),
  teamSize: optionalChoice(TEAM_SIZE_OPTIONS),
  interests: z.array(z.enum(INTEREST_OPTIONS)).max(INTEREST_OPTIONS.length),
  message: z
    .string()
    .trim()
    .max(1000, { error: "Please keep your message under 1,000 characters" })
    .optional(),
  consent: z.boolean().refine((v) => v === true, {
    error: "Please tick this box so we can contact you",
  }),

  // Hidden fields
  /**
   * Honeypot. Real visitors never see or fill it. Named so that browser autofill
   * does not recognise it (a field called "website" can be autofilled for a real person).
   */
  bm_trap: z.string().max(200).optional(),
  /** Milliseconds since epoch when the form appeared; the server rejects anything under 3 seconds. */
  startedAt: z.number().int().nonnegative(),
  pageUrl: z.string().trim().max(300).optional(),
  utmSource: z.string().trim().max(100).optional(),
  utmMedium: z.string().trim().max(100).optional(),
  utmCampaign: z.string().trim().max(100).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

/** The lead after the server has cleaned it and added what only the server should add. */
export type Lead = {
  name: string;
  email: string;
  phone: string;
  consultancy: string;
  city: string;
  clientCount: string;
  teamSize: string;
  interests: string[];
  message: string;
  consent: true;
  consentText: string;
  consentVersion: string;
  pageUrl: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  submittedAt: string;
};

export const MIN_SECONDS_ON_PAGE = 3;
