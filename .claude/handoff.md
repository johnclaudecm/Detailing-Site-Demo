# Session handoff

**Updated:** 2026-11-28 14:21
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
Do round 3 on `templates/auto-detailing-noir/`, in this order, commit per group, verify in Chrome
(localhost:3000, noir is the active demo) + 375px, `npm run build` all 3 templates, then re-run the
two Sonnet critics (tell John: 2 agents, Sonnet).

**Round 3 list (merged, value-first):**
1. Shared package data → new `components/packages.ts` (SIZES with id/label/hint, PACKAGES with
   id/name/blurb/time/prices/deposit/popular) used by BOTH `Pricing.tsx` and `BookingFlow.tsx`
   (BookingFlow keeps its own 'unsure' option + ADDONS). Booking step-1 shows price RANGES
   ("$249 – $349") so it never contradicts the cards (critic flagged "from $129" vs card $159).
2. Per-card "Book <package>" button in Pricing → `window.dispatchEvent(new CustomEvent('noir:book',
   {detail:{packageId, sizeIdx}}))` + scroll to `#book`; BookingFlow listens, sets package+size,
   jumps to step 3 (add-ons). Add "Your vehicle:" label on the size switch.
3. `page.tsx`: move the booking section to directly after Pricing (owner/awards/brands/area below);
   drop the duplicate Call CTA in the service-area card; brand marquee `text-white/50` → `/70`.
4. Dead space: before/after grid `items-center` + slider `lg:aspect-[16/10]`; owner section
   `max-w-5xl`, bigger portrait; reviews column `lg:self-center`; pricing price block `mt-auto`
   (Express card gap).
5. Headlines: `text-balance` on h1/h2 (`ui.tsx` SectionTitle, Hero) + max width so no orphan words
   ("…ACROSS / ETOBICOKE").
6. Motion: 44px pause/play button on the hero video (HeroVideo.tsx); ribbons + brand marquee pause on
   hover AND focus-within (theme.css) — WCAG 2.2.2.
7. Replace the vertical rotated Google pill (Hero.tsx right edge) with a horizontal chip.
8. Awards: issuer + year per award (config shape: keep `string[]`, write "Award — Issuer 2025"),
   only real ones per lead (already hidden when empty).
9. Small: Reveal `rootMargin` + no hidden state for elements already in view on mount (kills
   above-fold flash); footer links `py-2.5`; owner quote glyph aligned/bigger.
- Critic claims already checked as STALE (don't redo): footer logo truncation (fixed in 0e6bc79),
  StatsBar labels already 12px. Radios already use `accent-[var(--accent)]`.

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
