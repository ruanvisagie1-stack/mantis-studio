# Services hero image (still, 21:9) — prompt ready 2026-09-26

Still image for the top of the Services page (the empty `min-h-[75svh]`
hero band in src/app/services/page.tsx). 21:9, not 16:9: at 1440x900 the
band is ~1440x675 (~2.1:1), so 21:9 fills it with little crop. Keep the
headline and mantis inside the central ~80% so phone crops survive; a
separate 4:5 phone version may follow.

Higgsfield: Nano Banana Pro, 21:9, 4K, two references attached:
1. The "Extantia Networking Mixer" lightbox pavilion screenshot — scene,
   camera, lighting and type style only (not its brand, logo or text).
2. The green praying mantis photo on black (raised orange-red spined
   forelegs; photographer's signature "Yvonne Spåne" bottom left) —
   the mantis only, printed on the pavilion's black panel. Revised
   2026-09-26: replaces the earlier pink mantis + chrome spider robot
   reference, at the user's request. Its signature must not appear.

The page keeps its screen-reader h1 ("Services"); the image needs alt text
when placed, since its lettering isn't readable by assistive tech.

## Prompt

```
A hyper-realistic 8K architectural photograph, 21:9 ultra-wide. Use reference image 1 for the scene, camera angle, lighting and typographic style only, and reference image 2 for the praying mantis only. Do not copy any brand name, logo or text from reference image 1, and do not copy the photographer's signature or any text from reference image 2.

THE SPACE: a vast, dim, empty industrial hall. Overhead, a black slatted acoustic ceiling with exposed dark ducts and cable trays fading into shadow. The floor is smooth, polished dark grey concrete with a soft, blurred reflection of the structure. Walls recede into near-black. No people, no furniture, no other objects.

THE STRUCTURE: a long, freestanding, rectangular lightbox pavilion, about 4 metres tall and 20 metres long, seen from a three-quarter angle from the front left, so its short left end faces the camera and its long side runs away to the right with strong perspective. It is clad in tall backlit fabric panels with thin vertical seams, glowing an even, soft warm white from within, lighting the floor around it. The structure is the only light source in the hall.

LEFT END (the short face toward the camera): a matte black printed panel showing the praying mantis from reference image 2, exactly as photographed: a vivid green mantis in side profile facing right, large smooth green compound eyes, fine antennae sweeping up and back, its long green thorax angled up, and its raptorial forelegs raised and folded in front of it, the inner edges of the forelegs a rich orange-red lined with sharp pale spines and hooked tips. Printed large and photoreal on the black panel, lit as in the photograph so the green glows against pure black, the mantis cropped by the panel's left and bottom edges and reaching around the corner onto the first metre of the long side, the same way the moss-covered rock wraps the corner in reference image 1. On that black panel, beside the mantis's raised forelegs, a small, clean white wordmark reading "MANTIS.STUDIO".

LONG SIDE (right), on the glowing white panels, large typography in the style of reference image 1: a heavy, tightly spaced black grotesque sans-serif, flush left, three stacked lines, set large across the panels:
"Mantis
Studio
Services"
To the right of the word "Studio", a small inline tag in the same black: the words "Design" and "Build" joined by a thin arrow ending in a vertical bar, followed by a small circle containing the letter "M", exactly like the small tag in reference image 1. All lettering correctly spelled, crisp, evenly printed on the fabric, following the panel's perspective. No other text anywhere.

LIGHT AND MOOD: moody, cinematic, high contrast: the glowing pavilion against the dark hall, soft light falloff on the concrete, subtle reflections, cool neutral shadows, no colour cast except the warm white of the lightbox and the mantis's natural greens and orange-reds.

STYLE: hyper-realistic architectural and exhibition photography, shot on a medium-format camera with a 35 mm lens at eye level, deep focus, ultra-sharp detail on the fabric seams, the print, the concrete and the ceiling. Physically accurate light. No CGI look, no illustration, no over-smoothing, no blur, no watermark, no signature, no extra text, no people, no other creatures.
```
