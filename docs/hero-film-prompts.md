# Hero film: "Specimen" (2026-09-25, rev 4)

A ~17 second, muted, looping cinematic film for the home hero, built from
the 12 stills the user generated (hero-film/stills/hf_*.png, copied as
shot1..shot12.jpg at 2752x1536).

Idea: a studio that studies how nature builds, then builds it. The mantis
is the specimen. The film moves through four acts:
1. Observe (shots 1-3): the living mantis, its eye, the fossil the studio
   keeps in its office.
2. Experiment (shots 4-6): green drops in a well plate, a concept on the
   lightbox, an idea taking shape in a glass mind.
3. Build (shots 7-9): hands finish a circuit mantis, the board powers on,
   the system comes alive in a glass body.
4. Connect (shots 10-13): a person wired in, code hands, real hands, the
   spark, black.

Motif: the circle. Every cut passes through a round shape (pupil, eye,
sphere, well, magnifier, glass sphere, ring of lights, lamp, pixel,
fingertip gap), so the film reads as one continuous zoom through the
studio's world.

No welding, fabrication, factories or engineering drawings: the user's
past QA/QC career is not in this film (user-directed).

Look: clean studio, backlit lab and editorial photography, mostly warm
off-white, with three dark beats (the eye macro, the workbench, the code
hands) and black at the loop point; fine film grain. The site palette
drives the grade:
- Off-white #F7F1ED: highlights, backlit surfaces, studio backgrounds
- Black #1E1E1E (and pure black for voids): shadows, dark spaces
- Confianca green #53B154 (deep #012F22): the only colour, in every shot
  except the black-and-white eye macro (shot 2).

Pipeline:
- Stills: done (Nano Banana Pro on higgsfield.ai). Originals kept as
  hf_*.png; the script uses the shotN.jpg copies.
- Motion: scripts/hero_film.py, Seedance 2.0 image to video, 5s, 1080p,
  audio off, start frame = that shot's still; shot 13 starts on the shot
  12 still and ends on pure black. `python3 scripts/hero_film.py estimate`
  prices it with no charge; `run` asks for a typed "yes" before spending.
- Every subject is centred so a 9:16 centre crop works for phones.
- Edit: cut each clip to its slot, add the listed transitions, grain, loop.

The living-hand shot from rev 3 is dropped (no still was made).

## Web generation (higgsfield.ai, 2026-09-25)

Clips are made in the higgsfield.ai web app with plan credits (Seedance 2.0,
5s, 1080p, 16:9, sound off, 45 credits each), with the still attached as a
reference and the clip prompt prefixed with: "Use the reference image as the
exact first frame of the video: same framing, subject, lighting and colours."
Shot 1 confirmed this holds the still as frame 0. Because every clip must
open on its still, the clip prompts no longer open on green, white, black or
motion blur; those transitions are made in the edit instead (flashes and
dissolves in hero-film/edit.json).

Pace (2026-09-25, user-directed): the cut was slowed to about 1.5-2.2x per shot (human shots slowest), and shot 13 was dropped (same start frame as shot 12; shot 12 now fades to black instead), making it 25.8s with 12 shots; the
current shot lengths, clip ranges and voice placements live in
hero-film/edit.json and supersede the 17s times in the table below.

## Timeline

