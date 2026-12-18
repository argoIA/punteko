import itertools
import sys
from common import PUNTEKO_EMAIL, PUNTEKO_WHATSAPP, Brand, progress_label, punteko_logo, qr_svg

brand = Brand(sys.argv[1])
ACCENT = brand["accentColor"]
BG = brand["backgroundColor"]
FG = brand["foregroundColor"]
TOTAL = brand["stampsRequired"]
DEMO = brand["demoStamps"]
NAME = brand["customerName"]
REWARD = brand["rewardDescription"]
LIGHT = brand.config.get("pdfTheme") == "light"
PAPER, INK, MUTED, FAINT = (brand.config.get("pdfPaper", "#FFFFFF"), "#111111", "#555555", "#6B6B6B") if LIGHT else ("#070707", "#FFFFFF", "#BDBDBD", "#8A8A8A")
TEXT_ACCENT = brand.config.get("pdfAccent", BG) if LIGHT else ACCENT
instance = itertools.count()


def sticker(index, is_filled, width, tilt=None):
    n = next(instance)
    variant = brand.stickers.VARIANTS[brand.stamp_variant(index)]
    ref = lambda k: f"{variant[k]}k{n}" if k in brand.stickers.ID_KEYS else variant[k]
    body = brand.stickers.filled(ref) if is_filled else brand.stickers.empty(ref)
    w, h = brand.stamp_size(width)
    vw, vh = brand.stickers.VIEWBOX
    angle = brand.stamp_tilt(index) if tilt is None else tilt
    return f'<svg width="{w}" height="{h}" viewBox="0 0 {vw} {vh}" aria-hidden="true" style="overflow:visible;transform:rotate({angle}deg)">{body}</svg>'


def stamps(count, width):
    return "".join(f'<div class="cell">{sticker(i, i < count, brand.strip_stamp_width(width))}</div>' for i in range(TOTAL))


def apple_card(count):
    return f'''<div class="card">
  <div class="head">{brand.logo(brand.config.get("logoHeight", 36))}<div style="text-align:right"><div class="lbl">Sellos</div><div class="hv">{count} / {TOTAL}</div></div></div>
  <div class="strip">{stamps(count, 72)}</div>
  <div class="sec"><div class="lbl" style="font-size:11px">{progress_label(count, TOTAL)}</div><div class="rw">{REWARD}</div></div>
  <div class="qr">{qr_svg(118)}<div class="nm">{NAME}</div></div>
</div>'''


def apple_phone():
    return f'''<div class="phone">
  <div style="position:absolute;left:23px;top:76px">{apple_card(DEMO)}</div>
  <div style="position:absolute;right:-334px;top:76px;width:343px;height:477px;border-radius:12px;background:#E8E8E8"></div>
  <div style="position:absolute;top:575px;left:0;right:0;display:flex;justify-content:center;gap:8px"><i class="dot" style="background:#fff"></i><i class="dot" style="background:#5A5A5A"></i></div>
  <div style="position:absolute;left:30px;right:30px;bottom:-20px;height:90px;border-radius:12px;background:#2A2A2A"></div>
  <div style="position:absolute;left:24px;right:24px;bottom:-40px;height:84px;border-radius:12px;background:#3A3A3A"></div>
</div>'''


def google_phone():
    return f'''<div class="phone g">
  <div class="g-logo">{brand.logo(34, 56)}</div>
  <div class="g-issuer">{brand["businessName"]}</div>
  <div class="g-program">{brand["programName"]}</div>
  <div class="g-qr">{qr_svg(130)}</div>
  <div class="g-name">{NAME}</div>
  <div class="g-row"><div><div class="g-l">{progress_label(DEMO, TOTAL)}</div><div class="g-v">{REWARD}</div></div><div style="text-align:right"><div class="g-l">Sellos</div><div class="g-v">{DEMO} / {TOTAL}</div></div></div>
  <div class="g-hero">{stamps(DEMO, 82)}</div>
  <div class="g-box"><div class="g-v">Nombre de miembro</div><div class="g-l">{NAME}</div></div>
</div>'''


