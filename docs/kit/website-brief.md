# Banyanroot marketing website: build brief

Hand this whole file to the session that builds the site. Read `docs/website/brand/brand-guide.md` too, and `docs/pricing.md`, `docs/features-and-workflows.md`, `docs/demo-script.md` for facts. Date written: 3 Dec 2026.

## 1. The job

Build a premium, interactive marketing website for **Banyanroot**, an HR-consultancy platform for India (multi-client: one login runs requisitions, candidates, resumes, pipeline, tasks, performance, compliance for many client companies). The site's single goal is **to get consultancy owners to send an enquiry** (and secondarily to try the live demo). Success = a visitor understands the product in 30 seconds, believes it, and fills the form.

Live product to link to: **https://banayanroot.vercel.app** (button "Explore as Admin" inside the demo needs no password). Do not touch the product's code or database.

## 2. Where it lives
- A **new, separate project** (own folder and own git repo, e.g. `H:\Claudy\banyanroot-site`). It must not be added to the app's repo (`H:\Claudy\CCMS-1.1`), so it cannot break the app or its database.
- Deployed as its **own Vercel project**. The app stays where it is; later the site gets the main domain and the app moves to `app.<domain>` (do not do the domain change now, just keep every link to the app in one config constant).
- Keep a numbered task list in `docs/build-plan.md` of the new repo (W1, W2, ...) and a manual test list in `docs/test-checklist.md`, same style as the app's repo. The owner follows progress by those numbers.

## 3. Tech stack (decided: do not re-debate)
| Need | Choice | Why |
|---|---|---|
| Framework | **Next.js (latest, App Router) + TypeScript (strict)** | Same stack as the app, best SEO, static output, free on Vercel. |
| Styling | **Tailwind CSS 4** with the brand tokens as CSS variables | Same as the app. |
| Component animation | **Motion** (`motion` package, formerly Framer Motion) | Scroll reveals, layout and hover animation, spring-free calm easing. |
| Scroll storytelling | **GSAP + ScrollTrigger** (free) | The pinned "banyan grows as you scroll" section and number counters. |
| Smooth scroll | **Lenis** | Premium feel. Must switch off with reduced-motion and never trap keyboard scrolling. |
| Hero visual | **Inline SVG** (the glyph, `banyanroot-glyph.svg`) animated with GSAP, plus a soft CSS/canvas glow. **No Three.js or heavy WebGL.** | Looks premium, stays under the performance budget on a cheap phone. |
| Fonts | `next/font`: Inter + Instrument Serif (italic accent) | No external requests. |
| Forms | **React Hook Form + Zod**, one shared schema for client and server | |
| Icons | Lucide | |
| Analytics | **Vercel Web Analytics** only (no cookies, so no cookie banner needed) | |
| Tests | Vitest for the form schema and the lead route; Playwright smoke test of the enquiry flow | |

Performance budget (check with Lighthouse on mobile): Performance 90+, Accessibility 100, SEO 100, LCP under 2.5s, CLS under 0.05, first-load JS under 200KB. Lazy-load GSAP only on the pages that use it.

## 4. Pages and sections

**One long home page plus a few light pages.** Routes: `/` , `/pricing`, `/contact` (the enquiry form on its own page too), `/privacy`, `/terms`. Put the enquiry form on `/` as the final section and on `/contact`.

