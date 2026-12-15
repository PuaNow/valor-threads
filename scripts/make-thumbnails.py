#!/usr/bin/env python3
"""Rebuild 600px WebP thumbnails from images/full.

Requires Pillow. The site commits the generated files, so this is only
needed when a full-size design changes.
"""

import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "images", "full")
DST = os.path.join(ROOT, "images", "thumbs")


def main():
    os.makedirs(DST, exist_ok=True)
    for name in sorted(os.listdir(SRC)):
        if not name.lower().endswith(".png"):
            continue
        image = Image.open(os.path.join(SRC, name)).convert("RGB")
        image = image.resize((600, 600), Image.Resampling.LANCZOS)
        out = os.path.join(DST, os.path.splitext(name)[0] + ".webp")
        image.save(out, "WEBP", quality=82, method=6)
        print(out)


if __name__ == "__main__":
    main()
