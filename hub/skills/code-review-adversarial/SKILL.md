---
name: code-review-adversarial
description: Run a structured, evidence-backed adversarial review of git diffs and pull requests before merging.
---
# Adversarial code review
- Review the actual diff (`git diff` or `git diff main...HEAD`) line by line — never rubber-stamp based on a summary alone.
- Check five failure classes in order of severity:
  1. **Correctness & edge cases:** null/empty inputs, race conditions, off-by-one errors, silent error swallowing, and broken exit codes.
  2. **Security & secrets:** command injection, path traversal, unsanitized URLs, leaked keys/tokens (run `bt-secrets scan . --staged`).
  3. **Contract & regression risk:** API/schema drift, broken callers, missing migrations, or weakened tests.
  4. **Scope discipline:** unrelated edits, leftover debug prints, or unrequested refactors.
  5. **Verification proof:** confirm real build/test commands were executed and passed.
- Report findings ranked Critical → High → Medium → Low with exact `file:line` references and concrete fixes. If clean, state explicitly what was verified and any untested gaps.
