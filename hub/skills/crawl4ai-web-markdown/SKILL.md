---
name: crawl4ai-web-markdown
description: Crawl web pages and JS-rendered docs locally into clean LLM-ready Markdown using bt-crawl (crawl4ai).
---
# Local web crawling to Markdown (`bt-crawl`)
- Use `bt-crawl` when you need clean, structured Markdown from documentation pages, blog posts, or JS-rendered sites locally without a paid scraping API.
- For longer pages, save to a temporary file first so you can inspect character count before loading into context:
  `bt-crawl "https://example.com/docs" --out /tmp/page.md --json`
- For short pages, omit `--out` to print bounded Markdown directly to stdout (capped by `--max-chars`, default 40,000).
- Never attempt to bypass CAPTCHAs, anti-bot walls, or paywalls; if a page is gated or blocked, report it honestly to the user.
- Pair with `bt-web` for search discovery and `local-deep-research` for multi-source synthesis.
