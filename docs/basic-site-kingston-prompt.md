# Fresh /basic-site HVAC run: Kingston, Ontario (Opus decides everything)

John rejected `templates/hvac-northline/` (Opus /premium-site, 2026-12-09). This is a clean re-run:
a new shop, new references, new photos, and no pre-answers. Opus picks every answer the skill would
normally ask John for. Paste the prompt below into a fresh session set to **Opus**.

## Prompt

```
Run /basic-site for HVAC: a fresh Opus build for a Kingston, Ontario heating & cooling company.
Read ~/.claude/skills/basic-site/SKILL.md and follow it, with ONE override: do NOT call AskUserQuestion.
At every point where the skill would ask John (intake, shop details, mood, reference pick, photo pick,
build questions), make the best call yourself as a senior designer would for a Kingston HVAC company,
then list your decisions in one short block (one line each, with a reason) and keep going without waiting.

CONTEXT
- John rejected the last two HVAC attempts. Do NOT open or reuse anything from basic/hvac-northline/,
  basic/hvac-northline-opus/, templates/hvac-northline/ or docs/reference/hvac-northline/.
- Do NOT reuse the old references (honest-colleagues-784004.framer.app, smockhvac.com, bobsac.com), the old
  palette (cobalt + orange on cream), the old fonts (Bricolage Grotesque + DM Sans), the frost-to-amber hero,
  or the old shop name "Northline". Start from zero.
- Read the ledger (~/.claude/skills/premium-site/ledger.md) and the design-taste memory first.
  Never use a Disliked site. John's taste: crisp, reference-matched effects; no cursor effects, no pulsing
  glow, no liquid metal, nothing gimmicky.

YOUR CALLS (decide, don't ask)
- Shop: invent a believable demo shop in Kingston, ON (name, 613 phone marked demo, real-looking Kingston
  street address, hours incl. emergency line, services, the areas it serves around Kingston).
  Canadian context: CAD + HST, en-CA spelling, Ontario details (e.g. TSSA-licensed gas technicians,
  furnace + AC + heat pumps, Enbridge-area rebates where relevant; keep claims generic, no fake awards).
- Mood, palette, fonts, sections, copy tone and the hero idea: your choice, the best fit for this business.
- References: run the skill's capped Sonnet research agent as written, then pick the best ones yourself.
- Photos: download new Pexels photos per the skill (CREDITS.md), and pick the best yourself.
- Before spawning any agent, say how many and on which model (standing rule).

BUILD
- Output: basic/hvac-kingston/ (index.html, styles.css, main.js, images/, reference/). Vanilla, no deps,
  opens from index.html, mobile-first. prefers-reduced-motion respected; tel: call button; reviews;
  hours + Google Maps iframe; every shop detail has a data-field attribute.
- Use /ui-ux-pro-max (or frontend-design) for the build. Aim high: distinctive layout, strong type scale,
  real depth, refined motion. It must not look like a generic template.
- Step 7 check only: 375px overflow JS check + 1 screenshot at 375 and 1 at 1440 (serve via the "basic"
  launch.json entry with --directory set to basic/hvac-kingston). If the browser pane is popped out and a
  scroll effect looks frozen, one real wheel scroll wakes it up.
- Then STOP and wait for John's review (Step 8). Do not run the polish pass or Step 10 until he replies.
- At the end: run /explain-usage and add a row to docs/basic-site-usage.md labelled "Opus, Kingston fresh run".
  Commit locally. No push, no deploy.
```
