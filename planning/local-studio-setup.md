# Local studio setup: install record

_Machine-specific install state for the local ComfyUI studio. Started 12 Dec 2026. Keep this current while installing so any model or harness can resume. The architecture is in `local-studio-pipeline.md`; this file is what is actually installed on the home PC._

## The PC

| Part | Detail | What it means |
| --- | --- | --- |
| GPU | **AMD Radeon RX 9070 XT, 16 GB** (RDNA 4, `gfx1201`) | Not NVIDIA. Use ComfyUI's AMD (ROCm) builds. CUDA-only add-ons (SageAttention, flash-attn, NVFP4 files) won't work |
| RAM | 31 GB | Tight for models that offload to system RAM (Drama 3 wants 32–48 GB) |
| CPU | AMD Ryzen 7 7700 (8 cores) | |
| Disks (free on 12 Dec) | C: 19 GB · D: 280 GB · E: 144 GB · F: 276 GB | **Install everything on F:.** Keep C: free |
| Tools present | Python 3.12, Git, 7-Zip, ffmpeg | |

Model files stay **outside** the Git repo (`F:\ComfyUI`), so the repo stays small.

## Folders

- `F:\ComfyUI-downloads\`: raw downloads (archive, model files). Delete once everything is placed and tested.
- `F:\ComfyUI\`: the unpacked ComfyUI portable install (stage 1, pending).

## Models Abhishek chose (12 Dec 2026)

Checked against current sources on 12 Dec 2026. Licences and sizes change; re-check before release.

| Job | Model | Licence for Kachehri | Fits this PC? | Stage |
| --- | --- | --- | --- | --- |
| Sharpen / upscale | SeedVR2 3B int8 (`Comfy-Org/SeedVR2`, built into ComfyUI since v0.28) | Apache 2.0 | Expected yes | 1 |
| Captions | Qwen3-ASR 1.7B (`Qwen/Qwen3-ASR-1.7B`), runs as a script via the `qwen-asr` package, not in ComfyUI | Apache 2.0 | Yes | 1 |
| Music | Stable Audio 3 Medium (`Comfy-Org/stable-audio-3`, repack of `stabilityai/stable-audio-3-medium`) | Stability Community Licence: free under US$1M yearly revenue | Expected yes | 1 |
| Pictures + video | MiniMax H3 / H3-Image | ⚠️ **Commercial use of outputs needs a paid MiniMax licence**; some countries excluded (India not yet checked). Needs a decision by Abhishek/Sunil before any public release | Unproven on 16 GB AMD | 2 |
| Voices | Fish Audio Drama 3 (35B MoE, ComfyUI-Drama3 nodes) | Fish Audio Community Licence: free under US$500k yearly revenue | Unproven: wants 32–48 GB RAM | 3 |
| Lip-sync | LongCat Avatar 1.6 (PixelAI Labs ComfyUI nodes, MIT) | Fine | Unproven: tested on 32 GB NVIDIA only | 3 |

Plan agreed 12 Dec: install in stages and test each on the AMD card before the next big download. Stage 1 approved by Abhishek; stages 2 and 3 need his go-ahead.

## Stage 1 status

| Item | Source | Size | Status |
| --- | --- | --- | --- |
| ComfyUI portable AMD v0.48.0 | `github.com/Comfy-Org/ComfyUI/releases/download/v0.48.0/ComfyUI_windows_portable_amd.7z` | 1.67 GB | Downloading (first attempt dropped; resumed) |
| `seedvr2_3b_int8_convrot.safetensors` → `models/diffusion_models/` | `Comfy-Org/SeedVR2` | 3.46 GB | Downloading |
| `seedvr2_ema_vae_fp16.safetensors` → `models/vae/` | `Comfy-Org/SeedVR2` | 0.5 GB | Downloading |
| Qwen3-ASR 1.7B (whole repo) | `Qwen/Qwen3-ASR-1.7B` | 4.7 GB | Downloading |
| `stable_audio_3_medium.safetensors` → `models/checkpoints/` | `Comfy-Org/stable-audio-3` | 9.22 GB | Downloading |
| `t5gemma_b_b_ul2.safetensors` → `models/text_encoders/` | `Comfy-Org/stable-audio-3` | 1.19 GB | Downloading |

Downloads are checked against the Hugging Face SHA-256 (`X-Linked-ETag` header).

**Deliberately skipped for now (ask Abhishek before adding):**
- `qwen3.5_2b_bf16.safetensors` (4.55 GB, `Comfy-Org/Qwen3.5`): optional helper in ComfyUI's Stable Audio 3 template that expands a short music idea into a detailed prompt.
- `Qwen/Qwen3-ForcedAligner-0.6B` (about 1.8 GB): gives word timestamps, which are needed to make timed caption files (.srt). Without it Qwen3-ASR gives text only.

**Notes learned during install:**
- The old `numz/ComfyUI-SeedVR2_VideoUpscaler` custom node is retired. Use ComfyUI's built-in SeedVR2 nodes and the `Comfy-Org/SeedVR2` files (the old repo's 7B FP8 file is a different build).
- The official `stabilityai/stable-audio-3-medium` repo is gated (needs a Hugging Face login and licence click). The `Comfy-Org/stable-audio-3` repack is not gated and is what ComfyUI's template loads. The Stability Community Licence still applies.
- This PC has no Hugging Face login.

## Next steps (resume here)

1. When downloads finish: unpack the archive to `F:\ComfyUI` with 7-Zip, move the model files into `ComfyUI\models\...` as listed above.
2. Start with `run_amd_gpu.bat`, open `http://127.0.0.1:8188`, run the "Video Upscale: SeedVR2 3B Int8" and "Stable Audio 3 Medium" templates on a short test, and note speed and VRAM here.
3. Qwen3-ASR: set up a separate Python environment for the `qwen-asr` package (it pins `transformers==4.57.6`, which could break ComfyUI's own packages), using ROCm PyTorch for `gfx1201` or the CPU; test on a short Hindi clip.
4. Report results to Abhishek and ask about stage 2 (MiniMax H3) and the licence question.
