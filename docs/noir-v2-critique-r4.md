# Noir V2 — critique round 4 (2026-11-30)

Scores: **sales 8.0** (r3 7.8) · **design 8.0** (r3 7.9). Same r3 brief word-for-word (only the screenshot
folder changed), fresh Sonnet critics, 21 new screenshots (12 × 1440, 9 × 375), after r3 #8/#9 (3dbc1e8).
V1 sales was 8.7.

Every item was checked against the code. [Q] = quick, [B] = bigger. ⚑ = conflicts with an earlier John
decision (his call). ✱ = needs a real business fact from each lead.

| # | Issue | Fix | Files | Size |
|---|---|---|---|---|
| 1 | Hero says "From $129" (Express, Coupe) but the size switch defaults to Sedan/SUV, so Express reads $159 | Default the switch to the entry size, or "From $129 (coupe)" | Pricing.tsx:11, Hero.tsx:36 | Q |
| 2 | Ribbons never pause on hover: `section:hover > div > .marquee-*` is one level too shallow for Ribbons | Add `marquee-pausable` to the ribbon tracks (or drop the `>`s) | theme.css:73, Ribbons.tsx | Q |
| 3 | Carousel cards read their name twice to screen readers (img alt = visible label inside the same link) | `alt=""` | ServiceCarousel.tsx:67 | Q |
| 4 | Sticky bar / header / other `#book` CTAs start at step 1 of 5; the quick path is really 3 | Show 3 dots + "optional extras", and/or make the sticky bar open the package step pre-sized | BookingFlow.tsx:53,178 | Q/B |
| 5 | "Optional: add extras…" button is low-contrast and wordy | Shorter label, stronger border | BookingFlow.tsx:556 | Q |
| 6 | Page ends on the social section + decorative ribbons, no CTA | ⚑ Move social icons into the footer; end on FAQ + Book/Call band (same as r2 #3 / r3 #11) | page.tsx:319 | Q |
| 7 | Always-on motion: shield bounces forever, ~8 pill rings spin forever | ⚑ Bounce once on reveal; static rings except the hero pill (same as r3 #10) | theme.css:111-162, page.tsx:291 | Q |
| 8 | Long page; rating/area/address repeat; awards + brands each add a section | ⚑ Merge awards into reviews or area; drop brands marquee | page.tsx:194,241,257 | B |
| 9 | Thin objections for non-deposit jobs; "text within 15 minutes" is unconditional | ✱ Re-do guarantee line per lead; add "during studio hours" to the 15-min promise | BookingFlow.tsx:149,426 | Q |
| 10 | Every section opens with the same pill + Michroma h2 — metronomic | Drop the pill on FAQ/social; vary one title scale | ui.tsx:127, page.tsx | B |
| 11 | `background-attachment: fixed` under clip-path + backdrop-filter may jank on scroll | Test on a mid-range laptop; sticky pseudo-element if it stutters | theme.css:141 | B |
| 12 | 12px pill text and mobile footer meta are at the floor | 13px | ui.tsx:58, Chrome.tsx:139 | Q |

**Applied 2026-11-30:** #1–#5 (entry size default, ribbon hover-pause, carousel alt="", 3 progress dots + "Optional ·" label, clearer extras button). ⚑ #6–#8 (John OK'd): social section + closing ribbons → "Ready when you are" Book/Call band (icons already in footer); only the hero pill ring spins, shield bounces once on reveal; awards → Why-us checklist + Google link, recognition window + brands strip removed (`brands` key kept for shape parity, unused in V2). Desktop page 10,310 → 8,988 px. **Open:** ✱ #9, [B] #10–#12.

Working well (both critics): offer + price + call + rating in the first phone screen; sticky call/book bar;
one big price per size, deposit line on every card, prices from one source; booking running price + deposit
summary + "nothing paid online"; focus-visible system, 44px targets, reduced-motion coverage; distinctive
hex + ribbon identity without glow gimmicks.