FOOTER = f'<footer><span>Hecho con</span>{punteko_logo()}</footer>'


def page(kicker, title, body):
    return f'''<section class="page">
  <header>{brand.logo(20)}</header>
  <div class="kicker">{kicker}</div><h2>{title}</h2>
  {body}
  {FOOTER}
</section>'''


def notes(items):
    return '<ol class="notes">' + "".join(f"<li><b>{t}</b><span>{d}</span></li>" for t, d in items) + "</ol>"


stamp_name = brand["stampName"]
tagline = "".join(f'<p class="body">{line}</p>' for line in brand["tagline"])

cover = f'''<section class="page cover">
  <div class="cv-left">
    {brand.logo(100, 220)}
    <h1>Wallet Kit</h1>
    <p class="sub">{brand["businessName"]}</p>
    <p class="sub2">Tarjeta de sellos para Apple Wallet y Google Wallet</p>
    {tagline}
  </div>
  <div class="cv-right">{apple_card(DEMO)}</div>
  {FOOTER}
</section>'''

benefits = page("Por qué un programa de fidelidad", "Clientes que vuelven", '<div class="benefits">' + "".join(
    f'<div class="bf"><div class="bn">{i}</div><b>{t}</b><span>{a}</span><span>{b}</span></div>'
    for i, (t, a, b) in enumerate(brand["benefits"], 1)) + "</div>")

apple = page("La tarjeta en Apple Wallet", "Así se ve en el iPhone", f'''<div class="row"><div class="phone-wrap">{apple_phone()}</div>{notes([
    ("Logo", brand["logoDescription"]),
    ("Sellos", "Cuántos lleva y cuántos necesita."),
    (stamp_name, brand.config.get("stampLineApple", "Un sticker por cada sello.")),
    ("Premio", f"Lo que falta para {brand['rewardShort']}."),
    ("Código QR", "Lleva el nombre del cliente y se escanea en la caja."),
])}</div>''')

google = page("La tarjeta en Google Wallet", "Así se ve en Android", f'''<div class="row"><div class="phone-wrap">{google_phone()}</div>{notes([
    ("Logo y nombre", "Google muestra el logo en un círculo y el nombre del negocio."),
    ("Nombre del programa", "El título grande de la tarjeta."),
    ("Código QR", "Lleva el nombre del cliente y se escanea en la caja."),
    ("Premio y sellos", f"Lo que falta para {brand['rewardShort']} y cuántos lleva."),
    (stamp_name, brand.config.get("stampLineGoogle", "Los mismos stickers que en el iPhone.")),
])}</div>''')

variant_count = len(brand.stickers.VARIANTS)
big_filled = "".join(f'<div>{sticker(i, True, brand.showcase_stamp_width(min(216, 960 // variant_count), 160), brand.stickers.TILTS[i])}</div>' for i in range(variant_count))
big_empty = "".join(f'<div>{sticker(i, False, brand.showcase_stamp_width(min(216, 960 // variant_count), 160), brand.stickers.TILTS[i])}</div>' for i in range(variant_count))
captions = brand["stampsCaptions"]
stamp_page = page("Los sellos", brand["stampsTitle"], f'''<div class="grid3" style="grid-template-columns:repeat({variant_count},1fr)">{big_filled}</div>
<div class="cap">{captions[0]}</div>
<div class="grid3" style="margin-top:18px;grid-template-columns:repeat({variant_count},1fr)">{big_empty}</div>
<div class="cap">{captions[1]}</div>''')

half = TOTAL // 2 + TOTAL % 2
states = "".join(
    f'<div class="st"><div class="stl"><div>{title}</div><div class="stl2">{n} sellos</div></div><div class="scaled">{apple_card(n)}</div></div>'
    for title, n in [("Recién creada", 0), ("A mitad", half), ("Premio listo", TOTAL)])
