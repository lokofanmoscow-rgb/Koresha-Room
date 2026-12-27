"""Build the Backrooms in Blender. Metres, +Y leads away from the tape."""

import bpy
import numpy as np
from math import ceil, pi
from mathutils import Euler, Vector
from pathlib import Path
import random
import sys

root = Path.cwd()
sys.path.insert(0, str(root / "src"))
import echoes
import red_window as street
from threshold import tape
from salvage import furnish
from lift import build_lift, LANDING_X, OPENING

out = root / "build"
out.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.name = "Закулисье"
sc.render.engine = "CYCLES"
sc.cycles.samples = 64
sc.cycles.use_denoising = False
sc.render.resolution_x = 1920
sc.render.resolution_y = 1080
sc.world = bpy.data.worlds.new("За стеной")
sc.world.color = (0.001, 0.001, 0.001)
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Medium High Contrast"
rng = random.Random(5667)
H = 3.12
# Material ids 51–61: tape, wallpaper, carpet, grid, diffusers, wood,
# upholstery, enamel, brass, patterned cloth, dark glass.
# Layer 63 is clear glass over the maze wallpaper.
texture = {
    52: ("flock.webp", 1.59),
    53: ("pile.webp", 2.4),
    54: ("baffle.webp", 1.2),
    56: ("wood.jpg", 1.2),
}
groups = {}
blockers = []
lights = []
part = "Зал"
pivots = {}
rot = np.eye(3)
offset = np.zeros(3)


def pose(name, center=(0, 0, 0), angles=(0, 0, 0)):
    global part, rot, offset
    part = name
    pivots[name] = center
    rot = np.asarray(Euler(tuple(np.radians(angles)), "XYZ").to_matrix())
    offset = np.array(center)


def grid(c, p, k=58, uv=None, n=None, cutouts=None):
    p = np.asarray(p)
    h, w, _ = p.shape
    if n is None:
        n = np.cross(np.gradient(p, axis=1), np.gradient(p, axis=0))
    n = n / np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1e-8)
    if uv is None:
        uv = np.stack(np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, h)), axis=-1)
    if k in texture:
        if k == 52:
            uv = np.stack([p[:, :, 0] + p[:, :, 1], p[:, :, 2]], axis=-1)
        elif k in (53, 54):
            uv = p[:, :, :2]
        else:
            uv = np.stack(
                [p[:, :, 0] + p[:, :, 1] * 0.31, p[:, :, 2] + p[:, :, 1] * 0.8], axis=-1
            )
        uv = uv / texture[k][1]
    i = np.arange(h * w).reshape(h, w)[:-1, :-1].ravel()
    if cutouts is not None:
        i = i[~cutouts.ravel()]
    f = np.stack([i, i + 1, i + 1 + w, i + w], axis=1)
    groups.setdefault((part, c, k), []).append(
        (
            p.reshape(-1, 3) @ rot.T + offset,
            n.reshape(-1, 3) @ rot.T,
            uv.reshape(-1, 2),
            f,
        )
    )


def span(length, step, r=0):
    a = length * 0.5
    if not r:
        return np.linspace(-a, a, 1 + ceil(length / step))
    return np.r_[-a, np.linspace(-a + r, a - r, 1 + ceil((length - 2 * r) / step)), a]


def box(col, xyz, size, k=58, r=0, step=0.16):
    # Round edges by projecting a subdivided cuboid onto its inner offset.
    size = np.array(size)
    r = min(r, min(size) * 0.46)
    axes = [span(d, step, r) for d in size]
    for j in range(3):
        a, b = (j + 1) % 3, (j + 2) % 3
        for sign in (-1, 1):
            u, v = np.meshgrid(axes[a][::sign], axes[b])
            p = np.empty((*v.shape, 3))
            p[:, :, a], p[:, :, b], p[:, :, j] = u, v, sign * size[j] / 2
            n = np.zeros_like(p)
            if r:
                q = p.clip(-size * 0.5 + r, size * 0.5 - r)
                n = p - q
                p = q + r * n / np.maximum(
                    1e-10, np.linalg.norm(n, axis=2, keepdims=True)
                )
            else:
                n[:, :, j] = sign
            grid(col, p + xyz, k, n=n)


