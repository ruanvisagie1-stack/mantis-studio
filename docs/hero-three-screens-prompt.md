# Three-screen hero image (still, 21:9), prompt drafted 2026-11-27

The second hero still the owner asked for, in the same lightbox series as
Services, Who We Are and the split LED wall
(docs/web-design-dev-hero-prompt.md, version 3).

Placement (owner's choice, 2026-11-27): a full-width image band on the
home page, straight after The Approach (between <Positioning /> and
<ServicesPreview /> in src/app/page.tsx). The hero film stays as the
home hero. Load it lazily (below the fold), export 900, 1440 and 2560 px
wide JPGs, show the whole 21:9 image at full width (no cover crop, so no
screen gets cut), and give it alt text that includes the screen 3
statement, since its lettering isn't readable by screen readers.

## Reference analysis

1. Helione posters (layout and scene): three tall portrait lightboxes,
   about 2:3, in thin black metal frames, mounted side by side with even
   gaps on a wall of large grey glazed tiles in a subway, seen square on at
   eye level. A long steel lean rail on short posts runs below them, dark
   floor tiles at the bottom. Soft light from above leaves a gradient down
   the wall. Each poster: a small logo top left with a tiny tagline under
   it, and a tiny vertical block of text in the bottom right corner.
   - Poster 1: one flat pale colour, a short right-aligned headline low on
     the right.
   - Poster 2: a dark studio photo with a grid of soft, frosted,
     translucent circles laid over its lower half, some missing.
   - Poster 3: black, with a pattern of solid circles and rounded pills on
     a grid, forming a loose flowing figure.
2. Green mantis close-up: head facing the camera, large smooth green eyes,
   two long thin antennae, raised folded forelegs with pale spines and an
   orange-red inner edge, on black. Used on screen 2.
3. "Technology changes fast" post: the source of the statement and its
   two-level type (a big headline, a smaller line under it). Its serif and
   red are not used: the site uses a neo-grotesque and its own palette.
4. Helione close-up: the pattern detail for screens 2 and 3.

## Translated into the site's style

- Type: the site's clean medium-weight neo-grotesque (like Neue Haas
  Grotesk Display Medium), as on the other hero stills.
- Colours (src/app/globals.css): Off-white #F7F1ED, Black #1E1E1E,
  Confianca green #53B154. The peach becomes off-white, the orange becomes
  Confianca green.
- Scene: kept dark and neutral, no people, medium-format 35 mm
  architectural photograph, like the rest of the series.
- Copy: "built" for the owner's "build", and "behaviour" in the site's
  South African spelling. The screen 1 caption comes from the site footer.

Higgsfield: Nano Banana Pro, 21:9, 4K, references in this order:
1. The Helione three-poster wall photo.
2. The green praying mantis close-up on black.
3. The Mantis Studio logo: reel-omnia/stills/logo-black-on-white.png.

## Prompt

