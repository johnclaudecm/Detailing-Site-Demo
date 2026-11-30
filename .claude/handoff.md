# Session handoff

**Updated:** 2026-11-30 (Noir V2 shipped; partner brief updated for today's meeting)
**Resume mode:** pickup
**Engine:** none (freeform build). Next: repair-niche rebuild at Noir V2 quality

## Links
- Live demo (Noir V2 detailing): https://apexdetail-demo.vercel.app
- GitHub (private): https://github.com/johnclaudecm/Detailing-Site-Demo
- Partner brief (Claude Docs): https://claude.ai/artifact/4HWKmy2YU1R8fC7mJWkeof

## Where we are
`templates/auto-detailing-noir-v2` is done and shipped. Critique r4–r7 plateaued at sales ~8.0 / design ~8.2
(noise ±0.2). It's live on Vercel and pushed to GitHub. The partner brief (rev 13) lists what's settled
(pricing; first niches = auto detailing + auto repair) and what's being decided at the meeting (calls vs. build
split, money split, booking form backend, hosting, next niches).

## What just happened (this session)
- r4–r7 critique rounds applied (docs/noir-v2-critique-r4..r7.md). Day & time is now a required booking step.
- Deployed to apexdetail-demo.vercel.app (scripts/demo-vercel.json = cleanUrls + Next 16 prefetch rewrite).
  Redeploy steps are in HANDOFF.md under "Shipped demo".
- Renamed the GitHub repo to Detailing-Site-Demo and pushed.
- Partner brief updated with the meeting status and a "Repair ← NEXT" tracker row.

## The exact next action
Rebuild `templates/auto-repair` to Noir V2 quality as a new template (e.g. `auto-repair-v2`). Mirror
noir-v2's structure, components and motion rules, and keep site-config shape parity. Use the plan →
build → critique loop (2 Sonnet critics, r3 briefs) the way Noir V2 did. Read `docs/noir-v2-plan.md` and
`templates/auto-detailing-noir-v2/` first.

## Pending decisions (owner must answer)
- Meeting outcomes (calls/build split, money split, booking form backend, hosting account, next niches).
  When John reports them, update the partner brief and HANDOFF.md.
- Repair V2 direction: same dark Noir look re-skinned, or its own palette and look? Ask before building.

## Last memory (embedded)
no-deploy-until-confirmed: Do NOT git push or vercel deploy after each fix round. Commit locally only.
Push + redeploy only when John explicitly says it's done / time to ship. Why: "a waste of usage".

## State of the tree
main, clean, in sync with origin except this handoff commit (local only).
Optional leftovers: r7 ⚑ #8–#10, #11, [B] #12; r5 #12; r4 #10/#11.
