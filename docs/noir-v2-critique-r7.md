# Noir V2 — critique round 7 (2026-11-30)

Scores: **sales 8.0** (r6 8.1) · **design 8.2** (r6 8.3). Same r3 brief word-for-word, fresh Sonnet critics,
21 new screenshots, after r6 #1–#11 (9357f97). Local only — not pushed, not deployed.

**Plateau:** r4→r7 = sales 8.0 / 7.8 / 8.1 / 8.0, design 8.0 / 8.3 / 8.3 / 8.2. Moves are inside fresh-critic
noise (±0.2), and the issues are now polish or reversals of John's calls, not conversion blockers.

Checked against the code. [Q] quick, [B] bigger, ⚑ conflicts with a John decision, ✱ per-lead fact.

| # | Issue | Fix | Files | Size |
|---|---|---|---|---|
| 1 | Footer phone + email are bare ~20px inline links; email has no affordance | `inline-block py-2.5`, underline email | Chrome.tsx:120-121 | Q |
| 2 | `section:hover` marquee pause can stay latched after a tap on touch (unverified on device) | Wrap hover-pause rules in `@media (hover:hover)` | theme.css:73-74 | Q |
| 3 | Reduced motion: ribbons freeze at translateX(0), first items half off-screen | Centre the track under reduced motion | theme.css:93, Ribbons.tsx | Q |
| 4 | 12px text on stat labels, review meta, progress labels, footer meta | 13px floor (14px review meta / stat labels) | StatsBar.tsx:73, ReviewsCard.tsx, BookingFlow.tsx:187, Chrome.tsx | Q |
| 5 | Ceramic/PPF cards show no warranty cue (only in FAQ) | ✱ "Maker's warranty, registered in your name" line on those cards | packages.ts, Pricing.tsx | Q |
| 6 | Rating shown 4× (hero, stats, pricing trust row, reviews card) | Drop the rating from the pricing trust row (keep years + indoor) | Pricing.tsx:90 | Q |
| 7 | H1 says "Premium paint protection" while the anchor price is the $129 express | "Detailing from $129 · ceramic from $899" sub-line | Hero.tsx:36-44 | Q |
| 8 | Date/time required before phone | ⚑ John made Day & time required (2026-11-30) — at most make "I'm flexible" more prominent | BookingFlow.tsx | Q |
| 9 | Phone cards' 2-line blurb truncates the differentiators | ⚑ r6 #8 just chose 2 lines — 3 short bullets per card | packages.ts, Pricing.tsx | B |
| 10 | Submit "Send my request" ≠ "Book a time" | ⚑ r5 #10 chose it | BookingFlow.tsx | Q |
| 11 | Two-tone mobile headings compete; steep heading/lede jump | One step smaller on mobile | ui.tsx SectionTitle | Q |
| 12 | Clip-path panels can clip focus rings — audit `.focus-inset` | Audit | theme.css:135 | B |

**Applied 2026-11-30 (local only):** #1–#7. Footer phone/email 40px tall + email underlined; hover-pause rules inside
`@media (hover:hover)`; reduced-motion ribbons start on-screen (margin-left 10vw+1rem); 13px floor (stats, progress,
hints, footer meta) and 14px review meta; "Maker's warranty, registered in your name" on Ceramic/PPF cards (template
copy ✱); pricing trust row = years · indoor studio · price fixed (no rating); hero line "Detailing from $129 · ceramic
from $899 · fixed prices". **Open:** ⚑ #8–#10, #11, [B] #12.

Still open: r5 #12 (carousel dot counter, photo offset); r4 #10/#11.

Working well (both critics): price + Call + rating in the first phone screen; sticky Call/Book bar; one big price
per size with the deposit rule on the card; FAQ answers deposit/timing/area/no-mobile/warranty; booking running
price + "nothing paid online" + call/text fallback; single-fire motion and complete reduced-motion coverage;
body padding now clears the sticky bar.
