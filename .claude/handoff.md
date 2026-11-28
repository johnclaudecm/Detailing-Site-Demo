# Session handoff

**Updated:** 2026-11-28 (round 4 done)
**Resume mode:** pickup
**Engine:** none (freeform build — noir template critique rounds)

## Where we are
New dark template `templates/auto-detailing-noir/` (Hyer-Quality-inspired) is built, has dark
Pexels media, and has been through 2 critique rounds. Scores: sales 7.5 → **8.2**, design
6.5 → **7.2**. John approved **round 3**; nothing for round 3 is written yet. Tree is clean.

## What just happened (this session)
- Light detailing: real BMW before/after pair + drag-anywhere slider; ping-pong hero video.
- Named templates (folder = name, config `niche` = exclusivity), CLI `templates` / `demo <name>`,
  layout = switch spot 6; built `auto-detailing-noir` with crossed CSS ribbons, hex grid, etc.
- Dark Pexels media for noir (IDs in `public/media/auto-detailing-noir/CREDITS.md`).
- Count-up stats bar under the hero.
- Round-1 fixes in 3 committed groups (conversion · a11y/readability · layout), owner strip
  (`site.owner` on every config + populate), size-switch pricing, focus rings, MobileMenu, HeroVideo.
- Round-2 critics re-scored; round-3 list merged (below).

## The exact next action
Round 3 is DONE (commits 11d4b7f, (group 3), e2ba464): shared `components/packages.ts`, per-card
Book buttons (`noir:book` event → booking step 3), booking moved right after Pricing, text-balance
headlines, hero pause button pauses ALL motion (`html.motion-paused`), horizontal rating chip,
awards "Award — Issuer Year", Reveal no above-fold flash. tsc + build green for all 3 templates.
Skipped as already-present: reviews centering (grid is items-center), price block mt-auto.
NEXT: re-run the two Sonnet critics on noir to re-score (needs John's OK — 2 agents, Sonnet).
Not verified: stats count-up (pane was hidden → rAF paused; StatsBar untouched).

## Round 4 DONE (scores before it: sales 8.5, design 7.8)
All of A–D built in one commit (mobile header/booking rows/CTAs, date rules + Sunday closed,
'Not sure' call link, hero price anchor + hours, page-wide motion switch in `components/motion.tsx`
(hero + footer, localStorage), FAQ exclusive accordion, slate-200 on hex, 6 dated reviews).
Reviews now accept optional `service`/`date` (all 3 configs' types widened; lead template documents).
Verified in browser: Sunday refused, min=today, unsure→call link, motion persists across reload,
375px no overflow. Build green ×3.
NEXT: optional round-5 re-score (2 Sonnet critics), or move on (light templates / P8 / first lead).
Still parked: real lead delivery (booking backend) — owner decision.

## Round 6 list (round 5 scores: sales 8.5 → 8.7, design 7.8 → 8.3) — awaiting John's pick
E. Real slots (BookingFlow.tsx SLOTS): filter by weekday from site.hours (Sat opens 9 → no 8 AM),
   hide past slots when date = today; "Preferred drop-off time" for deposit packages; running
   "Your price: $X + HST" line from step 2 on (deposit when it applies); "Need it today? Call" in step 4.
F. Desktop scale: hero h1 lg:text-6xl, tagline lg:text-xl, price/hours lg:text-base, lg:max-w-2xl;
   pricing titles min-h so PPF's 2-line title doesn't drop its price row.
G. Polish: sticky-bar 📞 → SVG; pause button inline with the hours line on phones; inactive
   booking step circles slate-400 → bg-white/15 text-slate-200; footer © slate-300; marquee ⬢
   separators; "Not sure" skips the size step; insured/warranty line beside pricing/booking CTA.
Stale: radios already accent-coloured; sticky-bar number "clipped" = Next dev badge overlap.

## Pending decisions (owner must answer)
- Real owner portrait + own before/after photos come per lead (stock owner shot reads as "team").
- Light templates' critique fixes (detailing 6.5, repair 5) still parked — John's call when.
- P8 TeamLeadHub import still parked.

## Last memory (embedded)
critique-loop: John improves designs in critique rounds — two read-only Sonnet critics (sales +
design/a11y/mobile) fed saved Chrome screenshots + source; merge into one ranked list; he picks
scope; implement in committed groups; re-run critics to re-score. Tell him agent count + model
first; verify critic claims against code (they cite stale screenshots).

## State of the tree
Branch `main`, clean, all committed (latest `0e6bc79`). No remote (local only — John's choice).
Active demo in src/: `auto-detailing-noir`. Dev server `npm run dev` on :3000 and static `out/`
server (`.claude/launch.json` "out") on :4173 may still be running.
