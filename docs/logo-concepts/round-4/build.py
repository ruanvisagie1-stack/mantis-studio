"""Generate Mantis Studio round 4: plain stacked wordmark + one-eye mantis symbol.

Brief (2026-09-26): wordmark is basic text, "Mantis / Studio" stacked and
right-aligned beside a solid symbol (user's "Shadow Studio" reference). The
symbol comes from the user's photo of a mantis head in three-quarter view with
one domed eye and its dark pseudopupil showing. Monochrome.

Run: python3 docs/logo-concepts/round-4/build.py
"""

import html
from pathlib import Path

OUT = Path(__file__).parent
INK = "#1E1E1E"
PAPER = "#F7F1ED"


def poly(points):
    """Format (x, y) tuples as an SVG points string.

    Args:
        points (list[tuple[float, float]]): Vertices.

    Returns:
        str: Points attribute value.
    """
    return " ".join(f"{x:g},{y:g}" for x, y in points)


# Each symbol takes a unique id prefix (mask ids must be unique when a mark is
# repeated on one page) and returns inner SVG markup for viewBox 0 0 100 100.


def profile(uid):
    """A · Profile: the head in three-quarter view. A wedge runs down to the
    mouth, the eye dome sits on top, and a clean gap separates them."""
    eye = (60, 40, 27)
    return (
        f'<defs><mask id="{uid}h"><rect width="100" height="100" fill="white"/>'
        f'<circle cx="{eye[0]}" cy="{eye[1]}" r="{eye[2] + 4}" fill="black"/></mask>'
        f'<mask id="{uid}e"><rect width="100" height="100" fill="white"/>'
        f'<circle cx="70" cy="35" r="4.5" fill="black"/></mask></defs>'
        f'<polygon points="{poly([(26, 24), (64, 60), (14, 86)])}" '
        f'fill="currentColor" stroke="currentColor" stroke-width="4" stroke-linejoin="round" '
        f'mask="url(#{uid}h)"/>'
        f'<circle cx="{eye[0]}" cy="{eye[1]}" r="{eye[2]}" fill="currentColor" mask="url(#{uid}e)"/>'
    )


def block(uid):
    """B · Block: the reference's chamfered block, with the eye cut out as
    negative space and the pupil left solid inside it."""
    outer = [(32, 12), (88, 12), (88, 70), (70, 88), (12, 88), (12, 32)]
    return (
        f'<defs><mask id="{uid}m"><rect width="100" height="100" fill="white"/>'
        f'<circle cx="56" cy="46" r="20" fill="black"/></mask></defs>'
        f'<polygon points="{poly(outer)}" fill="currentColor" mask="url(#{uid}m)"/>'
        f'<circle cx="63" cy="41" r="5" fill="currentColor"/>'
    )


def banded(uid):
    """C · Banded: the eye alone, split by the diagonal band that crosses it
    in the photo. The pupil sits in the upper dome."""
    return (
        f'<defs><mask id="{uid}m"><rect width="100" height="100" fill="white"/>'
        '<line x1="4" y1="74" x2="96" y2="46" stroke="black" stroke-width="7"/>'
        '<circle cx="62" cy="36" r="5" fill="black"/></mask></defs>'
        f'<circle cx="50" cy="50" r="37" fill="currentColor" mask="url(#{uid}m)"/>'
    )


def dome(uid):
    """D · Dome: the eye as a dome, a half circle on a square base, with one
    pupil. The most minimal option."""
    d = "M14 86 L14 50 A36 36 0 0 1 86 50 L86 86 Z"
    return (
        f'<defs><mask id="{uid}m"><rect width="100" height="100" fill="white"/>'
        '<circle cx="62" cy="40" r="5.5" fill="black"/></mask></defs>'
        f'<path d="{d}" fill="currentColor" mask="url(#{uid}m)"/>'
    )


def lens(uid):
    """E · Lens: a block that turns into an eye. The top-right corner swells into
    the dome, the bottom-left is cut at 45 degrees toward the mouth, and the pupil
    is punched out."""
    d = "M12 12 L50 12 A38 38 0 0 1 88 50 L88 88 L36 88 L12 64 Z"
    return (
        f'<defs><mask id="{uid}m"><rect width="100" height="100" fill="white"/>'
        '<circle cx="62" cy="38" r="6" fill="black"/></mask></defs>'
        f'<path d="{d}" fill="currentColor" mask="url(#{uid}m)"/>'
    )


