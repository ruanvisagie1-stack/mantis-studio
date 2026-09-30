# Mantis Core machine: generation prompts

Three machine directions are being explored. Each is a Nano Banana Pro still
(16:9) plus Seedance 2.0 clips, fed into the footer's machine bay
(`src/components/cables/machine-bay.tsx`). Every direction must keep:
straight-on camera, empty upward-facing boots on crossarms (the site draws
the cables into them), flat `#051214`-ish dark background, no hoses in the
render, and a locked camera / rigid structure in the video.

## Direction 1: Rebirth Pod (available via ?machine=pod, 2026-09-23)

Reference: vertical cryo pod of cyan liquid with a floating figure, steel
ring flanges, amber neon tubes, gold coiled duct (red hoses deliberately
excluded). Result: 4 boots per crossarm (not 5), which the site now uses.

Files in `public/machine/`: `core-poster.jpg` (frame 0 of the rest clip,
1920x1080), `core-rest.mp4` (resting loop, 8s), `core-wake.mp4`
(awakening, plays once when the bay is 65% in view, holds on the awake
figure). Boot positions and no-go zones are constants in machine-bay.tsx.

Higgsfield settings used: Nano Banana Pro, 16:9, 2K, 4 per run, reference
image uploaded. Seedance 2.0 (full quality), image-to-video with the still
as start frame, 16:9, 8s, 1080p.

Still prompt: see the conversation of 2026-09-23 (rebirth pod), key points:
luminous icy cyan liquid #7FD6DC, curled sleeping figure in a dark seamless
suit, stacked polished-steel flanges with sculpted cutouts, cyan light
rings, amber neon tubes #FF9F43, gold coiled duct, two sculpted crossarms
with empty ribbed rubber boots facing up, flat #051214 background.

Video A (rest): figure drifts asleep, particles and bubbles, light rings
breathe, amber tubes hum; seamless loop. Video B (wake): energy surge up
the machine, rings flare bottom to top, figure uncurls and ends upright.

## Direction 2: Satellite Stack (LIVE as default machine, 2026-09-23)

Generated and wired in: `public/machine/satellite-{poster.jpg,rest.mp4,wake.mp4}`.
The render did NOT include the deck sockets (the deck top is hidden from
the low camera), so `machines.ts` draws 8 receptacles on the visible gold
rim (`drawSockets: true`). To make them part of the render, regenerate the
still with the sockets clearly on the exposed rim, then both clips.
Compare machines with `?machine=pod` / `?machine=satellite`.


Reference: ESA/Arianespace rideshare stack hanging in a white cleanroom.
Kept light (the site switches cables to the light style automatically).
Changes from the photo: widened to 16:9, logos/text/credit removed, eight
empty upward sockets added on the gold ring deck (4 left, 4 right).
Video concept chosen: power-on sequence + solar array deployment.

Higgsfield: Nano Banana Pro, 16:9, 2K, 4 per run, reference uploaded.
Seedance 2.0 (full quality), image-to-video, still as start frame, 16:9,
8s, 1080p; clip A also gets the still as end frame if available.

### Clip A: standby loop
```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The satellite stack, the gold ring deck and its eight empty sockets are completely rigid and motionless; the stack does not swing or rotate.

The spacecraft is dormant in a bright, quiet cleanroom. Only these subtle things move: a single small amber standby LED on the black dispenser panel blinks slowly, the cyan status rings on the eight deck sockets glow very faintly, the purple remove-before-flight tags drift a few millimetres in the filtered cleanroom airflow, faint dust motes float in the light, a soft specular glint slides slowly across the dark blue solar cells.

Calm, still, documentary realism, minimal motion. No new objects, no people, no extra cables, no text. Seamless loop: the last frame matches the first frame.
```

### Clip B: power-on + solar array deployment (plays once)
```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The satellite stack, the gold ring deck and its eight sockets stay completely rigid and motionless; the stack does not swing or rotate.

Second 0-2: the dormant stack in the bright cleanroom. Then power arrives through the deck: the cyan status rings on the eight sockets flash bright one after another, left to right.
Second 2-5: a wave of power climbs the stack. Small status LEDs switch on across the black dispenser panel in sequence, thin lines of cyan light trace the panel seams and race around the rim of the gold ring deck, the red-and-white X straps below the deck glow softly, small cooling fans spin up and the purple tags flutter in the new airflow, a bright sweep of light passes over the solar cells.
Second 5-8: the cube satellite on top deploys its solar arrays: hinged panels of dark blue cells unfold outward on each side with precise mechanical motion, a soft cyan glow pulsing at each hinge, the cells catching an iridescent blue sheen as they lock open. The cleanroom lights dip slightly so the glowing stack reads as the main light source. End on the fully powered stack, arrays open, every light steady.

Cinematic, precise, awe-inspiring, real spacecraft engineering. No sparks, no smoke, no explosions, no people, no new cables, no text.
```

If the stack moves, add "the entire stack is bolted rigidly in place; only lights, fans, tags and the solar array hinges move."

## Direction 1b: Rebirth Pod in the light studio (prompts ready 2026-09-23)

The Direction 1 pod re-staged on Direction 3's light-grey seamless studio
(#dedde2, brighter on the left, soft key light from upper left). Figure
stays asleep and "rehealing". Clip A keeps the slumber float the user
liked; clip B gets a new concept (was: figure uncurls and stands upright).
Cable fit: the site's tubes drop straight down into the boots, so the render needs level, evenly spaced boots with visible dark openings (slight top-down camera), clear open backdrop above every boot, and nothing in or in front of the openings; this lets machines.ts use `opening` + the lip mask, as for the robot. Lessons carried over: constant exposure clause (the robot's first wake
clip darkened the studio), rigid machine and boots, clip A start = end
frame. Nano Banana Pro: upload core-poster.jpg as image 1 (design) and
robot-poster.jpg as image 2 (background + lighting only).

### Still
```
Use image 1 as the exact design reference for the machine and image 2 only for the background and lighting. Recreate the machine from image 1 in the same centred, perfectly symmetrical front view, 16:9: a vertical glass cryo chamber filled with luminous icy-cyan liquid (#7FD6DC), a human figure in a dark seamless suit curled asleep and floating mid-liquid, fine particles and a few small bubbles suspended around it; stacked polished-steel ring flanges with sculpted cutouts above and below the chamber; thin glowing cyan light rings where the glass meets the flanges; two amber neon tubes (#FF9F43) hanging on either side of the chamber; a gold coiled duct running vertically behind the chamber on the left and a dark textured pipe on the right; two long sculpted steel crossarms at the base of the chamber, one on each side, reaching well past the widest flange, each carrying four identical black ribbed rubber boot connectors: all eight the same size and height, tops exactly level, evenly spaced, standing upright. Each boot has a wide, round, empty opening facing straight up: a clear dark hole with a light satin-steel rim, and a thin, faintly glowing cyan status ring just inside the rim.

Place the machine in the studio of image 2: a seamless light-grey backdrop (#dedde2), very slightly brighter on the left, soft even key light from the upper left, soft natural contact shadows, the polished steel reflecting the pale grey studio. The machine's own lights glow but do not tint the backdrop.

Framing like image 1, but the camera sits slightly higher, looking down at about 8 degrees, so every boot opening reads as a clear dark oval seen from above. The crossarms and all eight boots are fully in frame in the lower half, well clear of the frame edges. Directly above each boot there is only open grey backdrop up to the top of the frame: no flange, amber tube, duct, pipe or any other part of the machine overhangs the boots. Nothing stands in front of the boots. Keep the small stencilled "MANTIS // CORE_01" label from image 1 exactly as it is.

Photoreal high-end product render, crisp detail. No hoses, pipes, plugs or cables plugged into anything, no red hoses, every boot opening empty and unobstructed, no extra text or logos, no people outside the chamber.
```

### Clip A: slumber loop (plays while the cables are on their way)
```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. Constant exposure and white balance: the bright light-grey studio backdrop and the studio lighting stay exactly as in the first frame for the whole clip. The machine, flanges, crossarms and the eight rubber boots are completely rigid and motionless. The boot openings stay empty and fully visible the whole time; nothing passes in front of them and no hoses, plugs or cables appear.

Inside the chamber the figure sleeps, weightless: it drifts very slowly a few centimetres up and back down, turning a few degrees, knees drawn in, one hand loosely open, a thin clear tube from its back swaying gently in the liquid. Fine particles drift, a few tiny bubbles rise slowly. The cyan light rings breathe softly brighter and dimmer like slow breathing. The amber neon tubes hum steady with the faintest flicker. The cyan status rings inside the eight boot openings glow faintly and steadily.

Calm, suspended, dreamlike, photoreal. Seamless loop: the last frame matches the first frame. No new objects, no people outside the chamber, no cables, no text.
```

### Clip B (recommended): the healing pulse (plays once as the cables plug in)
```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. Constant exposure and white balance: the bright light-grey studio backdrop and the studio lighting never change, never dim and never turn grey. The machine, flanges, crossarms and the eight rubber boots stay completely rigid and motionless. The boot openings stay empty and fully visible the whole time; nothing passes in front of them and no hoses, plugs or cables appear.

Second 0-2: the figure sleeps, floating. Power arrives: the cyan status ring inside each of the eight boot openings flashes bright, one after another from the outer ends inward, the light staying inside the opening, and a pulse of cyan light runs along both crossarms into the base of the chamber.
Second 2-5: a bright horizontal ring of cyan light rises slowly up through the liquid from the bottom of the chamber to the top, like a scan. As it passes over the sleeping figure, fine glowing hairline cracks appear across the body and knit closed, and behind the ring the suit's dull surface turns smooth with a soft pearly sheen.
Second 5-8: one heartbeat: a soft cyan pulse radiates out from the figure's chest through the liquid, the chamber's light rings flash once in time with it and a burst of tiny bubbles rises. The fingers flex once, then the figure settles back into calm sleep, whole and healed, glowing faintly from within. End on the floating healed figure, light rings steady and a little brighter than at the start, in the same bright studio as the first frame.

Clean, precise, quietly powerful, photoreal. The light stays inside the machine and the chamber. No vignette, no haze, no light beams, no lens flares, no sparks, no smoke, no people outside the chamber, no new cables, no text.
```

### Clip B alternative 1: hand to the glass
```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. Constant exposure and white balance: the bright light-grey studio backdrop and the studio lighting never change. The machine, flanges, crossarms and the eight rubber boots stay completely rigid and motionless. The boot openings stay empty and fully visible the whole time; nothing passes in front of them and no hoses, plugs or cables appear.

Second 0-2: the figure sleeps, floating. The cyan status ring inside each of the eight boot openings flashes bright, one after another, the light staying inside the opening, and a pulse of light runs along the crossarms into the chamber.
Second 2-5: still asleep, eyes closed, the figure slowly uncurls and drifts forward through the liquid toward the camera, turning to face it, one arm reaching ahead.
Second 5-8: its open palm touches the inside of the glass. Circular ripples spread through the liquid from the palm, and a ring of cyan light spreads outward from the handprint and around the chamber's light rings. End on the figure floating calmly, eyes closed, palm resting on the glass facing the viewer.

Intimate, quiet, photoreal. The light stays inside the chamber. No vignette, no haze, no light beams, no lens flares, no people outside the chamber, no new cables, no text.
```

### Clip B alternative 2: metamorphosis (mantis brand motif)
```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. Constant exposure and white balance: the bright light-grey studio backdrop and the studio lighting never change. The machine, flanges, crossarms and the eight rubber boots stay completely rigid and motionless. The boot openings stay empty and fully visible the whole time; nothing passes in front of them and no hoses, plugs or cables appear.

Second 0-2: the figure sleeps, floating. The cyan status ring inside each of the eight boot openings flashes bright, one after another, the light staying inside the opening, and a pulse of light runs along the crossarms into the chamber.
Second 2-6: the healing becomes an evolution: thin, translucent, pale-green biomechanical plates grow across the figure's shoulders, spine and forearms like a new shell forming, segment by segment, catching the cyan light; two long, delicate, glassy wing-like panels unfold slowly from its back, like a praying mantis.
Second 6-8: the figure, still asleep and calm, settles into its new form, the plates softly iridescent. End on the floating transformed figure, light rings steady and a little brighter.

Elegant, beautiful, awe-inspiring, not frightening, photoreal. The light stays inside the chamber. No vignette, no haze, no light beams, no lens flares, no gore, no people outside the chamber, no new cables, no text.
```

## Direction 3: Tendon Robot (light studio, prompts ready 2026-09-23)

Reference: anthropomimetic tendon-driven humanoid with a cyclops eye and a
chrome sphere, light-grey studio. Changes: 16:9, branding text removed
(label shapes kept blank), a rigid white collar yoke across the shoulders
added with 4 + 4 upward sockets (on the fixed yoke, not the arms, so the
drawn cables stay attached while the arms move in the video).

Still prompt: see conversation of 2026-09-23 (tendon robot). Seedance:
clip A = robot turns and studies the chrome sphere (loop, torso/yoke
rigid); clip B = sockets flash, power runs down wires and tendons, head
rises, eye ignites like a car headlight (LED ring, projector beam, bloom,
anamorphic flare, light cone in haze), optional: sphere glows from inside.
Alternative for clip B: robot offers the sphere toward the viewer.

Clip B take 1 review: yoke rigid and frame 0 matches clip A (good), but the
backdrop dropped from luma ~225 to ~121 from second 2 ("studio light dims",
"light cone in haze", anamorphic flare, "cinematic, powerful"). Take 2 keeps
the studio lighting constant and confines the light to the eye:

```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. Constant exposure and white balance for the whole clip: the bright, evenly lit light-grey studio backdrop and the soft studio lighting on the robot stay exactly as they are in the first frame, from the first frame to the last. The robot's torso, spine and the white collar yoke with its eight sockets stay completely rigid and motionless.

Second 0-2: the robot holds the chrome sphere, studying it. Power arrives: the cyan status rings on the eight collar sockets flash bright one after another, and a pulse of cyan light races down the wire bundles on the chest and along the tendons into the arms. Every tendon draws taut at once and the fingers close gently around the sphere.
Second 2-4: the head rises slowly to face the camera. The room lighting does not change.
Second 4-6: the eye ignites like a modern car headlight switching on in daylight: first a crisp ring of white LED light snaps on around the iris like a daytime running light, then the centre of the eye flares into an intense cool-white projector-lens glow with a tight bloom that stays on the eye itself. The light lives inside the eye; it does not light the room or the backdrop.
Second 6-8: the chrome sphere glows softly from within with cyan light, contained inside the sphere. End on the robot facing the camera, eye blazing steady, sphere glowing, every tendon taut, in the same bright, evenly lit studio as the first frame.

Clean, precise, product-film look. The background never darkens, dims or turns grey. No vignette, no haze, no fog, no light beams, no lens flare streaks, no sparks, no smoke, no people, no new cables, no text.
```

---

## Clear spider bot (prop, prompts ready 2026-09-24)

From one user reference: a clear acrylic eight-legged spider robot on a
white studio sweep. Kept the reference's own style and colours (clear
acrylic, black joint sleeves, grey electronics, tiny orange details),
plus a red #E93F30 LED on the upper back (user
request, flashes in the video). Background switched to pure black
#000000 like the server (user request). Still is 16:9 with the robot
centred and wide black space either side so it can run left and right in frame.
Text-only prompt (no reference upload).

Higgsfield: Nano Banana Pro, 16:9, 4K, text only. Seedance 2.0, image to
video, 16:9, 10s (8s also works, the beats just run faster), 1080p,
start AND end frame = the still (ends back in the start pose, so it
loops).

### Still
```
A hyper-realistic 8K product photograph of one small robot spider, seen from one angle only. Not a character sheet: no multiple views, no insets, no split panels, no second robot.

OVERALL: a small, delicate, eight-legged spider robot about 25 centimetres across from leg tip to leg tip, built almost entirely from crystal-clear transparent acrylic, so you can see the mechanics inside it. Colour scheme exactly like a clear-plastic engineering prototype: water-clear acrylic everywhere, thin black accents at every leg joint, light and mid grey plastic and silver metal for the internal mechanics, and two or three tiny orange details on the electronics. The only other colour is one small red #E93F30 LED on its upper back.

BODY SHELL: the main body is a large, smooth, rounded clear acrylic dome, like a clear pebble or a beetle's shell, slightly wider than it is long, sitting high in the centre of the robot. A raised clear seam runs over the top of the dome from front to back and a second seam runs from side to side, crossing at the top and dividing the shell into four rounded quadrants. The acrylic is glossy and water-clear, slightly frosted and milky only where it is thickest at the edges and seams, with bright specular highlights and soft refraction. Visible inside the dome: small light-grey plastic servo motors, a few small gears, short grey cylindrical posts, tiny silver screws and a thin grey cross-shaped internal frame, all slightly distorted by the curved clear plastic.

RED LED: on the upper back of the body, at the rear top of the dome just behind the crossing seams, a single small round red #E93F30 LED is mounted inside the clear shell, softly lit and casting a faint red glow into the surrounding clear acrylic.

UNDERBODY: directly beneath the dome hangs a compact, boxy electronics chassis, smaller than the dome: a dense stack of silver-grey metal plates and circuit boards with tiny components, small silver screws, fine wires, small grey connectors, one small orange capacitor on the side, and at the front a small cylindrical grey nozzle-like sensor with a tiny orange tip pointing forward. It hangs just above the ground without touching it.

LEGS: eight long, thin legs, four on each side, attached in a ring around the base of the dome and spread out radially in a wide, balanced stance: the front pair reaching forward toward the camera, the back pair reaching backward, the middle pairs out to the sides. Each leg has three straight segments, like a real spider: a short first segment rising up and out from the body, a longer second segment rising to a high knee joint above the level of the dome's base, and a long third segment angling steeply down to the floor. Every segment is a slim clear acrylic bar with softly rounded edges and a thin black rod running through its core, visible through the clear plastic. Every joint is a small clear acrylic hinge knuckle with a short black sleeve band and a tiny silver pin. Each leg ends in a fine dark-grey metal foot tip split into two tiny prongs, like fine tweezers, with a small clear collar just above it, resting lightly on the floor.

POSE: standing still, level and balanced on all eight feet, body raised, facing the camera.

CAMERA AND FRAMING: an elevated three-quarter front view, looking down at about 35 degrees from slightly to the front left, a 100 mm macro product lens, the robot sharp from the front leg tips to the back leg tips. The robot is centred and fills only the middle third of the frame, with wide empty black space to the left and right. 16:9 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no visible backdrop, no horizon line, no gradient, no vignette, no haze and no light spill on it anywhere; every pixel around the robot is solid black. The robot stands on an invisible black floor. Because it is made of clear acrylic, it is lit to glow against the black: a soft overhead key light, and bright cool-white rim lights from behind on both sides that trace every edge of the dome, the seams and the thin legs with crisp bright lines, making the clear plastic sparkle and refract. The only hint of a floor is a very faint, soft contact shadow and a faint dark reflection directly under the eight foot tips, fading straight into black. The red LED casts a faint red glow only into the clear shell, never onto the background.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real macro product photo of a physical clear-acrylic prototype. Ultra-sharp detail: the polished edges and fine tool marks of the acrylic, refraction and internal reflections in the clear parts, the tiny silver screws, gears and servo motors inside the dome, the components on the circuit boards, the black rods inside the legs and the fine prongs of the feet. Physically accurate glass-like transparency, true reflections and soft realistic shadows. No CGI look, no toy look, no illustration or 3D-render style, no over-smoothing, no blur. No text, no logos, no watermark, no people, no other objects.
```

