# SPEC: master = on.energy (Awwwards SOTD, recon 2026-12-09, Chrome @1440 css / 1920 render)

Master values were measured at a 1920 render (rem = 10px). Our sizes below are scaled to a 1440 design (x0.75).
No libraries on the master (no GSAP/Lenis): custom scroll JS + CSS. Mobile recon skipped (Chrome window would
not resize below desktop); mobile is our own stacking.
Crops: 01 intro band · 02-03 sticky sequence · 04 features grid · 05 testimonials · 06 expertise · 07 perf video
· 08 stat cards · 09 expertise hover · 10 footer · 11 hero (2nd frame).

| # | Master section | What it does / measured | Timing | Our build (vanilla) |
|---|---|---|---|---|
| 0 | Nav | Logo = solid accent square. Each nav item its own tile: ~#2b2b2b @80%, radius 8px, h 37px, 12px text + chevron. CTA tile in accent, black 12px/600 text, `transition: background-color .3s, color .3s`. Tiles go accent-tinted over the accent band. | .3s colour | Fixed header of tiles, 14px text. Over the accent band (`.on-accent`, scroll check) the tiles stay dark (#0D0E0F @82%, light text) and brand/Call flip to dark with accent text. Mobile: logo + Call tile + Menu tile. |
| 1 | Hero | Full-bleed video (1920x911), slow dolly over dark hardware, monochrome. H1 85px/300, tracking -0.04em, lh 1.12, #EEE, 2 lines, left at ~45% height. Bottom-left 3-line 14px blurb. Bottom-right accent card (radius ~20px): tiny dot-label + 3 lines + product thumb. | video loop | Tech photo (`tech-condenser.jpg`, grayscale .55) under a `<video>` snowfall layer (grayscale, `mix-blend-mode: screen`, opacity .85), muted loop playsinline, poster. Heavier left + bottom scrim. H1 64px/300. Bottom-left blurb + tel link. Bottom-right accent card = jump into the free-sample tool. |
| 2 | Intro band | Full accent background, 1187px tall (sticky inside). One 64px/300 paragraph, lines start at ~25% opacity and fill to 100% line by line as you scroll. | scroll-linked | Section 200vh, inner sticky 100vh. JS splits paragraph into words; each word's opacity = clamp(progress). Reduced motion: all solid. |
| 3 | Technology sequence | 7288px sticky section. Image-sequence (canvas scrub of 3D renders) of the product; headline left (64px/300) + small outline button; caption bottom-left that cross-fades per step. Ends in a wide fleet render. | scroll-scrubbed ~4 steps | 280vh section (260vh mobile), sticky stage. 4 of our photos stacked; active photo crossfades (opacity .6s) and scales 1.06→1; outgoing step text fades in .18s, incoming fades in after a .2s delay so headlines never overlap. Step counter is information (4 visit steps), so allowed. |
| 4 | Home features | 160px top pad, black. Left column empty/sticky, right 2x2 grid: tiny pixel icon, 26px/300 title, 16px grey text. | static | Left column: live open/closed card (sticky). Right: 2x2 of four facts, tiny pixel-dot icons drawn in CSS (not icon set). |
| 5 | Testimonials | Light #EEE band, 160px pad. "Testimonials" 64px/300 left; right: one quote ~22px with hanging quote marks, logo, name, role, black "See why" button; two small square arrow buttons far right. | slide swap .4s | Kept dark (deviation from master, 2026-12-09 review): canvas bg with a hairline above. Big label left, 22-30px quote slider right, square arrow buttons, counter. `data-demo="true"`. |
| 6 | Expertise | #202020 band. Dot-eyebrow + 2-line 40px statement left, 20px paragraph right; card list on right: #323232, radius 21px, image left (radius 12), title + grey text, small accent square button bottom-right. | hover bg lighten .3s | Service cards (6). Hover: card bg lifts, image scales 1.04, accent square nudges. Tap = expands detail. |
| 7 | Full-bleed text video | 911px full-bleed video of light streaks, text block right: dot-eyebrow, white 40px title, grey 40px continuation, translucent small button. | video loop | Full-bleed winter photo with slow scroll parallax + the free-sample tool on the right (3-question emergency check). |
| 8 | Stat cards | 2x2 cards #202020, radius 75px@1920 (56 here), 900x600. Number 160px/250 top-right with a dotted pixel "+" glyph; title 20px + grey text bottom-left. | count-up on enter | 2x2 cards, number 120px/200. Real facts only. Count-up once, skipped under reduced motion. |
| 9 | News grid | Light band, post cards. | n/a | Replaced by hours + map card (supplement: master lacks it) on light band. |
| 10 | Footer | Big accent panel inset 16px, radius ~24px, over a dark pattern. Right: nav as big 30px lines with hairlines. Bottom-left: huge wordmark. Tiny legal row. | none | Dropped after John called it ridiculous (2026-12-09): now a compact dark close, hairline top, big phone number with accent underline, name/address/hours, small link list, legal row. No accent panel, no wordmark. |

