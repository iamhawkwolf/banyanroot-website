# Banyanroot brand guide (for the marketing website)

The website must feel like the same company as the app at https://banayanroot.vercel.app. These values come from the app itself (`src/app/globals.css`, `src/components/topnav.tsx`, `src/app/icon.svg`), so do not invent new ones. The website adds a dark "night" theme for its hero, built only from the logo's own navy.

## 1. Logo

**The idea:** a banyan tree seen as one picture. A fan of seven leaves is the crown, a mirrored set of roots is below, and a white dot in the middle is the trunk. It says: many branches (clients), one root (one login). It sits on a deep-blue rounded tile.

| File (in `docs/website/brand/`) | Use |
|---|---|
| `banyanroot-mark.svg` | The tile. App icon, favicon, social avatar, footer. Never recolour. |
| `banyanroot-glyph.svg` | The mark without the tile. Inline it in the hero and animate it: classes `.leaf` (7) and `.root` (5) are there to target. Leaves use `currentColor`. |
| `banyanroot-lockup-on-light.svg` | Mark + wordmark for light sections. |
| `banyanroot-lockup-on-dark.svg` | Mark + wordmark for the navy hero and footer. |

The lockup files are previews. On the site, build the lockup as a React component (mark + `Banyan` + `root`) instead of loading these files as images, because an SVG loaded as an `<img>` does not load the mark file inside it. Outline the wordmark text before exporting any lockup for print.

**Wordmark:** `Banyan` in ink (white on dark), `root` in brand blue (`#1463c8` on light, `#6fa6f2` on dark). One word, no space, capital B only. Inter 600, letter-spacing -0.02em.

**Rules**
- Clear space around the logo: the height of the white centre dot x 4. Minimum size: 24px for the mark, 96px for the lockup.
- Never stretch, rotate, outline, add a drop shadow, put it on a busy photo, or change the tile gradient.
- On the website the favicon is the tile (`src/app/icon.svg` already exists in the app: copy it).
- Say "Banyanroot", never "BanyanRoot", "Banyan Root" or "CCMS" (CCMS was the working name and must not appear anywhere on the site).

## 2. Colour

### Brand colours (taken from the app, exact)
| Name | Hex | Use |
|---|---|---|
| Brand blue | `#458eec` | Fills, glows, buttons on dark, chart marks. |
| Blue ink | `#1463c8` | Blue **text** and links on light backgrounds (4.5:1 contrast). |
| Blue light | `#6fa6f2` | Blue text and roots on the navy background. |
| Blue pale | `#a3bfe4` | Soft strokes, borders on dark, illustration tints. |
| Green | `#28b642` / ink `#1a752a` | "Good", "done", ticks only. Never a button colour. |
| Red | `#f75757` / ink `#cc0a0a` | Errors and warnings only. Not used on marketing pages except form errors. |

### Night theme (hero, final call-to-action, footer)
| Name | Hex | Use |
|---|---|---|
| Night 900 | `#07111b` | Page background of the hero and footer (darkest point of the logo tile). |
| Night 800 | `#0d1f31` | Cards on dark. |
| Night 700 | `#1b3550` | Raised surfaces, borders (lightest point of the logo tile). |
| Glow | `#458eec` at 25 to 42% | Radial glow behind the hero visual. The logo uses 42%. |
| Text on dark | `#ffffff` headings, `rgba(255,255,255,.72)` body | Never pure grey on navy. |

### Day theme (content sections)
| Name | Hex | Use |
|---|---|---|
| Frame | `#eff3f4` | Main section background. |
| Card | `#f6f9f8` | Cards. |
| Raised | `#f9fbfc` | Inputs, highest surface. |
| Pill | `#e7ebec` | Quiet buttons, chips. |
| Ink | `#060b0b` | Headings and body. |
| Ink 2 | `#595d5e` | Secondary text. |
| Faint | `#666a6b` | Captions (still 4.5:1). |
| Line | `rgba(6,11,11,.09)` | Hairline borders. |

### Gradients and effects
- **Hero gradient:** `linear-gradient(160deg, #1b3550 0%, #07111b 70%)` with a `radial-gradient(circle at 50% 20%, rgba(69,142,236,.42), transparent 60%)` glow over it.
- **Headline accent:** `linear-gradient(90deg, #a3bfe4, #458eec)` clipped to the text, used on one or two words per headline at most.
- **Glass cards:** `linear-gradient(180deg, rgba(255,255,255,.62), rgba(255,255,255,.34))`, `1px solid rgba(255,255,255,.85)`, `box-shadow: 0 14px 34px -18px rgba(6,11,11,.22)`. On dark: `rgba(255,255,255,.06)` fill with a `rgba(255,255,255,.14)` border.
- Radius: 24px for cards, 16px for inner blocks, 999px for buttons and chips.

### Rules
- Blue is the only accent. No orange, purple or gradient rainbows. Green and red keep their meanings.
- Small text must meet 4.5:1 contrast. Use "blue ink" on light and "blue light" on navy.
- Colour is never the only signal (pair it with a word or icon), because the product is built that way.

## 3. Type
- **Body and UI:** Inter (same as the app), loaded with `next/font`, no external font request at runtime.
- **Display accent (optional, premium touch):** Instrument Serif, italic, for one or two words in a headline ("HR consultancy, *one login*"). Everything else stays Inter.
- Scale: hero 64 to 88px desktop / 40px mobile, weight 600, tracking -0.03em, line-height 1.02. Section titles 40 to 52px. Body 17 to 18px, line-height 1.6. Eyebrow labels 12px, uppercase, tracking 0.14em, blue ink.

## 4. Imagery and motion language
- **Imagery:** the real product. Use screenshots of the live demo (Explore as Admin) in browser-frame mockups, tilted slightly, on the navy glow. No stock photos of people shaking hands. No fake client logos.
- **Illustration:** the banyan itself. Roots draw on as you scroll (stroke-dashoffset), leaves open in sequence. This is the signature animation: use it in the hero and again, smaller, at the final call-to-action.
- **Motion feel:** calm and confident. Ease `cubic-bezier(.22,1,.36,1)`, 600 to 900ms for reveals, 8 to 14px rise, stagger 60ms. Nothing bounces, spins or flashes. Respect `prefers-reduced-motion`: replace every animation with an instant fade.

## 5. Voice
Plain, warm, exact. Written for a consultancy owner in India, not for a software buyer. Short sentences. Use rupees, "GST", "PF/ESI", "notice period", "CTC": the product's own words. No "revolutionary", "AI-powered", "synergy", "seamless". The resume reader is rule-based, not AI, so never say AI.
