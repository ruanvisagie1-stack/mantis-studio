"""Melodic techno score for the Mantis strobe reel (revision 14), 128.57 BPM: the revision 7-8 style with new
material. Am-G-F-E (descending, dramatic), warm saw arpeggio with octave jumps, gliding dark lead in the
drop, rumble and rolling bass, no bells; glitch sounds on the warning card.

Style after the user's references (MRAK, CamelPhat & Innellea, PACS, Fideles, Innellea & Colyn):
120 BPM, A minor, hypnotic 16th arpeggio, rolling off-beat bass, wide sidechained pads, filter
build, gritty drop stabs, one big sub hit with a reverb tail. Section times come from the reel's
cut list (warn / reveal / build / strobe / end), so every hit lands on the picture.

Usage: python3 score_mt.py cuts.json out.wav     (ONLY=music or ONLY=sfx for stems)
"""
import json, os, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
BEAT = 14 / 30          # 128.57 BPM: one beat = 14 video frames
S16 = BEAT / 4
cuts = json.load(open(sys.argv[1]))
out = sys.argv[2]
ONLY = os.environ.get('ONLY')

def start(sec):
    return next(c['t'] for c in cuts if c['section'] == sec)
T_REVEAL, T_BUILD, T_DROP = start('reveal'), start('build'), start('strobe')
# rev 18: the browser card rides the groove; the end hit lands on the logo card (3 beats)
T_END = next(c['t'] for c in cuts if c['section'] == 'end' and c['image'] is None)
DUR = T_END + 3 * BEAT
N = int(SR * DUR)
t = np.arange(N) / SR
rng = np.random.default_rng(11)

# ---------------------------------------------------------------- buses
BUS = {name: np.zeros((N, 2)) for name in ('dry', 'verb', 'sfx', 'sfxverb', 'hit')}
def add(sig, at, g=1.0, pan=0.0, bus='dry'):
    i = int(round(at * SR))
    if i >= N: return
    if i < 0: sig, i = sig[-i:], 0
    n = min(len(sig), N - i)
    BUS[bus][i:i + n, 0] += sig[:n] * g * np.sqrt(0.5 * (1 - pan))
    BUS[bus][i:i + n, 1] += sig[:n] * g * np.sqrt(0.5 * (1 + pan))

# ---------------------------------------------------------------- dsp helpers
def lp(x, fc, o=2): return sosfilt(butter(o, min(fc, SR / 2 - 100), 'lp', fs=SR, output='sos'), x)
def hp(x, fc, o=2): return sosfilt(butter(o, fc, 'hp', fs=SR, output='sos'), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'bp', fs=SR, output='sos'), x)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def env(n, a=0.003, d=0.2):
    tt = np.arange(n) / SR
    return np.minimum(tt / a, 1) * np.exp(-tt / d)
def saw(f, n):
    ph = np.cumsum(np.broadcast_to(f, (n,))) / SR
    return 2 * (ph % 1) - 1
def sine(f, n):
    return np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, (n,))) / SR)

# ---------------------------------------------------------------- harmony: Am | F | C | G, one chord per bar
CHORDS = [(57, 60, 64), (55, 59, 62), (53, 57, 60), (52, 56, 59)]   # Am | G | F | E (descending, dramatic)
BASS = [45, 43, 41, 40]
def bar_index(x): return int((x - T_REVEAL) // (4 * BEAT)) % 4

# ---------------------------------------------------------------- sidechain (kick ducking from the build on)
duck = np.ones(N)
b = T_BUILD
while b < T_END - 1e-6:
    i = int(b * SR); n = min(int(0.45 * SR), N - i)
    duck[i:i + n] = np.minimum(duck[i:i + n], 1 - 0.65 * np.exp(-np.arange(n) / SR / 0.09))
    b += BEAT

# ---------------------------------------------------------------- drums
def kick(g=1.0):
    n = int(SR * 0.42); tt = np.arange(n) / SR
    f = 44 + 135 * np.exp(-tt * 40)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7.5)
    click = hp(rng.standard_normal(n), 2500) * np.exp(-tt * 180) * 0.25
    return np.tanh((body + click) * 1.6) * g
