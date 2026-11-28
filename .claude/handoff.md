# Session handoff

**Updated:** 2026-11-28 (Noir V2: r1 all fixed; r2 scored 7.6 / 7.8)
**Resume mode:** pickup
**Engine:** none (freeform build — Noir V2, plan in `docs/noir-v2-plan.md`)

## Where we are
`templates/auto-detailing-noir-v2` (HQD-finish rebuild of the dark template) is fully built, restyled,
accessibility-checked and scored once: **sales 8.4 (V1 8.7), design 8.4 (V1 8.3)**. 9 of the 11
critique fixes are applied, then #7/#8 too — all 11 done. Next: re-score.

## What just happened (this session)
- S3 part 3 (c1037a2): pricing, booking, before/after, owner, stats, FAQ + 4 stock pages → V2 look
  (flat `--noir-card` cards, clip-hex chips, teal only). `CtaButton` takes `onClick` (renders `<button>`).
  `text-accent-grad`, `GemIcon`, old teal `#2dd4bf` deleted.
- S4 (7f1f069): focus rings never clipped (hex clip on inner spans; `.focus-inset` on carousel cards);
  reduced motion also stops scroll-behavior, JS smooth scroll, hover zoom/lift. All 4 templates tsc +
  build green.
- Critique round 1 → `docs/noir-v2-critique-r1.md` (11 items, verified against code).
- John picked "all the quick ones": #1–6, #9–11 applied (983c21f a11y, 460dab3 copy + reviews).
  One deposit story ("nothing paid online; coating/PPF 20% deposit by phone"), one CTA verb
  ("Book your price"), 3 static reviews, 44px targets, black social icons.

## The exact next action
Round 2 scored (fresh critics, 22 new shots): **sales 7.6, design 7.8**, lower than r1 (8.4 / 8.4).
No r1 fix was undone; the critics were fresh and stricter, so treat it as a new baseline.
Merged, verified list (12 items, mostly quick): `docs/noir-v2-critique-r2.md`. Ask John which to do.
Items marked ⚑ (drop "Follow along"/brands; stop the spinning pill ring + bouncing shield) clash
with his earlier choices, so they're his call.

## How to preview (works)
Throwaway worktree: `git worktree add --detach ../_noirv2-preview HEAD`, copy any uncommitted template
folder in, `cmd /c "mklink /J ..\_noirv2-preview\node_modules node_modules"`, then in it
`node cli/sitebuilder.mjs demo auto-detailing-noir-v2` + `npx next build --webpack`, serve with
`python -m http.server 3101 -d out` (sub-pages are `/services.html` etc.). Remove: `cmd /c rmdir` the
junction FIRST, then `git worktree remove --force`. For critic screenshots inject CSS that forces
`.js .reveal` visible and wait ~2 s for the stats counter, or shots come out half-faded.
Scripted `.focus()` does not trigger `:focus-visible` in the pane — use real Tab key presses.

## Pending decisions (owner must answer)
- Which r2 fixes to do (docs/noir-v2-critique-r2.md)? The ⚑ items need his yes.
- Ask John before adding any npm dependency.

## Decisions already made (John, 2026-11-28)
- Gallery rotates every 4 s. Bouncing logo = our own faceted teal shield.
- Keep fixed prices, booking, FAQ, before/after slider, stats bar (restyled).
- Photos = dark Pexels stock (lead photos later, same filenames).
- V2 = separate template folder; V1 frozen, never imported or edited.
- Header button labels unified to "Book your price" (critique r1 #2).

## Last memory (embedded)
critique-loop: John improves designs in critique rounds: two read-only Sonnet critics (sales +
design/a11y/mobile) get saved screenshots + source; merge into one ranked list; he picks scope;
implement in committed groups; re-run critics to re-score. Tell him agent count + model first;
verify critic claims against code.
design-taste: John rejects generic "effect" add-ons (liquid metal, pulsing glow = cheesy).
He wants crisp, restrained, premium effects matched to a real reference site.

## State of the tree
Branch `main`, everything committed (last code commit 460dab3). No remote (local only).
Preview worktree removed. Active demo in src/: `auto-detailing-noir` (V1).
Dev server on :3000 belongs to another chat session.
