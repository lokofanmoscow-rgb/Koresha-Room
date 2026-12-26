"""Blender model, rig and sampled walk for the ginger kitten. Run from repo root."""

import gzip
import json
import struct
import sys
from functools import lru_cache
from math import acos, atan2, cos, exp, pi, sin, sqrt, tau
from pathlib import Path

import bpy
import numpy as np
from mathutils import Matrix, Vector

# Model in centimetres, facing -Y. One set of geometry and weights is used
# by the editable Blender rig and the WebGL player.
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"
scene.unit_settings.scale_length = 0.01
scene.render.fps = 30
scene.frame_start, scene.frame_end = 1, 120
build = Path("build")
build.mkdir(exist_ok=True)
V = Vector
C = V((0, -18.2, 33.2))
# Shared waypoints in room metres, ordered clockwise from the sofa.
route = [
    (1.22, 0.49),
    (1.36, -0.57),
    (0.92, -1.55),
    (-0.25, -1.97),
    (-1.28, -1.62),
    (-1.76, -0.57),
    (-1.52, 0.55),
    (-0.76, 1.22),
    (0.36, 1.28),
]
body = "Спина"
head = "Голова"
tail = [f"Хвост.{i:02}" for i in range(10)]
feet = []
pivots = {body: V((0, 0, 18)), head: C}
for side in [-1, 1]:
    for hind in [False, True]:
        x = side * (7.4 if hind else 6.7)
        y = 13.2 if hind else -12.3
        name = ("Задняя" if hind else "Передняя") + (".L" if side > 0 else ".R")
        roots = [V((x, y, 19)), V((x, y + (-3.4 if hind else 2.8), 11.8)), V((x, y, 3.8))]
        names = [name + "." + s for s in ("Бедро" if hind else "Плечо", "Голень", "Лапка")]
        feet.append((side, hind, names, roots))
        pivots.update(zip(names, roots))
earbones = ["Ухо.R", "Ухо.L"]
for s, b in zip([-1, 1], earbones):
    pivots[b] = C + V((s * 10, -3, 10))


def bez(points, t):
    P = [V(p) for p in points]
    while len(P) > 1:
        P = [a.lerp(b, t) for a, b in zip(P, P[1:])]
    return P[0]


def tail_at(t):
    return bez([(0, 17, 17), (0, 32, 14), (-1, 37, 29), (2, 36, 45), (12, 34, 40), (11, 32, 33)], t)


for i, b in enumerate(tail):
    pivots[b] = tail_at(i / 10)
bones = list(pivots)
FUR, INK, EYE, LIGHT, FABRIC, NOSE = range(6)
mats = []
for title, rough in zip(
    ["Шёрстка", "Контур", "Глаза • янтарь", "Блики", "Слюнявчик", "Носик"],
    [0.82, 0.68, 0.21, 0.23, 0.88, 0.4],
):
    mat = bpy.data.materials.new(title)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bs = nodes.get("Principled BSDF")
    bs.inputs["Roughness"].default_value = rough
    bs.inputs["Specular IOR Level"].default_value = 0.22 if rough > 0.5 else 0.36
    col = nodes.new("ShaderNodeVertexColor")
    col.layer_name = "Окрас"
    col.location = (-480, 120)
    mat.node_tree.links.new(col.outputs["Color"], bs.inputs["Base Color"])
    if rough > 0.7:
        bs.inputs["Sheen Weight"].default_value = 0.16
    if title == "Блики":
        bs.inputs["Emission Color"].default_value = (1, 0.945, 0.88, 1)
        bs.inputs["Emission Strength"].default_value = 0.8
    mats.append(mat)


def clip(t):
    return min(1, max(0, t))


def smooth(a, b, t):
    f = clip((t - a) / (b - a))
    return f * f * (3 - 2 * f)


def gauss(t):
    return exp(-t * t)


@lru_cache(None)
def rgb(code):
    return V([k / 255 for k in bytes.fromhex(code)])


def blend(col, other, k):
    return col.lerp(rgb(other), clip(k))


def sp(v, a):
    return abs(v) ** a if v >= 0 else -(abs(v) ** a)


def weights(b, d=None, f=0):
    return (bones.index(b), bones.index(d or b), clip(f))


# Each patch has a parametric point, paint, binding and optional blink target.
pieces = {}
piece = None


def part(title):
    global piece
    piece = pieces.setdefault(title, ([], [], [], [], [], []))


def patch(uCount, vCount, fn, col, bind, kind=FUR, loop=True, reverse=False, blink=None):
    verts, colors, skin, tris, kinds, shut = piece
    first = len(verts)
    stride = uCount if loop else uCount + 1
    skin0 = weights(bind) if isinstance(bind, str) else None
    col0 = rgb(col) if isinstance(col, str) else None
    for j in range(vCount + 1):
        v = j / vCount
        for i in range(stride):
            u = i / uCount
            p = V(fn(u, v))
            verts.append(p)
            colors.append(col0 if col0 is not None else col(p, u, v))
            skin.append(skin0 if skin0 is not None else bind(p, u, v))
            shut.append(V(blink(u, v)) - p if blink else V((0, 0, 0)))
            if i >= uCount or j >= vCount:
                continue
            a = first + j * stride + i
            b = first + j * stride + (i + 1) % stride
            c, d = b + stride, a + stride
            tris.extend([(a, d, c), (c, b, a)] if reverse else [(a, b, c), (c, d, a)])
            kinds.extend([kind, kind])


