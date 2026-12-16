---
name: tdd-systematic-debug
description: Disciplined test-first development and root-cause debugging loop designed to keep local models focused and deterministic.
---
# TDD & systematic debugging
- **Reproduce first:** Never guess at a bug fix. Write or run a minimal failing command or test that proves the bug exists and capture the exact error output.
- **Isolate root cause:** Trace the failure to the specific line, state transition, or contract mismatch before editing. Avoid shotgun edits across multiple files.
- **Red → Green → Verify:**
  1. Add or update a focused regression test that fails on the current code.
  2. Implement the smallest clean fix that makes the test pass.
  3. Run the relevant full test suite and inspect `git diff` to ensure zero unintended regressions.
- **No silent workarounds:** Do not weaken assertions, skip failing tests, or swallow errors to force a green run.
- Report exact commands run, pass/fail counts, and any uncovered edge cases honestly.