def rod(col, start, end, r, k=56, tip=None, sides=10):
    a, b = np.array(start), np.array(end)
    d = b - a
    l = np.linalg.norm(d)
    d = d / l
    e = np.cross(d, [1, 0, 0] if abs(d[0]) < 0.9 else [0, 1, 0])
    e /= np.linalg.norm(e)
    t = np.linspace(0, 2 * pi, sides + 1)[:, None]
    n = np.cos(t) * e + np.sin(t) * np.cross(d, e)
    v = np.linspace(0, 1, 1 + ceil(l / 0.16))[:, None, None]
    tip = r if tip is None else tip
    grid(col, a + (b - a) * v + n * (r + (tip - r) * v), k)
    for pt, rad, nrm in [(a, r, -d), (b, tip, d)]:
        cap = np.stack([pt + n * rad, np.tile(pt, (sides + 1, 1))])
        grid(col, cap, k, n=np.broadcast_to(nrm, cap.shape))


def block(x1, y1, x2, y2):
    blockers.append((x1, y1, x2, y2))


def surface(col, start, end, lo, hi, k=52, step=0.155):
    # The paper runs down to the carpet with a narrow shadow gap.
    a, b = np.r_[start, 0.0], np.r_[end, 0.0]
    d = b - a
    u = span(np.linalg.norm(d), step) / np.linalg.norm(d) + 0.5
    z = np.linspace(lo, hi, 1 + ceil((hi - lo) / step))
    if lo == 0:
        z = np.unique(np.r_[z, 0.012, 0.045, hi - 0.044, hi - 0.012])
    p = a + u[None, :, None] * d + z[:, None, None] * np.array([0, 0, 1])
    grid(col, p, k)


overhead = []


def wall(x1, y1, x2, y2, lo=0, hi=H):
    assert x1 < x2 and y1 < y2
    if not lo:
        block(x1, y1, x2, y2)
    else:
        overhead.append((x1, y1, x2, y2))
    color = rng.choice(["dfd285", "e1d489", "e1d485", "ded083", "e2d58c"])
    ring = [(x1, y1), (x2, y1), (x2, y2), (x1, y2)]
    for a, b in zip(ring, ring[1:] + ring[:1]):
        surface(color, a, b, lo, hi)
    for height in [z for z in (lo, hi) if 0 < z < H]:
        x, y = np.meshgrid(
            span(x2 - x1, 0.21) + (x2 + x1) * 0.5, span(y2 - y1, 0.21) + (y2 + y1) * 0.5
        )
        grid(
            "d6ca8e",
            np.stack([x, y, np.full_like(x, height)], axis=2)[
                :: (-1 if height == lo else 1)
            ],
        )


# Grid-aligned ceiling over a single continuous carpet. More samples for the
# cast shadows of thin furniture legs, and at wall/floor contact points.
pose("Ковролин")
X, Y = 24, 52.8
for i in range(-10, 10):
    for j in range(22):
        step = 0.05 if -2 <= i <= 1 and 1 <= j <= 4 else 0.20
        x, y = np.meshgrid(
            span(2.4, step) + 2.4 * i + 1.2, span(2.4, step) + 2.4 * j + 1.2
        )
        grid("dbd2a4", np.stack([x, y, np.zeros_like(x)], axis=2), 53)
pose("Периметр")
for a, b in [
    ((-X, Y), (LANDING_X - OPENING, Y)),
    ((LANDING_X + OPENING, Y), (X, Y)),
    ((X, Y), (X, street.Y + street.HALF)),
    ((X, street.Y - street.HALF), (X, 0)),
]:
    surface("e0d487", a, b, 0, H)

