import type { Lead } from "@/lib/lead-schema";

export const validInput = () => ({
  name: "Asha Menon",
  email: "asha@menonhr.in",
  phone: "98765 43210",
  consultancy: "Menon HR Advisors",
  city: "Bengaluru",
  clientCount: "6 to 25" as const,
  teamSize: "2 to 5" as const,
  interests: ["Resume upload", "Client portal"] as ("Resume upload" | "Client portal")[],
  message: "Please call after 5 pm.",
  consent: true,
  bm_trap: "",
  startedAt: Date.now() - 20_000,
  pageUrl: "https://example.test/",
  utmSource: "newsletter",
  utmMedium: "email",
  utmCampaign: "dec",
});

export const sampleLead = (): Lead => ({
  name: "Asha Menon",
  email: "asha@menonhr.in",
  phone: "+919876543210",
  consultancy: "Menon HR Advisors",
  city: "Bengaluru",
  clientCount: "6 to 25",
  teamSize: "2 to 5",
  interests: ["Resume upload", "Client portal"],
  message: "Private note that must never be logged",
  consent: true,
  consentText: "I agree that Banyanroot may contact me about this enquiry. See the privacy page.",
  consentVersion: "2026-12-03",
  pageUrl: "https://example.test/",
  utmSource: "newsletter",
  utmMedium: "email",
  utmCampaign: "dec",
  submittedAt: "2026-12-03T09:34:00.000Z",
});

export const sampleEntries = {
  name: "entry.1001",
  email: "entry.1002",
  phone: "1003", // bare numbers are accepted
  consultancy: "entry.1004",
  city: "entry.1005",
  clientCount: "entry.1006",
  teamSize: "entry.1007",
  interests: "entry.1008",
  message: "entry.1009",
  consent: "entry.1010",
  consentText: "entry.1011",
  pageUrl: "entry.1012",
  utmSource: "entry.1013",
  utmMedium: "entry.1014",
  utmCampaign: "entry.1015",
  submittedAt: "entry.1016",
};