Home page, in order:
1. **Hero (night theme).** Headline: "HR consultancy, *one login*." Subline: "Run every client, requisition, candidate and compliance date for your consultancy in one place, built for how Indian consultancies work." Two buttons: "Book a walkthrough" (scrolls to the form) and "Try the live demo" (opens the app, new tab). The banyan glyph large on the right, roots drawing on, leaves opening in sequence, with a slow glow; subtle parallax on mouse move. Under it a framed screenshot of the dashboard rising into view.
2. **Problem strip.** Three honest pains: "Resumes in WhatsApp and email", "Every client in a different Excel", "Compliance dates in someone's head". One line each, animated in.
3. **The platform in one scroll (pinned GSAP section).** The banyan grows as the visitor scrolls: crown = clients, roots = the shared base (candidates pool, compliance, billing). Each step highlights one capability with a real screenshot.
4. **Feature grid (bento layout, glass cards, hover tilt).** Clients and contacts; Requisitions; Candidate pool and resume upload (PDF/Word read for you, you check it, original file kept); Pipeline and client submissions with consent; Match percentage; Recruiter performance; Tasks; People and team roles; Compliance registrations; Client portal view (clients see only what you share); Reports. Pull the exact wording from `docs/features-and-workflows.md`.
5. **"See it live" demo band.** A short looping screen recording or sequenced screenshots, plus the "Try the live demo, no sign-up" button and the note that the demo has a guided tour button inside.
6. **Built for India.** Rupees, GST, PF/ESI/PT, notice periods, CTC, Indian phone formats, data kept private per consultancy. Say what is true: each consultancy's data is isolated from every other's; resumes are shared with a client only with a recorded consent.
7. **Who it is for.** Three cards: the solo recruiter, the growing consultancy (the main target), the multi-branch firm. For the multi-branch firm be exact: each branch is a separate account today and a head-office roll-up is planned, not built (see `docs/pricing.md` section 4 and T36). Do not promise a date.
8. **Pricing teaser** (full table on `/pricing`). See section 7 below.
9. **FAQ** (accordion): Is my data safe? Can my clients log in? Do you read resumes with AI? (No: it is a rule-based reader and you review every field.) Can I import my existing candidates? (Upload resumes in bulk through the Candidates tab; no spreadsheet import yet: say so.) What does setup cost? Can I leave and take my data? (Check `docs/features-and-workflows.md` before answering. Do not state security or data-export promises it does not back: write "Ask us" and flag it to the owner.)
10. **Final call-to-action (night theme).** The small banyan grows once more. Headline "Ready to see your consultancy in one login?" and the **enquiry form**.
11. **Footer.** Lockup, links, "© Banyanroot", a contact email placeholder (ask the owner), privacy and terms.

## 5. The enquiry form and where the leads go (free)

### Fields
Name (required), Work email (required), Phone / WhatsApp (required, Indian formats +91), Consultancy name (required), City, "How many clients do you serve?" (select: 1 to 5, 6 to 25, 26 to 50, 50+), "How many people on your team?" (select: just me, 2 to 5, 6 to 10, 11+), "What would you like to see?" (multi-select: Resume upload, Pipeline, Client portal, Compliance, Performance, Pricing, Something else), Message (optional), a **consent checkbox** (required): "I agree that Banyanroot may contact me about this enquiry. See the privacy page." Hidden: page URL, UTM source / medium / campaign, timestamp.

Anti-spam, no paid service: a hidden honeypot field, a minimum-time-on-page check (reject under 3 seconds), per-IP rate limit (5 per hour) in the route, and Zod length limits. Optionally Cloudflare Turnstile (free) if the owner wants a visible check.

### Delivery: a Google Form, with email to the owner (all free)
1. The owner creates a Google Form with the same questions (short answer for text fields, dropdown/checkbox for the selects). Settings: **do not** require sign-in, **do not** limit to one response, no file upload questions. Link the responses to a Google Sheet (Responses tab, "Link to Sheets").
2. **Email alert, free and built in:** in the Form's Responses tab, three-dot menu, "Get email notifications for new responses". Add a second alert for the Sheet if wanted: Sheet menu "Tools > Notification settings".
3. The site does **not** embed the Google Form (ugly, off-brand). The website's own form posts to a **Next.js Route Handler** (`/api/lead`), which validates with Zod, runs the spam checks, then **forwards the answers server-side** to the Form's submit address:
   `POST https://docs.google.com/forms/d/e/<FORM_ID>/formResponse`, `Content-Type: application/x-www-form-urlencoded`, body = `entry.<id>=<value>` for each field (multi-select = the same key repeated).
   The owner gets the `<FORM_ID>` and each `entry.<id>` from the Form menu: "Get pre-filled link", fill every question with a sample, copy the link, and read the ids from it. Keep them in environment variables or one config file (`GOOGLE_FORM_ID`, a map of field to entry id), never in the browser bundle.
4. Treat Google's reply as success when the status is 200 (or a 302 to the confirmation page). Show the visitor a confirmation with a short animated tick and "We will reply within one working day" (confirm the promise with the owner).
5. **Be honest about the limit:** posting straight to `formResponse` is a widely used but unofficial method. It breaks silently if the owner edits a question or the Form's entry ids change. So:
   - Build the integration behind one function `sendLead(lead)` so the destination can be swapped.
   - Add a **fallback** if Google fails or times out (5 seconds): log the lead (without the message text) to Vercel's server log AND show the visitor an email link and a WhatsApp link so no enquiry is lost. Ask the owner whether to also set up a second free destination (Web3Forms or Formspree free tier, or an Apps Script web app writing to the same Sheet and calling `MailApp.sendEmail`) for redundancy.
   - Add a Vitest test that builds the Google payload from a sample lead, and a short `docs/lead-setup.md` telling the owner how to re-map the ids when the Form changes.
