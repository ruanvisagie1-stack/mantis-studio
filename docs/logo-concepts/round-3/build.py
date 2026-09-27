"""Generate Mantis Studio round 3: "M." lettermark + MANTIS.STUDIO wordmark.

Brief (confirmed 2026-09-26): block M on the 45-degree construction of the
user's reference 1 (chamfered top-left, slashed feet, stop fused to the right
leg), plus custom lettering on the same grid. The full stop is the only mantis
nod, shaped or placed like a compound eye. Monochrome.

Run: python3 docs/logo-concepts/round-3/build.py
"""

import html
from pathlib import Path

OUT = Path(__file__).parent
INK = "#1E1E1E"
PAPER = "#F7F1ED"

# Grid: cap height 16 units. Every diagonal is 45 degrees.
H = 16


def m_heavy():
    """Lettermark M with the stop block fused to the right leg (reference 1
    topology). Stem 7, notch 5 (reference is about 0.46H / 0.34H).

    Returns:
        list[tuple[float, float]]: Outline, y down.
    """
    s, t = 7, 5
    # Reason: the fused block (x 28-33, from y=s down) thickens the right leg,
    # which would otherwise be only H-s-t = 4 units wide at this weight.
    return [(0, H), (0, H - s), (H - s, 0), (H, 0), (H, t), (H + t, 0), (H + t + s, 0),
            (H + t + s, s), (H + 2 * t + s, s), (H + 2 * t + s, H), (2 * s + 2 * t, H),
            (2 * s + 2 * t, H - t), (2 * s + t, H), (s + t, H), (s + t, H - t), (s, H)]


def m_light():
    """M on the wordmark weight (stem 5, notch 5), no fused block, so the stop
    can stand apart.

    Returns:
        list[tuple[float, float]]: Outline, y down.
    """
    return [(0, 16), (0, 11), (11, 0), (16, 0), (16, 5), (21, 0), (26, 0), (26, 16),
            (20, 16), (20, 11), (15, 16), (10, 16), (10, 11), (5, 16)]


# Wordmark letters: stem 5, bars 4, 45-degree chamfer on the top-left corner.
# Each entry: (width, [outer polygon, optional counter polygons...]).
LETTERS = {
    "M": (26, [m_light()]),
    "A": (14, [[(0, 16), (0, 5), (5, 0), (9, 0), (14, 5), (14, 16), (9, 16), (9, 12),
                (5, 12), (5, 16)], [(5, 5), (9, 5), (9, 8), (5, 8)]]),
    "N": (14, [[(0, 16), (0, 5), (5, 0), (9, 4), (9, 0), (14, 0), (14, 16), (9, 16),
                (9, 11), (5, 7), (5, 16)]]),
    "T": (14, [[(0, 4), (4, 0), (14, 0), (14, 4), (9.5, 4), (9.5, 16), (4.5, 16),
                (4.5, 4)]]),
    "I": (5, [[(0, 16), (0, 5), (5, 0), (5, 16)]]),
    "S": (14, [[(0, 4), (4, 0), (14, 0), (14, 4), (5, 4), (5, 6), (14, 6), (14, 16),
                (0, 16), (0, 12), (9, 12), (9, 10), (0, 10)]]),
    "U": (14, [[(0, 5), (5, 0), (5, 11), (9, 11), (9, 0), (14, 0), (14, 16), (0, 16)]]),
    # Reason: D keeps square left corners; with the chamfer it would read as O.
    "D": (14, [[(0, 0), (9, 0), (14, 5), (14, 11), (9, 16), (0, 16)],
               [(5, 5), (9, 5), (9, 11), (5, 11)]]),
    "O": (14, [[(0, 5), (5, 0), (9, 0), (14, 5), (14, 11), (9, 16), (5, 16), (0, 11)],
               [(5, 5), (9, 5), (9, 11), (5, 11)]]),
}
TRACK = 3


# --- Full stops: the compound-eye nod ----------------------------------------
# Each returns path data for a stop whose left edge is at x0, sized to `size`.


def poly_d(points, dx=0.0, dy=0.0, k=1.0):
    """Polygon to SVG path data.

    Args:
        points (list[tuple[float, float]]): Vertices.
        dx (float): X offset.
        dy (float): Y offset.
        k (float): Scale.

    Returns:
        str: Path data.
    """
    return "M" + " L".join(f"{x * k + dx:.2f} {y * k + dy:.2f}" for x, y in points) + "Z"


def circle_d(cx, cy, r):
    """Circle as path data (two arcs), so it can punch holes with evenodd.

    Args:
        cx (float): Centre x.
        cy (float): Centre y.
        r (float): Radius.

    Returns:
        str: Path data.
    """
    return (f"M{cx - r:.2f} {cy:.2f} A{r} {r} 0 1 0 {cx + r:.2f} {cy:.2f} "
            f"A{r} {r} 0 1 0 {cx - r:.2f} {cy:.2f}Z")


