"""Prepare the photo book's paper shapes and photo prints.

Usage: compose-photo-book.py SRC_DIR OUT_DIR
SRC_DIR holds the original career.png, family.jpg and health.png.

Writes src/components/photo-book-shapes.json (outlines that the page draws as SVG)
and one transparent print per photo and layout. The whole photo is kept: wide-screen
prints are only bent along the same curve as the paper, with a white border and a
faint window reflection.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import map_coordinates

src, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)

# Wide spread, in a 1400 x 940 grid. t runs from the spine (0) to the outer edge (1).
SPINE, OUTER_TOP, OUTER_BOTTOM, TOP, BOTTOM = 700, 94, 68, 74, 868
lift = PchipInterpolator([0, 0.05, 0.17, 0.42, 0.75, 1], [8, -13, -25, -19, -7, 0])
low_lift = PchipInterpolator([0, 0.05, 0.17, 0.42, 0.75, 1], [-3, -13, -20, -16, -6, 0])
SHEETS = 11


def page(right: bool, sheet: float) -> str:
    """Outline of one page; higher sheets lie deeper in the stack and peek out further."""
    t = np.linspace(0, 1, 36)
    top_x = SPINE - t * (SPINE - OUTER_TOP + sheet * 2.3)
    low_x = SPINE - t * (SPINE - OUTER_BOTTOM + sheet * 2.5)
    top_y = TOP + lift(t) + sheet * 0.25
    low_y = BOTTOM + low_lift(t) + sheet * 1.7
    pts = list(zip(top_x, top_y)) + list(zip(low_x, low_y))[::-1]
    if right:
        pts = [(2 * SPINE - x, y) for x, y in pts]
    return "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + "Z"


shapes = {
    side: [page(side == "right", s) for s in range(SHEETS, -1, -1)] for side in ("left", "right")
}
Path("src/components/photo-book-shapes.json").write_text(json.dumps(shapes) + "\n")

# name: file, page side, wide-screen photo width; phone photo width (780-wide grid)
PRINTS = {
    "career": ("career.png", -1, 552, 556),
    "family": ("family.jpg", 1, 432, 446),
    "health": ("health.png", 1, 384, 398),
}
PAGE_CENTRE = 0.5  # prints are centred on their page


def make(name: str, layout: str) -> None:
    file, side, desk_w, phone_w = PRINTS[name]
    desk = layout == "desk"
    scale = 2.4 if desk else 1.8
    width = desk_w if desk else phone_w
    photo = Image.open(src / file).convert("RGB")
    height = width * photo.height / photo.width
    border = 6 if desk else 7
    full = width + 2 * border
    x = np.linspace(-full / 2, full / 2, 400)
    page_w = SPINE - (OUTER_TOP + OUTER_BOTTOM) / 2
    bend = lambda dx: lift(np.clip(PAGE_CENTRE - side * -1 * dx / page_w, 0, 1)) * 0.93 if desk else dx * 0
    low, high = bend(x).min(), bend(x).max()
    w, h = round((full + 2) * scale), round((height + 2 * border + high - low + 2) * scale)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dx = (xx + 0.5) / scale - full / 2 - 1
    dy = (yy + 0.5) / scale - 1 - border + low - bend(dx)
    u, v = dx / width + 0.5, dy / height
    d = np.maximum(np.abs(u - 0.5) * width - width / 2, np.abs(v - 0.5) * height - height / 2)
    paper = np.clip((border - d) * scale + 0.5, 0, 1)
    image = np.clip(-d * scale + 0.5, 0, 1)[..., None]
    arr = np.asarray(
        photo.resize((round(width * scale), round(height * scale)), Image.Resampling.LANCZOS)
    ).astype(np.float32) / 255
    at = [v * arr.shape[0] - 0.5, u * arr.shape[1] - 0.5]
    colour = np.dstack([map_coordinates(arr[..., c], at, order=1, mode="nearest") for c in range(3)])
    colour = colour * image + np.array([0.99, 0.98, 0.95]) * (1 - image)
    band = u + 0.42 * v
    gloss = 0.17 * np.exp(-(((band - 0.30) / 0.10) ** 2)) + 0.09 * np.exp(-(((band - 0.53) / 0.035) ** 2))
    gloss *= 1 - 0.75 * np.clip(v, 0, 1)
    colour = 1 - (1 - colour) * (1 - gloss[..., None] * np.array([1, 0.96, 0.86]))
    rgba = np.dstack([np.clip(colour, 0, 1), paper])
    Image.fromarray((rgba * 255).astype(np.uint8), "RGBA").save(
        out / f"print-{name}-{layout}.webp", quality=86, method=6
    )
    print(name, layout, w, h, "grid width", round(full + 2))


for photo_name in PRINTS:
    for layout_name in ("desk", "phone"):
        make(photo_name, layout_name)
