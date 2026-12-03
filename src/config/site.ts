/**
 * One place for everything the owner may want to change.
 * Every link to the product app goes through APP_URL: when the app moves to
 * app.<domain>, change this one line.
 */
export const APP_URL = "https://banayanroot.vercel.app";

export const SITE_NAME = "Banyanroot";
export const SITE_TAGLINE = "HR consultancy, one login.";
export const SITE_DESCRIPTION =
  "Run every client, requisition, candidate and compliance date for your HR consultancy in one place. Built for how Indian consultancies work.";

const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelProd ? `https://${vercelProd}` : "http://localhost:3000")
).replace(/\/$/, "");

/** Pricing: false shows plan names and limits with "Talk to us". */
export const SHOW_PRICES = process.env.NEXT_PUBLIC_SHOW_PRICES === "true";
/** Terms in docs/kit/pricing.md marked "proposed" (annual, free months, extra seats, setup). */
export const SHOW_PROPOSED_TERMS =
  process.env.NEXT_PUBLIC_SHOW_PROPOSED_TERMS === "true";
/** Marked placeholders for proof (testimonials). On in dev, off in production unless set. */
export const SHOW_PLACEHOLDERS =
  process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== undefined
    ? process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true"
    : process.env.NODE_ENV !== "production";

/** Public contact details. Empty until the owner supplies them. */
export const CONTACT_EMAIL = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim();
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");

/** Owner to confirm this promise. */
export const REPLY_PROMISE = "We will reply within one working day.";

/** Stored with every lead. Keep in step with the text shown next to the checkbox. */
export const CONSENT_TEXT =
  "I agree that Banyanroot may contact me about this enquiry. See the privacy page.";
export const CONSENT_VERSION = "2026-12-03";

export const NAV_LINKS = [
  { label: "Platform", href: "/#platform" },
  { label: "Features", href: "/#features" },
  { label: "Live demo", href: "/#demo" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
] as const;

/** The enquiry form lives on "/" and "/contact" under this id. */
export const FORM_ANCHOR = "enquire";
