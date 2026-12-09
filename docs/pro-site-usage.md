# /pro-site usage log

| Date | Niche / demo | Effective tokens | Agents | Turns | Slop-check | Notes |
|------|--------------|------------------|--------|-------|------------|-------|
| 2026-12-09 | HVAC / Limestone Heating & Cooling rematch → `basic/hvac-kingston-pro/` (Opus) | ~690k effective (2.89M cache reads, 101k cache writes, 35k output) | 0 (layout library + reused photos) | 27 | 0 FAIL / 0 WARN, first run (baseline basic/hvac-kingston: 5 FAIL / 3 WARN, 18 pts) | Split stage, slate + signal red, balance beam, repair-vs-replace estimator. Split: writing files 34%, shell 32%, skills/questions 18%, preview 16%. vs basic/hvac-kingston ~1.69M effective. Awaiting John's review |
| 2026-12-09 | HVAC / Limestone round 2 → `basic/hvac-kingston-v3/` (Opus, master on.energy) | ~209k context at close; 5-hour plan window 68% used | 2 Sonnet research (86.6k + 89.6k tokens) | ~60 tool calls | 0 FAIL / 1 WARN (accent, reference-matched) first run | Chrome recon → SPEC.md, Pexels snowfall video (0.8 MB), 4 rich parts + emergency-check tool. Awaiting John review |
