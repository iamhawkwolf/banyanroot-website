import { expect, test, type Page } from "@playwright/test";

const MOCK = "http://127.0.0.1:4010";
const FALLBACK_SITE = "http://127.0.0.1:3201";

test.beforeEach(async ({ request }) => {
  await request.post(`${MOCK}/__reset`);
});

const received = async (page: Page) => (await page.request.get(`${MOCK}/__received`)).json() as Promise<
  { contentType: string; entries: Record<string, string[]> }[]
>;

async function fillForm(page: Page) {
  const form = page.getByRole("form", { name: "Enquiry form" });
  await form.getByLabel("Your name").fill("Asha Menon");
  await form.getByLabel("Work email").fill("asha@menonhr.in");
  await form.getByLabel("Phone / WhatsApp").fill("98765 43210");
  await form.getByLabel("Consultancy name").fill("Menon HR Advisors");
  await form.getByLabel("City (optional)").fill("Bengaluru");
  await form.locator("label", { hasText: "6 to 25" }).click();
  await form.locator("label", { hasText: "2 to 5" }).click();
  await form.locator("label", { hasText: "Resume upload" }).click();
  await form.locator("label", { hasText: "Client portal" }).click();
  await form.getByLabel("Anything we should know? (optional)").fill("Please call after 5 pm.");
  await form.getByLabel(/I agree that Banyanroot may contact me/).check();
  return form;
}

test("a visitor can send an enquiry and it reaches the Google Form with every field", async ({ page }) => {
  await page.goto("/contact?utm_source=newsletter&utm_medium=email&utm_campaign=dec");
  const form = await fillForm(page);
  await page.waitForTimeout(3300); // the server rejects anything faster than 3 seconds
  await form.getByRole("button", { name: "Book a walkthrough" }).click();

  await expect(page.getByText("Thank you, Asha.")).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText("We will reply within one working day.", { exact: false }).first()).toBeVisible();

  const got = await received(page);
  expect(got).toHaveLength(1);
  expect(got[0].contentType).toContain("application/x-www-form-urlencoded");
  const e = got[0].entries;
  expect(e["entry.1001"]).toEqual(["Asha Menon"]);
  expect(e["entry.1002"]).toEqual(["asha@menonhr.in"]);
  expect(e["entry.1003"]).toEqual(["+919876543210"]);
  expect(e["entry.1004"]).toEqual(["Menon HR Advisors"]);
  expect(e["entry.1005"]).toEqual(["Bengaluru"]);
  expect(e["entry.1006"]).toEqual(["6 to 25"]);
  expect(e["entry.1007"]).toEqual(["2 to 5"]);
  expect(e["entry.1008"]).toEqual(["Resume upload", "Client portal"]);
  expect(e["entry.1009"]).toEqual(["Please call after 5 pm."]);
  expect(e["entry.1010"]).toEqual(["Yes"]);
  expect(e["entry.1011"][0]).toContain("I agree that Banyanroot may contact me about this enquiry. See the privacy page.");
  expect(e["entry.1012"]).toEqual(["http://127.0.0.1:3200/contact"]); // page URL without the query string
  expect(e["entry.1013"]).toEqual(["newsletter"]);
  expect(e["entry.1014"]).toEqual(["email"]);
  expect(e["entry.1015"]).toEqual(["dec"]);
  expect(e["entry.1016"][0]).toMatch(/IST$/);
});

test("the form on the home page works too", async ({ page }) => {
  await page.goto("/");
  // The home page loads the form when the visitor gets near it, so scroll there first.
  await page.locator("#enquire").scrollIntoViewIfNeeded();
  const form = page.getByRole("form", { name: "Enquiry form" });
  await form.scrollIntoViewIfNeeded();
  await fillForm(page);
  await page.waitForTimeout(3300);
  await form.getByRole("button", { name: "Book a walkthrough" }).click();
  await expect(page.getByText("Thank you, Asha.")).toBeVisible({ timeout: 15_000 });
  expect(await received(page)).toHaveLength(1);
});

test("inline validation, error summary and phone formatting", async ({ page }) => {
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Enquiry form" });

  // Validates as you leave a field
  await form.getByLabel("Work email").fill("not-an-email");
  await form.getByLabel("Work email").blur();
  await expect(form.getByText("Enter a valid email, like name@company.com")).toBeVisible();
  await expect(form.getByLabel("Work email")).toHaveAttribute("aria-invalid", "true");

  // Phone is tidied on blur
  await form.getByLabel("Phone / WhatsApp").fill("+91-9876543210");
  await form.getByLabel("Phone / WhatsApp").blur();
  await expect(form.getByLabel("Phone / WhatsApp")).toHaveValue("+91 98765 43210");

  // A bad number is explained
  await form.getByLabel("Phone / WhatsApp").fill("12345");
  await form.getByLabel("Phone / WhatsApp").blur();
  await expect(form.getByText(/10-digit Indian mobile number/)).toBeVisible();

  // Submitting an empty form: summary announced, first problem focused, nothing sent
  await page.reload();
  const f2 = page.getByRole("form", { name: "Enquiry form" });
  await f2.getByRole("button", { name: "Book a walkthrough" }).click();
  await expect(f2.getByText("Please check the 5 fields marked below.")).toBeVisible();
  await expect(f2.getByLabel("Your name")).toBeFocused();
  await expect(f2.getByText("Please tick this box so we can contact you")).toBeVisible();
  expect(await received(page)).toHaveLength(0);
});

