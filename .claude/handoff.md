# Handoff

**Updated:** 2026-12-09 (end of day)
**Resume mode:** pickup
**Engine:** none (freeform /pro-site review loop, finished)

## Where we are
The HVAC demo **Limestone Heating & Cooling** (`basic/hvac-kingston-v3/`) is LOCKED by John.
Git tag `hvac-kingston-v3-locked`, pushed to GitHub (origin/main) with the tag. Not deployed anywhere.

## What just happened (this session)
- Service-area map: Leaflet 1.9.4 (vendored) + OpenStreetMap tiles, dashed outline traced to the shoreline,
  Wolfe Island separate, "Open in Google Maps" button.
- Hero quote box: name / service / note, "Text us" opens an SMS to the shop, "Call" is tel:. Styled dropdown
  (appearance: base-select), native picker on Safari/iPhone.
- Grey filters removed from all photos. John kept the current tech hero photo (said don't change it).
- Stat cards compacted (4 across desktop, 2x2 phones).
- slop-check 0 FAIL / 1 WARN; accent is at the limit (8 rules), one more --accent rule = FAIL.
- HANDOFF.md, docs/FINGERPRINTS.md, sites-we-made memory updated; lock tag added.

## The exact next action
Ask John what's next: deploy Limestone (Vercel, or GHL export via `scripts/ghl-export.mjs`), or start the next site.

## Pending decisions (owner must answer)
- Whether / where to deploy Limestone (nothing deployed; memory rule: deploy only when John says).

## Last memory (embedded)
11. **basic/hvac-kingston-v3** — Limestone round 2, /pro-site v2 (2026-12-09, Opus, 2 Sonnet research agents). Master on.energy (John picked). Off-black + pilot-flame blue #9FE3FF (was yellow-green #D7F23C until a20b3ae), Archivo 300 + IBM Plex Mono. Tile nav, tech photo under a screen-blended Pexels snowfall video, drifting recent-jobs photo row (blue band removed), pinned 4-step visit sequence (photo crossfade), 3 Google review cards with stock portraits + gold stars (4.9 demo rating), emergency-check tool, hero quote box (texts/calls the shop, styled dropdown), full-colour photos (grey filters dropped; John kept the tech hero photo), compact 4-across stat cards, Find us map = Leaflet + OSM service area (dashed outline clipped to the shoreline, Wolfe Island separate), compact dark footer. slop-check 0 FAIL / 1 WARN. **LOCKED by John 2026-12-09, tag `hvac-kingston-v3-locked`.** Local only, not pushed or deployed.

## State of the tree
- Branch main, everything this session made is committed and pushed.
- Untracked `basic/hvac-kingston/reference/raw/` is NOT this session's; left alone, not committed.
- Preview: `.claude/launch.json` entry "v3" (port 4187).
