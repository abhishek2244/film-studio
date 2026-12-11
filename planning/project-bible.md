# Project Bible: Kachehri – The Courtroom (animated)

_Last updated: 2026-10-12. Mirrors `claude/project-bible.md` in the Claude Project._

## Team and roles
- **Sunil (Sonny) Jhamb:** writer, producer, director, editor. Owns the script and all creative decisions.
- **Abhishek:** AI and tech lead. Owns the pipeline, tool selection, generation, character consistency, tech budget and AI vendors/consultants.
- **Direction set by Abhishek:** keep dependence on actors and artists to a minimum (AI-first pipeline). Keep humans only where essential: legal review of the script, plus Sunil's direction and edit, which also provide the human authorship.

## Core
- **Title (working):** Kachehri – The Courtroom
- **Source:** `docs/original/` (2006–07, written by Sunil Jhamb). Rights sit with Sunil. Still needed: a Sunil–Abhishek note on ownership of AI assets and credit.
- **Logline (draft):** Two best friends and undefeated Delhi lawyers face each other for the first time in a murder trial. The defender learns that the woman who hired him is the real killer, and that she picked him because she knew he'd bend.
- **Format:** Animated adult courtroom thriller, **season-based series of 10–15-minute episodes** (Sunil, 23 Oct 2026). Season 1 (proposed 10 episodes) ends with Ashish convicted and Sapna escaping; Season 2 brings her to justice. See `season-plan.md`. Current scope: a 25-second proof-of-concept pilot.
- **Language / audience:** Hindi / Hinglish, pan-India, mobile-first.
- **Pilot budget:** ₹0 (free tools only).
- **Target rating:** TBD (U/A 16+ vs A).

## Characters (reference notes)
- **Arjun Shrivastav:** defence lawyer, late 20s, medium build, fast-talking, prankster, emotional; Sapna's ex.
- **Sidharth:** state prosecutor, well built, well dressed, soft-spoken, introvert; Arjun's childhood best friend.
- **Ruby:** fashion designer, opinionated, Arjun's girlfriend.
- **Neelam:** doctor, Sidharth's girlfriend; holds the file that exposes Dr. Sameer.
- **Sapna Kothari:** Arjun's ex; poses as the devoted wife; actually Alka's killer (she meant to kill Ashish).
- **Ashish Kothari:** businessman, accused, arrogant, infertile (key reveal).
- **Alka Chawla:** victim, Ashish's secretary and lover. **Parveen:** her indebted husband.
- **Inspector Rathi:** Haryanvi cop, comic one-liners. **Tejpal:** constable.
- **Dr. Sameer:** Sapna's accomplice and lover.

## Visual style
- "Delhi Noir": painterly 2D graphic-novel look, cel shading, ink-black shadows, film grain. Limited animation suits an AI-only pipeline.
- Palette: sodium orange, smog grey, desaturated teal; police red-blue as the only bright accents.
- Signature motif: Delhi winter **smog** (AQI) as the visual and thematic metaphor. The 12:34 "perfect time" clock motif is kept.

## Script direction (all approved by Sunil, 12 Oct 2026)
- **Tone first:** entertainment, humour and mystery over legal precision; only the five liability must-fixes in AGENTS.md are mandatory.
- Use BNS / BNSS / BSA section numbers when a section is named on screen.
- Add a social-media "media trial" layer.
- Rework four scenes: the rape-case marriage settlement, the slapping of Sapna, the regional caricature prank calls, and the celebrity voice prank (use invented personas).
- Climax: Sunil's call (original, co-client, or "knows but can't prove").
- Witness oath follows the Oaths Act 1969 (no holy book).
- AI-first staging: keep visible lip-sync to about 20–30% of dialogue; cut physical action and dance numbers.

## Tool stack (checked 2026-10-12)
- Images: Gemini app image model (free).
- Video: Google AI Studio Veo, Kling, PixVerse, Hailuo (free tiers); Runway Gen-4.5 for finals (12 credits/s, Pro $35/mo).
- Voice: Sarvam Bulbul v3 or ElevenLabs (designed voices, no clones of real people).
- Music: Suno paid plan only (commercial licence, not ownership; free-plan songs are never commercial).
- SFX: Freesound CC0. Edit: DaVinci Resolve (free).
- **Local studio (proposed 12 Dec 2026, home PC with AMD RX 9070 XT 16 GB):** ComfyUI with MiniMax H3 (pictures + video; paid licence needed for commercial use), Fish Audio Drama 3 (voices), LongCat Avatar 1.6 (lip-sync), Stable Audio 3 Medium (music), Qwen3-ASR (captions), SeedVR2 (sharpening). Install state: `local-studio-setup.md`.

## Tool usage log
`[Date] Tool | Purpose | Tier | Cost incurred | Result / issues`
- 2026-10-12 LibreOffice (local) | convert .doc script to text | Free | ₹0 | OK
- 2026-10-12 docx (Node) | build Sunil review document; house template created | Free | ₹0 | OK
- 2026-12-12 ComfyUI portable AMD v0.48.0 + SeedVR2, Qwen3-ASR, Stable Audio 3 (local) | stage 1 studio install | Free (open weights) | ₹0 | In progress