Skipped (ledger rejects): none of the master's effects are on the rejected list. No cursor effects used.

## Changes after the first build (2026-12-09, commits f1ef21a, a20b3ae)
- Accent hi-vis yellow-green #D7F23C → pilot-flame blue #9FE3FF (CSS, favicon, BRIEF, FINGERPRINTS).
- Hero gets a tech photo under the snow video; sequence moves from clip-path wipes to crossfades and is shorter;
  reviews band dark instead of light; body/secondary text 16-17px, headings larger.
- slop-check after these changes: 0 FAIL / 1 WARN (accent, reference-matched).
- Footer: master's accent panel + giant wordmark replaced by a compact dark footer (John: "ridiculous").
- Intro band (John: "a little boring"): type up to 78px and 1560px wide, 5 inline photo chips (house, furnace, heat
  pump, radiator, AC) that open as their word lights, towns line + fill progress hairline at the bottom. 220vh.
- Reviews (John: should look premium): header with 4.9 rating + 212 Google reviews (demo figures, `data-field`
  rating / review-count), 6 Google-style cards in a scroll-snap track, initials avatar, service + town, arrows
  page one card, progress line follows the scroll.
- Intro band removed (John: boring, chip attempt "horrible"). Replaced by a recent-jobs gallery: 6 tall 4:5 Pexels
  job photos with job + town + month labels (demo), slow auto drift that loops, pauses on hover/touch/focus,
  native sideways scroll, stops with the motion toggle. Photo-plus-text variants were ruled out: the page already
  has three (visit sequence, emergency check, hero).
- Reviews cut to 3 cards in a grid: Pexels portrait with a thin gold ring, gold #F5B70A stars, Google G mark,
  4.9 / 212 rating header (demo figures).
- Map card: Google embed replaced by a Leaflet 1.9.4 map (vendored in `vendor/leaflet/`, BSD-2 licence, hashes
  match the published SRI) on OpenStreetMap tiles, no API key. Dashed #0B7FB8 outline around the 9 towns, inside
  tinted #9FE3FF at 38%, shop pin with label, legend chip, "Open in Google Maps" button. Scroll-wheel zoom off,
  one-finger drag off on phones so the page still scrolls. CARTO tiles were tried first; they now need a key.
- Service area tightened: traced from OSM tiles as a 3 km hull around the 9 towns, clipped to land (no lake),
  two shapes: mainland + Wolfe Island. About 57% of the first outline.
- Hero quote box (John's ask, not from the master): dark glass card over the hero's right side, above the
  "No heat tonight?" card. Name, service, optional note → "Text us" opens an SMS to the shop with the answers
  filled in (`data-sms`, no server); "Call" is a tel: link. On phones it drops below the hero as a full-width block.
- Grey filters removed from all photos (hero, thumbnail, jobs, visit steps, services, check); slight saturation boost instead. Snowfall video stays black and white.
- Stat cards compacted: one row of 4 on desktop (260px tall, numbers 48-68px), 2x2 on phones.
- Quote dropdown: customizable select (appearance: base-select). Dark rounded panel, soft highlight, blue check on the chosen option, chevron flips when open. Safari/Firefox fall back to their native picker.
