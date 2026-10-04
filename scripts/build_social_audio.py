"""Build the soundtrack for the social cut of the hero film "Specimen".

Places the elder narrator's lines on their shots, gives the voice an airy
space with a faint octave shimmer on key words, synthesises every sound
effect (no downloaded samples, so no licensing questions), ducks the
effects under the voice and masters the result.

The film timeline (shot starts, flashes, motion peaks) was measured from
hero-film/edit.json and the muted web export on 2026-09-28; the event
times below follow it.

Usage (from the mantis-studio folder):
    python3 scripts/build_social_audio.py

Writes hero-film/audio/mix-social.wav plus the vo and sfx stems.
"""

from __future__ import annotations

from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48_000
# The eye macro (shot 2) is held 0.8s longer in the social cut than in the
# web loop (user-directed 2026-09-28: a longer pause after "The mantis
# doesn't rush."). Event times below are written on the original timeline;
# everything from SHIFT_FROM on slides later by EYE_HOLD (see film_time).
EYE_HOLD = 0.8
SHIFT_FROM = 2.1
LENGTH = 28.0 + EYE_HOLD  # 26.0s of picture + 2.8s black tail
ROOT = Path(__file__).resolve().parent.parent / "hero-film" / "audio"
VOICE = ROOT / "vo-elder-dry3-clean.wav"
RNG = np.random.default_rng(7)

# (source start, source end, film time, shimmer) for each narrator line in
# vo-elder-dry3-clean.wav, in script order.
LINES = [
    (0.14, 2.12, 0.35, False),  # The mantis doesn't rush.
    (6.26, 6.94, 2.55, False),  # It watches.
    (9.90, 10.74, 4.30, False),  # It studies.
    (14.54, 14.96, 8.40, False),  # It waits.
    (19.00, 20.08, 12.50, False),  # And when it moves,
    (25.46, 26.28, 14.50, True),  # it doesn't miss.
    (32.40, 33.78, 18.60, False),  # That's how we design.
    (35.28, 36.64, 25.35, True),  # Mantis Studio.
]


# ---------------------------------------------------------------- helpers


def db(value: float) -> float:
    """Convert decibels to a linear gain.

    Args:
        value (float): Gain in dB.

    Returns:
        float: Linear gain.
    """
    return float(10 ** (value / 20))


def timeline() -> np.ndarray:
    """Return an empty stereo buffer the length of the film.

    Returns:
        np.ndarray: Zeros shaped (samples, 2).
    """
    return np.zeros((int(LENGTH * SR), 2))


def film_time(t: float) -> float:
    """Map a time on the original timeline to the social cut's timeline.

    Args:
        t (float): Time in seconds before the eye-shot hold.

    Returns:
        float: Time in the social cut.
    """
    return t + EYE_HOLD if t >= SHIFT_FROM else t


def add(bus: np.ndarray, sound: np.ndarray, at: float, gain_db: float = 0.0) -> None:
    """Mix a mono or stereo sound into a bus at a film time, clipped to the film.

    Args:
        bus (np.ndarray): Stereo bus to mix into (modified in place).
        sound (np.ndarray): Mono (n,) or stereo (n, 2) sound.
        at (float): Time on the original timeline (shifted by film_time).
        gain_db (float): Gain applied to the sound.
    """
    if sound.ndim == 1:
        sound = np.stack([sound, sound], axis=1)
    start = int(film_time(at) * SR)
    end = min(len(bus), start + len(sound))
    if end > start:
        bus[start:end] += sound[: end - start] * db(gain_db)


def t_axis(seconds: float) -> np.ndarray:
    """Return sample times for a sound of the given length.

    Args:
        seconds (float): Length in seconds.

    Returns:
        np.ndarray: Times in seconds.
    """
    return np.arange(int(seconds * SR)) / SR


