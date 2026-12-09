# Handoff

**Updated:** 2026-12-09 18:31 (local)
**Resume mode:** pickup
**Engine:** none (freeform build): /basic-site run, paused at Step 8 (John's review)

## Where we are
Fresh Opus /basic-site run for a Kingston, ON HVAC demo is built and committed (cb1c52f, local only).
Site: `basic/hvac-kingston/` (index.html, styles.css, main.js, images/, reference/).
John's verdict: "it looks pretty good". He has not yet listed specific fixes.

## What just happened (this session)
- Demo shop invented: **Limestone Heating & Cooling**, 1146 Princess St, Kingston ON K7M 3E1, (613) 555-0147 (demo),
  Mon–Fri 7:30–6, Sat 8–2, Sun closed, emergency 24/7. Serves Kingston, Amherstview, Bath, Odessa, Sydenham,
  Inverary, Gananoque, Wolfe Island, Napanee.
- Look: light editorial. Limestone #EDE8DF, ink #161A1C, harbour green #1D403C, brass #C29545 (stars only).
  Fonts Schibsted Grotesk + Instrument Serif italic accents. No cobalt/orange, no Bricolage/DM Sans.
- Hero (scroll-driven only): snowy house; a window frame opens via clip-path into the warm radiator room;
  readout counts −24° → 21°; gauge tick moves. Reduced motion = static.
- Sections: utility bar, header (turns solid after hero), hero, proof strip, services index (sticky photo swaps
  on desktop), green statement band (heat pumps/rebates), reviews (one big quote, 01|04 + square arrows),
  hours table (today highlighted) + areas + Google Maps iframe, big CTA, footer, mobile call bar.
- 65 `data-field` attributes. Phone links use `data-field="phone-href"`.
- Agents used: 1 Sonnet research, 2 Haiku (photos, slice sort). Refs: hero johnpawson.com, services kinfolk.com,
  reviews vitsoe.com, hours mjolk.ca, footer studioilse.com → `basic/hvac-kingston/reference/REFERENCE.md`.
- Photos: 7 Pexels, credits in `basic/hvac-kingston/images/CREDITS.md`.
- Step 7 check passed: no overflow at 375, no console errors. Fixed "Call(613)" spacing + mobile gauge/frame clash.
- `.claude/launch.json` "basic" entry now serves `basic/hvac-kingston` (port 4180).
- Usage row "Opus, Kingston fresh run" added to `docs/basic-site-usage.md` (~1.69M effective).

## The exact next action
Ask John for his Step 8 review list (anything that feels off). Fix all of it in one batch, one commit.
Then Step 9 polish grading (typography · colour · hierarchy · animation · mobile · copy, 1–10 each).

## Pending decisions (owner must answer)
- Step 8: John's specific fix list (none given yet: only "looks pretty good").
- Step 10: ledger update (Used lines for johnpawson / kinfolk / vitsoe / mjolk / studioilse, HVAC, 2026-12-09).
  Deferred until after review, per John's instruction. Not done.
- Whether this becomes a template / gets deployed: never deploy without John's say-so.

## Last memory (embedded)
sites-we-made #9: **basic/hvac-kingston**: Limestone Heating & Cooling (Kingston ON demo). Light editorial:
limestone + ink + harbour green, brass stars; Schibsted Grotesk + Instrument Serif italic. Scroll hero window
reveal −24°→21°. Opus /basic-site 2026-12-09, commit cb1c52f, local only. John: "looks pretty good", the first
HVAC build he liked. Step 8 / 9 / 10 still open.
Design taste: crisp, reference-matched effects; scroll-driven only; no cursor effects, pulsing glow, liquid metal.

## State of the tree
- Branch `main`. Site committed in cb1c52f. Handoff files committed separately.
- Untracked on purpose: `basic/hvac-kingston/reference/raw/` (~13 MB raw screenshot slices; earlier runs
  didn't commit raw either).
- Nothing pushed. No deploy.
