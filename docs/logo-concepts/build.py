"""Generate Mantis Studio logo concept SVGs and a comparison sheet.

Run: python3 docs/logo-concepts/build.py
"""

import math
from pathlib import Path

OUT = Path(__file__).parent

BLACK = "#1E1E1E"
WHITE = "#F7F1ED"
GREEN = "#53B154"
DEEP = "#012F22"


def pts(points):
    """Format a list of (x, y) tuples as an SVG points string."""
    return " ".join(f"{x:.2f},{y:.2f}" for x, y in points)


def svg(view_box, body, width=None):
    """Wrap SVG body markup in a root element."""
    w = f' width="{width}"' if width else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view_box}"{w}>'
        f"{body}</svg>"
    )


# ---------------------------------------------------------------------------
# Concept A: Raptor M. A pointed M whose inner diagonals carry the spines of
# a mantis's raptorial forelegs; the top notch holds the triangular head.
# ---------------------------------------------------------------------------
RAPTOR_M = [
    (10, 88), (10, 30), (28, 12), (50, 36), (72, 12), (90, 30),
    (90, 88), (76, 88), (76, 28), (50, 56), (24, 28), (24, 88),
]


def spines(a, b, ts, length=5.5, half_base=2.4, rake=1.8, side=1):
    """Build raked triangular spines along edge a->b.

    Args:
        a (tuple): Edge start.
        b (tuple): Edge end.
        ts (list): Positions along the edge (0..1) for each spine.
        length (float): Spine length perpendicular to the edge.
        half_base (float): Half the spine base width.
        rake (float): How far the tip leans along the edge direction.
        side (int): 1 or -1, which side of the edge the spines point to.

    Returns:
        list: Polygons, one per spine.
    """
    dx, dy = b[0] - a[0], b[1] - a[1]
    n = math.hypot(dx, dy)
    ux, uy = dx / n, dy / n
    # Reason: the normal is chosen per side so spines point into the counter.
    nx, ny = -uy * side, ux * side
    out = []
    for t in ts:
        px, py = a[0] + dx * t, a[1] + dy * t
        out.append([
            (px - ux * half_base, py - uy * half_base),
            (px + ux * half_base, py + uy * half_base),
            (px + nx * length + ux * rake, py + ny * length + uy * rake),
        ])
    return out


def head(cx, top, w, h, eye_r, fill, eye_fill, antennae=None):
    """Draw an inverted-triangle mantis head with two compound eyes."""
    tri = [(cx - w / 2, top), (cx + w / 2, top), (cx, top + h)]
    ex = w / 2 - eye_r * 0.9
    eyes = "".join(
        f'<circle cx="{cx + s * ex:.2f}" cy="{top + eye_r * 0.95:.2f}" '
        f'r="{eye_r:.2f}" fill="{eye_fill}"/>'
        for s in (-1, 1)
    )
    ant = ""
    if antennae:
        stroke, sw = antennae
        ant = "".join(
            f'<path d="M{cx + s * w * 0.12:.2f} {top} '
            f'L{cx + s * w * 0.55:.2f} {top - 12:.2f}" '
            f'fill="none" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round"/>'
            for s in (-1, 1)
        )
    return f'{ant}<polygon points="{pts(tri)}" fill="{fill}"/>{eyes}'


def raptor_m(fg, accent, eye, with_spines=True, with_antennae=True):
    """Concept A body markup on a 100x100 grid."""
    body = f'<polygon points="{pts(RAPTOR_M)}" fill="{fg}"/>'
    if with_spines:
        left = spines((24, 28), (50, 56), [0.3, 0.58], side=1)
        right = spines((76, 28), (50, 56), [0.3, 0.58], side=-1)
        body += "".join(
            f'<polygon points="{pts(p)}" fill="{fg}"/>' for p in left + right
        )
    body += head(
        50, 2, 26, 22, 4.6, accent, eye,
        antennae=(accent, 1.6) if with_antennae else None,
    )
    return body


