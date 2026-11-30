# Noir V2 — critique round 5 (2026-11-30)

Scores: **sales 7.8** (r4 8.0) · **design 8.3** (r4 8.0). Same r3 brief word-for-word (only the screenshot
folder changed), fresh Sonnet critics, 21 new screenshots (12 × 1440, 9 × 375), after r4 #1–#8 (5a635e0, 5dc6dc2).
Sales −0.2 is inside fresh-critic noise (memory: ±0.2–0.8 with no regression); its issues are new asks,
not regressions from r4. Not pushed / not deployed (John: ship only when he says done).

Checked against the code. [Q] quick, [B] bigger, ⚑ conflicts with an earlier John decision, ✱ per-lead fact.

| # | Issue | Fix | Files | Size |
|---|---|---|---|---|
| 1 | Contact step still shows email + 3-row notes box before Send — pushes the button down on phones | Fold email + notes behind "+ Add a note or email" | BookingFlow.tsx:454-477 | Q |
| 2 | "Text within 15 minutes" has no hours caveat (r4 #9 still open) | "within 15 minutes during studio hours" | BookingFlow.tsx:149,427 | Q |
| 3 | Deposit "taken by phone" stacks a call on an online booking; cards don't say how it's paid | ✱ "We text a secure deposit link" (if the lead does that) | page.tsx:25, BookingFlow.tsx:160 | Q |
| 4 | Studio-only isn't stated; Mississauga listed with no travel note | FAQ/area line "Studio only — no mobile service" ✱ | page.tsx:37, 221 | Q |
| 5 | Proof before prices is one quote; warranty length not shown | Trust row under price cards (rating · years · indoor studio); warranty ✱ | Pricing.tsx | Q |
| 6 | Micro-type: 12px uppercase CTA labels / size switch on phones (r4 #12) | `text-[13px]` on CTA + size-switch labels; footer monogram 10px → 12px | ui.tsx:86, Pricing.tsx:38, Chrome.tsx:22 | Q |
| 7 | slate-300 body copy in cards reads dim (passes AA) | slate-200 inside cards (pricing note, FAQ answers) | Pricing.tsx:67,74, page.tsx:262 | Q |
| 8 | Ribbons can't be paused by touch (hover only); hero pause button does stop them | Slower on phones (~45s) | Ribbons.tsx / theme.css | Q |
| 9 | Ribbon band 256px tall on desktop right after pricing | `sm:h-48` | Ribbons.tsx:32 | Q |
| 10 | "Book your price" used for every CTA incl. final submit | ⚑ (r1 #2 unified label) — at least make the final submit "Send my request" | site-config.ts:40, BookingFlow.tsx:553 | Q |
| 11 | Long page; before/after + owner come after the booking form | ⚑ Move them above booking, drop the area CTA pair | page.tsx | B |
| 12 | 7 carousel dots on phones; `window-bg` 100px fixed photo offset | Counter "2 / 7" on phones; photo position as a CSS var | ServiceCarousel.tsx, theme.css:146 | B |

Critic claim corrected: "motion toggle only in the footer" — the hero pause button also pauses all page motion
(theme.css:69, HeroVideo.tsx). Touch users still can't hover-pause the ribbons (#8 stands).

**Applied 2026-11-30 (local only):** #1–#9. Plus John: Day & time is a REQUIRED step again — Package → Size → Day & time ("I'm flexible" counts) → Contact (send) → optional Add-ons; price-card Book jumps to Day & time. Footer logo monogram left at 10px (inside the 36px shield, decorative). ⚑ #10, #11 (John OK'd): final submit = "Send my request" (other CTAs keep "Book your price"); before/after + owner now above booking; area CTA pair dropped (closing band repeats it). **Open:** [B] #12.

Still open from r4: #10 section-opening variety [B], #11 fixed-bg scroll test [B].

Working well (both critics): price + call + rating above the fold; one size switch, one big price, per-card
Book that jumps to name + phone; 3-step booking with optional extras; sticky Call/Book bar; FAQ covers deposit,
timing, cancellation; consistent pill/hex/card language; thorough reduced-motion + focus + 44px targets.
