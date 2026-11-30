# Noir V2 — critique round 6 (2026-11-30)

Scores: **sales 8.1** (r5 7.8) · **design 8.3** (r5 8.3). Same r3 brief word-for-word (only the screenshot
folder changed), fresh Sonnet critics, 21 new screenshots, after r5 #1–#11 + required Day & time step
(3e86e24, 00b30e2). Local only — not pushed, not deployed.

Checked against the code. [Q] quick, [B] bigger, ⚑ conflicts with an earlier John decision.

| # | Issue | Fix | Files | Size |
|---|---|---|---|---|
| 1 | **Bug:** on phones the sticky Call/Book bar covers the footer's last row (© line + "Pause page motion"); bottom padding is on the content wrapper, the Footer sits outside it | Move `pb-[calc(3.5rem+safe-area)] md:pb-0` to the body (or the footer's bottom row) | layout.tsx:37 | Q |
| 2 | Same review (Priya) shown under the prices and again in the reviews card; "600+ reviews, 4.9" award repeats the rating a 4th time | Quote under prices uses a review the card doesn't show (or card skips it); drop the rating award line from the demo | Pricing.tsx:101, ReviewsCard.tsx, site-config.ts:104 | Q |
| 3 | Phone field accepts "x" | ≥10 digits to advance + `inputMode="tel"` | BookingFlow.tsx:129, 449 | Q |
| 4 | Desktop nav links ~16px tall (WCAG 2.5.8 wants 24px) | `py-3` on nav links | Chrome.tsx:45 | Q |
| 5 | "Not sure" / "Need it today?" only offer Call | Add "or text us" `sms:` link | BookingFlow.tsx:414, 575 | Q |
| 6 | Vertical rating pill on the hero video is slow to read; rating already in hero line + stats | Drop it (or horizontal chip) | Hero.tsx:64 | Q |
| 7 | Mixed component language: circle arrows on carousel cards vs hex chips; booking buttons plain pills; radii md/lg/2xl | Hex chips on card arrows, `rounded-md` everywhere | ServiceCarousel.tsx:81,95, Chrome.tsx:97 | Q/B |
| 8 | Mobile price cards say nothing about what's included | ⚑ Undoes r3 #8 (blurbs hidden to shorten cards) — 1-line inclusions or a "What's included" toggle | Pricing.tsx:67 | Q |
| 9 | "Book your price" on every CTA is vague | ⚑ r1 #2 unified label (r5 #10 already changed the final submit) | site-config.ts:40 | Q |
| 10 | Hero pill ring still spins forever | ⚑ r4 #7 kept the hero pill spinning on purpose — one revolution, or static | theme.css:132 | Q |
| 11 | Scrollers pass Ribbons → Why us → Before/after → Owner before the form | ⚑ Just reordered in r5 #11 — fold Owner into Why us | page.tsx | B |

**Applied 2026-11-30 (local only):** #1–#11 (⚑ #8–#11 John OK'd). Body carries the sticky-bar padding (footer
clears the bar); Pricing quotes reviews[0], ReviewsCard shows 1–3; demo award "600+ reviews" → "Written aftercare +
warranty registration"; phone needs ≥10 digits + inputMode tel; nav links py-3 (40px); "or text us" sms: links;
vertical rating pill removed; hex chips on carousel cards + arrows, footer/map rounded-md; phone price cards show
2 lines of inclusions; CTA label "Book a time" (ctaOnline/headerCta/stickyCta); hero pill spins one lap; owner
section folded into Why us as a quote with a hex face crop (bg-size 450%, --face-x/--face-y to tune per lead photo).

Still open: r5 #12 (carousel dot counter, photo offset) [B]; r4 #10 section-opening variety [B]; r4 #11 fixed-bg scroll test [B].

Working well (both critics): price + fixed-price promise + Call above the fold; sticky Call/Book bar; Day & time
step with "I'm flexible"; deposit/area/studio-only objections answered in context; page ends on Book + Call;
proof right under prices; thorough reduced-motion + pause; focus rings, 44px targets, aria-pressed/current.
