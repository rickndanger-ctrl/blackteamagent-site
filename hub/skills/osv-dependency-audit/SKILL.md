---
name: osv-dependency-audit
description: Scan project lockfiles for known CVEs and security vulnerabilities locally using bt-audit-deps (Google OSV-Scanner).
---
# Dependency vulnerability audit (`bt-audit-deps`)
- Run `bt-audit-deps` before shipping a release, merging dependency updates, or onboarding an unfamiliar codebase.
- Scan the project root (add `-r` for monorepos with nested lockfiles):
  `bt-audit-deps . --recursive --json`
- Supports `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `uv.lock`, `requirements.txt`, `Cargo.lock`, `go.mod`, `Package.resolved`, and more.
- Review each returned CVE `id`, affected `package@version`, and `source` lockfile. Prioritize high-impact upgrades and re-run `bt-audit-deps` + the real test suite after bumping versions.
- Never silently ignore a finding; if a vulnerability has no upstream fix yet, document it explicitly for the user.
