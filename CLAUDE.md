# CLAUDE.md

All project instructions are in **[AGENTS.md](AGENTS.md)**. Read it fully before doing anything, then follow its "Read these first" list.

Claude-specific notes:
- A Claude Project called **"Film Project"** mirrors `planning/project-bible.md`, `planning/decisions-log.md` and `planning/session-log.md` as `claude/*.md`. When you update those files here, update the project copies too if you have project access.
- Claude Docs versions exist: "Kachehri — Film Plan" and "Kachehri — Proposed Script Changes". The Markdown files in `planning/` are the source of truth; the docs are for sharing.
- The original Claude Project setup prompts (the "Vik" persona) are in `prompts/`.
- Local AI studio automation: when asked to build or update the studio controller dashboard (Claude Artifact / Code tab) or ComfyUI batch scripts, follow `planning/local-studio-pipeline.md` and `templates/ai-studio-schemas.md`.
- Formal documents: use the house template (`templates/DOCUMENT-TEMPLATE.md`); the docx skill's own styling is not used here. Build with `node templates/docx/build-doc.js` and render to check for blank pages.