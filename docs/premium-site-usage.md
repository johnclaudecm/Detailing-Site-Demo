# /premium-site usage log

One row per run. Fill from `/explain-usage` at the end of the build.

| Date | Niche / demo | Session total tokens | Research agent (Sonnet) | Haiku agents | Build turns | Notes |
|------|--------------|----------------------|-------------------------|--------------|-------------|-------|
| 2026-12-09 | HVAC / Northline Heating & Air → `templates/hvac-northline/` (Opus, premium-site) | ~13.78M raw (13.48M cache reads, 221k cache writes, 85k output); ~2.21M effective | 0 (skipped, reused basic-site refs) | 0 (reused refs + 4 approved photos) | 1 | Opus. Effective split: instructions 25%, preview checks 23%, shell (copy/sed/type-check) 23%, writing files 22%, replies 3%, app/task list 2%, skills 1%. No subagents. John rejected it ("I don't like the site"); fresh Kingston re-run prompt in docs/basic-site-kingston-prompt.md |