# The solid map boundary is unchanged. Only the paper and wall behind
# the glass are cut away, with a continuous sill and lintel.
assert street.X == X
jambs = (X, street.Y + street.HALF), (X, street.Y - street.HALF)
surface("e0d487", *jambs, 0, street.Z - street.HALF)
surface("e0d487", *jambs, street.Z + street.HALF, H)
surface("e0d487", (LANDING_X - OPENING, Y), (LANDING_X + OPENING, Y), 2.36, H)

pose("Обратная сторона")
tape(grid, inside=True)

# The opening hall splits into a colonnade, a service maze and a long,
# interrupted bank of lights. Recesses return via a different route.
pose("Вестибюль")
for rect in [
    (-8.4, 0, -7.8, 4.2),
    (7.2, 0, 7.8, 3.0),
    (-6.6, 6, -5.4, 7.2),
    (5.4, 4.8, 6.6, 6.0),
    (6.6, 9, 10.2, 10.2),
    (-9.6, 10.8, -4.8, 11.4),
    (-2.4, 11.4, 1.8, 12),
    (1.2, 12, 1.8, 15.6),
    (4.8, 11.4, 6, 16.8),
    (-8.4, 14.4, -3.6, 15),
    (-4.2, 15, -3.6, 18),
    (-1.2, 18.6, 5.4, 19.2),
    (8.4, 13.2, 10.2, 13.8),
    (9.6, 16.8, 10.2, 18),
]:
    wall(*rect)
for rect in [
    (-4.8, 10.8, -2.4, 11.4),
    (1.8, 11.4, 4.8, 12),
    (-7.8, 0, -7.2, 4.2),
    (6.6, 4.8, 10.2, 5.4),
    (6, 13.2, 8.4, 13.8),
]:
    wall(*rect, 2.34, H)
pose("Запад • перегородки")
for rect in [
    (-20.4, 2.4, -10.8, 3),
    (-11.4, 3, -10.8, 9),
    (-18, 3, -17.4, 6),
    (-21.6, 6, -20.4, 7.2),
    (-15, 5.4, -14.4, 10.8),
    (-18, 9, -15, 9.6),
    (-21.6, 10.8, -21, 18.6),
    (-21, 12.6, -17.4, 13.2),
    (-18, 13.2, -17.4, 16.8),
    (-14.4, 13.2, -10.8, 13.8),
    (-12, 13.8, -11.4, 18),
    (-15, 16.2, -14.4, 20.4),
    (-18, 20.4, -14.4, 21),
    (-12, 20.4, -7.2, 21),
    (-7.8, 18, -7.2, 20.4),
    (-4.2, 21, -3.6, 25.2),
    (-8.4, 24, -4.2, 24.6),
    (-18.6, 24, -12, 24.6),
    (-21.6, 21.6, -21, 29.4),
    (-16.8, 27, -16.2, 31.8),
    (-16.2, 28.8, -12, 29.4),
    (-12, 24, -11.4, 29.4),
    (-8.4, 27.6, -7.8, 31.8),
    (-7.8, 31.2, -2.4, 31.8),
    (-4.8, 27.6, 0.6, 28.2),
    (-0.6, 23.4, 2.4, 24.6),
    (2.4, 21.6, 3, 24.6),
    (5.4, 22.2, 6.6, 23.4),
]:
    wall(*rect)
