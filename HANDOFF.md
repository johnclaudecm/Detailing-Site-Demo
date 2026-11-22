# HANDOFF — P3 auto-detailing template DONE + templates/ sorter added

## Current phase
P3 (auto-detailing template) — DONE. Next: P4 (media pipeline).

## DONE
- P3 commit `317012d`: auto-detailing template + new templates/ sorter structure.
- P2 commit `7b6002d` (auto-repair) — now ARCHIVED as full source in the tree.

### New structure (user-approved this phase)
```
templates/
  README.md          ← index of all niches + 5-spot "switch active" checklist
  auto-repair/       ✅ completed: template.config.yaml, site-config.ts,
                             page.tsx, pages/{services,gallery,about,contact}.tsx,
                             components/{ServiceCards,BookingFlow,FeaturedCTA}.tsx
  auto-detailing/    ✅ completed: same layout + 6 detailing components
src/                 ← thin shell rendering the ACTIVE template (5 re-export shims)
packages/site-core/  ← shared only: Header, Footer, Hero, StickyCallBar,
                             TrustStrip, SectionHeading, PageHeader, FAQ
```
- tsconfig alias `@template/*` → `./templates/*`.
- Switching niches = 5 spots, listed in templates/README.md (src/site-config.ts,
  src/app/page.tsx, 4 stock-page shims, globals.css --accent, README table).

### auto-detailing template (accent `#0f766e` teal, demo shop "North York Auto Spa")
- Homepage: Hero (dark, rating top) → ProductLogos strip → TrustStrip →
  PackageCards (4 packages × 3 vehicle-size columns, 20% deposit badges) →
  AddOns (4 fixed-price) → BeforeAfter slider → why-us (ceramic = road-salt,
  parkade note) → SeasonalCTA (winter salt recovery $189 flat Nov–Apr +
  spring post-winter reset) → DetailBookingFlow → FAQ (6 items).
- DetailBookingFlow: 5 steps package → size → add-ons → date/time → contact;
  computes fixed price live (e.g. Ceramic/SUV $1099 + add-ons = total + HST),
  shows 20% deposit line for coating/PPF, contact last, in-page confirmation.
- Stock pages: services (packages+add-ons price list), gallery (placeholder
  tiles), about (IDA stats), contact (data-driven).
- site-core made niche-agnostic: FAQ `items` now required (no niche defaults),
  Header takes `logo` prop, Footer reads `site.logo` + `site.tagline`.
- Both site-configs gained: logo, serviceLabel, tagline, description
  (layout metadata now built from site fields).

### Verification (all passed)
- `npm run build`: 5 routes static, TS clean, first attempt.
- Desktop homepage: 0 console errors, all sections render.
- Booking e2e: Ceramic + Sedan/2-Row SUV + pet hair + headlights →
  $1099 + $98 = $1197 + HST, deposit $239, confirmation echoes all values.
- 4 stock pages: correct h1, 0 console errors each.
- Mobile 375px (scripts/mobile-harness.html): hamburger header, H1 wrap,
  stacked CTAs, sticky phone/book bar all correct, 0 errors.

## IN PROGRESS
Nothing — stopped after verification + commit + this handoff.

## Next 3 steps (P4: media pipeline)
1. `sitebuilder media` command (P4 stub in cli/sitebuilder.mjs): fetch the
   lead's social video/photos, else stock fallback; fill leads/_template
   business.yaml media fields (heroVideo/heroPoster already reserved).
2. Swap gallery placeholder tiles + BeforeAfter panels for real photos;
   wire Hero `videoSrc`/`posterSrc` props (component already supports them).
3. Stock photo fallback library for niches with no social presence.

## Key decisions (carried + new)
- templates/<niche>/ is the source of truth for finished niches; src/ only
  instantiates the ACTIVE one (user's "completed folder" idea, generalized).
- Stack unchanged: Next.js 16 static export + Tailwind 4; one Vercel per lead (P5).
- Detailing accent `#0f766e` (teal) — placeholder, must change in BOTH
  template.config.yaml and globals.css (manual sync, noted in both files).
- Demo shop: North York Auto Spa · 416-555-0142 · 5120 Yonge St · 4.9★/412.
- Detailing prices are PLACEHOLDERS (Detail Mavericks site 403s — unconfirmed).
- Verification tooling: `node scripts/serve-out.mjs` serves out/ on :4173,
  `/mobile` = 375px iframe harness (server was stopped at handoff).

## Known bugs / open questions
- Before/after slider renders but drag not interactively tested (a11y
  snapshot depth-caps; verified via DOM only). Quick manual check next time.
- Booking submit still no backend (confirmation only) — revisit P6.
- Hero has no video/poster yet — P4.
- Detailing package prices + winter $189 need real numbers from the user.
- accent duplicated in template.config.yaml + globals.css (no build-time link).

## Files next session MUST read first
1. AGENTS.md (CONTEXT HANDOFF rule)
2. templates/README.md (structure + switch checklist)
3. HANDOFF.md (this file)
4. templates/auto-detailing/page.tsx
5. templates/auto-detailing/components/DetailBookingFlow.tsx
