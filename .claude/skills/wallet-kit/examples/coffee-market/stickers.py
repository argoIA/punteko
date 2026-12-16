import random
from hand_drawn import band_below, dots, empty_slot, lerp, short_strokes, smooth_path, sticker_frame, wavy_line, wobble

VIEWBOX = (120, 90)
TILTS = [-6, 4, -2, 5, -4, 3]
ORDER = [0, 1, 2, 1, 2, 0]
ID_KEYS = ("cf", "cs", "cg", "gt")
LAYERS = [0.11, 0.29, 0.46, 0.58, 0.77]
FRONT_COLORS = ["#D9A65E", "#F2DFA2", "#D59C55", "#EFD994", "#C0813E"]
SIDE_COLORS = ["#B57D3F", "#D6BF7E", "#AE763A", "#D2B873", "#98602E"]


def milhojas(n, A, B, C, D, height, side_height, seed):
    r = random.Random(seed)
    A2 = (A[0] + r.uniform(-0.6, 0.6), A[1] + height)
    D2 = (D[0], D[1] + height)
    C2 = (C[0], C[1] + side_height)
    eAB = wobble(A, B, 0.45, 4, r)
    eBC = wobble(B, C, 0.5, 4, r)
    eCD = wobble(C, D, 0.45, 4, r)
    eDA = wobble(D, A, 0.35, 4, r)
    eDD2 = wobble(D, D2, 0.7, 3, r)
    eD2A2 = wobble(D2, A2, 0.9, 3, r)
    eA2A = wobble(A2, A, 1.4, 2.4, r)
    eCC2 = wobble(C, C2, 1.0, 2.6, r)
    eC2D2 = wobble(C2, D2, 0.9, 3, r)
    outline = eAB + eBC + eCC2 + eC2D2 + eD2A2 + eA2A

    front_bands, side_bands = [], []
    for f in LAYERS:
        left, right, side_right = lerp(A, A2, f), lerp(D, D2, f), lerp(C, C2, f)
        front_bands.append(band_below(wavy_line((left[0] - 6, left[1]), (right[0] + 2, right[1]), 0.75, r), 120))
        side_bands.append(band_below(wavy_line((right[0] - 2, right[1]), (side_right[0] + 6, side_right[1]), 0.6, r), 120))

    def in_layer(lo, hi):
        pad = (hi - lo) * 0.2
        t = r.uniform(lo + pad, hi - pad)
        return lerp(lerp(A, A2, t), lerp(D, D2, t), r.uniform(0.05, 0.95))

    pastry = [(LAYERS[0], LAYERS[1]), (LAYERS[2], LAYERS[3]), (LAYERS[4], 1.0)]
    cream = [(LAYERS[1], LAYERS[2]), (LAYERS[3], LAYERS[4])]

    def on_top(vmin, vmax):
        u, v = r.uniform(0.04, 0.96), r.uniform(vmin, vmax)
        return lerp(lerp(B, C, u), lerp(A, D, u), v)

    xs, ys = [p[0] for p in outline], [p[1] for p in outline]
    x0, y0 = min(xs), min(ys)
    return {
        "cf": f"mhf{n}", "cs": f"mhs{n}", "cg": f"mhg{n}", "gt": f"mht{n}",
        "sil": smooth_path(outline),
        "top": smooth_path(eAB + eBC + eCD + eDA),
        "front": smooth_path(eDA + [A] + eA2A[::-1] + eD2A2[::-1] + eDD2[::-1][:-1]),
        "side": smooth_path(eCD + eDD2 + [D2] + eC2D2[::-1] + eCC2[::-1][:-1]),
        **{f"fb{i}": d for i, d in enumerate(front_bands)},
        **{f"sb{i}": d for i, d in enumerate(side_bands)},
        "flDark": short_strokes([in_layer(lo, hi) for lo, hi in pastry for _ in range(7)], r, 1.5, 4.5),
        "flLight": short_strokes([in_layer(lo, hi) for lo, hi in pastry for _ in range(4)], r, 1.5, 3.5),
        "creamHi": short_strokes([in_layer(lo, hi) for lo, hi in cream for _ in range(2)], r, 3, 7),
        "spGrey": dots([(*on_top(0.06, 0.94), r.uniform(0.3, 0.6)) for _ in range(34)]),
        "spWhite": dots([(*on_top(0.06, 0.94), r.uniform(0.4, 0.8)) for _ in range(22)]),
        "caramel": dots([(*on_top(0.86, 0.97), r.uniform(0.5, 1.0)) for _ in range(5)] + [(*on_top(0.03, 0.12), r.uniform(0.4, 0.8)) for _ in range(3)]),
        "edges": smooth_path(eDA + [A], closed=False) + smooth_path(eDD2 + [D2], closed=False),
        "gloss": f"M{x0 - 4:.1f},{y0 + 14:.1f}L{x0 + 22:.1f},{y0 - 8:.1f}L{x0 + 34:.1f},{y0 - 8:.1f}L{x0 + 2:.1f},{y0 + 26:.1f}Z",
    }


