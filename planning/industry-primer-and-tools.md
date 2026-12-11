# Industry primer, tool stack and consultant checklist

_Prices and tool facts checked 12 Oct 2026. AI tools change monthly; recheck before spending._

## The pipeline

1. **Development:** a locked script.
2. **Look development:** 5–10 approved style frames and a colour script.
3. **Character design:** turnaround sheets per character (front, side, back, expressions); optionally a LoRA. This is where consistency is won or lost.
4. **Storyboard and animatic:** the whole film as timed stills. The cheapest place to fix a film.
5. **Voices:** recorded (or generated) before animation.
6. **Shots:** keyframe image first, then image-to-video. Expect 5–20 attempts per usable shot.
7. **Lip-sync and fixes:** weakest area for Hindi; stage around it.
8. **Post:** edit, upscale, grade, sound, music, mix.
9. **Delivery:** platform specs, subtitles, AI-disclosure labels, cue sheets, chain of title.

## Roles you'll hear

| Role | Owns | AI-era note |
| --- | --- | --- |
| Director | Creative decisions | Sunil |
| Producer / line producer | Budget, schedule, vendors | Ask for cost per finished second |
| Production designer | The look | Writes the style bible prompts follow |
| Storyboard artist | Shot design | AI boards look polished but stage poorly |
| Generative / AI artist | Keyframes and I2V shots | Quality varies wildly |
| Compositor / VFX | Fixing and cleaning shots | Makes AI shots look intentional |
| Editor | Rhythm and story | Sunil |
| Voice / dubbing | Performances | AI voices in the AI-first plan |
| Sound / composer | Atmosphere, music | Original or licensed only |

## Tool stack

| Stage | Free route | Paid when it matters |
| --- | --- | --- |
| Keyframes, character sheets | Gemini app image model (free; good consistency) · Qwen-Image / Flux in ComfyUI with a GPU | Midjourney, Seedream |
| Image to video | Google AI Studio Veo (rate-limited, no watermark) · Kling ~66 credits/day · PixVerse ~60/day · Hailuo ~3 clips/day | Runway Gen-4.5 (12 credits/s; Pro $35/mo for 2,250 credits) · Kling / Veo paid |
| Open-source video | Wan 2.x, LTX-Video, CogVideoX in ComfyUI (NVIDIA GPU, 12–24 GB VRAM) | Cloud GPU ~$0.40–0.80/hr (RTX 4090) |
| Hindi voice | Sarvam Bulbul v3 (11 Indian languages, Hinglish; ~₹30 per 10k characters) · ElevenLabs free (10k characters/month, attribution) | ElevenLabs Starter ~$5/mo |
| Music | YouTube Audio Library, Freesound | Suno paid plan: commercial licence, not ownership; free-plan songs never commercial |
| Edit / colour / sound | DaVinci Resolve (free), CapCut | Resolve Studio |

Free tiers usually mean 720p, watermarks and no commercial rights.

## Consultant checklist

| Ask | Good answer | Red flag |
| --- | --- | --- |
| Show raw outputs, not just the reel | Rejected takes, prompt sheets, before/after | Only a polished reel, "NDA" for everything |
| How do you keep a character consistent over 300 shots? | Reference sheets + LoRA/consistency model, fixed seeds, templates, image-first | "The new model handles it" |
| Cost per finished second and discard ratio? | A number and how they track it | Lump sum only |
| Hindi lip-sync? | A tool and a fallback (cutaways, profiles, fixes) | "It's solved" |
| Which tools/plans, who owns outputs? | Paid commercial tiers, written assignment to you | Free tiers or personal accounts |
| AI labelling and personality rights? | Knows the Feb 2026 IT Rules amendment; no real faces/voices | Blank look |
| Schedule for a 2-min proof? | 3–6 weeks with milestones | "A few days" |
| Who does the work? | Named people; senior is hands-on | Unnamed subcontractors |

**Contract basics:** milestone payments, written IP assignment (including prompts, LoRAs, project files), tool and licence list, IP indemnity, weekly work-in-progress reviews.

**Jargon:** keyframe, I2V, seed, LoRA, ComfyUI workflow, upscaling, frame interpolation, inpainting, compositing, animatic, turnaround sheet, colour script, 2.5D, chain of title, cue sheet.

## Regulation (India)

IT Rules amendment on synthetically generated information: notified 10 Feb 2026, in force 20 Feb 2026. Platforms must label AI content and ask uploaders to declare it; takedown window is 3 hours. Always declare AI content on upload. ([summary](https://www.hlc.com/en/publications/india-introduces-mandatory-labelling-for-ai-and-3hour-takedown-for-illegal-content))

## Sources

[AI Video Bootcamp](https://aivideobootcamp.com/blog/free-ai-video-tools-2026/) · [WaveSpeed](https://wavespeed.ai/blog/posts/best-free-ai-video-generators-2026/) · [Sarvam](https://www.sarvam.ai/text-to-speech) · [ElevenLabs India pricing](https://www.zoutons.com/news/elevenlabs-pricing-india-may-2026) · [Runway Gen-4.5 pricing](https://magichour.ai/blog/runway-gen-45-pricing) · [Suno terms after Warner deal](https://www.musicinafrica.net/magazine/suno-adjusts-ai-music-ownership-terms-after-warner-music-partnership)