def filt(x: np.ndarray, kind: str, freq: float | list[float], order: int = 2) -> np.ndarray:
    """Butterworth filter along the time axis.

    Args:
        x (np.ndarray): Signal, mono or stereo.
        kind (str): "lowpass", "highpass" or "bandpass".
        freq (float | list[float]): Cutoff(s) in Hz.
        order (int): Filter order.

    Returns:
        np.ndarray: Filtered signal.
    """
    sos = signal.butter(order, freq, btype=kind, fs=SR, output="sos")
    return signal.sosfilt(sos, x, axis=0)


def decay(seconds: float, attack: float, tau: float) -> np.ndarray:
    """Linear attack then exponential decay envelope.

    Args:
        seconds (float): Envelope length.
        attack (float): Attack time in seconds.
        tau (float): Decay time constant in seconds.

    Returns:
        np.ndarray: Envelope from 0 to 1.
    """
    t = t_axis(seconds)
    return np.minimum(1, t / max(attack, 1e-4)) * np.exp(-np.maximum(0, t - attack) / tau)


def glide(f0: float, f1: float, seconds: float, curve: str = "exp") -> np.ndarray:
    """Sine that glides from f0 to f1.

    Args:
        f0 (float): Start frequency in Hz.
        f1 (float): End frequency in Hz.
        seconds (float): Length.
        curve (str): "exp" or "lin" glide.

    Returns:
        np.ndarray: Mono sine.
    """
    t = t_axis(seconds)
    frac = t / seconds
    freq = f0 * (f1 / f0) ** frac if curve == "exp" else f0 + (f1 - f0) * frac
    return np.sin(2 * np.pi * np.cumsum(freq) / SR)


def noise(seconds: float, stereo: bool = False) -> np.ndarray:
    """White noise.

    Args:
        seconds (float): Length.
        stereo (bool): Two independent channels when True.

    Returns:
        np.ndarray: Noise in [-1, 1].
    """
    shape = (int(seconds * SR), 2) if stereo else int(seconds * SR)
    return RNG.uniform(-1, 1, shape)


def reverb_ir(seconds: float, predelay: float, darkness: float) -> np.ndarray:
    """Synthetic stereo room impulse response: decorrelated noise that
    decays 60 dB over `seconds` and darkens as it decays.

    Args:
        seconds (float): RT60 decay time.
        predelay (float): Silence before the tail, in seconds.
        darkness (float): Lowpass cutoff (Hz) of the late tail.

    Returns:
        np.ndarray: Stereo IR, unit energy.
    """
    t = t_axis(seconds)
    tail = noise(seconds, stereo=True) * np.exp(-6.9 * t / seconds)[:, None]
    # Reason: real rooms lose highs faster than lows; blend a dark copy in
    # as the tail ages so the space sounds airy early and soft late.
    dark = filt(tail, "lowpass", darkness)
    bright_weight = np.exp(-t / (seconds * 0.15))[:, None]
    ir = tail * bright_weight + dark * (1 - bright_weight)
    ir = np.concatenate([np.zeros((int(predelay * SR), 2)), ir])
    return ir / np.sqrt(np.sum(ir**2) / 2)


def convolve(x: np.ndarray, ir: np.ndarray) -> np.ndarray:
    """Convolve a mono or stereo signal with a stereo IR, same length as x.

    Args:
        x (np.ndarray): Input signal.
        ir (np.ndarray): Stereo impulse response.

    Returns:
        np.ndarray: Stereo wet signal.
    """
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    return np.stack([signal.fftconvolve(x[:, c], ir[:, c])[: len(x)] for c in range(2)], axis=1)


