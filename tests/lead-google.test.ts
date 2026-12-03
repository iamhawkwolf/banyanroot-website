import { describe, expect, it } from "vitest";
import { buildGooglePayload, entryKey, formatIst, getGoogleConfig, googleFormUrl } from "@/lib/lead-google";
import { sampleEntries, sampleLead } from "./helpers";

describe("buildGooglePayload", () => {
  it("maps every field to its entry id", () => {
    const body = buildGooglePayload(sampleLead(), sampleEntries);
    expect(body.get("entry.1001")).toBe("Asha Menon");
    expect(body.get("entry.1002")).toBe("asha@menonhr.in");
    expect(body.get("entry.1003")).toBe("+919876543210"); // bare id gets the entry. prefix
    expect(body.get("entry.1004")).toBe("Menon HR Advisors");
    expect(body.get("entry.1005")).toBe("Bengaluru");
    expect(body.get("entry.1006")).toBe("6 to 25");
    expect(body.get("entry.1007")).toBe("2 to 5");
    expect(body.get("entry.1009")).toBe("Private note that must never be logged");
    expect(body.get("entry.1010")).toBe("Yes");
    expect(body.get("entry.1011")).toContain("I agree that Banyanroot may contact me");
    expect(body.get("entry.1011")).toContain("2026-12-03");
    expect(body.get("entry.1012")).toBe("https://example.test/");
    expect(body.get("entry.1013")).toBe("newsletter");
    expect(body.get("entry.1016")).toBe("03 Dec 2026, 3:04 pm IST");
  });

  it("repeats the same key for a multi-select", () => {
    const body = buildGooglePayload(sampleLead(), sampleEntries);
    expect(body.getAll("entry.1008")).toEqual(["Resume upload", "Client portal"]);
    expect(body.toString()).toContain("entry.1008=Resume+upload&entry.1008=Client+portal");
  });

  it("leaves out empty values and fields with no entry id", () => {
    const lead = { ...sampleLead(), city: "", interests: [], utmSource: "" };
    const body = buildGooglePayload(lead, { ...sampleEntries, utmMedium: undefined });
    expect(body.has("entry.1005")).toBe(false);
    expect(body.has("entry.1008")).toBe(false);
    expect(body.has("entry.1013")).toBe(false);
    expect(body.has("entry.1014")).toBe(false);
  });

  it("url-encodes awkward characters", () => {
    const lead = { ...sampleLead(), consultancy: "R&D Staffing = Ltd" };
    const text = buildGooglePayload(lead, sampleEntries).toString();
    expect(text).toContain("entry.1004=R%26D+Staffing+%3D+Ltd");
  });
});

describe("helpers", () => {
  it("entryKey adds the prefix once", () => {
    expect(entryKey("123")).toBe("entry.123");
    expect(entryKey("entry.123")).toBe("entry.123");
  });

  it("formatIst shows Indian time", () => {
    expect(formatIst("2026-12-03T20:00:00.000Z")).toBe("04 Dec 2026, 1:30 am IST");
  });

  it("getGoogleConfig needs both variables and valid JSON", () => {
    expect(getGoogleConfig({})).toBeNull();
    expect(getGoogleConfig({ GOOGLE_FORM_ID: "abc" })).toBeNull();
    expect(getGoogleConfig({ GOOGLE_FORM_ID: "abc", GOOGLE_FORM_ENTRIES: "{oops" })).toBeNull();
    expect(getGoogleConfig({ GOOGLE_FORM_ID: "abc", GOOGLE_FORM_ENTRIES: "[1,2]" })).toBeNull();
    const cfg = getGoogleConfig({
      GOOGLE_FORM_ID: "1FAIpQLSabc",
      GOOGLE_FORM_ENTRIES: JSON.stringify({ name: "entry.1", bogus: "entry.2", email: " " }),
    });
    expect(cfg?.entries).toEqual({ name: "entry.1" });
    expect(googleFormUrl(cfg!)).toBe("https://docs.google.com/forms/d/e/1FAIpQLSabc/formResponse");
  });
});
