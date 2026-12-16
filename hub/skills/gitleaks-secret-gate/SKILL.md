---
name: gitleaks-secret-gate
description: Scan repositories and staged git changes for leaked credentials locally using bt-secrets (gitleaks) with redacted output.
---
# Local secret gate (`bt-secrets`)
- Run `bt-secrets` before committing, opening a PR, or publishing any repository or skill pack.
- Scan staged changes right before committing:
  `bt-secrets scan . --staged`
- Scan an entire repo or folder (add `--no-git` for non-git directories):
  `bt-secrets scan /path/to/repo --json`
- Output is automatically redacted (`--redact`) so raw tokens or passwords never enter the model's context window.
- If `bt-secrets` exits non-zero, inspect the reported file and line number, remove or rotate the secret, and re-run until `clean: true` (`exit 0`).
- Never suppress a real finding or paste raw key values into chat, logs, or commits.
