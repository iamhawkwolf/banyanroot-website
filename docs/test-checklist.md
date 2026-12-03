# Test checklist

Numbers match `docs/build-plan.md`. **Auto** = run by the test suites (`npm test`, `npm run test:e2e`). **Done** = I checked it by hand in a browser. **You** = only you can do it.

Last run: 3 Dec 2026. Vitest 47 passing. Playwright 26 passing (including axe scans of all five pages).

## Automated

| # | Check | How |
|---|---|---|
| W16 | Schema accepts a valid lead, rejects bad name, email, phone (10-digit Indian mobile, +91 forms), missing consent, unknown options; null or empty for unselected radios | Vitest `lead-schema` |
| W17 | Route: same-origin check, 20 KB limit, honeypot returns a fake success and delivers nothing, 422 with field errors, under 3 s rejected, 6th request in an hour gets 429, failure returns 502 with `fallback: true` | Vitest `lead-route` |
| W17 | Google payload: every field mapped, checkbox values repeated, IST time, consent text and version, no query string in page URL; 5 s timeout; 200/302/303 count as success | Vitest `lead-google`, `send-lead` |
| W23 | Happy path on `/contact` and from the home page form: all 16 fields reach a mock Google | Playwright `enquiry` |
| W23 | Inline validation, progress count, error summary; keyboard-only completion; honeypot is never a tab stop | Playwright `enquiry` |
| W23 | Wrong Form id: fallback panel appears, email and WhatsApp links carry no personal data, answers are kept, server log has `[lead-fallback]` without the message | Playwright `enquiry` + `e2e/run.mjs` |
| W24 | axe: no WCAG 2.0/2.1/2.2 A or AA violations on `/`, `/pricing`, `/contact`, `/privacy`, `/terms` | Playwright `a11y` |
| W8 | Pinned section pins on desktop and steps 1 to 5 advance; all five steps readable by screen readers; PageDown and End are not trapped | Playwright `site` |
| W24 | Reduced motion: no smooth scroll, no pin, glyph drawn, reveals visible | Playwright `site` |
| W5, W14, W20 | Header turns frosted, "Book a walkthrough" glides to the form and moves focus, FAQ opens and closes, every app link opens in a new tab through the one constant, canonical, Open Graph, Twitter card, JSON-LD without ratings or offers | Playwright `site` |

## Done by hand (browser, 1440 px and 360 px)

- Hero, problem strip, pinned section, bento, demo band, built for India, who it is for, pricing teaser, FAQ, final call to action, footer: layout, no horizontal scroll at 360 px.
- No console errors except the Vercel analytics script, which only exists on Vercel.
- Copy check: no "CCMS", no "BanyanRoot" or "Banyan Root", none of "AI-powered", "revolutionary", "synergy", "seamless"; no testimonials, stats or client logos.

## Lighthouse, mobile (W25), production build on localhost, simulated slow 4G

| Metric | Result | Target |
|---|---|---|
| Performance | 91 | 90+ |
| Accessibility | 100 | 100 |
| SEO | 100 | 100 |
| Best practices | 96 | |
| CLS | 0 | under 0.05 |
| Total blocking time | 60 to 70 ms | |
| LCP | 3.5 s simulated; 0.2 s observed on this machine | under 2.5 s |

The simulated LCP misses the target. The page paints in about 0.2 s here, so the gap is Lighthouse's throttling model, and it needs measuring on the real Vercel deployment (run it again on the Preview link). JavaScript sent to the home page is about 240 KB compressed, including GSAP (28 KB) which loads after the page is interactive, and the form and its validation code load only when a visitor gets near the form.

## You (needs a real device, an account, or a decision)

| # | Check |
|---|---|
| W27 | Real lead test: submit on the Preview deployment; a row appears in the Sheet and the notification email arrives. See `docs/lead-setup.md`. I have not claimed this. |
| W24 | Keyboard only: Tab through the home page from the top. You can see where focus is everywhere, the skip link works, the FAQ opens with Enter or Space, the form can be completed and submitted, nothing traps focus. |
| W24 | Turn on "Reduce motion" in your system settings and reload: no smooth scroll, no pinned section, everything still readable. |
| W24 | A screen reader pass (VoiceOver, NVDA or TalkBack) of the form: labels, errors announced, success message announced. |
| W24 | A real phone (iPhone Safari and an Android Chrome): scrolling, the form, and the on-screen keyboard not covering the field you are typing in. |
| W28 | Preview deploy and a check of every page there (needs your Vercel login). |
| W19 | Read `/privacy` and `/terms` with a lawyer; confirm retention, legal name, address. |
| W29 | Production deploy: only when you say yes. |
