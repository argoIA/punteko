import runpy
import sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
kit, out = sys.argv[1], sys.argv[2]
sys.argv = ["build_kit.py", kit, out + ".kit.html"]
g = runpy.run_path(str(SCRIPTS / "build_kit.py"))
card = g["apple_card"](g["DEMO"])
brand_cards = g["brand"].config.get("mockupCards", "premium")
BANESCO_ICON = (
    '<svg width="30" height="32" viewBox="0 0 48 54"><circle cx="18" cy="8" r="8" fill="#2E7D5B"/><circle cx="31" cy="20" r="8" fill="#27406F"/>'
    '<ellipse cx="23" cy="39" rx="23" ry="14" fill="#C62A2C"/><ellipse cx="23" cy="37" rx="14" ry="8" fill="#DDE2E0"/><circle cx="23" cy="32" r="8" fill="#C62A2C"/></svg>'
)
BANESCO_DOTS = "".join(f'<i style="--dot:{color}"></i>' for color in ["#2F5F93", "#2C8482", "#2C8482", "#33558F", "#33558F", "#2C8482", "#2C8482"])
MERCANTIL_MOON = (
    '<svg width="25" height="27" viewBox="0 0 80 88"><path d="M12,1C44,2 64,20 60,38C58,46 52,52 45,55C50,34 36,14 12,1Z" fill="#fff"/>'
    '<path d="M66,20C84,38 82,74 44,87C38,88 34,87 30,85C40,78 46,70 48,60C60,52 68,40 66,20Z" fill="#fff"/><path d="M0,64C14,66 30,64 43,59C41,68 35,76 25,82C20,74 12,67 0,64Z" fill="#fff"/></svg>'
)
MERCANTIL_ARCS = '<svg class="mrc-arcs" width="150" height="150" viewBox="0 0 150 150" fill="none" stroke="#00224A" stroke-width="3"><path d="M0,30C70,30 118,62 112,96C108,122 60,142 0,150"/><path d="M0,50C50,78 66,118 62,150"/><path d="M116,62C146,92 146,128 130,150"/></svg>'
CARDS = {
    "premium": '<div class="bank back jpm"><div class="bt"><span class="jw">J.P.Morgan</span><span class="bl"><b>RESERVE</b></span></div></div>'
    '<div class="bank front amx"><div class="bt"><span class="aw">AMERICAN<br>EXPRESS</span><span class="bl"><b>CENTURION</b></span></div></div>',
    "joven": '<div class="bank back rvl"><div class="bt"><span class="mk-rv">Revolut</span><span class="bl"><b>METAL</b></span></div></div>'
    '<div class="bank front n26"><div class="bt"><span class="mk-n26">N26</span><span class="bl"><b>METAL</b></span></div></div>',
    "venezuela": f'<div class="bank back bnc"><div class="bnc-band">{BANESCO_ICON}<span>Banesco</span></div><div class="bnc-dots">{BANESCO_DOTS}</div></div>'
    f'<div class="bank front mrc">{MERCANTIL_ARCS}<div class="bt"><span class="mrc-logo">Mercantil{MERCANTIL_MOON}</span><span class="mrc-type">débito</span></div></div>',
}
html = f'''<!doctype html><html lang="es"><head><meta charset="utf-8">{g["FONTS"]}<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fira+Sans:ital,wght@1,600&display=swap"><style>{g["CSS"]}
html,body{{margin:0;background:#F3F2EF}}
.stage{{width:560px;height:1000px;display:flex;align-items:center;justify-content:center;background:radial-gradient(120% 80% at 50% 30%,#FAFAF8 0%,#ECEAE5 100%)}}
.iphone{{position:relative;width:390px;height:844px;border-radius:62px;padding:12px;background:linear-gradient(145deg,#d9d6cf,#8e8b85 40%,#c9c6bf 60%,#77746e);box-shadow:0 40px 80px -20px rgba(0,0,0,.35),0 10px 24px rgba(0,0,0,.18)}}
.screen{{position:relative;width:100%;height:100%;border-radius:50px;background:#000;overflow:hidden}}
.island{{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:120px;height:35px;border-radius:20px;background:#000;z-index:5}}
.status{{position:absolute;top:16px;left:0;right:0;padding:0 30px 0 40px;display:flex;justify-content:space-between;color:#fff;font:600 16px -apple-system,"SF Pro Text",system-ui;z-index:4}}
.status .ic{{display:flex;gap:6px;align-items:center}}
.bar{{position:absolute;top:62px;left:16px;right:16px;display:flex;justify-content:space-between;z-index:3}}
.pill{{height:34px;padding:0 15px;border-radius:17px;background:#2a2a2c;color:#fff;font:600 16px -apple-system,"SF Pro Text",system-ui;display:flex;align-items:center}}
.circle{{width:34px;padding:0;justify-content:center;letter-spacing:1px}}
.pass{{position:absolute;top:112px;left:11.5px;transform-origin:top left}}
.pass .card{{border:none;box-shadow:0 10px 30px rgba(0,0,0,.5)}}
.dots{{position:absolute;top:603px;left:0;right:0;display:flex;justify-content:center;gap:8px}}
.dots i{{width:7px;height:7px;border-radius:50%;background:#5a5a5a}}.dots i:first-child{{background:#fff}}
.stack{{position:absolute;left:11.5px;right:11.5px;bottom:0;height:200px;z-index:2}}
.bank{{position:absolute;left:0;right:0;height:215px;border-radius:12px;padding:14px 18px;box-sizing:border-box;box-shadow:0 -6px 18px rgba(0,0,0,.55)}}
.bt{{display:flex;justify-content:space-between;align-items:center}}
.bl{{display:flex;gap:8px;align-items:center;font:500 12px -apple-system,sans-serif;opacity:.85}}.bl b{{font-weight:500}}
.back{{bottom:-48px}}
.front{{bottom:-128px}}
.jpm{{background:repeating-linear-gradient(90deg,rgba(255,255,255,.03) 0 1px,transparent 1px 3px),linear-gradient(120deg,#23262c,#0e1014 50%,#2b2e35 75%,#0a0b0e);color:#E9E6DF}}
.amx{{background:repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px),linear-gradient(120deg,#3b3b3b,#111 45%,#2c2c2c 70%,#070707);color:#E8E8E8}}
.rvl{{background:repeating-linear-gradient(90deg,rgba(255,255,255,.04) 0 1px,transparent 1px 3px),linear-gradient(120deg,#cfd3d8,#8d9299 45%,#e3e6ea 70%,#7a7f86);color:#16181b}}
.n26{{background:repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px),linear-gradient(120deg,#3f4a4a,#1a2121 45%,#334040 70%,#0f1414);color:#E6EEEC}}
.bnc{{padding:0;overflow:hidden;background:linear-gradient(90deg,#33497A,#86918F 32%,#97AE9F 58%,#6E9A80 78%,#2F7350)}}
.bnc-band{{height:42px;margin-top:8px;padding:0 18px;display:flex;align-items:center;gap:5px;background:linear-gradient(90deg,#C3C9CB,#EDEFEE 25%,#B9C3BC 60%,#7FA08C);color:#27406F;font:900 22px/1 "Arial Black","Helvetica Neue",sans-serif;letter-spacing:-.05em}}
.bnc-dots{{display:flex;justify-content:space-between;padding:8px 18px}}
.bnc-dots i{{width:28px;height:28px;border-radius:50%;background:repeating-linear-gradient(180deg,var(--dot) 0 2px,transparent 2px 3px)}}
.mrc{{overflow:hidden;background:linear-gradient(120deg,#05376A,#002F5B 45%,#00294F);color:#fff}}
.mrc .bt{{position:relative}}
.mrc-arcs{{position:absolute;left:0;top:14px}}
.mrc-logo{{display:flex;align-items:center;gap:3px;font:italic 600 23px/1 "Fira Sans","Trebuchet MS",sans-serif;letter-spacing:-.01em}}
.mrc-type{{font:500 14px/1 "Manrope",-apple-system,sans-serif}}
.mk-rv{{font:700 20px/1 "Manrope",-apple-system,sans-serif;letter-spacing:-.01em}}
.mk-n26{{font:800 20px/1 "Manrope",-apple-system,sans-serif;letter-spacing:.02em}}
.jw{{font:500 19px/1 Georgia,"Times New Roman",serif;letter-spacing:.01em}}
.aw{{font:800 12px/1.05 "Helvetica Neue",Arial,sans-serif;letter-spacing:.14em}}
.bl b{{font:600 11px -apple-system,sans-serif;letter-spacing:.28em}}
.home{{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:134px;height:5px;border-radius:3px;background:rgba(255,255,255,.85);z-index:6}}
</style></head><body><div class="stage"><div class="iphone"><div class="screen">
<div class="island"></div>
<div class="status"><span>9:41</span><span class="ic"><svg width="18" height="12" viewBox="0 0 18 12" fill="#fff"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="#fff" opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="2" fill="#fff"/><rect x="24" y="4" width="1.6" height="4" rx=".8" fill="#fff" opacity=".4"/></svg></span></div>
<div class="bar"><span class="pill">Listo</span><span class="pill circle">•••</span></div>
<div class="pass">{card}</div>
<div class="dots"><i></i><i></i></div>
<div class="stack">{CARDS[brand_cards]}</div>
<div class="home"></div>
</div></div></div></body></html>'''
open(out, "w").write(html)