### Clip: run right, jump, run and crawl back left (loops)
```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts; the camera does not follow the robot. The pure black #000000 background, the lighting and the framing never change; the background stays solid black the whole time. The robot keeps exactly eight clear legs the whole time, its clear dome shell and its underbody exactly as in the first frame; nothing morphs, nothing new appears.

Second 0-3: the spider robot springs into motion and scuttles quickly sideways to the right across the invisible black floor, in a fast, precise spider gait: legs lifting and stepping in alternating sets of four, feet tapping lightly, body staying level and low, the clear legs flashing with highlights as they move. It stops in the right third of the frame.
Second 3-5: it crouches, all eight legs folding at the knees and the body dropping low, then springs straight up into the air, legs tucking in, lands softly with the legs absorbing the impact like springs, and immediately does a second, smaller bounce up and down.
Second 5-8: it turns and runs fast to the left, past the centre, all the way into the left third of the frame, then brakes.
Second 8-10: it lowers its body close to the ground and crawls slowly and carefully back to the right, legs reaching and pulling one at a time like a real spider, and settles in the centre of the frame, raising its body back up into exactly the same standing pose and position as the first frame.

Throughout, the red #E93F30 LED on its upper back is alive: it blinks steadily twice a second while the robot runs and crawls, flashes rapidly at each crouch and take-off, and ends softly lit as in the first frame. The rim light keeps tracing its clear edges as it moves, and the faint contact shadow under its feet follows it and fades as it jumps. Quick, light, precise, realistic mechanical motion with the natural weight of a small robot.

Seamless loop: the last frame matches the first frame exactly. No motion blur smearing, no extra legs, no leg count change, no camera movement, no new objects, no people, no text.
```

## Router 1: Mantis copier (prompts ready 2026-09-26)

The first of three router machines placed on the page. One site cable
leaves each router and runs down to the server cabinet (Direction 6).
From a user reference: a gallery sculpture made from a gutted office
copier tower (side panels off, circuit boards, blue wiring looms, fans,
white plastic base on castors) with a white plaster classical head
lying on its side on top. Change: the head becomes a sculpted,
3D-printed praying mantis head. Background is the site's page colour
Off-white #F7F1ED so the render sits on the light sections. One output
port, facing forward on the lower white base, for the site cable. 3:4
portrait (tall object). No brand names (the reference shows some).

Assumptions to confirm with the user: port on the lower front panel;
the clip loops (first frame = last frame) so it works as a loop or as
a one-shot trigger; if Seedance has no 3 s option, use the shortest and
trim or speed it up for the web.

### Still
```
A hyper-realistic 8K photograph of one sculpture, seen from one angle only. This is not a character sheet or a collage: no multiple views, no close-up insets, no split panels, no second copy anywhere in the image. Use the reference image for the machine's design only: the gutted office copier tower, its exposed electronics and its white base. Not the room, not the floor, and not the classical head: that is replaced by a praying mantis head as described below. No text.

THE MACHINE: a freestanding contemporary art sculpture made from a tall office photocopier tower, about 1.3 metres high, standing on four small black castors with a round white levelling foot at the front. Its outer side panels have been removed, exposing the inside. Top section: a brushed grey steel chassis frame with a small white gear wheel, a stepper motor with a brass hub, thin grey ribbon cables and a short black antenna at the back right corner. Middle section: a grey steel frame holding a large dark green motherboard with black chips, silver heatsinks and white memory slots on the left; a black square cooling fan and a second green circuit board with rows of chips on the right; bundles of bright blue wires cable-tied in neat looms along the frame, with a few yellow and red wires, a grey coiled data cable looping down the left side, and a wide light green driver board lower in the middle with white connectors. Lower section: a white plastic base with rounded corners, open at the front to show a small metal tray holding a smooth grey-green river stone. Worn, real, slightly dusty industrial hardware. No brand names, logos, labels or readable text anywhere.

THE MANTIS HEAD: lying on its side across the flat top of the machine, where a fallen statue head would rest, sits a large sculpted praying mantis head, about 70 centimetres wide, made as a single solid matte white object: part carved plaster, part 3D print, with very fine horizontal print layer lines visible across its surfaces, a few small chips and rough patches, and the soft chalky texture of cast plaster. The head is a true praying mantis head, anatomically accurate: a broad triangular head with two large bulging compound eyes at its upper corners, the fine hexagonal facet pattern of the eyes rendered in the white material, three small simple eyes between them, two long thin segmented antennae curving back and resting along the machine's top, and small detailed mouthparts and palps at the pointed lower tip. It lies tilted about 60 degrees onto its right cheek, its left compound eye facing the camera and its mouthparts pointing to the right, resting heavily like a toppled monument. Behind it lies a broken white fragment of the mantis's neck and upper thorax, with a clean rough fracture where it was cut. The whole sculpture is one uniform white, no paint, no colour.

CABLE PORT: on the front of the lower white base, just right of centre, sits exactly one round cable port about 4 centimetres across, with a raised polished-steel collar and a dark open centre, facing straight forward toward the camera. Nothing is plugged into it. A tiny Confianca green (#53B154) status LED sits just above the port, softly lit.

CAMERA AND FRAMING: straight-on front view at the machine's mid-height, 50 mm lens, perfectly level. The whole sculpture is in frame, from the top of the mantis head to the castors, filling about 85% of the frame height, centred, with an even margin around it. 3:4 portrait.

LIGHT AND BACKGROUND: the background is one seamless flat warm off-white, exactly #F7F1ED, from edge to edge: no wall edge, no floor line, no horizon, no gradient, no vignette, no room. Soft, even, diffused gallery daylight from above and slightly left, like a white-cube museum; gentle realistic shading on the machine and the head. The only hint of a floor is a soft, faint grey contact shadow directly under the castors, fading into the off-white.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real museum catalogue photo of a physical art installation, shot on a high-resolution medium-format camera. Ultra-sharp focus across the whole sculpture, extreme fine detail: solder joints and chip markings rendered as unreadable texture, the weave of the blue wire looms, cable ties, dust on the steel, the print layer lines and chalky plaster on the mantis head, the facets of its compound eyes. Physically accurate materials and light. No CGI look, no plastic toy look, no illustration or 3D-render style, no over-smoothing, no blur. No text, no logos, no watermark, no people, no other objects.
```

### Clip: signal relay (seamless loop, 3 s)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, sculpture, lighting and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The off-white #F7F1ED background never changes. The machine, the wiring, the boards, the castors and the white mantis head never move; only the fans spin and small lights change, except the mantis antennae, which twitch once.

Second 0-0.8: the machine idles: the black cooling fans spin smoothly, tiny green and amber LEDs on the circuit boards blink at irregular rhythms.
Second 0.8-2: a signal passes through the router: the fans spin up, a quick chain of tiny green LEDs races across the motherboard and down through the blue wire looms, and the two long antennae of the white mantis head twitch once, lifting slightly and settling back, as if sensing it. The green status LED above the cable port flashes brightly three times and the port's dark centre glows Confianca green (#53B154) for a moment as the signal leaves through it.
Second 2-3: everything settles: the port glow fades, the fans slow to idle, the LEDs return to calm irregular blinking, and the antennae rest exactly where they started, ending exactly as the first frame.

Crisp, precise, quiet, photoreal. Seamless loop: the last frame matches the first frame exactly. No sparks, no smoke, no lens flare, no new objects, nothing plugged into the port, no people, no text.
```

## Router 2: Two lungs on a plinth (prompts ready 2026-09-26)

From two user references: (1) a pair of hanging lungs, the left a white
cyborg shell with frosted panels and a round valve, the right a living
lung of moss, ferns, lichen and flowers with a butterfly, joined by a
clear ribbed trachea tube with a white fitting on top; (2) a sculpture
on a plain white gallery plinth. Changes: the lungs stand on the plinth
(on a slim steel stem into the bronchial fork) instead of hanging from
wires; grey-blue backdrop replaced by the page off-white #F7F1ED; the
cyborg lung's pale blue glow becomes soft Confianca green #53B154; the
reference's lettering removed. One output port on the plinth front, same
style as Router 1. 3:4 portrait. Clip: one full breath, seamless loop.

### Still
```
A hyper-realistic 8K photograph of one sculpture, seen from one angle only. This is not a character sheet or a collage: no multiple views, no close-up insets, no split panels, no second copy anywhere in the image. Use the reference images for design only: the pair of lungs from the first image, and the plain white gallery plinth from the second image. Not their backgrounds, not the hanging wires, not the lamp, and no text.

