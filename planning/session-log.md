# Session log

A dated summary of each working session with Claude. Newest first.

## 2026-12-12 — Local studio install (stage 1) and the project-folder-as-memory rule

- **Project status review:** pre-production; all planning done, no media, script drafts or studio install yet.
- **Abhishek asked for a local ComfyUI studio** with MiniMax H3 (pictures + video), Fish Audio Drama 3 (voices), LongCat Avatar (lip-sync), Stable Audio 3 (music), Qwen3-ASR (captions) and SeedVR2 (sharpening).
- **Findings:** the PC has an **AMD RX 9070 XT (16 GB)**, 31 GB RAM, and only 19 GB free on C:, so everything goes on F:. All six models have open weights, but most are tested only on NVIDIA. **MiniMax H3 needs a paid licence for commercial use**: open decision.
- **Plan:** install in three stages and test each on the AMD card. Abhishek approved stage 1 (ComfyUI AMD v0.48.0, SeedVR2 3B int8, Qwen3-ASR 1.7B, Stable Audio 3 Medium). Downloads were in progress at the end of this entry. Full record and the next steps: `planning/local-studio-setup.md`.
- **New standing rule (Abhishek):** all context and memory live in this folder so any harness or model can continue; added to `AGENTS.md` section 5.

## 2026-12-11 — Git repository and GitHub sync

- Initialised the project as a Git repository on `main`, with repository-local identity **Abhishek Singh <vamp2244@gmail.com>**.
- Configured `origin` as `git@github.com:abhishek2244/film-studio.git`; committed and pushed the full project to `main` (initial commit `ffc853f`).
- Pre-commit checks found no files over 50 MB or high-confidence credential patterns. No passwords or API keys are stored in the project.
- **Home-PC handoff:** clone the repository, set the same repository-local identity, and read `AGENTS.md` plus this log before continuing. At handoff, `main` is clean and fully synced with `origin/main`.

## 2026-10-23 — Zero-cost tool stack

- Abhishek will use AI for every step himself (no team) and wants to spend ₹0 if possible.
- Claude researched current free tiers and wrote `planning/zero-cost-stack.md`: Gemini (images), Google Flow / Kling / PixVerse (video, daily credits), Wan 2.2 on Kaggle (clean open-source route), Sarvam / ElevenLabs (voice), FreeLipSync / Magic Hour (lip-sync), YouTube Audio Library (music), Freesound, Upscayl, DaVinci Resolve, CapCut. Sora is gone (shut April 2026).
- Trailer plan updated to the free tools.

## 2026-10-23 — Season 1 trailer guide

- Sunil has approved whatever changes Abhishek makes; the team wants a Season 1 trailer first.
- Claude wrote `production/trailer/trailer-plan.md`: concept "Aap Judge Hain" (viewer as judge, ends on a Guilty/Not Guilty comment poll), 75 s beat sheet, 45 s vertical and 15 s teaser cuts, 5 character reference prompts, 22-shot list with keyframe and motion prompts, voice/music/sound notes, release ideas.
- Abhishek clarified: Claude is the source and guide only; the team creates media with other tools. An empty animatic artifact Claude had started was left unfilled.

## 2026-10-23 — Season-based series

