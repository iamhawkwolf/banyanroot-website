# Banyanroot website

The marketing site for Banyanroot. Next.js (App Router), TypeScript strict, Tailwind 4, Motion, GSAP ScrollTrigger, Lenis.
Separate from the product app: it has no link to the demo: the owner gives the demo to people who send the enquiry form.

Routes: `/`, `/pricing`, `/contact`, `/privacy`, `/terms`, plus `POST /api/lead`.

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build && npm start     # production build
npm test                       # Vitest (schema, Google payload, sendLead, lead route)
npm run typecheck
npm run lint
```

End-to-end tests (Playwright, against a local mock of Google, includes axe accessibility scans):

```bash
npx playwright install chromium     # once
npm run test:e2e
```

If your Chromium lives elsewhere, set `PW_CHROMIUM_PATH` to its executable.

Without `GOOGLE_FORM_ID` the form still works: the lead goes to the server log and the visitor sees the email and WhatsApp
fallback. Nothing is lost silently, but you will not be notified, so set the Form up before launch.

## Environment variables to set on Vercel

| Variable | Needed | What it does |
|---|---|---|
| `GOOGLE_FORM_ID` | yes | The long id in the Form's public link (`/forms/d/e/<this>/viewform`). Server only. |
| `GOOGLE_FORM_ENTRIES` | yes | JSON mapping each lead field to its Form question id. See `docs/lead-setup.md`. Server only. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | yes | Shown in the footer, the contact page and the failure fallback. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | yes | Digits with country code, for example `919876543210`. Same places. |
| `NEXT_PUBLIC_SITE_URL` | when you have a domain | Canonical URLs, sitemap, Open Graph. Defaults to a placeholder. |
| `NEXT_PUBLIC_SHOW_PRICES` | optional | `true` shows rupee prices. Default: "Talk to us". |
| `NEXT_PUBLIC_SHOW_PROPOSED_TERMS` | optional | `true` shows the proposed price terms. Turn on only after you approve them. |
| `NEXT_PUBLIC_SHOW_PLACEHOLDERS` | Preview only | `true` shows the marked testimonial placeholder. Never on Production. |

`NEXT_PUBLIC_*` values are baked in at build time: redeploy after changing one.

## Where things are

- `docs/build-plan.md`: numbered tasks W1 onward, decisions taken, owner to-do list.
- `docs/test-checklist.md`: what was tested, and the manual checks that are yours to do.
- `docs/lead-setup.md`: creating the Google Form and wiring it.
- `src/config/site.ts` and `src/config/content.ts`: links, switches and every piece of page copy.
- `src/lib/lead-schema.ts`: the one Zod schema used by the browser form and the server route.
- `scripts/capture-demo.cjs`, `scripts/optimize-shots.mjs`: refresh the product screenshots (read-only, demo data only).
- `docs/kit/`: the brief, brand guide and product facts this site was built from.
