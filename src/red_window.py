"""Street at night outside the east wall. All dimensions in metres.

The modelling axes are right along the road, out through the opening, up.
Transform into the labyrinth's Blender coordinates only when meshing.
"""

from itertools import pairwise
from math import cos, exp, pi, sin, sqrt, tau
from pathlib import Path
from random import Random

import bpy
import numpy as np
from mathutils import Vector

X, Y, Z, HALF = 24, 26.1, 1.52, 0.62


def spill(vertices, irradiance):
    # Diffuse light through the pane, falling off across the carpet.
    d = X - vertices[:, 0]
    h = vertices[:, 2] - Z
    s = vertices[:, 1] - Y
    ids = np.where((d < 4.5) & (abs(s) < 3.2))[0]
    s, h, d = s[ids], h[ids], d[ids]
    r = np.hypot(np.maximum(abs(s) - HALF, 0), np.maximum(abs(h) - HALF, 0))
    warm = np.exp(-0.74 * d - 1.75 * r)
    cone = np.exp(-np.power(s / (0.58 + d * 0.36), 4))
    floor = np.maximum(0, -h / 1.52) ** 6 * cone * d * np.exp(-d * 1.03)
    # Soft shadow of the mullion and the short transom on the carpet.
    mullion = np.exp(-(((s - 0.135 - 0.08 * d) / (0.09 + 0.08 * d)) ** 2))
    transom = np.exp(-(((d - 1.42) / 0.24) ** 2)) * np.clip((s - 0.20) * 7, 0, 1)
    red = 0.24 * warm + 1.77 * floor * (1 - 0.46 * mullion - 0.35 * transom)
    irradiance[ids] = np.hypot(irradiance[ids], red[:, None] * [1, 0.071, 0.092])


def tint(rgb, amount):
    return tuple(c * amount for c in rgb)


