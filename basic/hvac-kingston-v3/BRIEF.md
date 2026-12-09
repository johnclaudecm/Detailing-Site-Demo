# BRIEF: Limestone Heating & Cooling v3 (/pro-site round 2, master on.energy)

**Mirror test.** Who: Kingston-area homeowners with a furnace, heat pump or AC that has to work in January.
What they get: a heated house back today, a tech who explains the fix, the price before the work.
Next step: **Call now** (same label in nav, hero, call bar, footer).
H1: "Warm again, before the next cold snap." Sub: "Furnace, heat pump and AC repair across Kingston. Day crews 7:30 to 6, emergency line 24/7."

**Structure = master, section for section** (see reference/SPEC.md): tile nav → video hero + accent card →
accent band with scroll word-fill → sticky 4-step "service call" sequence → features 2x2 + live status →
light review slider → dark service cards → full-bleed photo + emergency check tool → 2x2 stat cards →
light hours + map (supplement) → accent footer panel.

**Palette (master feel: black + one hard saturated colour + a light grey band).**
- 60 canvas `#0D0E0F` (off-black), surface `#1E1F21`, raised `#2E3033`
- 30 ink `#ECECE8`, ink-soft `#9C9FA3` (cool tint), paper `#EBEBE7` (light bands), paper-ink `#121314`
- 10 accent `#D7F23C` hi-vis yellow-green (John picked), accent-ink `#0D0E0F`. Used on: CTA tiles, links, focus ring,
  and the ONE highlight = the full-bleed intro band + footer panel (reference-matched: the master does both).
- Fingerprints: dark + hi-vis yellow-green is not Apex (dark + teal #2dd4bf, saturated green-blue) nor Graphite
  (orange). Hero device = tile nav + full-bleed graded video + accent corner card: no row matches.

**Type.** Archivo 300/400/600 (Univers stand-in; display 300 weight, -0.04em, lh 1.08) + IBM Plex Mono 400 for
tiny labels (master uses a mono). H1 64px / H2 48px / body 17px. Tabular nums on phone, hours, stats.

**Wow floor.**
- Hero: full-bleed Pexels winter/furnace video, monochrome grade, slow loop.
- Signature: word-fill paragraph on the yellow-green band, then a pinned 4-step service call where each photo
  opens with a clip-path as the step changes.
- Rich parts (4): sticky service-call sequence (carousel role) · live open/closed status from real hours ·
  review card slider · map card with hours. Plus tap-to-expand service cards.
- Free-sample tool (`data-tool`): "Is it an emergency?" 3 questions (heat out? gas smell / CO alarm? anyone
  vulnerable or below 10°C inside?) → Call 911/Enbridge now · Call our 24/7 line now · Book a day visit.

**Stats (real only):** 24/7 emergency line · 9 communities served · 6 days a week of day crews ·
−22°C Kingston's design temperature (OBC), the cold every furnace we install is sized for.

**Reference-matched rule breaks** (kept on purpose, master does them):
- Accent used as a full section background (intro band) and footer panel.
- Dot-eyebrows on 2 sections; step counter 1/4 in the sequence (it is information).
- 2x2 stat cards with big numbers (real facts, not invented counters).
- slop-check WARN `accent` (6 non-CTA rules): band, footer panel, nav flip, service-card squares, status dot,
  hero corner card. All copied from the master's yellow usage.
