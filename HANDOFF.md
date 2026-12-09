# HANDOFF — Limestone Heating & Cooling (basic/hvac-kingston-v3) LOCKED

## Where I left off (2026-12-09)
- John locked the HVAC Kingston demo **Limestone Heating & Cooling**, folder `basic/hvac-kingston-v3/`,
  git tag `hvac-kingston-v3-locked`. Local commits only: NOT pushed, NOT deployed.
- Preview: `.claude/launch.json` entry "v3" (python http.server, port 4187).
- Spec + change log: `basic/hvac-kingston-v3/reference/SPEC.md`. slop-check 0 FAIL / 1 WARN (accent, at the limit:
  any new `--accent` rule tips it to FAIL).
- Untracked `basic/hvac-kingston/reference/raw/` is not this session's; left alone.
- **Next step:** John says when to push / deploy (GHL export via `scripts/ghl-export.mjs` if it goes to the partner).

---

# HANDOFF — Graphite (Halden Auto Works) built, awaiting John's Step 7 review

## Where I left off (2026-12-05)
- `/premium-site` for **auto-repair-graphite** (Halden Auto Works, Etobicoke): Step 5 build DONE, commit 112dde2,
  local only (not pushed, not deployed). Active demo in src/ = auto-repair-graphite.
- Template: `templates/auto-repair-graphite/` · media + CREDITS.md: `public/media/auto-repair-graphite/` (Pexels).
- Brief/refs: `docs/reference/auto-repair-graphite/{BUILD,REFERENCE}.md` + 12 screenshots.
- Verified: tsc + `npm run build` pass, no 375px overflow, tach tracks scroll + redline at #book.
  NOT verified: 768/1024 widths, spring feel in real time.
- **Next step:** `npm run dev` → John scrolls http://localhost:3000 and lists everything off (Step 7) →
  fix all in one batch, one commit → Step 8 polish grades (John picks) → Step 9 ledger
  (`~/.claude/skills/premium-site/ledger.md`).

## Previous: Atelier V2 polished + approved by John (main, not pushed past 05d5a0d)

```
✅ P1  CLI skeleton              ████████████████ 100%
✅ P2  auto-repair niche         ████████████████ 100%
✅ P3  auto-detailing niche      ████████████████ 100%
✅ P4  Media pipeline (stock)    ████████████████ 100%
✅ P5  Deploy (new/list/deploy)  ████████████████ 100%
✅ P6  Populate (per-lead data)  ████████████████ 100%
✅ P7  Named templates + noir    ████████████████ 100%
🔄 —   Light-template fixes      ██████████████░░   85%   ← done; re-score parked
✅ —   Noir V2 (HQD finish)      ████████████████  100%
✅ —   Atelier (/premium-site)   ████████████████  100%
✅ —   Atelier V2 polish         ████████████████  100%
🔄 —   Graphite (/premium-site)  ███████████░░░░░   70%   ← NOW: John's Step 7 review pass
⬜ P8  TeamLeadHub import        ░░░░░░░░░░░░░░░░    0%
```

## Current state (2026-12-03)
- Active demo in src/ = **auto-detailing-atelier-v2** (polish copy of atelier; V1 frozen). The live flagship is still
  **auto-detailing-noir-v2** (redeploy steps below switch to it first). `sitebuilder demo <template>` to switch.
- 2026-11-30: GitHub remote = private github.com/johnclaudecm/Detailing-Site-Demo. Noir V2 demo uploaded to Vercel project `detailing-demo` (static `out/`, deployed from a scratch dir via `vercel link --project detailing-demo` + `vercel deploy --prod`) LIVE at https://apexdetail-demo.vercel.app (detailing-demo.vercel.app is someone else's project, not ours). Static deploys need `vercel.json {"cleanUrls": true}` in the out dir or /services etc. 404. Registry still empty (no real lead).

## Atelier V2 (2026-12-03) — John approved; committed on main, NOT pushed, NOT deployed
- `templates/auto-detailing-atelier-v2/` + `public/media/auto-detailing-atelier-v2/` (scaffold dfce6d6).
- Critique round 1 (2 Sonnet critics, brief `docs/reference/auto-detailing-atelier/CRITIC-BRIEF.md`,
  keep it word-for-word): sales 6.5, design 8 → fixes A/B/C (ae541f2, 7277bda, c95f71b) → round 2:
  sales 8, design 8 → round-2 fixes bb3be24 (not re-scored). John skipped: SUV-pricing FAQ, hero
  tagline rewrite, statement-band swap, Process pre-blur, hide-header-on-scroll.
- Hero proof line + review caption say "Google reviews" (same convention as the other templates).
- Screenshots: headless Chrome + CDP script (scroll per viewport, 1440x900 + 375x812@2x); a tall
  `--window-size` breaks 100svh heroes.

## Atelier template V1 (2026-12-03) — merged to main (fd106a1), frozen
- `templates/auto-detailing-atelier/` = Lumen Auto Atelier demo (Oakville). Brief + refs:
  `docs/reference/auto-detailing-atelier/{BUILD,REFERENCE}.md` + 12 screenshots.
