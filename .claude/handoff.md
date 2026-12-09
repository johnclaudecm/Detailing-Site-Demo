# Handoff

**Updated:** 2026-12-10 02:27 (local)
**Resume mode:** pickup
**Engine:** none (freeform /premium-site review + mobile polish loop, finished)

## Where we are
The multi-page HVAC demo **Brightwell Heating & Air** (`basic/hvac-kingston-premium/`) is done and is
**John's favourite build** ("I really like this site, it's high quality"), scored 8.8/10.
Tagged `hvac-kingston-premium-v1`, pushed to GitHub (origin/main + tag). **Not deployed anywhere.**
Everything learned is written down in `basic/hvac-kingston-premium/PLAYBOOK.md`.

## What just happened (this session)
- Footer rebuilt calm, Coastal-style + Staton legal row (Privacy/Terms/Accessibility/Sitemap); blog (3 posts) + policies page.
- Booking: month calendar + time list on desktop (fits, no scroll, faded "Today"), swipe day strip on phones.
- Phones: awards shelf auto-loops as a carousel; call bar became a floating frosted navy pill that hides
  whenever a Book + Call pair is already on screen; weather card tucks under the hero photo; blog teaser hidden.
- Polish from the scorecard: darker body text, hero photo scroll zoom, Google ★ 4.9 badge by reviews,
  every blog post has its own photo (no image used 3×).
- Every page checked at 375px and 1280px: no overflow, no broken images.
- Memory updated: `sites-we-made` (#12 = favourite) + new `premium-site-patterns`; premium-site ledger updated.

## The exact next action
Nothing open on Brightwell. Next session: whatever John picks, e.g. a new niche demo built from
`basic/hvac-kingston-premium/PLAYBOOK.md`, or prepping Brightwell for a real lead when a shop says yes.

## Pending decisions (owner must answer)
- Deploy Brightwell to Vercel/GHL? Only when John says so (standing rule: no deploy until confirmed).

## Last memory (embedded)
premium-site-patterns: Brightwell (`basic/hvac-kingston-premium`) is John's favourite build. Defaults from now on:
floating frosted call-bar pill that hides when Book + Call already show; award/badge rows loop as a carousel on
phones; calm Coastal-style footer with Privacy/Terms/Accessibility/Sitemap + blog; booking calendar + time list that
fits with no inner scroll, faded "Today", swipe strip on phones; no photo used 3×; stock photos fine for demos;
trim the home page on phones; placeholder blog/policy copy is fine until sale. Read PLAYBOOK.md before the next
premium/multi-page build and check every page at 375px before handover.

## State of the tree
Branch `main`, clean and pushed (head 1897cab + this handoff commit). Only untracked item:
`basic/hvac-kingston/reference/raw/` (older Kingston build, not this session's — left alone).
Preview server: `.claude/launch.json` → "premium" (port 4190).
