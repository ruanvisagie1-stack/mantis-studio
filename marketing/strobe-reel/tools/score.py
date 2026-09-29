"""Dark electronic score for the strobe reel, synthesised and synced to the cut list.
120 BPM, A minor. Reveal: heartbeat sub + drone + glass tinks on cuts. Build: four-on-the-floor,
off-beat hats, rolling 16th bassline, filter opening, riser. Strobe: gated stutter chord and
glitch blips on every cut. End: impact, sub drop, glass ring."""
import json, sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 16.0; BEAT = 0.5; S16 = BEAT / 4
cuts = json.load(open(sys.argv[1])); out = sys.argv[2]
N = int(SR * DUR); t = np.arange(N) / SR
BUSES = {'music': [np.zeros(N), np.zeros(N)], 'sfx': [np.zeros(N), np.zeros(N)]}
BUS = ['music']
import os
ONLY = os.environ.get('ONLY')
rng = np.random.default_rng(3)
build_t = next(c['t'] for c in cuts if c['section'] == 'build')
strobe_t = next(c['t'] for c in cuts if c['section'] == 'strobe')
end_t = next(c['t'] for c in cuts if c['section'] == 'end')

def add(sig, at, g=1.0, pan=0.0):
    i = int(round(at * SR)); n = min(len(sig), N - i)
    if n <= 0 or i < 0: return
    L, R = BUSES[BUS[0]]
    L[i:i+n] += sig[:n] * g * (1 - max(pan, 0)); R[i:i+n] += sig[:n] * g * (1 + min(pan, 0))
def env(n, a=0.002, d=0.2):
    tt = np.arange(n) / SR; return np.minimum(tt / a, 1) * np.exp(-tt / d)
def osc(f, dur, kind='sin'):
    tt = np.arange(int(SR * dur)) / SR; ph = 2 * np.pi * np.cumsum(np.broadcast_to(f, tt.shape)) / SR
    if kind == 'saw': return 2 * ((ph / (2 * np.pi)) % 1) - 1
    if kind == 'sq': return np.sign(np.sin(ph))
    return np.sin(ph)
def lp(x, fc, o=2): return sosfilt(butter(o, fc, 'lp', fs=SR, output='sos'), x)
def hp(x, fc, o=2): return sosfilt(butter(o, fc, 'hp', fs=SR, output='sos'), x)
def note(n): return 440 * 2 ** ((n - 69) / 12)

def kick(g=1.0):
    d = 0.4; tt = np.arange(int(SR * d)) / SR
    f = 48 + 110 * np.exp(-tt * 38)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 8) + 0.15 * hp(rng.standard_normal(len(tt)), 3000) * np.exp(-tt * 120)) * g
def heartbeat(at):
    add(lp(kick(), 400), at, 0.8); add(lp(kick(), 300), at + 0.16, 0.45)
def hat(open_=False):
    n = int(SR * (0.18 if open_ else 0.045)); return hp(rng.standard_normal(n), 7000) * env(n, 0.001, 0.06 if open_ else 0.012)
def tink(f):
    d = 0.6; x = (osc(f, d) + 0.4 * osc(f * 2.76, d) + 0.2 * osc(f * 5.4, d)) * env(int(SR * d), 0.001, 0.12)
    return x
def blip():
    d = 0.05; f = rng.choice([880, 1320, 1760, 2640, 3520]); x = osc(f, d, 'sq') * env(int(SR * d), 0.0005, 0.015)
    return np.round(x * 6) / 6

# drone pad: A1 + E2 + A2 saws, low-passed, slowly opening through reveal/build
pad = sum(osc(note(n) * (1 + dt), DUR, 'saw') for n in (33, 40, 45) for dt in (-0.003, 0.003)) / 6
cut_f = np.interp(t, [0, build_t, strobe_t, end_t, DUR], [220, 500, 2500, 400, 200])
# time-varying low-pass via block processing
padf = np.zeros(N); blk = 2400
for i in range(0, N, blk):
    padf[i:i+blk] = lp(pad[max(0, i-4800):i+blk], cut_f[i])[-len(pad[i:i+blk]):]
