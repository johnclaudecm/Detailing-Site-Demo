# Build brief: auto-repair-graphite (/premium-site steps 5–9)

Approved by John 2026-12-04. Refs: `REFERENCE.md` + 12 screenshots in this folder (read them first).

## Shop (invented demo, approved)
- **Halden Auto Works**, Etobicoke (Toronto) ON. Serves Etobicoke, Mississauga, the Kingsway. Phone (416) 555-0148 (fictional 555).
- **Hours:** Mon–Fri 7:30–6:00, Sat 8:00–2:00, Sun closed.
- **Story:** family-owned since 1998, 6 bays, licensed technicians, all makes + European + hybrid.
- **Services (9):** Diagnostics & check-engine · Brakes · Suspension & steering · Oil & scheduled maintenance ·
  Tires & alignment · A/C & heating · Engine & transmission · Pre-purchase inspection · Hybrid/EV service.
- **Trust hooks:** 24-month / 40,000 km parts & labour warranty · inspection photos texted to the customer ·
  courtesy shuttle · same-day quotes. Rating line says "Google reviews" (same convention as other templates).

## Design decisions (John)
- **Style:** dark cinematic. Graphite base (not pure black), off-white text, ONE accent: **safety orange**
  (around #FF611A; tune for contrast). Faint topographic contour lines on the dark bands (ref 1).
- **Fonts:** motorsport condensed. Big **condensed italic caps** headlines (e.g. Barlow Condensed), a clean
  grotesk for body (not Inter, not Geist/Instrument, which the detailing sites use), small **mono labels**
  (`GEAR 02`, `01 / 09`). All via `next/font/google`, no npm deps.
- **Hero:** S2K-style full-bleed workshop/driving video. One huge word left + condensed italic word bottom-right,
  bracket number top-right (e.g. `(1998—)`), 4-column hairline grid with "+" at intersections, mono labels.
  Call + Book CTAs, proof strip directly under it (ref 5, 8, 9).
- **Signature effect: tach scroll gauge.** A 64px rev-counter fixed bottom-right. Needle sweeps 0→8k RPM with
  page scroll (spring easing, ~150 ms lag). The last 15% of the dial is an orange redline that lights when the
  Book section is in view. Phones (<768px): hide the gauge, show a 2px orange progress line at the top.
  `prefers-reduced-motion`: the needle jumps with no easing. No pulsing, no glow.
- **Copy tone:** straight-talk mechanic. Plain, confident, specific ("We show you the worn part before we
  replace it."). No hype, no AI filler.
- **Motion:** crisp and restrained. Marquees, the word-fill, the diagram reveal, chapter wipes. Lighter on phones;
  everything calm under reduced-motion. Never: cursor spotlight, liquid metal, pulsing glow (ledger rejects).

## Sections, in order
1. Header: utility bar (address · hours, phone right) → logo + nav + Book → services ticker (ref 11)
2. Hero (refs 5, 8)
3. Proof strip: since 1998 · 6 bays · Google rating · areas served; then makes marquee as plain wordmarks (ref 9)
4. Service diagram: car in the centre, 9 numbered cards with leader lines to points on the car; stacks on phones (ref 10)
5. Word-fill "how we work" paragraph, sticky mono chapter index (ref 6)
6. 3 process chapters, `GEAR 01–03` style: inspect → text photos + quote → fix + 24-mo warranty (refs 7, 3, 4)
7. Contour marquee band: two opposite marquee lines behind a framed photo (ref 1); optional statement (ref 2)
8. Reviews
9. Fleet & commercial band (ref 12)
10. FAQ
11. Book / contact footer

## Build rules
- **Design skill first:** `/ui-ux-pro-max` (`.claude/skills/ui-ux-pro-max`).
- **Template:** new `templates/auto-repair-graphite/`; follow `templates/README.md`. Copy the `site-config.ts`
  shape from an existing template so populate/deploy work. `niche: auto-repair`.
- **Preview:** `node cli/sitebuilder.mjs demo auto-repair-graphite`.
- **Mobile-first is required:** 375px, no overflow. No new npm deps without John's OK.
- **Media gap:** there is NO repair stock in `public/media/` (the old auto-repair template has none). Source
  free-licence (Pexels/Unsplash/Mixkit) workshop video + photos into `public/media/auto-repair-graphite/` with a
  CREDITS.md, or ask John. Need: hero workshop/driving clip, a side-profile car on dark (diagram), bay/tech photos.
- **Never** push or deploy. Commit locally only.

## Remaining /premium-site steps
- 6. Build the tach gauge above.
- 7. Review: John scrolls and lists issues. Fix all in one batch, one commit.
- 8. Polish: grade typography, colour, hierarchy, animation, mobile, copy 1–10. John picks; fix in one batch.
- 9. Ledger: already updated 2026-12-04 with all 10 shown sites. Add John's likes/dislikes after review.