def oval(center, r, col, bind, kind=FUR, m=24, n=14, e=1, tilt=0):
    def fn(u, v):
        lat = (v - 0.5) * (pi - 0.0004)
        x = r[0] * sp(cos(lat) * sin(tau * u), e)
        y = -r[1] * sp(cos(lat) * cos(tau * u), e)
        z = r[2] * sp(sin(lat), e)
        return V(center) + V((x * cos(tilt) - z * sin(tilt), y, z * cos(tilt) + x * sin(tilt)))

    patch(m, n, fn, col, bind, kind)


def tube(fn, r, col, bind, kind=INK, m=8, n=18, axis=(0, -1, 0), blink=None):
    def skin(curve):
        @lru_cache(None)
        def ring(t):
            pos = V(curve(t))
            tangent = (V(curve(min(t + 0.001, 1))) - V(curve(max(t - 0.001, 0)))).normalized()
            a = tangent.cross(V(axis)).normalized()
            b = tangent.cross(a)
            radius = r(t) if callable(r) else r
            return pos, a * radius, b * radius

        def coord(u, v):
            p, a, b = ring(v)
            return p + a * cos(tau * u) + b * sin(tau * u)

        return coord

    patch(m, n, skin(fn), col, bind, kind, blink=skin(blink) if blink else None)


# Chin and cheeks are part of the continuous cranium, so the mouth, eyes and
# stripes follow its curvature even in profile.
def dome(z):
    h = (max(0.000001, 1 - abs(z / 13.65) ** 2.4)) ** (1 / 2.4)
    return (17.15 - 0.072 * z + gauss((z + 6.6) / 3.7)) * h, 13.2 * h


def profile(x, z):
    w, d = dome(z)
    rho = max(0, 1 - abs(x / w) ** 2.36) ** (1 / 2.36)
    pad = 1.5 * gauss((abs(x) - 2.5) / 4.3) * gauss((z + 7.35) / 2.9)
    cheek = 1.08 * gauss((abs(x) - 11.1) / 5.7) * gauss((z + 6.7) / 3.35)
    return -(d + pad + cheek + 0.37 * gauss(x / 2.9) * gauss((z + 4.4) / 2.5)) * rho


def face(x, z, d=0):
    return C + V((x, profile(x, z) - d, z))


def skull(u, v):
    z = 13.65 * sin((v - 0.5) * (pi - 0.0005))
    w, d = dome(z)
    a = tau * u
    x = w * sp(sin(a), 0.89)
    return face(x, z) if cos(a) > 0 else C + V((x, -d * sp(cos(a), 0.89), z))


def paint_head(p, u, v):
    x, y, z = p - C
    x = abs(x)
    w = sin(1.7 * x - 0.21 * z) + 0.27 * sin(4 * x - 1.6 * z)
    front = smooth(2, -5, y)
    base = blend(rgb("ffb55e"), "e9813a", 0.48 + 0.38 * sin(0.16 * z) + 0.07 * w)
    base = blend(base, "ffcf87", 0.6 * gauss((z - 10) / 4.4))
    # Three tapered tabby bars, a faint central blaze and temple stripes.
    for center, lo, width in [(0, 2.1, 1.58), (4.25, 4.4, 1.22), (8.2, 7.3, 1.14)]:
        bend = center * (0.73 + 0.021 * z) + 0.095 * w
        a = gauss((x - bend) / (width * (0.32 + 0.68 * smooth(lo, 11, z))))
        base = blend(base, "c4582c", a * 0.87 * smooth(lo - 1.3, lo + 2, z))
    base = blend(base, "ffdb94", 0.42 * gauss((x - 2.1) / 0.85) * smooth(0.7, 8, z))
    for k in range(3):
        q = y + 5.3
        band = z - 3.85 + 3.45 * k + 0.22 * q - 0.046 * q * q + 0.12 * sin(2 * y)
        base = blend(
            base, "c9562a", 0.57 * gauss(band / 0.96) * gauss((y - 1.1) / 7) * smooth(9, 15, x)
        )
    white = -4.92 - 0.18 * x + 0.017 * x * x + 0.23 * sin(x * 0.53)
    cream = smooth(white + 1.15, white - 1.65, z) * front
    cream = max(cream, smooth(-8.1, -13, z))
    base = blend(base, "ffebc5", cream)
    base = blend(base, "fff6df", front * 0.92 * gauss((x - 3.2) / 5.4) * gauss((z + 6.9) / 2.5))
    # Butter-coloured fur above the eyelids.
    base = blend(base, "ffe4ac", front * 0.96 * gauss((x - 9.15) / 5.55) * gauss((z - 2.2) / 2.3))
    base = blend(base, "b55532", front * 0.47 * gauss((x - 8.6) / 4.5) * gauss((z + 1) / 4.15))
    p = (x - 14.9) / 5.05
    cheek = (z + 6.72 - 0.33 * (x - 13.4)) / 2.59
    base = blend(base, "ff9850", 0.93 * smooth(1.36, 0.62, p * p + cheek * cheek) * front)
    base = blend(
        base, "ff8f78", front * 0.53 * gauss((x - 12.65) / 2.37) * gauss((z + 6.35) / 1.34)
    )
    return base


part("Мордочка • мандариновый табби")
patch(152, 92, skull, paint_head, head)


def stroke(points, thick, c, offset=0.17, kind=INK, bone=head):
    def line(t):
        x, z = bez(points, t)
        return face(x, z, offset)

    tube(line, lambda v: thick * (0.05 + 0.95 * sin(pi * v) ** 0.36), c, bone, kind)