pad_env = np.clip(t / 2.0, 0, 1) * np.where(t < end_t, 1, np.exp(-(t - end_t) * 3))
add(padf * pad_env, 0, 0.22, -0.1); add(padf * pad_env, 0, 0.22, 0.1)

# reveal: heartbeat each beat, glass tinks on each image (A minor pentatonic)
pent = [69, 72, 74, 76, 79, 81]
b = 0.0
while b < build_t - 1e-6: heartbeat(b); b += BEAT
BUS[0] = 'sfx'
for k, c in enumerate([c for c in cuts if c['section'] == 'reveal' and not c['inverted']]):
    add(tink(note(pent[k % len(pent)] + 12)), c['t'], 0.18, 0.3 * (-1) ** k)

BUS[0] = 'music'
# build: kick 4/4, off-beat hats, 16th bassline, riser
bass_pat = [45, 45, 57, 45, 45, 48, 45, 43] * 2  # A1-ish figure, 16ths
b = build_t; step = 0
while b < strobe_t - 1e-6:
    add(kick(), b, 0.95); add(hat(), b + BEAT / 2, 0.35, 0.2)
    for s in range(4):
        n = bass_pat[(step + s) % len(bass_pat)] - 12
        x = lp(osc(note(n), S16 * 0.9, 'saw'), 700) * env(int(SR * S16 * 0.9), 0.003, 0.08)
        add(x, b + s * S16, 0.35)
        if s % 2: add(hat(), b + s * S16, 0.12, -0.2)
    step += 4; b += BEAT
rl = strobe_t - (strobe_t - 4 * BEAT)
r = hp(rng.standard_normal(int(SR * 4 * BEAT)), 1500) * np.linspace(0, 1, int(SR * 4 * BEAT)) ** 2.5
add(r, strobe_t - 4 * BEAT, 0.3)
sweep = osc(np.linspace(110, 880, int(SR * 4 * BEAT)), 4 * BEAT, 'saw')
add(lp(sweep, 3000) * np.linspace(0, 1, len(sweep)) ** 2, strobe_t - 4 * BEAT, 0.08)

# strobe: impact, gated stutter chord (A minor) retriggered on every cut, glitch blips, kick 4/4
add(kick(1.3), strobe_t, 1.0); add(hp(rng.standard_normal(int(SR * 0.8)), 2000) * env(int(SR * 0.8), 0.001, 0.25), strobe_t, 0.25)
b = strobe_t
while b < end_t - 1e-6: add(kick(), b, 0.9); b += BEAT
chord = [57, 60, 64, 69]
for k, c in enumerate([c for c in cuts if c['section'] == 'strobe']):
    d = 0.06
    x = sum(osc(note(n), d, 'saw') for n in chord) / 4 * env(int(SR * d), 0.001, 0.03)
    add(lp(x, 4000), c['t'], 0.35, 0.4 * (-1) ** k)
    BUS[0] = 'sfx'; add(blip(), c['t'], 0.12 if c['inverted'] else 0.07, -0.5 * (-1) ** k); BUS[0] = 'music'

# end: big impact, long sub drop, glass ring, reverse swell into it
add(kick(1.5), end_t, 1.0)
tt = np.arange(int(SR * 1.5)) / SR
add(np.sin(2 * np.pi * np.cumsum(60 * np.exp(-tt * 1.2) + 30) / SR) * np.exp(-tt * 1.8), end_t, 0.9)
BUS[0] = 'sfx'; add(tink(note(81 + 12)), end_t + 0.05, 0.3); add(tink(note(76 + 12)), end_t + 0.05, 0.2, 0.3); BUS[0] = 'music'
sw = hp(rng.standard_normal(int(SR * 0.5)), 4000) * np.linspace(0, 1, int(SR * 0.5)) ** 3
add(sw, end_t - 0.5, 0.25)

