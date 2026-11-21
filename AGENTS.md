# AGENTS.md

## CONTEXT HANDOFF (standing rule for this whole project)

You are on MiMo-V2.6-Flash. Your reasoning quality drops as context grows.
You cannot see your own token count, so use these triggers instead.

Trigger a handoff when ANY of these is true:
1. A roadmap phase (P1, P2, P3...) is finished. Always hand off between phases.
2. I tell you the context meter is at 40% or higher.
3. You notice yourself re-reading files you already read, forgetting a decision,
   or a task has gone 25+ tool calls without finishing.

When triggered, do this and nothing else:
1. Write or overwrite HANDOFF.md in the repo root with:
   - Current phase + what is DONE (file paths)
   - What is IN PROGRESS and exactly where you stopped
   - Next 3 concrete steps
   - Key decisions + why (stack, naming, design choices, anything I approved)
   - Known bugs or open questions
   - Files the next session MUST read first (max 5)
   Keep it under 150 lines. Facts only, no recap of the conversation.
2. Commit it: git commit -am "handoff: <phase> <status>"
3. Stop and print exactly:
   "HANDOFF READY. Run /new (or /clear), then /pickup."

The /pickup command lives at .opencode/command/pickup.md. Its content:
"Read HANDOFF.md, then read only the files it lists. Summarize the current
state in 5 bullets, confirm the next step with me, then continue. Follow the
CONTEXT HANDOFF rule from AGENTS.md."

## Project context

Cold-call demo site generator. One repo, niche templates (auto repair, auto
detailing first), per-lead homepage personalization, one Vercel deployment
per lead, exclusivity registry (one client per niche per area), mobile-first
hard requirement. See PLAN.md if present, else HANDOFF.md.
