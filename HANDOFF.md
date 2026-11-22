# HANDOFF — P5 deploy (new/list/deploy/demo) DONE

```
✅ P1  CLI skeleton              ████████████████ 100%
✅ P2  auto-repair niche         ████████████████ 100%
✅ P3  auto-detailing niche      ████████████████ 100%
✅ P4  Media pipeline (stock)    ████████████████ 100%
✅ P5  Deploy (new/list/deploy)  ████████████████ 100%   ← live Vercel smoke verified
⬜ P6  Populate (AI per-lead)    ░░░░░░░░░░░░░░░░    0%   ← NEXT
⬜ P8  TeamLeadHub import        ░░░░░░░░░░░░░░░░    0%
```

## Current phase
P5 — DONE (commit `3c3f061`, 2026-11-22). Next: P6 (populate — AI fills
business.yaml + the lead's site-config copy).

## DONE (P5)
- **Injection path (John approved):** `src/site-config.ts` is GENERATED to
  point at `@lead/<lead-id>/site-config`; template pages now import
  `@/site-config` instead of their local config — 8 files under
  `templates/` changed (`page.tsx` ×2, `pages/{about,contact,gallery}.tsx`
  ×2 sets, `components/BeforeAfter.tsx`). Local template site-configs are
  now the demo + SHAPE source of truth only.
- `tsconfig.json`: added `"@lead/*": ["./leads/*"]`.
- `cli/sitebuilder.mjs` — real commands (was stubs):
  - `new <lead-id> --niche <n> --city <c> [--area <a>]` → creates
    `leads/<id>/{business.yaml,site-config.ts}` (copied from template,
    claim fields filled) + **exclusivity check** (one client per niche per
    area; area defaults to city) → claim appended to `leads/registry.yaml`.
  - `list` → table (lead, niche, area, city, name, deployed, dir).
  - `deploy <id> [--no-vercel] [--no-build]` → switches the 5
    active-template spots, writes `src/site-config.ts` → `@lead/<id>/…`,
    runs `npm run build`, then `vercel link --yes --project <id>` +
    `vercel deploy --prod`, sets registry `deployed: true`.
  - `demo` → `src/site-config.ts` back to `@template/<niche>/site-config`
    (active niche detected from `src/app/page.tsx`).
  - `media` now also rewrites `/media/<niche>/` → `/media/<lead-id>/` in
    the lead's `site-config.ts` (the file the build actually reads).
- Shape parity: `templates/auto-repair/site-config.ts` gained an empty
  `media` block — the build type-checks ALL templates against the ACTIVE
  config, so every niche config must expose the same fields.
- `vercel` CLI installed as a **devDependency** (project-local). John is
  already logged in (`whoami` → `johnclaudecm`).
- Live smoke (John approved): deployed `demo-lead-a` →
  `https://demo-lead-a.vercel.app` served the full homepage; then project
  deleted (`vercel project rm … --confirm-name …`), `.vercel/`, test leads,
  test media removed, registry back to `claims: []`.
- `templates/README.md` — new "Leads & deploy (P5)" section; switching +
  media docs updated.
- Verified: `npm run build` 5 routes static, TS clean, final tree =
  auto-detailing demo, registry empty, no untracked files.

## IN PROGRESS
Nothing — stopped after cleanup + build verification + commit + this handoff.

## Next 3 steps (P6: populate)
1. `sitebuilder populate <lead-id>`: AI writes `leads/<id>/business.yaml`
   real values (name, phone, hours, address, reviews…) and rewrites the
   VALUES in `leads/<id>/site-config.ts` — SHAPE must stay identical to
   the template (build type-checks against the active config).
2. Decide the AI call path/provider first (image provider returned
   "Invalid credential" back in P4 — keys may need John).
3. Then the existing chain: `sitebuilder media <lead-id> --niche <n>` →
   `sitebuilder deploy <lead-id>` (build gate already green).

## Key decisions (carried + new)
- **Injection path:** generate `src/site-config.ts` from the lead (John's
  pick over env/flag). Consumers read `@/site-config`; never re-introduce
  template-local imports of `site`.
- **Shape parity rule:** all niche site-configs expose the same fields
  (auto-repair carries empty `media`).
- Vercel: one project per lead (`vercel link --project <lead-id>`), deploy
  from repo root — Next builder detects `output: export` (worked live).
  Auth is always John's step; Claude must never authenticate.
- CLI flags: `deploy [--no-vercel] [--no-build]`, `new [--area]`.
- `.gitignore` gained `.vercel` + `.env*` lines appended by the Vercel CLI
  (redundant but kept so future deploys leave no diff).
- P4 unchanged: Pexels stock library, CSS salt-haze before/after, gallery
  slot order synced manually between `site.media.gallery[]` and `PHOTOS`.
- P3 unchanged: `templates/<niche>/` = source of truth, `src/` = active
  shell (5 switch spots, now automated by deploy), accent `#0f766e`,
  demo shop North York Auto Spa, prices are placeholders.

## Known bugs / open questions
- `.env.local` (VERCEL_OIDC_TOKEN) auto-created by the Vercel CLI in the
  repo root — gitignored, regenerated per deploy; leave/delete is John's call.
- `npm audit` highs/criticals all live in the `vercel` CLI's own tree
  (dev-only, noisy) — no safe auto-fix; not app code.
- Social fetch (`heroVideo`) not built — stays `''`.
- auto-repair has NO stock library — download one before populating a
  repair lead.
- Deploying an UNPOPULATED lead publishes template demo copy (deploy warns);
  populate before any real launch.
- No `use <niche>` command — switching active niche without a lead is the
  manual fallback documented in templates/README.md.
- Booking submit still no backend — P6.
- Detailing prices + winter $189 still placeholders — need John's numbers.
- Gallery tiles lazy-load — probe `naturalWidth`, don't trust first screenshot.

## Files next session MUST read first
1. AGENTS.md (CONTEXT HANDOFF rule)
2. HANDOFF.md (this file)
3. templates/README.md ("Leads & deploy (P5)" section)
4. cli/sitebuilder.mjs
5. leads/_template/business.yaml (the shape P6 must fill)
