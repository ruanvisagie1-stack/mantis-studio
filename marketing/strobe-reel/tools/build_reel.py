"""Mantis strobe reel, revision 20: the Aurea / Ecwora look.
Images in their original colours, every image shown positive then negative
(brightness inverted, greens stay green), a small static logo that flips ink with the frame,
hairline crosshairs and mono labels, and three brand cards (app icon, wordmark, browser bar).
30 fps, 128.57 BPM grid (14 frames per beat).
Usage: python3 build_reel_v18.py <scratchpad> <out.mp4>"""
import glob, json, math, subprocess, sys, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps
import imageio_ffmpeg

REPO = '/home/user/mantis-studio'
S = sys.argv[1]
W, H, FPS = 1080, 1920, 30
BF = 14
IMGS = sorted(glob.glob(f'{REPO}/marketing/strobe-reel/images/hf_*.jpg'))
assert len(IMGS) == 25, len(IMGS)

REVEAL = [1, 18, 17, 5, 2, 11, 25, 9, 20, 21, 7, 16, 22, 10]
BUILD = [3, 7, 15, 8, 4, 12, 19, 24, 13, 25, 20, 23, 17, 6, 1, 18, 5, 2, 11, 14, 9, 16, 21, 10]
STROBE = [1, 18, 5, 2, 11, 14, 9, 16, 21, 10, 3, 7, 15, 8, 4, 12, 19, 24, 13, 25, 20, 23, 17, 6, 22]
assert set(REVEAL + BUILD + STROBE) == set(range(1, 26))

OFF, INK, JADE = (247, 241, 237), (20, 20, 20), (83, 177, 84)
MONO = f'{S}/fonts/Fragment_Mono_Regular.ttf'
SANS = f'{S}/fonts/Switzer_Variable_Regular.ttf'
def mono(px): return ImageFont.truetype(MONO, px)
def sans(px): return ImageFont.truetype(SANS, px)
f_lab, f_lab_s = mono(21), mono(17)

# ---------------------------------------------------------------- grade
def grade(im):
    """Greyscale everything except green hues, which get more saturation."""
    a = np.asarray(im).astype(np.float32)
    hsv = np.asarray(im.convert('HSV')).astype(np.float32)
    h, s = hsv[..., 0], hsv[..., 1]
    d = np.minimum(np.abs(h - 85), 255 - np.abs(h - 85))           # PIL hue 0-255, green ~85
    w = (np.clip(1 - d / 34, 0, 1) * np.clip((s - 25) / 60, 0, 1))[..., None]
    y = (a @ np.array([0.299, 0.587, 0.114], np.float32))[..., None]
    grey = (y - 128) * 1.12 + 128                                    # a touch more contrast
    col = y + (a - y) * 1.5                                          # greens pushed harder
    return Image.fromarray(np.clip(grey * (1 - w) + col * w, 0, 255).astype(np.uint8))

def negative(im):
    """Photo negative of brightness only: whites go black, greens stay green."""
    ycc = np.asarray(im.convert('YCbCr')).copy()
    ycc[..., 0] = 255 - ycc[..., 0]
    return Image.fromarray(ycc, 'YCbCr').convert('RGB')

cache = {}
def img(n):
    if n not in cache:
        im = ImageOps.fit(Image.open(IMGS[n - 1]).convert('RGB'), (W, H), Image.LANCZOS)
        g = im                                   # rev 19: original colours, no grade
        cache[n] = (g, negative(g))
    return cache[n]

# ---------------------------------------------------------------- logo + overlays
mark_src = Image.open(f'{S}/strobe/mark-white.png').convert('RGBA')
def mark_mask(w):
    return mark_src.resize((w, round(mark_src.height * w / mark_src.width)), Image.LANCZOS).split()[3]
MW = 228                                    # rev 20: 20% bigger than rev 19 (190)
MARK = mark_mask(MW)
CX, CY = W // 2, H // 2

def lum(im, box):
    return float(np.asarray(im.crop(box).convert('L').resize((24, 24))).mean())
