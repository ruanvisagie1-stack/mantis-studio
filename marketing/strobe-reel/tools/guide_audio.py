"""Temporary guide track synced to the cut list: 120 BPM kick, a tick on every cut,
a riser into the strobe, stutter clicks in the strobe, and a sub hit on the end card."""
import json, sys, numpy as np
from scipy.io import wavfile
SR = 48000; DUR = 16.0; BEAT = 0.5
cuts = json.load(open(sys.argv[1])); out = sys.argv[2]
t = np.arange(int(SR * DUR)) / SR
mix = np.zeros_like(t)
rng = np.random.default_rng(7)
def add(sig, at, gain=1.0):
    i = int(at * SR); n = min(len(sig), len(mix) - i)
    if n > 0: mix[i:i + n] += sig[:n] * gain
def kick(f0=55, dur=0.45):
    tt = np.arange(int(SR * dur)) / SR
    f = f0 + 90 * np.exp(-tt * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7)
def tick(dur=0.03, hp=True):
    n = rng.standard_normal(int(SR * dur)); n = np.diff(n, prepend=0) if hp else n
    return n * np.exp(-np.arange(len(n)) / SR * 140)
strobe_t = next(c['t'] for c in cuts if c['section'] == 'strobe')
end_t = next(c['t'] for c in cuts if c['section'] == 'end')
build_t = next(c['t'] for c in cuts if c['section'] == 'build')
# kick: every beat in reveal, twice per beat in build, off in strobe
b = 0.0
while b < end_t - 1e-6:
    if b < build_t: add(kick(), b, 0.9)
    elif b < strobe_t: add(kick(), b, 0.9); add(kick(62, 0.25), b + BEAT / 2, 0.5)
    b += BEAT
# ticks on each non-inverted cut, brighter clicks on inverted flashes
for c in cuts:
    if c['section'] == 'end': continue
    g = {'reveal': 0.25, 'build': 0.2, 'strobe': 0.3}[c['section']]
    add(tick(0.02 if c['inverted'] else 0.035), c['t'], g * (1.3 if c['inverted'] else 1))
# low drone under reveal and build
dr = (np.sin(2 * np.pi * 41.2 * t) + 0.5 * np.sin(2 * np.pi * 82.4 * t)) * 0.12
env = np.clip(t / 1.5, 0, 1) * (t < strobe_t)
mix += dr * env
# riser into the strobe (noise sweep)
rl = strobe_t - build_t
r = rng.standard_normal(int(SR * rl)); rr = np.linspace(0, 1, len(r)) ** 2
from scipy.signal import butter, sosfilt
r = sosfilt(butter(2, 3000, 'hp', fs=SR, output='sos'), r) * rr * 0.25
add(r, build_t)
# end: sub hit + ring
tt = np.arange(int(SR * 2.5)) / SR
hit = np.sin(2 * np.pi * 45 * tt) * np.exp(-tt * 1.6) + 0.3 * tick(0.08, False)[:len(tt)].sum() * 0
add(hit, end_t, 1.1); add(kick(50, 0.8), end_t, 1.0)
ring = np.sin(2 * np.pi * 880 * tt) * np.exp(-tt * 3) * 0.08; add(ring, end_t)
mix = np.tanh(mix * 1.2); mix /= np.max(np.abs(mix)) / 0.89
wavfile.write(out, SR, (mix * 32767).astype(np.int16))
print('ok', strobe_t, end_t)
