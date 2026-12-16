import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from common import Brand, qr_svg

brand = Brand(sys.argv[1])
out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
BG, FG, ACCENT = brand["backgroundColor"], brand["foregroundColor"], brand["accentColor"]
TOTAL, DEMO = brand["stampsRequired"], brand["demoStamps"]
NAME, REWARD = brand["customerName"], brand["rewardDescription"]
VW, VH = brand.stickers.VIEWBOX
GOOGLE_FONT = "'Google Sans Flex', 'Google Sans', 'Roboto', Arial, sans-serif"
APPLE_FONT = "-apple-system, 'SF Pro Text', system-ui, 'Helvetica Neue', Arial, sans-serif"
hole = lambda k: "{{item.v." + k + "}}"


def stamp_cells(width):
    w, h = brand.stamp_size(brand.strip_stamp_width(width))
    svg = lambda body: f'<svg width="{w}" height="{h}" viewBox="0 0 {VW} {VH}" aria-hidden="true" style="overflow: visible; transform: rotate({{{{item.tilt}}}}deg)">{body}</svg>'
    return f'''<sc-for list="{{{{stamps}}}}" as="item" hint-placeholder-count="{TOTAL}">
      <div style="display: flex; align-items: center; justify-content: center">
        <sc-if value="{{{{item.filled}}}}" hint-placeholder-val="{{{{ true }}}}">{svg(brand.stickers.filled(hole))}</sc-if>
        <sc-if value="{{{{item.empty}}}}" hint-placeholder-val="{{{{ false }}}}">{svg(brand.stickers.empty(hole))}</sc-if>
      </div>
    </sc-for>'''


def stamp_script(width, height, extra_props=None):
    props = {"stampCount": {"editor": "int", "default": DEMO, "min": 0, "max": TOTAL}, **(extra_props or {}), "$preview": {"width": width, "height": height}}
    return f'''<script type="text/x-dc" data-dc-script data-props='{json.dumps(props, ensure_ascii=False)}'>
const VARIANTS = {json.dumps(brand.stickers.VARIANTS)};
const ORDER = {json.dumps(brand.stickers.ORDER)};
const TILTS = {json.dumps(brand.stickers.TILTS)};
class Component extends DCLogic {{
  renderVals() {{
    const total = {TOTAL};
    const count = Math.min(this.props.stampCount ?? {DEMO}, total);
    const missing = total - count;
    return {{
      headerValue: count + ' / ' + total,
      progressLabel: missing <= 0 ? 'Ya es tuyo' : missing === 1 ? 'Te falta 1 sello para' : 'Te faltan ' + missing + ' sellos para',
      stamps: Array.from({{ length: total }}, (_, i) => ({{ filled: i < count, empty: i >= count, tilt: TILTS[i % TILTS.length], v: VARIANTS[ORDER[i % ORDER.length]] }}))
    }};
  }}
}}
</script>'''


def static_script(width, height):
    return f'''<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{width},"height":{height}}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>'''


def document(title, body, script, fonts=""):
    return f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{fonts}<style>
body{{margin:0}}
</style>
</helmet>
{body}
</x-dc>
{script}
</body>
</html>
'''


GOOGLE_FONTS = (
    '<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">\n'
    '<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;700&display=swap" rel="stylesheet">\n'
)

card = f'''<div style="width: 343px; height: 477px; box-sizing: border-box; background: {BG}; border-radius: 12px; border: 1px solid #1F1F1F; color: {FG}; font-family: {APPLE_FONT}; display: flex; flex-direction: column; overflow: hidden">
  <div style="display: flex; justify-content: space-between; align-items: center; height: 50px; padding: 12px 16px 6px 16px">
    {brand.logo(36)}
    <div style="text-align: right">
      <div style="font-size: 10px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase">Sellos</div>
      <div style="font-size: 22px; line-height: 26px">{{{{headerValue}}}}</div>
    </div>
  </div>
  <div style="height: 112px; margin-top: 8px; display: grid; grid-template-columns: repeat({brand.stamp_columns}, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); padding: 2px 30px; box-sizing: border-box">
    {stamp_cells(72)}
  </div>
  <div style="padding: 14px 16px 0 16px">
    <div style="font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase">{{{{progressLabel}}}}</div>
    <div style="font-size: 22px; line-height: 28px; margin-top: 2px">{REWARD}</div>
  </div>
  <div style="margin: auto auto 18px auto; background: #FFFFFF; border-radius: 6px; padding: 10px 10px 6px 10px; display: flex; flex-direction: column; align-items: center; gap: 4px">
    {qr_svg(118)}
    <div style="font-size: 13px; color: #111111">{NAME}</div>
  </div>
