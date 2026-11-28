# HANDOFF — P7 done; light-template fixes NEXT

```
✅ P1  CLI skeleton              ████████████████ 100%
✅ P2  auto-repair niche         ████████████████ 100%
✅ P3  auto-detailing niche      ████████████████ 100%
✅ P4  Media pipeline (stock)    ████████████████ 100%
✅ P5  Deploy (new/list/deploy)  ████████████████ 100%
✅ P6  Populate (per-lead data)  ████████████████ 100%
✅ P7  Named templates + noir    ████████████████ 100%
🔄 —   Light-template fixes      ░░░░░░░░░░░░░░░░    0%   ← NOW (John's pick; list in .claude/handoff.md)
⬜ P8  TeamLeadHub import        ░░░░░░░░░░░░░░░░    0%
```

## Current state (2026-11-28)
- Active demo in src/: **auto-detailing-noir** (`sitebuilder demo <template>` to switch).
- Nothing deployed; registry empty. Repo is local-only (no git remote — John's choice).

## DONE this session
- Light detailing: before/after slider = John's real BMW pair, drag anywhere
  (`templates/auto-detailing/components/BeforeAfter.tsx`); ping-pong hero video
  (`public/media/auto-detailing/hero.mp4`, baked forward+reverse, 2.4 MB).
- **Named templates**: folder = template name; `template.config.yaml → niche` =
  exclusivity key. CLI: `templates`, `demo <template>`, `new --template`,
  `media` defaults to the lead's template, `list` shows TEMPLATE.
- **Layout is switch spot 6**: `src/app/layout.tsx` re-exports
  `@template/<t>/layout`; each template owns its chrome
  (`templates/auto-{detailing,repair}/layout.tsx` = old layout verbatim).
- **New `templates/auto-detailing-noir/`** (Hyer-Quality-inspired, original copy):
  dark theme + Michroma/Manrope (`theme.css`, `layout.tsx`), split video hero,
  scroll-snap service cards, crossed ribbons (teal ←, white →, pure CSS),
  hex-grid "why us" + rotating Google review card, dark pricing w/ Most popular,
  slider, awards, brand marquee, dark 5-step booking (hint + "we'll text you"),
  service area, FAQ, own Header/Footer/StickyCallBar + 4 stock pages.
  No new npm deps. Media = dark Pexels stock (IDs in `public/media/auto-detailing-noir/CREDITS.md`),
  hero = ping-pong 720p loop of video 6872093 (1.2 MB); before/after = John's BMW pair.
- Proof fields `reviews/awards/brands` on ALL configs (empty on light ones);
  populate mode `always` → blank business.yaml clears demo proof; `as T[]` casts kept.
- Critics (2 Sonnet agents): light detailing 6.5/10, repair 5/10 — see next steps.

## Next 3 steps
0. **Noir round 3 DONE** — re-run the 2 Sonnet critics to re-score (was (scores now sales 8.2,
   design 7.2; rounds 1–2 done in commits 494f9f0…0e6bc79: owner strip, size-switch pricing,
   focus rings, MobileMenu, HeroVideo, stats bar).
1. Critique fixes on light templates: review strip, slimmer hero, booking
   clarity; repair: hide empty Gallery, get shop photos, cut repeated "$10".
2. P8 TeamLeadHub import, or first real lead (`new --template … → populate → media → deploy`).
3. Swap noir stock for John's own clips when he has them (same filenames).

## Key decisions
- John: noir is a SEPARATE template, never shared code with the light one;
  multiple designs per niche, recalled by name. Keep fixed prices (not quote-only).
- Reference sites inspire style/motion; never copy their text, logos, photos.
- Shape parity still applies: every template's site-config has the same keys.
- Verified: tsc + `npm run build` green for all 3 templates; ribbons move
  opposite ways, carousel arrows, booking 5 steps ($299+$39=$338), 375px no overflow.
- Not verified: prefers-reduced-motion in a real browser (CSS rule present);
  carousel arrows in the hidden app pane (smooth scroll doesn't run there — fine in Chrome).

## Known bugs / open questions
- Hex pattern stroke colour is hard-coded teal in theme.css (doesn't follow `--accent`).
- auto-repair still has no stock library; its Gallery page shows "coming soon".
- `.env.local` (Vercel CLI) gitignored; booking still no backend.

## Files next session MUST read first
1. AGENTS.md
2. HANDOFF.md
3. templates/README.md (template name vs niche, 6 switch spots)
4. templates/auto-detailing-noir/page.tsx
5. cli/sitebuilder.mjs (`switchNiche`, `cmdDemo`, `cmdTemplates`, POPULATE_MAP)
