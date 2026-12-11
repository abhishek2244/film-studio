# Local AI Drama Studio: System Architecture & Pipeline

> **Instructions for AI Agents:** Use this document as the architectural specification for building, automating, or extending the Local AI Filmmaking Studio.

---

## 1. High-Level System Architecture

```text
+-------------------------------------------------------------------+
|                   DIRECTOR / USER INTERFACE                       |
|         (Claude Artifact Studio Dashboard - Local App)            |
|  [Cast & Voices]  [Memory]  [Shot List]  [Take Viewer]  [Queue]   |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                AGENTIC ORCHESTRATION LAYER                        |
|               (Claude Desktop / Claude Code)                      |
|  - Environment & ComfyUI Setup      - Prompt Engineering          |
|  - Project Memory Management        - API Job Dispatching         |
|  - Redo Note Interpretation         - Overnight Queue Runner      |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                   LOCAL RENDERING ENGINE                          |
|                    (ComfyUI Backend API)                          |
|  [Image Gen] -> [Video Gen (x2 Takes)] -> [TTS Voice] -> [LipSync]|
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                 HARDWARE & HYBRID ESCALATION                      |
|  Primary: Local Gaming GPU  |  Fallback: RunPod  |  Hero: Cloud   |
+-------------------------------------------------------------------+
```

---

## 2. End-to-End Production Pipeline (7 Stages)

### Stage 1: Environment & Automated Installation
- **Goal:** Zero-friction setup of local generative models.
- **Agent Role:** Claude Code inspects local hardware (GPU/VRAM), installs ComfyUI, pulls required custom nodes, downloads model checkpoints (Image, Video, TTS, Lip-Sync), and verifies the local ComfyUI API endpoint.
- **Hardware Contingency:** If local VRAM is constrained (e.g., $\le 8\text{GB}$ VRAM), configure quantized/GGUF model variants or point the ComfyUI API endpoint to a **RunPod** GPU instance.

### Stage 2: Controller Dashboard Deployment
- **Goal:** Provide a single visual workspace to avoid juggling raw folders and JSON files.
- **Capabilities Required in the Dashboard:**
  - View and edit Character Sheets & Voice assignments.
  - Inspect and update the Shot List.
  - Side-by-side playback of generated takes (Take A vs. Take B).
  - Input field for **Redo Notes** per shot.
  - Status monitor for the **Overnight Render Queue**.

### Stage 3: Pre-Production & Continuity ("Memory")
Before generating any video, the AI must lock in continuity assets:
1. **Character Sheets:** Multi-angle or consistent reference portraits for every cast member.
2. **Voice Profiles:** Assigned local TTS voice models/clones per character.
3. **Project Memory:** A persistent state file tracking visual style, lighting rules, wardrobe, set design, and character relationships so prompts remain coherent across all scenes.
4. **Shot List:** Structured breakdown of the script into discrete shots with camera angles, dialogue, action prompts, and duration.

### Stage 4: Automated Multi-Take Shot Generation
For each shot in the Shot List, the pipeline executes:
1. **Keyframe / Image Generation:** Generate the base frame using Character Sheet references + Project Memory rules.
2. **Dual-Take Video Generation:** Generate **two distinct takes** per shot to give the director editorial choice and mitigate AI generation artifacts.
3. **Voice Synthesis:** Generate dialogue audio using the character's assigned voice profile.
4. **Lip-Sync Pass:** Apply lip-syncing to align the character's mouth movements in the selected video take with the synthesized audio.

### Stage 5: Review, Redo Notes & Overnight Queue
- **Human-in-the-Loop Review:** The director reviews takes in the dashboard, marks approved takes, and attaches plain-English **Redo Notes** to rejected shots (e.g., *"Camera pans too fast, keep character centered, warmer lighting"*).
- **Overnight Batching:** Claude reads all pending shots and Redo Notes, adjusts the underlying ComfyUI prompts/seeds/parameters, and dispatches them to an **Overnight Queue** so rendering completes unattended.

### Stage 6: Hybrid Cloud Escalation (Selective Quality Boost)
- **Rule of Thumb:** Do not waste cloud credits on standard dialogue, establishing shots, or B-roll.
- **Escalation Triggers:** Only route a shot to a paid cloud model (e.g., MAGI-2 or similar frontier video API) when:
  - Complex multi-character physical interaction is required.
  - Extreme camera choreography fails after 2–3 local retakes.
  - It is a critical "hero shot" (hook/climax) that defines viewer retention.

### Stage 7: Local Edit & Export
- Assemble approved lip-synced takes, background music, and SFX in a local NLE (Non-Linear Editor).
- Export final master at **$0 in AI generation fees** (excluding electricity or optional RunPod/hero-shot costs).
