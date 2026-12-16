---
name: repo-context-pack
description: Pack a codebase or subfolder into a token-counted, AI-friendly context file using bt-pack (repomix).
---
# Repository context packing (`bt-pack`)
- Use `bt-pack` when onboarding to an unfamiliar codebase or preparing a clean architectural map for a local model's context window.
- Scope tightly first with a subfolder or `--include` glob so output stays well within the active model's context limit:
  `bt-pack src/ --out /tmp/bt-repo-pack.md --compress --json`
- Use `--compress` for large repositories to keep function/type signatures while stripping verbose implementation bodies.
- Use `--ignore` to exclude fixtures, snapshots, or generated bundles that waste tokens.
- Read the reported `approx_tokens` from `--json` before loading the packed file into context; if it exceeds ~25% of the model's context window, re-pack a narrower directory.
- Never pack secret files, `.env` files, or private vaults. Inspect the output path and clean up temporary `/tmp/` packs when finished.
