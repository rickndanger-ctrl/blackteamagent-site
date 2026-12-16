---
name: local-deep-research
description: Run a structured, multi-step cited research loop locally using bt-web, bt-crawl, bt-doc, and bt-youtube with bounded context.
---
# Local deep research workflow
- Use this workflow when a question requires comparing multiple sources, verifying recent technical specs, or synthesizing a cited brief locally without blowing out a local model's context window.
- **Step 1 — Scope & Questions:** Break the topic into 3–5 concrete sub-questions and define what counts as primary evidence (official docs, GitHub repos, release notes, papers).
- **Step 2 — Discover:** Use `bt-web` (or `firecrawl-mcp` / `context7-mcp` if enabled) to gather candidate URLs, plus `bt-youtube` for technical talks or transcripts.
- **Step 3 — Extract Cleanly:** Fetch primary pages with `bt-crawl <url> --out /tmp/src-N.md --json` and convert local PDFs/reports with `bt-doc <file> --out /tmp/doc-N.md --json`. Read only the relevant sections.
- **Step 4 — Cross-Check & Cite:** Verify conflicting claims across at least two primary sources. Separate verified facts from assumptions and include exact source URLs and dates.
- **Step 5 — Synthesize:** Deliver a concise, decision-ready brief with a summary table and clear next recommendation; remove temporary `/tmp/` scratch files when done.
