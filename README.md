# Kachehri – The Courtroom (AI-animated film)

_Last updated: 12 Dec 2026_

The working folder for the AI-animated adaptation of Sunil (Sonny) Jhamb's courtroom-drama script *Kachehri*. It's self-contained: copy the whole `film-project` folder to the editing computer and everything moves with it.

## Who does what

| Person | Role |
| --- | --- |
| Sunil (Sonny) Jhamb | Writer, producer, director, editor. Owns the script and all creative decisions |
| Abhishek | AI and technology lead: pipeline, tools, generation, consistency, tech budget |
| Claude ("Vik" persona) | AI filmmaking assistant: script notes, planning, prompts, critique |

## Current status

- **Phase:** pre-production. Sunil approved all 16 script changes and chose a **series of 10–15-minute episodes**.
- **Now:** entertainment first. Only five liability must-fixes are mandatory (AGENTS.md section 5); the legal review in `docs/legal/` is optional reference.
- **Season-based series:** Season 1 ends with Sapna escaping; Season 2 brings her to justice. Draft in `planning/season-plan.md`, awaiting Sunil.
- **Still open:** episode count, Season 2 route, rating, target platform, MiniMax H3 commercial licence.
- **Local studio:** ComfyUI install under way on the home PC; see `planning/local-studio-setup.md`.
- **Next for Abhishek:** the free 25-second pilot (`production/pilot/pilot-plan.md`).
- **Next for Claude:** Season 1 Episode 1 script, after Sunil approves the season plan.

## Folder map

```
film-project/
├── README.md                     ← start here (humans)
├── AGENTS.md                     ← instructions for ANY AI assistant (source of truth)
├── CLAUDE.md, GEMINI.md          ← point to AGENTS.md
├── ONBOARDING-PROMPT.md          ← paste-in prompt for AIs that can't read the folder
├── script/                       ← new script drafts (kachehri_<scope>_vNN.md)
├── templates/
│   ├── DOCUMENT-TEMPLATE.md      ← how every formal document is made (house style)
│   └── docx/                     ← template engine, builder, starter spec, Word .dotx
├── docs/
│   ├── original/                 ← Sunil's original .doc script and synopsis (never edit)
│   ├── review/                   ← documents sent to Sunil for feedback (+ specs/ = their JSON sources)
│   ├── legal/                    ← legal review of the script (+ specs/)
│   └── reference/
│       ├── script-text/          ← plain-text copies of the originals (searchable)
│       └── Production_Roadmap_Runway_2026-10-05.pdf
├── planning/
│   ├── project-bible.md          ← single source of truth: team, story, characters, style, tools
│   ├── decisions-log.md          ← every decision, dated, with its status
│   ├── season-plan.md            ← Season 1 episode breakdown + Season 2 arc
│   ├── zero-cost-stack.md        ← free AI tools for every production step
│   ├── session-log.md            ← dated summary of each working session
│   ├── local-studio-pipeline.md  ← local ComfyUI studio design
│   ├── local-studio-setup.md     ← what is installed on the home PC, and the next step
│   ├── script-refresh-notes.md   ← full script analysis and proposed changes
│   ├── industry-primer-and-tools.md ← pipeline, roles, tool stack, consultant checklist
│   └── budget-and-roadmap.md     ← cost scenarios and timeline comparison
├── production/
│   ├── trailer/                  ← Season 1 trailer guide (trailer-plan.md)
│   └── pilot/                    ← 25-second proof of concept
│       ├── pilot-plan.md         ← shot list, prompts, workflow
│       ├── 01_keyframes/  02_video/  03_audio/  04_edit/  05_exports/
└── prompts/                      ← Claude project setup (persona, brief, tooling rules)
```

## File naming for production assets

`<shot>_<type>_v<version>.<ext>`, for example `S01_key_v03.png`, `S01_vid_v02.mp4`, `VO_oath_v01.wav`. Keep every rejected take in a `_rejects/` subfolder. The rejects tell you your takes-per-shot rate, which drives the budget.

## Moving to the editing computer

1. Copy the entire `film-project` folder (an external SSD is best once video exists).
2. Install DaVinci Resolve (free) and point its project media to `production/`.
3. In Claude, connect the new location of this folder to the "Film Project" project. Claude reads `README.md` and `planning/` to pick up where we left off.
4. Online accounts (Gemini, Kling, Runway, Sarvam, ElevenLabs, Suno) are tied to logins, not this computer. Keep the logins in a password manager, never in this folder.

## Working with another AI

Any AI that can open this folder: tell it **"Read AGENTS.md and follow it."** For a browser chat that can't, use `ONBOARDING-PROMPT.md`. Keep section 4 of `AGENTS.md` and the logs in `planning/` current; that is how the next assistant catches up.

## Online copies

- GitHub repository: `git@github.com:abhishek2244/film-studio.git` (`main`), containing the full project history.
- Claude Project "Film Project" holds `claude/project-bible.md` (kept in sync with `planning/project-bible.md`).
- Claude Docs: "Kachehri — Film Plan" and "Kachehri — Proposed Script Changes" (editable online versions).
