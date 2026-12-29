#!/usr/bin/env python3
"""
The sourcebook's icons: TRG Prime's own feat, class and spell artwork in this
book's hue (Graham, 29 December 2026: "the same as core but with a different
hue for each sourcebook (as I have done with pillars of faith)").

  python3 tools/recolour-core-art.py <core checkout> <hue 0-1> [saturation]

Writes assets/{feats,classes,spells}. An existing file is left as it is, so a
book's earlier artwork stands. Needs Pillow and numpy.
"""
import colorsys, re, sys
from pathlib import Path
import numpy as np
from PIL import Image

core, hue = Path(sys.argv[1]) / "assets", float(sys.argv[2])
sat = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
out = Path(__file__).resolve().parent.parent / "assets"
STOPS = [np.array(colorsys.hsv_to_rgb(hue, s * sat, v)) for s, v in ((.62, .13), (.52, .62), (.16, 1.0))]


def ramp(t):
    """Darkness to light through the book's hue."""
    dark, mid, light = STOPS
    t = np.clip(np.asarray(t, float), 0, 1)[..., None]
    return np.where(t < .5, dark + (mid - dark) * t * 2, mid + (light - mid) * (t - .5) * 2)


def picture(src, dst):
    im = np.asarray(Image.open(src).convert("RGBA")).astype(float) / 255
    lum, alpha = im[..., :3] @ [.299, .587, .114], im[..., 3]
    lo, hi = np.percentile(lum[alpha > .5], [1, 99])
    # The core's lute is dark on dark; it needs more lift than the others.
    rgb = ramp(np.clip((lum - lo) / (hi - lo), 0, 1) ** (.5 if src.stem == "bard" else .85))
    Image.fromarray((np.dstack([rgb, alpha]) * 255).round().astype("uint8"), "RGBA").save(dst, optimize=True)


def drawing(src, dst):
    def colour(m):
        r, g, b = (int(m[1][i:i + 2], 16) / 255 for i in (0, 2, 4))
        return "#" + "".join(f"{round(c * 255):02x}" for c in ramp(r * .299 + g * .587 + b * .114))
    dst.write_text(re.sub(r"#([0-9a-fA-F]{6})\b", colour, src.read_text()))


for folder, ext, make in (("feats", ".png", picture), ("classes", ".png", picture), ("spells", ".svg", drawing)):
    (out / folder).mkdir(parents=True, exist_ok=True)
    for src in sorted((core / folder).iterdir()):
        dst = out / folder / (src.stem + ext)
        if dst.exists() or src.suffix not in (".png", ".webp", ".svg"):
            continue
        make(src, dst)
        print(dst.relative_to(out.parent))
