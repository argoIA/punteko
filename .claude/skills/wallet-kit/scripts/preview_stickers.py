import sys
from common import Brand

brand = Brand(sys.argv[1])
VW, VH = brand.stickers.VIEWBOX
TOTAL, DEMO = brand["stampsRequired"], brand["demoStamps"]
BG = brand["backgroundColor"]


def sticker(index, is_filled, x, y, scale, tilt, tag):
    variant = brand.stickers.VARIANTS[index]
    ref = lambda k: f"{variant[k]}{tag}" if k in brand.stickers.ID_KEYS else variant[k]
    body = brand.stickers.filled(ref) if is_filled else brand.stickers.empty(ref)
    return f'<g transform="translate({x},{y}) rotate({tilt},{VW * scale / 2},{VH * scale / 2}) scale({scale})">{body}</g>'


count = len(brand.stickers.VARIANTS)
parts = []
for i in range(count):
    parts.append(sticker(i, True, 20 + i * 130, 20, 1, brand.stickers.TILTS[i], f"b{i}"))
    parts.append(sticker(i, False, 20 + i * 130, 130, 1, brand.stickers.TILTS[i], f"e{i}"))

cell_w, cell_h = (343 - 60) / brand.stamp_columns, 54
strip_w = brand.strip_stamp_width(72)
scale = strip_w / VW
for i in range(TOTAL):
    col, row = i % brand.stamp_columns, i // brand.stamp_columns
    x = 30 + col * cell_w + (cell_w - strip_w) / 2
    y = 250 + row * cell_h + (cell_h - VH * scale) / 2
    parts.append(sticker(brand.stamp_variant(i), i < DEMO, x, y, scale, brand.stamp_tilt(i), f"s{i}"))

width = max(20 + count * 130, 343)
height = max(width, 380)
svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{width * 3}" height="{height * 3}" viewBox="0 0 {width} {height}"><rect width="{width}" height="{height}" fill="{BG}"/><rect x="0" y="240" width="343" height="125" fill="none" stroke="#333"/>{"".join(parts)}</svg>'
open(sys.argv[2], "w").write(svg)
