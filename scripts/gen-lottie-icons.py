"""Generates the three About Values Lottie icons (public/lottie/*.json).

Run: python3 scripts/gen-lottie-icons.py public/lottie

Hand-built Lottie (bodymovin) JSON played back with
@lottiefiles/dotlottie-react, matching the visual language of
boonglobal.io's "The Boon Difference" icons (audited from their live
.lottie files, 2026-09-23):

- 1200x1200 comp, 30fps, played autoplay+loop at devicePixelRatio 2.
- Thin solid rings (stroke ~25 on 1200 ≈ 2%) plus DOTTED rings. Dots are
  a stroke dash array with a near-zero dash, a large gap and round caps
  ("lc":2): each dash collapses to one round dot. 32 dots per ring
  (gap = circumference / 32).
- Motion is scale / opacity / stroke-width / dash-offset / rotation with
  a sharp ease: out (0.84, 0) -> in (0.19, 1).
- When a dotted ring is scaled, its stroke width is counter-animated
  (width = base / scale) so dots keep the same on-screen size.

Geometry rule that broke the previous version: every shape is drawn
around (0, 0) and the LAYER is positioned at the comp centre. Drawing a
path at the comp centre AND positioning the layer there double-offsets
it (the old diamond rendered mostly off-canvas as a stray chevron). The
earlier "animated scale/opacity/fill never render" conclusions were
side effects of that offset — Boon's own files use all three and render
fine in the same player.

Schema notes that still matter:
- A layer's "ks" has no "ty"; a shape group's "tr" needs "ty":"tr".
- A static ("a":0) shape path's "k" is the path object itself; an
  animated path's keyframe "s" wraps it in a 1-element list.
"""

import json
import math
import sys

SIZE = 1200
CENTER = [SIZE / 2, SIZE / 2]
FR = 30
OP = 120  # 4s loop at 30fps
# Deep terracotta #B0492A (2026-09-27, --terracotta in globals.css): the
# icons sit bare on the off-white Our Values section and match the open
# row's heading and rule. Earlier: brand ink #276941, and before that a
# pale green (0.7176, 0.7804, 0.7373) that only read on a dark ground.
COLOR = [176 / 255, 73 / 255, 42 / 255, 1]

STROKE = 24  # solid line width, in comp units
DOT = 26  # dotted-ring dot diameter, in comp units
DOTS_PER_RING = 32
EASE_OUT = {"x": [0.84], "y": [0]}
EASE_IN = {"x": [0.19], "y": [1]}
LINEAR_OUT = {"x": [0.167], "y": [0.167]}
LINEAR_IN = {"x": [0.833], "y": [0.833]}


# ---------------------------------------------------------------
# Primitive builders
# ---------------------------------------------------------------

def static(val):
    """A non-animated property."""
    return {"a": 0, "k": val}


def kf(t, val, ease=True, hold=False):
    """One keyframe. val is always a list. hold=True jumps (no tween)."""
    frame = {"t": t, "s": val}
    if hold:
        frame["h"] = 1
        return frame
    frame["o"] = EASE_OUT if ease else LINEAR_OUT
    frame["i"] = EASE_IN if ease else LINEAR_IN
    return frame


def animated(keyframes):
    """An animated property; the last keyframe carries no easing."""
    frames = [dict(k) for k in keyframes]
    frames[-1] = {"t": frames[-1]["t"], "s": frames[-1]["s"]}
    return {"a": 1, "k": frames}


def group_tr():
    return {
        "ty": "tr",
        "p": static([0, 0]),
        "a": static([0, 0]),
        "s": static([100, 100]),
        "r": static(0),
        "o": static(100),
        "sk": static(0),
        "sa": static(0),
    }


def stroke(width, dashes=None):
    st = {
        "ty": "st",
        "c": static(COLOR),
        "o": static(100),
        "w": width if isinstance(width, dict) else static(width),
        "lc": 2 if dashes else 1,
        "lj": 1,
        "ml": 4,
    }
    if dashes:
        st["d"] = dashes
    return st


def dot_dashes(diameter, offset=None, count=DOTS_PER_RING):
    """Dash array that renders `count` evenly spaced round dots."""
    gap = math.pi * diameter / count - 0.01
    return [
        {"n": "d", "nm": "dash", "v": static(0.01)},
        {"n": "g", "nm": "gap", "v": static(gap)},
        {"n": "o", "nm": "offset", "v": offset if offset else static(0)},
    ]


def ellipse(w, h=None):
    return {"ty": "el", "p": static([0, 0]), "s": static([w, h if h else w])}


def fill():
    return {"ty": "fl", "c": static(COLOR), "o": static(100), "r": 1}


def line(x1, y1, x2, y2):
    zero = [0, 0]
    path = {"i": [zero, zero], "o": [zero, zero], "v": [[x1, y1], [x2, y2]], "c": False}
    return {"ty": "sh", "ks": static(path)}


