# Session handoff

**Updated:** 2026-12-03 (late) — Atelier V2 polished, approved, pushed; GHL files ready for both V2s
**Resume mode:** pickup
**Engine:** none (freeform build)

## Links
- Live demo (Noir V2 detailing): https://apexdetail-demo.vercel.app
- GitHub code (private): https://github.com/johnclaudecm/Detailing-Site-Demo — main pushed at 9cf76f3+
- GitHub GHL export for Noir V2 (PUBLIC): https://github.com/johnclaudecm/apex-detail-ghl
- Partner brief (Claude Docs): https://claude.ai/artifact/4HWKmy2YU1R8fC7mJWkeof

## Where we are
Six templates exist (see `templates/README.md`). The newest, **auto-detailing-atelier-v2** (Lumen Auto
Atelier, Oakville), is polished, approved by John, pushed to GitHub, and is the active demo in src/.
John said it does NOT go on Vercel. Both detailing V2s (Noir V2 + Atelier V2) have GHL-ready files
(plain HTML + one CSS + images/fonts, no JS). Nothing is uploaded to GHL.

## What just happened (this session)
- Merged premium-site worktree work was already on main; rescued the `ui-ux-pro-max` skill into
  `.claude/skills/` (05d5a0d), deleted the worktree + `test/premium-site` branch.
- Made `templates/auto-detailing-atelier-v2/` as a separate copy of atelier V1 (V1 frozen).
- Critique round 1 (2 Sonnet critics, brief `docs/reference/auto-detailing-atelier/CRITIC-BRIEF.md`):
  sales 6.5 / design 8 → fix groups A, B, C → round 2: sales 8 / design 8 → round-2 fixes (bb3be24).
  John: "looks good, I like it". Skipped by John: SUV-pricing FAQ, tagline rewrite, statement-band swap,
  Process pre-blur, hide-header-on-scroll.
- GHL: `scripts/ghl-export.mjs` now takes `[template] [extra.css]` and finds Next 16 CSS in
  `_next/static/chunks/`. Noir V2 re-exported into `ghl-site/` (only class names changed; committed
  locally there, NOT pushed). Atelier V2 exported into `ghl-atelier/` (own local repo, no remote) with
  `scripts/ghl-nojs-atelier.css`; previewed with no JS — renders correctly.
- Screenshot method that works: headless Chrome + CDP script scrolling one viewport at a time
  (a tall `--window-size` stretches 100svh heroes). Script lived in the session scratchpad; the recipe is in HANDOFF.md.

## The exact next action
Nothing is in flight. When John wants Atelier on GHL: he creates PUBLIC repo
`johnclaudecm/lumen-atelier-ghl` (exact name — the export's jsDelivr URLs expect it, or re-run the
export with a new name), then push `ghl-atelier/` to it. Otherwise the roadmap next step stands:
first real lead, or P8 TeamLeadHub import.

## Pending decisions (owner must answer)
- When/whether to create `lumen-atelier-ghl` and hand Atelier to the GHL partner.
- Whether to push the refreshed `ghl-site/` commit (cosmetic only; jsDelivr caches @main ~12h).
- Older, still open: meeting outcomes (split, booking backend, hosting, next niches) → partner brief;
  Repair V2 look; custom domain to hide vercel.app; buddy's GitHub username for a collaborator invite.

## Last memory (embedded)
sites-we-made (excerpt): 6. **auto-detailing-atelier-v2** — Lumen Auto Atelier, polish copy of atelier
(own media lib). 2026-12-03 critique round 1 (groups A trust, B a11y, C mobile; commits
ae541f2/7277bda/c95f71b): sales 6.5→8, design 8→8. Round 2 fixes bb3be24 (focus bugs, Google source,
mobile rows, contrast, pills, 13px labels; John skipped the SUV-pricing FAQ). Not re-scored yet.
✅ John approved it 2026-12-03 ("looks good, I like it"). Pushed to GitHub; John said it does NOT need
Vercel. Active demo, not deployed.

## State of the tree
main, clean, pushed (only this handoff commit on top). Active template = auto-detailing-atelier-v2.
`ghl-site/` (separate repo): 1 local commit ahead of apex-detail-ghl, not pushed.
`ghl-atelier/` (separate repo): 1 commit, no remote. Both are in .git/info/exclude.
Local demo servers were stopped.
