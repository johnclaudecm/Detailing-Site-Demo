# Session handoff

**Updated:** 2026-11-28 (P7 done → light-template fixes next)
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
P7 (noir) is DONE — final scores sales 8.7, design 8.3 (rounds 1–6, commits 494f9f0…c92a9f9).
John picked NEXT: **light-template critique fixes** (`templates/auto-detailing/` 6.5/10,
`templates/auto-repair/` 5/10). Start: `demo auto-detailing` (CLI), capture fresh screenshots,
then run the 2 Sonnet critics on BOTH light templates (tell John: 2 agents, Sonnet) — or skip
straight to the known list below if he prefers. Implement in committed groups; build all 3.
Known list (from the first critique): detailing — review strip, slimmer hero, booking clarity;
repair — hide empty Gallery, get shop photos, cut the repeated "$10".
Port what worked in noir (separate code — never share files with noir):
- one packages data file used by Pricing + BookingFlow (prices can't disagree)
- booking slots from site.hours per weekday + past times hidden today, min=today
- running price line, 'Not sure' → call link, per-card Book buttons
- text-balance headlines, StatsBar rAF clamp (Math.max(0, …)) if it counts up
Screenshot method + critic briefing: see memory `critique-loop`.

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
