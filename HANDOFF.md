# HANDOFF — P6 populate (business.yaml → site-config) DONE

```
✅ P1  CLI skeleton              ████████████████ 100%
✅ P2  auto-repair niche         ████████████████ 100%
✅ P3  auto-detailing niche      ████████████████ 100%
✅ P4  Media pipeline (stock)    ████████████████ 100%
✅ P5  Deploy (new/list/deploy)  ████████████████ 100%
✅ P6  Populate (per-lead data)  ████████████████ 100%   ← DONE this session
⬜ P8  TeamLeadHub import        ░░░░░░░░░░░░░░░░    0%   ← NEXT
```

## Current phase
P6 — DONE (2026-11-22). Next: P8 (TeamLeadHub import) or the booking
backend; the deploy chain for a real lead is green end-to-end.

## DONE (P6)
- **No external AI API (John's call):** Claude fills
  `leads/<id>/business.yaml` from John's business lists; `populate` is a
  pure sync, not a model call.
- `cli/sitebuilder.mjs` — new `populate <lead-id>`:
  - `POPULATE_MAP` = business.yaml key → `site` key + mode
    (`required` / `always` / `ifset`). Map: `hours`→`hoursShort`,
    `hoursDetailed`→`hours[]`, `license`→`licence`, `copy.*`→
    `tagline/description/eyebrow/headline/logo/serviceLabel`.
  - Rewrites VALUE SPANS only (`findValueSpan` walks the literal, skipping
    strings/`//` comments/braces) — comments and the `media` block survive
    byte-for-byte; `media` still owns them.
  - Shape heal: keys the template gained since `new` are copied in; keys the
    lead has but the template doesn't are warned about; final key-set check
    vs the template aborts the write on drift (**nothing written**).
  - Required-field gate runs before any write (exit 1). Blank optional
    fields are written with a warning; blank `logo`/`serviceLabel` keep the
    template default. Numbers coerce from strings (`'1,234'`→`1102`).
  - Idempotent: second run reports `already in sync`.
- `leads/_template/business.yaml` extended: `hoursDetailed`, `established`,
  `neighbourhoods`, `copy:{logo,serviceLabel,tagline,description,eyebrow,
  headline}` (template comments document each mapping).
- `cmdMedia` message fixed — it claimed `heroPoster` was set even when the
  line was absent; now reports set / already current / missing-line.
- `new` next-step hints now list fill → populate → media → deploy.
- Verified: auto-detailing and auto-repair leads both `populate`d, built
  green (`deploy --no-vercel`), idempotent re-run clean, missing-required
  field exits 1 without writing, test leads + registry + `src/` restored
  (`git status` = only the intended files).
- Docs: `templates/README.md` new "Populate (P6 — business.yaml →
  site-config values)" section.

## IN PROGRESS
Nothing — stopped after cleanup + build verification + commit + this handoff.

## Next 3 steps
1. P8: `sitebuilder import` (TeamLeadHub CSV → business.yaml rows), or
   booking-backend spike — John's pick.
2. First real lead when John dumps a business list in chat: I write
   `business.yaml`, then `new` → `populate` → `media` → `deploy`.
3. auto-repair still has no stock library — `media` fails for it; download
   one before a repair lead's media step.

## Key decisions (carried + new)
- **business.yaml is the single source of truth** for facts + copy;
  `site-config.ts` values are derived. `media` owns the `media:` block only.
- **Shape parity rule:** all niche site-configs expose the same fields (the
  build type-checks ALL templates against the ACTIVE config) — populate
  enforces it with a post-write key-set check.
- **No AI API for populate** — Claude writes the YAML by hand from John's
  lists; the CLI stays deterministic and offline.
- Injection path (P5): generate `src/site-config.ts` from the lead; consumers
  read `@/site-config`; never re-introduce template-local imports.
- Vercel: one project per lead; auth is always John's step.
- CLI flags: `deploy [--no-vercel] [--no-build]`, `new [--area]`.
- P4 unchanged: Pexels stock library, CSS salt-haze before/after, gallery
  slot order synced manually between `site.media.gallery[]` and `PHOTOS`.
- P3 unchanged: `templates/<niche>/` = source of truth, `src/` = active
  shell (5 switch spots), accent `#0f766e`, demo shop North York Auto Spa.

## Known bugs / open questions
- `.env.local` (VERCEL_OIDC_TOKEN) auto-created by the Vercel CLI —
  gitignored; leave/delete is John's call.
- `npm audit` highs/criticals all live in the `vercel` CLI's tree (dev-only)
  — no safe auto-fix; not app code.
- Social fetch (`heroVideo`) not built — stays `''`.
- auto-repair has NO stock library (see above).
- Deploying an UNPOPULATED lead still publishes template demo copy (deploy
  warns); populate before any real launch.
- Booking submit still no backend — open phase.
- Detailing prices + winter $189 still placeholders — need John's numbers.
- Gallery tiles lazy-load — probe `naturalWidth`, don't trust first screenshot.

## Files next session MUST read first
1. AGENTS.md (CONTEXT HANDOFF rule)
2. HANDOFF.md (this file)
3. templates/README.md ("Populate (P6 …)" section)
4. cli/sitebuilder.mjs (`POPULATE_MAP` + `cmdPopulate`)
5. leads/_template/business.yaml (the shape populate fills)
