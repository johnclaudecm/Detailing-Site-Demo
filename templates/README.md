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
  site-config.ts         ALL per-lead business data (P6 rewrites this per lead)
  page.tsx               homepage — the only personalized page
  pages/                 stock pages: services, gallery, about, contact (same for every lead in the niche)
  components/            niche-specific components (pricing, booking flow, seasonal bands…)
```

Truly shared code stays in `packages/site-core/components/` (Header, Footer,
Hero, StickyCallBar, TrustStrip, SectionHeading, PageHeader, FAQ) — it must
never contain niche-specific copy; pass it in via props instead.

## Switching the active template (5 spots)

1. `src/site-config.ts` → re-export from `@template/<niche>/site-config`
2. `src/app/page.tsx` → re-export default from `@template/<niche>/page`
3. `src/app/{services,gallery,about,contact}/page.tsx` → re-export from `@template/<niche>/pages/<page>`
4. `src/app/globals.css` → set `--accent` to the niche's accent
5. `templates/README.md` → update the status table above

## Media (P4 stock fallback)

- Stock library: `public/media/<niche>/` (served at `/media/<niche>/…`),
  with per-file attribution in `CREDITS.md` beside it.
- Templates read media from `site.media` in `site-config.ts`
  (`heroPoster`, `compare`, `gallery[]` in gallery-slot order).
- `node cli/sitebuilder media <lead-id> --niche <niche>` copies the library
  to `public/media/<lead-id>/` and sets `heroPoster` in
  `leads/<lead-id>/business.yaml`. Social fetch (`heroVideo`) not built yet.
- Before/after slider: one stock photo in both layers; the "before" side is
  a CSS salt-haze filter, so the halves always match until a lead supplies
  a real pair.
- auto-repair has no library yet — download one before P6 populates a
  repair lead.

## Rules

- Mobile-first is a hard rule; phone + book CTA visible on every screen.
- Prices are CAD + HST, en-CA spelling.
- Copy mechanics from reference sites, never their visual style.
- `npm run build` must pass (static export, 5 routes) before a niche is
  marked ✅ Completed.
