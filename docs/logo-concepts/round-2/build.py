"""Generate Mantis Studio round 2 logo concepts (monochrome) and a review sheet.

Brief: new directions beyond the M letterform, an abstract hint of a mantis,
carrying precision/focus, design + dev + 3D, and agentic ideas.

Run: python3 docs/logo-concepts/round-2/build.py
"""

import html
import math
from pathlib import Path

OUT = Path(__file__).parent

INK = "#1E1E1E"
PAPER = "#F7F1ED"


def pts(points):
    """Format (x, y) tuples as an SVG points string.

    Args:
        points (list[tuple[float, float]]): Coordinates.

    Returns:
        str: Space-separated "x,y" pairs.
    """
    return " ".join(f"{x:.2f},{y:.2f}" for x, y in points)


def rotate(point, deg, cx=50.0, cy=50.0):
    """Rotate a point around (cx, cy).

    Args:
        point (tuple[float, float]): Point to rotate.
        deg (float): Angle in degrees (clockwise in SVG space).
        cx (float): Pivot x.
        cy (float): Pivot y.

    Returns:
        tuple[float, float]: Rotated point.
    """
    a = math.radians(deg)
    x, y = point[0] - cx, point[1] - cy
    return (cx + x * math.cos(a) - y * math.sin(a), cy + x * math.sin(a) + y * math.cos(a))


def shrink(poly, amount):
    """Pull every vertex of a polygon toward its centroid.

    Args:
        poly (list[tuple[float, float]]): Polygon vertices.
        amount (float): Distance in viewBox units.

    Returns:
        list[tuple[float, float]]: Inset polygon.
    """
    cx = sum(p[0] for p in poly) / len(poly)
    cy = sum(p[1] for p in poly) / len(poly)
    out = []
    for x, y in poly:
        d = math.hypot(x - cx, y - cy)
        out.append((x - (x - cx) / d * amount, y - (y - cy) / d * amount))
    return out


# --- Concepts -----------------------------------------------------------------
# Each builder takes a unique id prefix (masks/clips need unique ids when many
# copies of the same mark share one HTML page) and returns inner SVG markup.


