# Reference Summary: Local $0 AI Drama Studio Workflow

> **Purpose:** Machine-readable and human-readable reference document for an AI filmmaking project, derived from Andy Lo's tutorial on building a local, zero-API-fee AI drama production pipeline.

---

## 1. Source Metadata
- **Video Title:** I Paid $0 to Make These Dramas on My PC (Full Claude Artifacts Workflow)
- **Creator:** Andy Lo (`@andylokcl`)
- **URL:** `https://youtu.be/DXOE3ul3v7k`
- **Core Paradigm:** Agentic Local Video Production (Claude Desktop/Code + Claude Artifacts Dashboard + ComfyUI)
- **Cost Benchmark:** ~$15 per 3-minute drama on cloud platforms (e.g., MAGI-2) vs. **$0 in AI API fees** on a local gaming PC (or low-cost rented GPU via RunPod).

---

## 2. Core Thesis & Strategic Value
Cloud-based AI video generators (like MAGI-2) produce strong visual quality, but iterating on multi-shot short dramas quickly becomes expensive (~$15 for 3 minutes, scaling rapidly with retakes). 

This workflow solves the cost and orchestration bottleneck by:
1. **Decoupling Orchestration from Rendering:** Using **Claude Desktop (Code tab)** as the studio manager/installer/orchestrator while offloading all heavy media generation to **ComfyUI** running local open-source models.
2. **Unified Studio Control:** Building and installing a custom **Claude Artifact Dashboard** as a local app to centralize planning, shot reviewing, redo notes, and queue management.
3. **Structured Continuity ("Memory"):** Maintaining character sheets, voice profiles, and a persistent project `Memory` file so characters and scenes stay consistent across shots.
4. **Asynchronous Batching:** Utilizing an **overnight render queue** with automated multi-take generation (e.g., 2 takes per shot) to maximize local GPU utilization without manual babysitting.
5. **Hybrid Cloud Escalation:** Keeping 90%+ of production at $0 locally, while defining clear criteria for when to spend money on a cloud model for "hero shots."

---

## 3. Video Structure & Timestamp Breakdown

| Timestamp | Section | Key Focus & Deliverables |
| :--- | :--- | :--- |
| **00:00** | `$15 on MAGI-2, or $0 on your PC` | Cost comparison between cloud APIs and local generation; showcase of final local AI drama output. |
| **00:45** | `The dashboard that runs the studio` | Demo of the custom Claude Artifact dashboard installed as a standalone app for viewing and managing every shot in one interface. |
| **02:00** | `What you need (and RunPod if you don't have a GPU)` | Hardware requirements (local gaming PC with sufficient VRAM) and cloud GPU fallback strategy using **RunPod**. |
| **02:45** | `Set up ComfyUI and the models` | Using **Claude Code** to automate the installation of ComfyUI, custom nodes, and open-source image/video/audio/lip-sync models. |
| **04:00** | `Build and install your controller` | Prompting Claude to generate the studio controller dashboard as an Artifact and installing it locally to bridge the UI with ComfyUI. |
| **05:20** | `Plan the drama: cast, voices, Memory` | Pre-production setup: generating character reference sheets, assigning voice profiles, initializing project `Memory`, and drafting the shot list. |
| **07:00** | `Make the shots, redo notes, overnight queue` | Execution loop: Claude triggers image generation, creates 2 video takes per shot, synthesizes voices, applies lip-sync, logs redo notes, and queues batch jobs overnight. |
| **08:40** | `Cloud quality when you need it` | Decision framework for escalating specific complex shots to paid cloud video models when local models fall short. |
| **09:10** | `Edit, export, and what it actually cost` | Final local assembly, editing, export, and transparent breakdown of actual production costs ($0 in AI generation fees). |

---

## 4. Core Tech Stack
- **Orchestrator & Installer:** Claude Desktop App (Code tab / Claude Code)
- **Studio UI / Controller:** Claude Artifacts (exported/installed as a local web/desktop app)
- **Local Rendering Engine:** ComfyUI (`https://github.com/comfyanonymous/ComfyUI`)
- **Compute Options:**
  - *Primary:* Local Gaming PC (NVIDIA GPU recommended; higher VRAM improves speed and model capacity)
  - *Fallback:* RunPod (`https://www.runpod.io`) for on-demand cloud GPU rental if local VRAM is insufficient (e.g., 8GB cards like RTX 3060 Ti may require quantized models or RunPod).
- **Hybrid Escalation:** Cloud video models (e.g., MAGI-2 or equivalent) reserved strictly for hero/complex shots.
