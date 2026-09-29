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
LW = 560
logo = logo.resize((LW, round(logo.height * LW / logo.width)), Image.LANCZOS)
LX, LY = (W - LW) // 2, (H - logo.height) // 2
mask = logo.split()[3]

mark_src = Image.open(f'{S}/strobe/mark-white.png').convert('RGBA')   # mark only, flashes
MW = 580
OFF, INK, JADE = (247, 241, 237), (20, 20, 20), (83, 177, 84)
from PIL import ImageFilter, ImageEnhance
_marks = {}
def mark_at(scale):
    """Mask + shadow for the mark at a given pulse scale (cached per 1% step)."""
    key = round(scale, 2)
    if key not in _marks:
        w = round(MW * key)
        m = mark_src.resize((w, round(mark_src.height * w / mark_src.width)), Image.LANCZOS).split()[3]
        sh = m.filter(ImageFilter.GaussianBlur(18)).point(lambda v: int(v * 0.55))
        _marks[key] = (m, sh)
    return _marks[key]

# soft spotlight: a blurred, darkened disc behind the logo so it always reads
spot = Image.new('L', (W, H), 0)
ImageDraw.Draw(spot).ellipse((W / 2 - 430, H / 2 - 430, W / 2 + 430, H / 2 + 430), fill=255)
spot = spot.filter(ImageFilter.GaussianBlur(150))
def spotlight(frame):
    quiet = ImageEnhance.Brightness(frame.filter(ImageFilter.GaussianBlur(10))).enhance(0.42)
    return Image.composite(quiet, frame, spot)

def with_logo(frame, inverted, scale=1.0):
    color = JADE if inverted else OFF
    m, sh = mark_at(scale)
    x, y = (W - m.width) // 2, (H - m.height) // 2
    frame = spotlight(frame)
    frame.paste(Image.new('RGB', m.size, (0, 0, 0)), (x, y + 10), sh)
    frame.paste(Image.new('RGB', m.size, color), (x, y), m)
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
import math
for i, (n, inv, sec) in enumerate(timeline):
    pulse = 1 + 0.07 * math.exp(-(i % 15) / 3.0)   # punch-in on every beat
    frame = end_card(inv) if n is None else with_logo(img(n)[1 if inv else 0], inv, pulse)
    p.stdin.write(frame.tobytes())
p.stdin.close(); p.wait()
# cut list for syncing audio
cuts, prev = [], None
for i, (n, inv, sec) in enumerate(timeline):
    if (n, inv) != prev: cuts.append({'frame': i, 't': round(i / FPS, 4), 'image': n, 'inverted': inv, 'section': sec})
    prev = (n, inv)
json.dump(cuts, open(out.replace('.mp4', '-cuts.json'), 'w'), indent=1)
print('frames', len(timeline), 'seconds', len(timeline) / FPS, 'cuts', len(cuts))