def tilt(uid):
    """A · Tilt: the mantis head, eyes split off by a gap, tilted like a mantis
    watching you."""
    angle = -9
    head = [rotate(p, angle) for p in [(18, 30), (82, 30), (50, 84)]]
    eyes = [rotate(p, angle) for p in [(18, 29), (82, 29)]]
    cuts = "".join(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="11" fill="black"/>' for x, y in eyes)
    dots = "".join(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="7.5"/>' for x, y in eyes)
    return (
        f'<defs><mask id="{uid}m"><rect width="100" height="100" fill="white"/>{cuts}</mask></defs>'
        f'<g fill="currentColor">'
        f'<polygon points="{pts(head)}" stroke="currentColor" stroke-width="6" '
        f'stroke-linejoin="round" mask="url(#{uid}m)"/>{dots}</g>'
    )


def sense(uid):
    """B · Sense: a focus point with two antennae reading the air, one long, one
    short. Sensing before acting: the agentic idea."""
    return (
        '<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round">'
        '<path d="M46 62 C47 42 56 26 80 15"/>'
        '<path d="M38 64 C33 50 28 42 18 37"/></g>'
        '<circle cx="42" cy="75" r="9" fill="currentColor"/>'
    )


def pixel(uid, animate=True):
    """C · Pixel: the head built from 15 UI pixels. The two eye pixels are solid,
    the chin pixel blinks like a text cursor."""
    size, gap = 9.0, 3.0
    step = size + gap
    top = 50 - (5 * step - gap) / 2
    cells = []
    for row, count in enumerate([5, 4, 3, 2, 1]):
        left = 50 - (count * step - gap) / 2
        for col in range(count):
            x, y = left + col * step, top + row * step
            eye = row == 0 and col in (0, count - 1)
            chin = row == 4
            opacity = "1" if eye or chin else "0.32"
            blink = (
                '<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.5;0.5;1" '
                'dur="1.1s" repeatCount="indefinite"/>'
                if chin and animate
                else ""
            )
            cells.append(
                f'<rect x="{x:.2f}" y="{y:.2f}" width="{size}" height="{size}" rx="2" '
                f'opacity="{opacity}">{blink}</rect>'
            )
    return f'<g fill="currentColor">{"".join(cells)}</g>'


def facet(uid):
    """D · Facet: the head as a low-poly pyramid seen from above, three faces lit
    like a 3D render. The off-centre apex gives it a direction."""
    a, b, c = (16, 26), (84, 26), (50, 86)
    apex = (57, 45)
    faces = [([a, b, apex], "1"), ([b, c, apex], "0.55"), ([c, a, apex], "0.22")]
    polys = "".join(
        f'<polygon points="{pts(shrink(f, 1.6))}" opacity="{o}" stroke="currentColor" '
        f'stroke-width="1.5" stroke-linejoin="round" stroke-opacity="0"/>'
        for f, o in faces
    )
    return f'<g fill="currentColor">{polys}</g>'


def strike(uid):
    """E · Strike: the folded foreleg as one acute angle, drawn in scanlines.
    Lines of code, render passes, and the blur of the strike."""
    lines = "".join(
        f'<line x1="10" y1="{y}" x2="90" y2="{y}"/>' for y in range(16, 88, 6)
    )
    return (
        f'<defs><mask id="{uid}m"><rect width="100" height="100" fill="black"/>'
        '<path d="M58 16 L24 42 L78 84" fill="none" stroke="white" stroke-width="20" '
        'stroke-linejoin="round" stroke-linecap="round"/></mask></defs>'
        f'<g stroke="currentColor" stroke-width="3.2" mask="url(#{uid}m)">{lines}</g>'
    )


def rig(uid):
    """F · Rig: the raised foreleg as a 3D animation rig, with joints and bones.
    The last joint, the strike point, is the only solid node."""
    p = [(26, 84), (36, 42), (76, 22), (66, 60)]
    bones = " ".join(f"{'M' if i == 0 else 'L'}{x} {y}" for i, (x, y) in enumerate(p))
    joints = "".join(
        f'<circle cx="{x}" cy="{y}" r="5.5" fill="none" stroke="currentColor" stroke-width="3.5"/>'
        for x, y in p[:3]
    )
    return (
        f'<defs><mask id="{uid}m"><rect width="100" height="100" fill="white"/>'
        + "".join(f'<circle cx="{x}" cy="{y}" r="7.5" fill="black"/>' for x, y in p)
        + "</mask></defs>"
        f'<path d="{bones}" fill="none" stroke="currentColor" stroke-width="3.5" '
        f'stroke-linejoin="round" mask="url(#{uid}m)"/>{joints}'
        f'<circle cx="{p[3][0]}" cy="{p[3][1]}" r="8" fill="currentColor"/>'
    )


def pointer(uid):
    """G · Pointer: a cursor that has an eye. The pointed tip becomes a mantis head
    in profile, and the cursor acts on its own: agentic experience design."""
    arrow = [(28, 14), (28, 78), (43, 64), (54, 88), (65, 83), (54, 60), (74, 60)]
    return (
        f'<defs><mask id="{uid}m"><rect width="100" height="100" fill="white"/>'
        '<circle cx="37" cy="36" r="5" fill="black"/></mask></defs>'
        f'<polygon points="{pts(arrow)}" fill="currentColor" stroke="currentColor" '
        f'stroke-width="4" stroke-linejoin="round" mask="url(#{uid}m)"/>'
    )


def pose(uid):
    """H · Pose: the praying pose read as code. The raised forelegs are the angle
    brackets and the head sits where the slash would be."""
    return (
        '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" '
        'stroke-linejoin="round"><path d="M34 40 L18 58 L34 76"/>'
        '<path d="M66 40 L82 58 L66 76"/></g>'
        '<polygon points="40,46 60,46 50,64" fill="currentColor" stroke="currentColor" '
        'stroke-width="5" stroke-linejoin="round"/>'
    )


CONCEPTS = [
    ("a-tilt", "A · Tilt", "Pure geometry", "Precision / focus", tilt,
     "The mantis's triangular head, with the eyes split off by a clean gap. It's tilted "
     "9°, the way a mantis turns its head to watch you. It's the most recognisable "
     "option here, and it still reads as a shape first. It holds up well as a favicon."),
    ("b-sense", "B · Sense", "Line system", "Agentic / precision", sense,
     "A single focus point with two antennae, one long and one short, reading the air. "
     "It's about sensing before acting, which is the agentic idea. Very open and light. "
     "At the smallest sizes the thin lines are the risk."),
    ("c-pixel", "C · Pixel", "Dot matrix", "Design + dev", pixel,
     "The head built from 15 interface pixels. Only the two eyes and the chin are solid. "
     "On the web the chin pixel blinks like a text cursor, which nods to development "
     "without spelling out code."),
    ("d-facet", "D · Facet", "Geometry + tone", "3D / precision", facet,
     "The head as a low-poly pyramid seen from above. Three faces are lit like a 3D "
     "render, and the off-centre apex gives the mark a direction. It links straight to "
     "the render and visualisation work, and it still works as a flat single colour."),
    ("e-strike", "E · Strike", "Lines + geometry", "Precision / dev", strike,
     "The folded foreleg reduced to one acute angle, drawn in scanlines. The lines read "
     "as code, as render passes, or as the motion blur of a strike. The short upper arm "
     "and long lower arm keep it from reading as a plain 'back' chevron, though that "
     "risk is still there at small sizes. It's the most graphic and energetic option."),
    ("f-rig", "F · Rig", "Node network", "3D / agentic", rig,
     "The raised foreleg drawn as a 3D animation rig, with joints and bones. Only the "
     "last joint, the strike point, is solid: the one place everything moves toward. "
     "It also reads as a node graph for agent workflows."),
    ("g-pointer", "G · Pointer", "Mixed", "Agentic / UI", pointer,
     "A cursor with an eye. The pointed tip becomes a mantis head in profile. The idea "
     "is a cursor that acts on its own, which is agentic experience design in one "
     "familiar shape."),
    ("h-pose", "H · Pose", "Layered", "Dev / design", pose,
     "The praying pose read as code. The raised forelegs are angle brackets and the "
     "head sits where the slash would be in </>. It's the most playful option and "
     "tells the dev side of the studio at a glance."),
]


def svg(body, width=None, color=None):
    """Wrap SVG body markup in a root element.

    Args:
        body (str): Inner markup.
        width (int | None): Optional width attribute.
        color (str | None): Optional CSS color (sets currentColor).

    Returns:
        str: Complete SVG element.
    """
    w = f' width="{width}" height="{width}"' if width else ""
    c = f' style="color:{color}"' if color else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"{w}{c}>{body}</svg>'


def card(slug, title, pattern, idea, fn, text):
    """Build one concept card for the review sheet.

    Args:
        slug (str): File slug.
        title (str): Display title.
        pattern (str): Pattern family.
        idea (str): Studio ideas carried.
        fn (Callable): Mark builder.
        text (str): Rationale.

    Returns:
        str: HTML for the card.
    """
    n = [0]

    def mark(**kw):
        n[0] += 1
        return svg(fn(f"{slug}-{n[0]}-"), **kw)

    sizes = "".join(f'<div class="sz">{mark(width=s)}<span>{s}</span></div>' for s in (48, 32, 16))
    return f"""
<article class="card">
  <div class="tiles">
    <div class="tile light">{mark()}</div>
    <div class="tile dark">{mark()}</div>
  </div>
  <div class="sizes">{sizes}</div>
  <div class="lockup">{mark(width=30)}<span>MANTIS<b>.</b>STUDIO</span></div>
  <header><h2>{title}</h2><p class="meta">{pattern} · {idea}</p></header>
  <p class="why">{html.escape(text)}</p>
</article>"""


PAGE = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mantis Studio logo concepts, round 2</title>
<link href="https://api.fontshare.com/v2/css?f[]=switzer@400,500&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Fragment+Mono&display=swap" rel="stylesheet">
<style>
:root{--ink:%(ink)s;--paper:%(paper)s;--line:rgba(30,30,30,.12)}
*{box-sizing:border-box;margin:0}
body{background:var(--paper);color:var(--ink);font:16px/1.55 Switzer,Inter,system-ui,sans-serif;
  -webkit-font-smoothing:antialiased;padding:72px 24px 96px}
.wrap{max-width:1280px;margin:0 auto}
.label{font:12px 'Fragment Mono',ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;opacity:.55}
h1{font-weight:400;font-size:clamp(34px,5vw,56px);letter-spacing:-.03em;line-height:1.05;margin:14px 0 18px}
.lede{max-width:640px;opacity:.75}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:28px;margin-top:56px}
.card{border-top:1px solid var(--line);padding-top:20px;transition:transform .6s cubic-bezier(.16,1,.3,1)}
.card:hover{transform:translateY(-4px)}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.tile{aspect-ratio:1;border-radius:10px;display:grid;place-items:center}
.tile svg{width:62%%;transition:transform .7s cubic-bezier(.16,1,.3,1)}
.card:hover .tile svg{transform:scale(1.06)}
.light{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}
.dark{background:var(--ink);color:var(--paper)}
.sizes{display:flex;align-items:flex-end;gap:18px;margin:16px 0 4px}
.sz{display:flex;flex-direction:column;align-items:center;gap:4px}
.sz span{font:10px 'Fragment Mono',monospace;opacity:.45}
.lockup{display:flex;align-items:center;gap:10px;margin:14px 0 18px;font-weight:500;letter-spacing:.02em}
.lockup b{font-weight:500}
h2{font-weight:500;font-size:20px;letter-spacing:-.01em}
.meta{font:11px 'Fragment Mono',monospace;text-transform:uppercase;letter-spacing:.06em;opacity:.5;margin:4px 0 10px}
.why{font-size:14.5px;opacity:.78}
.strip{margin-top:80px;border-top:1px solid var(--line);padding-top:24px}
.row{display:flex;flex-wrap:wrap;gap:28px;margin-top:18px;padding:22px;border-radius:10px}
.row.dark{background:var(--ink)}
.row figure{display:flex;flex-direction:column;align-items:center;gap:6px}
.row figcaption{font:10px 'Fragment Mono',monospace;opacity:.5}
</style></head><body><div class="wrap">
<p class="label">Mantis Studio · logo exploration · round 2 · monochrome</p>
<h1>Eight new directions</h1>
<p class="lede">None of these use the M. Each one hints at the mantis (the head, the antennae,
the folded foreleg, the praying pose) and carries one or two of the studio's ideas:
precision, design + dev + 3D, and agentic work. Pick two or three to take forward, and
colour comes after that.</p>
<section class="grid">%(cards)s</section>
<section class="strip"><p class="label">Side by side at 40px</p>
<div class="row">%(light)s</div><div class="row dark" style="color:var(--paper)">%(dark)s</div></section>
</div></body></html>"""


def main():
    """Write one SVG per concept and the review sheet."""
    for slug, _, _, _, fn, _ in CONCEPTS:
        body = fn(f"{slug}-") if fn is not pixel else pixel(f"{slug}-", animate=False)
        (OUT / f"{slug}.svg").write_text(svg(body) + "\n")

    def row(prefix):
        return "".join(
            f'<figure>{svg(fn(f"{prefix}{slug}-"), width=40)}<figcaption>{title.split(" · ")[0]}</figcaption></figure>'
            for slug, title, _, _, fn, _ in CONCEPTS
        )

    page = PAGE % {
        "ink": INK,
        "paper": PAPER,
        "cards": "".join(card(*c) for c in CONCEPTS),
        "light": row("sl-"),
        "dark": row("sd-"),
    }
    (OUT / "index.html").write_text(page)
    print(f"Wrote {len(CONCEPTS)} SVGs and index.html to {OUT}")


if __name__ == "__main__":
    main()
