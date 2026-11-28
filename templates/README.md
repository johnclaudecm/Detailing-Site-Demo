# Niche templates — index & rules

One folder per niche. When a niche is FINISHED, its complete source lives
here (config, site-config, homepage, niche components, stock pages) — ready
to edit or launch later. `src/` is a thin shell that renders the **active**
template only.

## Index

| Niche | Status | Accent | Demo shop | Finished |
|---|---|---|---|---|
| `auto-repair` | ✅ Completed (P2) | `#2563eb` | Scarborough Auto Clinic | 2026-11-21 |
| `auto-detailing` | ✅ Completed (P3 + P4) | `#0f766e` | North York Auto Spa | 2026-11-22 |

## Folder layout (same for every niche)

```
templates/<niche>/
  template.config.yaml   niche, city, accent, currency, taxNote, spelling, stockPages
  site-config.ts         demo business data + the SHAPE every lead copy matches
  page.tsx               homepage — the only personalized page
  pages/                 stock pages: services, gallery, about, contact (same for every lead in the niche)
  components/            niche-specific components (pricing, booking flow, seasonal bands…)
```

Pages read business data from `@/site-config` (the shell), NOT from their
folder's local `site-config.ts`. That indirection is what lets one build
render either the demo or a lead: `sitebuilder deploy` re-points the shell
(`src/site-config.ts` → `@lead/<lead-id>/site-config`), `sitebuilder demo`
points it back at `@template/<niche>/site-config`.

Truly shared code stays in `packages/site-core/components/` (Header, Footer,
Hero, StickyCallBar, TrustStrip, SectionHeading, PageHeader, FAQ) — it must
never contain niche-specific copy; pass it in via props instead.

## Switching the active template (5 spots)

`sitebuilder deploy` / `sitebuilder demo` keep all five in sync automatically.
Manual fallback, if you ever edit by hand:

1. `src/site-config.ts` → re-export from `@template/<niche>/site-config` (demo) or `@lead/<lead-id>/site-config` (deploy)
2. `src/app/page.tsx` → re-export default from `@template/<niche>/page`
3. `src/app/{services,gallery,about,contact}/page.tsx` → re-export from `@template/<niche>/pages/<page>`
4. `src/app/globals.css` → set `--accent` to the niche's accent
5. `templates/README.md` → update the status table above

## Leads & deploy (P5)

- `sitebuilder new <lead-id> --niche <niche> --city <city> [--area <area>]`
  → creates `leads/<lead-id>/{business.yaml,site-config.ts}` (copied from the
  template; `populate` rewrites the values, keep the shape) and claims the
  niche+area
  in `leads/registry.yaml`. **Exclusivity: one client per niche per area**
  (area defaults to city) — a duplicate claim is a hard error.
- `sitebuilder list` → table of claims: lead, niche, area, name, deployed, dir.
- `sitebuilder deploy <lead-id> [--no-vercel] [--no-build]` → switches the 5
  spots to the lead's niche, points `src/site-config.ts` at the lead's config,
  runs `npm run build`, then creates/links **one Vercel project per lead**
  (`vercel link --project <lead-id>` → `vercel deploy --prod`) and marks the
  registry `deployed: true`. The Vercel CLI is a local devDependency;
  `npx vercel login` is John's step — never authenticate for him.
- `sitebuilder demo` → `src/site-config.ts` back to the template demo.
- Rule: every niche's `site-config.ts` must expose the **same field set** —
  the build type-checks all templates against the ACTIVE config, so a field
  added to one niche's config must be added to all (auto-repair carries an
  empty `media` block for this reason).

## Populate (P6 — business.yaml → site-config values)

- `sitebuilder populate <lead-id>` syncs `leads/<id>/business.yaml` — filled
  by Claude from John's business lists, **no external AI API** — into the
  VALUES of `leads/<id>/site-config.ts`.
- The niche template stays the SHAPE source of truth: keys the lead copy is
  missing are copied over from the template, only value spans are rewritten
  (comments and the `media` block — owned by `media` — survive byte-for-byte),
  and a key-set check against the template aborts the write on any drift.
- Field map (`business.yaml` → `site`): `hours` → `hoursShort`,
  `hoursDetailed` → `hours[]` (`{ days, time }`), `license` → `licence`,
  `copy.*` → `tagline / description / eyebrow / headline / logo /
  serviceLabel`; `rating`, `reviewCount`, `established` are coerced from
  strings (`'1,234'` → `1102`).
- Required (name, phone, address, area, city, hours, hoursDetailed,
  established, neighbourhoods, copy.*) → hard error **before** anything is
  written. Blank optional fields are written anyway with a warning
  (`email`, `social`); blank `logo`/`serviceLabel` keep the template's
  default. Unknown/missing `business.yaml` keys are flagged (typos read as
  empty otherwise).
- Chain for a real lead: `new` → fill `business.yaml` → `populate` →
  `media` → `deploy`. Deploying an unpopulated lead publishes demo copy.

## Media (P4 stock fallback)

- Stock library: `public/media/<niche>/` (served at `/media/<niche>/…`),
  with per-file attribution in `CREDITS.md` beside it.
- Templates read media from `site.media` in `site-config.ts`
  (`heroVideo`, `heroPoster`, `compareBefore`/`compareAfter`, `gallery[]` in gallery-slot order).
- `node cli/sitebuilder media <lead-id> --niche <niche>` copies the library
  to `public/media/<lead-id>/`, sets `heroPoster` in
  `leads/<lead-id>/business.yaml`, and rewrites `/media/<niche>/` →
  `/media/<lead-id>/` in the lead's `site-config.ts` (that's the file the
  build reads). Social fetch (`heroVideo`) not built yet.
- Before/after slider: one stock photo in both layers; the "before" side is
  a CSS salt-haze filter, so the halves always match until a lead supplies
  a real pair.
- auto-repair has no library yet — `sitebuilder media` fails for a repair
  lead until one is downloaded (`populate` and the build are unaffected).

## Rules

- Mobile-first is a hard rule; phone + book CTA visible on every screen.
- Prices are CAD + HST, en-CA spelling.
- Copy mechanics from reference sites, never their visual style.
- `npm run build` must pass (static export, 5 routes) before a niche is
  marked ✅ Completed.
