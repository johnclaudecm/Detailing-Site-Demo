# Build brief: auto-detailing-atelier (premium-site test, steps 5–9)

Approved by John 2026-12-03. Work ONLY in `.worktrees/premium-site` (branch `test/premium-site`).

## Shop (invented demo, approved)
- **Lumen Auto Atelier**, Oakville ON. Serves Oakville, Burlington and Mississauga. Phone 905-555-0142.
- **Hours:** Tue–Fri 8–6, Sat 9–4, Sun–Mon by appointment.
- **Services:**
  - Signature Wash & Decon $149
  - Interior Restoration $249
  - Paint Correction: 1-step $549 / 2-step $899
  - Ceramic Coating: 3-yr $1,199 / 7-yr $1,899
  - PPF front clip from $1,850
  - Maintenance plan $99/mo

## Design decisions (John)
- **Style:** minimal luxury, light editorial.
  - Base: warm cream (Driessen) + near-black ink.
  - Accent: **deep racing green**.
- **Fonts:** **Instrument Serif** for headlines (thin, large) + **Geist** for body. Load via `next/font/google`, no npm deps. No Inter.
- **Motion:** "rich but calm".
  - Pinned process steps, scroll word-reveal, hover tiles, smooth fades.
  - Lighter on phones; everything off under `prefers-reduced-motion`.
  - No intro screen, no pulsing glow, no liquid metal.
- **Sections, in order:**
  1. Floating nav card (ref 8)
  2. Full-bleed video hero with serif headline (refs 1, 9)
  3. Numbered service rows with faint photo (ref 3)
  4. Hover photo tiles with `/ PROTECT` captions (ref 5)
  5. Pinned 3-step process `01 / 03` + word reveal (refs 11, 10)
  6. Package cards with "From $" and arrow (ref 2)
  7. Before/after slider (John's BMW pair, reuse)
  8. Review slider `01 | 03` (ref 7)
  9. Statement band (refs 4, 12)
  10. 5-step booking
  11. FAQ
  12. Footer

## Build rules
- **Design skill:** start with `/ui-ux-pro-max`, installed at `.claude/skills/ui-ux-pro-max`. It needs a fresh session to load.
- **Template:**
  - New template `templates/auto-detailing-atelier/`; follow `templates/README.md` (6 switch spots).
  - Copy the `site-config.ts` shape from `templates/auto-detailing-noir-v2/` so populate/deploy work.
  - `niche: auto-detailing`.
- **Preview:** `node cli/sitebuilder.mjs demo auto-detailing-atelier`.
- **Mobile-first is required:** test at 375px with no overflow. No new npm deps without John's OK.
- **Media:** reuse `public/media/auto-detailing*` stock. Prefer bright/light clips, and note any gaps for John.
- **Never** push or deploy. Commit locally on `test/premium-site` only.

## Remaining /premium-site steps
- **6. Hero effect:** propose ONE restrained effect with radius, easing and layers. It needs a touch fallback and must respect reduced-motion.
- **7. Review:** John scrolls and lists issues. Fix all of them in one batch and one commit.
- **8. Polish:** grade typography, colour, hierarchy, animation, mobile and copy 1–10. John picks which points to fix; fix those in one batch.
- **9. Ledger:** update `~/.claude/skills/premium-site/ledger.md` with every site shown:
  - **Used:** porsche, nvn, topaz, driessen, forge.
  - **Shown, not picked:** dluxeworld, silverdrive, xpel, cardetailcalgary, payanamuseum.
