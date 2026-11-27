# Reel: "Section — Look closer" (PACS – Omnia, 15.6s loop)

Instagram Reel, 9:16, 1080×1920, 24fps. Audio: PACS – Omnia, **1:55.78 → 2:11.39**
(8 bars, 15.61s: 4 bars of build, 4 bars of drop). Optional 7.8s cutdown: 1:59.69 → 2:07.49.
Replaces "Liquid Mantis" (v1, 2026-10-27), which the user moved away from.
Style moodboard: reel-omnia/refs-specimen/ (15 images, anatomy and specimen exhibition).

**Idea:** an MRI-style scan through a mantis head, with every slice etched into
clear acrylic. On the quietest beat the scan stops on one slice, and its
cross-section *is* the Mantis logo mark. On the drop that slice holds still while
its medium changes on every 8th note. Then the slices stack back into a head, and
the scan loops. *Look closer: every layer is designed.*

Mechanics borrowed from the user's three Instagram picks:
- **Living Specimen:** one continuous morph for the build (the scan scrub).
- **AUREA:** one constant (the logo slice) locked in frame while everything else cuts fast.
- **Polarisation:** the medium/colourway swaps on the beat, with framing jumps on bar lines.

**Palette:** black #1E1E1E room, clear acrylic, white backlight, brushed steel.
The **only** colour is living tissue (vessels and nerves) in #53B154.
Labels in off-white #F7F1ED, added in the edit.

**Guardrails:** mounts read as museum or scientific display, not workshop or
fabrication. No engineering-drawing look; labels are specimen tags. The moodboard
is used for mood only, and no reference artwork is reproduced.

## Beat grid (123 BPM, beat 0.488s, bar 1.951s, 8th 0.244s, 16th 0.122s)

Reel 0.00 = song 1:55.78 (a downbeat).

| Reel | Song | Event |
|---|---|---|
| 0.00 | 1:55.78 | Build bar 1 (bass draining) |
| 1.95 | 1:57.74 | Build bar 2 |
| 3.90 | 1:59.69 | Build bar 3 (7.8s cutdown starts here) |
| 5.85 | 2:01.64 | Build bar 4 |
| 7.32 | 2:03.10 | Last beat before the drop (quietest) |
| **7.81** | **2:03.59** | **DROP** |
| 9.76 | 2:05.54 | Drop bar 2 |
| 11.71 | 2:07.49 | Drop bar 3 (7.8s cutdown ends here) |
| 13.66 | 2:09.44 | Drop bar 4 |
| 15.61 | 2:11.39 | End, loops to 0.00 |

## Cut sheet

| Reel | Shot | Source | Notes |
|---|---|---|---|
| 0.00–7.32 | **Scan.** One continuous move along the acrylic stack and into it; slices pass through frame one by one and the cross-section keeps morphing. | S1 | No cuts. Label counter ticks SECTION 001 → 041. |
| 7.32–7.81 | **Stop.** The scan rests square-on to slice 041: the logo silhouette in anatomy. The backlight dims to near-black on the quietest beat. | S1 tail / K1 | Grade dim, not a cut. Label holds on 041. |
| **7.81** | **Drop.** The light snaps back on. | M1 | |
| 7.81–9.76 | Cut every 8th (8 cuts): the same slice, same position, the medium changing. Full slice framing. | M1–M7 | The slice never moves; only the medium changes. |
| 9.76–11.71 | Cut every 8th (8 cuts): the same media, macro on the eye. | M1–M7 crops | Framing jump on the bar line. |
| 11.71–13.17 | Cut every 8th (6 cuts): side view of the stack (K0) alternating with full-slice media. | K0, M | |
| 13.17–13.66 | 16th-note burst (4 cuts) through four media. | M | Keep backgrounds the same brightness so it feels fast without strobing. |
| 13.66–15.61 | **Reassemble.** The other slices slide in on their rails and stack into the full head; the camera pulls back to the three-quarter view, matching the first frame. | S2 | **Loop:** ends on K0 = S1's first frame. |

**Label (edit overlay, not generated):** bottom-left, off-white Switzer, small caps,
e.g. `MANTIS — SECTION 041 / 120` with a thin scale bar. During S1 it counts up
with the scan; from the drop it stays on 041. It is the AUREA-style constant
alongside the slice itself.

## First cut v1 (2026-10-27)

reel-omnia/section/export/section-15s-v1.mp4 (1080×1920, 24fps, 15.61s, with song).
Rebuild:
1. `python3 reel-omnia/section/make_stills.py <tmp>` aligns the stills to K1 and writes full and eye-macro frames. Encode each folder with `encode_bin <dir> clips/stills/<key>.mp4 24 srgb none`.
2. `python3 reel-omnia/section/build_edit.py <omnia 44.1k wav> <Switzer-Medium.ttf>` writes the song slice, the label PNGs and edit-15s.json.
3. `swift scripts/assemble_hero.swift reel-omnia/section/edit-15s.json raw.mp4 --vertical`, then `swift scripts/burn_captions.swift reel-omnia/section/edit-15s.json raw.mp4 out.mp4`.

The label counts SECTION 001→041 during the scan (settles at 4.6s), holds 041 through the drop, then runs 041→120 as the stack rebuilds.

## Production order and cost

