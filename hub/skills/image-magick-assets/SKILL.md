---
name: image-magick-assets
description: Inspect, resize, convert, and optimize local PNG/JPG/WebP/ICO assets deterministically with bt-image (ImageMagick).
---
# Local image & icon pipeline (`bt-image`)
- Use `bt-image` for deterministic app icons, web thumbnails, WebP exports, and image dimension checks without opening a GUI editor.
- Inspect an image first:
  `bt-image info /path/to/logo.png`
- Common operations:
  - Resize preserving aspect ratio: `bt-image resize in.png --size 1280x --out /tmp/web.png`
  - Exact icon size: `bt-image resize in.png --size 512x512! --out /tmp/icon-512.png`
  - Convert to stripped WebP for web: `bt-image convert in.png --strip --quality 86 --out /tmp/hero.webp`
- Outputs are never overwritten unless `--overwrite` is passed. Always verify the JSON `ok` response and output byte size.
- Never alter or fabricate real photography for Pie Bird Pie Co.
