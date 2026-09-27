# Who We Are hero image (still, 21:9) — prompt ready 2026-09-26

Still image for the top of the Who We Are page (the empty `min-h-[75svh]`
hero band in src/app/about/page.tsx). Same format and reasoning as the
Services hero (docs/services-hero-prompt.md): 21:9 fills the ~2.1:1 band
with little crop. Keep the lettering and the logo inside the central ~80%
so phone crops survive.

Higgsfield: Nano Banana Pro, 21:9, 4K, two references attached:
1. The "Formsteel" lightbox cube photo (monochrome hall, white backlit
   cube seen corner-on, wordmark on the left face, symbol on the right
   face). Scene, camera, lighting and type style only, not its brand,
   logo or text.
2. The Mantis Studio logo: black one-eye mantis-face symbol over a
   stacked lowercase "mantis / studio" wordmark, on white. Reproduced
   exactly on the cube's right face.

Headline on the left face: "Who We Are". It matches the nav label and page
name, and is short like the reference's single word. A question ("Who we
are?") reads as unsure, and "Find out who we are" is a call to action on
the page the visitor has already opened. Alternative: the page's tagline,
"Held to Spec".

The page keeps its screen-reader h1; the image needs alt text when placed,
since its lettering isn't readable by assistive tech.

## Prompt

```
A hyper-realistic 8K architectural photograph, 21:9 ultra-wide. Use reference image 1 for the scene, camera angle, lighting and typographic style only, and reference image 2 for the logo only. Do not copy any brand name, logo, symbol or text from reference image 1.

THE SPACE: a vast, dim, empty industrial hall in neutral blacks and greys. Overhead, a black slatted acoustic ceiling with long, thin linear light strips and exposed dark round ducts, fading into shadow. In the far left background, a dark grey wall with a soft wash of light and two low black benches. The floor is smooth, matte dark grey concrete with subtle texture and a soft glow from the structure. Walls recede into near-black. No people and no other objects.

THE STRUCTURE: a large, freestanding lightbox cube, about 4 metres tall and 6 metres wide on each side, placed just right of centre in the frame and seen corner-on from a three-quarter angle, so two faces are visible: the left face angled toward the camera and the right face running away to the right with gentle perspective. The vertical corner between them sits slightly right of the frame's centre. It is clad in tall backlit fabric panels with thin vertical seams, glowing an even, soft warm off-white from within (a creamy ivory, like #F7F1ED lit from behind, exactly the warm white of a backlit fabric lightbox, never cool or blue-white), with a thin dark base plinth at the floor and a thin dark top edge. The cube is the main light source in the hall and softly lights the concrete around it.

LEFT FACE, on the glowing off-white panels, typography in the exact style of reference image 1: a clean, medium-weight neo-grotesque sans-serif (like Neue Haas Grotesk Display Medium), in solid black, tightly spaced, set on one line and vertically centred on the face, about one tenth of the face's height, reading:
"Who We Are"
Correctly spelled, crisp, evenly printed on the fabric, following the face's perspective. No trademark symbol and no other text.

RIGHT FACE, on the glowing off-white panels: the Mantis Studio logo from reference image 2, reproduced exactly: the solid black mantis-face symbol (the triangular head in three-quarter view with one large domed eye, a white ring with a small black pupil inside it, the thin white separating cuts and the two thin straight antennae), with the lowercase wordmark "mantis" over "studio" in a bold grotesque directly beneath it. Printed in solid black, centred on the face, vertically aligned with the "Who We Are" line, about the same height as the reference's symbol plus a little more for the wordmark, following the face's perspective. Keep the symbol's shapes and proportions and the wordmark's spelling identical to reference image 2.

LIGHT AND MOOD: moody, cinematic, high contrast: the glowing warm off-white cube against the dark, neutral hall, soft warm light falloff across the concrete, deep blacks in the ceiling and background, cool neutral shadows, no colour cast except the warm off-white of the lightbox.

STYLE: hyper-realistic architectural and exhibition photography, shot on a medium-format camera with a 35 mm lens at eye level, deep focus, ultra-sharp detail on the fabric seams, the print, the concrete and the ceiling. Physically accurate light. No CGI look, no illustration, no over-smoothing, no blur, no watermark, no signature, no ®, © or ™ symbols, no extra text, no people.
```
