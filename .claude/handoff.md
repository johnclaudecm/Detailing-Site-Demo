# Session handoff

**Updated:** 2026-12-03 (/premium-site steps 1–5 done in the worktree; build next)
**Resume mode:** pickup
**Engine:** none (freeform build)

## ▶ CURRENT (2026-12-03): build Lumen Auto Atelier in `.worktrees/premium-site`
- **Done:**
  - npm install and UI/UX Pro Max 2.2.3, both in the worktree only. The uipro files are untracked under `.claude/skills/` and need a fresh session to load.
  - Intake, research, top 10, picks and 12 section screenshots, all approved by John.
- **Read first:** `.worktrees/premium-site/docs/reference/auto-detailing-atelier/BUILD.md`. It has the shop, fonts, colour, motion, sections and remaining steps. REFERENCE.md sits next to it. Commit f1637d6 is on `test/premium-site`.
- **Next:** in a fresh session opened in the worktree, run `/ui-ux-pro-max` → build `templates/auto-detailing-atelier/` → premium-site steps 6–9.
- The older notes below are still valid background.

## Links
- Live demo (Noir V2 detailing): https://apexdetail-demo.vercel.app
- GitHub code (private): https://github.com/johnclaudecm/Detailing-Site-Demo
  - branch `site-html` = built static export (out/) only, pushed
- GitHub GHL export (PUBLIC): https://github.com/johnclaudecm/apex-detail-ghl
- Partner brief (Claude Docs): https://claude.ai/artifact/4HWKmy2YU1R8fC7mJWkeof

## Where we are
Noir V2 detailing is live. John's buddy needs the site on GoHighLevel (GHL), so we made a public repo
with plain HTML pages + one styles.css + images/fonts, all linked by full jsDelivr URLs
(`https://cdn.jsdelivr.net/gh/johnclaudecm/apex-detail-ghl@main/...`). Verified: renders like the live demo,
12/12 images + fonts load. JS parts (booking steps, slider, carousel arrows, mobile menu) are static there.

## What just happened (this session)
- John said: do NOT update the partner brief or rebuild repair yet ("we are doing this later").
- Explained custom domain needed to hide vercel.app (~$10–15/yr, one domain + subdomain per lead). John hasn't bought one.
- Explained adding his buddy as collaborator (GitHub app can't; use Safari → repo Settings → Collaborators).
- Rebuilt out/ from HEAD and pushed it alone as branch `site-html` on the private repo.
- Made `scripts/ghl-export.mjs` (out/ → plain HTML/CSS/images, CDN URLs, scripts stripped, video autoplay)
  and pushed its output to the new public repo `apex-detail-ghl`. Local copy: `ghl-site/` (own git repo,
  excluded via .git/info/exclude).
  Re-run: `node scripts/ghl-export.mjs out ghl-site https://cdn.jsdelivr.net/gh/johnclaudecm/apex-detail-ghl@main`
  then commit + push inside ghl-site/. jsDelivr caches @main up to ~12h after updates.

## The exact next action (2026-12-02): FIRST /premium-site TEST BUILD
John wants a 2nd premium detailing design, built with monokern's "$10k website" workflow
(x.com/monokern/status/2071246711222055363). Plan: `~/.claude/plans/i-actually-wanna-make-composed-sedgewick-*.md`.
- **Global skill** `/premium-site` is at `C:\Users\JohnClaudeDev\.claude\skills\premium-site\SKILL.md`, with
  `ledger.md` next to it (sites used / liked / disliked).
- **Isolated worktree:** `.worktrees/premium-site` on branch `test/premium-site`, excluded via `.git/info/exclude`.
  It needs `npm install` inside it before the first build. ALL test work happens there; main, noir-v2 and the live demo stay untouched.
  Merge only if John likes the result.
- **uipro-cli 2.2.3 (UI/UX Pro Max) vetted:** clean. No install scripts. Default `init` copies bundled
  templates (no network). Python scripts are stdlib-only and only write a design-system .md. Install ONLY in the
  worktree, ONLY after John's OK: `npx --yes uipro-cli@2.2.3 init --ai claude` (no `--global`, no `--legacy`).
  `--legacy` would download the latest GitHub release zip, which is unvetted.
- **Steps:** `cd .worktrees/premium-site` → `npm install` → (uipro install if OK'd) → `/premium-site`. Niche = auto detailing.
  Intake → 2 Sonnet research agents → top 10 → John picks → capture → build prompt → hero effect → review → polish → ledger.

Older, still pending: help John's buddy paste the site into GHL, or swap booking to a GHL form/calendar.

## Pending decisions (owner must answer)
- Meeting outcomes (calls/build split, money split, booking backend, hosting, next niches) → then update partner brief + HANDOFF.md.
- Repair V2 look (Noir re-skin vs own look) — John said later.
- Custom domain to hide vercel.app — John to buy one and give the name.
- Buddy's GitHub username, if John wants me to send the collaborator invite.

## Last memory (embedded)
no-deploy-until-confirmed: Do NOT git push or vercel deploy after each fix round. Commit locally only.
Push + redeploy only when John explicitly says it's done / time to ship. Why: "a waste of usage".
(This session's pushes were explicit John requests: site-html branch + public GHL repo.)

## State of the tree
main, handoff + scripts/ghl-export.mjs committed locally (not pushed). Nothing half-done.
`ghl-site/` is a separate repo, clean, pushed to apex-detail-ghl.
