# Session handoff

**Updated:** 2026-11-28 (Noir V2 plan approved; S0 done → S1 recon next)
**Resume mode:** pickup
**Engine:** none (freeform build — Noir V2, plan in `docs/noir-v2-plan.md`)

## Where we are
John wants the dark template rebuilt to the finish of https://www.hyerqualitydetail.com/
(HQD). The current `auto-detailing-noir` is now **V1, frozen** (sales 8.7 / design 8.3). V2 will be a
new template `auto-detailing-noir-v2` copying HQD's layouts, motion and hover effects
exactly, with OUR words, photos, logo and brand names (HQD is a real business; never copy theirs).

## What just happened (this session)
- Light templates: known critique list done (repair 0d9e91e, detailing 68d036c); not re-scored.
- Noir hex background fixed so every hexagon closes (9105224).
- Tried 2 header-button effects on noir (liquid-metal shader, teal glow pulse). John disliked
  both ("cheesy") and both were reverted; the button is the plain teal pill.
- Plan for V2 written + approved; S0 done: `templates/auto-detailing-noir/REFERENCE.md`,
  `templates/README.md` rows (V1 frozen, V2 planned), `docs/noir-v2-plan.md`.

## The exact next action
**S1 — HQD recon in Claude in Chrome** (read-only), per `docs/noir-v2-plan.md`:
screenshot every HQD homepage element at rest AND on hover (John's example: social hex icons
lift on hover), read real CSS values with javascript_tool, check 375px, and save to
`docs/reference/hqd/` + `docs/reference/hqd/SPEC.md` (one row per effect: what, timing, how
we build it). Must-pin effects: eyebrow pill with a light travelling around its border (crisp,
not glowy); button hover states; the "window" section (fixed background photo, crisp top,
faded bottom, slanted glass panel); bouncing logo (ours = original **shield** shape); 3-photo
gallery that rotates every 4 s; hex social icons lifting on hover.
Then S2 scaffold → S3 build section by section (check 21st.dev for patterns; no new npm deps
without asking John) → S4 mobile/a11y/re-score.

## Pending decisions (owner must answer)
- none for S1. Ask John before adding any npm dependency during S3.

## Decisions already made (John, 2026-11-28)
- Bouncing logo → our own faceted **shield** in accent teal (not HQD's logo).
- Keep fixed prices, booking, FAQ, before/after slider, stats bar, restyled to HQD's look.
- Photos → dark Pexels stock (lead photos later, same filenames).
- V2 = separate template folder; V1 never imported or edited.

## Last memory (embedded)
critique-loop: John improves designs in critique rounds: two read-only Sonnet critics (sales +
design/a11y/mobile) get saved Chrome screenshots + source; merge into one ranked list; he picks
scope; implement in committed groups; re-run critics to re-score. Tell him agent count + model
first; verify critic claims against code (they cite stale screenshots).
design-taste: John rejects generic "effect" add-ons (liquid metal, pulsing glow = cheesy).
He wants crisp, restrained, premium effects matched to a real reference site.

## State of the tree
Branch `main`, all committed after this handoff. No remote (local only). Active demo in src/:
`auto-detailing-noir` (V1). Dev server on :3000 belongs to another chat session.