test("keyboard only: every control is reachable in order and the form can be completed", async ({ page }) => {
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Enquiry form" });
  await form.getByLabel("Your name").focus();

  const text: Record<string, string> = {
    name: "Asha Menon",
    email: "asha@menonhr.in",
    phone: "9876543210",
    consultancy: "Menon HR Advisors",
    city: "Pune",
    message: "Typed with a keyboard.",
  };
  const visited: string[] = [];
  let submitted = false;
  for (let step = 0; step < 40 && !submitted; step++) {
    const info = await page.evaluate(() => {
      const a = document.activeElement as HTMLInputElement | HTMLButtonElement;
      return { tag: a.tagName, type: (a as HTMLInputElement).type, name: (a as HTMLInputElement).name, value: (a as HTMLInputElement).value, label: a.getAttribute("aria-label") || a.textContent?.trim() || "" };
    });
    visited.push(info.name || info.label);
    expect(info.name).not.toBe("bm_trap"); // the honeypot is never a tab stop
    if (info.name in text) await page.keyboard.type(text[info.name]);
    else if (info.type === "radio") await page.keyboard.press("Space");
    else if (info.type === "checkbox" && info.name === "interests" && ["Resume upload", "Compliance"].includes(info.value)) await page.keyboard.press("Space");
    else if (info.type === "checkbox" && info.name === "consent") await page.keyboard.press("Space");
    else if (info.tag === "BUTTON" && info.type === "submit") {
      await page.waitForTimeout(3300);
      await page.keyboard.press("Enter");
      submitted = true;
      break;
    }
    await page.keyboard.press("Tab");
  }
  expect(submitted).toBe(true);
  const order = ["name", "email", "phone", "consultancy", "city", "clientCount", "teamSize", "interests", "message", "consent"];
  const seen = order.map((n) => visited.indexOf(n));
  expect(seen.every((i) => i >= 0)).toBe(true);
  expect([...seen].sort((a, b) => a - b)).toEqual(seen); // in visual order

  await expect(page.getByText("Thank you, Asha.")).toBeVisible({ timeout: 15_000 });
  const e = (await received(page))[0].entries;
  expect(e["entry.1008"]).toEqual(["Resume upload", "Compliance"]);
  expect(e["entry.1006"]).toEqual(["1 to 5"]);
});

test("a bot that fills the hidden field is told thanks but nothing is delivered", async ({ page }) => {
  await page.goto("/contact");
  const form = await fillForm(page);
  await form.locator('input[name="bm_trap"]').fill("http://spam.example", { force: true });
  await page.waitForTimeout(3300);
  await form.getByRole("button", { name: "Book a walkthrough" }).click();
  await expect(page.getByText("Thank you, Asha.")).toBeVisible({ timeout: 15_000 });
  expect(await received(page)).toHaveLength(0);
});

test("fallback: with a broken Google form id the visitor gets email and WhatsApp links and keeps their answers", async ({ page }) => {
  await page.goto(`${FALLBACK_SITE}/contact`);
  const form = await fillForm(page);
  await page.waitForTimeout(3300);
  await form.getByRole("button", { name: "Book a walkthrough" }).click();

  await expect(page.getByText("We could not send that automatically")).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole("link", { name: "Email us" })).toHaveAttribute(
    "href",
    /^mailto:hello@test\.banyanroot\.example\?subject=/,
  );
  const wa = page.locator('a[href*="wa.me"][href*="text="]');
  await expect(wa).toHaveAttribute("href", /^https:\/\/wa\.me\/919000000000\?text=/);
  // No personal details travel in either link
  for (const link of [page.getByRole("link", { name: "Email us" }), wa]) {
    const href = (await link.getAttribute("href")) ?? "";
    expect(href).not.toMatch(/Asha|menonhr|98765|Menon/i);
  }
  expect(await received(page)).toHaveLength(0);

  await page.getByRole("button", { name: "Back to the form" }).click();
  await expect(page.getByLabel("Your name")).toHaveValue("Asha Menon");
  await expect(page.getByLabel("Consultancy name")).toHaveValue("Menon HR Advisors");
});
