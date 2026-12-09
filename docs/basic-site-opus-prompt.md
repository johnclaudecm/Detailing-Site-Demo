# Opus re-run of /basic-site HVAC (same inputs as the Sonnet run)

Paste the prompt below into a fresh session set to **Opus**. It pre-answers every question
and reuses the saved references and photos, so no research or capture agents are needed.
Output goes to `basic/hvac-northline-opus/` so it can be compared with the Sonnet build.

## Prompt

```
Run /basic-site for HVAC, build 2 (Opus re-run of the Sonnet build that John rejected as "looks pretty trash").
Read ~/.claude/skills/basic-site/SKILL.md and follow it, EXCEPT these overrides. All intake/pick/build
questions are PRE-ANSWERED below: do NOT call AskUserQuestion for them. Do NOT spawn research, capture or photo agents.

PRE-ANSWERED
- Step 1 intake: niche HVAC; shop = Northline Heating & Air, Columbus OH, phone (614) 555-0142 (demo); mood = bold colour.
- Steps 2-3 research/pick: SKIP. Reference sites chosen: hero + services + map = https://honest-colleagues-784004.framer.app/ ;
  reviews = https://www.smockhvac.com ; CTA/footer = https://bobsac.com
- Steps 4-5 capture/photos: SKIP. Reuse basic/hvac-northline/reference/ (1.png-5.png, REFERENCE.md) and
  basic/hvac-northline/images/ (+CREDITS.md). Copy them into basic/hvac-northline-opus/. John already approved these 4 photos.
  You MAY view the 5 reference PNGs once (they are the design brief); do not view raw/ slices.
- Step 6 build answers: scroll-driven hero = frost-to-amber shift (no cursor effects, no pulsing glow, no liquid metal);
  palette = cobalt + signal orange on cream; fonts = Bricolage Grotesque + DM Sans; tone = confident and warm.
- Use /ui-ux-pro-max (or frontend-design) for the build.

KNOWN PROBLEMS WITH THE SONNET BUILD (basic/hvac-northline/, do not copy its look; aim for much higher polish):
generic template feel, flat sections, weak hierarchy, little visual personality vs the references.
Study the references hard. Go for distinctive layout, strong type scale, real depth and refined motion. The hero shift
should feel premium, not just a colour fade.

BUILD
- Output: basic/hvac-northline-opus/index.html, styles.css, main.js, images/. Vanilla, no deps, opens from index.html, mobile-first.
- prefers-reduced-motion disables scroll effects; tel: call button; reviews; hours + Google Maps iframe;
  every shop detail has a data-field attribute.
- Step 7 check only: 375px overflow JS check + 1 screenshot at 375 and 1 at 1440 (serve via the "basic" launch.json entry,
  edit its --directory to basic/hvac-northline-opus; the pane shows file:// as static snapshots so JS will not run there).
- Then STOP and wait for John's review (Step 8). Do not run the polish pass or Step 10 until he replies.
- Cost note: this run is on Opus. At the end run /explain-usage and add a row to docs/basic-site-usage.md labelled "Opus"
  so it can be compared with the Sonnet row. Commit locally. No push, no deploy.
```