def ink_for(im, box):
    return INK if lum(im, box) > 135 else OFF

def text(d, xy, s, fnt, fill, anchor='la'):
    d.text(xy, s, font=fnt, fill=fill, anchor=anchor)

COORD = '26.2041° S, 28.0473° E'
BLURBS = [['MANTIS STUDIO', 'BRAND / WEB / MOTION', 'JOHANNESBURG, ZA'],
          ['DESIGN THAT MOVES', 'IDENTITY SYSTEMS', 'EST. 2026'],
          ['VISUAL IDENTITY', 'CAMPAIGN / SOCIAL', 'MANTISSTUDIO.CO.ZA']]

def overlay(frame, n):
    """Small static mark in contrasting ink plus one of three hairline layouts."""
    f = frame.copy()
    x, y = CX - MARK.width // 2, CY - MARK.height // 2
    col = ink_for(f, (x, y, x + MARK.width, y + MARK.height))
    f.paste(Image.new('RGB', MARK.size, col), (x, y), MARK)
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    gcol = ink_for(f, (0, 0, W, H))
    line = gcol + (120,)
    solid = gcol + (235,)
    v = n % 3
    gap = 150
    if v == 0:                                     # crosshair through the mark, labels on the arms
        d.line([(0, CY), (CX - gap, CY)], fill=line, width=1)
        d.line([(CX + gap, CY), (W, CY)], fill=line, width=1)
        d.line([(CX, 0), (CX, CY - gap)], fill=line, width=1)
        d.line([(CX, CY + gap), (CX, H)], fill=line, width=1)
        for px, py in [(CX - gap, CY), (CX + gap, CY), (CX, CY - gap), (CX, CY + gap)]:
            d.rectangle([px - 3, py - 3, px + 3, py + 3], fill=solid)
        text(d, (CX + gap + 24, CY - 34), f'MS—{n:03d}', f_lab, solid)
        text(d, (CX + 14, CY - gap - 14), COORD, f_lab_s, solid, 'ld')
        for k, s in enumerate(BLURBS[n % 3]):
            text(d, (CX - gap - 24, CY + 24 + k * 26), s, f_lab_s, solid, 'ra')
    elif v == 1:                                   # frame with corner squares, labels in the corners
        x0, y0, x1, y1 = 150, CY - 470, W - 150, CY + 470
        d.rectangle([x0, y0, x1, y1], outline=line, width=1)
        for px, py in [(x0, y0), (x1, y0), (x0, y1), (x1, y1)]:
            d.rectangle([px - 5, py - 5, px + 5, py + 5], fill=solid)
        text(d, (x0 + 16, y0 + 16), f'MS—{n:03d}', f_lab, solid)
        text(d, (x1 - 16, y0 + 16), 'MANTIS STUDIO', f_lab_s, solid, 'ra')
        text(d, (x0 + 16, y1 - 16), COORD, f_lab_s, solid, 'ld')
        text(d, (x1 - 16, y1 - 16), f'{n:02d} / 25', f_lab_s, solid, 'rd')
    else:                                          # text block beside the mark, one ruler line
        bx = CX + MW // 2 + 40
        d.line([(bx, CY - 60), (W - 90, CY - 60)], fill=line, width=1)
        text(d, (bx, CY - 44), f'MS—{n:03d}', f_lab, solid)
        for k, s in enumerate(BLURBS[(n + 1) % 3]):
            text(d, (bx, CY - 6 + k * 26), s, f_lab_s, solid)
        text(d, (90, H - 330), COORD, f_lab_s, solid)
    f.paste(lay, (0, 0), lay)
    return f

# ---------------------------------------------------------------- brand cards
def rrect(d, box, r, **kw): d.rounded_rectangle(box, radius=r, **kw)