- Sunil wants a season-based series: Season 1 ends with the murderer (Sapna) getting away; truth prevails in Season 2.
- Claude drafted `planning/season-plan.md`: Season 1 as 10 episodes (~12 min) with an ending hook per episode, finale = Ashish convicted, Sapna escapes abroad with Sameer; Season 2 routes to justice (the Power-of-Attorney lure, Sameer turning witness, Arjun's prank-call con); seeds to plant in Season 1.
- Waiting on Sunil: approve the Season 1 ending, episode count and Season 2 route.

## 2026-10-23 — Tone recalibration

- Abhishek: the legal review went too deep; the show is entertainment (humour, mystery, engagement), not a documentary.
- New rule: only five liability must-fixes are mandatory (see AGENTS.md section 5). Procedure, courtroom conventions and the heroes' rule-bending stay as creative licence. The full legal review is kept as optional reference.
- Climax back to Sunil's choice; next step is the episode breakdown.

## 2026-10-12 — Legal review of the script

- Abhishek added a "Supreme Court Lawyer" persona to the Claude Project; Claude reviewed the whole script in that persona (AI legal information, not an enrolled advocate's opinion).
- Output: `docs/legal/Kachehri_Legal_Review.docx` (spec in `docs/legal/specs/`): opinion in brief, how a Delhi murder trial really runs, 16 scene-by-scene findings with fixes, climax analysis, content/rights compliance, old→new section table.
- Key findings: hero commits several offences (evidence removal, false complaint, blackmail) and sabotages his own client; trial procedure follows Bollywood (gavel, "My Lord" in a Sessions Court, accused as witness, surprise evidence); Sapna's confession is not privileged.
- Recommended climax: **Option B** — Arjun knows but can't prove it, partly because he pocketed the headlight glass; win via Nadeem's evidence, a fresh FIR, a Look Out Circular and Dr. Sameer turning approver; Arjun faces the Bar Council.
- Pilot change needed: no gavel in shot 9 (Indian courts don't use them).
- Correction: the red-bike stalker is **Nadeem** (hired by Parveen), not Sumit; meeting brief fixed and rebuilt.

## 2026-10-12 — Sunil's decisions

- Sunil **approved all 16 proposed changes**.
- Format decided: a **series of 10–15-minute episodes** (replaces the feature option).
- Abhishek will **review the script from a legal point of view** before the rewrite starts; Claude waits until he's done.
- Still open: climax option (A/B), rating, ending of the final trial, number of episodes.

## 2026-10-12 — Kick-off session

**Inputs reviewed**
- Original synopsis and full script (`docs/original/`, about 23,000 words, 2006–07).
- Abhishek's Runway production roadmap PDF (`docs/reference/`, prices checked 5 Oct 2026).

**What we discussed and produced**
1. **Script review.** The premise, twist and courtroom realism hold up. Needed changes: all law moves from IPC/CrPC/Evidence Act to BNS/BNSS/BSA (since 1 Jul 2024); rework four scenes (rape case settled by marriage, Arjun slapping Sapna, regional caricature prank calls, celebrity voice prank); fix the climax privilege hole (Sapna isn't Arjun's client); fog becomes smog; add a social-media "media trial". Details: `script-refresh-notes.md`.
2. **Industry primer.** Pipeline, roles, current tool stack with prices checked 12 Oct 2026, consultant-proofing checklist. Details: `industry-primer-and-tools.md`.
3. **Pilot plan.** A 25-second cold open, 9 shots, free tools, no lip-sync. Details: `production/pilot/pilot-plan.md`.
4. **Budget comparison.** The roadmap PDF's $4.5k–15.2k is tool spend only. The hybrid estimate of ₹1.5–5 crore included a paid crew. For a solo-AI route at ~90 min, the estimate is ₹10–15 lakh tools + ~₹1 lakh legal, over 2–3 years as a side project. Runway's Unlimited plan is closed to new subscribers (1 Jun 2026). Details: `budget-and-roadmap.md`.
5. **Direction from Abhishek:** keep human dependencies (actors, artists) to a minimum.
6. **Roles clarified:** Sunil is writer, producer, director and editor; Abhishek leads AI and tech.
7. **Review document for Sunil:** a Word file with 16 change cards (before vs after), tick boxes and four open decisions. Saved in `docs/review/`.
8. **Folder organised** for handover to the editing computer (this structure).
9. **Multi-AI onboarding added:** `AGENTS.md` (source of truth for any assistant), `CLAUDE.md`, `GEMINI.md`, `ONBOARDING-PROMPT.md` (GitHub Copilot reads `AGENTS.md` directly); `script/` folder for new drafts.
10. **House document template created** from the Sunil review: `templates/DOCUMENT-TEMPLATE.md`, `templates/docx/` (engine, builder, starter spec, Word `.dotx`). The review was rebuilt from its JSON spec (`docs/review/specs/`). AGENTS.md now requires the template for every formal document.
11. **Meeting brief for Sunil** (house template): story gist by act, the 16 changes grouped, four decisions, a 45-minute agenda. `docs/review/Kachehri_Meeting_Brief_Sunil.docx` (spec in `docs/review/specs/`).

**Open items:** see `decisions-log.md` (Open and Proposed rows).