| Step | What | Tool | Credits |
|---|---|---|---|
| 1 | **K1** look-lock: the logo slice in etched acrylic | Nano Banana Pro, logo-mark-ref.png as reference, 4 options | 8 |
| 2 | **K0** the full stack (head built from slices) | Nano Banana Pro, K1 as reference | 8 |
| 3 | **M2–M7** the six other media, one batch each | Nano Banana Pro, K1 + logo as reference | 48 |
| 4 | **S1** scan clip (first frame K0, final frame K1) | Seedance 2.0, 720p | 23 (5s) |
| 5 | **S2** reassembly clip (first frame K1, final frame K0) | Seedance 2.0, 720p | 23 |
| 6 | Edit: assemble to the grid, label overlay, song | assemble_hero.swift / burn_captions.swift | 0 |

About **110 credits** in total. Macro "eye" framings are crops of the 2K stills,
so they don't need separate generations.
If S1 at 5s is too short for 7.3s, it plays at 0.68x (a slow scan suits it). If
the video panel offers 8s, use that instead.

## Shared look block (paste into every prompt)

> Medical-museum specimen display. Thin sheets of crystal-clear optical acrylic
> with fine laser-etched anatomical line drawing, edge-lit and backlit with cool
> white light so the etched lines glow softly. Neutral palette only: black, white,
> clear acrylic, brushed steel. The ONLY colour is living tissue (veins, nerves)
> in exact green #53B154. Dark scan room, matte black #1E1E1E background, soft
> reflection on a black floor. Clinical, precise, quiet. Photoreal macro product
> photography, Octane render quality. No text, no letters, no numbers.

## Prompts

### K1 – The logo slice (Nano Banana Pro, reference: stills/logo-mark-ref.png)
A single vertical sheet of clear acrylic, held in a slim brushed-steel display
clamp, standing in a dark room. Laser-etched into the sheet is an anatomical
cross-section of a praying mantis head in exact right-facing profile, whose outer
silhouette matches the attached logo mark exactly: large rounded head dome, one
round eye, two thin antennae in a V, angular thorax plate, rounded back segment on
the left, folded foreleg below. Inside the silhouette, fine etched anatomy: muscle
fibre bundles, the compound eye's hexagonal facets, and branching nerves and
vessels glowing green #53B154. Shot straight-on with a slight angle so the glowing
edge of the sheet's thickness shows. The sheet is in the upper-middle of the frame
with empty space below. [look block] Vertical 9:16.

### K0 – The stack (Nano Banana Pro, reference: K1)
A praying mantis head reconstructed from about 120 thin parallel sheets of clear
etched acrylic standing in a slim brushed-steel display rack with small even gaps
between them, seen from a three-quarter angle. Together the etched lines read as
one translucent, softly glowing mantis head in right-facing profile matching the
reference silhouette, with green #53B154 vessels and nerves running through the
layers. [look block] Vertical 9:16.

### M2–M7 – Media (Nano Banana Pro, references: K1 + logo mark)
"The exact same cross-section as the reference, same silhouette, size and
position in frame, but made as …" plus the medium below, then "Background flat
matte black #1E1E1E, same framing. Only colour is green #53B154 on the living
tissue. No text. Vertical 9:16."

| # | Medium |
|---|---|
| M2 | Quilled paper: coiled and rolled paper strips in off-white, warm grey and green #53B154, set on black card, like a quilled paper anatomy artwork |
| M3 | X-ray film: a grey medical radiograph clipped to a glowing lightbox, the shell bright white, vessels in green contrast dye |
| M4 | Resin block: the section embedded in a crystal-clear cast resin block on a black plinth, backlit, with tiny suspended air bubbles |
| M5 | MRI print: a greyscale MRI scan of the section with active regions highlighted in green #53B154, on a backlit film |
| M6 | Carbon and glass: the section built from black carbon-fibre shell pieces over clear glass, green tubing running inside |
| M7 | Neon etch: the acrylic sheet in a dark museum hall, its etched lines glowing like neon, a second and third sheet faintly behind it |

M1 is K1 itself.

### S1 – Scan (Seedance 2.0, 5s or 8s, first frame = K0, final frame = K1)
The reference images are the exact FIRST frame (the acrylic stack, three-quarter
view) and the exact FINAL frame (one slice, square-on). Motion: the camera glides
slowly sideways along the stack, then turns and pushes straight in between the
sheets. Slices pass through frame one by one like an MRI scan scrubbing through a
head, each a slightly different cross-section, so the etched outline morphs
continuously, until the camera settles square-on to a single slice that matches the
final frame exactly. Smooth, slow, constant speed, no cuts. LIGHTING AND BACKGROUND
ARE LOCKED for the entire clip: no spotlight, no gradient, no brightening.
[look block]

### S2 – Reassemble (Seedance 2.0, 5s, first frame = K1, final frame = K0)
The reference images are the exact FIRST frame (one slice, square-on) and the exact
FINAL frame (the full stack, three-quarter view). Motion: the other acrylic sheets
slide in on their rails from in front and behind, stacking around the slice into
the full head, while the camera pulls back and arcs to the three-quarter view,
ending exactly on the final frame. Precise, mechanical, satisfying. LIGHTING AND
BACKGROUND ARE LOCKED. [look block]
