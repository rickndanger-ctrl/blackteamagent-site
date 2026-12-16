---
name: ast-grep-refactor
description: Structural AST code search and safe multi-file refactoring with bt-ast (ast-grep).
---
# Structural AST search & refactoring (`bt-ast`)
- Use `bt-ast` instead of fragile regexes whenever searching or refactoring functions, imports, calls, or types across files.
- Search first to confirm exact matches:
  `bt-ast search 'oldFn($A, $B)' src/ --lang ts`
  Add `--json` when you need exact file/line locations for programmatic checks.
- Always preview a rewrite before modifying files (dry-run is the default):
  `bt-ast rewrite 'oldFn($A, $B)' --rewrite 'newFn($B, $A)' src/ --lang ts`
- Apply only after inspecting the preview matches:
  `bt-ast rewrite 'oldFn($A, $B)' --rewrite 'newFn($B, $A)' src/ --lang ts --apply`
- After `--apply`, inspect `git diff` and run the project's real test or build command before reporting success.
- If `bt-ast` reports `ast-grep` is missing, tell the user to install it (`brew install ast-grep`) rather than falling back to blind global find-and-replace.