def layer(ind, nm, items, scale=None, opacity=None, rotation=None, position=None):
    """A shape layer centred on the comp; items are drawn around (0,0)."""
    return {
        "ddd": 0,
        "ind": ind,
        "ty": 4,
        "nm": nm,
        "sr": 1,
        "ks": {
            "p": position if position else static(CENTER),
            "a": static([0, 0]),
            "s": scale if scale else static([100, 100]),
            "r": rotation if rotation else static(0),
            "o": opacity if opacity else static(100),
            "sk": static(0),
            "sa": static(0),
        },
        "ao": 0,
        "shapes": [{"ty": "gr", "nm": nm, "it": items + [group_tr()]}],
        "ip": 0,
        "op": OP,
        "st": 0,
        "bm": 0,
    }


def doc(layers, nm):
    # Lottie paints layers[0] on top; callers list back-to-front, so reverse.
    ordered = list(reversed(layers))
    for index, lyr in enumerate(ordered, start=1):
        lyr["ind"] = index
    return {
        "v": "5.12.1",
        "fr": FR,
        "ip": 0,
        "op": OP,
        "w": SIZE,
        "h": SIZE,
        "nm": nm,
        "ddd": 0,
        "assets": [],
        "layers": ordered,
    }


# Each icon has its own silhouette so the three cards read as different
# ideas at a glance: a SQUARE (spec), a LINE of stops (one person, end to
# end), an EYE (watching). They share only the stroke weight, the dotted
# motif and the sharp ease.


def rect(w, h=None, roundness=0):
    return {"ty": "rc", "p": static([0, 0]), "s": static([w, h if h else w]), "r": static(roundness)}


def trim(end):
    """Trim-paths modifier: draws the path from 0% up to `end` %."""
    return {"ty": "tm", "s": static(0), "e": end, "o": static(0), "m": 1}


def eased(pairs):
    """Eased track from (frame, value) pairs; scalars are list-wrapped."""
    return animated([kf(t, v if isinstance(v, list) else [v]) for t, v in pairs])


# ---------------------------------------------------------------
# Icon 0: "Held to Spec" — a square gauge.
# A solid rounded frame and a crosshair. A dotted inner square drifts
# out of tolerance (rotates 45° to a diamond, shrinks) and snaps back
# into alignment (a further 45°, landing at 90°, visually identical to
# 0° for a square, so the loop is seamless). The crosshair draws in as
# the square locks into spec and retracts as it drifts.
# ---------------------------------------------------------------

def build_held_to_spec():
    frame_size, gauge = 800, 520
    perimeter = 4 * gauge
    gauge_dots = 40  # multiple of 4 keeps the pattern 90° symmetric
    gap = perimeter / gauge_dots - 0.01
    dashes = [
        {"n": "d", "nm": "dash", "v": static(0.01)},
        {"n": "g", "nm": "gap", "v": static(gap)},
        {"n": "o", "nm": "offset", "v": static(0)},
    ]

    rotation = eased([(0, 0), (24, 0), (54, 45), (70, 45), (100, 90), (OP, 90)])
    scale = eased([(0, [100, 100, 100]), (24, [100, 100, 100]), (54, [78, 78, 100]),
                   (70, [78, 78, 100]), (100, [100, 100, 100]), (OP, [100, 100, 100])])
    width = eased([(0, DOT), (24, DOT), (54, DOT / 0.78), (70, DOT / 0.78), (100, DOT), (OP, DOT)])
    square = layer(
        0,
        "gauge",
        [rect(gauge), stroke(width, dashes)],
        scale=scale,
        rotation=rotation,
    )

    frame = layer(0, "frame", [rect(frame_size, roundness=90), stroke(STROKE)])

    # Crosshair arms, drawn outward from the centre gap while in spec.
    reach = eased([(0, 100), (24, 100), (40, 0), (84, 0), (104, 100), (OP, 100)])
    arms = []
    for nm, (dx, dy) in {"n": (0, -1), "e": (1, 0), "s": (0, 1), "w": (-1, 0)}.items():
        arms.append(layer(
            0,
            f"cross-{nm}",
            [line(dx * 70, dy * 70, dx * 190, dy * 190), stroke(STROKE), trim(reach)],
        ))
    centre = layer(0, "centre", [ellipse(44), fill()])
    return doc([frame, square, *arms, centre], nm="held-to-spec")


# ---------------------------------------------------------------
# Icon 1: "One Set of Hands" — one carrier, sketch to shipped.
# A dotted track with three stops. A single ring (the one person)
# carries the work from stop to stop, and a solid trace draws in behind
# it — nothing is handed off. At the last stop the trace fades, the
# ring returns to the start, and it begins again.
# ---------------------------------------------------------------