VARIANTS = [
    milhojas(0, (14, 38), (30, 20), (104, 21), (90, 39), 29, 25, 11),
    milhojas(1, (20, 34), (33, 18), (98, 19), (86, 36), 34, 30, 23),
    milhojas(2, (12, 40), (24, 25), (106, 23), (95, 39), 26, 22, 41),
]


def filled(ref):
    front = "".join(f'<path d="{ref("fb" + str(i))}" fill="{c}"></path>' for i, c in enumerate(FRONT_COLORS))
    side = "".join(f'<path d="{ref("sb" + str(i))}" fill="{c}"></path>' for i, c in enumerate(SIDE_COLORS))
    return (
        f'<defs><clipPath id="{ref("cf")}"><path d="{ref("front")}"></path></clipPath>'
        f'<clipPath id="{ref("cs")}"><path d="{ref("side")}"></path></clipPath>'
        f'<clipPath id="{ref("cg")}"><path d="{ref("sil")}"></path></clipPath>'
        f'<linearGradient id="{ref("gt")}" x1="0" y1="0" x2="0.15" y2="1"><stop offset="0" stop-color="#FBFAF6"></stop><stop offset="1" stop-color="#E9E4DA"></stop></linearGradient></defs>'
        + sticker_frame(ref("sil"))
        + f'<path d="{ref("top")}" fill="url(#{ref("gt")})"></path>'
        f'<g clip-path="url(#{ref("cf")})"><rect x="0" y="0" width="120" height="120" fill="#EEE8DC"></rect>{front}'
        f'<path d="{ref("flDark")}" fill="none" stroke="#8E5523" stroke-opacity="0.75" stroke-width="0.7" stroke-linecap="round"></path>'
        f'<path d="{ref("flLight")}" fill="none" stroke="#F0C984" stroke-width="0.6" stroke-linecap="round"></path>'
        f'<path d="{ref("creamHi")}" fill="none" stroke="#FCF3CF" stroke-width="0.9" stroke-linecap="round"></path></g>'
        f'<g clip-path="url(#{ref("cs")})"><rect x="0" y="0" width="120" height="120" fill="#D6CFC1"></rect>{side}</g>'
        f'<path d="{ref("spGrey")}" fill="#D3CCBE"></path>'
        f'<path d="{ref("spWhite")}" fill="#FFFFFF"></path>'
        f'<path d="{ref("caramel")}" fill="#C7955A" fill-opacity="0.6"></path>'
        f'<path d="{ref("edges")}" fill="none" stroke="#7A5330" stroke-opacity="0.55" stroke-width="0.7" stroke-linecap="round"></path>'
        f'<path d="{ref("sil")}" fill="none" stroke="#4A2F17" stroke-width="1.2" stroke-linejoin="round"></path>'
        f'<g clip-path="url(#{ref("cg")})"><path d="{ref("gloss")}" fill="#FFFFFF" fill-opacity="0.18"></path></g>'
    )


def empty(ref):
    return empty_slot(ref("sil"))