SYMBOLS = [
    ("a-profile", "A · Profile", profile,
     "The head in three-quarter view, as in your photo. A wedge runs down to the mouth "
     "and the domed eye sits on top, split off by a clean gap, with the pupil punched "
     "out. It's the most recognisably 'mantis', and still just two solid shapes."),
    ("b-block", "B · Block", block,
     "Closest to the Shadow Studio reference: the same chamfered block, with the eye as "
     "negative space instead of a letter and the pupil left solid inside it. The "
     "top-left cut echoes the angle of the head. It sits beside the wordmark as a "
     "heavy, stable shape."),
    ("c-banded", "C · Banded", banded,
     "The eye on its own, crossed by the diagonal band you can see in the photo. The "
     "band splits the circle into a large dome with the pupil and a thin lower "
     "crescent. It's simple and easy to own."),
    ("d-dome", "D · Dome", dome,
     "The eye as a dome: rounded on top, flat and square at the base, with one pupil. "
     "It's the most minimal option, and could also read as a lens or a viewport. The "
     "mantis link depends on the pupil."),
    ("e-lens", "E · Lens", lens,
     "A block that turns into an eye. The top-right corner swells into the dome, the "
     "bottom-left is cut at 45° toward where the mouth would be, and the pupil is "
     "punched out. It keeps the block weight of the reference but reads as a face "
     "looking right."),
]


def svg(body, width=None):
    """Wrap symbol markup in an SVG root.

    Args:
        body (str): Inner markup.
        width (int | None): Optional pixel size.

    Returns:
        str: SVG markup.
    """
    w = f' width="{width}" height="{width}"' if width else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"{w}>{body}</svg>'


def card(slug, title, fn, text):
    """Build one concept row: symbol tiles, size tests and lockups.

    Args:
        slug (str): File slug.
        title (str): Display title.
        fn (Callable): Symbol builder.
        text (str): Rationale.

    Returns:
        str: HTML.
    """
    n = [0]

    def mark(**kw):
        n[0] += 1
        return svg(fn(f"{slug}{n[0]}"), **kw)

    (OUT / f"{slug}.svg").write_text(svg(fn(slug)) + "\n")
    sizes = "".join(f'<div class="sz">{mark(width=p)}<span>{p}px</span></div>' for p in (48, 32, 16))
    lockup = ('<div class="lockup"><p class="wm">Mantis<br>Studio</p>'
              '<div class="sym">{}</div></div>')
    return f"""
<article class="card">
  <div class="marks">
    <div class="tile dark">{mark()}</div>
    <div class="tile light">{mark()}</div>
    <div class="sizes">{sizes}</div>
  </div>
  <div class="locks">
    <div class="band dark">{lockup.format(mark())}</div>
    <div class="band light">{lockup.format(mark())}</div>
    <h2>{title}</h2>
    <p class="why">{html.escape(text)}</p>
  </div>
</article>"""


PAGE = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mantis Studio logo concepts, round 4</title>
<link href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,700&display=swap" rel="stylesheet">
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
.tile svg{width:60%%}
.light{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}
.dark{background:#0b0b0b;color:#fff}
.sizes{grid-column:1/-1;display:flex;align-items:flex-end;gap:22px;margin-top:10px}
.sz{display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.sz span{font:10px 'Fragment Mono',monospace;opacity:.45}
.locks{display:flex;flex-direction:column;gap:8px}
.band{border-radius:10px;padding:44px 24px;display:grid;place-items:center}
.lockup{display:flex;align-items:center;gap:clamp(12px,2vw,22px)}
.wm{font-weight:700;font-size:clamp(34px,5vw,64px);line-height:.98;letter-spacing:-.035em;text-align:right}
.sym svg{display:block;width:clamp(76px,11vw,140px);height:auto}
h2{font-weight:500;font-size:20px;letter-spacing:-.01em;margin-top:10px}
.why{font-size:14.5px;opacity:.78;max-width:620px}
@media (max-width:820px){.card{grid-template-columns:1fr}}
</style></head><body><div class="wrap">
<p class="label">Mantis Studio · logo exploration · round 4 · monochrome</p>
<h1>Plain wordmark, one-eye symbol</h1>
<p class="lede">The wordmark is plain text: "Mantis / Studio" in Switzer Bold (the site font),
stacked and right-aligned like your Shadow Studio reference. All the character goes into the
symbol, taken from your photo of the mantis head in three-quarter view with one domed eye and
its dark pupil showing.</p>
%(cards)s
</div></body></html>"""


def main():
    """Write one SVG per symbol and the review sheet."""
    cards = "".join(card(*s) for s in SYMBOLS)
    (OUT / "index.html").write_text(PAGE % {"ink": INK, "paper": PAPER, "cards": cards})
    print(f"Wrote {len(SYMBOLS)} symbols to {OUT}")


if __name__ == "__main__":
    main()
