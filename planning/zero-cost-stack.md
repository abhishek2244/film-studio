# Zero-cost AI tool stack

_Checked 23 Oct 2026. Free tiers change often; recheck limits in each app before relying on them._

Abhishek makes every step himself with AI tools. Goal: spend ₹0 in this initial phase.

## The stack, step by step

| Step | First choice (free) | Free backup | Clean, rights-safe free route |
| --- | --- | --- | --- |
| Script, shot lists, prompts, critique | Claude (this project) | — | — |
| Character sheets and keyframes | **Google Gemini app** image model ("Nano Banana"): generous unpublished free limit, keeps characters consistent from an uploaded reference | ChatGPT image (daily cap; commercial use allowed per OpenAI terms) · Ideogram for frames with text (~10/day, images public) | Qwen-Image-Edit or Flux Kontext on a Hugging Face ZeroGPU Space (free account: 5 GPU-minutes/day) |
| Image → video | **Google Flow (Veo 3.1 Lite):** 50 credits/day ≈ 5 clips of ~8 s, watermarked | **Kling:** 66 credits/day, 5 s, 720p, watermark, no commercial use · **PixVerse:** ~30–60 credits/day · **Hailuo:** sign-up credits, 6 s, 720p | **Wan 2.2** (open source) on **Kaggle** free GPUs (~30 h/week reported, T4/P100, slow, 480–720p) or a Hugging Face Space; no watermark |
| Hindi / Hinglish voices | **Sarvam Bulbul v3** playground: handles Hinglish, free starter credits | **ElevenLabs free:** 10k characters/month, commercial use with "Voice by ElevenLabs" credit · Gemini TTS in Google AI Studio (check current free limits) | AI4Bharat Indic Parler-TTS (open, gated; confirm commercial terms) |
| Lip-sync (avoid where you can) | **FreeLipSync:** up to 20 s, no watermark (per its own site) | **Magic Hour:** 400 sign-up + 100/day credits, ~17 s at 576p · **Hedra:** ~300–400 credits/month, watermark | Kling lip-sync is not free |
| Music | **YouTube Audio Library:** free and safe for monetised YouTube | **Stable Audio:** ~20 tracks/month, attribution required (confirm terms) · Suno / Udio free: **personal use only** (preview only, never public) | — |
| Sound effects | **Freesound** (filter to CC0) | Pixabay sound effects | — |
| Upscaling stills | **Upscayl** (free, open-source desktop app) | — | — |
| Edit, colour, export | **DaVinci Resolve (free)** | CapCut desktop for auto-captions and the vertical cut (check its current free features) | — |

**Skip:** Sora (the app shut down in April 2026), Pika (no free credits now), Runway (125 one-time credits only), Luma (no recurring free plan).

## How far the free credits go (trailer)

- 22 shots × 3–5 takes ≈ 66–110 video generations.
- Daily free capacity: Flow ~5 + Kling ~2–6 + PixVerse ~4 ≈ 10–15 clips/day.
- So ~6–10 days of generating, spread across three tools. Keep each tool for the shots it does best and note which tool made each clip.

## The catch, and the zero-cost way round it

Most free tiers add **watermarks** and allow **no commercial use**. That's fine for the private trailer you want to see first. Before anything goes public:

1. **Regenerate the final shots on the clean route** (Wan 2.2 on Kaggle, open-licence, no watermark): slower and lower resolution, but ₹0 and yours to publish; or
2. **Pay once, only then:** one month of a single tool (Kling or Runway, roughly $10–35) to re-render the approved shots in one go.

## Accounts to create (all free)

One Google account covers Gemini, Flow and AI Studio. Plus: Kling, PixVerse, Hailuo, Sarvam, ElevenLabs, Hugging Face, Kaggle (phone-verify to unlock GPUs), Freesound. Keep logins in a password manager, never in this folder.

## Sources

[Krea: free video generators (Aug 2026)](https://www.krea.ai/blog/best-free-ai-video-generators-in-2026) · [WhichOneIsReal: free video limits (Sep 2026)](https://whichoneisreal.com/compare/best-free-ai-video/) · [Krea: free image generators (Aug 2026)](https://www.krea.ai/blog/best-free-ai-image-generators-in-2026) · [Imagera: free music generators (Mar 2026)](https://imagera.ai/blog/best-free-ai-music-generator-2026) · [FreeLipSync: free lip-sync tools (May 2026)](https://freelipsync.com/blog/free-ai-lip-sync-tools-tested) · [Hugging Face ZeroGPU quotas](https://huggingface.co/docs/hub/spaces-zerogpu.md) · [GPUPerHour: free cloud GPUs (Sep 2026)](https://gpuperhour.com/blog/free-cloud-gpus-and-credits) · [Sarvam TTS](https://www.sarvam.ai/text-to-speech) · [ElevenLabs India pricing](https://www.zoutons.com/news/elevenlabs-pricing-india-may-2026). Several comparison pages are published by vendors they review; treat their figures as indicative.