6. Privacy (India's DPDP Act): the consent checkbox is mandatory and its text is stored with the lead; the privacy page says what is collected, why, who can see it (the owner and Google as processor), how long it is kept and how to ask for deletion. Never log full lead bodies. Never put lead data in URLs.

## 6. Interaction and animation list (the "premium" part)
- Hero: glyph roots draw on, leaves open in sequence, slow breathing glow, mouse-parallax on the dashboard mockup.
- Header: transparent on the hero, becomes a frosted glass bar after 40px of scroll; the logo mark's leaves ripple once on hover.
- Scroll reveals: every section rises 12px and fades in with a 60ms stagger, once.
- Pinned "banyan grows" storytelling section (GSAP ScrollTrigger scrub), with progress dots.
- Bento cards: soft tilt toward the cursor, a light sweep on hover, screenshot swaps inside the card.
- Number counters ("12 minutes saved per resume" style claims only if the owner supplies a real figure: otherwise do not show stats).
- Magnetic primary buttons; focus rings always visible.
- Form: floating labels, inline validation as you leave a field, the submit button morphs into a progress ring then a tick.
- Custom smooth scroll (Lenis), page-to-page fade transitions.
- Everything stops under `prefers-reduced-motion`; nothing autoplays sound; videos are muted, lazy and have a poster.
- Works from 360px wide upward: on phones, replace pinned sections with simple stacked reveals.

## 7. Content rules (important)
- **No invented proof.** No fake testimonials, client logos, user counts, awards or statistics. Where proof belongs, put a clearly marked placeholder component and list it for the owner. The demo is the proof: link to it.
- **No claims the product cannot back.** Not AI (the resume reader is rule-based and shows "check this" on weak fields). No head-office roll-up for chains (planned, not built). No mobile app. No bulk spreadsheet import.
- **Pricing:** `docs/pricing.md` holds the plans (Starter ₹999, Growth ₹2,499, Pro ₹4,999 a month, all excluding 18% GST; Enterprise on quote; first two months of Starter free). Several figures are marked "proposed" and **need the owner's yes**. Ask the owner whether to show prices or "Talk to us", and build the page so it is one config switch (`SHOW_PRICES`). Until told, show plan names, the client and team limits, and "from ₹999 a month" only if the owner approves that line.
- Use the product's screenshots from the live demo: log in with "Explore as Admin" (no password) and capture at 2x. Never enter any real person's data; the demo data is fictional. Do not type any password into any site.
- Indian English spelling and rupee format (₹1,39,690).
- Accessibility: WCAG AA, semantic landmarks, skip link, every animation has a reduced-motion version, form errors announced to screen readers, alt text on every image.

## 8. SEO and sharing
- Title, description, canonical, Open Graph and Twitter images (generate with `next/og`: navy tile, lockup, headline), sitemap, robots, JSON-LD `SoftwareApplication` and `Organization`.
- Target phrases (use naturally, do not stuff): "HR consultancy software India", "recruitment agency software India", "staffing consultancy CRM India", "candidate pool and resume parser India".

## 9. Definition of done
1. All pages built, responsive from 360px, Lighthouse targets met (report the numbers).
2. Enquiry form tested end to end: a test lead lands in the Google Form's Sheet and the owner's notification email arrives (the owner confirms receipt; do not claim success until they do).
3. The fallback path was tested by breaking the form id on purpose.
4. Reduced-motion and keyboard-only passes done.
5. Deployed to a Vercel preview URL, then to production only after the owner says yes.
6. `docs/build-plan.md`, `docs/test-checklist.md`, `docs/lead-setup.md` written; the owner's to-do list stated (create the Form, give the ids, supply contact email, decide on prices, supply real testimonials later).

## 10. Questions to ask the owner before starting (batch them in one message)
1. The Google Form link and the entry ids (or do they want you to walk them through creating it?).
2. The notification email address (already inside Google Forms, not needed in code) and the public contact email and WhatsApp number for the footer and the fallback.
3. Show prices or "Talk to us"?
4. Domain name, if any.
5. Any real client names or quotes that may be shown (otherwise placeholders).