# ---------------------------------------------------------------------------
# Concept B: Strike M. Built on the 45-degree construction of the block-M
# reference (chamfered top-left, slashed feet), with the full stop replaced
# by a mantis head, echoing the "Mantis.Studio" period on the site. The
# third stroke rises at 45 degrees like a raised foreleg.
# ---------------------------------------------------------------------------
# Reason: coordinates derived from the reference's 45-degree lines, shifted
# to origin (x-76, y-196) so the mark sits in a 0..446 x 0..207 box.
STRIKE_M = [
    (0, 207), (0, 109), (109, 0), (376, 0), (376, 98),
    (446, 28), (446, 207), (334, 207), (334, 140),
    (267, 207), (167, 207), (167, 140), (100, 207),
]


def strike_m(fg, accent, eye):
    """Concept B body markup on a 0..470 x 0..207 grid."""
    body = f'<polygon points="{pts(STRIKE_M)}" fill="{fg}"/>'
    # Head sits on the baseline like a full stop.
    body += head(515, 118, 86, 89, 13, accent, eye)
    return body


# ---------------------------------------------------------------------------
# Concept C: Visor. Pure mantis head, front view, read as a sci-fi helmet.
# ---------------------------------------------------------------------------
def visor(fg, accent, slit):
    """Concept C body markup on a 100x100 grid."""
    face = [(10, 32), (90, 32), (53, 92), (47, 92)]
    eyes = "".join(
        f'<ellipse cx="{x}" cy="34" rx="13" ry="15" fill="{accent}" '
        f'transform="rotate({r} {x} 34)"/>'
        for x, r in ((20, -25), (80, 25))
    )
    slits = "".join(
        f'<rect x="{50 - w / 2:.1f}" y="{y}" width="{w:.1f}" height="2.6" '
        f'rx="1.3" fill="{slit}"/>'
        for y, w in ((52, 30), (59, 22), (66, 14))
    )
    antennae = "".join(
        f'<path d="M{50 + s * 7} 30 L{50 + s * 20} 6" stroke="{fg}" '
        f'stroke-width="3.2" stroke-linecap="round"/>'
        for s in (-1, 1)
    )
    return (
        f'{antennae}<polygon points="{pts(face)}" fill="{fg}" '
        f'stroke="{fg}" stroke-width="4" stroke-linejoin="round"/>{eyes}{slits}'
    )


# ---------------------------------------------------------------------------
# Concept D: Extruded M. Concept A's letterform given 3D depth, a nod to the
# 3D render and visualisation service.
# ---------------------------------------------------------------------------
def extruded_m(face, side, accent, eye, depth=(7, 7)):
    """Concept D body markup on a 100x100 grid."""
    dx, dy = depth
    sides = ""
    ring = RAPTOR_M + [RAPTOR_M[0]]
    for a, b in zip(ring, ring[1:]):
        quad = [a, b, (b[0] + dx, b[1] + dy), (a[0] + dx, a[1] + dy)]
        sides += f'<polygon points="{pts(quad)}" fill="{side}"/>'
    return (
        f"{sides}<polygon points=\"{pts(RAPTOR_M)}\" fill=\"{face}\"/>"
        + head(50, 2, 26, 22, 4.6, accent, eye, antennae=(accent, 1.6))
    )


