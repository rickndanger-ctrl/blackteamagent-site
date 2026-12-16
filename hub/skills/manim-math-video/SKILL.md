---
name: manim-math-video
description: Render crisp programmatic explainer animations and technical diagrams headlessly to MP4/GIF using local Manim and FFmpeg.
---
# Headless Manim animations (`manim`)
- Use `manim` to generate clean programmatic explainer videos, architecture walkthroughs, and math/data animations locally.
- Keep scenes self-contained in a single `.py` file with explicit dimensions, high-contrast typography, and restrained colors (no cluttered overlapping labels).
- Render fast draft previews first (`-ql` = 480p15), then render final HD (`-qh` = 1080p60) only after verifying the draft:
  `manim -ql scene.py MainScene -o /tmp/preview.mp4`
- Always verify the output MP4 with `bt-ffmpeg probe /tmp/preview.mp4` and extract a check frame (`bt-ffmpeg thumb /tmp/preview.mp4 --at 00:00:02 --out /tmp/check.png`) to catch clipped text before delivering.
- Never use `--preview` (`-p`) during headless runs so you do not steal desktop focus.
