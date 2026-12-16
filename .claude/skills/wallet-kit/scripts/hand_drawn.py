import math


def lerp(a, b, t):
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)


def wobble(p0, p1, amp, step, rng):
    length = math.dist(p0, p1)
    count = max(2, int(length / step))
    nx, ny = -(p1[1] - p0[1]) / length, (p1[0] - p0[0]) / length
    points = []
    for i in range(count):
        t = i / count
        offset = 0 if i == 0 else rng.uniform(-amp, amp)
        points.append((p0[0] + (p1[0] - p0[0]) * t + nx * offset, p0[1] + (p1[1] - p0[1]) * t + ny * offset))
    return points


def wavy_line(p0, p1, amp, rng, step=3.0):
    return wobble(p0, p1, amp, step, rng) + [p1]


def smooth_path(points, closed=True):
    n = len(points)
    d = f"M{points[0][0]:.2f},{points[0][1]:.2f}"
    for i in range(n if closed else n - 1):
        p0 = points[(i - 1) % n] if closed or i > 0 else points[i]
        p1 = points[i]
        p2 = points[(i + 1) % n]
        p3 = points[(i + 2) % n] if closed or i + 2 < n else p2
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f"C{c1[0]:.2f},{c1[1]:.2f} {c2[0]:.2f},{c2[1]:.2f} {p2[0]:.2f},{p2[1]:.2f}"
    return d + ("Z" if closed else "")


def band_below(line, bottom):
    d = f"M{line[0][0]:.2f},{line[0][1]:.2f}" + "".join(f"L{x:.2f},{y:.2f}" for x, y in line[1:])
    return d + f"L{line[-1][0]:.2f},{bottom}L{line[0][0]:.2f},{bottom}Z"


def dots(circles):
    return "".join(
        f"M{x - r:.2f},{y:.2f}a{r:.2f},{r:.2f} 0 1,0 {2 * r:.2f},0a{r:.2f},{r:.2f} 0 1,0 {-2 * r:.2f},0"
        for x, y, r in circles
    )


def short_strokes(points, rng, lmin, lmax):
    d = ""
    for x, y in points:
        length = rng.uniform(lmin, lmax)
        d += f"M{x:.2f},{y:.2f}q{length / 2:.2f},{rng.uniform(-0.6, 0.6):.2f} {length:.2f},{rng.uniform(-0.3, 0.3):.2f}"
    return d


def sticker_frame(silhouette, border=12):
    return (
        f'<path d="{silhouette}" fill="#000000" fill-opacity="0.45" stroke="#000000" stroke-opacity="0.45" stroke-width="{border}" stroke-linejoin="round" transform="translate(1.2,2.6)"></path>'
        f'<path d="{silhouette}" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="{border}" stroke-linejoin="round"></path>'
        f'<path d="{silhouette}" fill="none" stroke="#ECE8E1" stroke-width="1" stroke-linejoin="round" transform="translate(0.4,0.8)"></path>'
    )


def empty_slot(silhouette, border=12, fill="#151515", dash="#5A5140"):
    return (
        f'<path d="{silhouette}" fill="{fill}" stroke="{fill}" stroke-width="{border}" stroke-linejoin="round"></path>'
        f'<path d="{silhouette}" fill="none" stroke="{dash}" stroke-width="1.2" stroke-dasharray="3 2.6" stroke-linecap="round" stroke-linejoin="round"></path>'
    )
