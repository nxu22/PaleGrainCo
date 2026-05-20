import os, sys
from pathlib import Path
from PIL import Image
import pillow_heif

pillow_heif.register_heif_opener()

ROOT = Path(__file__).resolve().parent.parent
SRC  = ROOT / "photos"
DEST = ROOT / "public" / "photos"
DEST.mkdir(parents=True, exist_ok=True)

SUPPORTED = {".heif", ".heic", ".jpg", ".jpeg", ".png", ".webp"}

files = [f for f in SRC.iterdir() if f.suffix.lower() in SUPPORTED]
print(f"Converting {len(files)} files -> public/photos/\n")

for f in sorted(files):
    out = DEST / (f.stem + ".jpg")
    try:
        with Image.open(f) as img:
            img = img.convert("RGB")
            # Respect EXIF orientation
            try:
                from PIL import ImageOps
                img = ImageOps.exif_transpose(img)
            except Exception:
                pass
            img.save(out, "JPEG", quality=88, optimize=True)
        print(f"  OK  {f.name}  ->  {out.name}")
    except Exception as e:
        print(f"  FAIL  {f.name}: {e}", file=sys.stderr)

print("\nDone.")
