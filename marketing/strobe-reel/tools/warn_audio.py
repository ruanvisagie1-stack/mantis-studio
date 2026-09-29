"""Prepend the 1.5 s flashing-warning intro to the score: shift the cut list, render the 16 s score,
then add a soft low hum swell with one chime when the text appears."""
import json, os, subprocess, sys, numpy as np
from scipy.io import wavfile
cuts_path, out = sys.argv[1], sys.argv[2]
WARN = 1.5; SR = 48000
cuts = [dict(c, t=round(c['t'] - WARN, 4)) for c in json.load(open(cuts_path)) if c['section'] != 'warn']
json.dump(cuts, open('_cuts16.json', 'w'))
for only in ('', 'music', 'sfx'):
    env = dict(os.environ); env.pop('ONLY', None)
    if only: env['ONLY'] = only
    subprocess.run([sys.executable, 'score.py', '_cuts16.json', f'_score16{only}.wav'], check=True, env=env, stdout=subprocess.DEVNULL)
n = int(SR * WARN); t = np.arange(n) / SR
hum = (np.sin(2 * np.pi * 55 * t) + 0.4 * np.sin(2 * np.pi * 110 * t)) * (t / WARN) ** 1.5 * 0.10
ct = np.arange(int(SR * 0.9)) / SR
chime = (np.sin(2 * np.pi * 1760 * ct) + 0.4 * np.sin(2 * np.pi * 1760 * 2.76 * ct)) * np.exp(-ct / 0.18) * 0.12
sfx = np.zeros(n); i = int(0.2 * SR); sfx[i:i + len(chime)] += chime[:n - i]
intro = {'': hum + sfx, 'music': hum, 'sfx': sfx}
for only, name in (('', 'full'), ('music', 'music'), ('sfx', 'sfx')):
    sr, x = wavfile.read(f'_score16{only}.wav')
    pre = np.repeat((intro[only] * 32767)[:, None], 2, 1).astype(np.int16)
    wavfile.write(out.replace('.wav', f'-{name}.wav'), SR, np.concatenate([pre, x]))
print('ok', len(cuts))
