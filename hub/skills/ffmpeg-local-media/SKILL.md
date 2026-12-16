---
name: ffmpeg-local-media
description: Probe, trim, extract audio, capture thumbnails, and transcode local media safely with bt-ffmpeg.
---
# Local media processing (`bt-ffmpeg`)
- Use `bt-ffmpeg` for deterministic, headless media operations instead of hand-assembling raw `ffmpeg` flag strings.
- Always probe first to check duration, resolution, codecs, and streams:
  `bt-ffmpeg probe /path/to/video.mp4`
- Common presets:
  - Trim without re-encoding: `bt-ffmpeg trim in.mp4 --start 00:00:05 --duration 10 --out /tmp/clip.mp4`
  - Extract audio track: `bt-ffmpeg audio in.mp4 --out /tmp/audio.mp3`
  - Capture a frame for visual inspection: `bt-ffmpeg thumb in.mp4 --at 00:00:02 --out /tmp/frame.png`
  - Transcode / resize for web: `bt-ffmpeg convert in.mov --width 1280 --crf 23 --out /tmp/web.mp4`
- Outputs are never overwritten unless `--overwrite` is explicitly passed. Always verify the JSON `ok` result and output byte size before claiming success.
- Pair with `local-media-studio` for media workflows; never alter or fabricate real photography for Pie Bird Pie Co.
