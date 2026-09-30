# Strobe reel (Mantis Studio)

A 15 second 9:16 Instagram Reel in the style of the reference the user
shared on 2026-09-29: ~16 campaign stills flashed at 2 frames each, each
followed by a 2-frame inverted copy, with the Mantis logomark fixed in
the centre on a Difference blend, ending on the logo.

## Folders

- `reference/`: the user's reference images (for writing the prompts).
- `images/`: the finished Nano Banana Pro images, named `01.png` ... `16.png`
  in the order they should flash. 9:16, 1080x1920 or larger.
- Logo: `public/brand/mantis-studio-white.svg` (already in the repo).

## Style bible (taken from the reference video)

- **Format:** vertical 9:16 editorial campaign stills, hyper-real, sharp,
  fine film grain, no watermarks.
- **Palette:** one accent colour only, plus black and off-white. Ours is
  Mantis green #53B154 (deep #012F22), black #1E1E1E, off-white #F7F1ED.
  Inverted in the edit, the green turns magenta-pink.
- **Mix of shots (~16):**
  - 4-5 portraits: close faces, one extreme macro eye, one split-face strip
    collage, one face with a projected pattern.
  - 3-4 hero objects: the brand's "product" (for us, the mantis / a glass
    specimen), shown in dramatic context such as a splash, a wave or coral.
  - 2-3 technical: blueprint or line drawing of the object, a HUD overlay
    with small labels ("TUNING..."), a halftone or dot-matrix logo on black.
  - 3-4 textures and graphics: a colour field, a motion-blur figure, macro
    water or liquid, a poster layout with tiny unreadable type.
- **Composition:** subject centred (the logo sits on top in the edit), strong
  contrast, big flat colour areas so the Difference blend reads.
- **No readable body text**, except short all-caps labels.

## Timing (15 s, 30 fps, user asked for at least 15 s on 2026-09-29)

| Section | Time | Per image |
|---|---|---|
| 1. Reveal | 0-5.0 s | 10 hero images, 12 frames + 3 inverted (0.5 s) |
| 2. Build | 5.0-10.6 s | all 21 images, 5 frames + 3 inverted |
| 3. Strobe | 10.6-13.4 s | all 21 images, 2 frames + 2 inverted |
| 4. End card | 13.4-15.0 s | logo alone on black |

Logo centred on a Difference blend throughout sections 1-3. Suits a ~120 BPM track.

## Draft 1 (2026-09-29)

Order (numbers = position of `images/hf_*.jpg` sorted by name, i.e. generation time):
- Reveal (1 beat each): 1, 18, 5, 2, 11, 14, 9, 16, 21, 10
- Build (13 beats): 3, 7, 15, 8, 4, 12, 19, 24, 13, 25, 20, 23, 17, 6, then the Reveal ten again
- Strobe (6 beats): all 25, ending on 22 (the MANTIS cover)
- End card (3 beats): logo on black with a 2-frame inverted flash, then mantisstudio.co.za

480 frames at 30 fps = 16 s = 32 beats at 120 BPM. Rebuild with
`tools/build_reel.py <workdir> out.mp4` (workdir holds `strobe/logo-white.png` and
`fonts/Fragment_Mono_Regular.ttf`); it also writes `out-cuts.json`, which
`tools/guide_audio.py` uses to sync the temporary guide track.

## Revision 18 (2026-09-30): Aurea / Ecwora look

Rebuilt after two reference reels: black-and-white grade with green as the only colour, every
image positive then negative, a small static logo that flips ink with the frame, hairline
crosshairs and mono labels, and app-icon, wordmark and browser-bar cards. 630 frames = 21 s =
45 beats at 128.57 BPM. `tools/build_reel.py <workdir> out.mp4` (workdir also needs
`strobe/mark-white.png` and `fonts/Switzer_Variable_Regular.ttf`), then
`tools/score_v21.py out-cuts.json score.wav` (`ONLY=music` / `ONLY=sfx` for stems).
Timings are in `capcut/markers.md`.

## Revision 19 (2026-09-30)

Same as revision 18, but the images keep their original colours (no black-and-white grade), so the
rich greens stay. The negatives flip brightness only, so colours carry through. Timing and score unchanged.

## Revision 20 (2026-09-30)

Same as revision 19 with the centre logo 20% bigger (190 → 228 px wide).

## Revision 21 (2026-09-30): final

- Warning card is text only: "WARNING / FLASHING IMAGES" (glitch-in kept).
- Sound re-synced to the picture: every sound effect starts on the exact frame of its cut. A thud
  with a click on every image and card, a snap on each flip to the negative where it sits on the
  8th/16th grid, one blip per image in the strobe (none on the 2-frame flips, which flammed), and
  no pre-swish before cuts. The riser's snare roll now runs on the grid (8ths, 16ths, 32nds).
  Image hits have their own bus, and the riser, drop crack and music dip for 40 ms under each hit
  so no cut goes silent. Audit: every image cut's hit peaks 2x-130x above the sound just before it.
