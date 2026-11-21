# HANDOFF — P1 scaffold DONE

## Current phase
P1 (scaffold) — DONE. Next: P2 auto-repair template.

## DONE (P1)
- Repo initialized, first commit `917f094`
- AGENTS.md (CONTEXT HANDOFF rule) + .opencode/command/pickup.md
- package.json: next@16.4.6, react@19.3.1, tailwind@4.3.5, yaml — 0 vulnerabilities
- next.config.mjs (output:'export', unoptimized images), postcss.config.mjs, tsconfig.json (@/* → src, @site-core/* → packages/site-core)
- src/app/layout.tsx — html lang=en-CA, renders StickyCallBar globally
- src/app/page.tsx — placeholder homepage (Hero + TrustStrip)
- src/app/globals.css — Tailwind 4 import, --accent CSS var
- packages/site-core/components/Hero.tsx (video/image bg, rating, phone/addr/hours, CTA)
- packages/site-core/components/StickyCallBar.tsx (mobile-only fixed bar, tel: + Book)
- packages/site-core/components/TrustStrip.tsx (perks strip)
- cli/sitebuilder.mjs — stubs: new/populate/media/deploy/list/import; reads leads/registry.yaml
- leads/registry.yaml (empty claims), leads/_template/business.yaml (field skeleton)
- templates/auto-repair/template.config.yaml (skeleton)
- Verified: `npm run build` → static export OK; CLI usage/stub/list run OK

## IN PROGRESS
Nothing — stopped after P1 commit.

## Next 3 steps (P2: auto-repair template)
1. Build homepage sections in src/app/page.tsx + site-core: booking flow (service → year/make/model → slot → contact), trust hero per scotts layout, perks strip, winter-tire featured CTA, starting prices.
2. Toronto spec: CAD + HST, 310S badge, neighbourhood in H1, en-CA spelling, "Book online & save $10", sticky "See your price & book" bar text.
3. Add stock pages (about/services/gallery/contact — generic niche copy), verify mobile 375px, `npm run build`, commit as P2, then hand off.

## Key decisions
- Stack: Next.js 16 static export + Tailwind 4, one repo, one Vercel project per lead (build reads lead config; details in P5).
- Mobile-first is a hard rule: phone + book visible every screen (StickyCallBar in layout).
- Only homepage personalized per lead; other pages stock per niche (template.config.yaml stockPages list).
- Video header: business social footage first, else stock b-roll (P4 media pipeline).
- Exclusivity: leads/registry.yaml checked by `sitebuilder new` (P5).
- TeamLeadHub CSV import deferred to P8; user pastes lead lists meanwhile.
- Niches: #1 auto repair (Toronto spec), #2 auto detailing (spec in conversation: 3-col vehicle-size pricing, salt recovery, before/after slider).
- Do NOT copy visual style of reference sites (stressfree, scotts, detailmavericks, hyer) — copy mechanics only.

## Known bugs / open questions
- 0 npm vulns as of install; re-check after dep changes.
- Detail Mavericks reference site returns 403 to fetcher — pricing numbers not yet confirmed by user.
- No lead data format finalized — business.yaml is a guess until user pastes a real lead.
- Vercel account exists but no deploy integration yet (P5).

## Files next session MUST read first
1. AGENTS.md (CONTEXT HANDOFF rule)
2. HANDOFF.md (this file)
3. src/app/page.tsx
4. templates/auto-repair/template.config.yaml
5. cli/sitebuilder.mjs