def icon_card():
    """App icon: dark rounded tile with a jade glow, mark inside, hairlines to tiny labels."""
    f = Image.new('RGB', (W, H), (10, 10, 10))
    s = 300; box = (CX - s // 2, CY - s // 2, CX + s // 2, CY + s // 2)
    glow = Image.new('L', (W, H), 0); rrect(ImageDraw.Draw(glow), box, 64, outline=255, width=26)
    glow = glow.filter(ImageFilter.GaussianBlur(22))
    f.paste(Image.new('RGB', (W, H), JADE), (0, 0), glow.point(lambda v: int(v * 0.8)))
    d = ImageDraw.Draw(f)
    rrect(d, box, 64, fill=(26, 28, 26), outline=(110, 200, 110), width=5)
    m = mark_mask(150); f.paste(Image.new('RGB', m.size, OFF), (CX - m.width // 2, CY - m.height // 2), m)
    grey = (120, 120, 120)
    for (x0, y0, x1, y1), lab, anc in [((box[0] - 20, CY, 170, CY), 'IDENTITY', 'rm'),
                                       ((box[2] + 20, CY, W - 170, CY), 'MOTION', 'lm'),
                                       ((CX, box[1] - 20, CX, box[1] - 110), 'BRAND', 'md'),
                                       ((CX, box[3] + 20, CX, box[3] + 110), 'WEB', 'ma')]:
        d.line([(x0, y0), (x1, y1)], fill=(70, 70, 70), width=1)
        rrect(d, (x1 - 3, y1 - 3, x1 + 3, y1 + 3), 1, fill=grey)
        off = {'rm': (-14, 0), 'lm': (14, 0), 'md': (0, -14), 'ma': (0, 14)}[anc]
        text(d, (x1 + off[0], y1 + off[1]), lab, f_lab_s, grey, anc)
    text(d, (CX, H - 380), 'MANTIS STUDIO — 2026', f_lab_s, grey, 'mm')
    return f

def wordmark_card():
    """Mark + 'mantis studio' lockup, soft grey on off-white (its negative is the dark beat)."""
    f = Image.new('RGB', (W, H), (243, 241, 238)); d = ImageDraw.Draw(f)
    fnt = sans(132); t = 'mantis studio'
    m = mark_mask(120)
    tw = d.textlength(t, font=fnt); total = m.width + 34 + tw
    x = (W - total) / 2
    col = (128, 128, 128)
    f.paste(Image.new('RGB', m.size, col), (int(x), CY - m.height // 2 + 6), m)
    text(d, (x + m.width + 34, CY), t, fnt, col, 'lm')
    text(d, (CX, CY + 150), 'BRAND · WEB · MOTION', f_lab_s, (150, 150, 150), 'mm')
    return f

def browser_card():
    """Browser bar: dropdown, logo tile + name, back/forward, spinner, URL pill. Light theme."""
    f = Image.new('RGB', (W, H), (236, 236, 236)); d = ImageDraw.Draw(f)
    top = CY - 250
    rrect(d, (70, top, 250, top + 180), 44, fill=(252, 252, 252))                        # dropdown
    d.line([(132, top + 72), (160, top + 104), (188, top + 72)], fill=(40, 40, 40), width=9, joint='curve')
    rrect(d, (290, top, 470, top + 180), 44, fill=(28, 28, 28))                          # logo tile
    m = mark_mask(104); f.paste(Image.new('RGB', m.size, OFF), (380 - m.width // 2, top + 90 - m.height // 2), m)
    text(d, (505, top + 92), 'mantis studio', sans(92), (40, 40, 40), 'lm')
    row = top + 290
    d.line([(78, row), (150, row)], fill=(40, 40, 40), width=8)                            # back
    d.line([(108, row - 30), (78, row), (108, row + 30)], fill=(40, 40, 40), width=8, joint='curve')
    d.line([(196, row), (268, row)], fill=(160, 160, 160), width=8)                        # forward (disabled)
    d.line([(238, row - 30), (268, row), (238, row + 30)], fill=(160, 160, 160), width=8, joint='curve')
    d.arc((318, row - 34, 386, row + 34), 40, 330, fill=(40, 40, 40), width=8)             # spinner
    rrect(d, (440, row - 62, W - 70, row + 62), 30, fill=(214, 214, 214))                 # URL pill
    text(d, (475, row), 'mantisstudio.co.za', mono(40), (70, 70, 70), 'lm')
    return f

CARDS = {}
for name, fn in [('icon', icon_card), ('wordmark', wordmark_card), ('browser', browser_card)]:
    c = fn(); CARDS[name] = (c, negative(c))

# ---------------------------------------------------------------- warning + end card (as rev 17)
WARN = 3 * BF
font_big, font_small, font_url = mono(72), mono(38), mono(30)
def warn_card(k):
    a = min(1, k / 6) * min(1, max(0, (WARN - 6 - k) / 6))
    f = Image.new('RGB', (W, H), (0, 0, 0))
    if a <= 0: return f
    d = ImageDraw.Draw(f)
    def c(rgb): return tuple(int(v * a) for v in rgb)
    cx, cy = W // 2, H // 2 - 150
    d.polygon([(cx, cy - 135), (cx - 155, cy + 135), (cx + 155, cy + 135)], outline=c(JADE), width=11)
    d.line([(cx, cy - 40), (cx, cy + 50)], fill=c(JADE), width=14)
    d.ellipse([cx - 10, cy + 78, cx + 10, cy + 98], fill=c(JADE))
    for txt, fnt, y, col in [('FLASHING IMAGES', font_big, cy + 230, OFF),
                             ('This reel contains rapid flashing', font_small, cy + 360, (170, 170, 170)),
                             ('and strobe effects.', font_small, cy + 415, (170, 170, 170))]:
        tw = d.textlength(txt, font=fnt); d.text(((W - tw) / 2, y), txt, font=fnt, fill=c(col))
    return f

logo = Image.open(f'{S}/strobe/logo-white.png').convert('RGBA')
LW = 440
logo = logo.resize((LW, round(logo.height * LW / logo.width)), Image.LANCZOS)
def end_card(scale):
    f = Image.new('RGB', (W, H), (0, 0, 0))
    lg = logo.resize((round(logo.width * scale), round(logo.height * scale)), Image.LANCZOS)
    lx, ly = (W - lg.width) // 2, (H - lg.height) // 2
    tint = Image.new('RGBA', lg.size, OFF + (255,)); tint.putalpha(lg.split()[3])
    f.paste(tint, (lx, ly), tint)
    d = ImageDraw.Draw(f); t = 'MANTISSTUDIO.CO.ZA'
    tw = d.textlength(t, font=font_url); d.text(((W - tw) / 2, ly + lg.height + 80), t, font=font_url, fill=(150, 150, 150))
    return f

# ---------------------------------------------------------------- effects kept from rev 17
random.seed(18); rng = np.random.default_rng(18)
def zoomed(im, z):
    if z == 1: return im
    cw, ch = W / z, H / z; x0, y0 = (W - cw) / 2, (H - ch) / 2
    return im.resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + cw, y0 + ch))
def rgb_split(im, px):
    if px < 1: return im
    a = np.asarray(im); out = a.copy(); px = int(px)
    out[:, px:, 0] = a[:, :-px, 0]; out[:, :-px, 2] = a[:, px:, 2]
    return Image.fromarray(out)
def slice_glitch(im, strength, seed):
    if strength <= 0: return im
    r = random.Random(seed); a = np.asarray(im).copy(); y = 0
    while y < H:
        h = r.randint(24, 140)
        if r.random() < 0.55: a[y:y + h] = np.roll(a[y:y + h], int(r.uniform(-1, 1) * 140 * strength), axis=1)
        y += h
    return Image.fromarray(a)
_grain = [rng.normal(0, 4, (H // 2, W // 2, 1)).astype(np.int16).repeat(2, 0).repeat(2, 1) for _ in range(6)]
def grain(im, i):
    a = np.asarray(im).astype(np.int16) + _grain[(i // 2) % len(_grain)]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))

# ---------------------------------------------------------------- timeline
# (image number or card name, negative?, section)
tl = [('warn', False, 'warn')] * WARN
tl += [('icon', False, 'reveal')] * BF + [('icon', True, 'reveal')] * BF
for n in REVEAL:                                   # one image per beat: 7 positive + 7 negative
    tl += [(n, False, 'reveal')] * 7 + [(n, True, 'reveal')] * 7
tl += [('wordmark', False, 'reveal')] * BF + [('wordmark', True, 'reveal')] * BF
for n in BUILD:                                    # one image per half-beat: 4 + 3
    tl += [(n, False, 'build')] * 4 + [(n, True, 'build')] * 3
for j, n in enumerate(STROBE[:-1]):                # one image per 16th: 2+2 / 2+1
    tl += [(n, False, 'strobe')] * 2 + [(n, True, 'strobe')] * (2 if j % 2 == 0 else 1)
tl += [(STROBE[-1], False, 'strobe')] * 7 + [(STROBE[-1], True, 'strobe')] * 7
tl += [('browser', False, 'end')] * BF + [('browser', True, 'end')] * BF
END_CARD = 3 * BF
tl += [('endcard', False, 'end')] * END_CARD
TOTAL_BEATS = 3 + 2 + len(REVEAL) + 2 + len(BUILD) // 2 + 7 + 2 + 3
assert len(tl) == TOTAL_BEATS * BF, (len(tl), TOTAL_BEATS * BF)

starts = {}
for i, (n, inv, sec) in enumerate(tl): starts.setdefault(sec, i)
card_start = next(i for i, c in enumerate(tl) if c[0] == 'endcard')

ff = imageio_ffmpeg.get_ffmpeg_exe()
out = sys.argv[2]
p = subprocess.Popen([ff, '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                      '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16',
                      '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
only = set(int(x) for x in sys.argv[3].split(',')) if len(sys.argv) > 3 else None   # frame numbers to dump as PNG
seg = 0
for i, (n, inv, sec) in enumerate(tl):
    if i == 0 or tl[i - 1][0] != n: seg = i          # start of this image (positive + negative)
    if n == 'warn':
        fr = warn_card(i)
        if 3 <= i < 12:
            k_ = 1 - (i - 3) / 9
            fr = rgb_split(slice_glitch(fr, 0.6 * k_, i), 16 * k_)
        elif BF * 2 <= i < BF * 2 + 3:
            fr = rgb_split(slice_glitch(fr, 0.35, i), 8)
    elif n == 'endcard':
        k = (i - card_start) / (END_CARD - 1)
        fr = end_card(1 + 0.05 * (1 - (1 - k) ** 2))
    elif isinstance(n, str):
        fr = CARDS[n][1 if inv else 0]
        k = (i - seg) / (2 * BF)
        fr = zoomed(fr, 1.0 + 0.025 * k)                 # slow push through both beats
    else:
        base = img(n)[1 if inv else 0]
        if sec == 'reveal':   z = 1.04 - 0.03 * (i - seg) / 14      # gentle settle
        elif sec == 'build':  z = 1.02
        else:                 z = 1.0
        fr = overlay(zoomed(base, z), n)
    fade = 1.0
    if 0 <= i - starts['reveal'] < 6: fade = (i - starts['reveal'] + 1) / 7
    if n == 'endcard' and len(tl) - i <= 12: fade = (len(tl) - i - 1) / 12
    if fade < 1: fr = Image.eval(fr, lambda v, f=fade: int(v * f))
    fr = grain(fr, i)
    if only is not None and i in only: fr.save(f'{out}.f{i:03d}.png')
    p.stdin.write(fr.tobytes())
p.stdin.close(); p.wait()

cuts, prev = [], None
for i, (n, inv, sec) in enumerate(tl):
    if (n, inv) != prev:
        cuts.append({'frame': i, 't': round(i / FPS, 4), 'image': None if n == 'endcard' else n, 'inverted': inv, 'section': sec})
    prev = (n, inv)
json.dump(cuts, open(out.replace('.mp4', '-cuts.json'), 'w'), indent=1)
print('frames', len(tl), 'seconds', round(len(tl) / FPS, 2), 'cuts', len(cuts), 'starts', {k: round(v / FPS, 2) for k, v in starts.items()},
      'endcard', round(card_start / FPS, 2))
