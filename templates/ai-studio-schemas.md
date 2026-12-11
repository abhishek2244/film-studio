# AI Filmmaking Project: Directory Structure & Data Schemas

> **Usage:** Feed this file to your AI coding assistant (Claude Code, Cursor, etc.) to scaffold the exact folder structure and data contracts needed to run a Local AI Drama Studio.

---

## 1. Recommended Project Directory Structure

```text
/ai-drama-studio/
├── dashboard/                  # Installed Claude Artifact Studio Controller App
├── comfyui_workflows/          # Exported ComfyUI API JSON templates
│   ├── 01_character_sheet.json
│   ├── 02_keyframe_image.json
│   ├── 03_image_to_video.json
│   ├── 04_tts_voice.json
│   └── 05_lipsync.json
├── project_memory/             # Persistent continuity & planning files
│   ├── memory.md               # Global style, lighting, tone, & world rules
│   ├── cast.json               # Character sheets & voice profile mappings
│   └── shot_list.json          # Master shot list, take status, & redo notes
├── queue/                      # Overnight batch runner
│   ├── queue_manager.py        # Script to dispatch jobs to ComfyUI API
│   └── overnight_queue.json    # Pending render jobs
└── renders/                    # Organized output assets
    ├── characters/
    ├── keyframes/
    ├── takes/                  # shot_001_takeA.mp4, shot_001_takeB.mp4
    ├── audio/
    └── final_lipsync/
```

---

## 2. Project Memory Schema (`project_memory/memory.md`)

```markdown
# Project Memory: [Drama Title]
- **Genre & Tone:** [e.g., Modern Urban Thriller, tense, cinematic]
- **Visual Style:** [e.g., 35mm film grain, anamorphic lens, moody teal/amber lighting]
- **Aspect Ratio:** [e.g., 9:16 vertical for micro-drama / 16:9 widescreen]
- **Continuity Rules:**
  - Keep character wardrobes strictly locked to `cast.json` unless a scene explicitly specifies a change.
  - Maintain consistent eye-level camera framing for dialogue exchanges.
```

---

## 3. Cast & Voice Schema (`project_memory/cast.json`)

```json
{
  "characters": [
    {
      "id": "char_01",
      "name": "Elena",
      "visual_prompt": "Woman in her late 20s, sharp features, dark trench coat, rain-slicked hair",
      "reference_sheet_path": "renders/characters/elena_sheet.png",
      "voice_profile": {
        "engine": "local_tts",
        "voice_id": "elena_calm_dramatic",
        "pitch_shift": 0,
        "speed": 1.0
      }
    }
  ]
}
```

---

## 4. Shot List & Redo Notes Schema (`project_memory/shot_list.json`)

```json
{
  "project": "Episode_01",
  "shots": [
    {
      "shot_id": "S01_001",
      "scene": 1,
      "character_ids": ["char_01"],
      "camera_angle": "Medium Close-Up, slow push-in",
      "image_prompt": "Elena standing under a neon-lit awning at night, looking off-camera",
      "video_motion_prompt": "Subtle breathing, rain falling in background, slow camera push-in",
      "dialogue": "You told me this was over three years ago.",
      "render_target": "local_comfyui",
      "takes": [
        { "take_id": "A", "path": "renders/takes/S01_001_A.mp4", "status": "rejected" },
        { "take_id": "B", "path": "renders/takes/S01_001_B.mp4", "status": "pending_review" }
      ],
      "redo_notes": "Take A had too much head movement. Keep face steady for lip-sync.",
      "lipsync_path": null,
      "approved": false
    }
  ]
}
```

---

## 5. Agent Prompting Guidelines (For Your AI Assistant)
When instructing your AI model to operate this studio:
1. **Always read `memory.md` and `cast.json` first** before writing or revising any shot prompt.
2. **Enforce 2-Take Generation** by default for every new or revised shot, varying the random seed between Take A and Take B.
3. **Process `redo_notes` deterministically:** Translate user feedback into specific prompt/parameter adjustments (e.g., CFG scale, motion strength, negative prompts) before pushing the job to `overnight_queue.json`.
4. **Flag Cloud Escalations:** If a shot fails local generation 3 times, mark `"render_target": "cloud_escalation"` and notify the director.