# Small folded ears have a padded root, curved flap, pink underside and edging.
for s, b in zip([-1, 1], earbones):
    part("Сложенное ухо " + b[-1])
    oval(C + V((s * 11.05, -2.95, 8.48)), (5.0, 4.45, 2.74), "e97f3c", b, tilt=-s * 0.48, m=32)

    def fold(u, v, s=s):
        a = tau * u
        base = bez(
            [
                (8.15, -3.9, 11.02),
                (11.83, -5.7, 13.8),
                (15.9, -6.7, 10.05),
                (17.4, -7.55, 7.14),
                (18.0, -8.7, 5.22),
            ],
            v,
        )
        fat = 0.015 + sin(pi * v) ** 0.69 * (1.22 - 0.61 * v)
        spread = 2.95 * fat * sp(cos(a), 0.76)
        depth = 2.89 * fat * sp(sin(a), 0.75)
        return C + V(
            (
                s * (base.x + spread * (0.1 + 0.75 * v)),
                base.y + depth,
                base.z + spread * (1 - 0.54 * v),
            )
        )

    def coat(p, u, v):
        return blend(
            blend(rgb("fca34e"), "ffd388", 0.76 * smooth(-0.04, 0.94, cos(tau * u))),
            "ed8474",
            smooth(-0.1, -0.77, cos(tau * u)) * 0.97,
        )

    patch(36, 30, fold, coat, b, reverse=s > 0)
    tube(
        lambda t: fold(0.65, 0.16 + 0.81 * t),
        lambda t: 0.07 + 0.24 * sin(t * pi) ** 0.65,
        "ffcb87",
        b,
        FUR,
    )
    tube(
        lambda t: fold(0.601, 0.21 + 0.75 * t),
        lambda t: 0.018 + 0.084 * sin(t * pi) ** 0.48,
        "ac5036",
        b,
    )

# A convex almond with hand-painted iris, pupil, reflections and dark liner.
# All layers close onto the same lash line in a blink shape key.
for s in [-1, 1]:
    part("Глаз и веки " + ("L" if s > 0 else "R"))

    def eye_coords(t, f):
        m = max(0.00001, 1 - t * t)
        bottom = -1.52 - 3.63 * m**0.59 + 0.79 * t
        top = -1.52 + 3.88 * m**0.55 + 0.79 * t
        closed = -1.75 + 1.5 * m + 0.55 * t
        return s * (8.08 + 4.56 * t), bottom + (top - bottom) * f, closed, m

    def eyeball(u, v, shut=False):
        t = -cos(pi * (0.999 * u + 0.0005))
        x, z, lid, m = eye_coords(t, v)
        if shut:
            return face(x, lid + 0.035 * (v - 0.5), 0.17)
        return face(x, z, 0.17 + 1.39 * m**0.64 * sin(pi * v) ** 0.76)

    def iris(p, u, v):
        x, _, z = p - C
        t = (x - s * 8.08) / 4.56
        h = (z + 1.25) / 3.92
        r = sqrt((t + 0.062 * s) ** 2 + (h * 0.83) ** 2)
        col = blend(rgb("ffcc40"), "a64d19", 0.88 * smooth(-0.36, 0.52, h))
        col = blend(col, "fff693", 0.89 * smooth(0.0, -0.65, h))
        col = blend(col, "ffec9a", 0.29 * max(0, sin(49 * atan2(h, t))) * smooth(0.8, 0.94, r))
        pupil = blend(rgb("21112f"), "542451", 0.82 * smooth(0.16, -0.95, h))
        pupil = blend(pupil, "98508c", 0.55 * gauss((t - 0.05) / 0.49) * gauss((h + 0.62) / 0.21))
        col = col.lerp(pupil, smooth(0.78, 0.718, r))
        col = blend(
            col,
            "201125",
            max(smooth(0.90, 1, abs(t)), smooth(0.87, 0.982, v), smooth(0.1, 0.014, v)),
        )
        return col

    def eyegrid(u, v):
        return eyeball(u, v, True)

    patch(66, 40, eyeball, iris, head, EYE, False, s < 0, eyegrid)

    def edge(t, upper, shut=False, rise=0):
        x, z, lid, m = eye_coords(2 * t - 1, upper)
        return face(x, (lid if shut else z) + rise, 0.245)

    for upper in [0, 1]:
        tube(
            lambda t: edge(t, upper),
            lambda t: (0.245 if upper else 0.126) * (0.25 + 0.75 * sin(t * pi) ** 0.45),
            "2a1230",
            head,
            INK,
            n=42,
            blink=lambda t: edge(t, upper, True),
        )

    # Cream swoop over the eye, inked tip and auburn brow.
    def lid_edge(t, shut=False):
        x, z, line, m = eye_coords(2 * t - 1, 1)
        return face(
            x + s * 1.15 * t**5,
            (line if shut else z) + 0.48 + 0.26 * sin(t * pi) + 0.87 * t**9,
            0.22,
        )

    tube(
        lid_edge,
        lambda t: 0.035 + 0.67 * sin(t * pi) ** 0.64,
        "ffeac2",
        head,
        FUR,
        m=14,
        n=42,
        blink=lambda t: lid_edge(t, True),
    )

    def wing(t, shut=False):
        x, z, line, m = eye_coords(0.35 + 0.65 * t, 1)
        return face(x + s * 1.45 * t**3, (line if shut else z) + 0.14 + 1.15 * t**6, 0.43)

    tube(wing, lambda t: 0.23 * (1 - t**4) + 0.04, "271030", head, blink=lambda t: wing(t, True))
    stroke([(s * 5.44, 4.37), (s * 7.12, 5.48), (s * 9.41, 5.07)], 0.32, "8d4229")
    # Raised glints travel with the lids.
    for dx, dz, r, c in [(-1.5, 1.04, 0.78, "fffef4"), (1.76, -1.34, 0.235, "ffe3f4")]:

        def highlight(u, v, shut=False):
            off = V((sin(tau * u) * sin(v * pi), -cos(tau * u) * sin(v * pi), -cos(pi * v)))
            t = dx * s / 4.56
            x, low, lid, m = eye_coords(t, 0)
            k = (dz - 1.25 - low) / (7.51 * m**0.57)
            return (
                eyeball(acos(-t) / pi, k) + off * r if not shut else face(x, lid, -0.7) + off * 0.01
            )

        patch(20, 12, highlight, c, head, LIGHT, blink=lambda u, v: highlight(u, v, True))
    part("Улыбка и щёчки")
    stroke(
        [(0, -7.99), (s * 1.6, -9.6), (s * 3.58, -9.0), (s * 4.48, -7.93)], 0.167, "6c302d", 0.18
    )
    oval(face(s * 4.44, -7.98, 0.2), (0.235, 0.16, 0.19), "773837", head, INK, m=12, n=8)
    for j in range(3):
        x = s * (5.68 + j * 0.52)
        oval(
            face(x, -7.46 + 0.38 * (j % 2), 0.12), (0.115, 0.093, 0.092), "d4885b", head, INK, 10, 6
        )
    for j in [0, 1]:
        stroke(
            [
                (s * 10.83, -6.72 - 0.49 * j),
                (s * 12.69, -6.0 - 0.52 * j),
                (s * 14.36, -5.7 - 0.64 * j),
            ],
            0.084,
            "ffe0ac",
            0.12,
        )

        def whisk(t):
            p = face(s * (7 + j * 0.5), -7.33 - 0.58 * j, 0.16)
            return p + V((s * (12.8 - j) * t, -0.7 * t + 2.6 * t * t, t * (1.9 - j * 1.5) - t * t))

        tube(whisk, lambda t: 0.057 * (1.01 - t * t), "fff0d4", head, m=6, n=16)
