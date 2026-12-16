---
name: visual-research-before-building
description: Research visual references and check sources before building interfaces and 3D scenes.
---
# Visual research before building
- Before designing a UI, website or 3D scene, identify the visual goal and gather relevant references.
- Use `bt-web search "query" --limit 5` and `bt-web fetch "https://..." --max-chars 8000` to read sources.
- Use `bt-web images "query" --limit 5` for real reference images, optionally adding `--download-dir /path`.
- Check each image's source, attribution and license before reuse; a search result is not permission to use it.
- `bt-web screenshot "https://..." --out /tmp/reference.png` uses a headless browser; inspect the screenshot and report failures honestly.
- For Blender exports run `bt-blender-export script.py --expect-out /absolute/path.glb`; never launch the Blender GUI for the export workflow.
- Pie Bird Pie Co. uses real photos only; do not generate substitute images or video.