pose("Восток • анфилада")
for rect in [
    (10.2, 2.4, 10.8, 24.6),
    (10.2, 27.6, 10.8, 33.6),
    (10.2, 36, 10.8, 46.8),
    (15.6, 0, 16.2, 7.2),
    (15.6, 9.6, 16.2, 25.2),
    (15.6, 28.2, 16.2, 39.6),
    (15.6, 42, 16.2, 49.8),
    (16.2, 4.2, 21, 4.8),
    (17.4, 7.8, 18.6, 9),
    (21, 7.8, 21.6, 14.4),
    (16.2, 12, 18.6, 12.6),
    (17.4, 15.6, 18, 21),
    (18, 20.4, 21, 21),
    (20.4, 23.4, 21.6, 24.6),
    (16.2, 27, 21, 27.6),
    (17.4, 30, 18, 34.8),
    (20.4, 30, 24, 30.6),
    (20.4, 33.6, 21, 41.4),
    (16.2, 37.2, 18, 37.8),
    (17.4, 41.4, 18, 47.4),
    (21, 44.4, 24, 45),
    (21, 48, 21.6, 52.8),
    (7.8, 22.2, 8.4, 28.8),
    (1.8, 28.2, 7.8, 28.8),
    (3.6, 31.2, 4.8, 32.4),
    (7.2, 33.6, 8.4, 34.8),
]:
    wall(*rect)
pose("Север • лес колонн")
for x in [-21, -17.4, -13.8, -10.2, -6.6]:
    for y in [34.2, 37.8, 41.4, 45, 48.6]:
        if (x, y) not in [(-10.2, 41.4), (-17.4, 48.6), (-6.6, 37.8)]:
            wall(x, y, x + 0.72, y + 0.72)
for rect in [
    (-3, 34.2, -2.4, 39.6),
    (-3, 42, -2.4, 49.8),
    (-2.4, 36, 4.8, 36.6),
    (4.2, 36.6, 4.8, 40.8),
    (7.8, 37.8, 8.4, 43.2),
    (1.2, 42.6, 7.8, 43.2),
    (0.6, 39.6, 1.2, 43.2),
    (0.6, 46.2, 1.2, 52.8),
    (4.2, 46.2, 10.2, 46.8),
    (7.2, 49.2, 8.4, 50.4),
]:
    wall(*rect)
for y in [34.2, 41.4, 48.6]:
    wall(-24, y, -3, y + 0.72, 2.49)

walls = blockers.copy()


# Fluorescent troffers replace two 60 cm tiles. Each one has a folded
# aluminium lip, a recessed opal lens and a separate rectangular emitter.
openings = set()


def ceiling_panel(x, y, level, crosswise=False):
    width, length = (1.2, 0.6) if crosswise else (0.6, 1.2)
    for sign in (-1, 1):
        cx = x + (sign * 0.3 if crosswise else 0)
        cy = y + (0 if crosswise else sign * 0.3)
        openings.add((round(cx / 0.6 - 0.5), round(cy / 0.6 - 0.5)))
    sections = [
        (-0.0105, -0.004),
        (0.012, -0.004),
        (0.017, -0.009),
        (0.023, -0.009),
        (0.026, 0.004),
    ]
    outline = []
    for inset, rise in sections:
        a, b = width / 2 - inset, length / 2 - inset
        outline.append(
            [
                (x + i, y + j, H + rise)
                for i, j in [(-a, b), (a, b), (a, -b), (-a, -b), (-a, b)]
            ]
        )
    grid("ece9c2" if level else "dedab9", outline)
    u, v = np.meshgrid(np.linspace(-a, a, 7), np.linspace(b, -b, 7))
    lens = np.stack(
        [x + u, y + v, H + 0.004 - 0.002 * (1 - (u / a) ** 2) * (1 - (v / b) ** 2)],
        axis=2,
    )
    if crosswise:
        lens = np.rot90(lens)
    grid("f8f6df" if level else "999464", lens, 55 if level else 58)
    if level:
        lights.append((x, y, H - 0.012, level, 2 * a, 2 * b))