def octave_up(x: np.ndarray, grain: float = 0.08, hop: float = 0.02) -> np.ndarray:
    """Granular pitch shift up one octave (for the shimmer).

    Args:
        x (np.ndarray): Mono signal.
        grain (float): Grain length in seconds.
        hop (float): Hop between grains in seconds.

    Returns:
        np.ndarray: Mono signal an octave higher, same length.
    """
    g, h = int(grain * SR), int(hop * SR)
    window = np.hanning(g)
    out, norm = np.zeros(len(x) + g), np.zeros(len(x) + g)
    for pos in range(0, len(x) - 2 * g, h):
        # Reading 2g samples and keeping every second one doubles the pitch.
        out[pos : pos + g] += x[pos : pos + 2 * g : 2] * window
        norm[pos : pos + g] += window
    return (out / np.maximum(norm, 1e-3))[: len(x)]


# ---------------------------------------------------------------- voice


def build_voice() -> np.ndarray:
    """Place and treat the narrator lines.

    Returns:
        np.ndarray: Stereo voice stem (dry + airy space + shimmer).
    """
    sr, raw = wavfile.read(VOICE)
    raw = raw.astype(np.float64) / 32768
    if raw.ndim == 2:
        raw = raw.mean(axis=1)
    if sr != SR:
        raw = signal.resample_poly(raw, SR, sr)
    raw = filt(raw, "highpass", 75)
    # Gentle presence lift around 3 kHz so the old voice stays intelligible.
    presence = filt(raw, "bandpass", [2200, 4500])
    raw = raw + presence * 0.25

    dry = timeline()
    shimmer_send = np.zeros(len(dry))
    for src_start, src_end, at, shimmer in LINES:
        a, b = int(max(0, src_start - 0.08) * SR), int((src_end + 0.35) * SR)
        line = raw[a:b].copy()
        fade = int(0.03 * SR)
        line[:fade] *= np.linspace(0, 1, fade)
        line[-int(0.2 * SR) :] *= np.linspace(1, 0, int(0.2 * SR))
        # Reason: separated takes vary in level line to line; match each
        # line's RMS so no word jumps out or sinks under the effects.
        speech = line[np.abs(line) > 0.01]
        line *= 0.1 / max(np.sqrt(np.mean(speech**2)), 1e-4)
        add(dry, line, at)
        if shimmer:
            start = int(film_time(at) * SR)
            shimmer_send[start : start + len(line)] += line[: len(shimmer_send) - start]

    space = convolve(dry[:, 0], reverb_ir(2.6, 0.045, 3500))
    shimmer = octave_up(convolve(shimmer_send, reverb_ir(1.2, 0.02, 6000))[:, 0])
    shimmer = convolve(filt(shimmer, "highpass", 900), reverb_ir(4.5, 0.06, 5000))
    return dry + space * db(-17) + shimmer * db(-20)


# ---------------------------------------------------------------- effects


def whoosh(seconds: float, f0: float, f1: float) -> np.ndarray:
    """Swept band of noise that swells and falls away.

    Args:
        seconds (float): Length.
        f0 (float): Start centre frequency.
        f1 (float): End centre frequency.

    Returns:
        np.ndarray: Stereo whoosh.
    """
    n = noise(seconds, stereo=True)
    centre = f0 * (f1 / f0) ** (t_axis(seconds) / seconds)
    # Time-varying one-pole lowpass: the cutoff follows the sweep.
    alpha = 1 - np.exp(-2 * np.pi * centre / SR)
    out, state = np.zeros_like(n), np.zeros(2)
    for i in range(len(n)):
        state += alpha[i] * (n[i] - state)
        out[i] = state
    out = filt(out, "highpass", min(f0, f1) * 0.5)
    env = np.sin(np.pi * np.linspace(0, 1, len(n))) ** 2
    return out * env[:, None] / (np.max(np.abs(out)) + 1e-9)


def impact(seconds: float, low: float, high: float, bright: float) -> np.ndarray:
    """Cinematic hit: pitched sub drop plus a filtered noise body.

    Args:
        seconds (float): Length of the decay.
        low (float): End frequency of the sub drop.
        high (float): Start frequency of the sub drop.
        bright (float): Lowpass cutoff of the noise body.

    Returns:
        np.ndarray: Mono hit.
    """
    sub = glide(high, low, seconds) * decay(seconds, 0.004, seconds * 0.35)
    body = filt(noise(seconds), "lowpass", bright) * decay(seconds, 0.002, 0.12)
    return sub + body * 0.6


