# Opus test of /premium-site: HVAC (same inputs as the /basic-site HVAC runs)

Paste the prompt below into a **fresh session set to Opus**. Starting fresh keeps the usage numbers clean,
so you can compare them with the basic-site rows in `docs/basic-site-usage.md`. The prompt pre-answers every
question and reuses the saved references and photos, so no research, capture or photo agents run.
Output: the Next.js template `templates/hvac-northline/`.

## Prompt

```
Run /premium-site for HVAC: an Opus test using the same inputs as the /basic-site HVAC runs.
Read ~/.claude/skills/premium-site/SKILL.md and follow it, EXCEPT for these overrides. Every intake, pick
and build question is PRE-ANSWERED below, so do NOT call AskUserQuestion for them. Do NOT spawn research,
capture or photo agents.

PRE-ANSWERED
- Step 1 intake: niche = hvac. Shop = Northline Heating & Air, Columbus OH, phone (614) 555-0142 (demo),
  address 1480 W 5th Ave, Columbus, OH 43212, hours Mon-Fri 7am-7pm, Sat 8am-4pm, Sun emergency only,
  24/7 emergency line. Mood = bold colour. Skip showing the ledger lists.
- Steps 2-3 research/pick: SKIP. References: hero + services + service area/map = https://honest-colleagues-784004.framer.app/ ;
  reviews = https://www.smockhvac.com ; CTA/footer = https://bobsac.com
- Step 4 capture: SKIP. Copy basic/hvac-northline-opus/reference/1.png-5.png and REFERENCE.md into
  docs/reference/hvac-northline/. You MAY view the 5 PNGs once (they are the design brief).
  1 = hero, 2 = "how a visit works" route/steps (use it for services), 3 = reviews, 4 = service area ZIP check + map, 5 = CTA/footer.
- Photos: reuse the 4 photos John already approved in basic/hvac-northline-opus/images/ (+ CREDITS.md).
  Put them wherever this repo's templates keep media. Do not download new photos without asking John.
- Step 5 build answers: palette = cobalt + signal orange on cream; fonts = Bricolage Grotesque + DM Sans;
  tone = confident and warm; animation = refined, with one signature moment (the hero) and user-triggered motion
  only elsewhere; sections = follow the template layout in templates/README.md (homepage + stock pages).
- Step 6 hero: scroll-driven frost-to-amber shift (no cursor effects, no pulsing glow, no liquid metal).
  It must feel premium, not just a colour fade. Give it a touch fallback and respect prefers-reduced-motion.
- Use /ui-ux-pro-max (or frontend-design) for the build.

BUILD
- New template templates/hvac-northline/ (template.config.yaml niche: hvac). Follow templates/README.md and keep
  the same site-config.ts keys as the other templates (copy the shape from templates/auto-repair-graphite/).
  Add its row to the templates/README.md index.
- Do NOT open basic/hvac-northline/ or basic/hvac-northline-opus/ code. This is a blind test of the premium skill.
- Mobile-first, no new npm deps. Preview with node cli/sitebuilder.mjs demo hvac-northline.
- Check: 375px overflow JS check, plus 1 screenshot at 375 and 1 at 1440. If the browser pane is popped out and
  the scroll effect is frozen, one real wheel scroll wakes it up.
- Then STOP and wait for John's review (Step 7). Do not run the polish pass or Step 9 until he replies.
- Cost note: this run is on Opus. At the end run /explain-usage and add a row to docs/premium-site-usage.md
  (create it with the same columns as docs/basic-site-usage.md) labelled "Opus, premium-site". Commit locally.
  No push, no deploy.
```