| # | Act | Shot | Still | Cut length | Transition out |
|---|-----|------|-------|-----------|----------------|
| 1 | Observe | Green mantis portrait | hf_..._100309 | 0.0-1.4s (fade in from black) | Push into the pupil to black |
| 2 | Observe | Black-and-white compound eye macro | hf_..._091444 | 1.4-2.6s (rises from black) | The eye dims to a dark dome; dissolve to the sphere |
| 3 | Observe | The specimen: fossil mantis in a resin sphere, office | hf_..._101032 | 2.6-4.0s | Push into the green resin |
| 4 | Experiment | The dose: pipettes, green drops in a well plate | hf_..._094805 | 4.0-5.2s (green shrinks into a drop) | Push into one round well |
| 5 | Experiment | The lightbox: green glass faces, magnifiers | hf_..._095044 | 5.2-6.4s (well rim becomes a magnifier ring) | Glow cross-fade |
| 6 | Experiment | The glass mind: sphere of looping green tubes | hf_..._095816 | 6.4-7.8s | Studio lights go out, only the green glows |
| 7 | Build | The workbench: gloved hands finish a circuit mantis head | hf_..._100810 | 7.8-9.0s (green display first) | Whip pan right |
| 8 | Build | The portal: backlit board, ring of green lights | hf_..._095939 | 9.0-10.2s (whip in) | Push through the ring into white |
| 9 | Build | The glass body: green nervous system | hf_..._095550 | 10.2-11.4s (white fades down) | Melts into off-white |
| 10 | Connect | The wired mind: device with a green lamp | hf_..._100124 | 11.4-12.6s (cross-fade) | Push into the green lamp |
| 11 | Connect | Code hands on an LED wall | hf_..._095227 | 12.6-13.8s (green shrinks into a pixel) | Hard cut, same pose |
| 12 | Connect | Real hands, green orbit lines | hf_..._093351 | 13.8-15.2s | Continues into shot 13 |
| 13 | Connect | Push into the spark to black | (shot 12 still) | 15.2-16.4s | Hold black to 17.0s, loop |

The wordmark / headline is NOT in the film: the website overlays it, so it
stays crisp and editable.

## Shot 1: the mantis portrait (0.0-1.4s)

### Still (done: hf_20260925_100309, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: a formal, perfectly symmetrical front-on portrait of a single praying mantis head, like a studio headshot, looking straight into the lens, centred in the frame. The triangular head is a translucent, glowing vivid green (#53B154), with light passing through the thin edges of the exoskeleton, deepening to dark forest green (#012F22) in the creases and around the mouthparts. The two large compound eyes bulge out at the top corners of the head, smooth and glassy, each with a small dark pseudopupil that seems to stare straight into the camera, and three tiny simple eyes glint between them. Two long, thin, finely segmented antennae rise from between the eyes and curve up and outward out of the top of the frame. The slender neck drops away below the head, soft and out of focus.