class Batch:
    """Independent faces, with per-corner irradiance for the game and Cycles."""

    def __init__(self, name, layer=105):
        self.name, self.layer = name, layer
        self.points, self.colors = [], []

    def quad(self, a, b, c, d, shade):
        self.points.extend((a, b, c, d))
        if len(shade) == 3:
            self.colors.extend([shade] * 4)
        else:
            self.colors.extend(shade)

    def front(self, x, y, z, w, h, color):
        a, b = x - w / 2, x + w / 2
        l, r = z - h / 2, z + h / 2
        self.quad((a, y, l), (b, y, l), (b, y, r), (a, y, r), color)

    def slab(self, x, y, z, w, t, h, color, angle=0):
        c, s = cos(angle), sin(angle)
        ring = [
            (x + u * c - v * s, y + u * s + v * c)
            for u, v in [
                (-w / 2, -t / 2),
                (w / 2, -t / 2),
                (w / 2, t / 2),
                (-w / 2, t / 2),
            ]
        ]
        a = [(*p, z - h / 2) for p in ring]
        b = [(*p, z + h / 2) for p in ring]
        for j, k in enumerate([1, 2, 3, 0]):
            self.quad(a[j], a[k], b[k], b[j], tint(color, [1, 0.60, 0.36, 0.78][j]))
        self.quad(*b, tint(color, 1.3))
        self.quad(*reversed(a), tint(color, 0.32))

    def pole(self, start, end, rad, tip, color, n=6):
        a, b = Vector(start), Vector(end)
        v = (b - a).normalized()
        u = v.cross(Vector((0, 1, 0) if abs(v.y) < 0.8 else (1, 0, 0))).normalized()
        w = v.cross(u)
        ring = [u * cos(i * tau / n) + w * sin(i * tau / n) for i in range(n)]
        for i, p in enumerate(ring):
            q = ring[(i + 1) % n]
            lum = 0.51 - 0.34 * p.y + 0.24 * p.x
            self.quad(
                a + p * rad, a + q * rad, b + q * tip, b + p * tip, tint(color, lum)
            )

    def mesh(self, collection, mat, setback):
        p = np.asarray(self.points, dtype="f")[:, [1, 0, 2]].copy()
        p[:, 0] += X + setback
        p[:, 1] = Y - p[:, 1]
        colors = np.clip(np.asarray(self.colors), 0, 255)
        if setback:
            # Bake the distant red haze once, shared by Blender and WebGL.
            # The observer can only look out from this one window.
            radius = np.hypot(p[:, 0] - X, p[:, 1] - Y)
            clear = np.exp(-np.square(np.maximum(radius - 35, 0) / 77))
            height = np.clip((p[:, 2] - GROUND) / 34, 0, 1)
            haze = (68, 13, 17) - height[:, None] * (45, 6, 8)
            colors = (colors - haze) * clear[:, None] + haze
        me = bpy.data.meshes.new(self.name)
        me.from_pydata(p.tolist(), [], np.arange(len(p)).reshape(-1, 4).tolist())
        me.update()
        if self.layer in (108, 110):
            me.uv_layers.new().data.foreach_set(
                "uv", np.tile([0, 0, 1, 0, 1, 1, 0, 1], len(p) // 4).astype("f")
            )
        attr = me.color_attributes.new(
            name="Ночной свет", type="FLOAT_COLOR", domain="POINT"
        )
        rgba = np.ones((len(p), 4), dtype="f")
        rgba[:, :3] = np.power(colors / 255, 2.2)
        attr.data.foreach_set("color", rgba.ravel())
        me.materials.append(mat)
        obj = bpy.data.objects.new(self.name, me)
        collection.objects.link(obj)
        # Read the geometry back in the strip order used by pack.py.
        data = np.zeros((len(p), 12), dtype="f")
        me.vertices.foreach_get("co", p.ravel())
        data[:, :3] = p
        me.vertices.foreach_get("normal", p.ravel())
        data[:, 3:6] = p
        data[:, 6:8] = np.tile([[0, 0], [1, 0], [1, 1], [0, 1]], (len(p) // 4, 1))
        data[:, 8:11] = colors
        data[:, 11] = self.layer
        return data.reshape(-1, 4, 12)[:, [0, 1, 3, 2], :].reshape(-1, 12)


def frame():
    """Three fixed lights. The entire profile sits behind the wallpaper plane."""
    casing = Batch("Белая оконная коробка", 111)
    casing.slab(0, 0.026, Z + 0.610, 1.241, 0.044, 0.021, (140, 123, 101))
    casing.slab(0, 0.026, Z - 0.610, 1.241, 0.044, 0.021, (156, 138, 121))
    for x in (-0.610, 0.610):
        casing.slab(x, 0.026, Z, 0.021, 0.044, 1.20, (137, 119, 98))
    split = -0.135
    cross = Z + 0.149
    casing.slab(split, 0.026, Z, 0.024, 0.044, 1.205, (128, 111, 95))
    casing.slab(
        (split - 0.602) / 2, 0.026, cross, split + 0.602, 0.044, 0.022, (128, 108, 89)
    )
    # Close all four wall-to-frame seams, including at grazing angles.
    for sign in (-1, 1):
        for h in (0, 1):

            def flange(t, d, sign=sign, h=h):
                a, b = (sign * HALF, t) if h else (t, sign * HALF)
                return (a, d, Z + b)

            casing.quad(
                flange(-HALF, 0),
                flange(HALF, 0),
                flange(HALF, 0.005),
                flange(-HALF, 0.005),
                (93, 78, 66),
            )
    yield casing

    # A shallow mitred uPVC profile leads into the glass bead and gasket.
    # Insets are measured from each sash perimeter; depth zero is flush.
    profile = [
        (0, 0.039, (81, 59, 46)),
        (0, 0.003, (139, 127, 111)),
        (0.003, 0.0, (227, 215, 201)),
        (0.006, 0.0, (195, 181, 160)),
        (0.044, 0.0, (180, 165, 146)),
        (0.046, 0.002, (125, 111, 97)),
        (0.047, 0.003, (224, 209, 186)),
        (0.050, 0.002, (204, 193, 179)),
        (0.058, 0.013, (212, 163, 151)),
        (0.061, 0.014, (70, 49, 43)),
        (0.064, 0.017, (43, 30, 30)),
        (0.064, 0.037, (101, 75, 61)),
        (0, 0.039, (107, 92, 79)),
    ]
    for name, l, r, b, t in [
        ("Форточка", -0.602, split - 0.008, cross + 0.008, Z + 0.602),
        ("Слева внизу", -0.602, split - 0.008, Z - 0.602, cross - 0.008),
        ("Правая секция", split + 0.008, 0.602, Z - 0.602, Z + 0.602),
    ]:
        sash = Batch("Профиль • " + name, 111)

        def contour(inset, depth, l=l, r=r, b=b, t=t):
            return [
                (l + inset, depth, b + inset),
                (r - inset, depth, b + inset),
                (r - inset, depth, t - inset),
                (l + inset, depth, t - inset),
            ]

        for a, q in pairwise(profile):
            outer = contour(*a[:2])
            inner = contour(*q[:2])
            for i, j in enumerate([1, 2, 3, 0]):
                gain = [1.06, 1.015, 0.925, 0.975][i] if a[1] > 0.001 else 1.0
                color = tint(a[2], gain)
                sash.quad(outer[i], outer[j], inner[j], inner[i], color)
        yield sash
        pane = Batch("Стекло • " + name, 109)
        pane.front(
            (l + r) / 2,
            0.020,
            (b + t) / 2,
            r - l - 0.125,
            t - b - 0.125,
            (230, 224, 219),
        )
        yield pane

    # Small external hinge pins sit on the side rails only. No handles.
    fittings = Batch("Петли")
    for x, b, t in [
        (-0.608, Z - 0.60, cross - 0.007),
        (-0.608, cross + 0.007, Z + 0.60),
        (0.608, Z - 0.60, Z + 0.60),
    ]:
        for h in (b + 0.054, t - 0.054):
            fittings.slab(x, 0.006, h, 0.017, 0.007, 0.084, (100, 84, 66))
            fittings.pole(
                (x, 0.005, h - 0.038),
                (x, 0.005, h + 0.038),
                0.005,
                0.005,
                (151, 123, 97),
                10,
            )
    yield fittings


# Only the exterior changes level. The player still stands on the carpet.
GROUND = Z - 12.0
SETBACK = 2.24
SKY_RADIUS = 200


def bend(x):
    # Both ends arc away behind the buildings. Ease into each turn and
    # continue along its tangent so the carriageway doesn't flare out.
    t = max(0, abs(x) - (46 if x > 0 else 51))
    return (t * t if t < 54 else 108 * (t - 27)) / 144


def highway(rng):
    road = Batch("Шоссе • асфальт и двойная сплошная", 106)
    z = GROUND

    def patch(x, y, w, d, h, col):
        road.quad((x, y, h), (x + w, y, h), (x + w, y + d, h), (x, y + d, h), col)

    # A continuous ground plane runs under every block and past the sky.
    r = SKY_RADIUS
    patch(-r, -SETBACK, 2 * r, r + SETBACK, z - 0.13, (61, 6, 9))
    # Poured concrete footpath, bevelled kerbs and edge drains.
    for i in range(-28, 28):
        x = i * 1.52
        for y in [-1.89, -0.77, 0.35, 1.46, 9.78]:
            road.slab(
                x,
                y,
                z + 0.03,
                1.505,
                1.14,
                0.176,
                tint((124, 19, 19), rng.uniform(0.86, 1.13)),
            )
        for y in [2.09, 9.15]:
            road.slab(x, y, z + 0.025, 1.51, 0.138, 0.152, (230, 52, 45))
        if i % 4 == 0:
            road.slab(x, 9.0, z + 0.014, 0.62, 0.161, 0.017, (35, 10, 7))
            for j in range(13):
                patch(
                    x - 0.295 + j * 0.048, 8.925, 0.013, 0.15, z + 0.024, (112, 26, 21)
                )
    # Beyond the detailed sidewalk the kerbs and all four markings follow
    # the same stations along the curve. Use longer spans in the distance.
    stations = [42 + 1.52 * i for i in range(62)]
    for sign, start in [(-1, 28.5 * 1.52), (1, 27.5 * 1.52)]:
        for a, b in pairwise([start, *stations[1:]]):
            for y, width, h, color in [
                (-2.24, 4.27, 0.118, (122, 18, 19)),
                (2.02, 0.14, 0.101, (230, 52, 45)),
                (9.08, 0.14, 0.101, (230, 52, 45)),
                (9.21, 1.14, 0.118, (124, 19, 19)),
            ]:
                x = min(sign * a, sign * b)
                patch(x, y, b - a, width, z + h, tint(color, 0.96 + 0.07 * sin(a * 2)))
    xs = [-x for x in reversed(stations[1:])]
    xs.extend(i * 0.62 for i in range(-68, 69))
    xs.extend(stations[1:])
    for j in range(8):
        y = 2 + j * 0.92

        def lit(x, d):
            glow = 0.5 + 0.5 * cos(x * tau / 3.52 + d * 0.09)
            return tint(
                (155, 10, 16),
                (0.72 + 0.11 * glow + 0.20 * exp(-abs(d - 3) * 0.52))
                * (0.95 + 0.05 * cos(x * 2)),
            )

        for a, b in pairwise(xs):
            patch(
                a,
                y,
                b - a,
                0.92,
                z,
                [lit(a, y), lit(b, y), lit(b, y + 0.92), lit(a, y + 0.92)],
            )
    for y in (2.43, 5.65, 5.87, 8.768):
        patch(-42, y, 84, 0.104, z + 0.009, (251, 147, 123))
        for a, b in pairwise(stations):
            for x in [-b, a]:
                patch(x, y, b - a, 0.104, z + 0.009, (251, 147, 123))
    for i in range(-28, 29):
        road.slab(i * 1.5, 5.816, z + 0.02, 0.08, 0.063, 0.026, (250, 127, 82))

    # A rising verge with uneven bands of red light and broken tree shadows.
    def hill(x, y):
        return (
            z
            + 0.09
            + min(1.63, (y - 10) * 0.165)
            + 0.10 * sin(x * 2.7 + y) * sin(y * 3)
        )

    def light(x, y):
        # Continuous pools on the verge, with dark patches under the canopy.
        f = (
            0.68
            + 0.21 * sin(x * 3 - y)
            + 0.19 * sin(x * 4.3 + y * 2)
            + 0.18 * cos(x * 8.3 + y * 6.7)
        )
        shade = 1 - 0.64 * max(
            exp(-((x - t + 0.13 * (y - 10)) ** 2 + 0.09 * (y - d) ** 2) * 2.1)
            for t, d in [
                (-3.1, 12),
                (-0.14, 10.57),
                (1.94, 11.44),
                (4.92, 13.3),
                (8.2, 12),
            ]
        )
        return tint((234, 32, 44), max(0.04, shade * f * 1.35 * exp(-0.23 * (y - 10))))

    outer = [96 * 0.34 + 1.36 * i for i in range(1, 21)] + stations[13:]
    verge = [-x for x in reversed(outer)] + [i * 0.34 for i in range(-96, 97)] + outer
    for j in range(26):
        y = 10.14 + j * 0.47
        for a, b in pairwise(verge):
            corners = [(a, y), (b, y), (b, y + 0.47), (a, y + 0.47)]
            road.quad(
                *[(x, d, hill(x, d)) for x, d in corners],
                [light(x, d) for x, d in corners],
            )
    for i in range(1350):
        x, y = rng.uniform(-15, 15), rng.uniform(10.24, 14.4)
        h = hill(x, y) - 0.04
        dx = rng.uniform(-0.11, 0.11)
        size = rng.uniform(0.09, 0.24)
        col = tint((178, 22, 22), rng.uniform(0.24, 1.22))
        road.quad(
            (x - 0.018, y, h),
            (x + 0.018, y, h),
            (x + dx + 0.002, y, h + size),
            (x + dx - 0.002, y, h + size),
            [tint(col, 0.18)] * 2 + [col] * 2,
        )
    # Leave the first quad (the ground beneath the city) level and straight.
    road.points[4:] = [(x, y + bend(x), h) for x, y, h in road.points[4:]]
    yield road

    sign = Batch("Дорожный знак • левый поворот")
    # Two dark posts and an enamel face. The arrow sits just proud of the enamel.
    x, y, h = 1.94, 11.44, GROUND + 2.42
    for s in (-1, 1):
        sign.pole(
            (x + s * 0.43, y + 0.09, z),
            (x + s * 0.43, y + 0.09, h + 0.14),
            0.049,
            0.045,
            (186, 33, 30),
        )
    for r, d, color in [
        (1.015, 0.052, (68, 13, 12)),
        (1.01, 0, (226, 35, 27)),
        (0.974, -0.006, (65, 6, 9)),
        (0.943, -0.012, (175, 16, 22)),
    ]:
        sign.quad(
            (x - r, y + d, h),
            (x, y + d, h - r),
            (x + r, y + d, h),
            (x, y + d, h + r),
            color,
        )
    ink = (20, 4, 8)
    sign.front(x + 0.10, y - 0.021, h - 0.26, 0.47, 0.165, ink)
    sign.front(x - 0.062, y - 0.023, h - 0.065, 0.166, 0.422, ink)
    sign.front(x - 0.19, y - 0.023, h + 0.128, 0.316, 0.159, ink)
    sign.quad(
        (x - 0.277, y - 0.025, h - 0.076),
        (x - 0.277, y - 0.025, h + 0.335),
        (x - 0.536, y - 0.025, h + 0.137),
        (x - 0.536, y - 0.025, h + 0.121),
        ink,
    )
    for dz in (-0.81, 0.81):
        sign.front(x, y - 0.022, h + dz, 0.032, 0.032, (255, 86, 73))
    yield sign


def city(rng):
    shell = Batch("Деловой квартал • ступенчатые башни")
    windows = Batch("Деловой квартал • освещённые офисы", 107)
    details = Random(87)

    def tower(x, y, angle, w, d, floors, pitch, ratio):
        # The origin is a front corner. The two visible facades are at
        # different angles to the street, with independently occupied floors.
        c, s = cos(angle), sin(angle)
        v = np.array([c, s, 0])
        u = np.array([-s, c, 0])
        pt = np.array([x, y, 0.0])
        cx, cy, _ = pt + v * w / 2 + u * d / 2
        top = GROUND + floors * pitch
        shell.slab(
            cx, cy, top - floors * pitch / 2, w, d, floors * pitch, (21, 12, 15), angle
        )
        shell.slab(cx, cy, top, w + 0.2, d + 0.2, 0.23, (38, 21, 21), angle)
        shell.slab(cx, cy, top + 0.51, w * 0.52, d * 0.5, 0.92, (25, 15, 16), angle)
        # Small penthouses and the parapet returns break up the roofline.
        for j in range(3):
            off = details.uniform(-0.34, 0.34)
            pt_x, pt_y, _ = v * w * off + u * d * details.uniform(-0.44, 0.44)
            h = details.uniform(0.62, 1.33)
            shell.slab(
                cx + pt_x, cy + pt_y, top + h / 2, 1.43, 1.78, h, (39, 24, 24), angle
            )
            shell.slab(
                cx + pt_x, cy + pt_y, top + h, 1.49, 1.81, 0.065, (131, 103, 87), angle
            )

        def band(o, axis, start, end, z1, z2, col, mesh):
            a, b = o + axis * start, o + axis * end
            mesh.quad((*a[:2], z1), (*b[:2], z1), (*b[:2], z2), (*a[:2], z2), col)

        surfaces = [
            (pt - 0.025 * u, v, w),
            (pt - 0.025 * v, u, d),
            (pt + (w + 0.025) * v, u, d),
        ]
        for o, axis, width in surfaces:
            normal = -u if axis is v else (v if np.dot(o - pt, v) > 0 else -v)
            edge = o + normal * 0.037
            count = round(width / 1.12)
            dx = width / count
            for j in range(floors):
                z = GROUND + j * pitch
                band(
                    o,
                    axis,
                    -0.022,
                    width + 0.022,
                    z + 0.023,
                    z + 0.115,
                    (52, 25, 24),
                    shell,
                )
                active = rng.random() < ratio and j > 0
                lit = rng.uniform(0.82, 1.16) if active else 0.12
                if j == floors - 1:
                    lit = 1.08
                for i in range(count):
                    t = i * dx
                    k = (
                        lit * rng.uniform(0.86, 1.12)
                        if rng.random() > 0.13
                        else rng.uniform(0.03, 0.24)
                    )
                    tint_rgb = (255, 244, rng.randrange(168, 222))
                    if k < 0.25:
                        tint_rgb = (119, 65, 58)
                    col = tint(tint_rgb, k * min(1.0, 0.02 + 0.224 * j))
                    if j <= 1:
                        col = tint((107, 16, 19), 0.5 * k)
                    lo = z + pitch * 0.29
                    hi = z + pitch * 0.81
                    # Dark mullions, illuminated ceiling and roller blinds.
                    shade = tint(col, rng.uniform(0.72, 0.95))
                    band(
                        o,
                        axis,
                        t + 0.028,
                        t + dx - 0.028,
                        lo,
                        hi,
                        [shade, shade, col, col],
                        windows,
                    )
                    # Small, irregular silhouettes along the inside ledge.
                    if k > 0.4 and (i + 2 * j) % 5 == 0:
                        band(
                            edge,
                            axis,
                            t + dx * 0.17,
                            t + dx * 0.63,
                            lo,
                            lo + 0.21,
                            tint(col, 0.19),
                            shell,
                        )
                    if k > 0.38 and details.random() < 0.24:
                        blind = details.uniform(0.12, 0.48) * pitch
                        band(
                            edge,
                            axis,
                            t + 0.028,
                            t + dx - 0.028,
                            hi - blind,
                            hi,
                            tint(col, details.uniform(0.42, 0.83)),
                            shell,
                        )
                    if k > 0.4 and rng.random() < 0.36:
                        band(
                            o,
                            axis,
                            t + 0.055,
                            t + dx - 0.06,
                            hi + 0.012,
                            hi + 0.058,
                            tint(col, 1.6),
                            windows,
                        )
        if floors > 10:
            shell.pole((cx, cy, top), (cx, cy, top + 2.6), 0.077, 0.032, (111, 73, 55))
            windows.front(cx, cy, top + 2.6, 0.126, 0.094, (255, 90, 54))

    # Raised skyline rises in layers. Large bright storeys in front, thin
    # ribbons of light in the far towers and a shadowed central recess.
    for data in [
        (-33, 20, 0.14, 18, 8, 7, 1.64, 0.55),
        (-11, 21, -0.08, 10, 7, 5, 1.7, 0.63),
        (-1.9, 19.5, 0.20, 11, 8, 6, 1.49, 0.73),
        (10, 22, 0.31, 18, 8, 8, 1.58, 0.72),
        (-25, 33, -0.26, 14, 9, 13, 1.44, 0.78),
        (-12, 33, 0.28, 10, 9, 12, 1.4, 0.74),
        (1.1, 32, 0.48, 15.5, 11, 13, 1.48, 0.93),
        (16, 39, -0.16, 14, 11, 11, 1.49, 0.78),
        (-41, 17.5, -0.48, 12, 12, 10, 1.6, 0.78),
        (27, 13, 0.4, 14, 12, 10, 1.68, 0.7),
    ]:
        x, y, a, w, d, floors, pitch, ratio = data
        tower(x + 2.7, y, a, w, d, floors, pitch + (1.14 if y < 30 else 0.65), ratio)
    yield shell
    yield windows


def outskirts(rng):
    """Successive, cheaper rows of offices visible along either shoulder."""
    walls = Batch("Дальние кварталы • силуэты")
    lights = Batch("Дальние кварталы • окна", 107)

    def block(side, x, y, w, d, floors):
        cx = side * (x + w / 2)
        cy = y + d / 2
        roof = GROUND + floors * 2.85
        walls.slab(cx, cy, (GROUND + roof) / 2, w, d, roof - GROUND, (24, 13, 16))
        walls.slab(cx, cy, roof, w + 0.3, d + 0.3, 0.24, (48, 24, 24))
        walls.slab(cx, cy, roof + 0.72, w * 0.6, d * 0.55, 1.44, (26, 15, 17))
        # Two visible facades. Omit blinds, interiors and unlit panes.
        for end, length in [(True, d), (False, w)]:
            for floor in range(1, floors):
                if rng.random() < 0.31:
                    continue
                z = GROUND + 2.85 * floor + 0.76
                color = tint((237, 211, 170), rng.uniform(0.38, 1) * min(1, floor / 4))
                bays = round(length / 1.65)
                for i in range(bays):
                    if rng.random() < 0.22:
                        continue
                    a, b = i * length / bays + 0.08, (i + 1) * length / bays - 0.08
                    if end:
                        u = v = side * (x - 0.14)
                        l, r = y + a, y + b
                    else:
                        u, v = side * (x + a), side * (x + b)
                        l = r = y - 0.14
                    lights.quad(
                        (u, l, z),
                        (v, r, z),
                        (v, r, z + 1.39),
                        (u, l, z + 1.39),
                        tint(color, rng.uniform(0.78, 1.12)),
                    )

    for side in (-1, 1):
        # The first corner hides the entire road cross-section beyond the
        # bend, even from the far edge of the opposite pane.
        block(side, 45, 13, 14, 15, rng.randint(6, 9))
        block(side, 62, 19, 14, 18, rng.randint(8, 11))
        block(side, 80, 33, 17, 15, rng.randint(5, 9))
        block(side, 86, -2, 12, 6, rng.randint(6, 10))
        block(side, 103, 1, 14, 14, rng.randint(10, 14))
        block(side, 121, 3, 12, 21, rng.randint(7, 11))

    # Overlapping silhouettes form a continuous skyline. The last row
    # extends past both tangents to the wall, including the side panes.
    for i in range(-13, 14):
        a = i * pi / 26
        radius = rng.uniform(154, 164)
        h = rng.uniform(19, 58)
        walls.slab(
            radius * sin(a),
            radius * cos(a),
            GROUND + h / 2 - 0.15,
            22,
            16,
            h + 0.3,
            (13, 7, 11),
            -a,
        )
    yield walls
    yield lights


def sky(rng):
    sky = Batch("Ночь • небосвод")
    stars = Batch("Ночь • звёзды", 108)

    def point(a, h):
        return Vector((cos(h) * sin(a), cos(h) * cos(a), sin(h)))

    for i in range(-20, 20):
        for j in range(-1, 10):
            corners = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            coords = [point(a * 0.08, h * pi / 20) * SKY_RADIUS for a, h in corners]
            sky.quad(
                *coords,
                [
                    tint((46, 13, 16), 0.20 + 0.80 * exp(-2.2 * abs(p.z) / SKY_RADIUS))
                    for p in coords
                ],
            )
    for i in range(1760):
        a, h = rng.uniform(-1.57, 1.57), rng.uniform(0.06, 1.45)
        rad = (0.061 + rng.random() ** 3 * 0.173) * (SKY_RADIUS - 7) / 58
        p = point(a, h) * (SKY_RADIUS - 7)
        u = point(a + pi / 2, 0) * rad
        v = point(a, h + pi / 2) * rad
        col = tint((255, 235, rng.randrange(189, 255)), rng.uniform(0.53, 1.12))
        stars.quad(p - u - v, p + u - v, p + u + v, p - u + v, col)
    yield sky
    yield stars


def grove(rng):
    # Dense layered sprays built from actual overlapping, folded leaves.
    trunks = Batch("Обочина • стволы и развилки")
    palm = Batch("Обочина • пальма")
    leaves = Batch("Обочина • кроны и подлесок", 110)
    up = Vector((0, 0, 1))
    rand = rng.uniform

    def horizontal(angle):
        return Vector((cos(angle), sin(angle), 0))

    def spray(center, r, light, count):
        # Branches radiate from a node. Their finer leaves are cut from
        # the same procedural twig mask at different scales and angles.
        for i in range(count):
            angle = i * 2.39996
            z = rand(-0.85, 0.94)
            axis = horizontal(angle)
            side = horizontal(angle + pi / 2)
            offset = axis * sqrt(1 - z * z) + up * (z * 0.81)
            tip = center + offset * r * rand(0.88, 1.49)
            w = (
                (side * rand(-1, 1) + up * rand(-1, 1)).normalized()
                * r
                * rand(0.33, 0.56)
            )
            l = light * (0.73 - 0.33 * offset.y + 0.13 * z) * rand(0.36, 1.19)
            bright = tint((207, rand(7, 28), rand(12, 34)), l)
            dark = tint((48, 3, 11), l)
            leaves.quad(
                center - w,
                center + w,
                tip + w,
                tip - w,
                [dark, tint(dark, 1.5), bright, tint(bright, 1.09)],
            )

    def tree(x, y, height, width, lit, detail):
        base = Vector((x, y + bend(x), GROUND - 0.14 + min((y - 10) * 0.132, 1.5)))
        top = base + Vector((rand(-0.42, 0.42), rand(-0.32, 0.32), height + 0.26))
        bark = tint((201, 51, 43), lit)
        trunks.pole(base, top, 0.017 * height, 0.028, bark, 8)
        for k in range(detail):
            f = (k + 0.5) / detail
            t = 0.27 + 0.70 * f
            start = base.lerp(top, t)
            axis = horizontal(k * 2.4 + x)
            length = width * (0.36 + 0.65 * sin(pi * f) ** 0.5) * rand(0.72, 1.19)
            elbow = start + axis * 0.4 * length + up * height * 0.098
            end = elbow + axis * length * 0.64 + up * height * rand(-0.067, 0.079)
            trunks.pole(start, elbow, 0.054, 0.034, bark, 4)
            trunks.pole(elbow, end, 0.035, 0.012, bark, 4)
            lum = lit * (0.9 - 0.48 * axis.y) * rand(0.58, 1.16)
            spray(end, width * rand(0.38, 0.65), lum, 12 if detail > 12 else 6)
            if detail > 12:
                spray(elbow, width * rand(0.34, 0.51), lum * 0.58, 9)
        spray(top, width * 0.7, lit, 18)

    for x, y, h, w, k in [
        (-22, 13, 11, 3, 1),
        (-15, 15, 12, 2.4, 0.75),
        (-10, 12, 7, 2.6, 0.9),
        (-7, 16, 11, 2.8, 0.53),
        (-4.7, 11.8, 6.25, 1.63, 1.24),
        (-2.35, 15, 3.55, 1.35, 0.67),
        (0.65, 17, 3.44, 2.1, 0.38),
        (3.32, 13.3, 5.26, 1.52, 1.10),
        (6.6, 12, 7.65, 2.18, 1.36),
        (9, 17, 10.4, 3.8, 0.85),
        (14, 13, 10, 3.2, 1.09),
        (21, 15, 13, 3.3, 0.86),
    ]:
        # Keep each crown below the observation floor, even on the embankment.
        height = min(h + 1.86, 8.74 - 0.8 * w - 0.115 * (y - 10))
        tree(x + 1.6, y, height, w, k * 1.12, 26 if abs(x) < 10 else 16)

    # A small palm immediately left of the bend sign. Split the tapering
    # arch of each frond into drooping leaflets with individual highlights.
    base = Vector((-0.14, 10.57, GROUND))
    crown = base + Vector((-0.20, 0.15, 4.7))
    trunks.pole(base, crown, 0.133, 0.071, (229, 63, 59), 10)
    for i in range(21):
        a = 2.4 * i
        axis = horizontal(a)
        side = horizontal(a + pi / 2)
        length = rand(1.17, 1.75)
        rise = rand(0.2, 1.0)
        old = crown
        for j in range(1, 13):
            t = j / 12
            p = (
                crown
                + axis * length * t
                + up * (3.25 * rise * t - 3.98 * t * t * rise - 0.46 * t)
            )
            for s in (-1, 1):
                leaf = p + (
                    axis * 0.38 + side * s * 0.44 - up * rand(0.35, 0.76)
                ) * sin(0.3 + t * 2.68)
                col = tint((247, 26, 34), rand(0.12, 0.98) * (1.12 - 0.43 * axis.y))
                palm.quad(
                    old,
                    p,
                    leaf,
                    leaf - axis * 0.036,
                    [col, col, tint(col, 0.28), tint(col, 0.41)],
                )
            old = p
    for i in range(89):
        x = rand(-19, 19)
        y = rand(11.9, 16.3)
        spray(
            Vector((x, y, GROUND + 0.16 * (y - 10) + 0.47)),
            rand(0.4, 1.09),
            rand(0.17, 0.95),
            12,
        )
    for i in range(120):
        x = rand(-29, 29)
        y = rand(16, 19.8)
        spray(Vector((x, y, GROUND + 1.6)), rand(0.65, 1.42), rand(0.12, 0.48), 12)
    # Sparser branches along the bends keep the foreground trees unchanged.
    for side in (-1, 1):
        for i in range(12):
            x = side * (26 + 5.3 * i + rand(-0.74, 0.74))
            y = rand(11.25, 12.35)
            tree(
                x,
                y,
                rand(4.2, 5.5),
                rand(1.7, 2.36),
                rand(0.62, 1.2),
                11 if i < 5 else 6,
            )
    yield palm
    yield trunks
    yield leaves


def twig_mask():
    # A single branching spray for the tips of the modelled boughs.
    # Rasterise leaf ellipses into a small, tile-independent opacity map
    # so the phone does not have to draw each leaflet as its own mesh.
    rng = Random(471)
    size = 256
    mask = np.zeros((size, size), dtype="f")

    def stroke(x, y, a, length, width):
        tx, ty = x + length * sin(a), y + length * cos(a)
        i, j = max(0, int(min(x, tx) - width)), max(0, int(min(y, ty) - width))
        patch = mask[
            j : max(0, int(max(y, ty) + width + 1)),
            i : max(0, int(max(x, tx) + width + 1)),
        ]
        if not patch.size:
            return
        v, u = np.ogrid[: patch.shape[0], : patch.shape[1]]
        u, v = u + i - (tx + x) / 2, v + j - (ty + y) / 2
        dist = ((u * sin(a) + v * cos(a)) / (length * 0.55)) ** 2 + (
            (u * cos(a) - v * sin(a)) / width
        ) ** 2
        np.maximum(patch, np.clip((1.0 - dist) * 3, 0, 1), out=patch)

    stroke(128, 0, 0, 202, 2)
    for i in range(16):
        a = (-1) ** i * (1.17 - 0.037 * i)
        x, y = 128, 22 + 8.8 * i
        length = rng.uniform(63, 104) * (1 - 0.018 * i)
        stroke(x, y, a, length, 1.7)
        for j in range(16):
            t = (j + 1) / 16
            b = a + (-1) ** j * rng.uniform(0.39, 1.19)
            u, v = x + t * length * sin(a), y + t * length * cos(a)
            stroke(u, v, b, rng.uniform(9, 24), rng.uniform(1.7, 4.35))
    image = bpy.data.images.new("Отпечаток листвы", size, size, alpha=False)
    image.colorspace_settings.name = "Non-Color"
    rgba = np.ones((size, size, 4), dtype="f")
    rgba[:, :, :3] = mask[:, :, None]
    image.pixels.foreach_set(rgba.ravel())
    image.filepath_raw = str(Path.cwd() / "docs/art/twig.png")
    image.file_format = "PNG"
    image.save()
    return image


def material(layer):
    name = {
        105: "Красный свет",
        106: "Дорожное полотно",
        107: "Освещённые офисы",
        110: "Листва",
        108: "Звёзды",
        109: "Стекло",
        111: "Белый ПВХ",
    }[layer]
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nd, connect = mat.node_tree.nodes, mat.node_tree.links.new
    nd.clear()
    output = nd.new("ShaderNodeOutputMaterial")
    ink = nd.new("ShaderNodeVertexColor")
    ink.layer_name = "Ночной свет"
    ink.location = (-540, 120)
    source = nd.new("ShaderNodeEmission")
    source.location = (-260, 120)
    connect(ink.outputs[0], source.inputs[0])
    if layer == 109:
        source = nd.new("ShaderNodeBsdfTransparent")
        source.inputs[0].default_value = (0.99, 0.973, 0.973, 1)
        source.location = (-260, 120)
    elif layer == 110:
        branch = nd.new("ShaderNodeTexImage")
        branch.image = twig_mask()
        branch.location = (-900, 420)
        mix = nd.new("ShaderNodeMixShader")
        clear = nd.new("ShaderNodeBsdfTransparent")
        connect(branch.outputs[0], mix.inputs[0])
        connect(clear.outputs[0], mix.inputs[1])
        connect(source.outputs[0], mix.inputs[2])
        source = mix
    elif layer == 108:
        uv = nd.new("ShaderNodeTexCoord")
        distance = nd.new("ShaderNodeVectorMath")
        distance.operation = "DISTANCE"
        distance.inputs[1].default_value = (0.5, 0.5, 0)
        connect(uv.outputs["UV"], distance.inputs[0])
        ramp = nd.new("ShaderNodeMapRange")
        ramp.inputs[2].default_value = 0.5
        ramp.inputs[3].default_value = 1.35
        ramp.inputs[4].default_value = 0
        connect(distance.outputs[1], ramp.inputs[0])
        connect(ramp.outputs[0], source.inputs[1])
    connect(source.outputs[0], output.inputs[0])
    return mat


def build(scene):
    rng = Random(2097)
    collection = bpy.data.collections.new("За красным окном")
    scene.collection.children.link(collection)
    mats = {}
    city_blocks = [
        *highway(rng),
        *grove(Random(213)),
        *city(Random(41)),
        *outskirts(Random(87)),
    ]
    batches = [*frame(), *city_blocks, *sky(Random(62))]
    for batch in sorted(batches, key=lambda obj: obj.layer):
        if batch.layer not in mats:
            mats[batch.layer] = material(batch.layer)
        data = batch.mesh(
            collection, mats[batch.layer], SETBACK if batch in city_blocks else 0
        )
        if batch.layer == 110:
            assert data[:, 2].max() < Z
            print(
                "Highest foliage below eye level (m):", Z - data[:, 2].max(), flush=True
            )
        yield data
    # Red spill in physical lighting mode, for editing or Cycles renders.
    lamp = bpy.data.lights.new("Окно • красный свет", "AREA")
    lamp.size = 1.16
    lamp.energy = 60
    lamp.color = (1, 0.007, 0.012)
    obj = bpy.data.objects.new(lamp.name, lamp)
    obj.location = (X + 0.20, Y, Z)
    obj.rotation_euler.y = pi / 2
    collection.objects.link(obj)
