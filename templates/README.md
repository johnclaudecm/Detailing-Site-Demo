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
| `auto-detailing-noir` | 🧊 V1 frozen — dark premium design (ref: REFERENCE.md) (niche: auto-detailing) | `#2dd4bf` | Apex Detail Studio | 2026-11-28 |
| `auto-detailing-noir-v2` | 🔄 Building — V2 to Hyer Quality Detail finish (spec `docs/reference/hqd/SPEC.md`), scaffold = V1 copy (niche: auto-detailing) | `#2dd4bf` | Apex Detail Studio | — |
| `auto-detailing-atelier` | ✅ Completed — /premium-site test: minimal luxury, light editorial (refs `docs/reference/auto-detailing-atelier/`) (niche: auto-detailing) | `#1f4a37` | Lumen Auto Atelier | 2026-12-03 |
| `auto-detailing-atelier-v2` | ✅ Completed — V2 polish of atelier (2 critique rounds: sales 6.5→8, design 8; V1 frozen) (niche: auto-detailing) | `#1f4a37` | Lumen Auto Atelier | 2026-12-03 |
| `auto-repair-graphite` | 🔄 Built, awaiting John's review pass — /premium-site: dark cinematic, tach scroll gauge (refs `docs/reference/auto-repair-graphite/`) (niche: auto-repair) | `#ff611a` | Halden Auto Works | — |
| `hvac-northline` | ❌ Rejected by John 2026-12-09 (re-run fresh: `docs/basic-site-kingston-prompt.md`) — /premium-site (Opus test): bold colour, cobalt + signal orange on cream, frost→amber scroll hero (refs `docs/reference/hvac-northline/`) (niche: hvac, USD/en-US) | `#ff5a1f` | Northline Heating & Air | — |

**Template name vs niche.** The folder name is the *template name* — how you
recall a design (`sitebuilder templates` lists them, `sitebuilder demo <name>`
switches to one). `template.config.yaml → niche` is the *exclusivity key*: one
client per niche per area, whichever design they get. Several designs can
share a niche (`auto-detailing` light + `auto-detailing-noir` dark).

## Folder layout (same for every niche)

```
templates/<niche>/
  template.config.yaml   niche, name, city, accent, currency, taxNote, spelling, stockPages
  layout.tsx             root layout: the template's OWN chrome (header, footer, call bar, fonts)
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

## Switching the active template (6 spots)

`sitebuilder deploy` / `sitebuilder demo <template>` keep all six in sync automatically.
Manual fallback, if you ever edit by hand:

1. `src/site-config.ts` → re-export from `@template/<niche>/site-config` (demo) or `@lead/<lead-id>/site-config` (deploy)
2. `src/app/page.tsx` → re-export default from `@template/<niche>/page`
3. `src/app/{services,gallery,about,contact}/page.tsx` → re-export from `@template/<niche>/pages/<page>`
4. `src/app/globals.css` → set `--accent` to the template's accent
5. `src/app/layout.tsx` → `import './globals.css'` + re-export `default, metadata, viewport` from `@template/<template>/layout`
6. `templates/README.md` → update the status table above

## Leads & deploy (P5)

- `sitebuilder new <lead-id> --niche <niche> --city <city> [--area <area>]`
  → creates `leads/<lead-id>/{business.yaml,site-config.ts}` (copied from the
  template; `populate` rewrites the values, keep the shape) and claims the
  niche+area
  in `leads/registry.yaml`. **Exclusivity: one client per niche per area**
  (area defaults to city) — a duplicate claim is a hard error.
- `sitebuilder new <lead-id> --template <name> …` (`--niche` still accepted as an
  alias) writes `template:` + `niche:` into business.yaml and the registry.
- `sitebuilder list` → table of claims: lead, niche, template, area, name, deployed, dir.
- `sitebuilder deploy <lead-id> [--no-vercel] [--no-build]` → switches the 6
  spots to the lead's template, points `src/site-config.ts` at the lead's config,
  runs `npm run build`, then creates/links **one Vercel project per lead**
  (`vercel link --project <lead-id>` → `vercel deploy --prod`) and marks the
  registry `deployed: true`. The Vercel CLI is a local devDependency;
  `npx vercel login` is John's step — never authenticate for him.
- `sitebuilder demo [template]` → switch src/ to that template's demo (no arg:
  re-point `src/site-config.ts` at the active template's demo).
- `sitebuilder templates` → list template names, niche and demo shop (`*` = active).
- Proof fields `reviews`, `awards`, `brands` (every config; light templates keep
  them empty) are populated with mode `always`: blank in business.yaml clears the
  template's DEMO proof and hides the section — a lead never ships fake reviews.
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
- `node cli/sitebuilder media <lead-id> [--template <name>]` copies the template's
  library (default: the lead's business.yaml `template`) to `public/media/<lead-id>/`, sets `heroPoster` in
  `leads/<lead-id>/business.yaml`, and rewrites `/media/<niche>/` →
  `/media/<lead-id>/` in the lead's `site-config.ts` (that's the file the
  build reads). Social fetch (`heroVideo`) not built yet.
- Before/after slider: a real photo pair (`compareBefore` / `compareAfter`).
- `auto-detailing-noir` media are PLACEHOLDER copies of the light library —
  swap for dark stock later (same filenames).
- auto-repair has no library yet — `sitebuilder media` fails for a repair
  lead until one is downloaded (`populate` and the build are unaffected).

## Rules

- Mobile-first is a hard rule; phone + book CTA visible on every screen.
- Prices are CAD + HST, en-CA spelling.
- Reference sites may inspire layout, motion and style (noir follows a
  dark-studio look), but never copy their text, logos, photos or brand claims.
- `npm run build` must pass (static export, 5 routes) for EVERY template before a niche is
  marked ✅ Completed.
