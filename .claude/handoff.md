# Session handoff

**Updated:** 2026-11-28 (S2 scaffold done → S3 build next)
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
S1 recon DONE (`docs/reference/hqd/SPEC.md`). S2 scaffold DONE (dee3436): `templates/auto-detailing-noir-v2/`
is a straight copy of V1 with its own config + `public/media/auto-detailing-noir-v2/`; webpack build green.
**Next: S3** — build from SPEC.md, shared pieces first: eyebrow pill (#1), buttons + hex chip (#2-4),
slanted panel/clip-paths (#11), hex art, shield logo (#14). Then header → hero → … per `docs/noir-v2-plan.md`.
To preview V2 you must run `sitebuilder demo auto-detailing-noir-v2`, which flips src/ — check first that no
other session's dev server on :3000 needs V1. Verify builds in a throwaway worktree
(junction node_modules → use `npx next build --webpack`; Turbopack refuses the junction).

## Pending decisions (owner must answer)
- none for S1. Ask John before adding any npm dependency during S3.

## Decisions already made (John, 2026-11-28)
- Gallery rotates every 4 s (HQD is 3 s; John kept 4).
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