states_page = page("Estados", "Cómo avanza la tarjeta", f'<div class="states">{states}</div>')
whatsapp_link = "https://wa.me/" + "".join(ch for ch in PUNTEKO_WHATSAPP if ch.isdigit())
contact_page = page("¿Te interesa?", "Hablemos", f'''<p class="body" style="margin-top:18px">Si quieres esta tarjeta para tu negocio, escríbeme cuando quieras y la dejamos lista.</p>
<div class="contact"><div><div class="cl">WhatsApp</div><a class="cv" href="{whatsapp_link}">{PUNTEKO_WHATSAPP}</a></div><div><div class="cl">Correo</div><a class="cv" href="mailto:{PUNTEKO_EMAIL}">{PUNTEKO_EMAIL}</a></div></div>''')

CSS = f'''
@page {{ size: 297mm 210mm; margin: 0 }}
* {{ box-sizing: border-box }}
body {{ margin: 0; background: {PAPER}; font-family: "Inter", sans-serif; color: {INK}; -webkit-print-color-adjust: exact; print-color-adjust: exact }}
.page {{ width: 297mm; height: 210mm; position: relative; overflow: hidden; background: {PAPER}; padding: 40px 56px; break-after: page }}
.page:last-child {{ break-after: auto }}
header {{ display: flex; align-items: center }}
.kicker {{ margin-top: 28px; font-size: 15px; font-weight: 500; color: {TEXT_ACCENT} }}
h2 {{ margin: 4px 0 0; font-family: "Manrope", sans-serif; font-size: 36px; font-weight: 700; letter-spacing: -.02em }}
footer {{ position: absolute; right: 56px; bottom: 28px; display: flex; align-items: flex-end; gap: 6px; font-size: 12px; line-height: 14px; color: {FAINT} }}
.pk {{ display: flex; align-items: flex-end; gap: 1px; font-family: "Manrope", sans-serif; font-weight: 600; font-size: 15px; line-height: 15px; letter-spacing: -.05em; color: {INK} }}
.pk svg {{ width: 9px; height: 9px; margin-bottom: 2px }}
.card {{ font-family: -apple-system, "SF Pro Text", "Helvetica Neue", Arial, sans-serif; width: 343px; height: 477px; background: {BG}; color: {FG}; border-radius: 12px; border: 1px solid #1F1F1F; display: flex; flex-direction: column; overflow: hidden }}
.head {{ display: flex; justify-content: space-between; align-items: center; height: 50px; padding: 12px 16px 6px; box-sizing: content-box }}
.lbl {{ font-size: 10px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase }}
.hv {{ font-size: 22px; line-height: 26px }}
.strip {{ height: 112px; margin-top: 8px; display: grid; grid-template-columns: repeat({brand.stamp_columns}, 1fr); grid-template-rows: repeat(2, 1fr); padding: 2px 30px }}
.cell {{ display: flex; align-items: center; justify-content: center }}
.sec {{ padding: 14px 16px 0 }}
.rw {{ font-size: 22px; line-height: 28px; margin-top: 2px }}
.qr {{ margin: auto auto 18px; background: #fff; border-radius: 6px; padding: 10px 10px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px }}
.nm {{ font-size: 13px; color: #111 }}
.phone {{ width: 390px; height: 844px; background: #000; position: relative; overflow: hidden; border-radius: 44px; border: 1px solid #2A2A2A }}
.dot {{ width: 7px; height: 7px; border-radius: 50%; display: block }}
.cover {{ display: flex; align-items: center; gap: 80px; padding: 56px 96px }}
.cv-left {{ flex: 1 }}
h1 {{ margin: 28px 0 0; font-family: "Manrope", sans-serif; font-size: 76px; font-weight: 800; letter-spacing: -.04em; line-height: 1 }}
.sub {{ margin: 18px 0 0; font-size: 20px; font-weight: 600; color: {TEXT_ACCENT} }}
.sub2 {{ margin: 4px 0 18px; font-size: 18px; color: {TEXT_ACCENT} }}
.body {{ margin: 10px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}; max-width: 420px }}
.row {{ display: flex; align-items: flex-start; gap: 64px; margin-top: 20px }}
.phone-wrap {{ width: 242px; height: 523px }}
.phone-wrap .phone {{ zoom: .62 }}
.notes {{ list-style: none; counter-reset: n; margin: 24px 0 0; padding: 0; display: flex; flex-direction: column; gap: 22px; max-width: 500px }}
.notes li {{ counter-increment: n; display: grid; grid-template-columns: 36px 1fr; row-gap: 2px }}
.notes li::before {{ content: counter(n); grid-row: span 2; font-family: "Manrope", sans-serif; font-weight: 700; font-size: 20px; line-height: 22px; color: {TEXT_ACCENT} }}
.notes b {{ font-size: 16px; font-weight: 600; line-height: 22px }}
.notes span {{ font-size: 14px; line-height: 20px; color: {MUTED} }}
.contact {{ display: flex; gap: 96px; margin-top: 56px }}
.cl {{ font-size: 15px; color: {MUTED}; margin-bottom: 6px }}
.cv {{ font-family: "Manrope", sans-serif; font-size: 30px; font-weight: 700; color: {INK}; text-decoration: none }}
.benefits {{ display: grid; grid-template-columns: repeat(2, 1fr); column-gap: 72px; row-gap: 44px; margin-top: 48px; max-width: 900px }}
.bf {{ display: flex; flex-direction: column }}
.bn {{ font-family: "Manrope", sans-serif; font-weight: 700; font-size: 40px; line-height: 44px; color: {TEXT_ACCENT}; margin-bottom: 10px }}
.bf b {{ font-family: "Manrope", sans-serif; font-size: 22px; font-weight: 700; line-height: 28px; margin-bottom: 8px }}
.bf span {{ font-size: 16px; line-height: 24px; color: {MUTED} }}
.grid3 {{ display: grid; margin-top: 22px; justify-items: center; align-items: center; height: 170px }}
.cap {{ text-align: center; font-size: 13px; color: {MUTED}; margin-top: 4px }}
.states {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: 22px }}
.st {{ display: flex; flex-direction: column; gap: 10px }}
.stl {{ font-size: 14px; font-weight: 600 }}
.stl2 {{ font-weight: 400; color: {MUTED}; margin-top: 2px }}
.scaled {{ width: 292px; height: 406px }}
.scaled .card {{ zoom: .85 }}
.g {{ background: {BG}; color: {FG}; display: flex; flex-direction: column; align-items: center; font-family: "Google Sans Flex", "Google Sans", "Roboto", Arial, sans-serif }}
.g-logo {{ margin-top: 36px; width: 80px; height: 80px; border-radius: 50%; background: {BG}; border: 1px solid #333; display: flex; align-items: center; justify-content: center }}
.g-issuer {{ margin-top: 14px; font-size: 19px; line-height: 24px }}
.g-program {{ margin-top: 4px; font-size: 34px; line-height: 42px; font-weight: 700 }}
.g-qr {{ margin-top: 20px; width: 166px; height: 166px; border-radius: 14px; background: #fff; display: flex; align-items: center; justify-content: center }}
.g-name {{ margin-top: 12px; font-size: 17px; line-height: 22px; font-weight: 700 }}
.g-row {{ margin-top: 28px; width: 100%; padding: 0 18px; display: flex; justify-content: space-between; gap: 16px }}
.g-l {{ font-size: 16px; line-height: 22px; opacity: .9 }}
.g-v {{ font-size: 17px; line-height: 24px; font-weight: 700 }}
.g-hero {{ margin-top: 18px; width: 390px; height: 128px; padding: 2px 34px; display: grid; grid-template-columns: repeat({brand.stamp_columns}, 1fr); grid-template-rows: repeat(2, 1fr) }}
.g-box {{ margin-top: 22px; width: 354px; padding: 18px; border-radius: 16px; background: rgba(255,255,255,.08) }}
'''

FONTS = (
    '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">'
    '<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;700&display=swap" rel="stylesheet">'
)
html = f'<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Wallet Kit {brand["businessName"]}</title>{FONTS}<style>{CSS}</style></head><body>{cover}{benefits}{apple}{google}{stamp_page}{states_page}{contact_page}</body></html>'
open(sys.argv[2], "w").write(html)