vents = [
    (-2.7, 2.7),
    (3.3, 8.7),
    (-10.5, 12.3),
    (16.5, 10.5),
    (9.3, 39.9),
    (8.7, 30.3),
    (-7.5, 43.5),
    (-1.5, 26.1),
    (-18.9, 18.3),
    (19.5, 48.9),
]
missing = [(-9.3, 17.1), (-18.9, 39.9), (3.3, 26.7)]
pose("Люминесцентные панели")
for ix in range(-13, 14):
    x = 1.8 * ix + 0.3
    for iy in range(22):
        y = 1.2 + iy * 2.4
        if abs(x) >= 23.9:
            continue
        if 10.8 < x < 15.6:
            continue
        elif -8 < x < 8 and y < 11:
            intensity = rng.uniform(0.65, 0.84)
        else:
            if (ix + iy) % 2 and not (-21 < x < -5 and y > 33):
                continue
            if y > 33 and x < -5 and ix % 2 == 0:
                continue
            if 17 < x < 24 and y > 33 and iy % 2 == 1:
                continue
            if -20 < x < -9 and 11 < y < 24 and (iy + ix) % 3 != 0:
                continue
            if rng.random() < 0.05:
                continue
            intensity = rng.uniform(1.05, 1.38) if rng.random() > 0.13 else 0
        if any(
            a - 0.29 < x < b + 0.29 and c - 0.59 < y < d + 0.59
            for a, c, b, d in walls + overhead
        ):
            continue
        if any(abs(x - a) < 0.59 and abs(y - b) < 0.88 for a, b in vents + missing):
            continue
        # Leave dark bays beyond the atrium and beside the eastern hall.
        if (x > 7 and 32 < y < 43) or (-4 < x < 6 and 14 < y < 18):
            intensity = 0
        if x > 19.5 and abs(y - street.Y) < 3.2:
            intensity = 0
        ceiling_panel(x, y, intensity)
# A single run of crosswise lights, with two banks out of service.
for i in range(22):
    y = 1.5 + 2.4 * i
    ceiling_panel(13.2, y, 0 if i in (7, 8, 9, 10, 15, 16, 17, 18) else 1.85, True)

# Real stepped T-section rails. Share vertices between modules and cut
# openings for the fittings, preserving grazing silhouettes in WebGL.
pose("Подвесной потолок • 600 × 600")


def rails(first, last):
    return np.r_[
        first * 0.6,
        (
            np.arange(first, last)[:, None] * 0.6 + [0.008, 0.011, 0.300, 0.589, 0.592]
        ).ravel(),
        last * 0.6,
    ]


x, y = np.meshgrid(rails(-40, 40), rails(0, 88)[::-1])
rim = np.minimum(abs(x - 0.6 * np.rint(x / 0.6)), abs(y - 0.6 * np.rint(y / 0.6)))
depth = np.where(rim < 0.009, 0.003, 0)
cells_x = np.floor((x[1:, 1:] + x[:-1, :-1]) / 1.2).astype(int)
cells_y = np.floor((y[1:, 1:] + y[:-1, :-1]) / 1.2).astype(int)
holes = np.zeros((88, 80), dtype=bool)
for i, j in openings:
    holes[j, i + 40] = True
grid(
    "ddd6ad",
    np.stack([x, y, H - depth], axis=2),
    54,
    cutouts=holes[cells_y, cells_x + 40],
)

# A few recessed HVAC returns, cable covers, outlets and split wall plates.
pose("Вытяжки")
for x, y in vents:
    box("bcb394", (x, y, H - 0.012), (0.59, 0.59, 0.017), step=0.7)
    box("443d28", (x, y, H - 0.023), (0.51, 0.51, 0.009), step=0.7)
    for i in range(-9, 10):
        box("c9be9e", (x, y + 0.026 * i, H - 0.029), (0.50, 0.015, 0.013), step=0.7)

for x, y, angle in [
    (2.28, 0, 180),
    (-5.4, 0, 180),
    (5.4, 5.1, -90),
    (-5.4, 6.6, 90),
    (-1.71, 11.4, 0),
    (6, 15, 90),
    (10.8, 5.1, 90),
    (15.6, 15.9, -90),
    (15.6, 30.9, -90),
    (-11.4, 25.8, 90),
    (-7.2, 18.6, 90),
    (4.2, 38.4, -90),
    (-3.6, 23.1, 90),
    (1.2, 47.4, 90),
    (-2.4, 37.5, 90),
]:
    pose("Розетки", (x, y, 0.345), (0, 0, angle))
    box("e2d5a5", (0, -0.008, 0), (0.082, 0.017, 0.127), r=0.004)
    for s in (-0.032, 0.032):
        box("b4a57e", (0, -0.017, s), (0.049, 0.004, 0.042), r=0.001)
        box("e5d8a6", (0, -0.020, s), (0.045, 0.004, 0.039), r=0.001)
        for t in (-0.009, 0.009):
            box("31250f", (t, -0.0225, s + 0.003), (0.004, 0.003, 0.013))
        box("31250f", (0, -0.0225, s - 0.008), (0.005, 0.003, 0.005))
