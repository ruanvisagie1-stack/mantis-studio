"""Mantis strobe reel: images flash, each followed by an inverted copy, under the
logo on a Difference blend; ends on the logo. 30 fps, 128.57 BPM grid (14 frames/beat)."""
import glob, json, subprocess, sys
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFont, ImageOps
import imageio_ffmpeg

REPO = '/home/user/mantis-studio'
S = sys.argv[1]
W, H, FPS = 1080, 1920, 30
IMGS = sorted(glob.glob(f'{REPO}/marketing/strobe-reel/images/hf_*.jpg'))
assert len(IMGS) == 25, len(IMGS)

# numbers = position in the folder (by generation time), 1-based
REVEAL = [1, 18, 17, 5, 2, 11, 25, 9, 20, 21, 7, 16, 22, 10]   # 14 beats: hero images plus poster, DNA, collage, face-off, MANTIS cover
BUILD = [3, 7, 15, 8, 4, 12, 19, 24, 13, 25, 20, 23, 17, 6, 1, 18, 5, 2, 11, 14, 9, 16, 21, 10]
STROBE = [1, 18, 5, 2, 11, 14, 9, 16, 21, 10, 3, 7, 15, 8, 4, 12, 19, 24, 13, 25, 20, 23, 17, 6, 22]

def spread(n_items, total):
    """Frame counts per item that add up exactly to total."""
    out, acc = [], 0.0
    for i in range(n_items):
        nxt = round(total * (i + 1) / n_items)
        out.append(nxt - round(acc)); acc = total * (i + 1) / n_items
    return out

cache = {}
def boost_green(im):
    """Make the greens stand out: more saturation and a little lift on green hues only."""
    import numpy as _np
    hsv = _np.asarray(im.convert('HSV')).astype(_np.float32)
    h, sat, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    d = _np.minimum(_np.abs(h - 88), 255 - _np.abs(h - 88))      # distance from pure green (PIL hue 0-255)
    w = _np.clip(1 - d / 38, 0, 1) * _np.clip(sat / 60, 0, 1)    # green, already somewhat saturated
    hsv[..., 1] = _np.clip(sat * (1 + 0.45 * w), 0, 255)
    hsv[..., 2] = _np.clip(v * (1 + 0.10 * w), 0, 255)
    return Image.fromarray(hsv.astype(_np.uint8), 'HSV').convert('RGB')

def img(n):
    if n not in cache:
        im = Image.open(IMGS[n - 1]).convert('RGB')
        im = ImageOps.fit(im, (W, H), Image.LANCZOS)
        im = boost_green(im)
        cache[n] = (im, im)                                          # flash beat: image unchanged, logo goes negative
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

