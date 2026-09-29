# Mantis strobe reel: CapCut package (revision 4)

## What's in the package

| File | What it is |
|---|---|
| `mantis-strobe-rev4.mp4` | The finished reel with sound. Post this as-is if you don't want to change anything. |
| `mantis-strobe-rev4-video-only.mp4` | The same video with no sound. Use this as the base in CapCut. |
| `mantis-strobe-score-full.wav` | The full soundtrack (music + sound effects), exactly as in the finished reel. |
| `mantis-strobe-score-music.wav` | Music only: heartbeat, drone, kick, bassline, riser, strobe chords, end hit. |
| `mantis-strobe-score-sfx.wav` | Sound effects only: glass chimes, zoom swishes, whoosh, impact, glitch blips, end ring. |
| `markers.md` | Section times, every beat and every image cut. |

The two videos are sent in the chat (too large for the repo). The WAVs and markers are in this folder on
the `claude/retry-imx3tn` branch. Together the music and SFX files sound like the full file; use them
separately when you want to swap or rebalance one side.

Specs: 1080 x 1920 (9:16), 30 fps, 16.0 s, 120 BPM. Audio 48 kHz stereo WAV.

## Key moments

| Time | Moment |
|---|---|
| 0.0 s | Reveal: 10 hero images, one per beat |
| 5.0 s | Build: white flash, whoosh, beat doubles |
| **11.5 s** | **Drop: strobe starts** (RGB split, shake, glitch burst) |
| 14.5 s | End card: logo lands on the sub hit |

## Set it up in CapCut (desktop)

1. Put all the files in one folder, e.g. `Movies/Mantis Strobe`. Don't move or rename them after
   importing, because CapCut links to them where they are.
2. New project → **Import** → add `mantis-strobe-rev4-video-only.mp4` and the three WAV files.
3. Drag the video onto the main track at 0:00. Check the project ratio is **9:16** and 30 fps.
4. Drag `mantis-strobe-score-music.wav` and `mantis-strobe-score-sfx.wav` onto audio tracks, both at
   0:00 (or just `mantis-strobe-score-full.wav` if you won't separate them).
5. Add markers at **5.0 s, 11.5 s and 14.5 s** (select the timeline, move the playhead, press **M**) so
   the key moments are visible while you work.

## Ideas for finishing touches

- **Effects:** add a glitch or shake effect on the drop at 11.5 s, a flash or light leak at 5.0 s, or
  a zoom/lens effect on the end card at 14.5 s. Keep effects off the logo area if it gets hard to read.
- **Sound:** layer CapCut sound effects (a bigger impact at 11.5 s, a riser from 9.5 s, a whoosh at
  14.5 s) on top of the SFX track, and lower the volume of either stem to rebalance.
- **Swap the music:** mute the music track and add a CapCut track from the **Commercial** section only
  (other tracks may be muted when a business account posts them to Instagram). Line its drop up with
  11.5 s.
- **Add Instagram audio instead:** export without the music and add the sound in the Instagram app
  when posting; drag its start so the drop lands at 11.5 s.

## Export

Export at **1080p, 30 fps**, with the highest bitrate setting CapCut offers (Recommended or Higher),
H.264 or HEVC. Start the Instagram caption with "⚠️ Flashing images", because the strobe section
flashes rapidly.
