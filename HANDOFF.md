# HANDOFF — P4 media pipeline (stock fallback) DONE

```
✅ P1  CLI skeleton              ████████████████ 100%
✅ P2  auto-repair niche         ████████████████ 100%
✅ P3  auto-detailing niche      ████████████████ 100%
✅ P4  Media pipeline (stock)    ████████████████ 100%   ← social fetch deferred
⬜ P5  Deploy (new/list/deploy)  ░░░░░░░░░░░░░░░░    0%   ← NEXT
⬜ P6  Populate (AI per-lead)    ░░░░░░░░░░░░░░░░    0%
⬜ P8  TeamLeadHub import        ░░░░░░░░░░░░░░░░    0%
```

## Current phase
P4 (media pipeline, stock fallback) — DONE. Next: P5 (per-lead deploy).

## DONE
- P4 commit `f98ebf6` (2026-11-22):
  - `public/media/auto-detailing/` — stock library: hero, compare, 6 gallery
    photos (Pexels, free licence) + `CREDITS.md` (per-file attribution).
  - `templates/auto-detailing/site-config.ts` — new `site.media` block
    (`heroPoster`, `compare`, `gallery[6]` in gallery-slot order).
  - `page.tsx` Hero gets `posterSrc`; `components/BeforeAfter.tsx` renders
    the real photo in BOTH layers ("before" = CSS salt-haze filter, so the
    halves match); `pages/gallery.tsx` tiles are real `<img>` with gradient
    caption overlay (no more grey placeholders).
  - `cli/sitebuilder.mjs` — `media <lead-id> --niche <niche>` copies the
    niche library → `public/media/<lead-id>/` and sets `heroPoster` in
    `leads/<lead-id>/business.yaml`. Tested: `_template` filled (8 photos
    copied, yaml updated; `heroVideo` left `''` — social fetch not built).
  - `scripts/mobile-harness.html` — `/mobile?page=/gallery` tests any route
    at 375px.
  - `templates/README.md` — index row updated + new "Media (P4)" section.
- Verification (all passed): `npm run build` 5 routes static, TS clean;
  desktop hero/slider/gallery 0 console errors; slider keyboard (50→58) and
  pointer drag (58→65) both move the clip-path — old "drag untested" bug is
  CLOSED; mobile 375px homepage + gallery: no horizontal overflow, gallery
  2-col, all images load, 0 errors.

## IN PROGRESS
Nothing — stopped after verification + commit + this handoff.

## Next 3 steps (P5: per-lead deploy)
1. `sitebuilder new <lead-id> --niche <niche> --city <city>`: create
   `leads/<lead-id>/` from the template (copy `site-config.ts` shape +
   business.yaml), then exclusivity check — one client per niche per area —
   against `leads/registry.yaml` (needs a real YAML parse; `yaml` dep was
   planned, check package.json).
2. `sitebuilder list`: parse registry.yaml → print live sites + claimed
   niche/city/area.
3. `sitebuilder deploy <lead-id>`: per-lead build + Vercel CLI. DESIGN
   QUESTION FIRST (see open questions): how does a lead's config get into
   the build when `src/` currently points at the template demo only?
   Note: Vercel auth is John's step — do not authenticate for him.

## Key decisions (carried + new)
- Photos: user chose REAL stock downloads (Pexels) for hero + gallery.
  Matched before/after pair via AI generation FAILED ("Invalid
  credential" — image provider not configured in this env) → fallback:
  one photo in both slider layers, "before" = CSS filter
  (saturate .35 + grey/radial haze overlay). Replaceable later through
  `site.media.compare`.
- Media lives in `public/media/<niche>/` (static export serves it as-is);
  per-lead copies in `public/media/<lead-id>/` (regenerate anytime with
  `sitebuilder media`).
- `site.media` sits in `site-config.ts` (per-lead data). Gallery slot
  ORDER is synced manually between `site.media.gallery[]` and the `PHOTOS`
  array in `pages/gallery.tsx` (commented in both files).
- P3 decisions unchanged: templates/<niche>/ = source of truth, src/ =
  active-template shell (5 switch spots), accent `#0f766e`, demo shop
  North York Auto Spa, prices are placeholders.

## Known bugs / open questions
- Social fetch (`heroVideo`) not built — stays `''` until a lead with
  social presence needs it.
- auto-repair has NO stock library yet — download one before P6 populates
  a repair lead.
- P5 design: how leads render (src/ → template demo only today; per-lead
  site-config injection path undefined).
- Booking submit still no backend (confirmation only) — P6.
- Accent duplicated in template.config.yaml + globals.css (no build link).
- Detailing prices + winter $189 still need real numbers from the user.
- Gallery tiles lazy-load — full-page screenshots may catch them blank;
  probe `naturalWidth` instead of trusting the first screenshot.

## Files next session MUST read first
1. AGENTS.md (CONTEXT HANDOFF rule)
2. HANDOFF.md (this file)
3. templates/README.md (structure + Media section)
4. cli/sitebuilder.mjs
5. templates/auto-detailing/site-config.ts (`site.media` block)
