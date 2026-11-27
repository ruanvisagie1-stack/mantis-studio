# Reel: "Liquid Mantis" (PACS – Omnia, 30s)

Instagram Reel, 9:16, 1080×1920, 24fps. Audio: PACS – Omnia, **1:49.93 → 2:19.20** (29.27s).
Palette: void #1E1E1E, liquid #53B154, type #F7F1ED. Mantis is featured; no fabrication/engineering imagery.

**Idea:** a mantis made entirely of glossy green liquid. While the song drains its bass, the liquid
calms and sets, perfectly still. On the drop it strikes, bursts into a splash, and the liquid re-forms
on the beat into what the studio makes (cursor, letterform, UI, 3D), then pours back together into
the Mantis logo. *Ideas start fluid. We give them form.*

## Beat grid (123 BPM, beat 0.488s, bar 1.951s)

Reel time 0.00 = song 1:49.93. Every bar line below is a downbeat.

| Reel | Song | Bar |
|---|---|---|
| 0.00 | 1:49.93 | build 1 |
| 3.90 | 1:53.83 | build 3 |
| 7.80 | 1:57.74 | build 5 |
| 11.71 | 2:01.64 | build 7 |
| 13.17 | 2:03.10 | last beat before drop (quietest) |
| **13.66** | **2:03.59** | **DROP** |
| 17.56 | 2:07.49 | drop 3 |
| 21.47 | 2:11.40 | drop 5 |
| 25.19 | 2:15.12 | bass accent |
| 25.37 | 2:15.30 | drop 7 |
| 29.27 | 2:19.20 | dip / end |

## Cut sheet

