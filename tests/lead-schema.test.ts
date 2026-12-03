import { describe, expect, it } from "vitest";
import { formatIndianPhone, leadSchema, normalizeIndianPhone } from "@/lib/lead-schema";
import { validInput } from "./helpers";

describe("normalizeIndianPhone", () => {
  it.each([
    ["9876543210", "+919876543210"],
    ["98765 43210", "+919876543210"],
    ["+91 98765 43210", "+919876543210"],
    ["+91-98765-43210", "+919876543210"],
    ["919876543210", "+919876543210"],
    ["09876543210", "+919876543210"],
    ["0091 9876543210", "+919876543210"],
    ["(98765) 43210", "+919876543210"],
  ])("accepts %s", (input, expected) => {
    expect(normalizeIndianPhone(input)).toBe(expected);
  });

  it.each(["", "12345", "5876543210", "98765432101", "abcdefghij", "+1 415 555 0100", "98765 4321"])(
    "rejects %s",
    (input) => {
      expect(normalizeIndianPhone(input)).toBeNull();
    },
  );

  it("formats for display", () => {
    expect(formatIndianPhone("9876543210")).toBe("+91 98765 43210");
    expect(formatIndianPhone("nonsense")).toBe("nonsense");
  });
});

describe("leadSchema", () => {
  it("accepts a complete lead", () => {
    expect(leadSchema.safeParse(validInput()).success).toBe(true);
  });

  it("accepts a lead with only the required fields", () => {
    const { city, clientCount, teamSize, message, pageUrl, utmSource, utmMedium, utmCampaign, ...rest } = validInput();
    void [city, clientCount, teamSize, message, pageUrl, utmSource, utmMedium, utmCampaign];
    expect(leadSchema.safeParse({ ...rest, interests: [] }).success).toBe(true);
  });

  it("requires name, email, phone, consultancy and consent", () => {
    const res = leadSchema.safeParse({ ...validInput(), name: "", email: "", phone: "", consultancy: "", consent: false });
    expect(res.success).toBe(false);
    if (!res.success) {
      const fields = new Set(res.error.issues.map((i) => i.path[0]));
      expect(fields).toEqual(new Set(["name", "email", "phone", "consultancy", "consent"]));
    }
  });

  it("rejects a bad email and a bad phone with friendly messages", () => {
    const res = leadSchema.safeParse({ ...validInput(), email: "not-an-email", phone: "123" });
    expect(res.success).toBe(false);
    if (!res.success) {
      const msgs = res.error.issues.map((i) => i.message).join(" | ");
      expect(msgs).toMatch(/valid email/);
      expect(msgs).toMatch(/10-digit Indian mobile/);
    }
  });

  it("enforces length limits", () => {
    expect(leadSchema.safeParse({ ...validInput(), name: "a".repeat(81) }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validInput(), message: "a".repeat(1001) }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validInput(), consultancy: "a".repeat(121) }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validInput(), city: "a".repeat(61) }).success).toBe(false);
  });

  it("rejects options that are not on the list", () => {
    expect(leadSchema.safeParse({ ...validInput(), clientCount: "1000" }).success).toBe(false);
  });

  it("accepts null or empty for the unselected radio groups", () => {
    expect(leadSchema.safeParse({ ...validInput(), clientCount: null, teamSize: null }).success).toBe(true);
    expect(leadSchema.safeParse({ ...validInput(), clientCount: "", teamSize: "" }).success).toBe(true);
    expect(leadSchema.safeParse({ ...validInput(), teamSize: "huge" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validInput(), interests: ["Free money"] }).success).toBe(false);
  });

  it("trims whitespace", () => {
    const res = leadSchema.safeParse({ ...validInput(), name: "  Asha  ", email: "  asha@menonhr.in " });
    expect(res.success && res.data.name).toBe("Asha");
    expect(res.success && res.data.email).toBe("asha@menonhr.in");
  });
});