# A loose section of the ceiling reveals the plenum in the west wing.
for x, y in missing:
    pose("Техническая ниша", (x, y, H - 0.04))
    box("221d13", (0, 0, 0.01), (0.568, 0.57, 0.018), step=0.2)
    for s in (-1, 1):
        box("776848", (s * 0.267, 0, -0.013), (0.018, 0.58, 0.033), 59)
    for j in range(2):
        t = np.linspace(0, 1, 25)
        xyz = np.stack(
            [
                0.215 * np.cos(t * pi),
                0.04 * np.sin(5 * t + j) + j * 0.16 - 0.087,
                -(0.42 + j * 0.17) * np.sin(pi * t),
            ],
            axis=1,
        )
        for a, b in zip(xyz, xyz[1:]):
            rod("30261a", a, b, 0.005, 58, sides=5)
    pose("Сдвинутая плита", (x + 0.21, y + 0.19, H - 0.28), (-42, 10, 6))
    box("d4c492", (0, 0, 0), (0.559, 0.558, 0.031), r=0.004)
pose("Зал")
before = set(pivots)
furnish(pose, box, rod, block, grid)
echoes.build(groups, surface, grid, box, pose, block, lights, H, out)
# Give each furniture piece a pivot at its original support point.
parents = {}
for name in sorted(pivots.keys() - before):
    parent = bpy.data.objects.new(name, None)
    parent.location = pivots[name]
    parent.empty_display_size = 0.1
    sc.collection.objects.link(parent)
    parents[name] = parent


def material(c, k):
    m = bpy.data.materials.new(str(k) + " • " + c)
    m.use_nodes = True
    nd = m.node_tree.nodes
    link = m.node_tree.links.new
    bs = nd.get("Principled BSDF")
    rgb = [(v / 255.0) ** 2.2 for v in bytes.fromhex(c)] + [1.0]
    m.diffuse_color = rgb
    bs.inputs["Base Color"].default_value = rgb
    bs.inputs["Roughness"].default_value = {
        52: 0.74,
        53: 0.94,
        54: 0.81,
        55: 0.34,
        56: 0.38,
        59: 0.32,
        61: 0.18,
    }.get(k, 0.84)
    if k == 63:
        glass = nd.new("ShaderNodeBsdfTransparent")
        link(glass.outputs[0], nd.get("Material Output").inputs[0])
    if k == 53:
        bs.inputs["Sheen Weight"].default_value = 0.18
    if k == 59:
        bs.inputs["Metallic"].default_value = 0.67
    if k == 55:
        bs.inputs["Emission Color"].default_value = rgb
        bs.inputs["Emission Strength"].default_value = 5
    if k in texture:
        image = nd.new("ShaderNodeTexImage")
        image.image = bpy.data.images.load(
            str(root / "docs/art" / texture[k][0]), check_existing=True
        )
        image.location = (-700, 220)
        mix = nd.new("ShaderNodeMixRGB")
        mix.blend_type = "MULTIPLY"
        mix.inputs[0].default_value = 1
        mix.inputs[1].default_value = [a * 2.20 for a in rgb[:3]] + [1.0]
        mix.location = (-340, 220)
        link(image.outputs[0], mix.inputs[2])
        link(mix.outputs[0], bs.inputs["Base Color"])
        bump = nd.new("ShaderNodeBump")
        bump.location = (-330, -145)
        bump.inputs["Distance"].default_value = {
            52: 0.0018,
            53: 0.005,
            54: 0.003,
            56: 0.001,
        }[k]
        bump.inputs["Strength"].default_value = 0.48
        link(image.outputs[0], bump.inputs["Height"])
        link(bump.outputs[0], bs.inputs["Normal"])
    return m


