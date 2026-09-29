# Mantis strobe reel: CapCut package (revision 7)

## What's in the package

| File | What it is |
|---|---|
| `mantis-strobe-rev7.mp4` | The finished reel with the melodic techno score. Post this as-is if you don't want to change anything. |
| `mantis-strobe-rev6-video-only.mp4` | The same video with no sound. Use this as the base in CapCut. |
| `mantis-strobe-score-full.wav` | The full soundtrack (music + sound effects), exactly as in the finished reel. |
| `mantis-strobe-score-music.wav` | Music only (melodic techno, 120 BPM, A minor: arpeggio, pads, rolling bass, kick, riser, drop stabs, end hit). |
| `mantis-strobe-score-sfx.wav` | Sound effects only: glass chimes, zoom swishes, whooshes, noise riser, drop impact, glitch blips. |
| `markers.md` | Section times, every beat and every image cut. |

The two videos are sent in the chat (too large for the repo). The WAVs and markers are in this folder on
the `claude/retry-imx3tn` branch. Together the music and SFX files sound like the full file; use them
separately when you want to swap or rebalance one side.

Specs: 1080 x 1920 (9:16), 30 fps, 17.5 s (1.5 s flashing warning + 16 s reel), 120 BPM. Audio 48 kHz stereo WAV.

## Key moments

| Time | Moment |
|---|---|
| 0.0 s | Flashing warning card |
| 1.5 s | Reveal: first mantis fades up from black; 10 hero images, one per beat |
| 6.5 s | Build: white flash, light leak, whoosh, beat doubles |
| 11.0 s | Riser: tension build into the drop |
| **13.0 s** | **Drop: strobe starts** (slice glitch, RGB split, shake, big impact) |
| 16.0 s | End card: logo lands, slow zoom, then fades to black so the loop is seamless |

## Set it up in CapCut (desktop)

1. Put all the files in one folder, e.g. `Movies/Mantis Strobe`. Don't move or rename them after
   importing, because CapCut links to them where they are.
2. New project → **Import** → add `mantis-strobe-rev6-video-only.mp4` and the three WAV files.
3. Drag the video onto the main track at 0:00. Check the project ratio is **9:16** and 30 fps.
4. Drag `mantis-strobe-score-music.wav` and `mantis-strobe-score-sfx.wav` onto audio tracks, both at
   0:00 (or just `mantis-strobe-score-full.wav` if you won't separate them).
5. Add markers at **6.5 s, 13.0 s and 16.0 s** (select the timeline, move the playhead, press **M**) so
   the key moments are visible while you work.

## Ideas for finishing touches

- **Effects:** add a glitch or shake effect on the drop at 13.0 s, a flash or light leak at 6.5 s, or
  a zoom/lens effect on the end card at 16.0 s. Keep effects off the logo area if it gets hard to read.
- **Sound:** layer CapCut sound effects (a bigger impact at 13.0 s, a riser from 11.0 s, a whoosh at
  16.0 s) on top of the SFX track, and lower the volume of either stem to rebalance.
- **Swap the music:** mute the music track and add a CapCut track from the **Commercial** section only
  (other tracks may be muted when a business account posts them to Instagram). Line its drop up with
  13.0 s.
- **Add Instagram audio instead:** export without the music and add the sound in the Instagram app
  when posting; drag its start so the drop lands at 13.0 s.

## Export

Export at **1080p, 30 fps**, with the highest bitrate setting CapCut offers (Recommended or Higher),
H.264 or HEVC. Start the Instagram caption with "⚠️ Flashing images", because the strobe section
flashes rapidly.
