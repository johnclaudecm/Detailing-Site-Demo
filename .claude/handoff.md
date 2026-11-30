# Session handoff

**Updated:** 2026-11-30 ~16:30 (GHL export repo made public; repair + brief still parked)
**Resume mode:** pickup
**Engine:** none (freeform build)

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

## The exact next action
Wait for John. Likely: help his buddy paste into GHL (CSS → page Custom CSS; body → Custom HTML element),
or swap booking to a GHL form/calendar.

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
