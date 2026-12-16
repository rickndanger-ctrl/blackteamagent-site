---
name: github-repo-ingest
description: Digest any public GitHub repository URL or local folder into a prompt-ready text file using bt-ingest (gitingest).
---
# GitHub repository digest (`bt-ingest`)
- Use `bt-ingest` to study an unfamiliar open-source GitHub repository quickly without manually cloning and hunting through dozens of files.
- Always write to `/tmp/` with `--json` first so you see `approx_tokens` before loading the digest into context:
  `bt-ingest https://github.com/owner/repo --out /tmp/repo-digest.txt --json`
- Filter large repositories with `--include` / `--exclude` and `--max-size` so the digest fits cleanly inside a local model's context window:
  `bt-ingest https://github.com/owner/repo --include "src/*" --exclude "*.test.*" --max-size 50000 --out /tmp/repo.txt --json`
- Never ingest private credential folders or `.env` files. Clean up `/tmp/` digests when done.
