# /basic-site usage log

One row per run. Fill from `/explain-usage` at Step 10.

| Date | Niche / demo | Session total tokens | Research agent (Sonnet) | Haiku agents | Build turns | Notes |
|------|--------------|----------------------|-------------------------|--------------|-------------|-------|
| 2026-12-09 | HVAC / Northline Heating & Air (Sonnet 5.5) | not measured (/explain-usage not run) | 76,661 | 191,738 (107,594 sort + 84,144 photos) | 1 | John: "looks pretty trash". Rejected before review/polish. Re-run on Opus with docs/basic-site-opus-prompt.md |
| 2026-12-09 | HVAC / Northline Heating & Air, build 2 (Opus) → `basic/hvac-northline-opus/` | ~3.88M raw (3.71M cache reads, 119k cache writes, 47k output); ~868k effective | 0 (skipped, reused build 1) | 0 (reused build 1 refs + photos) | 1 | Opus. Effective split: writing files 35%, Step 7 preview checks 26%, skill loads 17%, copy/tally 13%, instructions 9%. Awaiting John's Step 8 review |
| 2026-12-09 | HVAC / Limestone Heating & Cooling, **Opus, Kingston fresh run** → `basic/hvac-kingston/` | ~5.86M raw (5.68M cache reads, 132k cache writes, 42k output) main; ~1.69M effective incl. agents | 173k effective (1 Sonnet: 8 refs) | 474k effective (Haiku photos 239k + Haiku slice sort 234k) | 1 | Opus, no AskUserQuestion. Effective split: instructions 20%, agents 38%, writing files 15%, shell 10%, preview 7%, skills 5%. Refs: johnpawson / kinfolk / vitsoe / mjolk / studioilse. Awaiting John's Step 8 review |