def stop_pupil(x0, size):
    """Square stop with a small round hole: the dark pseudopupil on a mantis eye."""
    return poly_d([(0, 0), (size, 0), (size, size), (0, size)], x0, H - size) + circle_d(
        x0 + size / 2, H - size / 2, size * 0.2)


def stop_bulge(x0, size):
    """Square stop whose top-right corner is rounded: the eye's dome."""
    y0, r = H - size, size * 0.6
    return (f"M{x0:.2f} {y0:.2f} L{x0 + size - r:.2f} {y0:.2f} A{r} {r} 0 0 1 "
            f"{x0 + size:.2f} {y0 + r:.2f} L{x0 + size:.2f} {H:.2f} L{x0:.2f} {H:.2f}Z")


def stop_round(x0, size):
    """Round stop on the baseline: a compound eye, set as a plain full stop."""
    return circle_d(x0 + size / 2, H - size / 2, size / 2)


def stop_hex(x0, size):
    """Hexagon stop: one ommatidium, the unit a compound eye is built from."""
    r = size / 2 / 0.866
    cx, cy = x0 + size / 2, H - size / 2
    pts = [(cx + r * dx, cy + r * dy) for dx, dy in
           [(1, 0), (0.5, 0.866), (-0.5, 0.866), (-1, 0), (-0.5, -0.866), (0.5, -0.866)]]
    # Reason: flat-sided hexagon is wider than tall; nudge to sit on the baseline.
    return poly_d(pts, 0, 0)


def stop_raised(x0, size):
    """Round stop lifted to cap height, where the eye sits on the head."""
    return circle_d(x0 + size / 2, size / 2, size / 2)


# --- Lettermarks ----------------------------------------------------------------


def mark_fused(hole):
    """Heavy M with the fused block carrying the eye detail.

    Args:
        hole (str): "pupil" or "bulge".

    Returns:
        tuple[str, float]: Path data and width.
    """
    body = m_heavy()
    if hole == "pupil":
        return poly_d(body) + circle_d(30.5, 11.5, 1.25), 33
    # Bulge: round only the block's top-right corner (radius 3). A full-width
    # quarter circle (radius 5) made the mark read as "Mh".
    pts = body[:7]  # up to (28, 0)
    d = poly_d(pts)[:-1]
    d += " L28 7 L30 7 A3 3 0 0 1 33 10 L33 16 L24 16 L24 11 L19 16 L12 16 L12 11 L7 16 Z"
    return d, 33


def mark_detached(stop_fn, size=6):
    """Light M with a separate stop.

    Args:
        stop_fn (Callable): Stop builder.
        size (float): Stop size.

    Returns:
        tuple[str, float]: Path data and width.
    """
    return poly_d(m_light()) + stop_fn(26 + TRACK, size), 26 + TRACK + size


def wordmark(stop_fn, size=5):
    """MANTIS.STUDIO on the grid, with the chosen stop as its full stop.

    Args:
        stop_fn (Callable): Stop builder.
        size (float): Stop size.

    Returns:
        tuple[str, float]: Path data and width.
    """
    d, x = "", 0.0
    for ch in "MANTIS.STUDIO":
        if ch == ".":
            d += stop_fn(x, size)
            x += size + TRACK
            continue
        w, polys = LETTERS[ch]
        d += "".join(poly_d(p, x) for p in polys)
        x += w + TRACK
    return d, x - TRACK


def svg(d, width, pad=2.0, px=None):
    """Wrap path data in an SVG sized to its content.

    Args:
        d (str): Path data (evenodd).
        width (float): Content width in grid units.
        pad (float): Padding in grid units.
        px (int | None): Optional rendered height in pixels.

    Returns:
        str: SVG markup.
    """
    vb = f"{-pad} {-pad} {width + 2 * pad} {H + 2 * pad}"
    size = f' height="{px}"' if px else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{size}>'
            f'<path d="{d}" fill="currentColor" fill-rule="evenodd"/></svg>')