BUS[0] = 'sfx'
# ---- revision 4 sound effects ------------------------------------------------
def swish(d=0.22, f0=800, f1=5000):
    n = int(SR * d); x = rng.standard_normal(n)
    out = np.zeros(n); blk = 480
    for i in range(0, n, blk):
        fc = f0 + (f1 - f0) * (i / n)
        out[i:i+blk] = hp(x[max(0, i-960):i+blk], fc)[-len(x[i:i+blk]):]
    return out * np.sin(np.pi * np.linspace(0, 1, n)) ** 2
# zoom punch: short swish into every reveal image
for k, c in enumerate([c for c in cuts if c['section'] == 'reveal' and not c['inverted']]):
    add(swish(0.18, 1500, 6000), c['t'] - 0.09, 0.10, 0.4 * (-1) ** k)
# whoosh into the build + impact on the white flash
add(swish(0.6, 300, 7000), build_t - 0.6, 0.30); add(kick(1.2), build_t, 0.6)
add(hp(rng.standard_normal(int(SR * 0.4)), 3000) * env(int(SR * 0.4), 0.001, 0.12), build_t, 0.2)
# glitch burst on the RGB-split drop
for j in range(8):
    add(blip(), strobe_t + j / 30, 0.14, 0.6 * (-1) ** j)

# ---- revision 5 sound -----------------------------------------------------------
BUS[0] = 'music'
# riser 9.5-11.5 s: rising detuned tone with speeding tremolo + accelerating hat roll
d = 2.0; n = int(SR * d); tt = np.arange(n) / SR
f = 220 * 2 ** (3 * (tt / d) ** 1.6)
tone = (osc(f, d, 'saw') + osc(f * 1.01, d, 'saw')) / 2
trem = 0.5 + 0.5 * np.sin(2 * np.pi * np.cumsum(2 + 14 * (tt / d) ** 2) / SR)
add(lp(tone, 5000) * trem * (tt / d) ** 2, strobe_t - d, 0.10)
k = 0.0
while k < d - 0.02:
    step = 0.125 * (1 - 0.75 * k / d)
    add(hat(), strobe_t - d + k, 0.10 + 0.12 * k / d, 0.3 * np.sin(k * 9)); k += step
BUS[0] = 'sfx'
# bigger drop impact: reverse swell into a sub boom and a noise crack
sw = hp(rng.standard_normal(int(SR * 0.8)), 2500) * np.linspace(0, 1, int(SR * 0.8)) ** 3
add(sw, strobe_t - 0.8, 0.22)
tt = np.arange(int(SR * 1.8)) / SR
boom = np.sin(2 * np.pi * np.cumsum(38 + 70 * np.exp(-tt * 9)) / SR) * np.exp(-tt * 2.2)
add(boom, strobe_t, 0.9)
add(hp(rng.standard_normal(int(SR * 0.5)), 1000) * env(int(SR * 0.5), 0.0005, 0.09), strobe_t, 0.35)
# whoosh into the end card
add(swish(0.55, 400, 8000), end_t - 0.5, 0.28)

full = np.stack([BUSES['music'][0] + BUSES['sfx'][0], BUSES['music'][1] + BUSES['sfx'][1]], 1)
gain = 0.89 / np.max(np.abs(np.tanh(full * 1.4) / np.tanh(1.4)))   # same gain for all exports
sel = {'music': ['music'], 'sfx': ['sfx']}.get(ONLY, ['music', 'sfx'])
mix = np.stack([sum(BUSES[b][0] for b in sel), sum(BUSES[b][1] for b in sel)], 1)
mix = np.tanh(mix * 1.4) / np.tanh(1.4) * gain
fade = np.ones(N); fade[-int(SR * 0.3):] = np.linspace(1, 0, int(SR * 0.3))
mix *= fade[:, None]
wavfile.write(out, SR, (mix * 32767).astype(np.int16))
print('ok', build_t, strobe_t, end_t)
