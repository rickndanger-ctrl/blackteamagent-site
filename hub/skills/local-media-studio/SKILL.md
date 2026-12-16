---
name: local-media-studio
description: Generate media with bt-media and respect the Pie Bird real-photo rule.
---
# Local media studio
- Run `bt-media doctor` to see backend availability before starting.
- `bt-media image "prompt" --out /absolute/path.png [--seed 42]` uses Open Media Studio on Mini 1; remote machines delegate over SSH and copy the result back.
- `bt-media video "prompt" --out /absolute/path.mp4 [--seed 42]` uses the same local backend; rendering can take time and requires available local models.
- Local generation uses local compute with no per-generation API charge. Do not promise speed or availability.
- Only when explicitly requested, use `--backend higgsfield`; it requires authentication and may incur charges.
- Pie Bird Pie Co. uses real photos only: never generate imagery or video for Pie Bird. Find licensed real photos instead.
- Inspect command exit status and output file before claiming a generation succeeded.
