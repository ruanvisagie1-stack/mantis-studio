"""Mantis strobe reel: images flash, each followed by an inverted copy, under the
logo on a Difference blend; ends on the logo. 30 fps, 120 BPM grid (15 frames/beat)."""
import glob, json, subprocess, sys
from PIL import Image, ImageChops, ImageDraw, ImageFont, ImageOps
import imageio_ffmpeg

REPO = '/home/user/mantis-studio'
S = sys.argv[1]
W, H, FPS = 1080, 1920, 30
IMGS = sorted(glob.glob(f'{REPO}/marketing/strobe-reel/images/hf_*.jpg'))
assert len(IMGS) == 25, len(IMGS)

# numbers = position in the folder (by generation time), 1-based
REVEAL = [1, 18, 5, 2, 11, 14, 9, 16, 21, 10]
BUILD = [3, 7, 15, 8, 4, 12, 19, 24, 13, 25, 20, 23, 17, 6] + REVEAL
STROBE = [1, 18, 5, 2, 11, 14, 9, 16, 21, 10, 3, 7, 15, 8, 4, 12, 19, 24, 13, 25, 20, 23, 17, 6, 22]

def spread(n_items, total):
    """Frame counts per item that add up exactly to total."""
    out, acc = [], 0.0
    for i in range(n_items):
        nxt = round(total * (i + 1) / n_items)
        out.append(nxt - round(acc)); acc = total * (i + 1) / n_items
    return out

cache = {}
def img(n):
    if n not in cache:
        im = Image.open(IMGS[n - 1]).convert('RGB')
        im = ImageOps.fit(im, (W, H), Image.LANCZOS)
        cache[n] = (im, ImageOps.invert(im))
    return cache[n]

logo = Image.open(f'{S}/strobe/logo-white.png').convert('RGBA')   # mark + wordmark, end card
LW = 380
logo = logo.resize((LW, round(logo.height * LW / logo.width)), Image.LANCZOS)
LX, LY = (W - LW) // 2, (H - logo.height) // 2
mask = logo.split()[3]

mark = Image.open(f'{S}/strobe/mark-white.png').convert('RGBA')   # mark only, flashes
MW = 480
mark = mark.resize((MW, round(mark.height * MW / mark.width)), Image.LANCZOS)
MX, MY = (W - MW) // 2, (H - mark.height) // 2
mmask = mark.split()[3]
from PIL import ImageFilter
shadow_mask = mmask.filter(ImageFilter.GaussianBlur(14)).point(lambda v: int(v * 0.35))

OFF, INK, JADE = (247, 241, 237), (20, 20, 20), (83, 177, 84)
def solid(color):
    return Image.new('RGB', mark.size, color)

def with_logo(frame, inverted):
    """Solid mark: jade on inverted flashes; otherwise off-white or near-black,
    whichever contrasts with the image behind it."""
    if inverted:
        color = JADE
    else:
        region = frame.crop((MX, MY, MX + MW, MY + mark.height)).convert('L').resize((32, 32))
        lum = sum(region.tobytes()) / 1024
        color = INK if lum > 140 else OFF
    shade = INK if color != INK else OFF
    frame = frame.copy()
    frame.paste(solid(shade), (MX, MY + 6), shadow_mask)
    frame.paste(solid(color), (MX, MY), mmask)
    return frame

timeline = []  # (image number or None, inverted?, section)
for n in REVEAL:                                   # 10 beats
    timeline += [(n, False, 'reveal')] * 12 + [(n, True, 'reveal')] * 3
for n, k in zip(BUILD, spread(len(BUILD), 13 * 15)):   # 13 beats
    timeline += [(n, False, 'build')] * (k - 3) + [(n, True, 'build')] * 3
for n, k in zip(STROBE, spread(len(STROBE), 6 * 15)):  # 6 beats
    a = (k + 1) // 2
    timeline += [(n, False, 'strobe')] * a + [(n, True, 'strobe')] * (k - a)
END = 3 * 15                                        # 3 beats
timeline += [(None, i < 2, 'end') for i in range(END)]
assert len(timeline) == 480, len(timeline)

font = ImageFont.truetype(f'{S}/fonts/Fragment_Mono_Regular.ttf', 30)
def end_card(flash):
    bg, fg = ((247, 241, 237), (30, 30, 30)) if flash else ((0, 0, 0), (247, 241, 237))
    f = Image.new('RGB', (W, H), bg)
    tint = Image.new('RGBA', logo.size, fg + (255,)); tint.putalpha(mask)
    f.paste(tint, (LX, LY), tint)
    d = ImageDraw.Draw(f); t = 'MANTISSTUDIO.CO.ZA'
    tw = d.textlength(t, font=font); d.text(((W - tw) / 2, LY + logo.height + 90), t, font=font, fill=fg)
    return f

ff = imageio_ffmpeg.get_ffmpeg_exe()
out = sys.argv[2]
p = subprocess.Popen([ff, '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                      '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16',
                      '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
for n, inv, sec in timeline:
    frame = end_card(inv) if n is None else with_logo(img(n)[1 if inv else 0], inv)
    p.stdin.write(frame.tobytes())
p.stdin.close(); p.wait()
# cut list for syncing audio
cuts, prev = [], None
for i, (n, inv, sec) in enumerate(timeline):
    if (n, inv) != prev: cuts.append({'frame': i, 't': round(i / FPS, 4), 'image': n, 'inverted': inv, 'section': sec})
    prev = (n, inv)
json.dump(cuts, open(out.replace('.mp4', '-cuts.json'), 'w'), indent=1)
print('frames', len(timeline), 'seconds', len(timeline) / FPS, 'cuts', len(cuts))