part("Носик сердечком")
stroke([(0, -6.66), (0, -7.55), (0, -8.12)], 0.147, "733135", 0.21)
stroke([(-1.52, -10.07), (0.06, -10.86), (1.54, -10.0)], 0.105, "cd855b", 0.12)


def heart(u, v):
    a = tau * u
    t = sin(v * pi) ** 0.83
    x = 1.35 * sin(a) ** 3 * t
    z = -6.66 + 0.061 * (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)) * t
    return face(x, z, 0.26 - 0.68 * cos(v * pi))


patch(
    42,
    16,
    heart,
    lambda p, u, v: blend(rgb("a53744"), "ff8694", smooth(0.47, 0.78, v)),
    head,
    NOSE,
    reverse=True,
)
oval(face(-0.48, -6.34, 0.918), (0.27, 0.071, 0.104), "ffc9c6", head, NOSE, 16, 9, tilt=0.2)

part("Туловище • плюшевая шерсть")


def tabby(p, u, v):
    x, y, z = p
    c = blend(rgb("f79843"), "ffd787", 0.41 + 0.36 * sin(y * 0.47 + z * 0.15))
    for j in [-2, -1, 0, 1, 2]:
        stripe = y - 7.15 * j - 1.6 * sin(0.27 * x + 0.08 * y) - 0.16 * sin(z * 1.6)
        c = blend(c, "c95c21", smooth(13 + 2 * cos(j * 2.7), 25, z) * 0.74 * gauss(stripe / 2.1))
    c = blend(c, "fff0c8", max(smooth(16, 9, z), smooth(-12, -19.5, y)))
    c = blend(c, "9d432b", smooth(-3, -18, y) * smooth(16, 27, z) * 0.5)
    return c


# Form the chest and shoulders as a single skin with the torso. The
# breast recedes under the chin and supports the sides of the cloth.
def chest_profile(x, z):
    return abs(x / 12.35) ** 2.45 + abs((z - 19.5) / 11.9) ** 2.45


def chest_center(z):
    return -13.9 + 4.35 * smooth(19, 25, z)


def torso(u, v):
    lat = (v - 0.5) * (pi - 0.0004)
    dx, dy, dz = sin(tau * u) * cos(lat), -cos(tau * u) * cos(lat), sin(lat)
    # Intersect radial rays with a smooth union of the two rounded volumes.
    lo, hi = 0, 34
    for _ in range(17):
        r = (lo + hi) / 2
        x, y, z = r * dx, -6.5 + r * dy, 18.3 + r * dz
        side = abs(x / 13.1) ** (2 / .9) + abs(y / 23.1) ** (2 / .9) + abs((z - 18.3) / 12.5) ** (2 / .9)
        chest = chest_profile(x,z) + abs((y-chest_center(z))/12.75) ** 2.45
        surface = min(side,chest) - max(.46 - abs(side-chest),0)**2 / (4*.46)
        if surface > 1:
            hi = r
        else:
            lo = r
    return V((x,y,z))


patch(104,64,torso,tabby,body)