CONCEPTS = {
    "a-raptor-m": {
        "title": "A · Raptor M",
        "note": "A pointed M whose inner strokes carry the spines of a mantis's folded forelegs. The head sits in the top notch. It reads as an M first and a mantis second.",
        "box": "0 -12 100 104",
        "light": raptor_m(BLACK, GREEN, BLACK),
        "dark": raptor_m(WHITE, GREEN, DEEP),
        "mono": raptor_m(BLACK, BLACK, WHITE),
        "favicon": raptor_m(BLACK, GREEN, BLACK, with_spines=False, with_antennae=False),
    },
    "b-strike-m": {
        "title": "B · Strike M.",
        "note": "Uses the 45° construction of your block-M reference. The full stop becomes a mantis head, which matches the “Mantis.Studio” period on the site. It's the boldest and most typographic option.",
        "box": "-10 -10 580 227",
        "light": strike_m(BLACK, GREEN, BLACK),
        "dark": strike_m(WHITE, GREEN, DEEP),
        "mono": strike_m(BLACK, BLACK, WHITE),
        "favicon": strike_m(BLACK, GREEN, BLACK),
    },
    "c-visor": {
        "title": "C · Visor",
        "note": "A front-on mantis head drawn like a sci-fi helmet: compound eyes as the visor lenses and interface slits across the face. This is the most literal insect option.",
        "box": "0 0 100 100",
        "light": visor(BLACK, GREEN, WHITE),
        "dark": visor(WHITE, GREEN, DEEP),
        "mono": visor(BLACK, BLACK, WHITE),
        "favicon": visor(BLACK, GREEN, WHITE),
    },
    "d-extruded-m": {
        "title": "D · Extruded M",
        "note": "Concept A with 3D depth, as a nod to the render and visualisation work. It's best used as a hero or 3D asset, with A as the flat logo.",
        "box": "0 -12 108 112",
        "light": extruded_m(BLACK, GREEN, GREEN, BLACK),
        "dark": extruded_m(WHITE, GREEN, GREEN, DEEP),
        "mono": extruded_m(BLACK, "#8A8A8A", BLACK, WHITE),
        "favicon": extruded_m(BLACK, GREEN, GREEN, BLACK),
    },
}


def lockup(key, c, fg, bg):
    """Mark plus MANTIS.STUDIO wordmark, horizontal."""
    return (
        f'<div class="lockup" style="background:{bg};color:{fg}">'
        f'{svg(c["box"], c["light" if bg == WHITE else "dark"])}'
        f'<span>MANTIS<b style="color:{GREEN}">.</b>STUDIO</span></div>'
    )


def sheet():
    """Build the HTML comparison sheet."""
    cards = ""
    for key, c in CONCEPTS.items():
        for variant in ("light", "dark", "mono"):
            (OUT / f"{key}-{variant}.svg").write_text(svg(c["box"], c[variant]))
        cards += f"""
<section>
  <header><h2>{c['title']}</h2><p>{c['note']}</p></header>
  <div class="row">
    <div class="tile" style="background:{WHITE}">{svg(c['box'], c['light'])}</div>
    <div class="tile" style="background:{BLACK}">{svg(c['box'], c['dark'])}</div>
    <div class="tile" style="background:{DEEP}">{svg(c['box'], c['dark'])}</div>
    <div class="tile" style="background:#fff">{svg(c['box'], c['mono'])}</div>
    <div class="tile small" style="background:{WHITE}">
      {svg(c['box'], c['favicon'], 48)}{svg(c['box'], c['favicon'], 32)}{svg(c['box'], c['favicon'], 16)}
    </div>
  </div>
  <div class="row two">{lockup(key, c, BLACK, WHITE)}{lockup(key, c, WHITE, BLACK)}</div>
</section>"""
    html = f"""<!doctype html><html><head><meta charset="utf-8">
<title>Mantis Studio logo concepts</title>
<link href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap" rel="stylesheet">
<style>
body{{margin:0;padding:40px;background:#E9E4DF;font-family:Switzer,system-ui,sans-serif;color:{BLACK}}}
h1{{font-weight:500;letter-spacing:-.03em;margin:0 0 32px}}
section{{margin-bottom:48px}}
header{{display:flex;gap:32px;align-items:baseline;margin-bottom:12px}}
h2{{font-weight:500;font-size:20px;margin:0;white-space:nowrap}}
header p{{margin:0;max-width:720px;opacity:.75;font-size:14px}}
.row{{display:grid;grid-template-columns:repeat(4,1fr) 180px;gap:8px;margin-bottom:8px}}
.row.two{{grid-template-columns:1fr 1fr}}
.tile{{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:6px}}
.tile>svg{{width:62%;max-height:62%}}
.tile.small{{gap:14px}}
.lockup{{display:flex;align-items:center;gap:18px;padding:28px 32px;border-radius:6px}}
.lockup svg{{height:56px;width:auto}}
.lockup span{{font-size:34px;font-weight:600;letter-spacing:-.01em}}
</style></head><body><h1>Mantis Studio: logo concepts, round 1</h1>{cards}</body></html>"""
    (OUT / "index.html").write_text(html)


if __name__ == "__main__":
    sheet()
    print("wrote", OUT / "index.html")
