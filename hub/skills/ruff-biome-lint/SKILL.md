---
name: ruff-biome-lint
description: Run sub-second local linting and safe auto-fixes for Python (ruff) and JS/TS/JSON/CSS (biome) via bt-lint.
---
# Fast local linting & formatting (`bt-lint`)
- Run `bt-lint check` after editing Python, JavaScript, TypeScript, JSON, or CSS files so lint and syntax errors are caught locally in milliseconds.
- Read-only check (auto-detects Python and web files in the target path):
  `bt-lint check src/ --json`
- Apply safe auto-fixes only when requested or after inspecting the findings:
  `bt-lint fix src/`
- Narrow to one toolchain with `--only python` or `--only web` in mixed repos.
- Always inspect `git diff` after `bt-lint fix` and run the repository's real test suite before reporting completion.
