"""Grade a router still (Nano Banana Pro, plain wall) onto a page colour,
crop it to the machine, and measure its port.

The wall's light falloff is fitted per channel with a quadratic over the
frame border, then every pixel is scaled so the fitted wall becomes the
target colour (the machine and its shadow keep their relative shading).
The crop box is given by hand (wall shadows and room corners defeat an
automatic box). The port is the largest roundish dark blob in the crop:
the steel collar's opening, reported as % of the crop for routers.ts.

Usage:
  python3 scripts/prepare_router_still.py SRC.png OUT.jpg X0 Y0 X1 Y1 [DARK] [#DEDED9]
"""
from __future__ import annotations

import sys

import numpy as np
from PIL import Image
from scipy import ndimage

BORDER = 60  # px of frame edge sampled as wall
OUT_WIDTH = 900


def fit_wall(img: np.ndarray) -> np.ndarray:
    h, w, _ = img.shape
    yy, xx = np.mgrid[0:h, 0:w]
    mask = np.zeros((h, w), bool)
    mask[:BORDER], mask[-BORDER:], mask[:, :BORDER], mask[:, -BORDER:] = True, True, True, True
    terms = lambda x, y: np.stack([np.ones_like(x), x, y, x * x, y * y, x * y], -1)  # noqa: E731
    a = terms(xx[mask] / w, yy[mask] / h)
    full = terms(xx / w, yy / h)
    wall = np.empty_like(img)
    for c in range(3):
        coef, *_ = np.linalg.lstsq(a, img[..., c][mask], rcond=None)
        wall[..., c] = full @ coef
    return wall


def find_port(lum: np.ndarray, dark: float) -> tuple[float, float, int, int]:
    """Centre (x, y) and size (w, h) of the largest roundish dark blob."""
    lab, _ = ndimage.label(lum < dark)
    best = None
    for i, s in enumerate(ndimage.find_objects(lab)):
        h, w = s[0].stop - s[0].start, s[1].stop - s[1].start
        area = int((lab[s] == i + 1).sum())
        if 15 < w < 200 and 0.4 < h / w < 2.5 and area > 0.4 * w * h:
            if best is None or area > best[0]:
                best = (area, s[1].start + w / 2, s[0].start + h / 2, w, h)
    if best is None:
        sys.exit("no port found: raise DARK")
    return best[1:]


def main(src: str, out: str, x0: str, y0: str, x1: str, y1: str, dark: str = "60", target_hex: str = "#DEDED9") -> None:
    box = tuple(int(v) for v in (x0, y0, x1, y1))
    target = np.array([int(target_hex[i : i + 2], 16) for i in (1, 3, 5)], float)
    img = np.asarray(Image.open(src).convert("RGB"), float)
    graded = np.clip(img * target / fit_wall(img), 0, 255)

    bx0, by0, bx1, by1 = box
    crop = graded[by0:by1, bx0:bx1]
    ch, cw, _ = crop.shape
    cx, cy, pw, ph = find_port(img[by0:by1, bx0:bx1] @ [0.299, 0.587, 0.114], float(dark))

    Image.fromarray(crop.astype(np.uint8)).resize(
        (OUT_WIDTH, round(ch * OUT_WIDTH / cw)), Image.LANCZOS
    ).save(out, quality=82, optimize=True, progressive=True)
    print(
        f"{out}: aspect {cw} / {ch}, port {{ x: {100 * cx / cw:.2f}, y: {100 * cy / ch:.2f} }}, "
        f"opening {{ width: {100 * pw / cw:.2f}, height: {100 * ph / ch:.2f} }}, "
        f"crop ({bx0},{by0})-({bx1},{by1}), port px ({bx0 + cx:.0f},{by0 + cy:.0f})"
    )


if __name__ == "__main__":
    main(*sys.argv[1:])