# Rounded, continuous shoulder-to-ankle sleeves. Rings deform with two
# adjacent bones, keeping the wrist and knee silhouettes smooth.
for side, hind, names, roots in feet:
    part(names[2])
    x, y, _ = roots[2]

    def points(u, v):
        phase = v * pi
        elev = 2.15 + 24.5 * (1 - cos(phase)) * 0.5
        a = tau * u
        width = 4.25 + (2.2 if hind else 1.4) * smooth(5, 15, elev)
        depth = width * (1.33 if hind else 1.09)
        fade = 0.002 + sin(phase) ** 0.56
        drift = (1.28 if hind else -0.66) * sin(phase * 1.1)
        return V(
            (
                x + side * 0.56 * fade + sin(a) * width * fade,
                y + drift - cos(a) * depth * fade,
                elev,
            )
        )

    def skin(p, u, v):
        z = p.z
        if z > 15:
            return weights(names[0], body, smooth(15, 23, z))
        if z > 7:
            return weights(names[1], names[0], smooth(7, 15, z))
        return weights(names[2], names[1], smooth(3.2, 7, z))

    def legcoat(p, u, v):
        x1, y1, z = p
        d = z + sin(u * tau * 2.0 + 0.2) + 0.18 * sin(u * 61)
        k = gauss((d - 11) / 0.9) + gauss((d - 14.56) / 1.4) + gauss((d - 18.66) / 1.2)
        c = blend(rgb("ffa54c"), "c96220", k * (0.4 + 0.3 * sin(u * tau) * side))
        c = blend(c, "fff0c9", smooth(7.44, 4.27, d))
        return c * (0.84 + 0.16 * smooth(0, 7.3, z)) * (0.96 + 0.04 * side * sin(u * tau))

    patch(40, 39, points, legcoat, skin)
    foot = names[2]

    def pawcoat(p, u, v):
        return blend(rgb("ffe7bb"), "dca278", 0.65 * smooth(2.2, 0.0, p.z))

    oval((x, y - 0.85, 2.86), (4.65, 5.86, 2.82), pawcoat, foot, m=30, n=16, e=0.78)
    for j in [-1, 0, 1]:
        oval(
            (x + j * 2.39, y - 4.25 + 0.64 * abs(j), 2.27),
            (1.96, 2.82, 2.23),
            pawcoat,
            foot,
            m=18,
            n=12,
            e=0.88,
        )
    for j in [-1, 1]:
        tube(
            lambda t: V((x + j * 1.25, y - 6.73 + 0.54 * t, 1.56 + t * 2.05)),
            lambda t: 0.089 * sin(pi * t) ** 0.54,
            "b87351",
            foot,
            m=7,
            n=8,
        )
    # Paw pads are visible on the swing leg.
    oval((x, y - 0.91, 0.24), (2.43, 1.93, 0.245), "d8836a", foot, NOSE, m=16, n=9)
    for j in [-1, 0, 1]:
        oval(
            (x + j * 2.38, y - 4.43 + 0.64 * abs(j), 0.25),
            (1.2, 1.32, 0.25),
            "f09a84",
            foot,
            NOSE,
            m=12,
            n=8,
        )


part("Хвост • полосатый кончик")


def tail_wrap(p, u, v):
    i = min(9, int(v * 10))
    return weights(tail[i], tail[min(9, i + 1)], v * 10 - i)


def tailcoat(p, u, v):
    c = blend(
        rgb("f99c42"), "c45b1e", smooth(-0.2, 0.8, sin(10.3 * pi * v + 0.26 * sin(tau * u))) * 0.78
    )
    return blend(c, "ffebc5", smooth(0.775, 0.823, v + 0.012 * sin(6 * tau * u)))


tube(
    tail_at,
    lambda v: (3.45 + 1.23 * sin(v * pi)) * sqrt(max(0.00001, 1 - clip((v - 0.884) / 0.116) ** 2)),
    tailcoat,
    tail_wrap,
    FUR,
    m=32,
    n=76,
    axis=(1, 0, 0),
)

# Layered scalloped bib. The curved fabric and appliqué are separate pieces.
part("Лиловый слюнявчик • крой и кант")


def cloth(x, z, off=0):
    # Follow the same cross section at the shoulders. Let the bottom
    # edge hang free instead of curving back towards the belly.
    chest = chest_center(z) - 12.75 * max(0, 1-chest_profile(x,z)) ** (1/2.45)
    panel = -27.25 + .019*x*x + .011*(z-17.5)**2 + 5.25*smooth(19,24,z)
    fit = smooth(4.5, 10.5, abs(x)) * smooth(10, 15, z)
    y = min(chest-.37, panel*(1-fit)+(chest-.53)*fit)
    return V((x,y-off,z))



def bib_edge(a):
    flounce = 1 + 0.031 * cos(18 * a)
    return 10.36 * sin(a) * flounce, 16.9 - 8.66 * cos(a) * flounce


def bib(u, v):
    x, z = bib_edge(u * tau)
    return cloth(x * v, 16.9 + (z - 16.9) * v, 0.074 * sin(18 * u * tau) * v**6)


def weave(p, u, v):
    c = blend(rgb("c495e4"), "9163ad", smooth(0.71, 0.81, v))
    return blend(c, "ddb4ef", smooth(0.856, 0.9, v) * (0.92 + 0.08 * cos(18 * tau * u)))


patch(144, 26, bib, weave, body, FABRIC, reverse=True)
tube(lambda t: bib(t, 1), 0.213, "8c5399", body, FABRIC, n=144)
tube(lambda t: bib(t, 0.812) - V((0, 0.1, 0)), 0.114, "f7ccff", body, FABRIC, n=144)
for j in range(38):
    tube(
        lambda t: bib((j + 0.57 * t) / 38, 0.747) - V((0, 0.09, 0)),
        0.053,
        "ffe0fc",
        body,
        FABRIC,
        n=4,
        m=5,
    )