Clean, clinical studio macro photography: a seamless warm off-white background (#F7F1ED) with a very soft gradient, soft diffused light from the front with a crisp highlight on each compound eye, near-black (#1E1E1E) only in the deepest shadows, the green of the mantis the only colour anywhere in the image, fine film grain, shallow depth of field with the face and eyes razor-sharp and the antennae tips soft. The head is centred so the frame also works cropped to a tall 9:16 phone format. Photoreal, a real insect photographed in a studio, not CGI, not an illustration. No text, no logos, no watermark, no other animals, no people.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Clean off-white studio macro look, fine grain; the only colour is the green of the mantis. Second 0-2: the mantis holds perfectly still, staring into the lens, only its antennae twitching slightly. Second 2-3: in one quick, precise, insect-like movement, the mantis tilts its head to one side, the pseudopupils seeming to follow the camera, then holds the tilt, studying the lens. Second 3-5: the camera pushes steadily into the mantis's left compound eye, the eye growing until its dark pseudopupil fills the whole frame and everything falls to pure black. Realistic insect motion, no morphing, the mantis keeps exactly its anatomy. No text, no other colours, no other animals, no people.
```

## Shot 2: the compound eye (1.4-2.6s)

### Still (done: hf_20260925_091444, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: an extreme macro close-up of a real praying mantis's head, seen almost straight on, the triangular head filling the centre of the frame. One large compound eye fills the left half of the head, so close that the individual hexagonal facets are visible as a fine honeycomb texture across its curved surface, with the small dark pseudopupil in the middle of the eye appearing to look straight into the lens. The second eye curves away on the right, slightly out of focus. Two thin antennae rise from between the eyes and arc out of the top of the frame. The background is deep black. A single hard light from the upper left rakes across the eye so the facets sparkle, and a thin rim light traces the outline of the head. Floating very faintly in front of the compound eye, two or three ultra-thin concentric circles with tiny tick marks, like a precision scanning overlay, barely visible.

Monochrome with no colour at all: warm off-white highlights (#F7F1ED) and deep near-black shadows (#1E1E1E), crushed blacks, a soft halation glow on the highlights, fine film grain, very shallow depth of field with only the front of the compound eye in razor-sharp focus, a slight vignette. The subject is centred so the frame also works cropped to a tall 9:16 phone format. Photoreal, a real insect photographed in a studio, not CGI, not an illustration. No text, no logos, no watermark, no other animals, no people.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Black-and-white macro film look throughout, warm off-white highlights and deep black shadows, fine grain, no colour. Second 0-2: the camera pushes in very slowly toward the compound eye; the facets glitter as the light rakes across them and the faint scanning circles rotate slowly. Second 2-3: the mantis turns its head a few degrees toward the lens in a small, precise, insect-like movement, the dark pseudopupil seeming to follow the camera. Second 3-5: the light slowly dims until only the curved glossy highlight of the compound eye remains, a smooth dark dome glowing faintly against black. Realistic insect motion, no morphing, the mantis keeps exactly its anatomy. No text, no colour, no other animals, no people.
```

## Shot 3: the specimen (2.6-4.0s)

### Still (done: hf_20260925_101032, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: a quiet, ordinary design studio office with off-white walls (#F7F1ED), a strip light on the ceiling and grey shelving with neat binders. Filling the back of the room, far too large for the space and almost touching the ceiling, is a colossal, perfectly smooth sphere of polished dark-green resin (#012F22 deepening to near-black), glossy, with long crisp reflections of the ceiling light sweeping across its curved surface. Suspended inside the sphere, like an insect trapped in amber, is the enormous fossilised skeleton of a praying mantis, curled up asleep: the triangular skull tucked down, the long spiked raptorial forelegs folded against the body, the segmented abdomen curving around, the pale bone-coloured exoskeleton aged and cracked, with a faint green glow (#53B154) deep inside the resin behind it. In the foreground, at a warm wooden desk with a simple monitor, notebooks, a pen pot and scattered papers, a single person in a dark near-black (#1E1E1E) jacket sits with their back to the camera, head down, calmly working, seen from behind so they are not identifiable, completely ignoring the sphere.

Surreal, deadpan editorial photography with the colour and grain of a 1990s film photograph: soft flat office light, muted neutral tones, the dark-green resin and the faint green glow the only strong colour in the image, fine film grain, everything in focus. The sphere is centred so the frame also works cropped to a tall 9:16 phone format. Photoreal, not CGI. No readable text on the screen, binders or papers, no logos, no watermark, no faces.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Muted 1990s film-photograph look, soft flat office light, fine grain; the only strong colour is the dark-green resin and its green glow. Second 0-2: the person at the desk keeps working calmly, writing and turning a page, never looking up; the long reflection of the ceiling light glides slowly across the curved surface of the sphere. Second 2-3: deep inside the resin, the green glow behind the fossilised mantis pulses once, slowly, like a heartbeat, and the light catches the edges of its folded forelegs. Second 3-5: the camera pushes slowly past the desk toward the sphere, the dark-green glossy surface growing until green fills the whole frame. Still, quiet, surreal atmosphere, the mantis skeleton does not move, no morphing. No readable text, no other colours, no faces.
```

## Shot 4: the dose (4.0-5.2s)

### Still (done: hf_20260925_094805, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: a top-down view of a glowing backlit light table covered with a sheet of fine grid paper, lit from below so everything on it is translucent. From the left edge of the frame, a neat row of four laboratory pipettes and syringes lies flat, their clear plastic barrels and dark near-black (#1E1E1E) plungers crisp against the glow, each one ending in a thin clear tube. The tubes lead to a large clear plastic well plate on the right half of the frame, a grid of small round transparent wells. Drops of vivid green liquid (#53B154) are being released from the tube tips into the wells, and where each drop lands it blooms into a soft, perfectly formed shape, like an hourglass or a small flower of ink, a different stage in each well from a single drop to a full bloom. A few tiny green droplets float in the clear liquid.

Clean, backlit laboratory photography: warm off-white glow (#F7F1ED), soft grey shadows, crisp dark edges on the pipettes, the green liquid the only colour, fine film grain, shallow depth of field with the central wells razor-sharp. The well plate is centred so the frame also works cropped to a tall 9:16 phone format. Photoreal, a real experiment photographed on a lightbox, not CGI. No readable numbers or text on the pipettes or paper, no logos, no watermark, no people, no hands.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Clean backlit lab look, warm off-white glow and fine grain; the only colour is the green liquid. Second 0-1: a single green drop falls from the tip of a pipette tube into a well. Second 1-3: the pipette plungers press in with small, exact movements, and more drops of green fall one after another into the wells; each drop blooms slowly into a soft shape, the ink curling and unfolding like a flower in slow motion. Second 3-5: the camera pushes straight down into one bloomed well in the centre of the plate until its round clear rim fills the whole frame. Realistic fluid motion, precise and calm, no morphing. No readable text, no other colours, no people, no hands.
```

## Shot 5: the lightbox (5.2-6.4s)

### Still (done: hf_20260925_095044, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: a close top-down view of a glowing backlit lightbox, like a designer's concept table. Laid across it in overlapping layers are translucent pieces of rough, hand-cut green glass (#53B154, with darker deep green edges #012F22), some shaped like the profile of a human face, and a large sheet of tracing paper with a fine pencil outline of a head in profile, delicate dotted guide lines, small arrows and circles. Two round magnifier lenses with dark metal rims, held on thin wire arms, hover over the layers, one near the top and one near the centre. The pencil notes are tiny, faint and illegible, just the suggestion of handwriting, and small flecks and specks of dust sit on the glass.

Clean, backlit studio photography: warm off-white light (#F7F1ED) glowing through every layer, the green glass the only colour, near-black (#1E1E1E) magnifier rims, fine film grain, shallow depth of field with the central layers sharp. The composition is centred so the frame also works cropped to a tall 9:16 phone format. Photoreal, real materials on a real lightbox, not CGI. No readable words or numbers, no logos, no watermark, no people, no hands.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Clean backlit look, warm off-white glow and fine grain; the only colour is the green glass. Second 0-1: the camera holds on the lightbox, the round magnifier lenses catching the light. Second 1-4: the translucent green glass face profiles slide slowly and precisely over each other, as if arranged by an unseen hand, until they line up with the pencil outline on the tracing paper; the two magnifiers glide on their wire arms and settle over the aligned layers, magnifying them. Second 4-5: the backlight glows brighter and the layers soften into the off-white light. Smooth, careful, deliberate motion, no morphing. No readable text, no other colours, no people, no visible hands.
```

## Shot 6: the glass mind (6.4-7.8s)

### Still (done: hf_20260925_095816, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: a large sphere sculpted entirely from thin, clear hand-blown glass tubing, bent into hundreds of continuous winding loops, meanders and switchbacks that tangle together like the folds of a brain, open and airy so you can see through the front loops to the back of the sphere. Some of the tubes are partly filled with vivid green liquid (#53B154), in short segments and long runs, deepening to dark forest green (#012F22) where the liquid gathers at the lowest bends of the loops and glowing pale green where the glass is thin; the rest of the tubing is perfectly clear. The sphere rests on a clear, textured glass block at the bottom of the frame, and crisp highlights and reflections run along every curve of the glass.

Clean, clinical studio photography: a seamless warm off-white background (#F7F1ED), soft diffused light from above and one side, crisp near-black (#1E1E1E) edges where the glass bends the light, the green liquid the only colour anywhere in the image, fine film grain, shallow depth of field with the front loops razor-sharp and the back of the sphere softly blurred. The sphere is centred so the frame also works cropped to a tall 9:16 phone format. Photoreal, a real glass sculpture photographed in a studio, not CGI. No text, no labels, no logos, no watermark, no people.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Clean off-white studio look, fine grain; the only colour is the green liquid. Second 0-3: the green liquid begins to flow through the winding tubes, running along the loops and switchbacks and filling the clear sections one after another, like a thought travelling through a brain, the glowing green spreading until most of the sphere is lit; the camera orbits slowly around the sphere, the highlights sliding along the curved glass. Second 3-5: the studio lights switch off and the background falls to deep black, leaving only the green liquid glowing inside the dark glass sphere. Smooth, calm, precise motion, the glass keeps exactly its shape, no morphing. No text, no other colours, no people.
```

## Shot 7: the workbench (7.8-9.0s)

### Still (done: hf_20260925_100810, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: a top-down view of a dark, matte near-black workbench (#1E1E1E) in a dim workshop at night. In the centre of the bench lies a flat, half-built mechanical praying mantis head, laid face-up like a mask: a triangular frame of black metal and circuitry, with two large round glass lenses as the compound eyes at the top corners, and below them dense rows of fine wiring, tiny components and circuit traces forming the jaw and mouthparts, two thin wire antennae curving out from the top. Two adult hands rest at the bottom of the frame, fingertips gently pressing the last small component into place at the base of the head; a plain wristwatch on one wrist and a simple ring, sleeves dark. Around the head, tools and parts are laid out in neat order: camera lenses, coils of cable, small screws, tweezers, a hex key, sealed connectors and a tray of small modules. At the top of the frame, a dark rack of equipment with a long, low display glowing vivid green (#53B154) with abstract lines and blocks of light, and a tangle of cables hanging behind it.

Moody, cinematic low-key photography: deep near-black shadows, soft cool light falling from above onto the hands and the head, the green glow of the display reflecting faintly in the glass lenses, the green the only colour anywhere in the image, fine film grain, shallow depth of field with the mantis head and fingertips razor-sharp and the edges of the bench soft. The mantis head is centred so the frame also works cropped to a tall 9:16 phone format. Photoreal, not CGI. No readable text, letters or numbers on the display or anywhere else, no logos, no watermark, no faces, no movie characters.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Moody low-key look, deep shadows, fine grain; the only colour is green. Second 0-1: the long green display at the top flickers and scrolls; the soft light over the bench, the gloved hands and the mantis head holds steady. Second 1-3: the gloved fingertips press the last component into place with a small, precise click, and the hands lift slightly away; the lines of light on the green display scroll. Second 3-4: the two round glass lens eyes of the mantis head light up from within with a soft green glow, one after the other, and a faint pulse of light runs along the fine circuit traces. Second 4-5: the camera whips sharply to the right in a fast whip pan, the whole image smearing into horizontal motion-blur streaks of green and black. Precise, calm, deliberate motion, realistic gloved hands with five fingers each, no morphing. No readable text, no other colours, no faces.
```

## Shot 8: the portal (9.0-10.2s)

### Still (done: hf_20260925_095939, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: a hand holds up a thin, translucent circuit board against a bright backlit off-white wall, so the light glows through the board. The board is shaped like an arched doorway, rounded at the top and square at the bottom, with a large empty circular window cut clean through its centre. Around the edge of the circular window runs a precise ring of small surface-mounted components, each one a tiny glowing green light (#53B154), evenly spaced like the hours on a clock. From the ring, dozens of fine near-black (#1E1E1E) circuit traces fan out in smooth parallel curves, sweeping down both sides of the board and converging on a neat row of small black chips along the bottom edge, with a few tiny round mounting holes at the corners. Only the thumb and fingertips of the hand are visible at the bottom of the frame, soft and slightly out of focus.

Clean, backlit studio photography: warm off-white light (#F7F1ED) glowing through the translucent board, crisp near-black traces and chips, the ring of green lights the only colour anywhere in the image, fine film grain, shallow depth of field with the ring and traces razor-sharp and the fingers soft. The circular window is centred so the frame also works cropped to a tall 9:16 phone format. Photoreal, a real object held up to the light, not CGI. No readable text, letters, numbers or labels anywhere on the board, no logos, no watermark, no face.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Clean backlit look, warm off-white glow and fine grain; the only colour is the green ring of lights. Second 0-1: the board holds perfectly steady, a faint shimmer of light across the fine traces. Second 1-3: the green lights around the ring switch on one by one in a fast sweep around the circle, like a loading ring, and a faint pulse of light runs along the fine traces down to the row of contacts; the fingers hold the board perfectly steady. Second 3-5: the camera pushes straight toward the empty circular window and through it, the green ring rushing outward past the edges of the frame, until the bright off-white light beyond fills the whole frame and blows out to pure white. Smooth, precise, accelerating motion, no morphing, the hand keeps natural fingers. No readable text, no other colours, no face.
```

## Shot 9: the glass body (10.2-11.4s)

### Still (done: hf_20260925_095550, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: a life-size human torso sculpted from perfectly clear glass or resin, seen from behind, from the base of the neck to the lower back, the shoulders and upper arms filling the frame. Running through the inside of the clear body is the entire nervous system, made of thin transparent tubes filled with glowing liquid: a thick central spine running straight down the middle of the frame, with pairs of nerves branching out evenly from it like ribs, and finer branches spreading over the shoulders and down the arms. The liquid inside the tubes is vivid green (#53B154), deepening to dark forest green (#012F22) in the thickest parts of the spine and brightening to a pale glowing green at the finest tips. Tiny air bubbles are trapped in the clear resin and cling to the surface, and soft reflections slide over the smooth glass skin. The head is out of frame above.

Clean, clinical studio photography: a seamless warm off-white background (#F7F1ED), soft diffused light from above and one side, crisp near-black (#1E1E1E) edges where the glass bends the light, the green liquid the only colour anywhere in the image, fine film grain, shallow depth of field with the spine and the nearest branches razor-sharp and the arms softly blurred. The spine is centred so the frame also works cropped to a tall 9:16 phone format. Photoreal, a real glass sculpture photographed in a studio, not CGI, not a medical illustration. No text, no labels, no logos, no watermark, no face.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Clean off-white studio look, fine grain; the only colour is the green liquid. Second 0-1: the glass torso holds still in the soft studio light. Second 1-3: a pulse of bright green light travels down the spine from the top of the frame, and at each branch it splits and races outward along the nerves toward the shoulders and arms, the liquid visibly flowing through the clear tubes; tiny bubbles drift slowly upward inside the resin. Second 3-5: the camera drifts slowly up the spine toward the base of the neck, and the glass body grows brighter and softer until it melts into the glowing off-white light, the green nerves fading last. Smooth, calm, precise motion, the body keeps exactly its shape until it fades, no morphing. No text, no other colours, no face.
```

## Shot 10: the wired mind (11.4-12.6s)

### Still (done: hf_20260925_100124, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: a young adult seen from behind and slightly to the side, head turned away in three-quarter rear view so only the edge of the cheek, jaw and nose are visible, face not identifiable, with thick dark tousled hair. Strapped to the back of the head is a handmade electronic device, like a raw prototype: a boxy off-white electrical module with small screws, terminals and a toggle switch, a small brass connector, a short metal bracket, and at the top a round glowing indicator lamp in vivid green (#53B154) with concentric rings inside its lens. Thin off-white and black cables loop out of the device, run down the neck and disappear into a tall, stiff high collar of a dark near-black (#1E1E1E) technical jacket with a faint scuffed texture. The figure sits in the lower centre of the frame with generous empty space above.

Clean, editorial studio photography: a seamless warm off-white background (#F7F1ED), soft even daylight from the side, the device and skin in natural muted tones close to monochrome, the green lamp the only true colour anywhere in the image, fine film grain, shallow depth of field with the device razor-sharp and the collar edge soft. The device is centred so the frame also works cropped to a tall 9:16 phone format. Photoreal fashion editorial photography, not CGI. No readable text, labels, brand names or numbers on the device, no logos, no watermark.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Clean off-white editorial look, fine grain; the only colour is the green lamp. Second 0-2: the figure stays almost still, breathing slowly, eyes lowered; the green lamp on the device flickers on and settles into a steady glow. Second 2-3: the head tilts a few degrees, as if listening, the cables swaying slightly with the movement. Second 3-5: the camera pushes steadily straight into the glowing green lamp until green light fills the whole frame. Realistic human motion, the face stays turned away, no morphing. No readable text, no other colours.
```

## Shot 11: code hands (12.6-13.8s)

### Still (done: hf_20260925_095227, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: a dark LED wall seen straight on, an even grid of tiny unlit dots across a deep black background (#1E1E1E fading to pure black). On the grid, two human hands and forearms are drawn entirely out of small glowing square cells, each cell holding a tiny abstract glyph like a mark of computer code, the glyphs simple geometric symbols (small crosses, dots, brackets, bars and chevrons), never letters or words. The two hands reach toward each other from opposite sides of the frame in the pose of Michelangelo's Creation of Adam, the left hand coming in from the left, the right hand from the right, the index fingertips almost touching with a small gap exactly in the centre of the frame. The cells are mostly soft off-white (#F7F1ED), dense where the hands are solid and scattered at their edges, and a few single cells glow vivid green (#53B154).

Clean, digital-screen photography: glowing off-white cells on deep black, a handful of green cells as the only colour, a slight glow around each lit cell, fine film grain, a slight vignette. The fingertips and the gap are centred so the frame also works cropped to a tall 9:16 phone format. Photoreal, like a real LED wall photographed in a dark room, not a flat vector graphic. No readable letters, words or numbers, no logos, no watermark, no faces.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Clean digital-screen look, glowing off-white cells on deep black, fine grain; the only colour is a few green cells. Second 0-1: a single green cell pulses on the dark wall and the cells of the two pixel hands brighten one by one. Second 1-3: the cells shimmer and cycle like running code; a ripple of green cells runs along each arm toward the fingertips. Second 3-5: the two hands drift very slowly toward each other while the cells grow denser and brighter until the hands are almost solid light, the gap between the fingertips holding still in the centre. Precise, digital, rhythmic motion, the hands keep their shape and five fingers each, no morphing. No readable letters, words or numbers, no faces.
```

## Shot 12: the real hands (13.8-15.2s)

### Still (done: hf_20260925_093351, prompt kept for re-generation)
```
A hyper-realistic 8K cinematic film still, one single frame, not a collage: two human hands reaching toward each other from opposite sides of the frame, like Michelangelo's Creation of Adam, the index fingertips almost touching with a tiny gap exactly in the centre of the frame. The left hand comes from a dark sleeve cuff, the right hand is bare. Floating around and between the hands are a dozen small square image fragments, like cropped thumbnails of interface screens and textures, each with a tiny, unreadable label mark and a thin line connecting it to the others; two thin elliptical orbit lines loop around the gap between the fingertips. The image fragments, connecting lines and orbit lines glow vivid green (#53B154). The background is a seamless off-white (#F7F1ED).

The hands and background are monochrome, off-white and soft grey with near-black (#1E1E1E) shadows; the green overlay is the only colour anywhere in the image. Soft, even studio light, fine film grain, sharp focus on the fingertips. The fingertips and the gap are centred so the frame also works cropped to a tall 9:16 phone format. Photoreal hands with a precise digital overlay, not CGI hands. No readable text, words or numbers, no logos, no watermark, no faces.
```

### Clip (Seedance 2.0, image to video, start frame = the still)
```
Monochrome film look, off-white and grey with fine grain; the only colour is the vivid green of the overlay. Second 0-2: the hands move very slowly toward each other; the green image fragments drift and rotate gently in the air, their thin connecting lines stretching and re-linking. Second 2-5: the green orbit lines spin faster around the gap between the fingertips, the fragments are drawn inward toward the centre, and the camera pushes slowly toward the fingertips. Precise, calm, magnetic motion, realistic hands, no morphing, five fingers on each hand. No readable text, no other colours, no faces.
```

## Shot 13: into the spark (15.2-16.4s)

### Clip (Seedance 2.0, image to video, start frame = the shot 12 still, end frame = a pure black 1920x1080 image)
```
Monochrome film look, fine grain; the only colour is green. A small, bright green spark of light jumps across the gap between the two fingertips. One continuous, accelerating push straight into the spark: the hands slide out past the edges of the frame, the green fragments and orbit lines rush outward past the camera, the spark flares once and then collapses into a single point, and the frame falls to pure, complete black. Smooth, accelerating, cinematic motion ending on complete black. No text, no other colours.
```

## Voiceover (social versions only; the website loop stays muted)

Locked 2026-09-25:

> The mantis doesn't rush. It watches. It studies. It waits. And when it
> moves, it doesn't miss. That's how we design. Mantis Studio.

| Time | Picture | Line |
|------|---------|------|
| 0.4-1.6s | Green mantis portrait | "The mantis doesn't rush." |
| 2.0-2.8s | Black-and-white eye macro | "It watches." |
| 3.0-3.8s | The specimen | "It studies." |
| 5.4-6.2s | The lightbox | "It waits." |
| 7.9-8.9s | The workbench, fingers seat the part | "And when it moves," |
| 9.5-10.3s | The portal, push through the ring | "it doesn't miss." |
| 12.0-13.2s | Wired mind into code hands | "That's how we design." |
| 15.4-16.4s | The spark, then black | "Mantis Studio." |

The times above are from the 17s cut; the live placements for the 25.8s cut
are the "sound" cues in hero-film/edit.json.

Direction, rev 2 "The Elder" (user-directed 2026-09-28, replaces the young
calm male take in hero-film/audio/vo.mp3): an older gentleman, late 60s to
70s, neutral American accent. Wise, warm, unhurried documentary narrator,
a mentor who has spent a lifetime observing, not a salesman. Deep resonant
voice with slight natural gravel, intimate close-mic. Very slow, with real
pauses: the short lines land and leave silence; "Mantis Studio" said
quietly, not announced. Let the silences breathe (the glass mind, glass
body and real hands play under sound design only). Record each line as its
own take, or one take cut into lines, so each can be placed on its picture.

Voice prompt:

> Elderly American male narrator, around 70, deep resonant voice with
> slight natural gravel. Wise, calm, warm documentary delivery, like a
> mentor who has spent a lifetime observing. Very slow pacing with long
> deliberate pauses between phrases. Intimate close-mic sound.
> Understated, never salesy. Dry studio voice recording only: no music,
> no background sound, no ambience, no sound effects.

(Seed Audio 1.0, higgsfield.ai. Without the last sentence it can bake in a
music bed. Takes are hero-film/audio/vo-elder-*.mp3.)

Futuristic feel (user's pick): a fully human voice with a subtle treatment
in the mix, not a robotic one: a clean, airy space around the voice and a
faint shimmer on key words ("doesn't miss", "Mantis Studio").

Sound: pure sound design, no music. A low drone bed; a tick on the mantis
head tilt; a soft glass hum for the specimen and glass shots; a liquid drop
for shot 4; a precise click as the part seats in shot 7, then a whoosh on
the whip; an electrical sweep as the ring lights up in shot 8; a rising
tone into the spark; one low hit on black. Commercial-use sounds only.

Captions: burn in the lines, small and centred low, on the social versions
(feeds autoplay muted). Never on the website loop.

## Edit notes

- Cut each clip to its slot in the timeline; keep the best 1-2 seconds.
- Shot 1 fades in from black (so the loop joins shot 13's black cleanly).
- 1 -> 2: shot 1 pushes into the pupil until the frame is black; shot 2
  rises out of that black (green portrait to black-and-white macro).
- 2 -> 3: shape match: shot 2 ends on the eye as a dark glossy dome;
  dissolve it into the dark-green resin sphere of shot 3, lining the two
  round shapes up.
- 3 -> 4: shot 3 ends with green filling the frame; shot 4 opens on green
  that shrinks into a single falling drop (match cut on green).
- 4 -> 5: shot 4 ends on the round rim of one well; shot 5 opens on the
  round rim of a magnifier (match cut on the circle).
- 5 -> 6: cross-fade on the off-white glow into the glass mind.
- 6 -> 7: shot 6's lights go out, leaving green glowing in the dark; cut
  to shot 7 as its green display flickers on (green in the dark carries
  across the cut).
- 7 -> 8: the whip pan in shot 7 cuts into the motion-blurred start of shot 8.
- 8 -> 9: shot 8 pushes through the ring into white; shot 9 starts from
  white. Add a 2-4 frame white flash on the cut.
- 9 -> 10: cross-fade on the off-white, both seen from behind: the glass
  body's neck melts into the real person's neck and the wired device.
- 10 -> 11: shot 10 ends with the green lamp filling the frame; shot 11
  opens on green collapsing into one green pixel (match cut on green).
- 11 -> 12: hard cut, same pose and framing: line up the fingertip gap in
  shot 11 with the gap in shot 12 so the code hands become real hands.
  Flip or nudge one clip if the hands don't line up exactly.
- 12 -> 13: continuous, then hold black to 17.0s.
- Speed-ramp the whips, keep the rest slow. Add one uniform fine grain
  layer over the whole edit, and grade every shot to the palette: blacks to
  #1E1E1E (voids pure black), whites to #F7F1ED, green #53B154 only. No
  sound (muted autoplay).
- If 17s feels long on the page, the shortest good cut drops shots 5 and 9
  (lightbox, glass body): 4 -> 6 becomes a cross-fade from the well plate's
  glow, 8 -> 10 a white flash into the off-white. About 14.6s.
- Export: 1920x1080 H.264 MP4 (desktop) and a 1080x1920 centre crop
  (phones), both 24fps; plus a still of the best frame for the poster.