verts, faces, materials = [], [], {}
ranges = []
count = 0
for (name, c, k), items in sorted(groups.items(), key=lambda item: item[0][2]):
    pos, nor, tex, quads = zip(*items)
    offsets = np.cumsum([0] + [len(p) for p in pos[:-1]])
    idx = np.concatenate([q + o for q, o in zip(quads, offsets)]).astype("i")
    p, n, uv = map(np.concatenate, (pos, nor, tex))
    me = bpy.data.meshes.new(name)
    me.from_pydata(p.tolist(), [], idx.tolist())
    me.update()
    me.uv_layers.new().data.foreach_set("uv", uv[idx].astype("f").ravel())
    me.polygons.foreach_set("use_smooth", np.ones(len(idx), dtype=bool))
    me.normals_split_custom_set_from_vertices(n.tolist())
    obj = bpy.data.objects.new(name, me)
    if (c, k) not in materials:
        materials[c, k] = material(c, k)
    obj.data.materials.append(materials[c, k])
    sc.collection.objects.link(obj)
    if name in parents:
        obj.parent = parents[name]
        obj.location = -parents[name].location
    a = np.empty((len(p), 12), dtype="f")
    a[:, :3] = p
    a[:, 3:6] = n
    a[:, 6:8] = uv if k == 55 else 0
    a[:, 8:11] = list(bytes.fromhex(c))
    if k == 63:
        # Encode pane-to-lamp vectors in maze coordinates. U holds the
        # horizontal and vertical offsets, tint.r the depth from the glass.
        fixtures = np.asarray(lights)[:, :3]
        lamp = fixtures[np.linalg.norm(fixtures - p.mean(axis=0), axis=1).argmin()]
        delta = lamp - p
        a[:, 6] = 0.5 + (delta[:, 0] * n[:, 1] - delta[:, 1] * n[:, 0]) / 10
        a[:, 7] = 0.5 + delta[:, 2] / 10
        a[:, 8] = np.abs(np.sum(n * delta, axis=1)) * 255 / 5
    a[:, 11] = k
    ranges.append((me, count))
    verts.append(a)
    faces.append(idx + count)
    count += len(p)
print(
    "Backrooms",
    count,
    "vertices,",
    len(lights),
    "lights,",
    len(blockers),
    "colliders",
    flush=True,
)


def write_mesh():
    with open(out / "mesh.bin", "wb") as f:
        np.array([count, sum(map(len, faces))], dtype="i").tofile(f)
        np.concatenate(verts).tofile(f)
        np.concatenate(faces).tofile(f)


write_mesh()
np.asarray(lights, dtype="<f4").tofile(out / "panels.bin")
np.asarray(blockers, dtype="<f4").tofile(out / "walls.bin")

