from pathlib import Path
from PIL import Image

SRC = Path("screenshots-src")
DST = Path("public/screenshots")
WIDTH = 600
EXTS = (".png", ".jpg", ".jpeg", ".webp")
NAMES = [f"{name}-{theme}" for name in ("now-playing", "library", "equalizer") for theme in ("dark", "light")]

def find(stem):
    for ext in EXTS:
        path = SRC / f"{stem}{ext}"
        if path.exists():
            return path
    return None


sources = {stem: find(stem) for stem in NAMES}
missing = [stem for stem, path in sources.items() if path is None]
if missing:
    raise SystemExit("Не найдены файлы: " + ", ".join(missing))

DST.mkdir(parents=True, exist_ok=True)

for stem, src in sources.items():
    image = Image.open(src).convert("RGB")
    height = round(image.height * WIDTH / image.width)
    image = image.resize((WIDTH, height), Image.LANCZOS)
    target = DST / f"{stem}.webp"
    image.save(target, "WEBP", quality=80, method=6)
    print(f"{src.name} -> {target} ({target.stat().st_size // 1024} KB)")