AUDIT = []
def with_logo(frame, inverted, scale=1.0):
    m, _ = mark_at(scale)
    box = frame.crop(((W - MW) // 2, (H - m.height) // 2, (W + MW) // 2, (H + m.height) // 2))
    bg = np.asarray(box.resize((40, 40))).reshape(-1, 3).mean(0)
    base = INK if np.asarray(box.convert('L').resize((40, 40))).mean() > 170 else OFF
    x, y = (W - m.width) // 2, (H - m.height) // 2
    if inverted:
        # negative invert inside the logo: the image behind the mark shown as a photo negative
        region = frame.crop((x, y, x + m.width, y + m.height))
        neg = ImageOps.invert(region)
        a_ = np.asarray(region.convert('L')).astype(np.float32); b_ = np.asarray(neg.convert('L')).astype(np.float32)
        mk = np.asarray(m).astype(np.float32) / 255
        diff = float((np.abs(a_ - b_) * mk).sum() / (mk.sum() + 1e-6))
        AUDIT.append(diff)
        if diff >= 45:
            frame = frame.copy(); frame.paste(neg, (x, y), m); return frame
        # mid-grey background: a negative would vanish, so flip to a solid colour instead
        def lum(c):
            c = np.asarray(c) / 255.0
            c = np.where(c <= 0.03928, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
            return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
        def ratio(a, b):
            la, lb = sorted([lum(a), lum(b)], reverse=True); return (la + 0.05) / (lb + 0.05)
        color = JADE if ratio(JADE, bg) >= 2.2 else (OFF if base == INK else INK)
    else:
        color = base
    x, y = (W - m.width) // 2, (H - m.height) // 2
    frame = frame.copy()
    frame.paste(Image.new('RGB', m.size, color), (x, y), m)
    return frame

# ---- revision 4 effects ----------------------------------------------------
import numpy as np, random
random.seed(4); np_rng = np.random.default_rng(4)
def zoomed(im, z, dx=0, dy=0):
    """Scale about the centre by z (>=1) with an optional pixel offset (shake)."""
    if z == 1 and dx == 0 and dy == 0: return im
    cw, ch = W / z, H / z
    x0 = (W - cw) / 2 - dx / z; y0 = (H - ch) / 2 - dy / z
    return im.resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + cw, y0 + ch))
def rgb_split(im, px):
    if px < 1: return im
    a = np.asarray(im); out = a.copy(); px = int(px)
    out[:, px:, 0] = a[:, :-px, 0]; out[:, :-px, 2] = a[:, px:, 2]
    return Image.fromarray(out)
_grain = [np_rng.normal(0, 6, (H // 2, W // 2, 1)).astype(np.int16).repeat(2, 0).repeat(2, 1) for _ in range(6)]
_gi = [0]
def grain(im):
    """Fine film grain from a small pool of patterns, changed every 2 frames."""
    _gi[0] += 1
    a = np.asarray(im).astype(np.int16) + _grain[(_gi[0] // 2) % len(_grain)]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
def light_leak(im, k, amt):
    """Jade/white light band sweeping left to right (k = 0..1), screen-blended."""
    if amt <= 0: return im
    x = np.linspace(-1, 1, W)[None, :] - (k * 2.6 - 1.3)
    y = np.linspace(-1, 1, H)[:, None] * 0.35
    band = np.exp(-((x + y) ** 2) / 0.08) * amt
    col = np.array([200, 255, 210], dtype=np.float32)
    a = np.asarray(im).astype(np.float32)
    out = 255 - (255 - a) * (1 - band[..., None] * col / 255)
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
def slice_glitch(im, strength, seed):
    """Tear the image into horizontal bands shifted sideways."""
    if strength <= 0: return im
    r = random.Random(seed); a = np.asarray(im).copy(); y = 0
    while y < H:
        h = r.randint(24, 140)
        if r.random() < 0.55:
            a[y:y + h] = np.roll(a[y:y + h], int(r.uniform(-1, 1) * 140 * strength), axis=1)
        y += h
    return Image.fromarray(a)
def flash(im, k):
    return Image.blend(im, Image.new('RGB', (W, H), (255, 255, 255)), k) if k > 0 else im

BF = 14                                            # frames per beat: 30 fps / 14 = 128.57 BPM
WARN = 3 * BF                                      # 3 beats: flashing warning
timeline = [('warn', False, 'warn')] * WARN        # (image number or None, inverted?, section)
for n in REVEAL:                                   # one image per beat
    timeline += [(n, False, 'reveal')] * 11 + [(n, True, 'reveal')] * 3
for n in BUILD:                                    # 12 beats: one image per half-beat
    timeline += [(n, False, 'build')] * 5 + [(n, True, 'build')] * 2
for j, n in enumerate(STROBE[:-1]):                # 6 beats: one image per 16th (4,3,4,3 frames)
    k = 4 if j % 2 == 0 else 3
    timeline += [(n, False, 'strobe')] * 2 + [(n, True, 'strobe')] * (k - 2)
timeline += [(STROBE[-1], False, 'strobe')] * 10 + [(STROBE[-1], True, 'strobe')] * 4   # 1 beat on the MANTIS cover
END = 4 * BF                                       # 4 beats
timeline += [(None, i < 2, 'end') for i in range(END)]
TOTAL_BEATS = 3 + len(REVEAL) + len(BUILD) // 2 + 7 + 4
assert len(timeline) == TOTAL_BEATS * BF, len(timeline)

font = ImageFont.truetype(f'{S}/fonts/Fragment_Mono_Regular.ttf', 30)
font_big = ImageFont.truetype(f'{S}/fonts/Fragment_Mono_Regular.ttf', 72)
font_small = ImageFont.truetype(f'{S}/fonts/Fragment_Mono_Regular.ttf', 38)
def warn_card(k):
    """Black card: jade warning triangle, FLASHING IMAGES, one line of detail. k = 0..WARN-1."""
    a = min(1, k / 6) * min(1, max(0, (WARN - 6 - k) / 6))      # fade in, hold, fade out, 3 black frames
    f = Image.new('RGB', (W, H), (0, 0, 0))
    if a <= 0: return f
    d = ImageDraw.Draw(f)
    def c(rgb): return tuple(int(v * a) for v in rgb)
    cx, cy = W // 2, H // 2 - 150
    tri = [(cx, cy - 135), (cx - 155, cy + 135), (cx + 155, cy + 135)]
    d.polygon(tri, outline=c(JADE), width=11)
    d.line([(cx, cy - 40), (cx, cy + 50)], fill=c(JADE), width=14)
    d.ellipse([cx - 10, cy + 78, cx + 10, cy + 98], fill=c(JADE))
    for txt, fnt, y, col in [('FLASHING IMAGES', font_big, cy + 230, OFF),
                             ('This reel contains rapid flashing', font_small, cy + 360, (170, 170, 170)),
                             ('and strobe effects.', font_small, cy + 415, (170, 170, 170))]:
        tw = d.textlength(txt, font=fnt); d.text(((W - tw) / 2, y), txt, font=fnt, fill=c(col))
    return f

def end_card(flash, scale=1.0):
    bg, fg = ((247, 241, 237), (30, 30, 30)) if flash else ((0, 0, 0), (247, 241, 237))
    f = Image.new('RGB', (W, H), bg)
    lg = logo if scale == 1.0 else logo.resize((round(logo.width * scale), round(logo.height * scale)), Image.LANCZOS)
    lx, ly = (W - lg.width) // 2, (H - lg.height) // 2
    tint = Image.new('RGBA', lg.size, fg + (255,)); tint.putalpha(lg.split()[3])
    f.paste(tint, (lx, ly), tint)
    d = ImageDraw.Draw(f); t = 'MANTISSTUDIO.CO.ZA'
    tw = d.textlength(t, font=font); d.text(((W - tw) / 2, ly + lg.height + 90), t, font=font, fill=fg)
    return f

ff = imageio_ffmpeg.get_ffmpeg_exe()
out = sys.argv[2]
p = subprocess.Popen([ff, '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                      '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16',
                      '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
import math
starts = {}
for i, (n, inv, sec) in enumerate(timeline):
    starts.setdefault(sec, i)
seg_start = 0
for i, (n, inv, sec) in enumerate(timeline):
    if i == 0 or timeline[i - 1][0] != n: seg_start = i
    pulse = 1 + 0.07 * math.exp(-(i % BF) / 3.0)          # logo bounce on every beat
    if n == 'warn':
        wf = warn_card(i)
        if 3 <= i < 12:                                       # glitch-in as the card appears
            k_ = 1 - (i - 3) / 9
            wf = rgb_split(slice_glitch(wf, 0.6 * k_, i), 16 * k_)
        elif BF * 2 <= i < BF * 2 + 3:                        # one small glitch on the third beat
            wf = rgb_split(slice_glitch(wf, 0.35, i), 8)
        p.stdin.write(grain(wf).tobytes()); continue
    if n is None:
        k = (i - starts['end']) / (len(timeline) - starts['end'] - 1)
        frame = end_card(inv, 1 + 0.07 * (1 - (1 - k) ** 2))          # slow zoom-in on the logo
    else:
        base = img(n)[1 if inv else 0]
        z, dx, dy, split = 1.0, 0, 0, 0
        if sec == 'reveal':                                  # zoom punch into each image
            k = (i - seg_start) / 14
            z = 1 + 0.09 * (1 - k) ** 2.2
        elif sec == 'build':
            creep = max(0, i - (starts['strobe'] - 4 * BF)) / (4 * BF)   # last 4 beats before the drop
            z = 1.02 + 0.07 * creep ** 2
            if i - starts['build'] < 8: split = 18 * (1 - (i - starts['build']) / 8)
        elif sec == 'strobe':                                # shake + RGB split
            d = i - starts['strobe']
            z = 1.06
            amp = 26 if d < 8 else 12
            dx, dy = random.uniform(-amp, amp), random.uniform(-amp, amp)
            split = (28 * (1 - d / 8) if d < 8 else 0) + (10 if inv else 0)
        frame = rgb_split(zoomed(base, z, dx, dy), split)
        if sec == 'strobe' and i - starts['strobe'] < BF:            # drop: slice glitch ~0.5 s
            frame = slice_glitch(frame, 1 - (i - starts['strobe']) / BF, i)
        if sec == 'build' and i - starts['build'] < 12:               # light leak at 5.0 s
            frame = light_leak(frame, (i - starts['build']) / 11, 0.75 * (1 - (i - starts['build']) / 14))
        frame = with_logo(frame, inv, pulse)
        for s0 in (starts['build'], starts['strobe']):      # white flash at section changes
            if 0 <= i - s0 < 3: frame = flash(frame, [0.85, 0.45, 0.15][i - s0])
    fade = 1.0
    if 0 <= i - starts['reveal'] < 6: fade = (i - starts['reveal'] + 1) / 7     # up from black after the warning
    if n is None and len(timeline) - i <= 12: fade = (len(timeline) - i - 1) / 12  # end card to black: seamless loop
    if fade < 1: frame = Image.eval(frame, lambda v, f=fade: int(v * f))
    p.stdin.write(grain(frame).tobytes())
p.stdin.close(); p.wait()
# cut list for syncing audio
cuts, prev = [], None
for i, (n, inv, sec) in enumerate(timeline):
    if (n, inv) != prev: cuts.append({'frame': i, 't': round(i / FPS, 4), 'image': n, 'inverted': inv, 'section': sec})
    prev = (n, inv)
json.dump(cuts, open(out.replace('.mp4', '-cuts.json'), 'w'), indent=1)
print('negative-logo frames', sum(d >= 45 for d in AUDIT), 'fallback frames', sum(d < 45 for d in AUDIT), 'min diff', round(min(AUDIT), 1))
print('frames', len(timeline), 'seconds', len(timeline) / FPS, 'cuts', len(cuts))
