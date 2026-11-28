# Noir V2 — critique round 2 (2026-11-28)

Scores: **sales 7.6** (r1 8.4, V1 8.7) · **design 7.8** (r1 8.4). Two fresh Sonnet critics, 22 new
screenshots (12 × 1440, 10 × 375; reveals forced visible), after all 11 r1 fixes (commit 0667e98).

Why lower: fresh critics with no r1 baseline, a stricter brief (max 6 issues each), and they dug into
things r1 didn't (booking step order, ARIA radio pattern, glass contrast). No r1 fix was undone. The
scores are not directly comparable round to round. Treat them as a new baseline.

Every item below was checked against the code. [Q] = quick, [B] = bigger. ⚑ = conflicts with an
earlier John decision, so it's his call.

| # | Issue | Fix | Files | Size |
|---|---|---|---|---|
| 1 | Booking makes you pick date + time (step 4) before name/phone; add-ons is an extra step | Add a "Flexible — call me with the next opening" time option so date/time aren't required | BookingFlow.tsx:124 | Q |
| 2 | Hero "Book your price" goes to `#packages` (Hero.tsx:36); other labels: "Book your fixed price" (sticky), "Book my price" (form) | Hero → "See prices"; one booking label everywhere else | Hero.tsx, site-config.ts, page.tsx | Q |
| 3 | Page is long after the booking form; brands marquee + "Follow along" (now photo-less, mostly empty) add nothing to bookings | ⚑ Drop "Follow along" (SPEC #16) and/or brands; keep icons in footer | page.tsx | Q |
| 4 | Deposit / "nothing paid online" said 5–7 times | Keep on price cards + one FAQ + booking summary; cut the rest | Pricing.tsx, page.tsx, BookingFlow.tsx | Q |
| 5 | Carousel has no $129 Express card; "In Ceramic, from $899" reads awkward | Add Express card (From $129); paint-correction caption → "With ceramic, from $899" or drop the price | ServiceCarousel.tsx | Q |
| 6 | No warranty / aftercare answer for coating or PPF | Add one FAQ entry | page.tsx | Q |
| 7 | Glass panels `rgba(52,52,52,.55)` + 6px blur — text contrast depends on the photo (leads' photos vary) | Alpha ~.78 or a dark underlay | theme.css:106 | Q |
| 8 | Size switch uses `role="radio"` with no arrow keys / roving tabindex | `aria-pressed` buttons in `role="group"` | Pricing.tsx:31-36 | Q |
| 9 | Always-on motion: ~10 eyebrow pills spin a border forever; service-area shield bounces forever | ⚑ Animate the pill ring once on reveal; static shield (John chose the bouncing shield) | theme.css:128, page.tsx | Q |
| 10 | Mobile: two 176px ribbon bands = dead space | `h-28` below `sm` | Ribbons.tsx:32 | Q |
| 11 | 11px Michroma labels hard to read (pill, small CTA, carousel, footer heads) | 12px floor | ui.tsx, ServiceCarousel.tsx, Chrome.tsx | Q |
| 12 | Hero h1 at lg (2.75rem) barely outranks section h2s (2.25rem) | `lg:text-5xl`, check wrap at 46% column | Hero.tsx:32 | Q |

**Applied 2026-11-28 (d869f53 sales, 98891e1 design):** #1, #2, #4, #5, #6, #7, #8, #10, #11.
**Tried and undone:** #12. At `lg:text-5xl` the hero headline runs into the slanted video at 1440px.
**Left for John (⚑):** #3 (drop Follow along / brands), #9 (stop pill ring + bouncing shield).

Minor: MobileMenu doesn't return focus on Escape or trap focus.

Already working (both critics): price + rating in the first screen; sticky call/book bar; pricing
size switch with "Most popular"; price buttons preselect booking; 44px targets; reduced-motion
coverage incl. a pause toggle; consistent CTA/chip language and focus rings; native `<details>` FAQ.