def glass(seconds: float, root: float, beat: float) -> np.ndarray:
    """Sustained glass hum: inharmonic partials with slow beating.

    Args:
        seconds (float): Length.
        root (float): Root frequency in Hz.
        beat (float): Beating rate in Hz.

    Returns:
        np.ndarray: Stereo hum with a slow swell in and out.
    """
    t = t_axis(seconds)
    tone = np.zeros((len(t), 2))
    for ratio, amp in [(1, 1), (2.76, 0.5), (5.4, 0.25), (8.93, 0.12)]:
        for ch, detune in enumerate([-beat / 2, beat / 2]):
            tone[:, ch] += amp * np.sin(2 * np.pi * (root * ratio + detune) * t)
    env = np.sin(np.pi * np.linspace(0, 1, len(t))) ** 1.5
    return tone * env[:, None] / 1.9


def drop(pitch: float) -> np.ndarray:
    """Liquid drop: fast downward chirp with a resonant ring.

    Args:
        pitch (float): Start pitch in Hz.

    Returns:
        np.ndarray: Mono drop.
    """
    body = glide(pitch, pitch * 0.35, 0.09) * decay(0.09, 0.002, 0.03)
    ring = glide(pitch * 0.6, pitch * 0.55, 0.35) * decay(0.35, 0.005, 0.08)
    return np.concatenate([body, np.zeros(int(0.35 * SR) - len(body))]) * 0.8 + ring * 0.4


def click(pitch: float, tau: float) -> np.ndarray:
    """Short mechanical click with a tonal ping.

    Args:
        pitch (float): Ping frequency in Hz.
        tau (float): Ping decay time constant.

    Returns:
        np.ndarray: Mono click.
    """
    snap = filt(noise(0.012), "highpass", 2500) * decay(0.012, 0.0005, 0.002)
    ping = np.sin(2 * np.pi * pitch * t_axis(0.25)) * decay(0.25, 0.001, tau)
    return np.concatenate([snap, np.zeros(int(0.25 * SR) - len(snap))]) + ping * 0.35


def electric(seconds: float) -> np.ndarray:
    """Electrical sweep: rising buzzy saw with crackle.

    Args:
        seconds (float): Length.

    Returns:
        np.ndarray: Mono sweep.
    """
    t = t_axis(seconds)
    freq = 60 * (6 ** (t / seconds))
    saw = signal.sawtooth(2 * np.pi * np.cumsum(freq) / SR)
    saw = filt(saw, "lowpass", 2500)
    crackle = (RNG.random(len(t)) > 0.9985) * RNG.uniform(-1, 1, len(t))
    crackle = filt(crackle, "highpass", 3000)
    env = np.minimum(1, t / (seconds * 0.7)) * np.minimum(1, (seconds - t) / 0.15)
    return (saw * 0.5 + crackle * 2.5) * env


def riser(seconds: float, f0: float, f1: float) -> np.ndarray:
    """Tension riser: stacked rising tones over rising noise.

    Args:
        seconds (float): Length.
        f0 (float): Start frequency.
        f1 (float): End frequency.

    Returns:
        np.ndarray: Stereo riser that ends at full level.
    """
    tones = sum(glide(f0 * k, f1 * k, seconds) / k for k in (1, 1.5, 2, 3))
    air = whoosh(seconds, 400, 7000)
    env = (t_axis(seconds) / seconds) ** 2.2
    return (np.stack([tones, tones], axis=1) * 0.35 + air) * env[:, None]