part("Аппликация • подмигивающий поросёнок")
for s in [-1, 1]:

    def pigear(u, v):
        return cloth(
            s * (2.9 + 1.02 * v + 1.28 * (1 - v) * cos(tau * u)),
            17.32 + 2.67 * v,
            0.24 + 0.19 * sin(tau * u),
        )

    patch(14, 9, pigear, "eb81ac", body, FABRIC, reverse=s > 0)


def patchpig(u, v):
    return cloth(
        sin(tau * u) * v * 4.29, 16.46 - 3.18 * v * cos(tau * u), 0.27 + 0.42 * (1 - v * v)
    )


patch(42, 10, patchpig, "ff9bbe", body, FABRIC, reverse=True)
tube(lambda t: patchpig(t, 1), 0.146, "b9537d", body, FABRIC, n=44)
oval((0, -28.06, 15.59), (1.61, 0.274, 0.945), "cb5e88", body, FABRIC, 22, 12)
oval((0, -28.172, 15.61), (1.49, 0.222, 0.766), "fa749d", body, FABRIC, 22, 12)
for s in [-1, 1]:
    oval((s * 0.58, -28.383, 15.61), (0.174, 0.113, 0.297), "922d5a", body, INK, 12, 10)
oval(cloth(-2.01, 17, 0.67), (0.272, 0.155, 0.473), "702744", body, INK, 14, 9)
tube(
    lambda t: cloth(1.48 + 1.09 * t, 16.91 + 0.31 * t + 0.09 * sin(pi * t), 0.69),
    lambda t: 0.147 * (0.2 + 0.8 * sin(pi * t) ** 0.39),
    "812d59",
    body,
    INK,
    m=8,
    n=12,
)

# The bind pose and each walk sample use one rigid transform per bone.
# Stance covers 60% of a stride. A supporting paw moves backwards exactly
# as far as the cat moves forward, with the back paw following the front.
T = Matrix.Translation


def turn(axis, a):
    return Matrix.Rotation(a, 4, axis)


def orient(p, q, r):
    return T(q) @ r @ T(-p)


def angle(v):
    return atan2(v.z, v.y)


stride = 24
samples = 32


def walk(phase):
    w = tau * phase
    bob = 0.43 * cos(2 * w + 0.42)
    sway = 0.61 * sin(w - 0.4)
    spine = orient(
        pivots[body],
        pivots[body] + V((sway, 0, bob)),
        turn("Z", 0.032 * sin(w)) @ turn("Y", 0.044 * sin(w + 0.36)),
    )
    pose = {
        body: spine,
        head: orient(
            C,
            C + V((sway * 0.65, 0, bob * 0.59)),
            turn("Z", 0.027 * sin(w))
            @ turn("X", -0.22 + 0.032 * sin(2 * w - 0.61))
            @ turn("Y", 0.045 * sin(w + 0.68)),
        ),
    }
    for b in earbones:
        pose[b] = pose[head]
    for side, hind, names, roots in feet:
        t = (phase + (0.5 if side < 0 else 0) + (0.19 if hind else 0)) % 1
        a, b, c = roots
        swing = clip((t - 0.6) / 0.4)
        lift = sin(pi * swing) ** 2
        y = (t - 0.3) * stride - stride * smooth(0, 1, swing)
        start = spine @ a
        start.y += 1.46 * y / (0.3 * stride)
        ankle = c + V((0, y, 3.55 * lift))
        delta = ankle - start
        upper = (b - a).length
        lower = (c - b).length
        step = (upper**2 - lower**2 + delta.length_squared) / (2 * delta.length)
        reach = sqrt(max(0.05, upper**2 - step**2))
        elbow = (
            start
            + delta.normalized() * step
            + V((0, -delta.z, delta.y)).normalized() * reach * (-1 if hind else 1)
        )
        for bone, i, j, newi, newj in [
            (names[0], a, b, start, elbow),
            (names[1], b, c, elbow, ankle),
        ]:
            pose[bone] = orient(i, newi, turn("X", angle(newj - newi) - angle(j - i)))
        pose[names[2]] = orient(c, ankle, turn("X", 0.42 * lift * cos(pi * swing)))
    prev = spine
    for i, b in enumerate(tail):
        joint = pivots[b]
        prev = orient(
            joint,
            prev @ joint,
            turn("Y", 0.068 * sin(w - 0.275 * i))
            @ turn("X", 0.026 * cos(w - 0.29 * i))
            @ prev.to_3x3().to_4x4(),
        )
        pose[b] = prev
    return pose


poses = [walk(i / samples) for i in range(samples)]
arm = bpy.data.armatures.new("Кошачий скелет")
rig = bpy.data.objects.new("Рыжик • цикл шага", arm)
scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
arm.display_type = "STICK"
bpy.ops.object.mode_set(mode="EDIT")
parents = {head: body, earbones[0]: head, earbones[1]: head}
for _, _, names, _ in feet:
    parents.update(zip(names, [body, *names[:-1]]))
parents.update(zip(tail, [body, *tail[:-1]]))
for name, p in pivots.items():
    b = arm.edit_bones.new(name)
    b.head = p
    b.tail = p + V((0, 0, 3))
    if name in parents:
        b.parent = arm.edit_bones[parents[name]]
bpy.ops.object.mode_set(mode="OBJECT")