THE LUNGS: a pair of human lungs about 60 centimetres tall, anatomically shaped, joined at the top by a trachea. The LEFT lung is a futuristic cyborg lung: a smooth glossy white shell built from curved, precisely fitted panels with thin dark seams, a large frosted translucent window on its upper half showing a faint branching pattern of airways inside, a finely perforated mesh panel lower down, a round white valve with a small grille near its inner edge, a translucent frosted lower section, and tiny soft Confianca green (#53B154) lights glowing at the seams and around the valve. The RIGHT lung is a living nature lung, the same shape as the left but made entirely of plants: dense green moss, small ferns and leafy fronds spilling from its edges, clusters of rust-red lichen near the top, a few small violet flowers, tiny white blossoms, and fine roots and twigs, with one pale translucent butterfly resting on its surface, wings half open, and a small cicada clinging near the bottom. The TRACHEA rises from between the lungs: a clear ribbed flexible plastic tube topped with a sculpted white larynx-shaped fitting, splitting at its base into two short white bronchi that plug into each lung.

THE STAND: the lungs do not hang. They stand on a tall, plain, matte white rectangular gallery plinth, about 1 metre high and a little narrower than the pair of lungs, with crisp square edges, like a museum pedestal. A single slim polished-steel stem rises from the centre of the plinth's top and holds the lungs by the fork of the bronchi, so the lungs float a short distance above the plinth top, perfectly upright, their lower edges just clear of it, casting soft shadows on it. The whole structure is fully visible: the complete plinth from its top edge down to its base where it meets the floor, its front face and a sliver of its right side, and the full steel stem between the plinth top and the lungs. Nothing is cropped, and the lungs and plants never hide the plinth or the stem.

CABLE PORT: on the front face of the plinth, centred, about a third of the way up from its base, sits exactly one round cable port about 4 centimetres across, with a raised polished-steel collar and a dark open centre, facing straight forward toward the camera. Nothing is plugged into it. A tiny Confianca green (#53B154) status LED sits just above the port, softly lit.

CAMERA AND FRAMING: a front view turned about 10 degrees to the left so the plinth's right side shows, with the camera at the height of the plinth's top edge and looking very slightly down, so the flat top of the plinth, the stem's base and the gap between the plinth and the lungs are clearly visible; 50 mm lens, vertical lines kept straight. The whole sculpture is in frame, from the top of the trachea fitting to the very bottom of the plinth and its contact shadow on the floor, filling about 85% of the frame height, centred, with an even margin of off-white above the trachea and below the plinth. The plinth is never cut off by the frame edge. 3:4 portrait.

LIGHT AND BACKGROUND: the background is one seamless flat warm off-white, exactly #F7F1ED, from edge to edge: no wall edge, no floor line, no horizon, no gradient, no vignette, no room. Soft, even, diffused gallery daylight from above and slightly left, like a white-cube museum; gentle realistic shading on the white shell, the plants and the plinth. The only hint of a floor is a soft, faint grey contact shadow directly under the plinth, fading into the off-white.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real museum catalogue photo of a physical art installation, shot on a high-resolution medium-format camera. Ultra-sharp focus across the whole sculpture, extreme fine detail: the gloss and seams of the white cyborg shell, the frosted translucency of its windows, the perforated mesh, the texture of the moss, every fern frond and lichen cluster, the veins in the butterfly's wings, the ribs of the clear trachea tube, the matte plinth. Physically accurate materials and light. No CGI look, no plastic toy look, no illustration or 3D-render style, no over-smoothing, no blur. No text, no logos, no watermark, no people, no other objects.
```

### Clip: breath (seamless loop, 3 s)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, sculpture, lighting and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The off-white #F7F1ED background never changes. The plinth, the steel stem and the cable port never move; only the lungs breathe. The lungs expand only upward and outward from the steel stem, never touching or overlapping the plinth, and the whole sculpture, including the full plinth and the gap beneath the lungs, stays completely in frame for the entire video.

Second 0-1.4: a deep inhale, as if gasping for oxygen: both lungs slowly swell outward together by about a tenth of their size. The white cyborg lung's panels ease apart along their seams, its frosted window glows brighter from within and its green seam lights brighten; the clear ribbed trachea tube stretches slightly and a faint pale haze of air is drawn down through it. The nature lung swells in the same rhythm: the moss rises, the ferns and leaves spread open, the flowers tremble, and the butterfly lifts its wings.
Second 1.4-1.6: a brief hold at full breath: the green status LED above the cable port glows brightly and the port's dark centre glows Confianca green (#53B154).
Second 1.6-3: a slow, smooth exhale: both lungs contract back to their resting size, the cyborg panels close and its lights dim to their soft glow, the leaves and ferns settle, the butterfly folds its wings back to half open, the port glow fades, ending exactly as the first frame.

Organic, calm, precise, photoreal, like a living sculpture breathing. Seamless loop: the last frame matches the first frame exactly. No new plants, no falling leaves, no extra butterflies, the butterfly never flies away, no smoke, no lens flare, nothing plugged into the port, no people, no text.
```

## Router 3: Three-faced head (prompts ready 2026-09-26)

Replaces the mantis specimen board and the kinetic sail fan (both dropped
by the user). From a user reference: a wall-mounted sculpture of three
clear acrylic mannequin heads (one facing front, two in profile either
side, like a three-faced Janus) strapped with perforated steel plates and
small hinges, packed behind with black electronics, a white cooling pipe
and green circuit boards, lit blue from inside, with a black rectangular
frame on a hinged arm swung out to the right like an open screen bezel,
and a small speaker below. Changes: blue inner light becomes Confianca
green #53B154; wall is the site off-white #F7F1ED; the hanging black
power cable is removed and replaced by one output port under the chin.
4:3 landscape (the swung-out frame makes it wide). Clip: "passing
thought", a light travels between the three faces while the side heads
and the frame move on their hinges; seamless loop.

### Still
```
A hyper-realistic 8K photograph of one wall-mounted sculpture, seen from one angle only. This is not a character sheet or a collage: no multiple views, no close-up insets, no split panels, no second copy anywhere in the image. Use the reference image for design only: the three clear heads, the electronics, the hinged frame and the fittings. Not its lighting colour, not its hanging power cable, and no text.

THE HEADS: three life-size mannequin heads cast in clear, glass-like acrylic with smooth, calm, featureless-but-human faces, joined into one sculpture about 70 centimetres wide: a central head facing straight forward, and two heads in profile on either side, facing left and right, set slightly behind it, like a three-faced figure. A band of perforated brushed-steel plate, punched with rows of small rectangular holes, wraps across the eyes and temples of all three heads, fastened to the acrylic with small steel hinges and rivets at each join, so the side heads look hinged to the central one. Through the clear acrylic you see the inside: faint rippled refraction, wires and a soft glow.

THE MACHINE BEHIND: behind and above the heads, bolted to the wall, sits a dense block of black electronics: black plastic housings, a stack of green circuit boards with tiny components, a curved white cooling pipe, a thin black antenna wire curling up from the top, and bundles of fine wires. Below the chin sits a white bracket plate with more small circuit boards, a round white cooling fan, a small black speaker and a white perforated lattice. Soft Confianca green (#53B154) light glows from deep inside the heads and the electronics block, strongest behind the central face's eyes and mouth, as if the machine is thinking. No brand names, logos, labels or readable text anywhere.

THE FRAME: from the top right of the electronics block, a thin black steel hinged arm holds a large empty black rectangular frame, like the bezel of a screen with its glass removed, about 60 centimetres tall, swung out from the wall and angled toward the camera on the right side of the sculpture, with small slots and screws along its edges.

CABLE PORT: on the white bracket plate directly below the central head's chin, sits exactly one round cable port about 4 centimetres across, with a raised polished-steel collar and a dark open centre, facing straight forward toward the camera. Nothing is plugged into it and no cable hangs from the sculpture. A tiny Confianca green (#53B154) status LED sits just above the port, softly lit.

CAMERA AND FRAMING: front view turned about 20 degrees to the left, like the reference, at the height of the central head's eyes, 50 mm lens, perfectly level. The whole sculpture is in frame, including the antenna wire on top, the swung-out frame on the right and the bracket and port below, filling about 75% of the frame width, centred, with an even margin of wall around it. 4:3 landscape.

LIGHT AND BACKGROUND: the wall is one seamless flat warm off-white, exactly #F7F1ED, from edge to edge: no wall edges, no floor, no room, no gradient, no vignette. Soft, even, diffused gallery daylight from the left, casting a soft realistic shadow of the sculpture and the black frame onto the wall; the clear acrylic heads catch crisp highlights and refract the wall behind them. The only colour besides white, clear, black and steel is the soft green glow from inside.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real museum catalogue photo of a physical art installation, shot on a high-resolution medium-format camera. Ultra-sharp focus across the whole sculpture, extreme fine detail: true refraction and reflections in the clear acrylic, the punched holes and brushed grain of the steel plates, rivets and hinges, the tiny components on the circuit boards, the matte black frame. Physically accurate materials and light. No CGI look, no plastic toy look, no illustration or 3D-render style, no over-smoothing, no blur. No text, no logos, no watermark, no people, no other objects.
```

### Clip: passing thought (seamless loop, 3 s)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, sculpture, lighting and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The off-white #F7F1ED wall never changes. The central head, the electronics block and the cable port never move.

Second 0-0.6: stillness: a soft green glow breathes gently inside the heads; the small fan below the chin turns slowly.
Second 0.6-2: a thought passes through the machine: a bright green light is born inside the left profile head, travels through the acrylic into the central head, where it flares behind the eyes and lights the punched holes of the steel band from within, then moves on into the right profile head. As it passes, the two profile heads turn a few degrees toward the front on their hinges, like listening, the black frame swings slowly a little further out from the wall on its arm, the fan spins up and the circuit board LEDs flicker. The light then drops down through the central head's chin to the bracket: the green status LED above the cable port flashes twice and the port's dark centre glows Confianca green (#53B154) as the signal leaves through it.
Second 2-3: everything settles: the profile heads and the frame swing smoothly back to exactly their starting positions, the fan slows, the glow fades to its soft resting level, ending exactly as the first frame.

Quiet, intelligent, precise, photoreal. Seamless loop: the last frame matches the first frame exactly. The faces never change expression, open their eyes or speak, no heads detach, no new objects, no cable appears, no smoke, no sparks, no lens flare, no people, no text.
```

## Direction 19: Glass herbarium pavilion (prompts ready 2026-09-30)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's exhibition photo: a room-sized black steel pavilion whose walls
are a grid of backlit cast-glass tiles of many sizes, each holding a
pressed plant specimen (ferns, leaves, flowers, roots, seed heads) in
pale green glass with trapped bubbles, a few tiles with round portholes,
and a doorway opening on the right side; it glows in a dark hall. Kept:
form, grid, glass and light. Changes: pure black #000000 background
instead of the hall and ceiling; the visitors removed; three clear
acrylic tubes carrying Confianca green liquid (#53B154) leave the black
plinth on the right and run out of the right edge, so the site's tubes
join them end to end (`approach: "right"`, as for Direction 7).

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off. Clip A with the
still as first AND last frame (loop); clip B with the still as first
frame only (plays once as the cables arrive, then holds; `wake`).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts.

Flashing: the tiles light in a slow wave, never all at once.

### Still
```
A hyper-realistic 8K photograph of one art installation, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the installation. Use the reference image for the pavilion's form, grid of glass tiles, specimens, materials, glow and camera exactly. Do not copy the hall, the ceiling, the walls, the floor markings or the people.

THE PAVILION: a freestanding cube-shaped pavilion about 3.5 metres wide and 3 metres tall, built from a slim matte black steel frame on a solid black plinth about 40 centimetres high, exactly like the reference. Two outer walls are visible, meeting at the corner nearest the camera, and on the right side a tall doorway opening shows a glimpse of more glowing tiles lining the inside. Every wall is a dense grid of backlit cast-glass tiles held in thin black steel mullions: tiles of many sizes, tall narrow strips, squares and wide panels, fitted tightly together in rows. Each tile is thick, slightly uneven, pale green-tinted cast glass (#CFE3C4 where brightest, #8FB58A in the thick edges), full of tiny trapped air bubbles, and holds one pressed botanical specimen embedded in the glass: ferns, fronds, leaves, branching stems, flowers, seed heads, roots and bulbs, some pale and ghostly white, some soft green, a few with faint brown and rust tones. A few tiles have small round glass portholes. Light shines through the tiles from inside the pavilion, so the glass glows a soft luminous white-green and every specimen shows in delicate silhouette and detail.

THE TUBES: exactly three clear, glossy acrylic tubes about 3 centimetres across, each filled with glowing green liquid (#53B154), leave the right-hand side of the black plinth low down, a few centimetres apart, through three polished steel collars. They run out across the floor to the right in three gently curving, slightly separated, almost parallel lines, each with a soft natural sag and one lazy S-bend, and leave the frame at the right-hand edge. They catch highlights and throw faint green reflections on the floor.

CAMERA AND FRAMING: the same camera as the reference: a low, corner-on three-quarter view, the camera at about the height of the plinth top, looking slightly up, 28 mm lens, verticals straight. The pavilion stands left of centre and fills about 80% of the frame height, with black space above it and a strip of floor below. The tubes cross the floor to its right. 4:3 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no hall, no ceiling, no walls, no gradient and no haze. The pavilion stands on a smooth dark concrete floor. The glowing glass walls are the only light source: they throw a soft, pale green-white glow onto the floor around the plinth, fading into pure black toward the frame edges, as in the reference. A faint green spill lights the tubes. Nothing else is lit.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real exhibition photo of a physical installation, shot on a full-frame camera. Ultra-sharp detail: the pressed specimens in the glass, the tiny bubbles, the uneven cast-glass surfaces and edges, the black mullions, the gloss of the tubes and the liquid inside them. Physically accurate glass and light. No CGI look, no illustration, no over-smoothing, no lens flare. No text, no logos, no watermark, no people, no other objects.
```

### Clip A: dusk light (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, pavilion, tiles, specimens, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The pavilion, the glass tiles, the specimens and the three tubes never move or change.

Only the light inside the pavilion moves: a soft, slow drift of brighter light passes behind the glass walls from left to right, like daylight moving through leaves, so the tiles glow a little brighter and dimmer in turn and the specimens' shadows shift very slightly; the tiny bubbles in the glass sparkle faintly as it passes. The glow on the floor shifts softly with it. The green liquid in the tubes shimmers faintly.

Calm, quiet, reverent, photoreal. Seamless loop: the last frame matches the first frame exactly. No flashing, no new objects, no people, no text.
```

### Clip B: the herbarium wakes (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, pavilion, tiles, specimens, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time and the overall exposure of the scene stays close to the first frame. The pavilion, the glass tiles, the specimens and the three tubes stay completely rigid; nothing changes shape.

Second 0-2: the pavilion glowing softly. Then three pulses of brighter green light travel along the three tubes from the right edge of the frame toward the pavilion, one after another, and disappear into the plinth.
Second 2-6: the pavilion wakes tile by tile: starting at the bottom right corner, the tiles light up one after another in a slow wave that climbs and spreads across both walls, each tile's glow turning a richer, living green as it lights, and inside each tile the pressed specimen glows brighter, its veins and petals lit in fine green light, as if it has come back to life.
Second 6-8: the wave reaches the top left corner and settles. End on the whole pavilion glowing a warm, living green, a little brighter than at the start, the floor glow wider.

Quiet, magical, precise, photoreal. The tiles light one at a time in a smooth wave, never all at once, never flashing. No plants move or grow out of the glass, no sparks, no smoke, no new objects, no people, no text.
```

## Direction 18: Glass nervous system torso (prompts ready 2026-09-30)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's photo: a crystal-clear cast resin human torso seen from behind,
with a vivid blue and teal nerve network branching from the spine across
the back, shoulders and arms, a lime-green and yellow spinal cord,
darker red organs faint inside, and tiny trapped air bubbles in the resin.
Kept: the object, colours and close, tactile photographic feel. Changes:
pure black #000000 background instead of the pale gallery; framed wider
(full torso bust on a clear base) so it sits in the 4:3 footer frame;
three clear acrylic tubes carrying Confianca green liquid (#53B154)
leave the back of the base at the bottom of the spine and run out of the
right edge, so the site's tubes join them end to end (`approach:
"right"`, as for Direction 7).

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off. Clip A with the
still as first AND last frame (loop); clip B with the still as first
frame only (plays once as the cables arrive, then holds; `wake`).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts.

### Still
```
A hyper-realistic 8K photograph of one object, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the object. Use the reference image for the object's material, anatomy, colours and surface detail exactly. Do not copy the pale background or the room.

THE OBJECT: a life-size anatomical sculpture of a human torso, cast in solid, crystal-clear, glossy resin, exactly like the reference: the head and neck, broad shoulders, the upper arms cut off above the elbows, and the torso down to the waist, where it stands on a short, clear resin block base. We see it from behind. The resin surface is smooth and glossy with bright specular highlights following the muscles of the back and shoulders, and tiny trapped air bubbles and faint frosted patches scattered through it, exactly like the reference. Suspended inside, exactly like the reference: a bright lime-green and yellow spinal cord running down the centre of the back; from it, a dense, vivid network of nerves in cobalt blue, electric blue and teal (#1F4FD8, #1FA0E0, #2EC4C4) branching out in symmetrical rib-like pairs across the back, then sweeping up over the shoulders, down the upper arms and around the sides, dividing into finer and finer glossy branches; fainter lime and yellow-green nerves at the waist; dark red and plum organ shapes softly visible deep inside, blurred by the thick resin.

THE TUBES: exactly three clear, glossy acrylic tubes about 2 centimetres across, each filled with glowing green liquid (#53B154), leave the back of the clear base, directly below the bottom of the spinal cord, through three small polished steel collars set into the resin, a few centimetres apart. Inside the resin, each continues as a thin green line up to the base of the spinal cord. Outside, they run out to the right across the surface in three gently curving, slightly separated, almost parallel lines, each with a soft natural sag, and leave the frame at the right-hand edge. They catch highlights and throw faint green reflections.

CAMERA AND FRAMING: a three-quarter back view from behind and slightly to the left, at shoulder-blade height, 85 mm lens, like the reference but wider, so the whole sculpture is in frame from the top of the head to the base. It stands left of centre and fills about 90% of the frame height. The tubes cross the black space to the right. 4:3 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no wall, no room, no gradient and no haze. The sculpture stands on a glossy black surface with a soft dark reflection of the base. Crisp studio light: a soft key from the upper left and bright rim lights from behind on both sides, tracing the contours of the back, shoulders and arms in thin white lines and passing through the resin so the blue nerves and the green spinal cord glow vividly from within. A faint green spill lights the tubes. Nothing lights the background.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real photo of a physical clear resin sculpture, shot on a medium-format camera. Ultra-sharp detail: the glossy nerve branches, the tiny bubbles and frosted patches in the resin, refraction and internal reflections, the gloss of the tubes and the liquid inside them. Physically accurate resin, colour and light. No CGI look, no illustration, no over-smoothing, no blur, no lens flare. No text, no logos, no watermark, no people, no other objects.
```

### Clip A: resting nerves (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, sculpture, nerves, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The resin torso, the nerves inside it and the three tubes never move or change shape.

Only light moves, slowly: faint soft pulses of lighter blue light drift outward along a few of the nerve branches, like slow resting signals, now on the left, now on the right; the green spinal cord glows gently brighter and dimmer; a soft glint of light slides slowly down the curve of the back. The green liquid in the tubes shimmers faintly.

Calm, clinical, beautiful, photoreal. Seamless loop: the last frame matches the first frame exactly. No flashing, no new objects, no people, no text.
```

### Clip B: the nervous system wakes (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, sculpture, nerves, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time and the overall exposure stays constant. The resin torso, the nerves inside it and the three tubes stay completely rigid; nothing changes shape.

Second 0-2: calm, as in the first frame. Then three pulses of bright green light travel along the three tubes from the right edge of the frame, one after another, through the steel collars and along the thin green lines inside the base to the bottom of the spinal cord.
Second 2-4: the green light climbs the spinal cord from the waist to the neck, the cord glowing bright lime as it passes.
Second 4-8: from the spine the light spreads outward along every nerve: pair by pair, from the bottom of the back to the top, bright pulses race out along the blue branches to the sides, then sweep up over the shoulders and down the arms, the finest branches lighting last, until the whole nerve network glows with a living blue and green light inside the clear resin, the tiny bubbles sparkling. End on the fully glowing nervous system, calm and steady.

Precise, awe-inspiring, beautiful, photoreal. Smooth, flowing light, never flashing. No sparks, no smoke, no change in the shape of anything, no new objects, no people, no text.
```

## Direction 17: Modular cube frame (prompts ready 2026-09-30)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's product render: a floating cluster of open, bolted aluminium cube
frames seen from below, fitted with coloured moulded plastic panels
(cobalt blue, lime), an orange-and-blue framed square screen and a second
screen hanging open underneath, both showing monospace readouts. Kept:
form, materials, camera and composition. Change asked by the user: the
colours follow the site palette. Mapping: cobalt blue -> Crescimento
#012F22 (brand dark), lime -> Confianca #53B154 (accent), orange ->
Off-white #F7F1ED, black parts -> Black #1E1E1E, aluminium stays
aluminium; screen readouts are Confianca green blocks and lines with no
readable text. Also: pure black #000000 background instead of pale grey;
three clear acrylic tubes carrying Confianca green liquid leave the lower
right of the cluster and run out of the right edge, so the site's tubes
join them end to end (`approach: "right"`, as for Direction 7).

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off. Clip A with the
still as first AND last frame (loop); clip B with the still as first
frame only (plays once as the cables arrive, then holds; `wake`).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts.

### Still
```
A hyper-realistic 8K product photograph of one object, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the object. Use the reference image for the object's design, construction, proportions, materials, lighting and camera exactly, but change every colour as described below. Do not copy the pale grey background, the original blue, lime or orange colours, or any text on the screens.

THE OBJECT: a floating modular device about 40 centimetres across, exactly like the reference: a cluster of four open cube frames joined together, each frame made of machined, bead-blasted silver aluminium extrusion with rows of small black hex screws along every edge, rounded inner corners and precise black rubber gaskets. The open faces show glimpses of black internal rails and brackets. The frames are fitted with thick, matte, moulded plastic panels and trims with soft rounded edges, recessed pockets and small clip tabs, exactly as in the reference, in these colours:
- every panel and frame that is cobalt blue in the reference is deep forest green (#012F22), matte, almost black-green, with soft highlights on its rounded edges;
- every panel and trim that is lime in the reference is bright leaf green (#53B154), matte;
- the part of the screen frame that is orange in the reference is warm off-white (#F7F1ED), matte;
- the black internal parts stay near-black (#1E1E1E);
- the aluminium stays silver.
On the right face, a square screen set in a thick two-tone frame (deep forest green on the left, warm off-white on the right) with screws at the corners. Hanging open on its hinge underneath the cluster, a second, larger flat screen in a black and aluminium frame with a small off-white tab. Both screens are black and show a sharp, glowing leaf-green (#53B154) monospace-style readout made only of short horizontal bars, dots, blocks and lines arranged like columns of data, with no letters, no numbers and no readable text.

THE TUBES: exactly three clear, glossy acrylic tubes about 1.5 centimetres across, each filled with glowing green liquid (#53B154), leave the underside of the lower right cube frame through three small polished steel collars, a few centimetres apart. They hang down in soft, slightly separated curves and sweep out to the right in three gently curving, almost parallel lines, and leave the frame at the right-hand edge. They catch highlights and cast faint green reflections.

CAMERA AND FRAMING: the same camera as the reference: a low three-quarter view looking up at the object from below and to the front left, 85 mm lens, the object floating in the air. The object floats left of centre and fills about 80% of the frame height. The tubes cross the black space below and to its right. 4:3 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no grey backdrop, no floor, no gradient and no haze. Soft, even studio light like the reference, a large soft key from above left and gentle fill, so the aluminium shows fine bead-blasted texture and crisp edge highlights and the matte plastics show their true colours. The screens glow softly. A faint green spill lights the tubes. Nothing lights the background.

STYLE: hyper-realistic 8K product photograph, indistinguishable from a real studio photo of a physical industrial-design prototype, shot on a medium-format camera. Ultra-sharp detail: the screws, the machined aluminium, the gaskets, the moulded plastic with its fine texture and parting lines, the screen pixels, the gloss of the tubes and the liquid inside them. Physically accurate materials and light. No CGI look, no illustration, no over-smoothing, no blur, no lens flare. No text, no letters, no numbers, no logos, no watermark, no people, no other objects.
```

### Clip A: idle (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, object, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The object hangs perfectly still in the air: it does not float, bob, rotate or drift; the frames, panels, the hanging screen and the three tubes never move.

Only the screens change: the green bars and blocks on both screens scroll slowly upward like a quiet data readout, a small green cursor block blinks slowly, and a faint soft reflection slides across the glass of the square screen. The green liquid in the tubes shimmers faintly.

Calm, precise, quietly working, photoreal. Seamless loop: the last frame matches the first frame exactly. No flashing, no letters or numbers appear, no new objects, no people.
```

### Clip B: boot (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, object, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time and the overall exposure stays constant. The object stays perfectly still in the air; the frames, panels, the hanging screen and the three tubes stay completely rigid and motionless.

Second 0-2: the device idling. Then three pulses of brighter green light travel along the three tubes from the right edge of the frame toward the device, one after another, and disappear into the steel collars under the lower right frame.
Second 2-5: power runs through the cluster: a thin line of green light traces along the black gaskets of each cube frame in turn, from the lower right cube to the upper left one, and small green indicator lights switch on in the recesses of the leaf-green panels.
Second 5-8: both screens reboot: they clear to black, then fill smoothly from top to bottom with fresh rows of bright leaf-green bars and blocks, and a large green progress bar on the square screen fills from left to right and holds. End on the fully powered device, the screens steady, the gasket lines softly lit.

Precise, satisfying, industrial, photoreal. Smooth changes in light, no flashing, no letters or numbers, no sparks, no smoke, no new objects, no people.
```

## Direction 16: Acrylic glow box (prompts ready 2026-09-30)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's photo: a small clear acrylic box device with thick corner
brackets, a black front control panel with small knobs and jacks, two
silver threaded connectors, a ribbed yellow-green glowing element inside,
throwing a pool of yellow-green light on the surface, and a black cable
trailing off to the left. User asked to keep everything exactly the same.
Changes needed for the site: pure black #000000 background instead of
the grey studio (footer band); the panel's tiny markings removed; three
clear acrylic tubes carrying Confianca green liquid (#53B154) leave the
right side of the box and run out of the right edge of the frame, so the
site's tubes join them end to end (`approach: "right"`, as for
Direction 7). The original black cable stays, trailing off the left.

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off. Clip A with the
still as first AND last frame (loop); clip B with the still as first
frame only (plays once as the cables arrive, then holds; `wake`).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts.

Flashing: the glow is small; the strike in clip B stays at or under three
flickers in any one second.

### Still
```
A hyper-realistic 8K macro product photograph of one small object, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the object. Use the reference image for the object's design, materials, proportions, glow colour, lighting and camera exactly; reproduce it as closely as possible. Do not copy the grey background.

THE OBJECT: a small, upright, rectangular device about 12 centimetres tall, exactly like the reference: an enclosure of thick, crystal-clear, polished acrylic plates, with chunky clear acrylic corner brackets at the top and bottom of each corner holding small dark inserts, bright specular highlights on every polished edge, the clear plates showing faint internal reflections. On the front left face, a vertical black anodised control panel with two small round knobs, small black jacks and tiny fittings, with no readable text or markings. On the left side, one silver threaded coaxial connector near the top and one near the bottom, with small white insulators. Inside the box, a rounded rectangular ribbed element made of many fine horizontal ribs glows an intense yellow-green (#D8F03A, brighter and whiter at the centre), like a fluorescent tube behind the acrylic. The glow lights the inside of the acrylic and spills out of the bottom in a bright pool of yellow-green light on the surface in front of and under the box, exactly like the reference. A thin black cable leaves the back left of the box and trails away to the left across the surface.

THE TUBES: exactly three thin, clear, glossy acrylic tubes about 6 millimetres across, each filled with glowing green liquid (#53B154), leave the right side of the box low down, a few millimetres apart, through three tiny polished steel collars. They run out to the right across the surface in three gently curving, slightly separated, almost parallel lines, each with a soft natural sag, and leave the frame at the right-hand edge. They catch highlights and throw faint green reflections on the surface.

CAMERA AND FRAMING: the same camera as the reference: a three-quarter view from the front left, slightly above the box, looking down at about 15 degrees, 100 mm macro lens. The box stands left of centre and fills about 75% of the frame height, the pool of light in front of it, with black space above it. The tubes cross the surface to the right. 4:3 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no grey backdrop, no gradient and no haze. The box stands on a smooth, slightly glossy dark surface that disappears into black a short distance behind it. A soft key light from the upper left draws crisp highlights along the acrylic edges and brackets; the yellow-green element is the main light source, lighting the acrylic from within and pooling on the surface. A faint green spill lights the tubes. Nothing lights the background.

STYLE: hyper-realistic 8K macro product photograph, indistinguishable from the reference: a real photo of a physical acrylic device. Ultra-sharp detail: polished acrylic edges and fine tool marks, the ribs of the glowing element, the knurled knobs and threaded connectors, the gloss of the tubes and the liquid inside them. Physically accurate acrylic, glow and light falloff. No CGI look, no illustration, no over-smoothing, no blur, no lens flare. No text, no logos, no watermark, no people, no other objects.
```

### Clip A: hum (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, box, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The acrylic box, the panel, the connectors, the black cable and the three tubes never move.

Only the light moves: the yellow-green element breathes slowly, its glow rising and falling very gently, a soft shimmer of light drifting slowly up along its fine ribs; the pool of light on the surface breathes with it; a faint highlight slides slowly along the top edge of the acrylic. The green liquid in the tubes shimmers faintly.

Calm, precise, quietly alive, photoreal. Seamless loop: the last frame matches the first frame exactly. No flicker, no flashing, no new objects, no people, no text.
```

### Clip B: charge (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, box, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The acrylic box, the panel, the connectors, the black cable and the three tubes stay completely rigid and motionless.

Second 0-2: the box glowing calmly. Then three pulses of brighter green light travel along the three tubes from the right edge of the frame toward the box, one after another, and disappear into the steel collars.
Second 2-4: the element charges up: its glow dips for a moment, then catches like a fluorescent tube striking, two soft flickers, then a bright band of light sweeps up the fine ribs from bottom to top.
Second 4-8: the element settles into a stronger, richer yellow-green glow, noticeably brighter than at the start, lighting the whole acrylic box from within so every edge and bracket glows, the pool of light on the surface spreading wider. End on the brightly glowing box, steady and calm.

Precise, satisfying, photoreal. At most two gentle flickers, never strobing. No sparks, no smoke, no new objects, no people, no text.
```

## Direction 15: Glass anatomy head (prompts ready 2026-09-30)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's photo: a crystal-clear cast resin head and neck in profile, facing
left, with full-colour anatomy suspended inside (pink-magenta brain with
blue vessels, white skull and teeth, red arteries, blue veins, yellow
spinal cord, white vertebrae), on a black background with a glossy
reflection. User asked to keep everything exactly the same. Only
addition, for the site cables: three clear acrylic tubes carrying
Confianca green liquid (#53B154) leave the back of the neck base and run
out of the right edge of the frame, so the site's tubes join them end to
end (`approach: "right"`, as for Direction 7). The reference is already on
black; the still is 4:3 landscape to fit the footer frame.

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off. Clip A with the
still as first AND last frame (loop); clip B with the still as first
frame only (plays once as the cables arrive, then holds; `wake`).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts.

### Still
```
A hyper-realistic 8K product photograph of one object, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the object. Use the reference image for the object, its anatomy, colours, lighting, camera and background exactly; reproduce it as closely as possible.

THE OBJECT: a life-size anatomical model of a human head and neck cast in solid, crystal-clear, glossy resin, in exact side profile facing left, exactly like the reference: the clear outer surface of the face, nose, lips, chin and neck with bright specular highlights along the edges; the top of the skull cut flat, so the rounded top of the brain rises above the clear surface. Suspended inside, in vivid full colour, exactly like the reference: a large glowing pink-magenta brain with fine folds, deep purple-violet inner structures and fine dark-blue blood vessels over its surface; a pale white translucent skull and jaw with a full row of white teeth; bright red arteries and a thick red curved vessel running from the throat up behind the jaw, with fine red branches into the brain; blue veins; a bright yellow spinal cord running down the back of the neck; white vertebrae stacked along it; small red, green and blue details in the throat. The neck widens into a flat, clear resin base at the bottom.

THE TUBES: exactly three clear, glossy acrylic tubes about 1.5 centimetres across, each filled with glowing green liquid (#53B154), leave the back of the clear neck base low down, a few centimetres apart, through three small polished steel collars set into the resin. Inside the clear resin, each tube continues as a thin green line to the base of the yellow spinal cord. Outside, they run out to the right across the glossy surface in three gently curving, slightly separated, almost parallel lines, each with a soft natural sag, and leave the frame at the right-hand edge. They catch highlights and throw faint green reflections on the surface.

CAMERA AND FRAMING: the same camera as the reference: a straight side view at the height of the jaw, 100 mm lens, perfectly level. The head stands left of centre and fills about 90% of the frame height, from the top of the brain to the base, with black space in front of the face. The tubes cross the black space to the right. 4:3 landscape.

LIGHT AND BACKGROUND: exactly like the reference: the background is completely pure black #000000 from edge to edge, no gradient, no haze. The head stands on a glossy black surface that shows a soft, dark mirror reflection of the base. Crisp studio light, with bright rim lights tracing every edge of the clear resin in thin white lines and light passing through the resin so the coloured anatomy glows vividly from within. A faint green spill lights the tubes. Nothing lights the background.

STYLE: hyper-realistic 8K product photograph, indistinguishable from the reference: a real photo of a physical clear resin anatomical model. Ultra-sharp detail: the folds of the brain, the fine blood vessels, the teeth, the vertebrae, refraction and internal reflections in the thick clear resin, the gloss of the tubes and the liquid inside them. Physically accurate resin, colour and light. No CGI look, no illustration, no over-smoothing, no blur, no lens flare. No text, no logos, no watermark, no people, no other objects.
```

### Clip A: pulse (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, head, anatomy, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The clear resin head, the anatomy inside it and the three tubes never move or change shape.

Only light moves, slowly: a soft, slow heartbeat pulse of brighter red light travels up the red arteries from the neck into the head, twice, like blood flowing; the pink brain glows very gently brighter and dimmer with it; a faint glint of light slides slowly along the clear resin edge of the face. The green liquid in the tubes shimmers faintly.

Calm, clinical, beautiful, photoreal. Seamless loop: the last frame matches the first frame exactly. No flashing, no new objects, no people, no text.
```

### Clip B: the thought (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, head, anatomy, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time and the overall exposure stays constant. The clear resin head, the anatomy inside it and the three tubes stay completely rigid; nothing changes shape.

Second 0-2: calm, as in the first frame. Then three pulses of bright green light travel along the three tubes from the right edge of the frame, one after another, through the steel collars and along the thin green lines inside the resin to the base of the spinal cord.
Second 2-4: the green light climbs the yellow spinal cord vertebra by vertebra, from the base of the neck up into the head, each vertebra glowing briefly as it passes.
Second 4-8: it reaches the brain: fine threads of green light spread through the pink brain along its folds and vessels, branching like neurons firing, until the whole brain glows with a soft living web of green light over its pink and violet, the deep inner structures lit from within. End on the glowing brain, calm and steady, a little brighter than at the start.

Precise, awe-inspiring, beautiful, photoreal. Smooth, flowing light, never flashing. No sparks, no smoke, no change in the shape of anything, no new objects, no people, no text.
```

## Direction 14: Green wing machine (prompts ready 2026-09-30)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's studio photo: a tall black electronics rack on castors, dense with
circuit boards and black cable looms, crowned by four glossy black-rimmed
lobes like insect wings (two upper teardrop lobes with glowing green
curved glass faces, two lower round lobes with green rims and large black
speaker cones), two thin antennae, and white rack units at the base; two
technicians in white shirts work on it. Kept: the machine exactly. Changes:
pure black #000000 background instead of the white studio; the two people
and the light stand removed; no text or logos on the rack units; the
loose black cables stay inside the frame; three clear acrylic tubes
carrying Confianca green liquid (#53B154) leave the lower right of the
rack and run along the floor out of the right edge, so the site's tubes
join them end to end (`approach: "right"`, as for Direction 7).

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off. Clip A with the
still as first AND last frame (loop); clip B with the still as first
frame only (plays once as the cables arrive, then holds; `wake`).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts.

Flashing: the green wing screens are large and bright; they brighten
smoothly, never more than three flashes in any one second.

### Still
```
A hyper-realistic 8K photograph of one machine, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the machine. Use the reference image for the machine's design, proportions, materials, colours and camera exactly. Do not copy the white studio, the two people or the light stand.

THE MACHINE: a large freestanding sculpture-machine about 2.4 metres tall and 2.4 metres wide, exactly like the reference. Its body is a tall, open black electronics rack on a low steel frame with small black castors, packed with black circuit boards, heat sinks, small switches, tiny red, green and amber indicator LEDs, patch panels and dense looms of black cables. At the base of the rack, two stacked off-white rack units with small knobs, buttons and switches, and plain faces with no text, no labels and no logos.

THE WINGS: mounted around the top of the rack, four large lobes with thick, glossy black rounded rims, arranged symmetrically like the wings of an insect or a butterfly, exactly like the reference: two upper teardrop-shaped lobes angled outward and upward, each with a curved, glossy, glowing green glass face (#3FA23A, like a huge old CRT screen) catching soft reflections; two lower round lobes at the sides, each with a green rim around a large, deep black speaker cone with a chrome centre. Thick black cables run from the backs of the lobes into the rack in dense, curving bundles, with a few loose black cables looping down the sides of the rack. Between the upper lobes, two thin black antennae rise straight up from the top of the rack, and at the top centre a small white folded object sits among the cables, as in the reference. All loose black cables end or loop back within the frame.

THE TUBES: exactly three clear, glossy acrylic tubes about 3 centimetres across, each filled with glowing green liquid (#53B154), leave the lower right side of the rack just above the castors through three polished steel collars, a few centimetres apart. They drop to the floor and run out to the right in three gently curving, slightly separated, almost parallel lines, each with a soft natural sag and one lazy S-bend, and leave the frame at the right-hand edge. They catch highlights and throw faint green reflections on the floor.

CAMERA AND FRAMING: the same camera as the reference: a straight-on, perfectly symmetrical front view at the height of the middle of the rack, 50 mm lens, verticals straight. The machine stands left of centre and fills about 85% of the frame height, from the tips of the antennae to the castors, with black space around it. The tubes fill the floor to its right. 4:3 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no studio, no wall, no floor line, no gradient and no haze. The machine stands on a glossy black floor. Soft, even studio light from the front and above lights the machine clearly, making the black rims and cables glossy and the off-white units crisp. The two green wing screens glow softly from within, and the green rims catch the light. A faint soft reflection of the machine lies on the glossy floor under it, fading into black. A faint green spill lights the tubes. Nothing lights the background.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real photo of a physical art installation, shot on a medium-format film camera with the soft, slightly warm colour of the reference. Ultra-sharp detail: the glossy black rims, the curved green glass, the speaker cones, the components and LEDs in the rack, the weave of the cable looms, the gloss of the tubes and the liquid inside them. Physically accurate materials and light. No CGI look, no illustration, no over-smoothing, no blur, no lens flare. No text, no logos, no watermark, no people, no other objects.
```

### Clip A: standby (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, machine, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The rack, the four lobes, the cables and the three tubes never move.

Standby life: tiny red, green and amber LEDs in the rack blink at slow, irregular rhythms; a faint soft sheen drifts slowly across the curved green glass of the two upper wing screens; the black speaker cones in the lower lobes breathe very slightly in and out, as if humming at a low volume; the two thin antennae sway a few millimetres. The green liquid in the tubes shimmers faintly.

Calm, patient, quietly alive, photoreal. Seamless loop: the last frame matches the first frame exactly. No flashing, no new objects, no people, no text.
```

### Clip B: wings light (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, machine, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time and the overall exposure stays constant. The rack, the four lobes, the cables and the three tubes stay completely rigid and motionless.

Second 0-2: the machine in standby. Then three pulses of brighter green light travel along the three tubes from the right edge of the frame toward the rack, one after another, and disappear into the steel collars at its base.
Second 2-5: power climbs the machine: a cascade of small green LEDs switches on up through the rack from the bottom to the top, the off-white units' small buttons light up, a soft glow runs up the cable looms into the lobes, and the speaker cones in the lower lobes pulse outward twice in a deep, slow beat.
Second 5-8: the two upper wing screens brighten smoothly from within to a rich glowing green, a slow wave of light sweeping across each curved glass face from the centre outward, and the two antennae twitch once. End on the machine fully powered, the wing screens glowing steadily, the LEDs calm.

Precise, powerful, satisfying, photoreal. The light rises smoothly, never flashing. No sparks, no smoke, no new objects, no people, no text.
```

## Direction 13: Wired mind (prompts ready 2026-09-30)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's retro illustration: a woman in profile, facing left, the back and
top of her head replaced by an exposed machine (steel chassis, two small
pale-teal screens, valves, connectors, hoses), a coiled orange
intestine-like tube on top, a fan of fine orange nerve filaments, and
thin wires hanging down past her face. Kept: composition, machine,
colours and mood, as a hyper-realistic photo with the reference's faded
1970s print colour. Changes: pure black #000000 background instead of
sage green; all writing (the headband and screens) removed, since image
models garble it; the loose wires and filaments end inside the frame; three
clear acrylic tubes carrying Confianca green liquid (#53B154) leave the
back of the machine and run out of the right edge, so the site's tubes
join them end to end (`approach: "right"`, as for Direction 7).

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off. Clip A with the
still as first AND last frame (loop); clip B with the still as first
frame only (plays once as the cables arrive, then holds; `wake`).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts.

### Still
```
A hyper-realistic 8K photograph of one person seen from one angle only. This is not a collage: no multiple views, no insets, no second person. Use the reference image for the composition, the machine, the orange tube and wires, the colours and the mood exactly, but make it a real photograph, not an illustration. Do not copy the sage-green background or any writing.

THE WOMAN: a young East Asian woman in exact side profile, facing left, calm and absorbed, eyes half-lowered, lips closed, as in the reference. Warm natural skin with real pores and fine texture, a faint warm-yellow cast as in the reference. Long straight dark hair falls from under the machine along her cheek and neck, a few strands loose. She wears a pale, high-collared off-white shirt; her shoulder and upper back are in frame at the bottom right, fading into the black.

THE MACHINE: from her brow line up and back, the top and back of her head are replaced by an exposed machine exactly like the reference: a flat, worn olive-grey steel band around the head at brow height with a plain faded orange strip along its front edge; above and behind it a dense steel chassis of small motors, valves, pipe fittings, screws, knurled knobs and connectors; on the side of the head, a boxy steel frame holding two small stacked screens glowing a soft pale teal with faint horizontal scan lines and no text; below it, where the back of the skull and the nape would be, small brass and steel connectors, a little spark-plug-like valve and grey braided hoses wrapping down around the back of her neck into her collar. The metal is worn, oily and real, with scratches and dull patina.

THE ORANGE TUBE AND NERVES: coiled across the top of the machine, a thick, glossy, segmented orange-red tube (#F0602A) like a living intestine, looping over itself exactly like the reference, wet and slightly translucent, with fine orange capillaries on its surface. From it and from the machine, a fan of very fine orange nerve filaments and thin orange and red wires spreads up and back into the air and curls down behind her, and thin dark and orange wires hang down past her face and chin. All of these loose wires and filaments end or curl back within the frame; none of them leaves the frame.

THE TUBES: exactly three clear, glossy acrylic tubes about 1.5 centimetres across, each filled with glowing green liquid (#53B154), plug into the back of the machine through three small polished steel collars, one above another at the back of the head, and run out to the right in three gently curving, slightly separated, almost parallel lines, each with a soft natural sag, leaving the frame at the right-hand edge at three different heights. They catch highlights and cast faint green reflections.

CAMERA AND FRAMING: the same framing as the reference: a straight side profile at eye level, 85 mm lens, from the top of the orange coil down to her shoulder, her face left of centre, the machine in the middle, the three tubes crossing the black space to the right. 4:3 landscape, with black space on the left in front of her face and above the orange coil.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no wall, no gradient and no haze. Soft, warm, diffused studio light from the front left lights her face, the metal and the orange tube evenly, like the flat, soft light of the reference; the teal screens glow softly; the orange coil has wet highlights. Her shoulder and the bottom of the frame fall off gently into black. The colour has the faded, warm, slightly desaturated tone of a 1970s print, as in the reference. A faint green spill lights the tubes. Nothing lights the background.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real editorial photo of a physical practical-effects piece, shot on a medium-format film camera, fine film grain. Ultra-sharp detail: skin texture, individual hair strands, worn metal, wet orange tube, fine filaments, the gloss of the tubes and the liquid inside them. No CGI look, no illustration or painting style, no over-smoothing, no lens flare. No text, no letters, no characters, no logos, no watermark, no other people, no other objects.
```

### Clip A: the mind idles (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, woman, machine, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The woman's head and body stay still in exact profile; the machine and the three green tubes never move.

Small, quiet life: the orange coil on top slowly pulses, a gentle wave running along its segments like peristalsis; the fine orange filaments sway slightly as if in water; the hanging wires drift a little; faint scan lines roll slowly down the two teal screens; a small valve on the machine ticks once. She breathes slowly, her shoulder rising and falling slightly, and blinks once. A few loose strands of hair move gently. The green liquid in the tubes shimmers faintly.

Quiet, hypnotic, slightly uncanny, photoreal. Seamless loop: the last frame matches the first frame exactly. No speaking, no head turning, no change of expression, no new objects, no text, no flashing.
```

### Clip B: the signal arrives (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, woman, machine, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time and the overall exposure stays constant. The woman's head stays in exact profile; the machine and the three green tubes stay rigid and motionless.

Second 0-2: calm, as in the first frame. Then three pulses of brighter green light travel along the three tubes from the right edge of the frame toward the back of her head, one after another, and disappear into the steel collars.
Second 2-5: the machine wakes: the two teal screens brighten and fill with fast rolling lines of soft green light, small valves open with a puff of steam, and a strong wave of motion runs along the orange coil from back to front. The fine orange nerve filaments light up one after another from their roots to their tips, glowing warm orange like neurons firing, spreading outward in a slow bloom.
Second 5-8: she lifts her eyes and raises her chin very slightly, as if an idea has arrived, and lets out a slow breath. The filaments keep a soft warm glow, the screens settle to a steady green, the coil pulses calmly. End on this still, awake moment.

Photoreal, cinematic, awe-inspiring, not frightening. Smooth changes in light, never flashing. No speaking, no smiling, no head turning, no sparks, no smoke other than the small puffs of steam, no new objects, no text.
```

## Direction 12: Mantis head cabinet (prompts ready 2026-09-30)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's sculpture photo: a matte black human head in profile whose back
opens on a hinged cobalt-blue door, revealing five lit miniature rooms
(bakery, barber, classroom, clothing rail, workshop), with three glass
capsules on brass hinges on the door (croissant, lipstick, sprig and red
object). Change asked by the user: the human head becomes a praying
mantis head; everything else stays. Background pure black #000000 (footer
band) instead of cream. For the site cables: a clear acrylic tube of
Confianca green liquid (#53B154) leaves the rounded outer end of each of
the three capsules and runs out of the right edge of the frame, so the
site's tubes join them end to end (`approach: "right"`, as for
Direction 7). The door must stay still in the clips, since the tubes hang
off it. Reference is portrait; the still is 4:3 landscape to fit the
footer frame.

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off. Clip A with the
still as first AND last frame (loop); clip B with the still as first
frame only (plays once as the cables arrive, then holds; `wake`).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts, one per capsule.

### Still
```
A hyper-realistic 8K photograph of one sculpture, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the sculpture. Use the reference image for the sculpture's design, materials, colours, miniature rooms, door, capsules, lighting and camera exactly. Change only the head: it is a praying mantis head, not a human head. Do not copy the cream background.

THE HEAD: a large sculpted praying mantis head in exact side profile, facing left, about 50 centimetres tall, made of the same matte black material as the reference, with the same fine leathery, stone-like surface texture and soft satin highlights. It is an anatomically true praying mantis head, stylised as a smooth sculpture: a large bulging compound eye at the top front of the head, its surface showing a very fine hexagonal facet pattern in the black material, calm and serene; a smaller simple eye just behind it; the face tapering down and forward to the pointed tip with carefully sculpted mandibles and two short segmented palps at the bottom, where the human chin and lips were; two long, thin, segmented antennae rising from the top front of the head between the eyes and sweeping up and back in elegant curves. The head sits on a smooth black stand shaped like the mantis's slender neck and the top of its thorax, flaring slightly to a flat base, in the place of the human neck in the reference.

THE CABINET: exactly like the reference, the back half of the head opens: a rounded, deep cobalt-blue (#1F3FBF) glossy frame lines the opening, divided by blue walls into five small rooms, all lit from above by thin glowing green strip lights (#7BE35A) that wash the green walls: top left, a tiny bakery with shelves of bread rolls, a wooden counter and a glass cake case under a red pendant lamp; top right, a tiny barber shop with a red barber chair, an oval mirror and shelves of little bottles; middle left, a tiny classroom with a green chalkboard, a wooden desk, a chair, books, a globe and a pencil pot; middle right, a tiny clothing boutique with a rail of red, cream and navy garments, a standing mirror, a red hatbox and a potted plant; along the bottom, a tiny workshop with a pegboard of hanging spanners and tools, a red tool chest, a workbench with a red desk lamp and a stool. Everything is miniature, detailed and real, like a high-end dollhouse. The rounded shape of the opening follows the back of the mantis head.

THE DOOR: the back of the head swings open to the right on brass hinges, exactly like the reference: a curved cobalt-blue door shell, its outer face matte black like the head, standing open at the right side of the head. Mounted on the door's right edge, one above another, are three horizontal clear glass capsules on brass bracket hinges, exactly like the reference: the top one holds a golden croissant, the middle one a red lipstick in a gold case, the bottom one a small green sprig with a red round object.

THE TUBES: from the rounded outer (right) end of each of the three glass capsules, through a small polished brass collar, one clear glossy acrylic tube about 1.5 centimetres across, filled with glowing green liquid (#53B154), curves gently out to the right: three tubes in three gently curving, slightly separated, almost parallel lines, each with a soft natural sag, leaving the frame at the right-hand edge at three different heights, the top capsule's tube highest. They catch highlights and throw faint green reflections.

CAMERA AND FRAMING: the same camera as the reference: a straight-on side view of the head in profile, at the height of the cabinet, 85 mm lens, perfectly level. The sculpture stands left of centre and fills about 85% of the frame height, the open door and the capsules just right of centre. The tubes fill the black space to the right. 4:3 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no backdrop colour, no wall, no gradient and no haze. The sculpture stands on an invisible black floor with only a faint soft contact shadow and a faint dark reflection under its base. Hard, warm studio light from the upper right as in the reference, carving crisp highlights along the mantis's eye, antennae, mandibles and the top of the blue frame; the black material stays deep and matte. The green strip lights make the rooms glow, spilling a soft green light onto the blue frame and the inner edge of the door. A faint green spill lights the tubes. Nothing lights the background.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real studio photo of a physical sculpture, shot on a medium-format camera. Ultra-sharp focus, extreme fine detail: the facets of the compound eye, the texture of the black material, the glossy blue lacquer, the tiny objects in each room, the brass hinges, the clear glass capsules and their contents, the gloss of the tubes and the liquid inside them. Physically accurate materials and light. No CGI look, no illustration, no over-smoothing, no blur, no lens flare. No text, no logos, no watermark, no people, no other objects.
```

### Clip A: the rooms at work (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, sculpture, rooms, door, capsules, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The mantis head, its stand, the blue frame, the open door, the three capsules and the three tubes never move.

Only small things inside the miniature rooms move: the red pendant lamp over the bakery sways very slightly, the garments on the boutique rail swing gently, the barber chair turns a few degrees and back, the red desk lamp in the workshop flickers softly once, a tiny spanner on the pegboard sways, the green strip lights hum with a very faint steady shimmer. The two mantis antennae twitch slowly once, lifting slightly and settling back. The green liquid in the tubes shimmers faintly.

Quiet, curious, miniature-world charm, photoreal. Seamless loop: the last frame matches the first frame exactly. No new objects, no people or figures in the rooms, no text, no flashing.
```

### Clip B: the mind switches on (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, sculpture, rooms, door, capsules, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time and the overall exposure stays constant. The mantis head, its stand, the blue frame, the open door, the three capsules and the three tubes stay completely rigid and motionless; the door does not swing.

Second 0-2: the sculpture at rest. Then three pulses of brighter green light travel along the three tubes from the right edge of the frame toward the door, one after another, top to bottom, each disappearing into its glass capsule, and each capsule lights up softly from within as its pulse arrives, the croissant, the lipstick and the sprig glowing warm.
Second 2-5: the light passes from the door into the head: the green strip lights in the five rooms brighten one room after another, from the workshop at the bottom up to the bakery and barber at the top, and each room comes to life as it lights: the bakery lamp glows, the barber chair spins a half turn, the globe in the classroom turns, the garments swing, the workshop desk lamp switches on.
Second 5-8: a soft green glint runs across the facets of the mantis's compound eye and its antennae lift slowly and settle, as if it has woken with an idea. End on the fully lit, calm cabinet, every room glowing a little brighter than at the start, the capsules softly lit.

Charming, precise, satisfying, photoreal. The rooms brighten smoothly, never flash. No sparks, no smoke, no new objects, no people or figures in the rooms, no text.
```

## Direction 11: Three lava lamps (prompts ready 2026-09-29)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's lava lamp photo: a tall brushed-steel rocket lava lamp (domed steel
cap, clear liquid in a slim glass cylinder, glowing yellow wax blobs,
flared steel base). The user asked for three lamps in the same yellow
style. One lamp per site cable: each lamp's clear tube of Confianca green
liquid (#53B154) leaves the back of its base and runs out of the right
edge of the frame, so the site's tubes join them end to end
(`approach: "right"`, as for Direction 7). Background pure black #000000
on a glossy black surface; the room, scroll painting, vase, table and
cushions are removed, as is the small brand text on the base.

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off, the still as
first AND last frame for both clips (both loop; clip B can also play
once as the cables arrive and hand back to clip A on the same frame).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts, one per lamp.

Flashing: the glow may swell but never flicker faster than three times a
second.

### Still
```
A hyper-realistic 8K product photograph of one group of three objects, seen from one angle only. This is not a collage: no multiple views, no insets, no split panels. Use the reference image for the lava lamp's design, materials, proportions, glow and yellow colour exactly. Do not copy the room, the painting, the vase, the table, the cushions or any text on the lamp.

THE LAMPS: three identical-design tall rocket lava lamps standing in a loose row, exactly like the reference: a polished brushed-steel domed cap on top, a slim, perfectly clear glass cylinder in the middle filled with water-clear liquid, and a tall brushed-steel base that flares out in a smooth trumpet curve to a wide round foot. The three lamps are different heights: the tallest on the left, about 80 centimetres, a medium one in the middle, about 68 centimetres, and the shortest on the right, about 58 centimetres, spaced about 25 centimetres apart, the middle one standing slightly further back. Inside each glass, glowing warm yellow wax (#FFD21F, brighter #FFE66B where it is thinnest) floats in round, soft-edged blobs exactly like the reference: a large pooled blob resting on the bottom of each glass, a few round blobs of different sizes floating at different heights, one small blob near the top, each lamp with its own arrangement. The wax glows from within, warm and saturated, lighting the clear liquid around it with a soft yellow haze, and the steel caps and bases reflect the yellow glow. No text, no logos and no labels on any lamp.

THE TUBES: exactly three clear, glossy acrylic tubes about 1.5 centimetres across, each filled with glowing green liquid (#53B154), one leaving the back of each lamp's base at floor level through a small polished steel collar. They run behind the lamps and out to the right across the surface in three gently curving, slightly separated, almost parallel lines, each with a soft natural sag, and leave the frame at the right-hand edge, the tube from the tallest lamp highest, the one from the shortest lamp lowest. They catch highlights and throw faint green reflections on the surface.

CAMERA AND FRAMING: the same camera as the reference: a straight-on, very slightly three-quarter view from the front left, at the height of the lamps' glass, 85 mm lens, verticals straight. The three lamps stand left of centre, the tallest filling about 80% of the frame height, with black space above them. The tubes fill the black space to their right. 4:3 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no room, no wall, no gradient and no haze. The lamps stand on a glossy black surface. The glowing yellow wax is the main light source: it throws soft warm yellow reflections onto the brushed steel, and each lamp casts a soft yellow glow and a blurred mirror reflection onto the glossy surface around its foot, fading into pure black within a short distance. A single faint soft key light from the upper left draws a thin highlight down the steel caps and bases. A faint green spill lights the tubes. Nothing else is lit.

STYLE: hyper-realistic 8K product photograph, indistinguishable from a real studio photo of physical lava lamps, shot on a medium-format camera. Ultra-sharp focus, fine detail: the brushed grain of the steel, the clarity and refraction of the glass and liquid, the soft waxy surfaces of the glowing blobs, the gloss of the tubes and the liquid inside them. Physically accurate glass, liquid, wax and light. No CGI look, no illustration, no over-smoothing, no blur, no lens flare. No text, no logos, no watermark, no people, no other objects.
```

### Clip A: slow lava (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, lamps, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The three lamps, their steel caps and bases, and the three tubes never move; only the wax, the liquid and the light move.

Inside each lamp the glowing yellow wax moves like real lava lamp wax, slowly and heavily: blobs rise lazily from the pool at the bottom, stretch into soft teardrop shapes, drift upward, round off, cool slightly near the top and sink back down, some blobs gently merging and splitting. Each lamp moves at its own slow pace. The yellow glow on the steel and the reflections on the glossy surface shift softly as the wax moves. The green liquid in the tubes shimmers faintly.

Calm, warm, hypnotic, photoreal. Real, slow lava lamp physics. Seamless loop: the last frame matches the first frame, every blob back in its starting place. No flicker, no new objects, no people, no text.
```

### Clip B: power surge (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, lamps, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The three lamps, their steel caps and bases, and the three tubes stay completely rigid and motionless; only the wax, the liquid and the light change.

Second 0-3: a pulse of brighter green light travels along each tube from the right edge of the frame to the base of its lamp, one after another: first to the shortest lamp, then the middle one, then the tallest. As each pulse reaches its lamp, that lamp's yellow glow swells smoothly brighter and warmer, and a big round blob of wax lifts off the pool at the bottom and rises quickly up the glass.
Second 3-6: all three lamps glow at their brightest, the rising blobs reaching the tops of the glasses at about the same moment, stretching, splitting into smaller round blobs, the warm yellow reflections swelling on the steel and on the glossy surface.
Second 6-8: the glow eases smoothly back to its starting level and the blobs drift back down to where they started, ending exactly as the first frame.

Warm, joyful, satisfying, photoreal. Real lava lamp physics, only faster during the surge. The glow swells smoothly; no flicker, no flashing, no bubbles boiling, no sparks, no new objects, no people, no text.
```

## Direction 10: LED dream cube (prompts ready 2026-09-29)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's installation photo: a large freestanding LED-screen cube on a low
black plinth in a dark hall, every face showing one continuous pastel
dreamscape (sky blue, cream and blush sculptural forms, a pale mannequin
figure), throwing a blue-violet glow on the floor. Kept: form, proportions,
low corner-on camera, screen content style and glow. Changes: the hall,
trusses, doors and the seated visitor are removed; pure black #000000
background with a glossy black floor; three clear acrylic tubes carrying
Confianca green liquid (#53B154) leave the plinth's right side and run
out of the right edge of the frame, so the site's tubes join them end to
end (`approach: "right"`, as for Direction 7).

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off. Clip A with the
still as first AND last frame (loop); clip B with the still as first
frame only (plays once as the cables arrive, then holds; `wake`).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts.

Flashing: the screens are a large bright area; the prompts keep the
overall brightness steady, with no cuts or flashes on the screens.

### Still
```
A hyper-realistic 8K photograph of one art installation, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the installation. Use the reference image for the cube's form, proportions, camera angle, screen content style and glow. Do not copy the hall, the ceiling trusses, the doors, the walls or the person.

THE CUBE: a large freestanding cube built from seamless LED video panels, about 3 metres wide, 3 metres deep and 2.6 metres tall, standing on a low, recessed matte black plinth about 10 centimetres high, so the cube seems to float just above the floor. The panels meet at crisp, almost invisible corner seams. Two faces are visible, the front left and the front right, meeting at the corner nearest the camera.

THE SCREENS: both visible faces show one continuous image that wraps around the corner, exactly in the style of the reference: a soft, luminous, surreal pastel dreamscape under a pale sky-blue and aqua sky, with huge flowing sculptural forms like melted white plaster, cream porcelain and blush-pink clay drifting and floating through it, broken smooth white slabs hovering like islands, small white petals and fragments suspended in the air, and in the middle of the right-hand face a tall, pale, smooth, featureless mannequin-like figure standing still on a reflective pale surface, with a smaller pale figure far away on the left-hand face. Colours: sky blue #9FD3E6, aqua #7FC8D6, cream #F2E9E1, blush #E7C4C8, soft lilac shadows, a few tiny accents of green. Dreamlike, soft focus in the depth of the image but crisp on the screen surface, with the fine pixel texture of an LED wall barely visible up close.

THE TUBES: exactly three clear, glossy acrylic tubes about 3 centimetres across, each filled with glowing green liquid (#53B154), leave the right-hand side of the black plinth low down, a few centimetres apart, through three polished steel collars. They run out across the floor to the right in three gently curving, slightly separated, almost parallel lines, each with a soft natural sag and one lazy S-bend, and leave the frame at the right-hand edge. They catch highlights and throw faint green reflections on the floor.

CAMERA AND FRAMING: the same camera as the reference: a low, corner-on three-quarter view, the camera at about one third of the cube's height, looking very slightly up, the nearest corner just left of the centre of the cube, 28 mm lens, verticals straight. The cube stands left of centre and fills about 70% of the frame height, with black space above it and glossy floor below. The tubes fill the floor to its right. 4:3 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no hall, no ceiling, no trusses, no walls, no doors, no gradient and no haze. The cube's screens are the only light source. They throw a soft, wide blue-violet and pale aqua glow across a glossy dark floor around the cube, with a blurred mirror reflection of the screens directly in front of the plinth, fading into pure black toward the frame edges, as in the reference. A faint green spill lights the tubes. Nothing else is lit.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real exhibition photo of a physical LED installation, shot on a full-frame camera. Sharp focus, fine detail: the crisp panel edges and corner seam, the faint LED pixel texture, the soft glow falloff on the floor, the gloss of the tubes and the liquid inside them. Physically accurate light. No CGI look, no illustration, no over-smoothing, no lens flare. No text, no logos, no watermark, no people in the room, no other objects.
```

### Clip A: the dream drifts (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, cube, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The cube, its plinth, its edges and the three tubes never move; only the image on the screens moves.

On the screens, the pastel dreamscape drifts slowly and continuously across both faces and around the corner, like a slow camera float inside the dream: the white, cream and blush sculptural forms turn and flow gently like slow liquid, the white slabs float, the small petals and fragments drift upward, the pale sky shifts softly. The tall pale figure stands still, only its reflection rippling slightly. The glow on the floor shifts softly with the images. The green liquid in the tubes shimmers faintly.

Calm, weightless, hypnotic, photoreal. The overall brightness of the screens stays steady. Seamless loop: the last frame matches the first frame. No cuts on the screens, no flashing, no text, no new objects, no people in the room.
```

### Clip B: the dream answers (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, cube, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time and the overall exposure stays constant. The cube, its plinth, its edges and the three tubes stay completely rigid and motionless; only the image on the screens and the light change.

Second 0-2: the dreamscape drifts calmly. Then three pulses of brighter green light travel along the three tubes from the right edge of the frame toward the cube, one after another, and disappear into the plinth. A thin line of soft green light runs up the corner seam of the cube.
Second 2-5: on the screens the dream responds: the flowing white, cream and blush forms gather and swirl together around the corner, like liquid plaster pulled by a current, and slowly shape themselves into one huge, calm, sculpted white praying mantis head, smooth and porcelain-like, its two large compound eyes catching a faint green light, its antennae curving up across both faces. The tall pale figure turns its head slowly to look up at it.
Second 5-8: everything settles: the petals drift, the sky stays soft and bright, the mantis head hovers serenely across the corner of the cube. End on this still, calm image, the glow on the floor steady.

Photoreal, dreamlike, elegant, awe-inspiring, not frightening. The overall brightness of the screens stays steady: no flashes, no cuts, no glitch effects. No text, no logos, no new objects outside the screens, no people in the room.
```

## Direction 9: Pixel acrylic block (prompts ready 2026-09-29)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's gallery photo: a thick block of small clear acrylic cubes hung on
the wall in front of a photo print of tropical leaves, most cubes painted
neon lime and the rest left clear, so the leaves show through in pixel
patches; a few clear cubes at the bottom right. Kept exactly: the block,
the print behind it, the lime, the camera and the clear-cube pattern.
Changes: pure black #000000 wall and background instead of the white
gallery wall; three clear acrylic tubes carrying Confianca green liquid
(#53B154) leave the underside of the block at the clear cubes on the
bottom right, hang down and sweep out of the right edge of the frame, so
the site's tubes join them end to end (`approach: "right"`, as for
Direction 7). The user preferred a generated render to the code-built
version of this idea (2026-09-29).

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, 8s, sound off. Clip A with the
still as first AND last frame (loop); clip B with the still as first
frame only (plays once as the cables arrive, then holds; `wake`).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts.

Flashing: the block is a large, bright, saturated area; any change in its
brightness stays slow, never more than three flashes in any one second.

### Still
```
A hyper-realistic 8K photograph of one wall-mounted artwork, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the artwork. Use the reference image for the artwork's design, materials, proportions, colours, pixel pattern and camera angle exactly. Do not copy the white wall or the room.

THE PRINT: mounted flat against the wall is a rectangular photographic print on a thin rigid aluminium panel, portrait format, about 90 by 120 centimetres: a lush close-up photograph of tropical foliage exactly like the reference, broad glossy leaves in bright lime, mid and deep greens, violet-purple leaves and shadows, a few thin pinkish-lilac stems, with deep dark gaps between the leaves. The print sits slightly up and to the left of the block in front of it, so a band of the photograph shows along its top and left edges.

THE BLOCK: standing about 4 centimetres off the print, a thick slab of crystal-clear acrylic about 5 centimetres deep, slightly smaller than the print, built from a precise grid of small identical acrylic cubes, about 45 across and 60 down, bonded together, with fine pale lines at every seam. Most cubes are painted from behind in a flat, opaque, fluorescent neon lime (#D2F55B), matte, bright and even, so the front reads as a vivid lime surface of pixels. The remaining cubes are left completely clear, and through them the leaf photograph shows as pixel-edged patches, exactly like the reference: a scatter of small clear clusters in the upper half, and larger connected clear areas in the lower middle forming a dark pixel pattern of leaves and shadows, with a few larger clear rectangles of cubes on the lower right edge and the bottom right corner, where the block is fully transparent. The block's edges show the stacked cube grid in the thickness of the acrylic, glowing faintly green where the light runs through, the side and bottom edges catching crisp highlights.

THE TUBES: exactly three clear, glossy acrylic tubes about 1.5 centimetres across, each filled with glowing green liquid (#53B154), leave the underside of the block through three small polished steel collars at the clear cubes in the bottom right corner, a few centimetres apart. They hang down in soft, slightly separated curves below the block and sweep out to the right in three gently curving, almost parallel lines, and leave the frame at the right-hand edge. They catch highlights and cast faint green reflections.

CAMERA AND FRAMING: the same camera as the reference: a three-quarter view from the front left, so the front of the block and its left and bottom edges are visible, at the height of the middle of the artwork, 50 mm lens, verticals straight. The artwork hangs left of centre and fills about 80% of the frame height, with even black space above and below it. The tubes fill the black space below and to its right. 4:3 landscape.

LIGHT AND BACKGROUND: the wall and the whole background are completely pure black #000000 from edge to edge: a flat black void with no visible wall texture, no room, no floor, no gradient, no vignette and no haze. The artwork is lit by a single soft gallery spotlight from the upper left, which makes the neon lime glow intensely and the acrylic sparkle, and throws a soft dark shadow of the block onto the print. The light falls only on the artwork and the tubes; the black around them stays pure black.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real gallery photo of a physical artwork, shot on a medium-format camera. Ultra-sharp focus, fine detail: the seams between the cubes, the flat fluorescent paint, refraction and slight distortion of the leaves seen through the clear cubes, the polished acrylic edges, the photographic grain of the print, the gloss of the tubes and the liquid inside them. Physically accurate acrylic, paint and light. No CGI look, no illustration, no over-smoothing, no blur, no lens flare. No text, no logos, no watermark, no people, no other objects.
```

### Clip A: gallery at rest (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, artwork, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The print, the block and the tubes never move, and the pattern of painted and clear cubes never changes.

Only light moves: a soft, slow glint of light slides diagonally across the acrylic from the upper left to the lower right, catching the seams between the cubes one row after another. The green liquid in the three tubes shimmers faintly, with small slow bright specks drifting through it toward the block. The fluorescent lime glows steadily.

Calm, quiet, precise, photoreal. Seamless loop: the last frame matches the first frame exactly. No flicker, no flashing, no new objects, no people, no text.
```

### Clip B: the reveal (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, artwork, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time and the overall exposure stays constant. The print, the block and the tubes stay completely rigid and motionless; the grid of cubes keeps exactly its size, shape and seams.

Second 0-2: the artwork at rest. Then three pulses of brighter green light travel along the three tubes from the right edge of the frame toward the block, one after another, and disappear into the steel collars under its bottom right corner. The clear cubes in that corner fill with a soft green glow.
Second 2-6: the signal spreads through the block cube by cube: from the bottom right corner a wave moves up and across the grid, and as it passes, painted cubes one by one lose their lime paint and turn perfectly clear, like pixels switching off, each cube flipping cleanly on its own. The clear areas grow outward along the dark shapes of the leaves in the photograph behind, so more and more of the tropical leaves appear through the block in sharp pixel edges.
Second 6-8: the wave slows and stops. About half of the block is now clear, showing the leaf photograph through a large pixelated window, the rest still bright neon lime. End on the still artwork, the green glow in the bottom right cubes steady.

Photoreal, precise, satisfying, like a screen made of real acrylic. The cubes switch cleanly, one at a time; the whole block never flashes or changes brightness at once. No strobing, no sparks, no glitch artefacts, no melting or morphing of the grid, no new objects, no people, no text.
```

## Direction 8: Aquarium vending machine (prompts ready 2026-09-29)

Candidate to replace the Direction 7 lightbox in the footer. From the
user's reference photo: a glass vending machine that is also a fish tank,
with teal water filling the whole cabinet, shelves of drinks bottles
floating inside it, fish, gravel and plants, a steel keypad and payment
panel on the right, and a glass dispensing tray low on the front. Kept
exactly: form, proportions, camera, materials and the teal glass look.
Changes: every brand name, logo and label on the bottles is removed (plain
coloured labels and caps in the reference's colours); pure black #000000
background with a glossy black floor instead of the mall; three clear
acrylic tubes carrying Confianca green liquid (#53B154) leave the lower
right side of the cabinet, run along the floor and out of the right edge
of the frame, so the site's tubes (clear tubes with the same liquid,
presets.ts) join them end to end like the lightbox's (`approach: "right"`).

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, reference uploaded.
Seedance 2.0, image to video, 4:3, 1080p, sound off. Clip A 8s with the
still as first AND last frame (loop). Clip B 8s with the still as first
frame only (plays once as the cables arrive, then holds; `wake` in
machines.ts).

Site wiring after it's chosen: measure the three tube exit points on clip
frame 0 into `server` in src/lib/cables/machines.ts, as for Direction 7.

Flashing: the display and the water glow are small or gentle; no more than
three flashes in any one second.

### Still
```
A hyper-realistic 8K product photograph of one object, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the object. Use the reference image for the machine's design, materials, proportions, camera angle and colours. Do not copy any brand names, logos, readable text or the room from the reference.

THE MACHINE: a full-size freestanding vending machine, about 1.9 metres tall, 1.2 metres wide and 0.8 metres deep, built entirely as a thick-walled glass aquarium exactly like the reference. The whole cabinet is filled to the top with clear, luminous teal-aquamarine water (#3FB8A8 at the edges, deeper #1E8C82 in the thickest glass), the glass edges glowing a pale mint green where the light runs through them. The front and the left-hand side are visible. On the left side, a school of small silver fish and a few orange, red-and-white and striped tropical fish swim through the water. On the floor of the tank a bed of pale aqua gravel and smooth grey-green stones rises in low mounds, with tall green aquatic plants and a few red plants in the front left corner and small orange fish near the gravel.

THE SHELVES: behind the front glass, four horizontal clear glass shelves hold neat rows of plastic drinks bottles standing upright, submerged in the water: 330 ml and 500 ml bottles with caps and wrap labels in the same colours as the reference: red, orange, green, blue, white, black and amber drinks, with some clear bottles of water. Every label is a plain band of colour with no text, no logo, no brand mark and no readable writing. Tiny bubbles cling to the bottles and rise slowly from the gravel.

THE PANEL: on the right front, a narrow vertical brushed-steel payment column exactly like the reference: a small dark display screen near the top, a small card reader, a square keypad with steel buttons, a coin slot and a coin return, all set into the glass. The display is dark with a faint teal glow and shows no text. No stickers, no labels, no readable text anywhere.

THE TRAY: low on the front, a wide glass dispensing tray with a dark flap, like the reference, empty.

THE TUBES: exactly three clear, glossy acrylic tubes about 2.5 centimetres across, each filled with glowing green liquid (#53B154), leave the lower right-hand side of the cabinet near the base, a few centimetres apart, through three polished steel collars. They drop to the floor and run out to the right in three gently curving, slightly separated, almost parallel lines along the floor, each with a soft natural sag and one lazy S-bend, and leave the frame at the right-hand edge. They catch highlights and throw faint green reflections on the floor.

CAMERA AND FRAMING: the same camera as the reference: a three-quarter view from the front left, so the left side and the front are both visible, at eye level about halfway up the machine, 35 mm lens, verticals straight. The machine stands left of centre and fills about 85% of the frame height, with even black space above and below it. The tubes fill the black space to its right. 4:3 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no room, no ceiling, no wall, no tiles, no windows, no gradient and no haze. The machine stands on a glossy black floor. The machine is lit from within: soft cool light glows up through the water, with gentle rippling caustic patterns on the gravel, the shelves and the inside of the glass. A soft teal glow and a blurred teal reflection of the machine pool on the glossy floor directly in front of and around its base, fading into pure black within a short distance. A faint green spill lights the tubes nearest the machine. Nothing else is lit.

STYLE: hyper-realistic 8K product photograph, indistinguishable from a real photo of a physical installation, shot on a medium-format camera. Ultra-sharp focus, fine detail: the thickness and green edge glow of the glass, refraction and reflections in the water, the scales and fins of the fish, bubbles, the grain of the gravel, the brushed steel of the panel, the gloss of the tubes and the liquid inside them. Physically accurate glass, water and light. No CGI look, no illustration, no over-smoothing, no blur, no lens flare. No text, no logos, no brand names, no watermark, no people, no other objects.
```

### Clip A: tank at rest (seamless loop, plays before the cables arrive)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, machine, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The glass cabinet, the shelves, the bottles, the steel panel, the tray and the three tubes never move; only the water and the life inside it move.

The fish swim calmly: the school of small silver fish drifts slowly across the left side of the tank and turns back, the orange and striped tropical fish glide between the plants and near the gravel. The aquatic plants sway gently in a slow current. Fine streams of tiny bubbles rise from the gravel and from behind the shelves. Soft caustic light ripples slowly across the gravel, the bottles and the inside of the glass. The green liquid in the tubes glows steadily, with a faint slow shimmer. The dark display screen glows faintly and steadily.

Calm, quiet, hypnotic, photoreal. Seamless loop: the last frame matches the first frame, with the fish back in the same positions. No new objects, no people, no text, no bottles move, no lens flare.
```

### Clip B: the vend (plays once when the cables arrive, recommended)
```
Use the reference image as the exact first frame of the video: same framing, machine, tubes and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time and the overall exposure stays constant. The glass cabinet, the shelves, the steel panel and the three tubes stay completely rigid and motionless.

Second 0-2: the tank at rest, fish swimming calmly, bubbles rising. Then three slow pulses of brighter green light travel along the three tubes from the right edge of the frame toward the machine, one after another, and disappear into the steel collars at its base.
Second 2-4: power arrives: a soft wave of brighter teal light rises up through the water from the gravel to the top of the tank, the caustic patterns brighten, and the small display on the steel panel lights up with a steady soft green glow. The fish sense it: the school of silver fish swirls once in a tight, fast circle and regroups.
Second 4-7: one red bottle on the second shelf tips forward off the front edge of the shelf and sinks slowly and gracefully down through the water, turning a little, trailing a stream of tiny bubbles, past the lower shelves, and settles gently into the glass dispensing tray at the bottom. A few fish dart out of its way and return.
Second 7-8: the water settles, the light eases back to a calm glow slightly brighter than at the start, the display stays softly lit. End on the calm tank with the bottle resting in the tray and one empty gap on the second shelf.

Photoreal, playful, precise, satisfying. No strobing, no flashing, no sparks, no splashes out of the tank, no cracks in the glass, no new objects, no people, no hands, no text.
```

## Direction 7: Green lightbox server (prompts ready 2026-09-26)

Replaces the Direction 6 cabinet in the footer, at the user's request. From
the user's "Flash Over" lightbox photo: a tall, freestanding, glowing
neon-green lightbox slab with one thin green cable trailing from its base.
Kept exactly: form, proportions, camera, glow and the reference's own
neon green (NOT the brand #53B154; the user asked for the reference
green). Changes: the reference brand's text and lightning-bolt logo are
removed (their contact details and tagline are replaced by two lines of Mantis copy: "Built to outlast time." top left of the front, "DESIGN STUDIO" vertical on the side); the Mantis Studio logo (one-eye mantis-face symbol over the
stacked "mantis / studio" wordmark) is printed in the bolt's place, in the
same dark ink; three thin green cables leave the back instead of one, run
along the floor and out of the right edge of the frame; background pure
black #000000 (footer band).

Higgsfield: Nano Banana Pro, 4:3 landscape, 4K, two references (the
lightbox photo for design, the logo for the logo). Seedance 2.0, image to
video, 4:3, 5s, 1080p, sound off, the still as first AND last frame.

Site wiring after it's chosen: the three cables leave the frame at the
right edge, so the site's SVG cables can join them there. Re-measure the
three exit points into `server` in src/lib/cables/machines.ts (they
replace the three top ports) and check the presets route into them.

Flashing: WCAG 2.3.1 (three flashes). The box is a large, saturated,
bright area, so any flicker must stay at or under three flashes in any
one second. The clip prompts below keep to that; reduced motion already
gets the poster only.

LIVE 2026-09-27 as the `server` machine (replaces Direction 6). Still
hf_20260926_220432, clip hf_20260926_220857 (image-src/footer-server/).
The clip reframed the box slightly versus the still (static camera within
the clip, loop diff ~1/255), so everything is measured on clip frame 0.
The render's cables cross x = 1000 of 1112 at y 81.12%, 92.69% and 94.6%;
those are the sockets, the frame's sides are feathered, and the site
cables arrive from the right and join them (machines.ts `approach`).

### Still
```
A hyper-realistic 8K product photograph of one object, seen from one angle only. This is not a collage: no multiple views, no insets, no second copy of the object. Use reference image 1 for the lightbox's form, proportions, camera angle, glow and exact green colour only, and reference image 2 for the logo only. Do not copy any text, phone numbers, web addresses, brand name or the lightning-bolt symbol from reference image 1.

THE OBJECT: a single freestanding lightbox, a tall upright rectangular slab exactly like reference image 1: about twice as tall as it is wide and about a quarter as deep as it is wide, with crisp, slightly softened edges. Every face is a smooth, matte, translucent diffuser panel glowing an intense, even, saturated neon green from within, exactly the same vivid electric green as reference image 1, bright and luminous with a faint lighter bloom at the edges. The front face and the right-hand side face are visible, both glowing evenly with no visible seams, screws or frame.

THE LOGO: printed on the front face, in the lower third, positioned where the lightning-bolt symbol sits in reference image 1 (slightly right of centre, its bottom edge about one eighth of the face's height above the base), is the Mantis Studio logo from reference image 2, reproduced exactly: the solid mantis-face symbol (the triangular head in three-quarter view with one large domed eye, a small round eye with a pupil, the thin separating cuts and the two thin straight antennae), with the lowercase wordmark "mantis" over "studio" in a bold grotesque directly beneath it. Printed in the same very dark green-black ink as the bolt in reference image 1 (#12201A), flat and matte, sitting on the diffuser so the green glow surrounds it. Every white part of reference image 2 (the separating cuts and the eye ring) is not printed, so the glowing green shows through. The logo is about 45% of the front face's width. Keep the symbol's shapes and proportions and the wordmark's spelling identical to reference image 2.

THE LETTERING: two short lines of text, printed in the same very dark green-black ink (#12201A), flat and matte, in a clean medium-weight neo-grotesque sans-serif matching the type in reference image 1 (like Neue Haas Grotesk Display Medium), tightly spaced and crisp:
- FRONT FACE, top left, in the position of "Flash Over" in reference image 1 (inset from the top and left edges by about one twelfth of the face's width), one line in sentence case reading: "Built to outlast time." About the same size as "Flash Over" in reference image 1.
- RIGHT-HAND SIDE FACE, set vertically and rotated to read from bottom to top, near the front edge and running up from the lower quarter, in the position of the tagline in reference image 1, one line in capitals with slightly open letter-spacing reading: "DESIGN STUDIO". About the same size as the tagline in reference image 1, following the side face's perspective.
Both correctly spelled. No other text or graphics anywhere on the box: no phone numbers, no web addresses, no contact details.

THE CABLES: exactly three thin, round, glossy neon-green cables, the same green as the box, leave the back of the lightbox low down near the base, a few centimetres apart. They drop to the floor behind the box and run out to the right in three gently curving, slightly separated, almost parallel lines along the floor, each with a soft natural sag and one lazy S-bend, and leave the frame at the right-hand edge. They cast faint green reflections on the floor.

CAMERA AND FRAMING: the same camera as reference image 1: a three-quarter view from the front left, turned so the right-hand side face is visible, at a low eye level about a third of the way up the box, looking very slightly up; 50 mm lens. The lightbox stands just left of centre and fills about 80% of the frame height, with even black space above it. The cables fill the black space to its right. 4:3 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no room, no wall, no gradient, no haze and no grey backdrop. The lightbox is the only light source. It throws a soft, glossy, blurred green reflection and glow onto the floor directly in front of and around its base, fading quickly into pure black within a short distance, the same way the glow pools on the floor in reference image 1. A faint green spill lights the three cables nearest the box. Nothing else is lit.

STYLE: hyper-realistic 8K product photograph, indistinguishable from a real studio photo of a physical lightbox, shot on a medium-format camera. Ultra-sharp focus, fine detail: the soft, even diffusion of the glowing panels, the crisp matte print of the logo and lettering, the glossy sheen of the cables, the glossy floor reflection. Physically accurate light and glow falloff. No CGI look, no illustration, no over-smoothing, no blur, no lens flare. No text other than the logo, "Built to outlast time." and "DESIGN STUDIO", no watermark, no ®, © or ™ symbols, no people, no other objects.
```

### Clip A: power flicker (seamless loop, the user's idea)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, lightbox, logo, cables and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The lightbox, the logo, the lettering and the cables never move, and the lettering stays sharp and correctly spelled; only the light changes.

Second 0-1.5: the lightbox glows steadily at full brightness.
Second 1.5-3: it loses power like a failing fluorescent tube: the green glow sags to about half brightness with a faint low hum-like shimmer, stutters twice (a quick dim and a quick recovery, never more than three changes in any one second), and for a brief moment the lower half of the panel lags behind the top, as if the internal lights are struggling. The floor reflection dims and brightens with it, and the logo stays sharp and dark throughout.
Second 3-3.5: a short near-blackout: the box drops to a faint dark-green ember glow for a beat.
Second 3.5-5: power returns: the glow rises smoothly and evenly back to full brightness, the floor reflection returns, ending exactly as the first frame.

Photoreal, tense but controlled. No strobing, no rapid flashing, no sparks, no smoke, no electrical arcs, no digital glitch artefacts, no colour shift away from the green, no new objects, no people, no text.
```

### Clip B: signal arrives (seamless loop, recommended)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, lightbox, logo, cables and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The lightbox, the logo, the lettering and the cables never move, and the lettering stays sharp and correctly spelled; only the light changes.

Second 0-1: the lightbox glows steadily, slightly dimmer than full, in a calm idle state.
Second 1-2.5: three small, bright pulses of green light travel along the three cables from the right edge of the frame toward the box, one after another, each a short glowing bead sliding smoothly along its cable and disappearing into the back of the box.
Second 2.5-3.5: as each pulse arrives the lightbox brightens a step, and after the third it surges to full, intense brightness, the floor reflection swelling with it, and gives one soft, single flicker, like a tube catching.
Second 3.5-5: the glow eases back down smoothly to the calm idle brightness of the first frame, ending exactly as the first frame.

Photoreal, precise, satisfying. No strobing, no rapid flashing, no sparks, no smoke, no lens flare streaks, no colour shift away from the green, no new objects, no people, no text.
```

## Direction 6: Green server cabinet (prompts ready 2026-09-26)

From two user references: a freestanding server cabinet built as a tinted
acrylic display case (two black 19-inch racks inside, fluorescent tubes in
the corners, triangular suction-cup glass lifters as door handles, a
polished steel plinth on rolled baroque scroll feet, a patch-cable tangle,
a cable bundle out of the side). Changes from the photos: pure black void
(the footer band is #000000), acrylic tinted Confianca green #53B154,
the ceiling duct replaced by a steel manifold with three upward ports on
the cabinet top (the site's three cables land there; changed from seven
on 2026-09-26: the site will have three cables, each running down from a
unique router/connector machine placed on the page, to this server), camera raised
slightly above the top so the ports are visible (the satellite render
hid its sockets from a low camera), no brand names or labels.

Higgsfield: Nano Banana Pro, 3:4 portrait, 4K, both references uploaded
(design only). Seedance 2.0, image to video, 3:4, 5s, 1080p, sound off, the
still as the first AND last frame (seamless loop). 3:4 (not 16:9) because
only the tall cabinet matters on the black footer: more pixels on the
object, smaller file. The machine bay must be adapted to a portrait clip. After it's chosen: re-measure
the three port positions and update `server` in src/lib/cables/machines.ts
(and the cable presets from seven cables to three).

Lighting revision 2026-09-26: the user kept the original palette
(Confianca-green acrylic #53B154, black racks, steel) and took only the
white lighting from a third reference (a white water-cooled PC): white
LED light panels along the inside top and bottom and white LED fan rings,
replacing the corner fluorescent tubes. No coolant loop, no neon green.

LIVE 2026-09-26 as the `server` machine (replaces Direction 5). Chosen
still hf_20260926_060731 and data-surge clip hf_20260926_061435 (in
~/Downloads/MANTIS STUDIO). Both came out 4:3 LANDSCAPE (4800x3584 still,
1112x834 clip), not 3:4. All three ports visible and open; the handles
are plain steel grab bars, not the triangular suction lifters. Clip is a
clean loop (first/last frame mean diff 2.5/255). Web copy: 4 Mbps, 2.3 MB,
poster = frame 0. The bay now takes a per-machine `frame` (aspect, width,
left) and `feather` flag in machines.ts for this 4:3 render.

### Still
```
A hyper-realistic 8K photograph of one machine, seen from one angle only. This is not a character sheet or a collage: no multiple views, no close-up insets, no split panels, no second copy of the machine anywhere in the image. Use the reference images for design only: the server cabinet's shape, doors, handles, racks and scroll feet from the cabinet photos, and only the white LED lighting (the glowing white light panels and white fan rings) from the PC photo. Not the rooms, not the PC's colours or tubes, and no text.

THE MACHINE: a freestanding server cabinet displayed like a sculpture, about 2 metres tall and 1.4 metres wide: a tall rectangular box made entirely of thick transparent acrylic tinted a vivid green (#53B154), with crisp polished edges, small dark steel corner brackets and thin dark seams where the panels meet. The front is two tall acrylic doors meeting in the middle, each with a large triangular brushed-steel glass-lifting handle with three round grey rubber suction cups, fixed beside the centre seam at chest height. Inside, seen through the green acrylic: two black 19-inch server racks side by side, filled with rack-mounted equipment: stacked black 1U and 2U servers with rows of tiny drive bays, network switches with dense patch panels, a big loose tangle of hundreds of thin off-white patch cables looping out of the switches in the right-hand rack, larger storage units with grilled fronts lower down, and a white air-conditioning unit across the top of the left rack. Tiny green and white status LEDs dot every unit. No brand names, labels, logos or readable text on any of the equipment.

WHITE LIGHTING: long, flat white LED light panels run along the inside of the cabinet's top and bottom, glowing a clean, bright, even cool white like a diffused light box, and a row of three large case fans with glowing white LED rings sits across the top inside, just below the top panel. This white light shines through the green acrylic, lighting the racks evenly from above and below so the whole cabinet glows from within: clean white light inside, the green of the acrylic around it.

THE BASE: the cabinet stands on a low mirror-polished steel plinth with a recessed black band, raised on four ornate feet of rolled, mirror-polished sheet steel that curl outward like baroque scrolls at each corner.

CABLE PORTS: centred on the flat top of the cabinet sits a slim brushed-steel manifold bar with exactly three round ports in one straight row, each about 5 centimetres across with a raised polished-steel collar, open and facing straight up, evenly and widely spaced along the bar. Nothing is plugged into them. Low on the right-hand side, a thick bundle of black cables in a ribbed black sleeve leaves the cabinet and curves down to the floor, ending in a loose coil beside the foot.

CAMERA AND FRAMING: a near-front three-quarter view, turned about 15 degrees to the left so the right-hand side panel is visible, the camera slightly higher than the top of the cabinet and looking slightly down, so the top surface and the three ports on it are clearly visible; 50 mm lens. The whole machine is in frame, from the ports on top to the curled feet, filling about 85% of the frame height, centred, with an even margin of black around it. 3:4 portrait.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no room, no ceiling, no windows, no chandelier, no duct, no table, no visible floor, no horizon line, no gradient, no haze and no light spill anywhere around the machine. The machine is lit by its own white LED panels and fan rings glowing through the green acrylic, a soft narrow spotlight from directly above that catches the top edges, the manifold and the ports, and a thin cool-white rim light tracing the silhouette so the dark edges separate from the black. The only hint of a floor is a faint soft green reflection and contact shadow directly under the feet, fading straight into black. The light stays on the machine, never on the background.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real gallery photo of a physical art installation, shot on a high-resolution medium-format camera. Ultra-sharp focus across the whole machine, extreme fine detail: true refraction and reflections in the thick green acrylic, faint fingerprints and fine scratches on its surface, the even glow of the white LED panels and fan rings, the rubber suction cups, brushed and mirror-polished steel, tiny LEDs, the weave of the cable sleeve and the tangle of patch cables. Physically accurate materials and light, realistic glow falloff, soft realistic shadows. No CGI look, no plastic toy look, no illustration or 3D-render style, no over-smoothing, no blur. No text, no logos, no watermark, no people, no other objects.
```

### Clip: data surge (seamless loop, recommended)
```
Use the reference image as the exact first frame AND the exact last frame of the video: same framing, machine, lighting and colours. Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The cabinet, the doors, the handles, the racks, the cables, the manifold and the feet never move and the doors stay closed; only light changes and the fans spin.

Second 0-1: the machine idles: the white fan rings spin smoothly, the white LED panels glow steadily, and tiny green and white status LEDs blink at different, irregular rhythms.
Second 1-2.5: a surge arrives from above: the three ports on the top manifold light up green one after another from left to right, then a bright band of green light drops down through the racks unit by unit from top to bottom, each server's LEDs flaring as it passes, the drive activity lights chattering rapidly behind it.
Second 2.5-3.5: at the peak the white LED panels and fan rings flicker twice and flare brighter, and the whole green acrylic case glows intensely for a moment, the patch cables catching the light.
Second 3.5-5: everything settles back: the wave fades, the panels and fan rings return to their steady white glow and the LEDs return to calm, irregular idle blinking, ending exactly as the first frame.

Crisp, precise, hypnotic, photoreal. Seamless loop: the last frame matches the first frame exactly. No sparks, no smoke, no lens flare streaks, no new objects, nothing plugged into the three ports, no people, no text.
```

## Direction 5: Server core (cable target, prompts ready 2026-09-24)

The machine the site's liquid cables plug into. Three user references combined into one object:
image 1 = main structure (black cross sculpture on a post, glowing
windows), image 2 = how boards and wiring are displayed (black rod
scaffold, ornate clear acrylic plates, exposed boards, hanging cables),
image 3 = the liquid unit the tubes connect to (clear acrylic pump
reservoir, thin tubes with tiny clips). Written text-only (no reference
uploads) after multi-image refs produced a turnaround sheet for the robot.
Palette: black #111111, red #E93F30 glow/liquid, stone #E3DCD6 second
liquid, clear acrylic + steel; pure black #000000 background to match the
robot. Site-cable hand-off (confirmed by user 2026-09-24): six open ports
facing up on a manifold bar on top of the reservoir.

Higgsfield: Nano Banana Pro, 16:9, 4K, text only. Seedance 2.0, image to
video, 16:9, 8s, 1080p, start AND end frame = the still (seamless loop).

### Still
```
A hyper-realistic 8K photograph of one machine, seen from one angle only. This is not a character sheet or a collage: no multiple views, no close-up insets, no split panels, no second copy of the machine anywhere in the image.

OVERALL: a freestanding "server" machine that is also a sculpture, about 2.2 metres tall, standing alone in a completely black void. It is one object built from three parts: (1) THE CORE, a tall matte near-black cross-shaped sculpture on a square post, whose deep windows glow red from inside; (2) THE BOARD RIG, a scaffold of thin black rods fixed behind and around the head of the cross, holding clear laser-cut acrylic plates with exposed circuit boards, small screens, speakers and hanging black cables; (3) THE LIQUID UNIT, a clear acrylic reservoir and pump at the foot of the post, from which thin clear tubes of liquid run up into the cross. Colour scheme: matte near-black #111111 dominates, with clear acrylic, brushed steel and black cables, and red #E93F30 as the one accent colour for the glow, the liquid and the small lights, plus warm stone #E3DCD6 as a second liquid colour. There is no orange, no purple, no blue, no pink, no green and no yellow anywhere.

THE CORE: a tall, straight, square-section post, about 20 centimetres wide, rising from a slightly wider, low square foot plate on the ground. The post and the head are made of a dense matte near-black material with a faint grain texture, like charred wood or dark cast metal, softly satin where the light catches the edges. At the top of the post sits an irregular, asymmetric cross-shaped head about 1.2 metres wide, built from chunky, thick, rectangular arms with generously rounded corners and edges, like soft-edged blocks fused together, all in one plane facing the camera. The head's shapes, each with its own window:
- centre: the largest block, sitting directly on top of the post, with a large L-shaped window: a tall rounded rectangle with a smaller rounded square lobe joined to its upper right;
- upper right: a tall vertical arm rising well above the rest of the head, with a long, narrow, vertical rounded slot window;
- upper left of centre: a shorter vertical stub arm rising above the head, with a short vertical rounded slot window;
- left: a long horizontal arm reaching far out to the left, with a long horizontal rounded slot window;
- right: a medium horizontal arm reaching out to the right, with a horizontal rounded slot window;
- lower left: a small short horizontal stub just below the left arm, near the top of the post, with a small horizontal rounded slot window.
Every window is a deep recessed opening with thick walls, filled at the back with a translucent glowing material like lit resin or frosted glass, with soft vertical streaks and depth inside it. The windows glow a rich, saturated red #E93F30, hottest and slightly brighter in their centres and deeper red toward the edges, and this glow softly lights the rounded inner walls and outer rims of the black sculpture.

THE BOARD RIG: fixed to the back of the post and head, and extending a little beyond both sides of the cross's arms, is a symmetrical scaffold of thin matte black carbon-fibre rods, horizontal and vertical, joined with small clear acrylic clamps and black knurled screw knobs, like a lab stand frame. The rig sits behind and around the cross so the cross and all its glowing windows stay fully visible in front and are never covered. Mounted on the rods are clear, laser-cut acrylic plates with ornate, mirror-symmetrical silhouettes, like stylised insect wings or baroque shields with curls, notches and small spikes, each 20 to 45 centimetres tall. The plates carry exposed electronics, arranged symmetrically left and right:
- top centre, above the cross: the largest ornate plate, holding a black circuit board with a small glowing red #E93F30 LED segment readout, rows of small chips and two tiny glass fuses;
- upper left and upper right: two winged plates, each holding a pair of small round black speaker cones;
- far left and far right, level with the cross arms: two tall ornate plates, each holding a small rectangular screen showing an abstract red and white geometric pattern, and a black battery block beneath it;
- lower left and lower right, beside the post: smaller plates holding bare black circuit boards with fine copper traces, capacitors, a tiny black cooling fan and small white connectors;
- a slim plate on the post below the cross holding a small black board with a row of tiny red status LEDs.
Tiny red #E93F30 and white status LEDs dot the boards. Thin matte black cables run from every board along the rods, loop between plates and hang down beside the post in loose, slack curves, with a few small coiled loops of cable and small black cable ties; some cable ends hang almost to the floor. No screen shows readable text.

THE LIQUID UNIT: on the ground to the right of the post's foot stands a rectangular clear acrylic box frame about 50 centimetres tall, held together by four brushed-steel threaded rods with polished cap nuts at the corners. Inside it:
- a tall clear acrylic tank, two thirds full of red #E93F30 liquid, with a layer of fine red foam and tiny bubbles at the surface and bubbles suspended through the liquid;
- beside it, a smaller clear chamber with warm stone #E3DCD6 liquid;
- a small clear pump with a white pump head, driven by a black square stepper motor with black finned heat sinks;
- a small black driver circuit board with fine red, black and white wires, and small white T-connectors and valves.
From the top and bottom of the tanks, many thin, pencil-thin, clear transparent acrylic tubes come out: some carrying red #E93F30 liquid, some stone #E3DCD6 liquid, some clear with tiny bubbles. They bundle loosely and rise in soft, slack curves up beside the post and into the back of the cross, disappearing behind its windows; a few loop back down into the tank, showing the liquid recirculating. Tiny clips sit along the tubes every 10 centimetres or so, in red, stone and white. The tubes are thin and transparent, not thick opaque hoses.

CABLE PORTS: on the flat top of the liquid unit's frame sits a slim matte near-black manifold bar with exactly six small round ports, open and facing straight up, evenly spaced along it. Nothing is plugged into them.

CAMERA AND FRAMING: a near-front view, turned only very slightly to the left, the camera at about the height of the post's middle, a 50 mm lens, looking very slightly up at the cross. The whole machine is in frame, from the top of the tallest arm near the top of the picture to the foot plate and the liquid unit near the bottom, centred, with generous empty black space on both sides. 16:9 landscape.

LIGHT AND BACKGROUND: the background is completely pure black #000000 from edge to edge: a black void with no visible backdrop, no floor, no horizon line, no gradient, no vignette, no haze and no light spill on it anywhere; every pixel around the machine is solid black. The machine is lit by the red glow of its own windows, a soft, narrow top-down spotlight from directly above that catches the top edges of the cross, the rods and the acrylic plates, and a thin cool-white rim light tracing the silhouette so the black parts separate from the black background. The only hint of a floor is a very faint soft contact shadow under the foot plate and the liquid unit, fading straight into black. The red glow lights only the machine, never the background.

STYLE: hyper-realistic 8K photograph, indistinguishable from a real gallery photo of a physical art installation, shot on a high-resolution medium-format camera. Ultra-sharp focus across the whole machine, extreme fine detail: the grain and soft rounded edges of the black sculpture, the depth inside the glowing windows, laser-cut edges and fine scratches on the acrylic plates, the weave of the carbon rods, copper traces and tiny components on the circuit boards, the threads of the steel rods, bubbles and foam in the red liquid, and the tiny clips on the tubes. Physically accurate materials and lighting: true reflections and refraction in the clear acrylic and tubes, realistic glow falloff, soft realistic shadows. No CGI look, no plastic toy look, no illustration or 3D-render style, no over-smoothing, no blur. No text, no logos, no watermark, no signature, no captions, no people, no other objects.
```

### Clip: living server (seamless loop)
```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays completely pure black #000000 the whole time. The machine itself never moves: the cross, the post, the rod scaffold, the acrylic plates, the circuit boards, the hanging black cables and the clear tubes all stay perfectly still in place. Only light and liquid move.

The cross breathes: all the red windows of the cross slowly, smoothly brighten together to a rich, full red #E93F30 glow, then slowly dim down to a low, deep red ember, then brighten again, like calm slow breathing, two full breaths over the 8 seconds (bright at 2 seconds, dim at 4 seconds, bright at 6 seconds, back to the first frame's level at 8 seconds). The glow on the sculpture's rims rises and falls with it.

The board rig stays physically static; only its lights are alive: tiny red and white status LEDs blink and flicker at different, irregular rhythms, the small red LED readout on the top plate changes its digits every second or so, the row of red LEDs on the post plate chases up and down, the two small screens pulse their red and white patterns softly, and the tiny cooling fan spins.

The liquid unit circulates: in the clear tank the red liquid swirls gently, streams of tiny bubbles rise steadily to the surface and the foam drifts and shifts; the stone liquid in the smaller chamber swirls slowly; the white pump head turns. Liquid flows continuously through the thin clear tubes: small bubbles and short slugs of red and stone liquid travel slowly along the tubes from the tank up into the cross and back down into the tank, recirculating.

Calm, hypnotic, precise, photoreal. Seamless loop: the last frame matches the first frame exactly. No sparks, no smoke, no lens flare streaks, no new objects, no new cables, nothing plugged into the six ports, no people, no text.
```

## Direction 4: Collector Android (superseded, 2026-09-24)

Built from five user reference images (six design points): body (seated test android, purple torso,
lime shoulders, white leg armour, on an aluminium test stool), face (white
faceplate over exposed dark mechanics, strap harness), left hand (black
shell, clear glass finger segments, red LED digits), right arm (chrome arm
covered in graffiti stickers, right arm only), legs (as the body ref) and
shoes (glossy white sculpted shell with oval cut-outs over mesh). The prop
(cross sculpture) is a separate standalone image: see "Direction 4 prop". All
recoloured to the Collector palette: White #F1F1F1, Black #111111,
Red #E93F30, Stone #E3DCD6. Background #111111, so the site's cables
switch to their dark style in the bay automatically.

Cable fit: the robot moves (sits, stands), so site cables can't plug into
its body. Instead a rigid black overhead rail is in frame with six
top-facing ports; the site cables plug into those, and six rendered
clear tubes (same look as the site cables) hang from the rail with slack
down to six ports on the robot's back. The rail never moves, so the
hand-off stays aligned. Clip A starts and ends on the same standing pose,
so it loops; clip B starts from that pose.

Higgsfield: Nano Banana Pro, 16:9, 2K, upload the five references in the
order listed in the prompt. Seedance 2.0, image to video, 16:9, 8s,
1080p; clip A start AND end frame = the still, clip B start frame = the
still.

### Still
```
Use the five reference images only for design, in this order: image 1 = the body and legs, image 2 = the face and head, image 3 = the left arm and hand, image 4 = the right arm, image 5 = the shoes. Combine them into one single humanoid android, recoloured to exactly four colours: off-white #F1F1F1, near-black #111111, red #E93F30 and warm stone #E3DCD6, plus bare brushed steel and clear glass for mechanical parts.

The android: an adult-sized humanoid standing upright, relaxed, arms at its sides, in front of a brushed-aluminium test stool (the stool from image 1). Body as image 1: a sculpted matte near-black #111111 torso shell with a small chrome vent on the chest, red #E93F30 rounded shoulder shells, exposed polished steel actuators at the elbows, hips and knees, glossy off-white #F1F1F1 thigh and shin armour with thin black panel lines, stone #E3DCD6 hip covers. Head as image 2: a smooth off-white #F1F1F1 humanoid faceplate with calm closed features covering the front of the face, the side and back of the skull open to show dense near-black mechanics, steel pulleys and fine wiring, a padded red #E93F30 strap harness over the shoulders. Left arm and hand as image 3: a glossy near-black #111111 forearm and palm shell, finger segments of clear glass with steel and stone-coloured joints inside, a small red #E93F30 LED readout on the back of the hand showing "07". Right arm as image 4, right arm only: a chrome mechanical arm covered in layered sticker artwork and hand-drawn graffiti in red #E93F30 and black, keeping the original sticker writing from image 4 exactly as it is: the large red "BETOP" on the back of the hand with its barcode sticker, the "404 NOT FOUND" plate on the wrist, the Russian words "КОД", "ПАМЯТЬ" and "СОПРОТИВЛЕНИЕ" and the red "ERROR" on the forearm, plus the smaller hand-drawn scribbles, small chrome spikes on the knuckles and forearm, thin cables and a thin red glowing tube along the wrist. Shoes as image 5: glossy off-white sculpted shells with large smooth oval cut-outs showing red #E93F30 mesh underneath, no logos.

Back connections: on the upper back, a slim near-black spine module with six round ports, three either side of the spine, just below the shoulder blades. Six thin clear acrylic tubes plug into them, each with a coloured liquid core (two red #E93F30, two stone #E3DCD6, two off-white) and tiny coloured clips along the tube. The tubes rise behind the shoulders with a soft loop of slack and hang from a straight, rigid, matte near-black steel rail that runs horizontally across the very top of the frame. The rail has exactly six small round ports on its top edge, open and facing straight up, evenly spaced across the middle third of the frame, and each tube hangs from one of them. Nothing is plugged into the top of the rail.

Camera: three-quarter view from the front left at chest height, the whole android in frame from the rail at the top to the shoes at the bottom, centred, with some space either side. Background: a flat seamless near-black #111111 studio, soft top-left key light, a subtle rim light, a soft shadow under the stool and feet. Photoreal high-end product photography, crisp detail. No other cables, no text other than the arm stickers and the hand readout, no logos, no people.
```

### Clip A: sit, look around, stand (seamless loop)
```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays flat near-black #111111 and the lighting never changes. The steel rail at the top of the frame and its six ports are bolted rigidly in place and never move; where the six clear tubes hang from the rail they stay fixed, and only the slack lower down moves with the android.

Second 0-2: the android stands in front of the steel stool, then slowly and smoothly sits down on it, hands coming to rest on its knees, the clear tubes on its back swaying gently with the movement.
Second 2-5: seated, it lifts its head and looks up toward the rail, then turns its head slowly to the left, then to the right, as if taking in the room, the exposed mechanics in its skull turning and the small pulleys rotating.
Second 5-8: it faces forward, places its hands on its knees and stands back up in one smooth controlled motion, returning to exactly the same relaxed standing pose as the first frame.

Calm, deliberate, precise, weighty and realistic robotic motion. Seamless loop: the last frame matches the first frame exactly. No new objects, no extra cables, no people, no text changes.
```

### Clip B: faceplate opens, ghost in the shell light (plays once)
```
Locked-off static camera, absolutely no camera movement, no zoom, no pan, no cuts. The background stays flat near-black #111111 at all times and is never lit up; no haze, no fog, no light beams on the backdrop. The steel rail at the top of the frame and its six ports never move; the tubes stay attached at the rail.

Second 0-2: the android stands still. Power arrives: a pulse of red light runs down all six clear tubes from the rail into the ports on its back, the small red readout on its left hand flickers and changes, and it lifts its head slightly toward the camera.
Second 2-5: its off-white faceplate opens like the cyborg faceplate in Ghost in the Shell: precise seams appear across the face and the plate splits into separate interlocking segments that slide and fold outward and back in sequence, revealing a dense glowing interior of fine mechanics.
Second 5-8: an intense cool-white LED light pours out of the opened face, bright and clean, with a soft bloom around the face that lights up the edges of the open segments, the chest and shoulders. The light stays on the android; the background stays near-black. End on the android standing still, face open, white light blazing steady.

Cinematic, precise, awe-inspiring, photoreal. No sparks, no smoke, no explosions, no lens flare streaks, no new cables, no people, no text changes.
```

## Direction 4 props: one standalone sculpture per page

Three props, one per page with a machine: Home = cross sculpture,
Services = six-slab stack, Who We Are (/about) = portal ring (assumed:
the user said "how we work", which is a Home section, not a page). All
share one family look (matte black #111111 rounded blocky forms, deep
rounded windows glowing red #E93F30, loose black cables in the style of
the acrylic electronics installation) and the same camera, lighting and
backdrop, so they read as a set and match the robot scene.

### Home prop: cable-wrapped cross sculpture

Generated on its own (not in the robot scene) so the site can place it as
a separate layer, e.g. beside the robot in the machine section. Lighting,
camera angle and backdrop match the Direction 4 still, so it composites
into that dark bay with no visible edge; for use on light sections it is
cut out on the Mac with Vision's subject-lifting mask. References: the
black cross sculpture with glowing windows (image 1) and the acrylic
electronics installation with loose black cables (image 2, cable style
only). Nano Banana Pro, 16:9 or 4:5, 2K.

```
Use image 1 as the design of the object and image 2 only for the style of the cables. A standalone sculpture photographed on its own: a matte near-black #111111 monolithic square post rising from the floor, topped by a blocky cross-shaped form with rounded arms, as in image 1. Each arm and the centre is inset with a deep rounded window that glows warm red #E93F30 from inside, the only light source on the object. The sculpture is loosely wrapped in cables in the style of image 2: thin matte black cables coiled around the post and draped over the arms, held with small clear acrylic clips, a few tiny exposed circuit boards and one or two cable ties, the loose ends hanging down and pooling in soft coils on the floor around the base.

Camera: three-quarter view from the front left at chest height, the whole sculpture in frame with generous empty space around it, centred. Background: a flat seamless near-black #111111 studio, soft top-left key light, a subtle rim light on the right edge, a soft contact shadow under the base; the red glow lights only the sculpture and a little of the floor beneath it, not the backdrop. Photoreal high-end product photography, crisp detail. No other objects, no text, no logos, no people.
```

### Services prop: six-slab module stack

References: the finished Home prop as image 1 (style and lighting), the
acrylic electronics installation as image 2 (cable style only). Six slabs
= the six primary services.

```
Use image 1 only for the material, lighting, camera angle and overall style, and image 2 only for the style of the cables. A standalone sculpture photographed on its own, from the same family as image 1: a waist-high stack of six thick, rounded-edge matte near-black #111111 slabs, each slab slightly offset and rotated from the one below so the stack twists gently upward, standing on a low square plinth. Each slab has one long, deep, rounded slot window cut into its front edge that glows warm red #E93F30 from inside, the only light source on the object. The stack is loosely wrapped in cables in the style of image 2: thin matte black cables threaded between the slabs and coiled around the plinth, held with small clear acrylic clips, a few tiny exposed circuit boards and one or two cable ties, the loose ends hanging down and pooling in soft coils on the floor.

Camera: three-quarter view from the front left at chest height, the whole sculpture in frame with generous empty space around it, centred. Background: a flat seamless near-black #111111 studio, soft top-left key light, a subtle rim light on the right edge, a soft contact shadow under the base; the red glow lights only the sculpture and a little of the floor beneath it, not the backdrop. Photoreal high-end product photography, crisp detail. No other objects, no text, no logos, no people.
```

### Who We Are prop: portal ring

References: the finished Home prop as image 1 (style and lighting), the
acrylic electronics installation as image 2 (cable style only). The ring
echoes the backlit "Portaal" circuit board the user shared earlier (a ring
of lights), and reads as one person carrying a project full circle.

```
Use image 1 only for the material, lighting, camera angle and overall style, and image 2 only for the style of the cables. A standalone sculpture photographed on its own, from the same family as image 1: a thick, upright matte near-black #111111 ring about as tall as a person's chest, its outer edge softly rounded, standing on a short square post and plinth. Set into the inner edge of the ring, all the way around, is a continuous deep rounded channel that glows warm red #E93F30 from inside, and a row of small rounded windows is spaced evenly around the ring's front face, each glowing the same red, the only light source on the object. The ring is loosely wrapped in cables in the style of image 2: thin matte black cables wound around one side of the ring and down the post, held with small clear acrylic clips, a few tiny exposed circuit boards and one or two cable ties, the loose ends hanging down and pooling in soft coils on the floor.

Camera: three-quarter view from the front left at chest height, the whole sculpture in frame with generous empty space around it, centred. Background: a flat seamless near-black #111111 studio, soft top-left key light, a subtle rim light on the right edge, a soft contact shadow under the base; the red glow lights only the sculpture and a little of the floor beneath it, not the backdrop. Photoreal high-end product photography, crisp detail. No other objects, no text, no logos, no people.
```

## Earlier draft: pole tank (superseded)
The machine sits in the footer's dark "machine bay" and is where every page's
cables end. It is a sculpture, not a server rack: built from three references
(the pole-mounted octagonal fish tank, the acrylic pump installation with
coloured liquid tubes, and the spiky LED sculpture), with a praying-mantis
reading.

The site draws the cables in code and plugs them **down into rubber boot
connectors on two crossarms, five boots per arm**, from above. So the render
must:

- be a straight-on front view (no perspective), centred, symmetrical
- have two horizontal crossarms, one each side of the central pole, each with
  **five empty boot connectors on top, openings facing straight up**
- have **no hoses or cables plugged into the boots** (the site draws those)
- sit on a flat background of `#051214` so it drops into the bay cleanly

The code placeholder (`src/components/cables/machine-bay.tsx`) already uses
this layout; once a render is chosen, the boot markers are moved to match it.

Palette: brushed steel and gunmetal, clear acrylic, liquid in violet
`#8B5CFF` to magenta `#FF5FD2`, teal light `#7FD6DC`, one goldfish amber
`#FF9F43` accent.

---

## 1. Nano Banana Pro: the machine (still)

Aspect ratio 16:9. Generate 4, pick one, then iterate.

```
Front orthographic view of a sculptural sci-fi machine called "Mantis Core",
perfectly centred and symmetrical, camera dead level, no perspective, no
tilt. Museum-quality product render, cyberpunk art-installation mood.

Structure: a single vertical steel pole rising from the bottom of the frame.
At the top of the pole, an octagonal tank made of thick clear acrylic, held
in a square brushed-steel frame with drilled bolt holes. The tank is half
filled with a glowing liquid that shifts from violet #8B5CFF at the surface
to magenta #FF5FD2 at the bottom, with small bubbles suspended in it. Above
the tank, the steel frame rises into an angular silhouette that reads like
a praying mantis head: a narrow triangular crown with two small round lamp
"eyes" glowing teal #7FD6DC.

Crossarms: halfway down the pole, two long horizontal steel crossarms, one
reaching left and one reaching right, each braced to the pole by a diagonal
strut shaped like a folded mantis foreleg. On top of each crossarm sit five
evenly spaced black ribbed rubber boot connectors, openings pointing
straight up. All ten boots are EMPTY: no hoses, no cables, nothing plugged
in.

Details: a small black LED readout panel bolted to the pole, glowing teal
monospace digits; a compact square cooling fan unit clamped to the pole
below the crossarms; thin strips of red-and-teal LED matrix running up the
pole like the spines of a sculpture; a small stencilled label "MANTIS //
CORE_01"; one tiny goldfish-amber #FF9F43 warning tag.

Lighting: dark and cinematic. The liquid tank is the main light source,
casting violet-magenta glow onto the steel; teal rim light traces the
edges; faint haze. Background: flat solid #051214, completely plain, no
room, no floor, no props.

Sharp focus everywhere, no depth of field, no people, no hoses, no cables,
no text other than the label and the readout digits.
```

### Using your own reference images

Attach up to 3 images and tell the model exactly what each is for, at the
top of the prompt:

```
Image 1 (pole with octagonal fish tank): use for the overall structure,
the octagonal tank in a square frame, the crossarms and the rubber boots.
Image 2 (acrylic pump installation): use for the clear acrylic material
and the glowing coloured liquid.
Image 3 (spiky LED sculpture): use only for the dark cinematic mood and
the LED matrix strips.
Do not copy any hoses or cables from the references. Keep the camera
straight-on and the background flat #051214 as described below.
```

If proportions drift, attach a screenshot of the placeholder machine in the
footer as a layout reference ("match this layout exactly").

## 2. Nano Banana Pro: powered-off twin (optional)

Input: the chosen render from step 1.

```
Same machine, same framing, same camera, identical in every detail, but
powered off: the liquid is dark and still, LEDs, lamps and readout are off,
fan stopped, no glow or haze, only faint cool ambient light on the steel
edges. Background stays flat #051214.
```

Lets the site switch the machine on as the cables reach it.

## 3. Seedance 2.0: idle loop (image to video)

Input: the chosen still from step 1. 5 seconds, 16:9, highest quality.

```
Locked-off static camera, absolutely no camera movement, no zoom, no pan.
The machine and its crossarms stay perfectly still in exactly the same
position. Only these things move: the glowing liquid in the octagonal
tank sways gently and bubbles rise slowly through it, the cooling fan
spins steadily, the LED matrix strips on the pole ripple in a slow pulse,
the readout digits flicker, the two teal lamp eyes breathe softly.
No new objects, no hoses, no cables, no people, no text changes.
Seamless loop: the last frame matches the first frame.
```

The boots must not move, or the cables will not line up. If anything
drifts, add "the frame, pole, crossarms and boots are completely rigid and
motionless" and re-run. Export MP4; I'll compress it and keep the still as
the poster and reduced-motion fallback.