- Cream + ink + racing green `#1f4a37`; Instrument Serif + Geist (next/font, no deps).
- Sections: floating nav card, video hero, service rows (overview, no prices), mono hover
  tiles, word reveal + pinned 3-step process, package cards (prices live here), BMW slider,
  green review slider, statement band, 5-step booking, FAQ, footer. Contact page has the map.
- One price list: `components/packages.ts` (rows, cards, booking). Card → `atelier:book` event.
- `.photo-grade` tames loud stock; media = copies of auto-detailing stock in
  `public/media/auto-detailing-atelier/` (gap: needs a bright studio hero clip — CREDITS.md).
- John rejected the cursor "inspection light" hero effect (removed; logged in ledger).
- Commits: f407c27 build · b2e565e light · 945005a review (light out, contact map) · 0eae7e8 polish.
- Verified: build green, 375px no overflow, booking end-to-end, no console errors.
  Not verified in a real browser: prefers-reduced-motion (CSS + JS paths present).

## GHL export (2026-11-30)
- PUBLIC repo https://github.com/johnclaudecm/apex-detail-ghl = 5 HTML pages + styles.css + images/ + fonts/, all via jsDelivr URLs, no JS.
- Built by `scripts/ghl-export.mjs` from out/ into `ghl-site/` (own repo, in .git/info/exclude).
- 2026-12-03: Atelier V2 exported to `ghl-atelier/` (own local repo, excluded, NO remote yet). Its URLs
  point at jsDelivr `johnclaudecm/lumen-atelier-ghl@main` — create that PUBLIC repo with exactly that
  name before pushing, or re-run the export with the new name. Usage:
  `node scripts/ghl-export.mjs out ghl-atelier <cdn> auto-detailing-atelier-v2 scripts/ghl-nojs-atelier.css`
  (build with `sitebuilder demo auto-detailing-atelier-v2` first). Not uploaded to GHL (John's call).
- Private repo branch `site-html` = raw out/ export.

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

## Light-template fixes (2026-11-28, commits 0d9e91e, 68d036c)
- Shared: `packages/site-core/components/slots.ts` (slots from site.hours, min=today,
  past hours hidden; light templates only — noir keeps its own copy). Hero slimmer
  (64/70vh, badge hidden <sm, text-balance). Header `gallery` prop; Footer hides
  Gallery when `site.media.gallery` is empty.
- Repair: `components/services.ts` = one list for cards + booking; per-card Book
  buttons + winter band preselect the service (event `repair:book`); "$10" now only
  in hero CTA + booking intro (+ FAQ/services/contact pages); 'Something else' → call.
- Detailing: `components/packages.ts` = one list for table, add-ons, booking; every
  price cell is a Book button (event `detail:book` → add-ons step); running price;
  'Not sure' skips size + call link; `ReviewStrip` (demo reviews in site-config,
  swipe row on mobile; populate blanks them per lead).
- Verified in browser: price button → add-ons with $299 running price; Sunday shows
  10–3 slots; repair cards preselect; no Gallery link; 375px no overflow; 3 builds green.

## Noir V2 (2026-11-28) — read docs/noir-v2-plan.md first
- V1 = `auto-detailing-noir`, frozen (`REFERENCE.md` holds the HQD URL + no-copy rule).
- V2 = new `auto-detailing-noir-v2`: HQD layouts/motion/hover copied exactly; our own
  words, photos, shield logo. Keep prices/booking/FAQ/slider/stats, restyled.
- S1–S3 done (every SPEC section + extras + stock pages restyled). Next: S4 per `.claude/handoff.md`.

## Shipped demo (2026-11-30)
- Live: https://apexdetail-demo.vercel.app (Vercel project `detailing-demo`, alias added with `vercel domains add`).
  `detailing-demo.vercel.app` belongs to someone else — never use it.
- Redeploy: `node cli/sitebuilder.mjs demo auto-detailing-noir-v2` → `npx next build --webpack` → copy `out/` into a
  folder with `scripts/demo-vercel.json` saved as `vercel.json` (cleanUrls + rewrite for Next 16's
  `__next.<page>.__PAGE__.txt` prefetch, which the export writes as `__next.<page>/__PAGE__.txt`) →
  `vercel link --project detailing-demo --yes` → `vercel deploy --prod --yes`.
- John's rule: push/deploy only when he says "ship it"; otherwise commit locally.

## Next 3 steps
- **Atelier:** merged. Swap in a bright studio hero clip when John has one (same filename).
0. **Noir round 3 DONE** — re-run the 2 Sonnet critics to re-score (was (scores now sales 8.2,
   design 7.2; rounds 1–2 done in commits 494f9f0…0e6bc79: owner strip, size-switch pricing,
   focus rings, MobileMenu, HeroVideo, stats bar).
1. Re-run the 2 Sonnet critics on both light templates to re-score (was 6.5 / 5).
   Still open for repair: real shop photos (no stock library), review strip.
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