# Keep a fully lit, noise-free rendering of the game in the editable file.
# Toggling the single scene property restores physical shading for relighting.
if "--bake" in sys.argv:
    import subprocess

    subprocess.run([str(out / "bake")], check=True)
    colors = np.fromfile(out / "light.bin", "<f4").reshape(count, 3)
    street.spill(np.concatenate(verts), colors)
    sc["Браузерный свет"] = True
    sc.view_settings.look = "None"
    sc.view_settings.view_transform = "Standard"
    sc.cycles.samples = 8
    for me, start in ranges:
        light = me.color_attributes.new(
            name="Освещение", type="FLOAT_COLOR", domain="POINT"
        )
        rgba = np.ones((len(me.vertices), 4), dtype="f")
        rgba[:, :3] = np.power(colors[start : start + len(me.vertices)], 2.2)
        light.data.foreach_set("color", rgba.ravel())
    for (col, k), mat in materials.items():
        if k == 63:
            continue
        nodes = mat.node_tree.nodes
        link = mat.node_tree.links.new
        bs = nodes.get("Principled BSDF")
        base = bs.inputs["Base Color"]
        light = nodes.new("ShaderNodeVertexColor")
        light.layer_name = "Освещение"
        light.location = (-290, 690)
        mul = nodes.new("ShaderNodeMixRGB")
        mul.blend_type = "MULTIPLY"
        mul.location = (-65, 620)
        mul.inputs[0].default_value = 1
        if base.is_linked:
            link(base.links[0].from_socket, mul.inputs[1])
        else:
            mul.inputs[1].default_value = base.default_value
        link(light.outputs[0], mul.inputs[2])
        lit = nodes.new("ShaderNodeEmission")
        lit.location = (155, 570)
        link(mul.outputs[0], lit.inputs[0])
        lit.inputs[1].default_value = {56: 1.75, 55: 0.96, 57: 1.1}.get(k, 1.0)
        choice = nodes.new("ShaderNodeMixShader")
        choice.location = (410, 375)
        link(bs.outputs[0], choice.inputs[1])
        link(lit.outputs[0], choice.inputs[2])
        driver = choice.inputs[0].driver_add("default_value").driver
        driver.type = "AVERAGE"
        target = driver.variables.new().targets[0]
        target.id_type = "SCENE"
        target.id = sc
        target.data_path = '["Браузерный свет"]'
        output = nodes.get("Material Output")
        output.location = (675, 390)
        link(choice.outputs[0], output.inputs[0])

for x, y, z, power, width, length in lights:
    lamp = bpy.data.lights.new("Люминесцентная лампа", "AREA")
    lamp.shape = "RECTANGLE"
    lamp.size, lamp.size_y = width, length
    lamp.energy = 52 * power
    lamp.color = (1, 0.96, 0.8)
    obj = bpy.data.objects.new(lamp.name, lamp)
    obj.location = (x, y, z)
    sc.collection.objects.link(obj)
for name, center, target in [
    ("Красное окно", (X - 0.86, street.Y, street.Z), (X, street.Y, street.Z)),
    ("Боковой проход", (11.06, 25.38, 1.53), (11.52, 39, 1.53)),
    ("Анфилада", (13.2, 10.4, 1.52), (13.2, 21, 1.52)),
    ("Вход", (0, 0.36, 1.52), (0, 6.5, 1.3)),
]:
    cam = bpy.data.objects.new(name, bpy.data.cameras.new(name))
    cam.location = center
    cam.data.lens = 16.8 if name == "Анфилада" else 19
    if name == "Красное окно":
        cam.data.lens = 11
    cam.rotation_euler = (
        (Vector(target) - Vector(center)).to_track_quat("-Z", "Y").to_euler()
    )
    sc.collection.objects.link(cam)
sc.camera = bpy.data.objects["Анфилада"]
for area in bpy.context.screen.areas:
    if area.type == "VIEW_3D":
        area.spaces.active.region_3d.view_perspective = "CAMERA"
# Do not integrate the distant skyline into the fluorescent light solve.
# The exterior has its own baked RGB and physical lights in the .blend.
inside = count
for batch in street.build(sc):
    idx = np.arange(len(batch), dtype="i").reshape(-1, 4)[:, [0, 1, 3, 2]]
    verts.append(batch)
    faces.append(idx + count)
    count += len(batch)
print("Exterior", count - inside, "vertices", flush=True)
write_mesh()
if "--bake" in sys.argv:
    with open(out / "light.bin", "wb") as f:
        colors.tofile(f)
        np.ones((count - inside, 3), dtype="<f4").tofile(f)

# The cab travels between scenes and has its own moving lights.
groups.clear()
build_lift(root, sc, Y, groups, pose, box, rod, grid)
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(out / (sc.name + ".blend")), compress=True)
