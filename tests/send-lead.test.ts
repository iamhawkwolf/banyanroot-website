import { afterEach, describe, expect, it, vi } from "vitest";
import { logLeadFallback, sendLead } from "@/lib/send-lead";
import { sampleEntries, sampleLead } from "./helpers";

const config = { formId: "FORM123", entries: sampleEntries, baseUrl: "https://docs.google.com/forms/d/e" };

afterEach(() => vi.restoreAllMocks());

describe("sendLead", () => {
  it("posts urlencoded data to formResponse and succeeds on 200", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("<html>ok</html>", { status: 200 }));
    const res = await sendLead(sampleLead(), { config, fetchImpl });
    expect(res).toEqual({ ok: true, destination: "google-form" });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://docs.google.com/forms/d/e/FORM123/formResponse");
    expect(init.method).toBe("POST");
    expect(init.headers["Content-Type"]).toBe("application/x-www-form-urlencoded");
    expect(init.redirect).toBe("manual");
    expect(init.body).toContain("entry.1001=Asha+Menon");
  });

  it("treats a 302 to the confirmation page as success", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null, { status: 302 }));
    expect((await sendLead(sampleLead(), { config, fetchImpl })).ok).toBe(true);
  });

  it("fails on a 404 (wrong form id) and on a 400", async () => {
    for (const status of [404, 400, 500]) {
      const fetchImpl = vi.fn().mockResolvedValue(new Response("no", { status }));
      expect(await sendLead(sampleLead(), { config, fetchImpl })).toEqual({
        ok: false, destination: "google-form", reason: "rejected", status,
      });
    }
  });

  it("fails with a network reason when fetch throws", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError("fetch failed"));
    expect(await sendLead(sampleLead(), { config, fetchImpl })).toMatchObject({ ok: false, reason: "network" });
  });

  it("gives up after the timeout", async () => {
    const fetchImpl = vi.fn((_url: string, init: RequestInit) =>
      new Promise<Response>((_resolve, reject) => {
        init.signal?.addEventListener("abort", () => reject(init.signal?.reason));
      }),
    );
    const started = Date.now();
    const res = await sendLead(sampleLead(), { config, fetchImpl: fetchImpl as unknown as typeof fetch, timeoutMs: 60 });
    expect(res).toMatchObject({ ok: false, reason: "timeout" });
    expect(Date.now() - started).toBeLessThan(2000);
  });

  it("reports not_configured without calling Google", async () => {
    const fetchImpl = vi.fn();
    const res = await sendLead(sampleLead(), { config: null, fetchImpl: fetchImpl as unknown as typeof fetch });
    expect(res).toEqual({ ok: false, destination: "google-form", reason: "not_configured" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});

describe("logLeadFallback", () => {
  it("logs the lead but never the message text", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    logLeadFallback(sampleLead(), { ok: false, destination: "google-form", reason: "timeout" });
    const line = String(spy.mock.calls[0].join(" "));
    expect(line).toContain("[lead-fallback]");
    expect(line).toContain("asha@menonhr.in");
    expect(line).not.toContain("Private note");
    expect(line).not.toContain('"message"');
  });
});
