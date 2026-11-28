# Noir V2 — critique round 1 (2026-11-28)

Scores: **sales 8.4** (V1 8.7) · **design 8.4** (V1 8.3). Two Sonnet critics, fresh screenshots
(1440 + 375, reveals frozen visible). Every item below was checked against the code.

Merged list, highest impact first. [Q] = quick, [B] = bigger.

| # | Issue | Fix | Files | Size |
|---|---|---|---|---|
| 1 | "No payment today" (FAQ, booking subtitle, summary, success) vs "20% deposit holds your slot" (pricing) — reads as a trust break | One line everywhere: "No payment online. Coating/PPF: 20% deposit taken by phone, off your invoice." | page.tsx, BookingFlow.tsx, Pricing.tsx | Q |
| 2 | 5 labels for one action; header says "Get a quote" but the flow gives a fixed price | One verb for header/hero/sticky, e.g. "Book your price" | site-config.ts | Q |
| 3 | Social hex icons: white on teal = 2.02:1 (needs 3:1), target 35×30px; links are `#` | Black icon, 44px link around the hex | components/ui.tsx | Q |
| 4 | Tap targets under 44px: header CTA (~42px), footer links (~36px), carousel + review dots (28–36px wide) | sm CTA py-1.5, footer links min-h-11, dots w-11 | ui.tsx, Chrome.tsx, ServiceCarousel.tsx, ReviewsCard.tsx | Q |
| 5 | Desktop hero: rating only in the vertical side pill (inline stars are `lg:hidden`); pill's aria-label on a plain div | Show stars + 4.9 + review count inline on all sizes; role="img" on the pill | Hero.tsx | Q |
| 6 | Reviews rotate one at a time (skimmers read one); card is still V1 style (rounded-2xl, shadow, translucent inners) | 3 static reviews (grid / swipe row), flat V2 card | ReviewsCard.tsx, page.tsx | Q/B |
| 7 | First price is ~4 screens down; carousel cards go to /services with no prices | Move Pricing right after services; "from $X" on cards → #packages | page.tsx, ServiceCarousel.tsx | B |
| 8 | Repetition: same photos in carousel/recognition/social; 4 panels end in the same Book+Call pair; second Ribbons re-reads its sr-only list | Drop or re-source social tiles; Book+Call on 2 panels; aria-hidden 2nd ribbons | page.tsx, Ribbons.tsx | B |
| 9 | Recognition awards can't be checked; "since 2015" copy repeated in why-us | Link to Google profile; cut the duplicate line | page.tsx | Q |
| 10 | Booking has no low-commitment exit; FAQ "Do I need an appointment?" doesn't say yes/no | "Rather call?" link beside Next; answer the question first | BookingFlow.tsx, page.tsx | Q |
| 11 | Section padding uneven (services pb-4, FAQ pt-8 under a slant edge, social pt-8) | Standard py-20 sm:py-24 | page.tsx | Q |

**Applied 2026-11-28 (983c21f, 460dab3):** #1, #2, #3, #4, #5, #6, #9, #10, #11 (all quick ones).
**Applied later the same day:** #7 (Pricing straight after services; carousel cards show "From $X" / "$X add-on" from `packages.ts` and link to `#packages`) and #8 (social photo tiles dropped; Book+Call pair only on hero + service area; 2nd `<Ribbons decorative/>` is aria-hidden). All 11 done; next = re-score.
Not fixed on purpose: desktop header nav text links are 16px tall (mouse-only; phones use the menu).

Already working (both critics): SPEC effect fidelity; fixed-price cards + booking share one
`packages.ts`; mobile hero + sticky call bar; text contrast (slate-300 on card 10.9:1).