def hat(dec=0.012):
    n = int(SR * 0.08); return lp(hp(rng.standard_normal(n), 5000, 4), 11000) * env(n, 0.0005, dec)
def clap():
    n = int(SR * 0.3); x = bp(rng.standard_normal(n), 900, 3500)
    e = sum(env(n, 0.001, 0.006) * (np.arange(n) >= int(SR * k * 0.011)) for k in range(3)) + env(n, 0.001, 0.08) * 0.6
    return x * e
def snare():
    n = int(SR * 0.12); return (bp(rng.standard_normal(n), 1200, 6000) + 0.3 * sine(190, n)) * env(n, 0.001, 0.04)

# ---------------------------------------------------------------- instruments
def pad(chord, dur):
    n = int(SR * dur)
    x = sum(saw(hz(m) * (1 + d), n) for m in chord for d in (-0.005, 0, 0.005)) / 9
    x = lp(x, 850)
    a = np.minimum(np.arange(n) / SR / 0.6, 1) * np.minimum((n - np.arange(n)) / SR / 0.4, 1)
    return x * a
def arp_note(m, cutoff, dur=S16 * 0.95):
    n = int(SR * dur)
    x = 0.6 * saw(hz(m), n) + 0.4 * saw(hz(m) * 1.006, n) + 0.25 * sine(hz(m) / 2, n)
    return np.tanh(lp(lp(x, cutoff, 2), cutoff * 1.3, 2) * 1.4) * env(n, 0.003, 0.085)
def bass_note(m, dur=S16 * 0.9, bright=500):
    n = int(SR * dur)
    x = saw(hz(m), n) * 0.7 + sine(hz(m), n) * 0.6
    return lp(x, bright) * env(n, 0.004, 0.09)
def stab(chord, dur=0.16):
    n = int(SR * dur)
    x = sum(saw(hz(m + 12) * (1 + d), n) for m in chord for d in (-0.008, 0.008)) / 6
    return np.tanh(lp(x, 2200) * 3) * env(n, 0.002, 0.07)
def tink(f, d=0.8):
    n = int(SR * d); return (sine(f, n) + 0.35 * sine(f * 2.76, n) + 0.15 * sine(f * 5.4, n)) * env(n, 0.001, 0.14)
def noise_sweep(dur, f0, f1, shape=2.0):
    n = int(SR * dur); x = rng.standard_normal(n); out_ = np.zeros(n); blk = 480
    for i in range(0, n, blk):
        fc = f0 + (f1 - f0) * (i / n) ** shape
        out_[i:i + blk] = bp(x[max(0, i - 960):i + blk], fc * 0.7, min(fc * 1.4, SR / 2 - 200))[-len(x[i:i + blk]):]
    return out_
def blip():
    n = int(SR * 0.04); x = bp(rng.standard_normal(n), 1200, 4200)
    return np.round(x * env(n, 0.0005, 0.012) * 4) / 4
def thud(d=0.35):
    n = int(SR * d); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * np.cumsum(62 + 60 * np.exp(-tt * 30)) / SR) * np.exp(-tt / (d / 3))
            + 0.2 * lp(rng.standard_normal(n), 600) * np.exp(-tt * 40))

# ================================================================ arrangement
# warn (0 - 1.5 s): low drone swell and one chime
n = int(SR * T_REVEAL); tt = np.arange(n) / SR
add((sine(55, n) + 0.4 * sine(110, n)) * (tt / T_REVEAL) ** 1.6 * 0.18, 0)
n_ = int(SR * 1.0); add(lp(rng.standard_normal(n_), 900) * np.linspace(0, 1, n_) ** 3, T_REVEAL - 1.0, 0.14, 0, 'sfxverb')
for tg in [3 / 30 + q / 30 for q in range(0, 9, 2)] + [2 * BEAT + q / 30 for q in range(3)]:   # glitch on the warning card
    add(blip(), tg, 0.10, 0.5 * np.sin(tg * 40), 'sfx')
add(thud(0.5), 3 / 30, 0.35, 0, 'sfx'); add(thud(0.3), 2 * BEAT, 0.2, 0, 'sfx')

