# Noir V2 — critique round 3 (2026-11-28)

Scores: **sales 7.8** (r2 7.6) · **design 7.9** (r2 7.8). Same brief as r2, fresh Sonnet critics,
21 new screenshots (12 × 1440, 9 × 375), after r2 fixes d869f53 + 98891e1. V1 sales was 8.7.

Every item below was checked against the code. [Q] = quick, [B] = bigger. ⚑ = conflicts with an
earlier John decision, so it's his call. ✱ = needs a real business fact from each lead.

| # | Issue | Fix | Files | Size |
|---|---|---|---|---|
| 1 | Hero headline is generic; "From $129 · fixed price" is 14px grey under the tagline | Price into the eyebrow or H1 ("Fixed-price ceramic, PPF & detailing — from $129"); bigger price line | Hero.tsx:40-45, site-config.ts | Q |
| 2 | Same trust line ("certified · insured · indoor · fixed price") 4×; area list 3× | Cut the booking footer line (page.tsx:134); trim recognition copy | page.tsx | Q |
| 3 | Deposit has no cancel / reschedule answer on a $899+ job | ✱ Add a policy line ("refundable up to 48 h before drop-off") to FAQ + card. Needs a populate field or a safe default | page.tsx, Pricing.tsx:74 | Q |
| 4 | No named review near the prices | One short review line under the pricing grid (from `site.reviews[0]`) | Pricing.tsx | Q |
| 5 | Rating label in the hero side pill is 10px on video | `text-xs` + darker backing | Hero.tsx:67 | Q |
| 6 | Ribbons band is 288px tall on desktop; reads as an empty interstitial | `sm:h-56` | Ribbons.tsx:32 | Q |
| 7 | Carousel labels 12px Michroma over photos; gradient only at the bottom | `text-sm` label, gradient `via-black/30` | ServiceCarousel.tsx:78 | Q |
| 8 | Pricing sits after the carousel; 4 stacked cards are tall on a phone | Shorter blurbs on mobile, or a 2-up layout. (Moving Pricing above the carousel would undo r1 #7) | Pricing.tsx, page.tsx | B |
| 9 | Booking still collects phone at step 5; header/sticky CTAs start at step 1 | Quick path: package + size → name + phone; time/add-ons optional | BookingFlow.tsx | B |
| 10 | Always-on motion: pill ring spins forever (~10 pills); shield bounces forever | ⚑ Same as r2 #9: spin once on reveal; static shield | theme.css:128, page.tsx:295 | Q |
| 11 | Social section + brands strip add length, no bookings | ⚑ Same as r2 #3 | page.tsx | Q |

**Applied 2026-11-28 (8c23194 sales, 5bc3014 design):** #1–#7 (all quick ones). #3 uses a default rule
("refundable if moved/cancelled 48 h before drop-off") on the cards + FAQ. Swap it for each lead's real policy.
**Applied 2026-11-30:** #8 (blurb hidden <sm, tighter card) + #9 (steps Package → Size → Contact (send here) → optional Add-ons → optional Time; price-card Book jumps to Contact). **Open:** ⚑ #10, #11.

Checked and partly wrong: "motion pause only reachable from the hero". The footer also has a
"Pause page motion" button. A control near the ribbons would still help, but it's minor.

Already working (both critics): price + rating + call in the first screen; sticky call/book bar;
size switch gives one big price per card and "Book X" preselects; "I'm flexible" time option;
running price with HST; reduced-motion coverage; 44px targets; aria-pressed group; FAQ covers
timing, warranty, area.
