import argparse
import io
import sys
from pathlib import Path

try:
    from PIL import Image, ImageChops, ImageDraw
except ImportError:
    sys.exit("Need Pillow:  pip install pillow")

ROUND_RATIO = 0.2941
    

def rounded_mask(size: int, radius: int) -> Image.Image:
    m = Image.new("L", (size, size), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return m


def bake_round(img: Image.Image, ratio: float = ROUND_RATIO) -> Image.Image:
    size = img.size[0]
    radius = max(1, round(size * ratio))
    out = img.convert("RGBA")
    out.putalpha(ImageChops.darker(out.getchannel("A"), rounded_mask(size, radius)))
    return out


def autocrop_alpha(img: Image.Image, pad_ratio: float) -> Image.Image:
    mask = img.getchannel("A").point(lambda p: 255 if p > 16 else 0)
    bbox = mask.getbbox()
    if not bbox:
        return img
    w, h = img.size
    pad = int(max(w, h) * pad_ratio)
    left = max(0, bbox[0] - pad)
    top = max(0, bbox[1] - pad)
    right = min(w, bbox[2] + pad)
    bottom = min(h, bbox[3] + pad)
    cropped = img.crop((left, top, right, bottom))
    cw, ch = cropped.size
    side = max(cw, ch)
    square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    square.paste(cropped, ((side - cw) // 2, (side - ch) // 2), cropped)
    return square


def autocrop_rgb(img: Image.Image, pad_ratio: float, tol: int = 24) -> Image.Image:
    rgb = img.convert("RGB")
    w, h = rgb.size
    bg = rgb.getpixel((1, 1))
    diff = ImageChops.difference(rgb, Image.new("RGB", rgb.size, bg))
    bbox = diff.convert("L").point(lambda p: 255 if p > tol else 0).getbbox()
    if not bbox:
        return img.convert("RGBA")
    pad = int(max(w, h) * pad_ratio)
    left = max(0, bbox[0] - pad)
    top = max(0, bbox[1] - pad)
    right = min(w, bbox[2] + pad)
    bottom = min(h, bbox[3] + pad)
    cropped = rgb.crop((left, top, right, bottom))
    cw, ch = cropped.size
    side = max(cw, ch)
    square = Image.new("RGB", (side, side), bg)
    square.paste(cropped, ((side - cw) // 2, (side - ch) // 2))
    return square.convert("RGBA")


ap = argparse.ArgumentParser()
ap.add_argument("png", nargs="?", default="public/icon/icon.png")
ap.add_argument("-o", "--out", default="public/icon/icon-tab.png")
ap.add_argument("--size", type=int, default=128)
ap.add_argument("--autocrop", action="store_true", help="trim empty margins around the art")
ap.add_argument("--pad", type=float, default=0.06)
ap.add_argument("--bg", default="none", help="solid tile color e.g. #F4F7FA; 'none' = keep transparency")
ap.add_argument("--round", action="store_true", help="bake rounded corners (tile mode only)")
a = ap.parse_args()

src = Path(a.png)
if not src.exists():
    sys.exit(f"File not found: {src}")

img = Image.open(src).convert("RGBA")
has_alpha = img.getchannel("A").getextrema()[0] < 250

if a.bg.lower() != "none":
    hx = a.bg.lstrip("#")
    tile = tuple(int(hx[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
    base = Image.new("RGBA", img.size, tile)
    base.alpha_composite(img)
    img = base
    has_alpha = False

if a.autocrop:
    img = autocrop_alpha(img, a.pad) if has_alpha else autocrop_rgb(img, a.pad)

if a.round and not has_alpha:
    img = bake_round(img)

small = img.resize((a.size, a.size), Image.LANCZOS)

out = Path(a.out)
out.parent.mkdir(parents=True, exist_ok=True)
buf = io.BytesIO()
small.save(buf, format="PNG", optimize=True)
out.write_bytes(buf.getvalue())

mode = "transparent (art only)" if has_alpha else "tile"
print(f"{src.name} ({src.stat().st_size} B) -> {out.name} ({out.stat().st_size} B) @ {a.size}px, {mode}")