---
name: godot-blender-gamedev
description: "Build, validate, debug and launch Godot 4 3D games using headless Blender exports and the Black Team CLI tools."
---

# Godot 4 and headless Blender game development

Use this workflow whenever building or changing a Godot 4 3D game. Preserve existing project files; do not scaffold over an existing project.

1. Start a new project with `bt-godot new <project_dir> --name "Game Name"`, or inspect an existing project's `project.godot`, scenes and scripts before editing.
2. Generate 3D GLB assets strictly through the headless wrapper: `bt-blender-export <script.py> --expect-out <project_dir>/models/<asset>.glb`. The Blender Python script must export to the same output path. Pass additional script arguments after `--` when needed. Never launch Blender's GUI for this workflow.
3. After EVERY edit, run both `bt-godot check <project_dir>` and `bt-godot smoke <project_dir>`. Fix every reported file and line, then repeat both commands until each exits 0. Do not claim success when either fails or cannot run. Headless checks do not prove the visible game looks correct.
4. Only after both check and smoke exit 0, launch the playable window using `bt-godot play <project_dir>`. Re-run both checks after any subsequent edit before launching again.

Use tabs consistently for GDScript indentation. Do not declare `name` on nodes or `position` on Node3D/Node2D; these are inherited properties. Prefer a Node3D or CharacterBody3D scene with a Camera3D and DirectionalLight3D, positioned so the game scene is visible. Fix the exact error reported instead of repeatedly guessing at syntax.