# pads: one chord per bar from the reveal to the end card, fading in over the reveal
x = T_REVEAL
while x < T_END - 1e-6:
    d = min(4 * BEAT, T_END - x) + 0.3
    g = 0.30 * min(1, (x - T_REVEAL + 2 * BEAT) / (5 * BEAT))
    p = pad(CHORDS[bar_index(x)], d)
    i = int(x * SR); p = p * duck[i:i + len(p)] if i + len(p) <= N else p
    add(p, x, g, -0.8, 'verb'); add(p, x + 0.014, g, 0.8, 'verb')          # Haas widening
    x += 4 * BEAT

# sub pulse on every beat in the reveal (heartbeat, no kick yet)
x = T_REVEAL
while x < T_BUILD - 1e-6:
    m = BASS[bar_index(x)] - 12; nn = int(SR * 0.4)
    add(sine(hz(m + 12), nn) * env(nn, 0.01, 0.16), x, 0.55)
    x += BEAT

# arpeggio: 16ths over the chord (1-5-8-10 pattern across two octaves), filter opening across the reel
PATTERN = [0, 3, 1, 3, 2, 3, 1, 4]
def arp_cutoff(x):
    return float(np.interp(x, [T_REVEAL, T_BUILD, T_DROP - 4 * BEAT, T_DROP, T_END], [380, 700, 1200, 3000, 2000]))
x = T_REVEAL; k = 0
while x < T_END - 1e-6:
    ch = CHORDS[bar_index(x)]
    notes = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[0] + 24, ch[1] + 24]
    m = notes[PATTERN[k % len(PATTERN)]]
    g = 0.22 * min(1, (x - T_REVEAL + BEAT) / (3 * BEAT))
    sig = arp_note(m, arp_cutoff(x)); i = int(x * SR)
    sig = sig * duck[i:i + len(sig)] if i + len(sig) <= N else sig
    add(sig, x, g, 0.25 * np.sin(k * 0.7), 'verb')
    add(sig, x + 3 * S16, g * 0.35, -0.6, 'verb')          # dotted-8th echo, left
    add(sig, x + 6 * S16, g * 0.18, 0.6, 'verb')           # second echo, right
    x += S16; k += 1

# build (6.5 s -> drop): kick, rolling off-beat bass, hats, claps from the second bar, riser + snare roll
x = T_BUILD; beat_no = 0
while x < T_DROP - 1e-6:
    add(kick(), x, 0.95)
    add(hat(), x + 2 * S16, 0.28, 0.25)
    add(hat(0.006), x + 3 * S16, 0.12, -0.25)
    if beat_no >= 4 and beat_no % 2 == 1: add(clap(), x, 0.38, 0, 'verb')
    root = BASS[bar_index(x)]
    for s in (1, 2, 3):                                      # rolling bass on the 16ths after the kick
        add(bass_note(root + (12 if s == 2 else 0), bright=float(np.interp(x, [T_BUILD, T_DROP], [280, 650]))), x + s * S16, 0.42)
    x += BEAT; beat_no += 1
RISE = 4 * BEAT
add(noise_sweep(RISE, 400, 9000) * np.linspace(0, 1, int(SR * RISE)) ** 2, T_DROP - RISE, 0.35, 0, 'sfx')
# snare roll locked to the grid: 8ths for 2 beats, 16ths for 1 beat, 32nds in the last beat
roll = [T_DROP - RISE + q * 2 * S16 for q in range(4)] + [T_DROP - 2 * BEAT + q * S16 for q in range(4)] \
     + [T_DROP - BEAT + q * S16 / 2 for q in range(8)]
for q, tr in enumerate(roll):
    add(snare(), tr, 0.10 + 0.25 * (q / len(roll)) ** 2, 0.15 * (-1) ** q)

# drop (13 s -> end card): impact, harder kick, brighter bass, gritty stabs on the off-beats, open hats
x = T_DROP
while x < T_END - 1e-6:
    add(kick(1.1), x, 1.0)
    add(hat(0.04), x + 2 * S16, 0.24, 0.2)
    if int(round((x - T_REVEAL) / BEAT)) % 2 == 1: add(clap(), x, 0.36, 0, 'verb')
    root = BASS[bar_index(x)]
    for s in (1, 2, 3):
        add(bass_note(root + (12 if s == 2 else 0), bright=900), x + s * S16, 0.48)
    add(stab(CHORDS[bar_index(x)]), x + 2 * S16, 0.30, -0.3, 'verb')
    x += BEAT


