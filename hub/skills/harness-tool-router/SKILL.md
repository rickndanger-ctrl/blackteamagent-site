---
name: harness-tool-router
description: Master routing table telling local models the exact best CLI, skill, MCP server, and memory rule for every task (coding, web, video, images, data, 3D, security, computer use). Load first when starting a multi-tool task.
---
# Black Team Harness — Master Tool & Memory Router

Run `bt-doctor --json` if unsure what is installed on this machine. Never guess or hallucinate a tool.

| Need | Primary CLI / MCP | Load Skill | Notes |
| :--- | :--- | :--- | :--- |
| **Coding & AST Refactor** | `bt-ast`, `bt-lint`, `bt-pack` | `ast-grep-refactor`, `ruff-biome-lint`, `repo-context-pack` | Prefer `bt-ast` over regex; dry-run before `--apply`. |
| **Debugging & PR Review** | `git diff`, project test suite | `tdd-systematic-debug`, `code-review-adversarial` | Reproduce first, then minimal fix + regression test. |
| **Secrets & CVE Audit** | `bt-secrets`, `bt-audit-deps`, `bt-skill-audit` | `gitleaks-secret-gate`, `osv-dependency-audit` | Run before every commit/PR; secrets stay redacted. |
| **Web Browsing & UI Test** | `chrome-devtools-mcp` or `playwright-mcp` | `chrome-desktop-browser` | Live DOM, screenshots, network/console inspection. |
| **Web Search & Scraping** | `bt-web`, `bt-crawl`, `firecrawl-mcp`, `context7-mcp` | `crawl4ai-web-markdown`, `local-deep-research` | Use `context7-mcp` for fresh library docs; `bt-crawl` for JS pages. |
| **GitHub Repo Study** | `bt-ingest`, `bt-youtube` | `github-repo-ingest` | Digest remote repos to `/tmp/` and check token count first. |
| **Video Gen & Editing** | `bt-media video`, `bt-ffmpeg`, `manim` | `local-media-studio`, `ffmpeg-local-media`, `manim-math-video` | Probe with `bt-ffmpeg probe`; headless renders only. |
| **Image Gen & Assets** | `bt-media` (Mini 1 DreamShaper 8), `bt-image` | `generate-images-bt-media`, `image-magick-assets` | Local-only images; real photos only for Pie Bird Pie Co. |
| **Design & Diagrams** | `bt-diagram`, `figma-mcp` | `ui-design-craft`, `visual-briefcase`, `mermaid-diagrams` | Clean native UI; zero AI slop. |
| **Data & Documents** | `bt-sql`, `bt-doc`, `sqlite-mcp`, `postgres-mcp` | `duckdb-local-sql`, `doc-to-markdown` | Summarize with `bt-sql inspect` before querying raw rows. |
| **3D & Game Dev** | `bt-godot`, `bt-blender-export`, `godot-mcp`, `blender-mcp` | `godot-blender-gamedev` | Headless exports and structured scene-tree edits. |
| **Computer Use (Desktop)** | Hermes `computer_use` (opt-in) | `frontier-dev-workflow` | Prefer headless CLIs first; never steal desktop focus silently. |

## Memory & Context Rules
- **Persistent memory:** Use Black Team's built-in memory vault automatically. Do not enable a second memory plugin and never read or write `~/.local/share/black-team/vault` directly.
- **Context hygiene:** Write large outputs (`bt-pack`, `bt-ingest`, `bt-crawl`, `bt-doc`) to `/tmp/` with `--json` first, check `approx_tokens` / `characters`, and read only the needed sections.
