import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/send-lead", () => ({
  sendLead: vi.fn(),
  logLeadFallback: vi.fn(),
}));

import { POST } from "@/app/api/lead/route";
import { resetRateLimit } from "@/lib/rate-limit";
import { logLeadFallback, sendLead } from "@/lib/send-lead";
import { validInput } from "./helpers";

const sendLeadMock = vi.mocked(sendLead);
const logMock = vi.mocked(logLeadFallback);

function post(body: unknown, headers: Record<string, string> = {}) {
  return POST(
    new Request("http://localhost/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json", host: "localhost", "x-forwarded-for": "1.2.3.4", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

beforeEach(() => {
  resetRateLimit();
  sendLeadMock.mockReset();
  logMock.mockReset();
  sendLeadMock.mockResolvedValue({ ok: true, destination: "google-form" });
});

describe("POST /api/lead", () => {
  it("delivers a valid lead and cleans it first", async () => {
    const res = await post(validInput());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    const lead = sendLeadMock.mock.calls[0][0];
    expect(lead.phone).toBe("+919876543210");
    expect(lead.consentText).toMatch(/Banyanroot may contact me/);
    expect(lead.consentVersion).toBeTruthy();
    expect(new Date(lead.submittedAt).toString()).not.toBe("Invalid Date");
  });

  it("returns field errors for an invalid lead and delivers nothing", async () => {
    const res = await post({ ...validInput(), email: "nope", consent: false });
    expect(res.status).toBe(422);
    const data = await res.json();
    expect(data.code).toBe("validation");
    expect(Object.keys(data.fieldErrors).sort()).toEqual(["consent", "email"]);
    expect(sendLeadMock).not.toHaveBeenCalled();
  });

  it("silently accepts but does not deliver when the honeypot is filled", async () => {
    const res = await post({ ...validInput(), bm_trap: "http://spam.example" });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(sendLeadMock).not.toHaveBeenCalled();
  });

  it("rejects a form submitted in under 3 seconds", async () => {
    const res = await post({ ...validInput(), startedAt: Date.now() - 1000 });
    expect(res.status).toBe(400);
    expect((await res.json()).code).toBe("too_fast");
    expect(sendLeadMock).not.toHaveBeenCalled();
  });

  it("allows 5 per hour per IP and blocks the 6th", async () => {
    for (let i = 0; i < 5; i++) expect((await post(validInput())).status).toBe(200);
    const sixth = await post(validInput());
    expect(sixth.status).toBe(429);
    expect(sixth.headers.get("Retry-After")).toBeTruthy();
    expect((await sixth.json()).code).toBe("rate_limited");
    // another IP is unaffected
    expect((await post(validInput(), { "x-forwarded-for": "9.9.9.9" })).status).toBe(200);
  });

  it("does not count invalid submissions against the limit", async () => {
    for (let i = 0; i < 8; i++) await post({ ...validInput(), email: "bad" });
    expect((await post(validInput())).status).toBe(200);
  });

  it("falls back when delivery fails: logs it and tells the browser to show the contact links", async () => {
    sendLeadMock.mockResolvedValue({ ok: false, destination: "google-form", reason: "timeout" });
    const res = await post(validInput());
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ ok: false, code: "delivery_failed", fallback: true });
    expect(logMock).toHaveBeenCalledTimes(1);
  });

  it("rejects a cross-site origin, malformed JSON and oversized bodies", async () => {
    expect((await post(validInput(), { origin: "https://evil.example" })).status).toBe(403);
    expect((await post("{not json")).status).toBe(400);
    expect((await post({ ...validInput(), message: "x".repeat(25_000) })).status).toBe(413);
    expect(sendLeadMock).not.toHaveBeenCalled();
  });

  it("accepts a same-origin request", async () => {
    expect((await post(validInput(), { origin: "http://localhost" })).status).toBe(200);
  });
});