</div>'''

main = f'''<div style="width: 390px; height: 844px; background: #000000; position: relative; overflow: hidden; font-family: {APPLE_FONT}">
  <div style="position: absolute; left: 23px; top: 76px"><dc-import name="Card" stamp-count="{{{{ {DEMO} }}}}" hint-size="343px,477px"></dc-import></div>
  <div style="position: absolute; right: -334px; top: 76px; width: 343px; height: 477px; border-radius: 12px; background: #E8E8E8"></div>
  <div style="position: absolute; top: 575px; left: 0; right: 0; display: flex; justify-content: center; gap: 8px"><div style="width: 7px; height: 7px; border-radius: 50%; background: #FFFFFF"></div><div style="width: 7px; height: 7px; border-radius: 50%; background: #5A5A5A"></div></div>
  <div style="position: absolute; left: 30px; right: 30px; bottom: -20px; height: 90px; border-radius: 12px; background: #2A2A2A"></div>
  <div style="position: absolute; left: 24px; right: 24px; bottom: -40px; height: 84px; border-radius: 12px; background: #3A3A3A"></div>
</div>'''

half = TOTAL // 2 + TOTAL % 2
state_cols = "".join(
    f'''<div style="display: flex; flex-direction: column; gap: 12px"><div style="font-size: 14px; font-weight: 600; color: #FFFFFF">{t}<div style="font-weight: 400; color: #BDBDBD; margin-top: 2px">{n} sellos</div></div><dc-import name="Card" stamp-count="{{{{ {n} }}}}" hint-size="343px,477px"></dc-import></div>'''
    for t, n in [("Recién creada", 0), ("A mitad", half), ("Premio listo", TOTAL)])
states = f'<div style="width: 1189px; height: 620px; box-sizing: border-box; background: #000000; padding: 40px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; font-family: system-ui, sans-serif">{state_cols}</div>'

count = len(brand.stickers.VARIANTS)


def big(index, is_filled):
    variant = brand.stickers.VARIANTS[index]
    ref = lambda k: f"{variant[k]}x{index}{int(is_filled)}" if k in brand.stickers.ID_KEYS else variant[k]
    body = brand.stickers.filled(ref) if is_filled else brand.stickers.empty(ref)
    w, h = brand.stamp_size(brand.showcase_stamp_width(180, 160))
    return f'<div style="display: flex; justify-content: center"><svg width="{w}" height="{h}" viewBox="0 0 {VW} {VH}" role="img" aria-label="{"Sticker" if is_filled else "Hueco vacío"} {index + 1}" style="overflow: visible; transform: rotate({brand.stickers.TILTS[index]}deg)">{body}</svg></div>'


stamps_board = f'''<div style="width: 720px; height: 470px; box-sizing: border-box; background: #0B0B0B; color: #FFFFFF; font-family: system-ui, sans-serif; padding: 36px 40px; display: flex; flex-direction: column; gap: 20px">
<div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600"><span style="color: {ACCENT}">Conseguido</span><span style="color: #A89A6E">Vacío, con la misma forma y giro</span></div>
<div style="display: grid; grid-template-columns: repeat({count}, minmax(0, 1fr)); grid-template-rows: repeat(2, 170px); align-items: center; row-gap: 24px">
{"".join(big(i, True) for i in range(count))}{"".join(big(i, False) for i in range(count))}
</div>
</div>'''


def logo_circle(size, logo_height):
    return f'<div style="width: {size}px; height: {size}px; border-radius: 50%; background: {BG}; border: 1px solid #333333; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{brand.logo(logo_height, round(size * 0.7))}</div>'


google_detail = f'''<div style="width: 390px; height: 844px; background: {BG}; color: {FG}; font-family: {GOOGLE_FONT}; overflow: hidden; display: flex; flex-direction: column; align-items: center">
  <div style="margin-top: 36px">{logo_circle(80, 34)}</div>
  <div style="margin-top: 14px; font-size: 19px; line-height: 24px">{brand["businessName"]}</div>
  <div style="margin-top: 4px; font-size: 34px; line-height: 42px; font-weight: 700">{brand["programName"]}</div>
  <div style="margin-top: 20px; width: 166px; height: 166px; border-radius: 14px; background: #FFFFFF; display: flex; align-items: center; justify-content: center">{qr_svg(130)}</div>
  <div style="margin-top: 12px; font-size: 17px; line-height: 22px; font-weight: 700">{NAME}</div>
  <div style="margin-top: 28px; width: 100%; box-sizing: border-box; padding: 0 18px; display: flex; justify-content: space-between; gap: 16px">
    <div><div style="font-size: 16px; line-height: 22px; opacity: 0.9">{{{{progressLabel}}}}</div><div style="font-size: 17px; line-height: 24px; font-weight: 700">{REWARD}</div></div>
    <div style="text-align: right"><div style="font-size: 16px; line-height: 22px; opacity: 0.9">Sellos</div><div style="font-size: 17px; line-height: 24px; font-weight: 700">{{{{headerValue}}}}</div></div>
  </div>
  <div style="margin-top: 18px; width: 390px; height: 128px; box-sizing: border-box; padding: 2px 34px; display: grid; grid-template-columns: repeat({brand.stamp_columns}, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr))">{stamp_cells(82)}</div>
  <div style="margin-top: 22px; width: 354px; box-sizing: border-box; padding: 18px; border-radius: 16px; background: rgba(255,255,255,0.08)">
    <div style="font-size: 17px; line-height: 22px; font-weight: 700">Nombre de miembro</div>
    <div style="margin-top: 2px; font-size: 16px; line-height: 22px; opacity: 0.85">{NAME}</div>
  </div>