def blips(seconds: float, rate: float) -> np.ndarray:
    """Scattered digital data pips.

    Args:
        seconds (float): Length.
        rate (float): Average pips per second.

    Returns:
        np.ndarray: Stereo pips, randomly panned.
    """
    out = np.zeros((int(seconds * SR), 2))
    for _ in range(int(seconds * rate)):
        pip = np.sin(2 * np.pi * RNG.choice([1760, 2217, 2637, 3322, 3520]) * t_axis(0.04))
        pip *= decay(0.04, 0.001, 0.012)
        pan = RNG.uniform(0.2, 0.8)
        start = int(RNG.uniform(0, seconds - 0.05) * SR)
        out[start : start + len(pip)] += np.stack([pip * (1 - pan), pip * pan], axis=1)
    return out


def drone() -> np.ndarray:
    """Low evolving bed under the whole picture, cut dead at the final hit.

    Returns:
        np.ndarray: Stereo drone stem.
    """
    t = t_axis(LENGTH)
    bed = np.zeros((len(t), 2))
    for freq, amp in [(55, 1), (82.4, 0.55), (110.3, 0.3), (164.6, 0.12)]:
        lfo = 0.75 + 0.25 * np.sin(2 * np.pi * RNG.uniform(0.05, 0.12) * t + RNG.uniform(0, 6))
        for ch, drift in enumerate([-0.15, 0.15]):
            bed[:, ch] += amp * lfo * np.sin(2 * np.pi * (freq + drift) * t)
    bed += filt(noise(LENGTH, stereo=True), "bandpass", [120, 600]) * 0.35
    # Level automation (time, gain) following the four acts.
    points = [(0, 0), (3, 0.8), (11, 0.9), (12.1, 0.65), (14.1, 1.0), (16.1, 0.7),
              (20.4, 1.0), (22.4, 0.8), (24.35, 1.3), (24.4, 0)]
    points = [(film_time(at), gain) for at, gain in points] + [(LENGTH, 0)]
    level = np.interp(t, *zip(*points))
    return bed * level[:, None] / 2.2


def build_effects() -> np.ndarray:
    """Place every effect on the film timeline.

    Returns:
        np.ndarray: Stereo effects stem (dry + shared room).
    """
    fx = timeline()
    # Observe: portrait, eye, specimen.
    add(fx, click(3200, 0.02), 1.0, -20)                     # head tilt tick
    add(fx, whoosh(0.8, 2500, 180), 1.15, -14)               # push into the pupil
    add(fx, impact(1.2, 30, 60, 300), 1.95, -16)             # into black
    wing = filt(noise(1.6), "bandpass", [150, 400]) * (0.5 + 0.5 * np.sin(2 * np.pi * 28 * t_axis(1.6)))
    add(fx, wing * np.sin(np.pi * np.linspace(0, 1, len(wing))), 2.2, -30)  # faint wing flutter
    add(fx, glass(2.5, 392, 0.8), 3.6, -22)                  # resin sphere hum
    add(fx, riser(0.75, 200, 900), 5.25, -20)                # push into the green
    # Experiment: drops, lightbox, glass mind.
    add(fx, impact(1.5, 38, 90, 1500), 6.0, -13)             # green flash
    for at, pitch in [(6.35, 1900), (7.05, 1500), (7.55, 2300)]:
        add(fx, drop(pitch), at, -12)
    add(fx, click(4200, 0.25), 8.05, -24)                    # lens glint
    hum = sum(np.sin(2 * np.pi * f * t_axis(1.9)) / k for k, f in enumerate([100, 200, 300], 1))
    add(fx, hum * np.sin(np.pi * np.linspace(0, 1, len(hum))), 8.1, -36)  # lightbox hum
    add(fx, glass(2.6, 587, 1.3), 9.6, -21)                  # glass mind
    add(fx, click(900, 0.05), 11.0, -16)                     # light switch
    add(fx, glide(240, 38, 1.0) * decay(1.0, 0.01, 0.4), 11.05, -16)  # power down
    # Build: workbench, portal, glass body.
    add(fx, glide(1400, 2600, 0.12) * decay(0.12, 0.002, 0.05), 12.25, -24)  # display on
    add(fx, click(2400, 0.06), 13.75, -10)                   # part seats
    add(fx, whoosh(0.35, 300, 4000), 13.8, -11)              # whip
    add(fx, electric(1.3), 14.2, -19)                        # ring lights up
    add(fx, riser(1.1, 160, 1200), 15.0, -15)                # through the ring
    add(fx, impact(2.4, 34, 110, 5000), 16.1, -12)           # white flash
    for i, f in enumerate([1318, 1568, 1976, 2349, 2637]):
        ping = np.sin(2 * np.pi * f * t_axis(0.9)) * decay(0.9, 0.003, 0.25)
        add(fx, ping, 16.6 + i * 0.3, -27)                   # nervous system lights
    # Connect: wired mind, code hands, real hands, the spark.
    add(fx, riser(1.3, 110, 440), 19.05, -18)                # into the green lamp
    glitch = filt(noise(0.25), "bandpass", [800, 6000]) * (RNG.random(int(0.25 * SR)) > 0.6)
    add(fx, impact(1.4, 40, 120, 3000), 20.4, -12)           # green flash
    add(fx, glitch * decay(0.25, 0.001, 0.08), 20.4, -18)
    add(fx, blips(1.7, 9), 20.6, -26)                        # data
    add(fx, whoosh(1.2, 200, 900), 22.2, -24)                # warm air: human hands
    add(fx, riser(1.6, 220, 1760), 22.8, -17)                # rising tone to the spark
    add(fx, impact(3.6, 26, 70, 400), 24.4, -9)              # the low hit on black
    room = convolve(fx[:, 0] * 0.5 + fx[:, 1] * 0.5, reverb_ir(1.8, 0.02, 2500))
    return fx + room * db(-14) + drone() * db(-17)


