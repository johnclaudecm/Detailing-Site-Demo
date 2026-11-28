# Session handoff

**Updated:** 2026-11-28 (light-template known list done → re-score next)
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
- Round-2 critics re-scored; round-3 list merged## The exact next action
Light-template known list is DONE (commits 0d9e91e repair, 68d036c detailing — details in
HANDOFF.md). Next: re-run the 2 Sonnet critics on `auto-detailing` and `auto-repair` to
re-score (tell John: 2 agents, Sonnet). Still open for repair: shop photos (no stock library
yet) and a review strip like detailing's. Then P8 TeamLeadHub import or first real lead.
Screenshot method + critic briefing: see memory `critique-loop`.

ue-loop`.

## Pending decisions (owner must answer)
- Real owner portrait + own before/after photos come per lead (stock owner shot reads as "team").
- Repair shop photos: stock library or wait for a lead's own photos?
- P8 TeamLeadHub import still parked.

## Last memory (embedded)
critique-loop: John improves designs in critique rounds — two read-only Sonnet critics (sales +
design/a11y/mobile) fed saved Chrome screenshots + source; merge into one ranked list; he picks
scope; implement in committed groups; re-run critics to re-score. Tell him agent count + model
first; verify critic claims against code (they cite stale screenshots).

## State of the tree
Branch `main`, clean, all committed (latest `0e6bc79`). No remote (local only — John's choice).
Active demo in src/: `auto-detailing`. Dev server `npm run dev` on :3000 and static `out/`
server (`.claude/launch.json` "out") on :4173 may still be running.
