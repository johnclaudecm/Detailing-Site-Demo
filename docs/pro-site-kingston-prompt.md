# /pro-site test: Kingston HVAC rematch

Paste into a fresh session (Opus, so it compares fairly with the Opus Kingston build).

```
/pro-site

Test run of the new anti-slop skill. HVAC Kingston rematch, apples-to-apples with basic/hvac-kingston.

Intake is pre-answered, skip the intake question:
- Niche: HVAC. Reuse the shop: Limestone Heating & Cooling, 1146 Princess St, Kingston ON K7M 3E1,
  (613) 555-0147 (demo). Mon-Fri 7:30-6, Sat 8-2, Sun closed, emergency 24/7. Serves Kingston,
  Amherstview, Bath, Odessa, Sydenham, Inverary, Gananoque, Wolfe Island, Napanee.
- Mood: your recommendation, but it must pass the fingerprint gate in docs/FINGERPRINTS.md. It has to look
  clearly different from basic/hvac-kingston (no limestone/cream + brass, no Instrument Serif, no window-reveal hero).
- References: use docs/layouts/hvac.md (0 research agents).
- Photos: copy basic/hvac-kingston/images/ (keep CREDITS.md), 0 photo agents.
- Output: basic/hvac-kingston-pro/

Follow the skill exactly: BRIEF.md, fingerprint gate, then ONE AskUserQuestion for signature move, free-sample
tool and hero idea. Build. slop-check must end with 0 FAIL. Then the 2 screenshots and the scorecard.
Baseline to beat: basic/hvac-kingston scores 5 FAIL / 3 WARN (18 slop points).
Commit locally, no push, no deploy. Log usage in docs/pro-site-usage.md.
```
