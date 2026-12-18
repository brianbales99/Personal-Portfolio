import sys
from pathlib import Path
from PIL import Image

src = Path(sys.argv[1])
tile_h = int(sys.argv[2]) if len(sys.argv) > 2 else 900
im = Image.open(src)
w, h = im.size
out = []
for i, top in enumerate(range(0, h, tile_h)):
    box = (0, top, w, min(top + tile_h, h))
    p = src.with_name(f"{src.stem}-t{i}.png")
    im.crop(box).save(p)
    out.append(str(p))
print(w, h)
print("\n".join(out))