</div>'''

google_quick = f'''<div style="width: 390px; height: 844px; background: #121212; color: {FG}; font-family: {GOOGLE_FONT}; position: relative; overflow: hidden">
  <div style="position: absolute; left: 16px; top: 60px; width: 358px; height: 226px; border-radius: 18px; background: {BG}; border: 1px solid #2A2A2A; overflow: hidden; display: flex; flex-direction: column">
    <div style="display: flex; align-items: center; gap: 10px; padding: 14px 16px 0 16px">{logo_circle(34, 16)}<div style="font-size: 15px; line-height: 20px">{brand["businessName"]}</div></div>
    <div style="padding: 8px 16px 0 16px; font-size: 22px; line-height: 28px; font-weight: 700">{brand["programName"]}</div>
    <div style="margin-top: auto; height: 120px; box-sizing: border-box; padding: 4px 34px 6px 34px; display: grid; grid-template-columns: repeat({brand.stamp_columns}, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr))">{stamp_cells(70)}</div>
  </div>
  <div style="position: absolute; left: 16px; top: 302px; width: 358px; height: 226px; border-radius: 18px; background: #2A2A2A"></div>
</div>'''

files = {
    "Main.dc.html": document(f"{brand['businessName']} en Apple Wallet", main, static_script(390, 844)),
    "Card.dc.html": document(f"Tarjeta {brand['businessName']}", card, stamp_script(343, 477)),
    "Sellos.dc.html": document("Sellos", stamps_board, static_script(720, 470)),
    "Estados.dc.html": document("Estados de la tarjeta", states, static_script(1189, 620)),
    "GoogleDetalle.dc.html": document(f"{brand['businessName']} en Google Wallet", google_detail, stamp_script(390, 844), GOOGLE_FONTS),
    "GoogleRapido.dc.html": document(f"{brand['businessName']} en el acceso rápido de Google Wallet", google_quick, stamp_script(390, 844), GOOGLE_FONTS),
}
for name, content in files.items():
    (out / name).write_text(content)

boards = {
    "Main.dc.html": {"x": 0, "y": 0, "w": 390, "h": 844, "title": f"En Apple Wallet ({DEMO} de {TOTAL})"},
    "Card.dc.html": {"x": 470, "y": 0, "w": 343, "h": 477, "title": "Tarjeta (componente)"},
    "Sellos.dc.html": {"x": 893, "y": 0, "w": 720, "h": 470, "title": "Sellos"},
    "GoogleDetalle.dc.html": {"x": 1693, "y": 0, "w": 390, "h": 844, "title": "En Google Wallet (detalle)"},
    "GoogleRapido.dc.html": {"x": 2163, "y": 0, "w": 390, "h": 844, "title": "Google Wallet, acceso rápido (aproximado)"},
    "Estados.dc.html": {"x": 0, "y": 964, "w": 1189, "h": 620, "title": "Estados"},
}
index_path = out / "canvas.json"
index = json.loads(index_path.read_text()) if index_path.exists() else {
    "v": 3,
    "createdOnFiles": {"v": 1, "at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")},
    "title": f"{brand['businessName']}, Wallet Kit",
    "launch": {"view": "canvas"},
    "pages": [],
    "boards": {},
    "order": [],
    "notes": {},
    "designSystems": [],
}
for name, frame in boards.items():
    index["boards"].setdefault(name, frame)
    if name not in index["order"]:
        index["order"].append(name)
index_path.write_text(json.dumps(index, ensure_ascii=False))