# ---------------------------------------------------------------- darker layers
# rumble: the kick smeared through a dark low-passed tail, gated between kicks (build + drop)
rum_src = np.zeros(N)
x = T_BUILD
while x < T_END - 1e-6:
    k_ = kick(); i = int(x * SR); n = min(len(k_), N - i); rum_src[i:i + n] += k_[:n]; x += BEAT
ir_n = int(SR * 1.2); ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR / 0.35)
rumble = lp(fftconvolve(rum_src, ir)[:N], 140, 4)
gate = np.zeros(N); x = T_BUILD
while x < T_END - 1e-6:
    i = int((x + S16) * SR); n = min(int((BEAT - S16) * SR), N - i)
    if n > 0: gate[i:i + n] = np.sin(np.pi * np.linspace(0, 1, n)) ** 0.7
    x += BEAT
rumble = rumble * gate; rumble /= np.max(np.abs(rumble)) + 1e-9
add(rumble, 0, 0.45)
# gliding lead in the drop: new motif, 8th notes with portamento, over the descending chords
LEAD = [76, 74, 72, 71, 72, 76, 74, 69]
x = T_DROP; j = 0; prev = None
while x < T_END - 1e-6:
    m = LEAD[j % len(LEAD)] - (12 if bar_index(x) == 3 and j % 2 else 0); n = int(SR * S16 * 2.1)
    f = hz(m) if prev is None else np.concatenate([np.linspace(hz(prev), hz(m), int(SR * 0.035)), np.full(n - int(SR * 0.035), hz(m))])
    ld = sum(saw(f * (1 + d), n) for d in (-0.009, 0, 0.009)) / 3
    ld = np.tanh(lp(ld, 2300) * 2) * env(n, 0.004, 0.14)
    add(ld, x, 0.17, -0.25 if j % 2 else 0.25, 'verb'); add(ld, x + 3 * S16, 0.06, 0.6, 'verb')
    prev = m; x += 2 * S16; j += 1
# low detuned drone under everything from the reveal, darkening the mix
n = N - int(T_REVEAL * SR); tt = np.arange(n) / SR
dr = lp(saw(hz(33), n) + saw(hz(33) * 1.004, n), 180) * np.minimum(tt / 3, 1) * 0.5
add(dr * np.where(np.arange(n) / SR + T_REVEAL < T_END, 1, np.exp(-(np.arange(n) / SR + T_REVEAL - T_END) * 2)), T_REVEAL, 0.35)

# ---------------------------------------------------------------- picture-synced sound effects
# Every sound starts on the exact frame of its cut (frame / 30 s). Image starts land on the beat grid
# (reveal: beats, build: 8ths, strobe: 16ths, within half a frame), so picture and groove agree.
def click(g=1.0):
    n = int(SR * 0.012); return hp(rng.standard_normal(n), 3000) * env(n, 0.0002, 0.0025) * g
def hit(d=0.3):
    """Thud with a transient on the front so the ear places it on the cut, not after it."""
    x = thud(d); x[:int(SR * 0.012)] += click(0.9); return x
def snap():
    """Short bright flick for the flip to the negative."""
    n = int(SR * 0.05); return bp(rng.standard_normal(n), 2500, 9000) * env(n, 0.0003, 0.010)
image_cuts = [c for c in cuts if c['section'] in ('reveal', 'build', 'strobe', 'end') and c['image'] is not None]
for k, c in enumerate(image_cuts):
    pan = 0.35 * (-1) ** k
    if c['section'] in ('reveal', 'end'):              # beats: thud on the image, snap on its negative (the 8th)
        if c['inverted']: add(snap(), c['t'], 0.22, -pan, 'hit')
        else: add(hit(), c['t'], 0.30, pan * 0.5, 'hit')
    elif c['section'] == 'build':                      # 8ths: tight tick per image, soft flick on the negative
        if c['inverted']: add(snap(), c['t'], 0.12, -pan, 'hit')
        else: add(hit(0.12), c['t'], 0.18, pan, 'hit'); add(click(), c['t'], 0.22, pan, 'hit')
    elif not c['inverted']:                            # strobe 16ths: one blip per image, none on the 2-frame flips
        add(blip(), c['t'], 0.14, -0.5 * (-1) ** k, 'hit'); add(click(), c['t'], 0.16, 0.5 * (-1) ** k, 'hit')
