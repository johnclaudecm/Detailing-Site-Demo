# HANDOFF — P2 auto-repair template DONE

## Current phase
P2 (auto-repair template) — DONE. Next: P3 auto-detailing template.

## DONE
- P1 scaffold (commits `917f094`, `7b2f722`) — see git log for details.
- P2 commit `7b6002d`: full auto-repair template, build + mobile verified.

### P2 files (all verified: `npm run build` → 5 routes static, 0 console errors)
- src/site-config.ts — ALL per-lead business data lives here (name, phone,
  address, area, rating/reviewCount, hours, CTA labels, socials).
  Demo placeholder: "Scarborough Auto Clinic". P6 swaps this per lead.
- src/app/layout.tsx — Header + Footer + StickyCallBar wired from site-config;
  metadata title template; html lang=en-CA; pb-14 spacer for sticky bar.
- src/app/page.tsx — homepage: Hero → TrustStrip → ServiceCards (6 services
  w/ starting prices) → why-us grid → FeaturedCTA (winter tires) →
  BookingFlow (#book) → FAQ.
- src/app/{services,gallery,about,contact}/page.tsx — stock pages (generic
  niche copy, identical for every lead per plan).
- packages/site-core/components/: Header (sticky, hamburger <details> menu),
  Hero (video/image/gradient bg, badge, rating, dual CTA), StickyCallBar
  (label prop: "See your price & book"), TrustStrip, SectionHeading,
  PageHeader, ServiceCards, FeaturedCTA, BookingFlow (4-step: service →
  vehicle → date/time → contact LAST; in-page confirmation; −$10 discount
  line), FAQ (native details/summary), Footer.
- AGENTS.md — includes Next.js 16 agent-rules block auto-added by `next dev`
  (committed deliberately; do not remove).

## VERIFIED (browser, 375px iframe harness + desktop)
- Mobile: header/hamburger, H1 wrap, stacked CTAs, sticky bar all correct.
- Booking flow end-to-end: select → vehicle → 2026-12-01 + 9:00 AM → contact
  → confirmation renders with entered values.
- /services /gallery /about /contact: h1 correct, 0 console errors.
- Next.js 16 docs checked: output:'export' still valid.

## IN PROGRESS
Nothing — stopped after P2 commit + handoff.

## Next 3 steps (P3: auto-detailing template)
1. templates/auto-detailing/template.config.yaml + src/site-config for a
   detailing demo shop; reuse site-core, new accent colour.
2. Detailing homepage spec (user-approved): package cards in 3 columns by
   vehicle size (Coupe | Sedan/2-Row SUV | 3-Row/Truck/Minivan), fixed-price
   add-ons (pet hair, engine bay, headlights, salt stain), booking flow
   package → size → add-ons → date/time → contact; dark high-gloss hero,
   Google rating top, product brand logo strip, before/after slider section.
3. Toronto specifics: "Winter salt recovery" package (Nov–Apr), spring
   "post-winter reset" CTA, ceramic = road-salt protection, 20% deposit on
   coating/PPF, condo/underground-parking note, CAD + HST, service areas
   (North York, Etobicoke, Scarborough, Vaughan), en-CA spelling.

## Key decisions (carried + new)
- Stack: Next.js 16 static export + Tailwind 4; one repo, one Vercel
  project per lead (P5).
- Only homepage personalized per lead; stock pages shared (P2 proved this).
- Mobile-first hard rule; phone + book visible every screen.
- Business data centralized in src/site-config.ts (typed SiteConfig) —
  simplest path for P6 populate to rewrite.
- StickyCallBar/Hero take props (niche-agnostic site-core); site-config feeds them.
- BookingFlow is client-side only (no backend); P6 may add real submit.
- Reference sites: copy mechanics only, never visual style.

## Known bugs / open questions
- Booking submit has no backend — shows confirmation only (acceptable for
  demo; revisit in P6 or later).
- Gallery photos are placeholder tiles — P4 media pipeline fills real ones.
- Hero has no video/poster yet — P4 (social fetch → stock fallback).
- Detail Mavericks pricing numbers still unconfirmed (site 403s).
- business.yaml fields still a guess until user pastes a real lead.
- Vercel deploy integration not started (P5).

## Files next session MUST read first
1. AGENTS.md (CONTEXT HANDOFF rule)
2. HANDOFF.md (this file)
3. src/site-config.ts
4. src/app/page.tsx
5. templates/auto-repair/template.config.yaml