```
A hyper-realistic 8K architectural photograph, 21:9 ultra-wide. Use reference image 1 for the scene, camera angle, lighting, poster format and the two dot patterns only, reference image 2 for the praying mantis only, and reference image 3 for the logo only. Do not copy any brand name, logo, person, photo or text from reference image 1.

THE SPACE: exactly as reference image 1. A subway wall clad in large rectangular dark grey glazed tiles with thin grout lines, lit softly from above so the wall fades from a soft grey sheen at the top to near black at the bottom. A long brushed-steel lean rail on short posts runs along the wall below the screens. Dark grey floor tiles at the bottom of the frame. Neutral blacks and greys, calm and dim. No people, no other objects.

THE SCREENS: three identical tall portrait lightbox screens, each about 2:3, in thin black metal frames with a slight depth, mounted side by side at eye level with even gaps, exactly as in reference image 1. Seen square on and centred, the three together filling the middle of the frame, all inside the central 80 percent. Each glows evenly from within and casts a soft glow onto the tiles around it. They are the main light in the scene.

ON EVERY SCREEN: the same small details in the same places, as in reference image 1. Top left, the Mantis Studio symbol from reference image 3, small, with the word "mantis studio" in lowercase beside it and a tiny line of capitals under it: "WEB DESIGN AND DEVELOPMENT". Bottom right, a tiny block of three lines of capitals set vertically, reading upward: "MANTIS STUDIO", "JOHANNESBURG", "MANTISSTUDIO.CO.ZA". All type is a clean medium-weight neo-grotesque sans-serif (like Neue Haas Grotesk Display Medium).

THE LOGO, wherever it appears, reproduced exactly from reference image 3: a solid mantis head in right-facing profile built from flat segments separated by thin cuts (a rounded rear lobe, a tall angular cheek plate, a large rounded dome of a head with one ring eye and a small pupil near its front, and a long pointed jaw plate below), with two thin straight antennae rising from the top in a V, and the lowercase wordmark "mantis" over "studio" in a heavy grotesque. Keep its shapes and spelling identical.

SCREEN 1 (left): a flat, warm off-white field, #F7F1ED, glowing like a backlit lightbox, never cool or blue-white. Its small top-left details in black #1E1E1E. In the upper half, larger and left-aligned, the full Mantis Studio logo from reference image 3 in solid black, the symbol above the stacked wordmark. Directly under the logo, a short caption in black on one line in the neo-grotesque:
"Design and development studio in Johannesburg"
The rest of the screen is clean, empty off-white.

SCREEN 2 (centre): the praying mantis from reference image 2, as a dark, moody studio photograph filling the screen: the vivid green mantis facing the camera from just below the top third, large smooth green eyes, two long thin antennae rising to the top edge, its raised folded forelegs with pale spines and an orange-red inner edge, on a black background that fades to soft dark grey near the bottom, lit softly from one side. Over the lower half of the screen, exactly the pattern from the second poster in reference image 1: a regular grid of soft, frosted, translucent off-white circles, about 20 percent opaque, slightly blurred like frosted glass, a few missing from the grid, the mantis's forelegs showing through them. Its small top-left and bottom-right details in off-white.

SCREEN 3 (right): a black field, #1E1E1E. Its small top-left and bottom-right details in off-white. Under the top-left logo, left-aligned in off-white #F7F1ED, a large headline on three lines in the neo-grotesque:
"Technology changes"
"fast. Human"
"behaviour doesn't."
Below it, smaller, in off-white at about 70 percent, on three lines:
"The best products aren't built"
"around technology."
"They're built around people."
Filling the lower half and the right side of the screen, around the text but never touching it, exactly the pattern from the third poster in reference image 1: solid circles and rounded horizontal and vertical pills of different lengths, all on one even grid, in bright green, Confianca #53B154, flowing down the screen as one loose organic figure that loosely suggests a praying mantis's raised, folded foreleg, with gaps and stray dots at its edges.

All lettering correctly spelled, crisp, evenly lit and sharp on all three screens. No ®, © or ™ symbols and no other text anywhere.

LIGHT AND MOOD: calm, cinematic, high contrast: three glowing screens against the dim tiled wall, soft light falloff onto the tiles and the steel rail, deep shadows in the lower half of the frame, neutral greys, no colour cast except the screens' off-white, black and green and the mantis's natural colours.

STYLE: hyper-realistic architectural and advertising photography, shot on a medium-format camera with a 35 mm lens at eye level, square to the wall, deep focus, ultra-sharp detail on the tiles, grout lines, frames, steel rail and the printed screens. Physically accurate light. No CGI look, no illustration, no over-smoothing, no blur except the deliberate frosted circles, no frame or border around the image, no watermark, no signature, no people.
```

## After generation

- Check the statement's spelling and line breaks first, then the logo's
  shape on all three screens, then the tiny vertical text.
- If the small details garble, run it again before changing the prompt;
  if they keep garbling, drop the vertical text block first.
