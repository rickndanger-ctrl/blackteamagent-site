---
name: mermaid-diagrams
description: Render Mermaid architecture, sequence, and state diagrams headlessly to SVG or PNG with bt-diagram (mermaid-cli).
---
# Headless Mermaid diagrams (`bt-diagram`)
- Use `bt-diagram` whenever an architecture overview, data flow, state machine, or sequence diagram is clearer visually than in prose.
- Write clean Mermaid syntax to a `.mmd` file first (quote node labels containing parentheses, brackets, or colons, e.g. `api["API (v2)"]`), then render headlessly:
  `bt-diagram render /tmp/arch.mmd --out /tmp/arch.svg --theme neutral --json`
- For dark-mode UIs or READMEs, pass `--theme dark --bg "#12141d"`. For PNG previews you want to inspect visually, output `.png`.
- Always check the exit status and non-zero output byte size before embedding or referencing the rendered diagram.
- Keep diagrams focused (6–15 nodes per view); split huge systems into overview + detail diagrams.
