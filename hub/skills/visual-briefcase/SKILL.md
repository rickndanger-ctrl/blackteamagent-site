---
name: visual-briefcase
description: Gather visual references, plan, build, and verify in a linear workflow. Use for visual or interface implementation tasks.
---
# Visual Briefcase

Follow these stages in order; finish each before starting the next.

1. Gather: Use `bt-web images "query" --limit 3` to find 2-3 reference images and check sources and reuse rights. When useful, render a concept sketch with `bt-media image "concept prompt" --provider nano-banana`; it falls back to local Open Media Studio if the Gemini API key is absent. Alternatively, use `bt-youtube` to check tutorials. Pie Bird Pie Co. uses real photos only; never generate substitutes.
2. Plan: Before writing code, lock a four-step checklist with concrete deliverables and a verification method.
3. Build: Execute one checklist step at a time using tools scoped to that step. Preserve existing work.
4. Verify: Run a deterministic verifier or headless screenshot, inspect the result, and fix only the failing lines. Repeat verification and report evidence and unresolved failures.
