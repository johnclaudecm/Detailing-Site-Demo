# Session handoff

**Updated:** 2026-11-28 ~19:00 (Noir V2: r3 quick fixes applied; session closed)
**Resume mode:** pickup
**Engine:** none (freeform build — Noir V2, plan in `docs/noir-v2-plan.md`)

## Where we are
`templates/auto-detailing-noir-v2` is fully built and through 3 critique rounds. Latest scores
(r3): **sales 7.8, design 7.9** (V1 sales 8.7). r3's 7 quick fixes are applied but not yet re-scored.
Scores dropped r1→r2 (8.4/8.4 → 7.6/7.8) because fresh, stricter critics. Since r2 the critic brief
has been kept identical, so r2→r3 compare fairly.

## What just happened (this session, 2026-11-28)
- r1 #7/#8 (0667e98): Pricing right after the services carousel; carousel cards show "From $X" /
  "$X add-on" from `packages.ts` (now also owns `ADDONS`) → `#packages`; social photo tiles dropped;
  Book+Call pair only on hero + service area; 2nd `<Ribbons decorative/>` aria-hidden.
- Round 2 scored 7.6 / 7.8 → `docs/noir-v2-critique-r2.md`. Applied all but ⚑: d869f53 (sales:
  "I'm flexible" booking time, hero "See prices", one "Book your price" label, deposit copy trimmed,
  Express card, warranty FAQ), 98891e1 (design: glass .78, size switch aria-pressed, 12px floor,
  ribbons h-32 on phones). r2 #12 (bigger hero H1) undone: it ran into the slanted video at 1440px.
- Round 3 scored 7.8 / 7.9 → `docs/noir-v2-critique-r3.md`. Applied the 7 quick ones: 8c23194, 5bc3014.

## The exact next action
Round 3 scored sales 7.8 / design 7.9 (V1 sales 8.7). John picked "the 7 quick ones", all applied:
8c23194 (hero price line under the H1, first review under the pricing grid, deposit "refundable 48 h
ahead" on cards + FAQ, repeated trust line cut) and 5bc3014 (12px hero rating, ribbons sm:h-64,
text-sm carousel labels + stronger gradient).
Open in `docs/noir-v2-critique-r3.md`: #8 shorter price cards on phones [B], #9 quick booking path
(phone earlier) [B], ⚑ #10 always-on motion, ⚑ #11 drop social/brands. Ask John: those, or re-score.
Default deposit-refund rule is template copy, NOT per lead. Make it a populate field before a real deploy.

## How to preview (works)
Throwaway worktree: `git worktree add --detach ../_noirv2-preview HEAD`, copy any uncommitted template
folder in, `cmd /c "mklink /J ..\_noirv2-preview\node_modules node_modules"`, then in it
`node cli/sitebuilder.mjs demo auto-detailing-noir-v2` + `npx next build --webpack`, serve with
`python -m http.server 3101 -d out` (sub-pages are `/services.html` etc.). Remove: `cmd /c rmdir` the
junction FIRST, then `git worktree remove --force`. For critic screenshots inject CSS that forces
`.js .reveal` visible and wait ~2 s for the stats counter, or shots come out half-faded.
Scripted `.focus()` does not trigger `:focus-visible` in the pane — use real Tab key presses.

## Pending decisions (owner must answer)
- r3 #8/#9 (bigger), ⚑ #10/#11, or re-score? Deposit rule per lead: populate field?
- Ask John before adding any npm dependency.

## Decisions already made (John, 2026-11-28)
- Gallery rotates every 4 s. Bouncing logo = our own faceted teal shield.
- Keep fixed prices, booking, FAQ, before/after slider, stats bar (restyled).
- Photos = dark Pexels stock (lead photos later, same filenames).
- V2 = separate template folder; V1 frozen, never imported or edited.
- Header button labels unified to "Book your price" (critique r1 #2).

## Last memory (embedded)
critique-loop: two read-only Sonnet critics (sales + design/a11y/mobile) get fresh screenshots
(built-in pane, reveals forced visible) + source; merge into one verified, ranked list; John picks
scope; implement in committed groups; re-run to re-score. Tell him agent count + model first.
Keep the critic brief word-for-word identical between rounds — a changed brief moved scores
0.6–0.8 with no regression (r1→r2). The current brief is in this session's r2/r3 prompts
(score X.X, ≤6 issues with file:line + [Q]/[B], ≤4 working-well, <450 words).
design-taste: crisp, restrained, reference-matched effects; liquid metal / pulsing glow = cheesy.

## State of the tree
Branch `main`, pushed to origin (private GitHub). Vercel project `detailing-demo` = Noir V2 demo.
Preview worktree removed; no servers running. Active demo in src/: `auto-detailing-noir` (V1).