| Reel | Shot | Clip | Notes |
|---|---|---|---|
| 0.00–3.90 | **Hook.** One green droplet falls in slow motion onto a black mirror floor; the splash crown rises and freezes into a mantis body. | C1 | Hook lands inside 1s. No text. |
| 3.90–7.80 | The liquid mantis fully formed, liquid flowing over its body like a living fountain. Slow orbit. | C2 | Text: *Ideas start fluid.* |
| 7.80–11.71 | Bass is draining: the flow slows, surface tension tightens, the body sets into a glass-smooth mirror. Push-in to the head. | C3 | Text: *We give them form.* |
| 11.71–13.17 | Extreme close-up of the liquid compound eye. One ripple crosses it, then stillness. | C4 | |
| 13.17–13.66 | Hold the still eye and dim to near-black (song's quietest beat). | C4 tail | Grade fade, not a cut. |
| **13.66** | **Strike.** Forelegs snap toward the lens and burst into a frame-filling splash. | C5 | As generated, the splash bursts behind the mantis at clip 0.50s (user kept it, 2026-10-27). **In-point clip 0.45s at reel 13.66** so the burst lands on the drop. Optional splash SFX. |
| 13.66–17.56 | Splash hangs in slow motion; droplets suspended, catching rim light. | C5 | |
| 17.56–21.47 | Cut every 2 beats (0.98s): liquid re-forms into a cursor arrow → letter "M" → phone UI card → sphere. | C6a, C6b | Cut on the moment each form "locks". Use the **-keyed.mp4** versions (lit backdrop flattened to #1E1E1E, 2026-10-27). C6a's cursor came out as an upright arrow. |
| 21.47–25.37 | Cut every beat (0.49s): alternate forms and fast liquid-mantis poses (rearing, head snap). | C6a/b, C7 | Put the biggest shape change on the 25.19 accent. C7 (clips/c7-fast-poses.mp4): forelegs-up threat pose peaks at clip ~1.6s, folds back and faces camera by ~3.2s; backdrop flat at ~34, no key needed. |
| 25.37–29.27 | Liquid pours together and sets into the Mantis logo mark (profile head, stills/k2-liquid-logo.png); "mantis / studio" wordmark fades in #F7F1ED below it, stacked and centred like the logo file. | C8 | Use **clips/c8-pour-into-logo-keyed.mp4** (raw clip had a bright grey wall; keyed with `fill_holes=False` so seams stay dark). Streams pour in 0.5–2s, logo locks ~3s, droplet falls ~4.6s. Put the clip's ~3.0s lock on reel 25.37. | Logo locks on 25.37 downbeat. |
| 28.8–29.27 | One droplet falls from the logo out of frame. | C8 tail | **Loop:** reel restarts on the droplet falling (C1). |

Captions sit in the Reels safe zone (same as the 9x16 Specimen cut, Y −850 in CapCut).

**First cut v1 (2026-10-27):** reel-omnia/export/reel-omnia-30s-v1.mp4, built from
reel-omnia/edit-30s.json. The exact in/out points per shot and the CapCut setup are in
reel-omnia/capcut/README.md. Changes from the sheet above: C8 enters on the 25.19 bass accent
(the biggest shape change), and the logo sets at about 26.6 rather than on 25.37, so the pour stays
visible.

## Production order

1. **Look-lock still first (Nano Banana):** one hero frame of the liquid mantis (prompt K1). Every
   Seedance clip below uses it as start frame or reference so the material stays consistent.
2. **Logo still (K2):** the final Mantis logo face rendered in the same liquid, for C8's end frame.
   Needs the final logo file (frontal geometric mantis face).
3. Seedance 2.0 clips C1–C8 at 9:16.
4. Edit in CapCut: markers every 0.488s from 1:49.93, cut to the sheet above.

## Shared material block (paste into every prompt)

> Glossy opaque green liquid, exact color #53B154, viscosity of thin enamel paint, wet mirror-sharp
> specular highlights, subtle subsurface glow in thin edges, realistic surface tension and meniscus.
> Matte charcoal void background #1E1E1E, black mirror floor with soft reflection. Photorealistic
> fluid simulation, Houdini FLIP / Octane render quality. Vertical 9:16, 24fps.

Lighting for all: single soft key from upper-left 45° (5600K), crisp cool rim light from behind
(7000K) outlining the silhouette, no fill. Deep shadows, high contrast, no colored lights.

## Prompts

### K1 – Look-lock still (Nano Banana)
Photorealistic 3D render of a praying mantis sculpted entirely from glossy opaque green liquid
(#53B154), anatomically accurate mantis pose: raptorial forelegs folded, triangular head, large
compound eyes, slender thorax, standing on a black mirror floor. Liquid slowly flowing over its body,
thin rivulets running down the legs, tiny droplets on the floor. Matte charcoal background #1E1E1E.
Soft key light upper-left, crisp cool rim light behind. Macro lens, shallow depth of field, vertical
9:16, centered composition with headroom.

### K2 – Logo still (Nano Banana, logo mark as reference)
Reference: reel-omnia/stills/logo-mark-ref.png (mark only, cropped from logo-white-on-black.png,
received 2026-10-27). The logo is a side-profile mantis head facing right, not a frontal face.

The attached logo mark recreated exactly as a 3D sculpture of glossy opaque green liquid (#53B154)
that has just set. Keep the exact silhouette, proportions and right-facing three-quarter profile of
the logo: large rounded head dome with one round black glossy eye and a small white catchlight, two
thin straight antennae crossing upward in a V, the angular thorax plate, the rounded back segment
on the left and the folded raptorial foreleg below. The thin black separation lines between the
segments become narrow dark seams between separate liquid pieces. Mirror-sharp specular highlights,
subtle subsurface glow in thin edges, a single droplet hanging from the foreleg tip. Flat matte
charcoal background #1E1E1E with no gradient or spotlight, black mirror floor with soft reflection.
Soft key upper-left, crisp cool rim light from behind. No text, no wordmark. Vertical 9:16, mark in
the upper-middle third with empty space below for the wordmark added in the edit.

### C1 – Droplet to mantis (5s, end frame = K1)
OPENING HOOK: A single green liquid droplet falls in extreme slow motion and hits a black mirror
floor. Camera: locked-off low angle, 100mm macro, focus on the impact point. Motion: 0–1s droplet
falls; 1–2s impact crown splash rises; 2–5s the crown keeps rising and sculpts itself into a liquid
praying mantis, legs forming first, head last, then settles. [shared material block] Duration 5s.

### C2 – Living fountain orbit (5s, start frame = K1)
The liquid mantis stands still while glossy green liquid continuously flows over its body like a
fountain, rivulets running down its legs and pooling on the mirror floor. Camera: slow orbit 20° per
second around the mantis at mid-distance, ease in/out. The mantis turns its head slightly toward the
lens at 4s. [shared material block] Duration 5s.

### C3 – Setting still (5s, start frame = K1)
The flowing liquid over the mantis gradually slows and stops; surface ripples settle until the
whole body is perfectly still and glass-smooth, like a mirror-polished sculpture. Camera: slow
push-in from full body to the head, 24fps, ease-out. Light: the rim light gently brightens as the
surface sets. [shared material block] Duration 5s.

### C4 – Compound eye (4s)
Extreme macro close-up of the liquid mantis's compound eye, glossy green liquid with a mirror
surface. At 1s a single concentric ripple crosses the eye surface, then the surface goes completely
still. Camera: locked-off, 180mm macro, razor-thin depth of field. Last 1s the key light slowly dims
toward black. [shared material block] Duration 4s.

### C5 – Strike to splash (4s)
The liquid mantis strikes directly at the camera: raptorial forelegs snap forward toward the lens
and burst into a huge splash of green liquid that fills the frame. Motion: strike happens in the
first 0.3s at real speed, then extreme slow motion; thousands of droplets and liquid sheets hang
in the air, rim-lit. Camera: locked-off, 35mm, close to the mantis at eye level. [shared material
block] Duration 4s.

### C6a – Re-form: cursor and letter (5s)
Suspended green liquid droplets in a black void rush together and set into a solid glossy
computer cursor arrow, hold for a beat, then melt and re-form into a bold sans-serif capital
letter "M". Each form locks with a crisp, physical snap and a ripple. Camera: locked-off,
front-on, centered. [shared material block] Duration 5s.

### C6b – Re-form: UI and sphere (5s)
A glossy green liquid letterform melts and re-forms into a floating smartphone-sized UI card with
rounded corners and raised buttons, holds a beat, then collapses into a perfect liquid sphere that
spins once and catches the rim light. Camera: slow push-in, front-on, centered. [shared material
block] Duration 5s.

### C7 – Fast mantis poses (4s, start frame = K1)
The liquid mantis rears up with forelegs raised in a threat pose, then snaps its head toward the
camera; quick, sharp, predatory motion, liquid flicking off its legs with each move. Camera:
handheld-feel slight push, 50mm. [shared material block] Duration 4s.

### C8 – Pour into logo (5s, end frame = K2)
Streams of glossy green liquid pour in from all edges of the frame and flow together into the
Mantis logo face, setting into a solid, perfectly symmetrical mirror-smooth form. At 4.5s a single
droplet falls from its lower edge. Camera: locked-off, front-on, slight slow push-in. [shared
material block] Duration 5s.