packed = []
indices = []
base = 0
for title, (verts, colors, skin, tris, kinds, shut) in pieces.items():
    mesh = bpy.data.meshes.new(title)
    mesh.from_pydata(verts, [], tris)
    for mat in mats:
        mesh.materials.append(mat)
    mesh.polygons.foreach_set("material_index", np.int32(kinds))
    mesh.polygons.foreach_set("use_smooth", np.ones(len(tris), dtype=bool))
    mesh.update()
    paint = mesh.color_attributes.new(name="Окрас", type="BYTE_COLOR", domain="POINT")
    rgba = np.ones((len(verts), 4), dtype="f")
    rgba[:, :3] = np.asarray(colors)
    paint.data.foreach_set("color_srgb", rgba.ravel())
    obj = bpy.data.objects.new(title, mesh)
    scene.collection.objects.link(obj)
    obj.parent = rig
    groups = [obj.vertex_groups.new(name=n) for n in bones]
    for i, (a, b, f) in enumerate(skin):
        if f < 1:
            groups[a].add([i], 1 - f, "REPLACE")
        if f > 0:
            groups[b].add([i], f, "REPLACE")
    mod = obj.modifiers.new("Походка", "ARMATURE")
    mod.object = rig
    norms = np.zeros((len(verts), 3), dtype="f")
    mesh.vertices.foreach_get("normal", norms.ravel())
    if title.startswith("Глаз"):
        obj.shape_key_add(name="Открыт")
        blink = obj.shape_key_add(name="Веки")
        blink.data.foreach_set("co", np.float32(np.array(verts) + np.array(shut)).ravel())
        wink = [(28, 0), (32, 1), (38, 1), (43, 0)] if title.endswith("L") else []
        for frame, value in [(1, 0), *wink, (90, 0), (93, 1), (94, 1), (98, 0), (121, 0)]:
            blink.value = value
            blink.keyframe_insert("value", frame=frame)
    kind = np.zeros(len(verts), dtype="u1")
    kind[np.asarray(tris)] = np.asarray(kinds)[:, None]
    packed.append(np.column_stack((verts, norms, rgba[:, :3], kind, skin, shut)))
    indices.append(np.array(tris) + base)
    base += len(verts)
    print(title, len(verts), flush=True)


def keyframe(frame):
    pose = walk((frame - 1) / 30)
    for n in bones:
        matrix = pose[n]
        if n in parents:
            matrix = pose[parents[n]].inverted() @ matrix
        rest = arm.bones[n].matrix_local
        b = rig.pose.bones[n]
        b.matrix_basis = rest.inverted() @ matrix @ rest
        b.keyframe_insert("location", frame=frame)
        b.keyframe_insert("rotation_quaternion", frame=frame)


for frame in range(1, 122):
    keyframe(frame)
rig.animation_data.action.name = "Мягкий шаг"
scene.frame_set(1)
bpy.context.view_layer.update()
for b in bones:
    diff = rig.pose.bones[b].matrix @ arm.bones[b].matrix_local.inverted() - poses[0][b]
    assert max(abs(j) for row in diff for j in row) < 0.0003, b

# Compact planar attributes. Matrices and both blink targets come from the
# same steps as the editable armature and shape keys in the blend file.
vtx = np.vstack(packed)
tri = np.vstack(indices)
header = json.dumps(
    dict(
        vertices=base,
        faces=len(tri),
        bones=len(bones),
        samples=samples,
        stride=stride,
        route=route,
        head=list(C),
        paws=[[bones.index(n[2]), *r[2]] for _, _, n, r in feet],
        tail=bones.index(tail[0]),
        ears=[bones.index(n) for n in earbones],
    )
).encode()
with open("docs/cat.bin", "wb") as file, gzip.GzipFile(fileobj=file, mode="wb", mtime=0) as f:
    f.write(struct.pack("<I", len(header)))
    f.write(header)
    f.write(np.asarray([[list(m[b].transposed()) for b in bones] for m in poses], "<f4").tobytes())
    for lo, hi, scale, dtype in [
        (0, 3, 640, "<i2"),
        (3, 6, 127, "i1"),
        (6, 9, 255, "u1"),
        (9, 12, 1, "u1"),
        (12, 13, 255, "u1"),
        (13, 16, 1200, "<i2"),
    ]:
        a = np.rint(vtx[:, lo:hi] * scale).astype(dtype).T.copy()
        a[:, 1:] -= a[:, :-1]
        f.write(a.tobytes())
    t = tri.T.copy()
    t[:, 1:] -= t[:, :-1]
    f.write(t.astype("<i4").tobytes())
print("cat:", header, flush=True)

# Studio lights and a low portrait camera for the editable scene.
scene.name = "Рыжик"
scene.world = bpy.data.worlds.new("Тёплый свет")
scene.world.color = (0.43, 0.34, 0.3)
scene.render.engine = "CYCLES"
scene.cycles.samples = 96
scene.cycles.use_denoising = False
scene.view_settings.view_transform = "Khronos PBR Neutral"
scene.render.resolution_x = 850
scene.render.resolution_y = 820
scene.render.resolution_percentage = 100


def place(name, data, point, at):
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    obj.location = point
    obj.rotation_euler = (V(at) - V(point)).to_track_quat("-Z", "Y").to_euler()
    return obj


for name, power, pos, color in [
    ("Окно", 142000, (-54, -52, 94), (1, 0.89, 0.76)),
    ("Заполняющий", 71000, (58, -60, 44), (0.84, 0.9, 1)),
    ("Контур", 210000, (15, 49, 85), (1, 0.75, 0.49)),
]:
    data = bpy.data.lights.new(name, "AREA")
    data.energy = power
    data.size = 66
    data.color = color
    place(name, data, pos, (0, 0, 20))

