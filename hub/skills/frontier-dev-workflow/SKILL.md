---
name: frontier-dev-workflow
description: Inspect, plan, implement and verify work without disrupting the desktop.
---
# Frontier development workflow
- Clarify the objective and constraints, inspect the existing project, and make a short plan before changing files.
- Run `bt-doctor` (or `bt-doctor --json`) to identify available tools and skills; do not assume a capability exists.
- Preserve unrelated user work and existing configuration. Make small, focused changes and inspect the resulting diff.
- Prefer headless commands and background-safe workflows; never take over or steal the user's desktop to test.
- Run relevant real checks and inspect actual output or artifacts. A code review alone is not a live test.
- Report what changed, evidence from checks, and any failures or untested behavior; do not claim success without verification.
- Never expose secrets or private data in output. Respect project instructions and explicit user boundaries.
