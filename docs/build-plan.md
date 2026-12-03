# Banyanroot website: build plan

The owner follows progress by these numbers. Status: `done`, `partly` (built, needs the owner), `todo`, `blocked`.
Source of truth for scope: `docs/kit/website-brief.md`. Brand: `docs/kit/brand-guide.md`.

Last updated: 3 Dec 2026.

## Decisions taken for the owner (change any of them by one switch)

| Question in the brief (section 10) | Decision used | How to change |
|---|---|---|
| Enquiry form | The site's **own** on-brand form. No Google Form is shown to visitors. Leads are sent server-side to a Google Form behind `sendLead()`, with a fallback. | `docs/lead-setup.md` |
| Google Form ids | Not supplied yet. Until set, the route runs in **fallback mode**. | `GOOGLE_FORM_ID`, `GOOGLE_FORM_ENTRIES` |
| Contact email and WhatsApp | Not supplied. Footer shows "Contact email coming soon" and the fallback links stay hidden until set. | `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| Show prices or "Talk to us" | **"Talk to us"**. Plan names and client and team limits only. | `NEXT_PUBLIC_SHOW_PRICES=true` |
| Proposed price terms (annual, free months, extra seat, setup) | Hidden. | `NEXT_PUBLIC_SHOW_PROPOSED_TERMS=true` |
| Live demo link | **None.** The site has no link to the demo app. The demo is given out personally to people who send the form (your instruction). | n/a |
| Domain | None yet. | `NEXT_PUBLIC_SITE_URL` |
| Client names and quotes | None. A marked placeholder appears on previews only. | `NEXT_PUBLIC_SHOW_PLACEHOLDERS` |
| Reply promise ("within one working day") | Used, kept in one constant `REPLY_PROMISE`. **Owner to confirm.** | `src/config/site.ts` |
| Screenshots | Captured read-only from the live demo (Explore as Admin / Client) at 2x. Candidate screens left out because they show a real-looking phone number and email. | `scripts/capture-demo.cjs`, `scripts/optimize-shots.mjs` |

## Tasks

| # | Task | Status |
|---|---|---|
| W1 | New standalone project: Next.js (App Router) + TypeScript strict + Tailwind 4, own folder, own git repo | done |
| W2 | Brand tokens as CSS variables, `next/font` Inter + Instrument Serif, logo components (mark, glyph, lockup) | done |
| W3 | Demo screenshots captured read-only at 2x, cropped, converted to WebP, checked for personal data | done |
| W4 | One config file: `SHOW_PRICES`, contact, reply promise, consent text | done |
| W5 | Layout: skip link, header (transparent then frosted after 40px), footer, Lenis smooth scroll, scroll reveals, page fade | done |
| W6 | Hero: glyph roots draw on, leaves open in sequence, breathing glow, mouse parallax, dashboard frame rising in | done |
| W7 | Problem strip | done |
| W8 | Pinned "banyan grows as you scroll" section (GSAP ScrollTrigger scrub, progress dots, stacked on phones) | done |
| W9 | Bento feature grid (glass cards, hover tilt, light sweep, screenshot swap) | done |
| W10 | "See it live" demo band (sequenced screenshots, "Book a walkthrough", product-fact counters) | done |
| W11 | Built for India | done |
| W12 | Who it is for (three cards, exact about multi-branch) | done |
| W13 | Pricing teaser and `/pricing` behind `SHOW_PRICES` | done |
| W14 | FAQ accordion (no promises the product cannot back; "Ask us" items flagged) | done |
| W15 | Enquiry form UI: floating labels, inline validation, segmented choices, chips, morphing submit, success and fallback states | done |
| W16 | One shared Zod schema (client and server) | done |
| W17 | `/api/lead`: Zod, honeypot, 3-second check, 5 per hour per IP, `sendLead()` with Google adapter, 5 s timeout, fallback log | done |
| W18 | Final call-to-action section and `/contact` page | done |
| W19 | `/privacy` and `/terms` (DPDP wording) | partly (owner to confirm retention, legal name, address) |
| W20 | SEO: metadata, canonical, Open Graph and Twitter images (`next/og`), sitemap, robots, JSON-LD | done |
| W21 | Vercel Web Analytics | done |
| W22 | Vitest: form schema, Google payload, `sendLead`, lead route | done |
| W23 | Playwright smoke test of the enquiry flow (against a local mock of Google) | done |
| W24 | Accessibility, reduced-motion and keyboard-only pass | partly (automated and scripted checks done; owner's manual pass in `docs/test-checklist.md`) |
| W25 | Lighthouse on mobile | partly (Performance 91, Accessibility 100, SEO 100, CLS 0; simulated LCP 3.5 s misses the 2.5 s target, re-measure on the Vercel preview. See `docs/test-checklist.md`) |
| W26 | `docs/lead-setup.md`, `docs/test-checklist.md`, README, `.env.example`, owner to-do list | done |
| W27 | Real end-to-end test: a lead lands in the Google Sheet and the notification email arrives | blocked until the owner creates the Form (owner must confirm receipt) |
| W28 | Preview deploy on Vercel | blocked: needs the owner's Vercel login |
| W29 | Production deploy | blocked: only after the owner says yes |

## Owner to-do list

1. Create the Google Form and send the ids (see `docs/lead-setup.md`), then set `GOOGLE_FORM_ID` and `GOOGLE_FORM_ENTRIES` on Vercel.
2. Turn on "Get email notifications for new responses" in the Form's Responses tab.
3. Give the public contact email and WhatsApp number.
4. Decide prices: set `NEXT_PUBLIC_SHOW_PRICES`, and approve each proposed term in `docs/kit/pricing.md` section 9 before turning on `NEXT_PUBLIC_SHOW_PROPOSED_TERMS`.
5. Confirm the "reply within one working day" promise.
6. Answer the FAQ items marked "Ask us" (data hosting and security, taking your data out, setup cost).
7. Confirm the privacy page facts: retention period, legal name, address, deletion contact. Have a lawyer read it.
8. Supply real testimonials and client names when you have them (placeholder component is `ProofPlaceholder`).
9. Check the live demo wording: the demo now shows "Import from a file" on Candidates and People, while the brief says there is no spreadsheet import. The site follows the brief. Tell me if that has changed.
10. Push to GitHub: this session could not push to `iamhawkwolf/banyanroot-website` (no push access for the connected account). The work is committed locally; push it from the unzipped project, or give the Claude GitHub App access to that repository and ask again.
11. Domain: when you have one, set `NEXT_PUBLIC_SITE_URL`.
