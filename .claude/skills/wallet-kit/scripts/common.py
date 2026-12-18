import importlib.util
import json
import random
import re
import sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
PUNTEKO_BLUE = "#2340D9"
PUNTEKO_EMAIL = "contacto@punteko.com"
PUNTEKO_WHATSAPP = "+34 678 35 39 13"
RING = [(21, 6.5), (33.56, 13.75), (33.56, 28.25), (21, 35.5), (8.44, 28.25), (8.44, 13.75)]
QR_FINDERS = "M0,0h7v7h-7zM1,1v5h5v-5zM2,2h3v3h-3zM18,0h7v7h-7zM19,1v5h5v-5zM20,2h3v3h-3zM0,18h7v7h-7zM1,19v5h5v-5zM2,20h3v3h-3z"


class Brand:
    def __init__(self, folder):
        folder = Path(folder)
        self.config = json.loads((folder / "kit.json").read_text())
        sys.path.insert(0, str(SCRIPTS))
        spec = importlib.util.spec_from_file_location("brand_stickers", folder / "stickers.py")
        self.stickers = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.stickers)
        logo = (folder / "logo.svg").read_text()
        self.logo_viewbox = re.search(r'viewBox="([^"]+)"', logo).group(1)
        self.logo_inner = re.sub(r"^.*?<svg[^>]*>|</svg>\s*$", "", logo.strip(), flags=re.S)

    def __getitem__(self, key):
        return self.config[key]

    def logo(self, height, max_width=160):
        _, _, vw, vh = (float(n) for n in self.logo_viewbox.split())
        width = min(max_width, round(height * vw / vh))
        return f'<svg width="{width}" height="{height}" viewBox="{self.logo_viewbox}" role="img" aria-label="Logo de {self["businessName"]}">{self.logo_inner}</svg>'

    @property
    def stamp_columns(self):
        return max(3, -(-self["stampsRequired"] // 2))

    def strip_stamp_width(self, width):
        return round(width * 3 / self.stamp_columns * self.config.get("stampScale", 1))

    def showcase_stamp_width(self, width, max_height):
        vw, vh = self.stickers.VIEWBOX
        return min(width, round(max_height * vw / vh))

    def stamp_size(self, width):
        vw, vh = self.stickers.VIEWBOX
        return width, round(width * vh / vw)

    def stamp_variant(self, index):
        return self.stickers.ORDER[index % len(self.stickers.ORDER)]

    def stamp_tilt(self, index):
        return self.stickers.TILTS[index % len(self.stickers.TILTS)]


def progress_label(stamp_count, stamps_required):
    missing = stamps_required - stamp_count
    if missing <= 0:
        return "Ya es tuyo"
    return "Te falta 1 sello para" if missing == 1 else f"Te faltan {missing} sellos para"


def qr_modules(seed=7):
    rng = random.Random(seed)
    in_finder = lambda x, y: (x < 8 and y < 8) or (x > 16 and y < 8) or (x < 8 and y > 16)
    return "".join(f"M{x},{y}h1v1h-1z" for y in range(25) for x in range(25) if not in_finder(x, y) and rng.random() > 0.52)


def qr_svg(size):
    return (
        f'<svg width="{size}" height="{size}" viewBox="0 0 25 25" shape-rendering="crispEdges" role="img" aria-label="Código QR">'
        f'<path fill="#000000" fill-rule="evenodd" d="{QR_FINDERS}"></path><path fill="#000000" d="{qr_modules()}"></path></svg>'
    )


def punteko_logo():
    ring = "".join(f'<circle cx="{x}" cy="{y}" r="6.5" fill="{PUNTEKO_BLUE}"></circle>' for x, y in RING)
    return f'<span class="pk" role="img" aria-label="Punteko"><span aria-hidden="true">puntek</span><svg viewBox="0 0 42 42" aria-hidden="true">{ring}</svg></span>'
