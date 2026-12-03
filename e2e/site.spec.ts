import { expect, test } from "@playwright/test";

const PAGES = [
  { path: "/", title: /Banyanroot: HR consultancy software for India/ },
  { path: "/pricing", title: /Pricing \| Banyanroot/ },
  { path: "/contact", title: /Book a walkthrough \| Banyanroot/ },
  { path: "/privacy", title: /Privacy \| Banyanroot/ },
  { path: "/terms", title: /Terms \| Banyanroot/ },
];

for (const { path, title } of PAGES) {
  test(`${path} loads with one h1, a title, a canonical link and a skip link`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(title);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator("main#main")).toHaveCount(1);
    await expect(page.locator('a.skip-link[href="#main"]')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.lang)).toBe("en-IN");
  });
}

test("no page uses the working name, banned words, or a wrong spelling of the brand", async ({ page }) => {
  for (const path of ["/", "/pricing", "/contact", "/privacy", "/terms"]) {
    await page.goto(path);
    const raw = await page.locator("body").innerText();
    const text = raw.toLowerCase();
    expect(text, path).not.toContain("ccms");
    expect(text, path).not.toContain("ai-powered");
    expect(text, path).not.toContain("revolutionary");
    expect(text, path).not.toContain("synergy");
    expect(text, path).not.toContain("seamless");
    expect(raw, path).not.toMatch(/BanyanRoot|Banyan Root|Banyan root/);
  }
});

test("pricing shows 'Talk to us' and no rupee prices while SHOW_PRICES is off", async ({ page }) => {
  await page.goto("/pricing");
  await expect(page.getByText("Talk to us").first()).toBeVisible();
  const text = await page.locator("main").innerText();
  expect(text).not.toContain("₹999");
  expect(text).not.toContain("₹2,499");
});

test("SEO files: sitemap, robots, social images, structured data", async ({ request, page }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const p of ["/pricing", "/contact", "/privacy", "/terms"]) expect(sitemap).toContain(p);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap:");
  for (const img of ["/opengraph-image", "/twitter-image"]) {
    const r = await request.get(img);
    expect(r.status()).toBe(200);
    expect(r.headers()["content-type"]).toContain("image/png");
  }
  await page.goto("/");
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "{}");
  const types = ld["@graph"].map((n: { "@type": string }) => n["@type"]);
  expect(types).toEqual(["Organization", "SoftwareApplication"]);
  expect(JSON.stringify(ld)).not.toMatch(/aggregateRating|review|offers/i);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
});

test("every link to the product app opens in a new tab and goes through the one constant", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page.locator('a[href*="vercel.app"]').evaluateAll((as) =>
    as.map((a) => [(a as HTMLAnchorElement).href, (a as HTMLAnchorElement).target, (a as HTMLAnchorElement).rel]),
  );
  expect(hrefs.length).toBeGreaterThan(3);
  for (const [href, target, rel] of hrefs) {
    expect(href).toBe("https://banayanroot.vercel.app/");
    expect(target).toBe("_blank");
    expect(rel).toContain("noopener");
  }
});

test("'Book a walkthrough' glides to the form, updates the URL and moves focus", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Book a walkthrough" }).first().click();
  await expect(page).toHaveURL(/#enquire$/);
  await expect
    .poll(async () => (await page.locator("#enquire").boundingBox())?.y ?? 9999, { timeout: 6000 })
    .toBeLessThan(400);
  expect((await page.locator("#enquire").boundingBox())!.y).toBeGreaterThan(-200);
  await expect(page.locator("#enquire")).toBeFocused();
});

test("the banyan section pins on desktop and steps advance as you scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForTimeout(1500);
  const top = await page.evaluate(() => document.querySelector("#platform")!.getBoundingClientRect().top + window.scrollY);
  await page.evaluate((t) => window.scrollTo(0, t + 5), top);
  await page.waitForTimeout(1500);
  await expect(page.locator(".pin-spacer")).toHaveCount(1);
  const stepLabel = () => page.locator("#platform p.eyebrow", { hasText: /Step \d of 5/ }).first().innerText();
  const seen: number[] = [];
  for (const f of [0.02, 0.2, 0.4, 0.6, 0.8, 0.95]) {
    const total = await page.evaluate(() => document.querySelector(".pin-spacer")!.getBoundingClientRect().height - window.innerHeight);
    await page.evaluate(([t, y]) => window.scrollTo(0, t + y), [top, total * f]);
    await page.waitForTimeout(1300);
    seen.push(Number((await stepLabel()).match(/step (\d)/i)![1]));
  }
  expect(seen[0]).toBe(1);
  expect(seen[seen.length - 1]).toBe(5);
  expect([...seen].sort()).toEqual(seen);
  // all five steps exist for screen readers
  await expect(page.locator("#platform ol.sr-only li")).toHaveCount(5);
});

test("keyboard scrolling is not trapped by smooth scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForTimeout(1200);
  await page.keyboard.press("PageDown");
  await page.waitForTimeout(1200);
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
  await page.keyboard.press("End");
  await page.waitForTimeout(2500);
  const atEnd = await page.evaluate(() => document.documentElement.scrollHeight - (window.scrollY + window.innerHeight));
  expect(atEnd).toBeLessThan(40);
});

test("header turns into frosted glass after 40px of scroll", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header").first();
  await page.waitForTimeout(600);
  const bg = () => header.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await bg()).toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
  await page.evaluate(() => window.scrollTo(0, 200));
  await page.waitForTimeout(800);
  expect(await bg()).not.toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
});

test("FAQ opens and closes with the keyboard", async ({ page }) => {
  await page.goto("/#faq");
  const q = page.getByRole("button", { name: "Can my clients log in?" });
  await q.scrollIntoViewIfNeeded();
  await expect(q).toHaveAttribute("aria-expanded", "false");
  await q.focus();
  await page.keyboard.press("Enter");
  await expect(q).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("You switch the portal on per client.")).toBeVisible();
  await page.keyboard.press("Space");
  await expect(q).toHaveAttribute("aria-expanded", "false");
});

test.describe("reduced motion", () => {
  test.use({ viewport: { width: 1440, height: 900 }, contextOptions: { reducedMotion: "reduce" } });

  test("no smooth scroll, no pinning, the tree is complete and everything is visible at once", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(800);
    expect(await page.evaluate(() => document.documentElement.classList.contains("lenis"))).toBe(false);
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
    await expect(page.locator(".glyph-anim").first()).toHaveAttribute("data-ready", "");
    // reveal elements are already visible without scrolling to them
    const opacities = await page.locator("[data-reveal]").evaluateAll((els) => els.slice(0, 12).map((e) => getComputedStyle(e).opacity));
    expect(opacities.every((o) => o === "1")).toBe(true);
    // the stacked version of the banyan section is shown
    await expect(page.locator("#platform ol li").first()).toBeVisible();
    // the demo slideshow does not auto-advance and has no pause button to fight with
    await expect(page.getByRole("button", { name: /Pause the slideshow/ })).toHaveCount(0);
  });
});
