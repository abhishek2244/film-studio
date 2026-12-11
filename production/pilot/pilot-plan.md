# Pilot: 25-second cold open

_Owner: Abhishek · Budget: ₹0 (free tools) · Status: not started · Updated 12 Oct 2026_

The pilot adapts the script's own opening: the murder night in the rain, Delhi waking up in smog, then the oath in court. It has 9 shots, runs about 25 seconds, uses one voice-over line and needs no lip-sync. The aim is to learn the workflow and measure your **takes per shot**, the number that drives the whole budget.

## Visual style: "Delhi Noir"

**Global style line** (paste at the end of every image prompt):

```
2D graphic novel noir illustration, painterly cel shading, bold ink-black shadows, limited palette of sodium orange, smog grey and desaturated teal, police red and blue as the only bright accents, atmospheric haze, subtle film grain, cinematic 16:9 composition, Delhi, India
```

**Negative prompt** (where the tool allows one):

```
photorealistic, 3D render, anime, cartoon cute, text, watermark, logo, extra fingers, distorted hands, gore, visible wounds, nudity, recognisable celebrity, bright saturated colours
```

## Shot list

| # | Framing | Movement | Description | Dur (s) | Method |
| --- | --- | --- | --- | --- | --- |
| S01 | Extreme wide | Slow push-in | Guesthouse at night in heavy rain; police jeep and ambulance, red-blue lights on wet road | 3 | Image → I2V |
| S02 | Medium | Static | Upstairs window; camera flashes burst 3 times, silhouettes behind the curtain | 2.5 | Image → I2V |
| S03 | Close-up | Slow tilt down | Wet floor: kitchen knife beside yellow evidence marker "1", dark stain implied | 2.5 | Image → I2V |
| S04 | Medium-wide | Static, lightning | Man in white bathrobe against the wall, head in hands, face hidden; lightning | 3 | Image → I2V |
| S05 | Wide silhouette | Slow pan | Smoggy dawn: milkman cycles past a Delhi monument, dull orange sun | 3 | Image → I2V |
| S06 | Wide, high | Time-lapse feel | ITO crossing traffic, masks, AQI board (add "412" in edit) | 3 | Image → I2V |
| S07 | Insert | Static | Old typist's hands on a typewriter outside court, stamp papers fluttering | 2.5 | Image → I2V |
| S08 | Medium | Slow push-in | Hazy courtroom; witness raises right hand, face in shadow | 3 | Image → I2V + VO |
| S09 | Title | Smog clears | KACHEHRI title emerges from smog; thud of a court file on cut to black (no gavel: Indian courts don't use them) | 3 | Resolve title, no AI |

Shot 8 follows the real oath (Oaths Act 1969, no holy book).

## Keyframe prompts (Gemini app, 16:9, plus the style line)

- **S01** `Night, torrential rain, an isolated two-storey guesthouse on the outskirts of Delhi, an old white police jeep and an ambulance parked outside with red and blue emergency lights reflecting in puddles, constables in khaki under black raincoats, extreme wide shot`
- **S02** `Night, rain streaking across a lit upstairs window of a guesthouse, bright camera-flash burst inside, two blurry silhouettes behind a thin curtain, medium shot from the street`
- **S03** `Close-up of a wet marble floor at night, a kitchen knife lying beside a small yellow police evidence marker numbered 1, a dark stain spreading into the grout, shallow depth of field, ominous`
- **S04** `A man in a white hotel bathrobe sitting on the floor against a bedroom wall, head in his hands so his face is hidden, a lightning flash through the window casting hard shadows, police tape blurred in foreground`
- **S05** `Dawn in winter smog, a silhouetted milkman on an old bicycle with steel milk cans passing a Mughal-era Delhi monument, the sun a dull orange disc behind thick haze`
- **S06** `High wide view of the ITO crossing in Delhi on a smoggy morning, dense traffic of buses and auto-rickshaws, commuters wearing face masks, a roadside digital air-quality board`
- **S07** `Close-up of an elderly man's hands typing on a battered black typewriter at a small roadside table outside an Indian district court, stamp papers and files clipped down against the wind, morning haze`
- **S08** `Interior of an old Indian district courtroom, wooden benches and a raised judge's bench, shafts of hazy sunlight through tall windows, a male witness standing in the wooden witness box raising his right hand to take the oath, face in shadow, medium shot`

## Motion prompts (Google AI Studio Veo or Kling free; upload the keyframe)

- **S01** `slow cinematic push-in, heavy rain falling, emergency lights pulsing red and blue, puddles rippling`
- **S02** `three quick camera flashes light the window, silhouettes shift behind curtain, rain keeps falling, camera static`
- **S03** `slow tilt down onto the knife, water droplet falls into frame, very subtle movement`
- **S04** `man stays still with head in hands, single lightning flash fills the room then fades, camera locked off`
- **S05** `slow pan following the cyclist left to right, smog drifting, dawn light slowly brightening`
- **S06** `traffic flows quickly as in a time-lapse, haze drifts, camera static from above`
- **S07** `fingers strike the typewriter keys, papers flutter slightly in wind`
- **S08** `slow push-in toward the witness as he raises his right hand, dust particles float in sunbeams`

## Voice-over (Sarvam Bulbul v3, deep measured male voice, over S07–S08)

```
Main Ishwar ke naam par shapath leta hoon ki jo kuch kahunga, sach kahunga… sach ke siva kuch nahin kahunga.
```

## Sound (Freesound, CC0 only)

Heavy rain, distant siren, camera shutter, thunder, Delhi traffic, typewriter clacks, courtroom murmur, a heavy court file dropped on a desk. Rain carries across the cut into traffic; the file thud lands on the title.

## Workflow and where files go

| Step | Time | Save to |
| --- | --- | --- |
| 1. Style test: S01 × 4–5 until the look is right; keep the best as the style reference | 2 hrs | `01_keyframes/` |
| 2. Keyframes S02–S08, about 4 tries each | 3–4 hrs | `01_keyframes/` (rejects in `_rejects/`) |
| 3. Animate, 3–5 tries per shot across free daily credits | 4–6 hrs over 3–4 days | `02_video/` |
| 4. Voice and sound | 2 hrs | `03_audio/` |
| 5. Edit in DaVinci Resolve: cut to sound, add AQI and title, grade, upscale to 1080p | 3–4 hrs | `04_edit/` (Resolve project), `05_exports/` (16:9 + 9:16) |

Naming: `S01_key_v03.png`, `S01_vid_v02.mp4`, `VO_oath_v01.wav`.

## Takes tracker (fill in as you go)

| Shot | Keyframe tries | Video tries | Approved file | Notes |
| --- | --- | --- | --- | --- |
| S01 | | | | |
| S02 | | | | |
| S03 | | | | |
| S04 | | | | |
| S05 | | | | |
| S06 | | | | |
| S07 | | | | |
| S08 | | | | |

**Snags to expect:** video tools may refuse or blur the knife shot, so keep it implied. The S04 figure may drift, which is why his face is hidden. Generated text comes out garbled, so add all text in the edit. Free outputs may carry watermarks; keep the pilot private, and re-render on paid tiers before showing anyone outside.
