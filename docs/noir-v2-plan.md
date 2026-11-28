# Noir V2 — rebuild the dark template to Hyer Quality Detail's quality

## Context
John compared our dark template (`templates/auto-detailing-noir/`, scored sales 8.7 / design 8.3)
with its inspiration, **https://www.hyerqualitydetail.com/** (HQD, Tempe AZ), and finds ours
much poorer in finish. Freeze today's noir as **V1** and build a higher-quality **V2** that
copies HQD's layouts, motion and hover behaviour **exactly**, but uses **our own** words, photos,
logo and brand names: HQD is a real business, so none of their copy, images, logo, award or
brand names get copied. Decisions (John, 2026-11-28):
- Bouncing logo → **our own shield-shaped logo** (original faceted shield in the accent teal).
- Keep our fixed prices, booking, FAQ, before/after slider and stats bar, **restyled** to HQD's look.
- Photos → **dark Pexels stock**, swapped for each lead's own later (same filenames).
- V2 = **new template `auto-detailing-noir-v2`** (niche `auto-detailing`); V1 stays frozen.
- **Hand off before building**, once this plan is approved.

```
✅ S0  Freeze V1 + handoff            ████████████████ 100%
✅ S1  HQD recon (Chrome audit)        ████████████████ 100%   → docs/reference/hqd/SPEC.md
✅ S2  Scaffold v2 template            ████████████████ 100%
🔄 S3  Build sections + effects        ████████████░░░░  75%  ← all 17 SPEC effects built; NEXT: restyle extras (pricing, booking, before/after, owner, stats, FAQ) + stock pages
⬜ S4  Mobile, a11y, re-score          ░░░░░░░░░░░░░░░░   0%
```

## S0 — Freeze V1, save the reference, hand off (this session, then stop)
- `templates/auto-detailing-noir/REFERENCE.md`: HQD URL + "inspiration only — never copy text,
  logos, photos, award or brand names".
- `templates/README.md` index: noir = "V1 (frozen)", add a V2 row marked "planned".
- Copy this plan to `docs/noir-v2-plan.md`; rewrite `HANDOFF.md` + `.claude/handoff.md` to point
  at it (next action = S1); commit; print the resume prompt in the banner format.

## S1 — Recon: audit every HQD element in Claude in Chrome (read-only)
Homepage order on HQD (7 sections): hero → services ("Protecting and Enhancing…") → why-us
(review card + text) → awards "window" → brands → service area → social.
For **each element**: screenshot it at rest **and on hover** (like John's "Raised when hover"
screenshot), and read the real values with `javascript_tool` (computed transforms, transitions,
keyframes, `background-attachment`, mask gradients, timings). Also check 375px mobile.
Save to `docs/reference/hqd/` (screenshots for internal comparison only, never served) plus
`docs/reference/hqd/SPEC.md`: one row per effect → what it does, timing, how we'll build it.
Known effects to pin down:
1. **Eyebrow pill** ("✦ EDUCATION-FIRST EXPERIENCE"): dark pill with a thin teal light that
   **travels around its border**, crisp, not glowy (John's 3 frames show it moving).
2. **Header CTA / buttons**: teal pill + dark arrow chip; hover state (outline variant seen in
   the last screenshot) and the arrow motion.
3. **"Window" section** (John's "Named 1"): fixed background photo (`background-attachment:
   fixed`-style, so content scrolls over it), crisp top edge, bottom fades to black; slanted
   glass panel holding the text; tilted photo card; hex shapes overlapping.
4. **Bouncing logo** (service area): gentle vertical bob loop → our shield.
5. **Rotating gallery**: 3 photos, swaps every 4 s (capture the transition: fade or slide).
6. **Social hex icons**: hexagon buttons that **lift** on hover.
7. Others: crossed ribbons, hex line art, review carousel, brand logo row, slanted panels,
   vertical review pill in the hero, photo cards with teal borders.

## S2 — Scaffold `templates/auto-detailing-noir-v2/`
- Start as a copy of noir V1 (a separate code copy; V1 is never imported or edited).
  `template.config.yaml` name/niche, own `site-config.ts` (same shape — parity rule),
  `public/media/auto-detailing-noir-v2/` + `CREDITS.md`.
- `sitebuilder templates` / `demo auto-detailing-noir-v2` must work with no CLI change
  (verify; `cli/sitebuilder.mjs` `switchNiche` already handles named templates).

## S3 — Build, one section at a time
Each section follows the same loop:
1. Read SPEC.md for the section.
2. Look for a matching pattern on **21st.dev** (and similar) as John asked; adopt the idea/code
   only if it fits our stack (Next 16, React 19, Tailwind 4, **no new npm deps without asking
   John** — most of these effects are plain CSS: conic-gradient border, fixed bg + mask,
   keyframes).
3. Build it in the v2 folder.
4. In Chrome, screenshot ours next to HQD's at rest + hover; fix until it matches.
5. Commit per section group.
Order: shared pieces (eyebrow pill, buttons, slanted panel, hex art, shield logo) → header →
hero → services → why-us → window/awards → brands → service area (gallery + bounce) →
social → our restyled extras (prices, booking, FAQ, slider, stats) → footer + stock pages.

## S4 — Finish
- 375px pass (no overflow; fixed-bg fallback on iOS, which ignores `background-attachment:
  fixed`), `prefers-reduced-motion` stops all loops, keyboard focus visible on every control.
- `npm run build` for all 4 templates; `tsc` clean.
- Re-score V2 with the 2 Sonnet critics (tell John first: 2 agents, Sonnet) vs V1's 8.7 / 8.3.

## Critical files
- New: `templates/auto-detailing-noir-v2/**`, `public/media/auto-detailing-noir-v2/**`,
  `docs/reference/hqd/SPEC.md`, `docs/noir-v2-plan.md`
- Edited: `templates/README.md`, `HANDOFF.md`, `.claude/handoff.md`
- Reused, not edited: V1 parts as a starting copy (`components/packages.ts`,
  `BookingFlow.tsx`, `Ribbons.tsx`, `ReviewsCard.tsx`, `StatsBar.tsx`, `theme.css` hex tile);
  `cli/sitebuilder.mjs` named-template switching.

## Verification
- Every effect in SPEC.md is ticked off with a side-by-side Chrome screenshot (rest + hover).
- `node cli/sitebuilder.mjs demo auto-detailing-noir-v2` → dev server shows V2; `demo
  auto-detailing-noir` still shows untouched V1.
- All 4 templates build; 375px with no overflow; reduced motion respected.
- Critic re-score recorded in HANDOFF.md.
