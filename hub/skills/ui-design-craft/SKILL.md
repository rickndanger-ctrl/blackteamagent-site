---
name: ui-design-craft
description: Build clean, native-feeling interfaces and run a strict anti-AI-slop visual critique before shipping frontend changes.
---
# UI design craft & critique
- Aim for crisp, native, restrained interfaces. Reject generic "AI slop": no gratuitous frosted glass, neon-green/cyan glow gradients, rainbow badges, or decorative blur cards.
- Establish a clear visual hierarchy before writing CSS: one primary action per view, deliberate spacing rhythm, high-contrast readable typography, and restrained accent color usage.
- Respect existing brand tokens and component patterns in the repository rather than inventing a second style system.
- Design real empty, loading, and error states — never ship placeholder Lorem Ipsum or dead buttons.
- Before claiming a UI task is done, run a short self-critique on actual rendered output (screenshot or live DOM):
  1. Alignment & spacing consistency across desktop and narrow viewports.
  2. Keyboard focus states, contrast, and accessible labels.
  3. Any clutter that can be removed without losing function.