def build_one_set_of_hands():
    span = 420
    stops = [-span, 0, span]
    moves = [(12, 42), (54, 84)]  # (start, end) frame of each leg
    fade_start, fade_end, reset = 96, 110, 112

    track_len = 2 * span
    track = layer(0, "track", [
        line(-span, 0, span, 0),
        stroke(18, [
            {"n": "d", "nm": "dash", "v": static(0.01)},
            {"n": "g", "nm": "gap", "v": static(track_len / 20 - 0.01)},
            {"n": "o", "nm": "offset", "v": static(0)},
        ]),
    ])
    stop_layers = [
        layer(0, f"stop-{i}", [ellipse(64), fill()], position=static([CENTER[0] + x, CENTER[1]]))
        for i, x in enumerate(stops)
    ]

    traces = []
    for leg, (start, end) in enumerate(moves):
        drawn = animated([
            kf(0, [0]), kf(start, [0]), kf(end, [100]),
            kf(reset, [100], hold=True), kf(reset + 0.01, [0]), kf(OP, [0]),
        ])
        fade = animated([
            kf(0, [100]), kf(fade_start, [100]), kf(fade_end, [0]),
            kf(reset, [0], hold=True), kf(reset + 0.01, [100]), kf(OP, [100]),
        ])
        x0, x1 = stops[leg], stops[leg + 1]
        traces.append(layer(
            0, f"trace-{leg}", [line(x0, 0, x1, 0), stroke(STROKE), trim(drawn)], opacity=fade,
        ))

    def at(x):
        return [CENTER[0] + x, CENTER[1]]

    carrier_pos = animated([
        kf(0, at(stops[0])), kf(moves[0][0], at(stops[0])), kf(moves[0][1], at(stops[1])),
        kf(moves[1][0], at(stops[1])), kf(moves[1][1], at(stops[2])),
        kf(reset, at(stops[2]), hold=True), kf(reset + 0.01, at(stops[0])), kf(OP, at(stops[0])),
    ])
    carrier_fade = animated([
        kf(0, [100]), kf(fade_start, [100]), kf(fade_end, [0]),
        kf(reset, [0], hold=True), kf(reset + 0.01, [0]), kf(OP, [100]),
    ])
    carrier = layer(
        0, "carrier", [ellipse(170), stroke(STROKE)], position=carrier_pos, opacity=carrier_fade,
    )
    return doc([track, *traces, *stop_layers, carrier], nm="one-set-of-hands")


# ---------------------------------------------------------------
# Icon 2: "Still Watching After Launch" — an open eye.
# A solid almond outline inside a slowly flowing dotted halo. The iris
# (solid ring + dotted inner ring + pupil) glances left, right, back to
# centre, and the whole eye blinks once per loop (the lids are an
# animated path; the iris squashes vertically in sync).
# ---------------------------------------------------------------

def eye_path(half_width, lift):
    """Closed almond: two cubic lids meeting at the corners.
    lift = how far the control handles pull the lids open."""
    reach = half_width * 0.55
    return {
        "v": [[-half_width, 0], [half_width, 0]],
        "o": [[reach, -lift], [-reach, lift]],
        "i": [[reach, lift], [-reach, -lift]],
        "c": True,
    }


def build_still_watching():
    blink = [(0, 1), (78, 1), (84, 0.06), (92, 1), (OP, 1)]  # openness over time

    def lids(half_width, lift):
        frames = [kf(t, [eye_path(half_width, lift * o)]) for t, o in blink]
        return {"ty": "sh", "ks": animated(frames)}

    halo_w, halo_lift = 540, 400
    halo_gap = 64
    halo_flow = animated([kf(0, [0], ease=False), kf(OP, [-halo_gap * 6], ease=False)])
    halo = layer(0, "halo", [
        lids(halo_w, halo_lift),
        stroke(DOT * 0.8, [
            {"n": "d", "nm": "dash", "v": static(0.01)},
            {"n": "g", "nm": "gap", "v": static(halo_gap - 0.01)},
            {"n": "o", "nm": "offset", "v": halo_flow},
        ]),
    ])
    lid = layer(0, "lids", [lids(440, 300), stroke(STROKE)])

    glance = 110
    look = [(0, 0), (10, 0), (24, -glance), (40, -glance), (54, glance), (68, glance), (80, 0), (OP, 0)]
    squash = [(t, [100, 100 * max(o, 0.06), 100]) for t, o in blink]

    def iris_part(nm, items):
        return layer(
            0, nm, items,
            position=eased([(t, [CENTER[0] + x, CENTER[1]]) for t, x in look]),
            scale=eased(squash),
        )

    iris = iris_part("iris", [ellipse(300), stroke(STROKE)])
    inner = iris_part("iris-dots", [ellipse(200), stroke(DOT * 0.7, dot_dashes(200, count=16))])
    pupil = iris_part("pupil", [ellipse(80), fill()])
    return doc([halo, lid, iris, inner, pupil], nm="still-watching")


if __name__ == "__main__":
    out_dir = sys.argv[1] if len(sys.argv) > 1 else "."
    icons = {
        "held-to-spec": build_held_to_spec(),
        "one-set-of-hands": build_one_set_of_hands(),
        "still-watching": build_still_watching(),
    }
    for name, data in icons.items():
        with open(f"{out_dir}/{name}.json", "w") as f:
            json.dump(data, f)
    print(f"wrote {len(icons)} lottie files")