# ---------------------------------------------------------------- master


def duck(fx: np.ndarray, voice: np.ndarray, depth_db: float = -7.0) -> np.ndarray:
    """Lower the effects under the voice, with smooth attack and release.

    Args:
        fx (np.ndarray): Effects stem.
        voice (np.ndarray): Voice stem.
        depth_db (float): Gain reduction while the voice speaks.

    Returns:
        np.ndarray: Ducked effects stem.
    """
    env = np.abs(voice).max(axis=1)
    env = signal.sosfiltfilt(signal.butter(1, 4, fs=SR, output="sos"), env)
    speaking = np.clip(env / (np.max(env) * 0.15), 0, 1)
    return fx * (1 - speaking * (1 - db(depth_db)))[:, None]


def master(mix: np.ndarray) -> np.ndarray:
    """Normalise and soft-limit to about -1 dBFS peak.

    Args:
        mix (np.ndarray): Summed stereo mix.

    Returns:
        np.ndarray: Mastered mix.
    """
    mix = mix / np.max(np.abs(mix)) * db(-3)
    mix = np.tanh(mix * 1.6) / np.tanh(1.6)  # gentle saturation / limiting
    return mix * db(-1) / np.max(np.abs(mix))


def write(path: Path, x: np.ndarray) -> None:
    """Write a 16-bit stereo WAV.

    Args:
        path (Path): Destination.
        x (np.ndarray): Stereo signal in [-1, 1].
    """
    wavfile.write(path, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))


def main() -> None:
    """Build the stems and the final mix."""
    voice = build_voice()
    fx = duck(build_effects(), voice)
    mix = master(voice * db(0) + fx * db(-2))
    peak = np.max(np.abs(voice * db(0) + fx * db(-2)))
    scale = np.max(np.abs(mix)) / peak
    write(ROOT / "vo-stem.wav", voice * scale)
    write(ROOT / "sfx-stem.wav", fx * db(-2) * scale)
    write(ROOT / "mix-social.wav", mix)
    print(f"Wrote mix-social.wav ({LENGTH:.1f}s) and stems to {ROOT}")


if __name__ == "__main__":
    main()