VARIANTS = [
    ("a-pupil", "A · Pupil", lambda: mark_fused("pupil"), stop_pupil,
     "Closest to your reference: heavy M with the block fused to the right leg. A small "
     "round hole sits in the block, like the dark pseudopupil on a mantis eye (your "
     "green head photo). It's invisible at favicon size, where it's simply the block M."),
    ("b-bulge", "B · Bulge", lambda: mark_fused("bulge"), stop_bulge,
     "Same heavy fused M, but the block's outer top corner is rounded, like the dome of "
     "the eye. It's the only curve in an all-45° mark: quiet up close, and it softens "
     "the silhouette at small sizes. It's the subtlest option here."),
    ("c-round", "C · Round", lambda: mark_detached(stop_round), stop_round,
     "A lighter M, so the right leg stands on its own, with a separate round full stop. "
     "It's the most classic 'M.' and the easiest to read. The round stop against all "
     "the angles is the compound eye."),
    ("d-hex", "D · Ommatidium", lambda: mark_detached(stop_hex), stop_hex,
     "The lighter M with a hexagon stop. A compound eye is built from thousands of "
     "hexagonal lenses, so the stop is one of them. The hexagon keeps the angular "
     "language that a circle breaks."),
    ("e-raised", "E · Raised", lambda: mark_detached(stop_raised), stop_raised,
     "The stop moves up to cap height, where the eye sits on the head. It's the boldest "
     "nod, but it no longer reads as a full stop, and in the wordmark it becomes a "
     "raised dot: MANTIS˙STUDIO."),
]


def card(slug, title, mark_fn, stop_fn, text):
    """Build one variant row: lettermark tiles, size tests and wordmarks.

    Args:
        slug (str): File slug.
        title (str): Display title.
        mark_fn (Callable): Returns (path data, width) for the lettermark.
        stop_fn (Callable): Stop builder for the wordmark.
        text (str): Rationale.

    Returns:
        str: HTML.
    """
    md, mw = mark_fn()
    wd, ww = wordmark(stop_fn)
    (OUT / f"{slug}-mark.svg").write_text(svg(md, mw) + "\n")
    (OUT / f"{slug}-wordmark.svg").write_text(svg(wd, ww) + "\n")
    sizes = "".join(f'<div class="sz">{svg(md, mw, px=p)}<span>{p}px</span></div>'
                    for p in (40, 24, 14))
    return f"""
<article class="card">
  <div class="marks">
    <div class="tile light">{svg(md, mw)}</div>
    <div class="tile dark">{svg(md, mw)}</div>
    <div class="sizes">{sizes}</div>
  </div>
  <div class="words">
    <div class="band light">{svg(wd, ww)}</div>
    <div class="band dark">{svg(wd, ww)}</div>
    <header><h2>{title}</h2></header>
    <p class="why">{html.escape(text)}</p>
  </div>
</article>"""


PAGE = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mantis Studio logo concepts, round 3</title>
<link href="https://api.fontshare.com/v2/css?f[]=switzer@400,500&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Fragment+Mono&display=swap" rel="stylesheet">
<style>
:root{--ink:%(ink)s;--paper:%(paper)s;--line:rgba(30,30,30,.12)}
*{box-sizing:border-box;margin:0}
body{background:var(--paper);color:var(--ink);font:16px/1.55 Switzer,Inter,system-ui,sans-serif;
  -webkit-font-smoothing:antialiased;padding:72px 24px 96px}
.wrap{max-width:1240px;margin:0 auto}
.label{font:12px 'Fragment Mono',ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;opacity:.55}
h1{font-weight:400;font-size:clamp(34px,5vw,56px);letter-spacing:-.03em;line-height:1.05;margin:14px 0 18px}
.lede{max-width:680px;opacity:.75}
.card{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:28px;
  border-top:1px solid var(--line);padding:28px 0;margin-top:28px}
.marks{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start}
.tile{aspect-ratio:1;border-radius:10px;display:grid;place-items:center}
.tile svg{width:74%%}
.light{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}
.dark{background:var(--ink);color:var(--paper)}
.sizes{grid-column:1/-1;display:flex;align-items:flex-end;gap:22px;margin-top:10px}
.sz{display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.sz span{font:10px 'Fragment Mono',monospace;opacity:.45}
.words{display:flex;flex-direction:column;gap:8px}
.band{border-radius:10px;padding:36px 32px;display:grid;place-items:center}
.band svg{width:100%%}
h2{font-weight:500;font-size:20px;letter-spacing:-.01em;margin-top:10px}
.why{font-size:14.5px;opacity:.78;max-width:620px}
@media (max-width:820px){.card{grid-template-columns:1fr}}
</style></head><body><div class="wrap">
<p class="label">Mantis Studio · logo exploration · round 3 · monochrome</p>
<h1>M. lettermark + wordmark</h1>
<p class="lede">These are built on the 45° construction of your block-M reference: chamfered
top-left, slashed feet, and flat bottoms. The wordmark uses the same grid, with a 45° cut on
each letter's top-left corner. Only the full stop changes between options, and it's the one
mantis nod, shaped or placed like a compound eye. The glass and iridescent 3D treatment comes
once you've picked a direction.</p>
%(cards)s
</div></body></html>"""


def main():
    """Write SVGs for every variant and the review sheet."""
    cards = "".join(card(*v) for v in VARIANTS)
    (OUT / "index.html").write_text(PAGE % {"ink": INK, "paper": PAPER, "cards": cards})
    print(f"Wrote {len(VARIANTS)} variants to {OUT}")


if __name__ == "__main__":
    main()