add(noise_sweep(0.6, 300, 8000, 1.5) * np.sin(np.pi * np.linspace(0, 1, int(SR * 0.6))), T_BUILD - 0.6, 0.30, 0, 'sfx')
add(kick(1.2), T_BUILD, 0.5, 0, 'sfx')
# drop impact: reverse swell -> sub boom + crack
n = int(SR * 0.7); add(hp(rng.standard_normal(n), 2500) * np.linspace(0, 1, n) ** 3, T_DROP - 0.7, 0.20, 0, 'sfx')
n = int(SR * 1.6); tt = np.arange(n) / SR
add(np.sin(2 * np.pi * np.cumsum(36 + 80 * np.exp(-tt * 9)) / SR) * np.exp(-tt * 2.4), T_DROP, 0.8, 0, 'sfx')
add(hp(rng.standard_normal(int(SR * 0.4)), 1000) * env(int(SR * 0.4), 0.0005, 0.08), T_DROP, 0.30, 0, 'sfxverb')
# end card: whoosh in, everything stops, one huge sub hit + chord swell into a long tail
add(noise_sweep(0.5, 500, 9000, 1.5) * np.linspace(0, 1, int(SR * 0.5)) ** 2, T_END - 0.5, 0.28, 0, 'sfx')
n = int(SR * 1.5); tt = np.arange(n) / SR
add(np.tanh(2 * np.sin(2 * np.pi * np.cumsum(33 + 90 * np.exp(-tt * 14)) / SR)) * np.exp(-tt * 1.7), T_END, 0.95)
add(kick(1.4), T_END, 0.7)
tail = pad(CHORDS[0], 1.8) * np.exp(-np.arange(int(SR * 1.8)) / SR / 0.55)
add(tail, T_END, 0.35, -0.8, 'verb'); add(tail, T_END + 0.014, 0.35, 0.8, 'verb')
add(thud(0.9), T_END + 0.02, 0.4, 0, 'sfxverb')

# ================================================================ mix
def reverb(x, secs=1.6):
    n = int(SR * secs); ir = rng.standard_normal((n, 2)) * np.exp(-np.arange(n) / SR / (secs / 5))[:, None]
    ir[:, 0] = lp(hp(ir[:, 0], 300), 6000); ir[:, 1] = lp(hp(ir[:, 1], 300), 6000)
    ir /= np.sqrt((ir ** 2).sum(0))
    return np.stack([fftconvolve(x[:, c], ir[:, c])[:N] for c in (0, 1)], 1)

music = BUS['dry'] + BUS['verb'] + 0.35 * reverb(BUS['verb'])
# the other effects (riser, drop crack, whooshes) and the music dip for 40 ms under every image hit
hduck = np.ones(N)
for c in image_cuts:
    i = int(round(c['t'] * SR)); n = min(int(0.06 * SR), N - i)
    if n > 0: hduck[i:i + n] = np.minimum(hduck[i:i + n], 1 - 0.55 * np.exp(-np.arange(n) / SR / 0.03))
hduck = hduck[:, None]
music = music * (0.6 + 0.4 * hduck)
sfx = (BUS['sfx'] + BUS['sfxverb'] + 0.45 * reverb(BUS['sfxverb'], 1.2)) * hduck + BUS['hit']
full = music + sfx
gain = 0.89 / np.max(np.abs(np.tanh(full * 1.3) / np.tanh(1.3)))
sel = {'music': music, 'sfx': sfx}.get(ONLY, full)
mix = np.tanh(sel * 1.3) / np.tanh(1.3) * gain
fade = np.ones(N); fade[-int(SR * 0.25):] = np.linspace(1, 0, int(SR * 0.25))
mix *= fade[:, None]
wavfile.write(out, SR, (mix * 32767).astype(np.int16))
print('ok', round(DUR, 2), 's; reveal', T_REVEAL, 'build', T_BUILD, 'drop', T_DROP, 'end', T_END)
