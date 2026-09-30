# Mantis strobe reel: CapCut package (final, revision 21)

## What's in the package

| File | What it is |
|---|---|
| `mantis-strobe-final.mp4` | The finished reel with the melodic techno score. Post this as-is if you don't want to change anything. |
| `mantis-strobe-final-video-only.mp4` | The same video with no sound. Use this as the base in CapCut. |
| `mantis-strobe-score-full.wav` | The full soundtrack (music + sound effects), exactly as in the finished reel. |
| `mantis-strobe-score-music.wav` | Music only (melodic techno, 128.57 BPM, Am-G-F-E: warm saw arpeggio with octave jumps, low pads, rumble, rolling bass, claps and hats, riser, gliding dark lead in the drop, end hit). |
| `mantis-strobe-score-sfx.wav` | Sound effects only, each on the exact frame of its cut: a thud on every image and card, a snap on every flip to the negative (reveal, build, cards), one blip per image in the strobe, plus the grid-locked riser and snare roll, drop impact and glitch crackles on the warning (no bells). |
| `markers.md` | Section times, every beat and every image cut. |

The two videos are sent in the chat (too large for the repo). The WAVs and markers are in this folder on
the `claude/retry-imx3tn` branch. Together the music and SFX files sound like the full file; use them
separately when you want to swap or rebalance one side.

Look (after the Aurea and Ecwora reference reels): every image in its original colours (rich greens kept), shown positive then negative (brightness flipped, colours kept, so greens stay green). A small static logo (228 px wide) sits in the centre and flips between off-white and near-black with the frame, with hairline crosshairs or frames and small mono labels (index number, studio name, Johannesburg coordinates). Three brand cards: an app icon with a jade glow, the "mantis studio" wordmark, and a browser bar with mantisstudio.co.za. No RGB split, shake or light leaks: clean cuts only.

Specs: 1080 x 1920 (9:16), 30 fps, 21.00 s (45 beats at 128.57 BPM, 14 frames per beat). Audio 48 kHz stereo WAV.

## Key moments

| Time | Moment |
|---|---|
| 0.00 s | Warning card, text only: "WARNING / FLASHING IMAGES" (glitches in, small glitch on the third beat) |
| 1.40 s | App-icon card: dark tile with jade glow, then its negative |
| 2.33 s | Reveal: 14 images, one per beat, each positive then negative |
| 8.87 s | Wordmark card: light, then dark |
| 9.80 s | Build: kick in; images every half-beat |
| 13.53 s | Riser into the drop |
| **15.40 s** | **Drop: strobe starts**, images every 16th (big impact, lead) |
| 18.67 s | Browser-bar card: light, then dark |
| 19.60 s | End card: sub hit, slow zoom, fades to black so the loop is seamless |

## Set it up in CapCut (desktop)

1. Put all the files in one folder, e.g. `Movies/Mantis Strobe`. Don't move or rename them after
   importing, because CapCut links to them where they are.
2. New project → **Import** → add `mantis-strobe-final-video-only.mp4` and the three WAV files.
3. Drag the video onto the main track at 0:00. Check the project ratio is **9:16** and 30 fps.
4. Drag `mantis-strobe-score-music.wav` and `mantis-strobe-score-sfx.wav` onto audio tracks, both at
   0:00 (or just `mantis-strobe-score-full.wav` if you won't separate them).
5. Add markers at **9.80 s, 15.40 s and 19.60 s** (select the timeline, move the playhead, press **M**) so
   the key moments are visible while you work.

## Ideas for finishing touches

- **Effects:** add a glitch or shake effect on the drop at 15.40 s, a flash at 9.80 s, or a zoom/lens
  effect on the end card at 19.60 s. Keep effects off the logo area if it gets hard to read.
- **Sound:** layer CapCut sound effects (a bigger impact at 15.40 s, a riser from 13.53 s, a whoosh at
  19.60 s) on top of the SFX track, and lower the volume of either stem to rebalance.
- **Swap the music:** mute the music track and add a CapCut track from the **Commercial** section only
  (other tracks may be muted when a business account posts them to Instagram). Line its drop up with
  15.40 s.
- **Add Instagram audio instead:** export without the music and add the sound in the Instagram app
  when posting; drag its start so the drop lands at 15.40 s.

## Export

Export at **1080p, 30 fps**, with the highest bitrate setting CapCut offers (Recommended or Higher),
H.264 or HEVC. Start the Instagram caption with "⚠️ Flashing images", because the strobe section
flashes rapidly.
