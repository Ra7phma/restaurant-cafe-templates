# Shop page — premium pass (2026-12-16)

## Brief
Sell finished websites and templates for local UK restaurants and cafés. The visitor should feel they are looking at a small studio's work, not a template shop. Warm, calm, confident. Prices stay low; the page must still look worth paying for.

## Directions considered
1. **Dark luxe** — ink background, brass accents, full-bleed photos. Rejected: fights the existing gallery page and the warm paper palette, and the bright food photos look loud on black.
2. **Swiss white** — white page, strict grid, heavy grotesque type. Rejected: clean but cold, reads like a SaaS landing page, not a studio for cafés.
3. **Editorial paper (chosen)** — keep the existing palette and faces (Fraunces + Manrope, cream, ink, orange, olive), and treat the page like a printed studio brochure: bigger display type, tighter leading, paper grain, hairlines, numbered plates, quiet motion that settles like pages landing.

Chosen because it works with the existing gallery and keeps the low prices believable without looking cheap.

## System (existing tokens, extended)
- Colour: `--bg #f5f0e6`, `--bg-2 #ece4d4`, `--ink #17140f`, `--ink-soft #4b4437`, `--line #d8cfbc`, `--accent #e2552b`, `--accent-deep #b23a17` (fills that carry cream text), `--olive #6c7a5a`, `--cream #fbf7ef`.
- Type: Fraunces (display, optical sizing on) at clamp(3rem, 6.2vw, 6rem) for h1, clamp(2.2rem, 4.8vw, 4rem) for h2; Manrope for body at 1.5 line height. Prices and totals use tabular figures.
- Depth: `--shadow-card`, `--shadow-lift` (three layers each).
- Motion: enters `cubic-bezier(0.32, 0.72, 0, 1)` 0.7–0.9s with stagger 60–80ms; hover 0.3–0.5s; press 150ms. Ticker is linear, 34s, pauses on hover.

## Motion (Disney's principles)
- Hero copy settles in order: **staging** and **anticipation**; 0.8s ease-out, 50–460ms apart.
- Hero photo plates rise and scale from 0.975 with overlap: **follow-through / overlapping action**.
- Cards and plans lift on hover: **appeal**; image scales 1.05 behind a gradient scrim.
- Trust strip loops as a ticker: constant motion, pauses for reading.
- Scroll reveals: each grid settles in order once, then stays.
- Reduced motion: reveals show at once, no entrance, no ticker, no hover transforms.

## Files
- `assets/css/shop-premium.css` — all of the above, loaded after `shop.css`.
- `assets/js/shop-motion.js` — reveals, nav tighten, `js` class guard (content never hides without JS).

## Critique (self, against Awwwards criteria)
- Design 8 — type and paper finish read as a studio; imagery is still the template photos.
- Usability 9 — clear price ladder, one form, works at 390–1440.
- Creativity 6 — the ticker and reveals are craft, not a new idea.
- Content 8 — copy is short and in the owner's voice.
- Weighted: 0.4×8 + 0.3×9 + 0.2×6 + 0.1×8 = **7.9**. Honest note: strong professional work with a few nice moments, not a Site of the Day winner. What stands between it and the bar: bespoke photography or art direction for the six designs, and one signature interactive moment (for example a full-screen design switcher in the hero).

## Open issues
- Order form still does not send email.
- No Terms or Privacy pages yet.
