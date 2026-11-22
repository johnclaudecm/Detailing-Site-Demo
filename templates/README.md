# Niche templates — index & rules

One folder per niche. When a niche is FINISHED, its complete source lives
here (config, site-config, homepage, niche components, stock pages) — ready
to edit or launch later. `src/` is a thin shell that renders the **active**
template only.

## Index

| Niche | Status | Accent | Demo shop | Finished |
|---|---|---|---|---|
| `auto-repair` | ✅ Completed (P2) | `#2563eb` | Scarborough Auto Clinic | 2026-11-21 |
| `auto-detailing` | 🔄 Active (P3) | `#0f766e` | North York Auto Spa | — |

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

## Rules

- Mobile-first is a hard rule; phone + book CTA visible on every screen.
- Prices are CAD + HST, en-CA spelling.
- Copy mechanics from reference sites, never their visual style.
- `npm run build` must pass (static export, 5 routes) before a niche is
  marked ✅ Completed.