bpy.ops.mesh.primitive_plane_add(size=10000, location=(0, 0, -0.12))
floor = bpy.context.object
floor.name = "Студийный пол"
mat = bpy.data.materials.new("Тёмная бирюза")
mat.diffuse_color = (0.044, 0.112, 0.1, 1)
floor.data.materials.append(mat)
camera = place("Портрет", bpy.data.cameras.new("Портрет"), (50, -140, 59), (0, -10, 22))
camera.data.lens = 79
# A curved sweep keeps the floor continuous behind the ears.
profile_pts = [(75 + 75 * sin(pi * j / 48), -0.12 + 75 * (1 - cos(pi * j / 48))) for j in range(25)]
profile_pts.append((150, 400))
backdrop = bpy.data.meshes.new("Фон")
backdrop.from_pydata(
    [(x, y, z) for y, z in profile_pts for x in [-360, 360]],
    [],
    [(j, j + 1, j + 3, j + 2) for j in range(0, len(profile_pts) * 2 - 2, 2)],
)
for poly in backdrop.polygons:
    poly.use_smooth = True
backdrop.materials.append(mat)
scene.collection.objects.link(bpy.data.objects.new("Циклорама", backdrop))
scene.camera = camera
for area in bpy.context.screen.areas:
    if area.type == "VIEW_3D":
        region = area.spaces.active.region_3d
        region.view_perspective = "CAMERA"
        area.spaces.active.overlay.show_overlays = False
        area.spaces.active.shading.color_type = "VERTEX"
bpy.ops.object.select_all(action="DESELECT")
bpy.ops.wm.save_as_mainfile(filepath=str((build / "Рыжик.blend").resolve()), compress=True)


def walk_in_room():
    """Add an editable, looping walk to a copy of the packed room."""
    room_file = build / "Комната корешей.blend"
    with bpy.data.libraries.load(str(room_file.resolve()), link=False) as (source, dest):
        dest.scenes = ["Комната корешей"]
    (room,) = dest.scenes
    bpy.context.window.scene = room
    room.render.fps = 30
    room.cycles.use_denoising = False
    room.cycles.samples = 128
    pet = bpy.data.collections.new("Рыжик")
    room.collection.children.link(pet)
    root = bpy.data.objects.new("Прогулка", None)
    root.empty_display_size = 0.1
    root.scale = (0.01,) * 3
    pet.objects.link(root)
    rig.parent = root
    for obj in [rig, *rig.children]:
        pet.objects.link(obj)
    bpy.data.scenes.remove(scene)

    # Re-sample a closed spline by arc length. Round the number of strides
    # to close the loop at the same gait phase, without a jump at frame 1.
    pts = np.asarray(route)
    a, b, c, d = (np.roll(pts, i, axis=0) for i in [1, 0, -1, -2])
    t = np.arange(100)[None, :, None] / 100
    curve = (
        b[:, None]
        + 0.5
        * t
        * (
            (c - a)[:, None]
            + t * ((2 * a - 5 * b + 4 * c - d)[:, None] + t * (3 * b - 3 * c + d - a)[:, None])
        )
    ).reshape(-1, 2)
    curve = np.vstack((curve, pts[0]))
    arc = np.r_[0, np.cumsum(np.linalg.norm(np.diff(curve, axis=0), axis=1))]
    nsteps = round(arc[-1] * 100 / stride)
    frames = 24 * nsteps
    room.frame_start, room.frame_end = 1, frames
    xy = np.stack(
        [np.interp(np.arange(frames) * arc[-1] / frames, arc, col) for col in curve.T], axis=1
    )
    dx, dy = (np.roll(xy, -1, axis=0) - np.roll(xy, 1, axis=0)).T
    yaw = np.unwrap(np.arctan2(dx, -dy))
    for f, ((x, y), theta) in enumerate(zip(xy, yaw), 1):
        root.location = (x, y, 0.016 * smooth(-1.72, -1.49, y))
        root.rotation_euler.z = theta
        root.keyframe_insert("location", frame=f)
        root.keyframe_insert("rotation_euler", index=2, frame=f)
    for fc in rig.animation_data.action.fcurves:
        for key in fc.keyframe_points:
            key.co.x = 1 + 0.8 * (key.co.x - 1)
        fc.update()
        fc.modifiers.new("CYCLES")
    for obj in rig.children:
        if obj.data.shape_keys:
            for fc in obj.data.shape_keys.animation_data.action.fcurves:
                fc.modifiers.new("CYCLES")
    room.camera.rotation_euler = (
        (V((-0.38, 1.66, 0.86)) - room.camera.location).to_track_quat("-Z", "Y").to_euler()
    )
    # Optional second camera at cat height, looking back along the route.
    close = bpy.data.objects.new("Рыжик • крупный план", bpy.data.cameras.new("Слежение"))
    room.collection.objects.link(close)
    close.data.lens = 27
    close.data.clip_start = 0.025
    prev = None
    for i, ((x, y), theta) in enumerate(zip(xy, yaw)):
        cx, cy = xy[(i + 102) % frames]
        close.location = (cx, cy, 0.48)
        axis = V((x + 0.12 * sin(theta), y - 0.12 * cos(theta), 0.25)) - close.location
        rotation = axis.to_track_quat("-Z", "Y").to_euler()
        if prev is not None:
            rotation.make_compatible(prev)
        close.rotation_euler = prev = rotation
        close.keyframe_insert("location", frame=i + 1)
        close.keyframe_insert("rotation_euler", frame=i + 1)

    room.frame_set(1)
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            area.spaces.active.camera = room.camera
            area.spaces.active.region_3d.view_perspective = "CAMERA"
    bpy.ops.wm.save_as_mainfile(
        filepath=str((build / "Кот в комнате корешей.blend").resolve()), compress=True
    )


if "--room" in sys.argv:
    walk_in_room()
