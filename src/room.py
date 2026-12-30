"""Run from the repository root with Blender 4.3 in background mode."""

import bpy, math, random, os, sys
import numpy as np
from math import sin, cos, pi, ceil
from mathutils import Vector
from pathlib import Path

R = Path.cwd()
out = R / "build"
out.mkdir(exist_ok=True)
random.seed(43)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
valera = "--valera" in sys.argv
damir = "--damir" in sys.argv
slava = "--slava" in sys.argv
sergey = "--sergey" in sys.argv
kirill = "--kirill" in sys.argv
private = valera or damir or slava or sergey or kirill
sys.path.insert(0, str(R / "src"))
sc.name = (
    "Комната Кирилла"
    if kirill
    else "Комната Сергея"
    if sergey
    else "Комната Славы"
    if slava
    else "Комната Дамира"
    if damir
    else "Комната Валеры"
    if valera
    else "Комната корешей"
)
door_x = (
    0 if kirill else 2.21 if damir or slava or sergey else 1.54 if valera else -1.54
)
next_door = 2.21 if private and not (sergey or kirill) else None
side_door = 1.55 if damir else 0.575 if kirill else None
portraits = (
    [-1.03]
    if kirill
    else [0]
    if slava or sergey
    else [-0.78]
    if damir
    else [0.91]
    if valera
    else [-2.06, -1.03, 0, 1.03, 2.06]
)
sc.render.engine = "CYCLES"
sc.cycles.samples = 24
sc.render.resolution_x = 1440
sc.render.resolution_y = 900
sc.world = bpy.data.worlds.new("Небо")
sc.world.color = (0.32, 0.37, 0.45)
materials = {}
groups = {}
part = "Комната"
tau = 2 * pi
# Material layer numbers are shared with viewer.js and bake.cpp
maps = {
    10: "friends.jpg",
    11: "petersburg.jpg"
    if kirill
    else "stadium.jpg"
    if sergey
    else "titan-yard.jpg"
    if slava
    else "damir.jpg"
    if damir
    else "valera.jpg"
    if valera
    else "landscape.jpg",
    12: "can.jpg",
    13: "receipt.jpg",
    14: "mn.png",
    15: "ta.png",
    16: "bu.png",
    17: "mow.png",
    18: "rug.png",
    19: "wood.jpg",
    20: "poster.jpg",
    21: "referee.jpg",
    27: "expectation.jpg",
    28: "kuroko.jpg"
    if kirill
    else "loko.jpg"
    if sergey
    else "zenit.jpg"
    if slava
    else "rubin.jpg"
    if damir
    else "city.jpg",
    29: "zenit.jpg"
    if kirill
    else "noize.jpg"
    if sergey
    else "titan.jpg"
    if slava
    else "spartak.jpg"
    if damir
    else "zenit.jpg",
    30: "travel.jpg"
    if sergey
    else "naruto-event.jpg"
    if slava
    else "rice.jpg",
    39: "bag.png",
    44: "brews.jpg",
    45: "brews.jpg",
    49: "jersey.png",
    64: "kirill.jpg",
    65: "spaten.png",
    72: "spe.png",
    75: "sprig.png",
    76: "only.png",
    77: "myavs.png",
    92: "note.png",
    111: "kaka.jpg",
    116: "kaka.jpg",
    118: "scaletta.jpg",
    119: "scaletta.jpg",
}


def mat(col, k):
    key = (col, k)
    if key not in materials:
        m = bpy.data.materials.new(maps.get(k, "Отделка") + " " + col)
        m.use_nodes = True
        bs = m.node_tree.nodes.get("Principled BSDF")
        c = [(v / 255.0) ** 2.2 for v in bytes.fromhex(col)] + [1.0]
        bs.inputs["Base Color"].default_value = c
        m.diffuse_color = c
        if k in (2, 3, 23, 38, 63, 66):
            bs.inputs["Metallic"].default_value = 0.73
        bs.inputs["Roughness"].default_value = 0.29 if k in (1, 2, 3, 19) else 0.68
        if k in (90, 94, 96, 99):
            bs.inputs["Metallic"].default_value = 0.9
            bs.inputs["Roughness"].default_value = 0.21
        if k in (91, 97, 98):
            bs.inputs["Coat Weight"].default_value = 0.65
            bs.inputs["Roughness"].default_value = 0.27 if k == 91 else 0.12
        if k in (97, 98):
            bs.inputs["Transmission Weight"].default_value = 0.46 if k == 97 else 0.88
            bs.inputs["IOR"].default_value = 1.49
        if 81 <= k <= 89:
            # Nickel, brass, relief, lacquer, tinted glass, chrome and soft trim.
            bs.inputs["Metallic"].default_value = (
                0.83 if k in (81, 82, 83, 86) else 0.21
            )
            bs.inputs["Roughness"].default_value = {
                81: 0.24,
                82: 0.32,
                83: 0.23,
                84: 0.17,
                85: 0.095,
                86: 0.22,
                87: 0.71,
                88: 0.37,
                89: 0.15,
            }[k]
            if k == 85:
                bs.inputs["Transmission Weight"].default_value = 0.65
                bs.inputs["IOR"].default_value = 1.46
            if k in (84, 85, 89):
                bs.inputs["Coat Weight"].default_value = 0.85
        if k in (65, 66, 68, 69):
            bs.inputs["Roughness"].default_value = {
                65: 0.31,
                66: 0.21,
                68: 0.07,
                69: 0.16,
            }[k]
            if k in (68, 69):
                bs.inputs["Transmission Weight"].default_value = 1 if k == 68 else 0.53
                bs.inputs["IOR"].default_value = 1.5 if k == 68 else 1.34
        if 31 <= k <= 35:
            bs.inputs["Roughness"].default_value = 0.41 if k == 31 else 0.32
        if k in (44, 45, 46, 47):
            bs.inputs["Roughness"].default_value = {
                44: 0.37,
                45: 0.23,
                46: 0.13,
                47: 0.31,
            }[k]
            bs.inputs["Coat Weight"].default_value = 0.58 if k == 46 else 0.22
            if k == 45:
                bs.inputs["Metallic"].default_value = 0.42
        if k == 40:
            bs.inputs["Roughness"].default_value = 0.24
            bs.inputs["Coat Weight"].default_value = 0.22
        if k in (101, 113):
            bs.inputs["Roughness"].default_value = 0.32
            bs.inputs["Coat Weight"].default_value = 0.44
        if k in (33, 42):
            nodes = m.node_tree.nodes
            noise = nodes.new("ShaderNodeTexNoise")
            noise.inputs["Scale"].default_value = 15
            noise.inputs["Detail"].default_value = 5
            ramp = nodes.new("ShaderNodeValToRGB")
            for stop, amount, shade in zip(
                ramp.color_ramp.elements, [0.31, 0.68], [0.54, 1.31]
            ):
                stop.position = amount
                stop.color = [min(1, x * shade) for x in c[:3]] + [1.0]
            bump = nodes.new("ShaderNodeBump")
            bump.inputs["Strength"].default_value = 0.18
            bump.inputs["Distance"].default_value = 0.001
            for source, socket, target, name in [
                (noise, "Fac", ramp, "Fac"),
                (noise, "Fac", bump, "Height"),
                (ramp, "Color", bs, "Base Color"),
                (bump, "Normal", bs, "Normal"),
            ]:
                m.node_tree.links.new(source.outputs[socket], target.inputs[name])
        if k in maps:
            t = m.node_tree.nodes.new("ShaderNodeTexImage")
            t.image = bpy.data.images.load(
                str(R / "docs/art" / maps[k]), check_existing=True
            )
            t.location = (-340, 300)
            if k in (76, 77):
                mix = m.node_tree.nodes.new("ShaderNodeMixRGB")
                mix.inputs[1].default_value = c
                m.node_tree.links.new(t.outputs[1], mix.inputs[0])
                m.node_tree.links.new(t.outputs[0], mix.inputs[2])
                m.node_tree.links.new(mix.outputs[0], bs.inputs["Base Color"])
                bs.inputs["Roughness"].default_value = 0.18
                bs.inputs["Metallic"].default_value = 0.5 if k == 76 else 0.12
            else:
                m.node_tree.links.new(t.outputs[0], bs.inputs["Base Color"])
            if k == 75:
                m.node_tree.links.new(t.outputs[1], bs.inputs["Alpha"])
            if k == 11:
                m.node_tree.links.new(t.outputs[0], bs.inputs["Emission Color"])
                bs.inputs["Emission Strength"].default_value = 0.85
        if k in (4, 48, 71, 79, 117):
            bs.inputs["Emission Color"].default_value = c
            bs.inputs["Emission Strength"].default_value = 2
        materials[key] = m
    return materials[key]


def grid(c, p, k=0, uv=None, n=None):
    p = np.asarray(p, dtype=float)
    h, w, _ = p.shape
    if n is None:
        n = np.cross(np.gradient(p, axis=1), np.gradient(p, axis=0))
    n = n / np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1.0e-10)
    if uv is None:
        uv = np.stack(np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, h)), axis=-1)
    i = np.arange(h * w).reshape(h, w)[:-1, :-1].ravel()
    f = np.stack([i, i + 1, i + 1 + w, i + w], axis=1)
    groups.setdefault((part, c, k), []).append(
        (p.reshape(-1, 3), n.reshape(-1, 3), np.asarray(uv).reshape(-1, 2), f)
    )


def quad(c, center, a, b, k=0, s=0.12, tex=(0, 0, 1, 1)):
    a, b = np.array(a), np.array(b)
    u, v = np.meshgrid(
        np.linspace(0, 1, 1 + ceil(np.linalg.norm(a) / s)),
        np.linspace(0, 1, 1 + ceil(np.linalg.norm(b) / s)),
    )
    grid(
        c,
        center + (u[..., None] - 0.5) * a + (v[..., None] - 0.5) * b,
        k,
        np.stack([tex[0] + u * tex[2], tex[1] + v * tex[3]], axis=2),
    )


def box(c, x, y, z, w, d, h, k=0, s=0.13, ang=0):
    a, b, e = (
        np.array([cos(ang) * w, sin(ang) * w, 0]),
        np.array([-sin(ang) * d, cos(ang) * d, 0]),
        np.array([0, 0, h]),
    )
    for u, v, t in [(a, b, e), (b, e, a), (e, a, b)]:
        for j in [-1, 1]:
            quad(c, [x, y, z] + j * t / 2, u * j, v, k, s)


def rod(c, a, b, r, k=0, r2=None, m=16, step=0.12):
    a, b = np.array(a), np.array(b)
    l = np.linalg.norm(b - a)
    z = (b - a) / l
    x = np.cross([0, 1, 0] if abs(z[1]) < 0.9 else [0, 0, 1], z)
    x /= np.linalg.norm(x)
    y = np.cross(z, x)
    if r2 is None:
        r2 = r
    t, v = np.meshgrid(
        np.linspace(0, tau, m + 1), np.linspace(0, 1, max(2, 1 + ceil(l / step)))
    )
    side = np.cos(t[..., None]) * x + np.sin(t[..., None]) * y
    grid(
        c,
        a + (b - a) * v[..., None] + side * (r + (r2 - r) * v[..., None]),
        k,
        n=side + z * (r - r2) / l,
    )
    for pt, rad, nrm, sign in [(a, r, -z, 1), (b, r2, z, -1)]:
        pp = pt + side[0] * rad
        rings = np.linspace(0, 1, max(2, 1 + ceil(rad / step)))[::sign]
        ps = pt + (pp - pt) * rings[:, None, None]
        grid(c, ps, k, n=np.broadcast_to(nrm, ps.shape))


def cyl(c, x, y, z, r, h, k=0, r2=None, m=24, step=0.12):
    rod(c, (x, y, z - h / 2), (x, y, z + h / 2), r, k, r2, m, step)


def ring(c, x, y, z, r, th, k=2, m=48, vert=False):
    a, b = np.meshgrid(np.linspace(0, tau, m + 1), np.linspace(0, tau, 9))
    n = np.stack([np.cos(a) * np.cos(b), np.sin(a) * np.cos(b), np.sin(b)], axis=2)
    p = np.stack([np.cos(a) * r, np.sin(a) * r, a * 0], axis=2) + th * n
    if vert:
        p = p[:, :, [0, 2, 1]]
        n = n[:, :, [0, 2, 1]]
    grid(c, p + [x, y, z], k, n=n)


def soft(c, x, y, z, w, d, h, k=5, e=0.35, lean=0, rot=0, m=32):
    a, b = np.meshgrid(
        np.linspace(0, tau, m + 1),
        np.linspace(-pi / 2 + 0.0001, pi / 2 - 0.0001, m // 2 + 1),
    )

    def powr(f, g):
        return np.sign(f) * np.abs(f) ** g

    def coords(g, size):
        u, v, t = (
            powr(np.cos(a) * np.cos(b), g) * size[0],
            powr(np.sin(a) * np.cos(b), g) * size[1],
            powr(np.sin(b), g) * size[2],
        )
        v, t = v * cos(lean) - t * sin(lean), v * sin(lean) + t * cos(lean)
        return np.stack(
            [u * cos(rot) - v * sin(rot), v * cos(rot) + u * sin(rot), t], axis=2
        )

    grid(
        c,
        [x, y, z] + coords(e, [w / 2, d / 2, h / 2]),
        k,
        n=coords(2 - e, [1 / w, 1 / d, 1 / h]),
    )


gold = "dcaa59"
brass = "b88142"
oak = "925330"
dark = "452618"
ink = "191b1a"
ivory = "fce9c7"
teal = (
    "315e70"
    if kirill
    else "345578"
    if slava
    else "366356"
    if damir
    else "3b536d"
    if valera
    else "285253"
)
trim = (
    "173748"
    if kirill
    else "162f50"
    if slava
    else "163f36"
    if damir
    else "203446"
    if valera
    else "163637"
)
white = "ffffff"


def bar(x, y, z, w, d, h):
    box(gold, x, y, z, w, d, h, 2)


def frame(x, y, z, w, h, t, c, k):
    for j in [-1, 1]:
        box(c, x + j * (w - t) / 2, y, z, t, 0.027, h, k, 0.05)
        box(c, x, y, z + j * (h - t) / 2, w - 2 * t, 0.027, t, k, 0.05)


part = "Стены и карнизы"
quad("b57344", (0, 0, 0), (6.1, 0, 0), (0, 5.9, 0), 6, 0.044)
quad("eadcc6", (0, 0, 3.25), (6.1, 0, 0), (0, -5.9, 0), 0, 0.085)
side_spans = [(-2.95, 2.95)]
if side_door is not None:
    side_spans = [(-2.95, side_door - 0.61), (side_door + 0.61, 2.95)]
for j in [-1, 1]:
    # The two rooms meet at a real opening, including in the low wall panels.
    opening = door_x if j == -1 and not kirill else next_door
    spans = (
        [(-3.05, 3.05)]
        if opening is None
        else [(-3.05, opening - 0.61), (opening + 0.61, 3.05)]
    )
    for lo, hi in spans:
        quad(
            teal,
            ((lo + hi) / 2, j * 2.95, 1.625),
            ((hi - lo) * j, 0, 0),
            (0, 0, 3.25),
            0,
            0.037,
        )
    if opening is not None:
        quad(teal, (opening, j * 2.95, 2.795), (j * 1.22, 0, 0), (0, 0, 0.91), 0, 0.04)
    for z, h, d, c in [
        (0.41, 0.82, 0.04, trim),
        (0.09, 0.18, 0.09, dark),
        (0.198, 0.024, 0.10, brass),
        (0.81, 0.08, 0.092, oak),
        (0.86, 0.018, 0.10, gold),
        (3.19, 0.12, 0.128, ivory),
        (3.105, 0.035, 0.075, brass),
        (3.23, 0.04, 0.31, ivory),
    ]:
        for lo, hi in spans if z < 2.34 else [(-3.05, 3.05)]:
            box(
                c,
                (lo + hi) / 2,
                j * (2.95 - d / 2),
                z,
                hi - lo,
                d,
                h,
                int(c == oak),
                0.085,
            )
        for lo, hi in side_spans if j > 0 and z < 2.34 else [(-2.95, 2.95)]:
            box(
                c,
                j * (3.05 - d / 2),
                (lo + hi) / 2,
                z,
                d,
                hi - lo,
                h,
                int(c == oak),
                0.085,
            )
    for i in range(-5, 6):
        if opening is not None and abs(0.54 * i - opening) < 0.87:
            continue
        frame(0.54 * i, j * 2.889, 0.49, 0.5, 0.5, 0.022, "36605b", 0)
    for i in range(-5, 6):
        if j > 0 and side_door is not None and abs(0.53 * i - side_door) < 0.64:
            continue
        box("335552", j * 2.99, 0.53 * i, 0.5, 0.035, 0.045, 0.58)
for lo, hi in side_spans:
    quad(
        teal if private else "345856",
        (3.05, (lo + hi) / 2, 1.625),
        (0, lo - hi, 0),
        (0, 0, 3.25),
        0,
        0.07,
    )
if side_door is not None:
    quad(teal, (3.05, side_door, 2.795), (0, -1.22, 0), (0, 0, 0.91), 0, 0.04)
for y, dy, z, dz in [
    (-1.95, 2, 1.625, 3.25),
    (2.525, 0.85, 1.625, 3.25),
    (0.575, 3.05, 0.44, 0.88),
    (0.575, 3.05, 3.065, 0.37),
]:
    quad(teal if private else "446660", (-3.05, y, z), (0, dy, 0), (0, 0, dz), 0, 0.065)
part = "Окно • пятый этаж"
# Place the peak of Damir's tower underneath the top crossbar.
if kirill:
    view_x, view_z, view_w, view_h = -3.18, 1.94, 3.54, 2.36
elif damir:
    view_x, view_z, view_w, view_h = -3.16, 1.51, 4.08, 2.72
elif slava:
    view_x, view_z, view_w, view_h = -3.165, 2.165, 3.45, 2.56
elif not private:
    view_x, view_z, view_w, view_h = -3.18, 1.77, 3.54, 2.36
elif sergey:
    view_x, view_z, view_w, view_h = -3.25, 1.86, 4.76, 2.38
else:
    view_x, view_z, view_w, view_h = -3.25, 1.75, 3.45, 2.38
quad(white, (view_x, 0.575, view_z), (0, view_w, 0), (0, 0, view_h), 11)
for y in [-0.95, 2.1, -0.28, 1.66]:
    box(ivory, -3.05, y, 1.88, 0.21, 0.08, 2.09, 0, 0.06)
    box("b89b72", -2.94, y, 1.88, 0.026, 0.021, 2.05)
for z in [0.9, 2.51, 2.87]:
    box(ivory, -3.05, 0.575, z, 0.215, 3.13, 0.076)
box(ivory, -2.945, 0.575, 0.877, 0.45, 3.33, 0.092)
for y in [-0.33, 1.71]:
    rod(brass, (-2.94, y, 1.71), (-2.86, y, 1.71), 0.018, 2)
    cyl(gold, -2.86, y, 1.65, 0.012, 0.14, 2)
for i in range(28):
    y = -0.54 + i * 0.082
    soft("c5bca3", -2.865, y, 0.474, 0.16, 0.069, 0.57, 0, 0.34, m=12)
for z in [0.26, 0.68]:
    rod(ivory, (-2.88, -0.65, z), (-2.88, 1.83, z), 0.029)
rod(gold, (-2.76, -1.4, 2.998), (-2.76, 2.55, 2.998), 0.022, 2)
for j in [-1, 1]:
    soft(brass, -2.76, 0.575 + j * 2, 3, 0.097, 0.14, 0.097, 2, 1, m=14)
    u, v = np.meshgrid(np.linspace(0, 1, 105), np.linspace(0, 1, 50))
    fold = np.sin(12 * pi * u + 0.48 * np.sin(v * 7))
    p = np.stack(
        [
            -2.77 + 0.076 * fold + 0.012 * np.sin(24 * pi * u) - 0.045 * v,
            0.575 + j * (1.9 - u * (0.48 + 0.18 * v + 0.09 * np.cos(6 * v))),
            0.05 + v * 2.92 + 0.016 * fold * (1 - v),
        ],
        axis=2,
    )
    grid(
        "bf8139"
        if slava
        else "842d42"
        if damir or kirill
        else "ad6942"
        if valera
        else "a96a36",
        p[:, ::-j],
        5,
    )
    for i in range(7):
        y = 0.575 + j * (1.9 - i * 0.113)
        ring(brass, -2.76, y, 2.99, 0.039, 0.006, 2, 16, True)
part = "Галерея"
for i, x in enumerate(
    portraits, start=4 if kirill else 3 if sergey else 2 if slava else int(damir)
):
    z = 1.69
    box(dark, x, 2.904, z, 0.731, 0.08, 1.52, 1, 0.047)
    frame(x, 2.852, z, 0.73, 1.52, 0.045, oak, 1)
    frame(x, 2.835, z, 0.717, 1.507, 0.013, gold, 2)
    frame(x, 2.837, z, 0.643, 1.438, 0.016, brass, 2)
    quad("d1b892", (x, 2.857, z), (0.64, 0, 0), (0, 0, 1.43), 0, 0.032)
    extra = 0.094 if i == 4 else 0
    quad("352218", (x, 2.847, z), (0.444 + extra, 0, 0), (0, 0, 1.396), 0, 0.05)
    frame(x, 2.839, z, 0.45 + extra, 1.397, 0.009, gold, 2)
    frame(x, 2.827, z, 0.372 + extra, 1.358, 0.012, dark, 1)
    if i == 4:
        # Keep the original framing at the hair and chin. Open out the figure
        # across the collar, with the same UV grid on both canvases.
        u, v = np.meshgrid(np.linspace(0, 1, 25), np.linspace(0, 1, 145))
        t = np.clip((0.825 - v) / 0.044, 0, 1)
        width = 1 + 0.188 * t * t * (3 - 2 * t)
        grid(
            white,
            np.stack(
                [x + (u - 0.5) * 0.447, 2.839 + 0 * u, z + (v - 0.5) * 1.34], axis=2
            ),
            64,
            np.stack([0.5 + (u - 0.5) / width, v], axis=2),
        )
    else:
        quad(
            white,
            (x, 2.839, z),
            (0.353, 0, 0),
            (0, 0, 1.34),
            10,
            0.031,
            (i * 0.25 + 0.0009, 0, 0.2482, 1),
        )
    if private:
        rod(gold, (x, 2.95, 2.58), (x, 2.62, 2.58), 0.018, 2)
        rod(gold, (x - 0.26, 2.62, 2.58), (x + 0.26, 2.62, 2.58), 0.043, 2)
        box("ffd799", x, 2.61, 2.54, 0.48, 0.03, 0.01, 4)
        continue
    if i < 3:
        rod(gold, (x - 0.37, 2.85, 2.89), (x + 0.37, 2.85, 2.89), 0.011, 2)
        for j in [-1, 1]:
            soft(gold, x + j * 0.369, 2.85, 2.89, 0.044, 0.036, 0.036, 2, 1, m=12)
        u, v = np.meshgrid(np.linspace(0, 1, 51), np.linspace(0, 1, 15))
        grid(
            white,
            np.stack(
                [
                    x + 0.646 * (u - 0.5),
                    2.85 + 0.013 * np.cos(u * 22 + v * 1.5) - 0.02 * (1 - v),
                    2.554 + 0.329 * v - 0.014 * np.sin(u * 3.14) * (1 - v),
                ],
                axis=2,
            ),
            14 + i,
        )
    elif i == 3:
        px = x - 0.179
        ring(gold, px, 2.83, 2.71, 0.132, 0.013, 2, 56, True)
        rod(gold, (px, 2.83, 2.58), (px, 2.83, 2.84), 0.012, 2)
        for j in [-1, 1]:
            rod(gold, (px, 2.83, 2.7), (px + j * 0.096, 2.83, 2.618), 0.011, 2)
        # Moscow shield with pointed lower edge
        u, v = np.meshgrid(np.linspace(0, 1, 33), np.linspace(0, 1, 20))
        cut = 0.17 * np.abs(2 * u - 1) ** 2 + 0.13 * np.abs(2 * u - 1) ** 12
        h = cut + v * (1 - cut)
        grid(
            white,
            np.stack(
                [x + 0.18 + (u - 0.5) * 0.303, 2.83 + 0 * u, 2.53 + h * 0.35], axis=2
            ),
            17,
            np.stack([u, h], axis=2),
        )
    elif i == 4:
        # Lesser arms of Saint Petersburg. Crop the anchors and sceptre out of
        # the city flag with UVs on a bowed shield, above the shared portrait only.
        u, v = np.meshgrid(np.linspace(-1, 1, 81), np.linspace(0, 1, 25))
        edge = np.abs(u)
        cut = 0.109 * (1 - np.exp(-10 * edge)) + 0.05 * edge**5 + 0.13 * edge**16
        h = cut + v * (1 - cut)
        face = np.stack(
            [x + 0.176 * u, 2.833 - 0.022 * (1 - u * u), 2.516 + 0.387 * h], axis=2
        )
        grid(white, face, 72, np.stack([0.5 + 0.389 * u, h], axis=2))

        # Rolled metal lip and dark side wall, visible from the sofa and window.
        border = np.concatenate(
            [face[0, :-1], face[:-1, -1], face[-1, :0:-1], face[:0:-1, 0], face[0, :1]]
        )
        expand = (border - [x, 0, 2.71]) * [1, 0, 1]
        rim = border + 0.023 * expand - [0, 0.003, 0]
        outer = border + 0.046 * expand + [0, 0.002, 0]
        grid(gold, np.stack([outer, rim, border]), 2)
        grid(brass, np.stack([outer + [0, 0.042, 0], outer]), 2)
    rod(brass, (x, 2.95, 3.009), (x, 2.61, 3.009), 0.012, 2)
    rod(gold, (x - 0.246, 2.61, 3), (x + 0.246, 2.61, 3), 0.034, 2)
    box("ffda92", x, 2.624, 2.971, 0.448, 0.026, 0.015, 4)
part = "Кожаный диван"
leather = "a45127"
for x in [-1.6, 0, 1.6]:
    for y in [2.03, 2.7]:
        cyl(dark, x, y, 0.095, 0.052, 0.17, 1, 0.069)
soft("723416", 0, 2.37, 0.238, 3.55, 0.97, 0.25, 5, 0.24, m=60)
soft(leather, 0, 2.713, 0.57, 3.52, 0.245, 0.66, 5, 0.28, m=48)
for j in [-1, 1]:
    soft(leather, 1.697 * j, 2.35, 0.49, 0.249, 1, 0.562, 5, 0.38, m=36)
    rod("c0773b", (1.7 * j, 1.93, 0.74), (1.7 * j, 2.69, 0.74), 0.012, 5)
    for i in range(7):
        soft(brass, 1.69 * j, 1.851, 0.35 + i * 0.055, 0.022, 0.021, 0.022, 2, 1, m=10)
for x in [-1.042, 0, 1.042]:
    soft("b46534", x, 2.29, 0.418, 1.04, 0.862, 0.214, 5, 0.32, m=52)
    soft(leather, x, 2.57, 0.685, 1.045, 0.256, 0.504, 5, 0.38, -0.16, m=52)
    rod("cf8246", (x - 0.464, 1.859, 0.422), (x + 0.464, 1.859, 0.422), 0.006, 5)
    for i in [-1, 0, 1]:
        soft("673219", x + 0.253 * i, 2.424, 0.704, 0.032, 0.022, 0.032, 5, 1, m=12)
# Leave the two end seats clear in Damir's room only.
for j in (() if damir and "--echo" not in sys.argv else (-1, 1)):
    soft(
        "164443",
        1.31 * j,
        2.205,
        0.703,
        0.508,
        0.228,
        0.48,
        5,
        0.54,
        -0.22,
        j * 0.42,
        m=40,
    )
    soft(
        "d3a66a",
        0.944 * j,
        2.157,
        0.648,
        0.371,
        0.224,
        0.348,
        5,
        0.53,
        -0.25,
        j * 0.15,
        m=36,
    )
part = "Ковёр"
quad(white, (0, 0.075, 0.016), (3.86, 0, 0), (0, 3.36, 0), 18, 0.035)
for j in [-1, 1]:
    for i in range(133):
        y = -1.582 + i * 0.025
        quad(
            "cda87b",
            (1.961 * j, y, 0.012),
            (0.073 + random.random() * 0.025, 0, 0),
            (0, 0.017, 0),
            5,
        )
part = "Дубовый стол"
ty = 0.07 if private else -0.48
cyl(ink, 0, ty, 0.058, 0.414, 0.075, 2, 0.361, 64, 0.058)
ring(gold, 0, ty, 0.082, 0.376, 0.01, 2)
cyl(dark, 0, ty, 0.37, 0.163, 0.61, 1, 0.112, 48, 0.048)
for i in range(24):
    a = tau * i / 24
    rod(
        oak,
        (0.163 * cos(a), ty + 0.163 * sin(a), 0.11),
        (0.112 * cos(a), ty + 0.112 * sin(a), 0.645),
        0.013,
        1,
    )
for z, r in [(0.126, 0.177), (0.637, 0.137)]:
    cyl(brass, 0, ty, z, r, 0.038, 2)
cyl(oak, 0, ty, 0.71, 0.67, 0.092, 1, 0.718, 96, 0.058)
cyl("754222", 0, ty, 0.765, 0.773, 0.065, 1, 0.778, 128, 0.054)
for z, r, t, c in [
    (0.752, 0.774, 0.009, brass),
    (0.784, 0.777, 0.006, gold),
    (0.798, 0.775, 0.008, oak),
    (0.803, 0.712, 0.0027, brass),
]:
    ring(c, 0, ty, z, r, t, 2, 128)
# A subdivided top with Cartesian UVs for the wood grain
u, v = np.meshgrid(np.linspace(-1, 1, 145), np.linspace(-1, 1, 145))
a, b = u * np.sqrt(1 - v * v / 2), v * np.sqrt(1 - u * u / 2)
if kirill:
    from kirill import carved_top

    carved_top(grid, ty, a, b)
else:
    grid(
        white,
        np.stack([a * 0.775, ty + b * 0.775, 0.802 + 0 * u], axis=2),
        19,
        np.stack([a * 0.5 + 0.5, b * 0.5 + 0.5], axis=2),
    )
part = "Krombacher Pils"
silver = "e5e2d9"


def krombacher(x, y, base, turn):
    # Shoulder and rolled aluminium rims. Front label projection, repeated on the back.
    r = 0.052
    profile = [
        (0, 0.74),
        (0.012, 0.814),
        (0.024, 0.819),
        (0.044, 0.938),
        (0.062, 1),
        (0.2, 1),
        (0.4, 1),
        (0.6, 1),
        (0.8, 1),
        (0.878, 1),
        (0.902, 0.972),
        (0.942, 0.827),
        (0.971, 0.791),
        (0.991, 0.797),
    ]
    for j in [0, 1]:
        t, h = np.meshgrid(np.linspace(-pi / 2, pi / 2, 41), [p[0] for p in profile])
        rr = np.array([p[1] for p in profile])[:, None]
        ang = t + turn + pi * j
        p = np.stack(
            [x + r * rr * np.sin(ang), y - r * rr * np.cos(ang), base + h * 0.273],
            axis=2,
        )
        grid(
            white,
            p,
            12,
            np.stack([0.5 + 0.47 * rr * np.sin(t), 0.016 + 0.969 * h], axis=2),
        )
    top = base + 0.269
    for z, rad, t in [
        (base + 0.003, 0.039, 0.003),
        (top, 0.041, 0.0026),
        (top - 0.003, 0.034, 0.0013),
    ]:
        ring(silver, x, y, z, rad, t, 3)
    cyl("bcb8ab", x, y, top - 0.0045, 0.041, 0.002, 3, m=48, step=0.006)
    soft("646259", x, y - 0.017, top - 0.003, 0.028, 0.022, 0.002, 3, 0.75, m=20)
    soft(silver, x, y - 0.017, top - 0.0024, 0.026, 0.02, 0.002, 3, 0.75, m=20)
    soft("f0ede8", x, y + 0.006, top - 0.0006, 0.019, 0.037, 0.003, 3, 0.68, m=26)
    soft("665f55", x, y + 0.013, top + 0.001, 0.011, 0.012, 0.0012, 3, 1, m=18)
    cyl(silver, x, y, top + 0.001, 0.0035, 0.002, 3)


if not private:
    for x, y, turn in [(-0.239, -0.604, 0.15), (0.009, -0.439, -0.2)]:
        cyl("563421", x, y, 0.806, 0.091, 0.007, 1, m=48, step=0.016)
        ring("ba9660", x, y, 0.81, 0.083, 0.002, 2)
        krombacher(x, y, 0.811, turn)
part = "Чек"
u, v = np.meshgrid(np.linspace(0, 1, 17), np.linspace(0, 1, 38))
a = (u - 0.5) * 0.167
b = (v - 0.5) * 0.372
grid(
    white,
    np.stack(
        [
            0.182 + 0.966 * a + 0.259 * b,
            -0.834 - 0.259 * a + 0.966 * b,
            0.804 + 0.009 * v**13 + 0.003 * (2 * u - 1) ** 6 + 0.0007 * np.sin(v * 18),
        ],
        axis=2,
    ),
    13,
    np.stack([0.128 + 0.154 * v + u * (0.68 - 0.177 * v), 0.012 + 0.834 * v], axis=2),
)
part = "Торшер"


def lamp(x, y):
    cyl(ink, x, y, 0.044, 0.243, 0.082, 2, 0.213)
    cyl(brass, x, y, 0.94, 0.021, 1.79, 2)
    for z, r, h in [(0.106, 0.09, 0.07), (1.49, 0.051, 0.09), (1.9, 0.024, 0.15)]:
        cyl(gold, x, y, z, r, h, 2)
    t, v = np.meshgrid(np.linspace(0, tau, 177), np.linspace(0, 1, 12))
    r = 0.324 - 0.125 * v + 0.005 * np.cos(88 * t)
    grid(
        "ffe4ac",
        np.stack([x + r * np.cos(t), y + r * np.sin(t), 1.51 + 0.422 * v], axis=2),
        4,
    )
    for z, r in [(1.51, 0.324), (1.93, 0.2)]:
        ring(brass, x, y, z, r, 0.009, 2)


lamp_xy = (-2.28, -2.16) if private else (2.36, -2.50)
lamp(*lamp_xy)
part = "Фикус"


def plant(x, y, z, s):
    cyl("b26036", x, y, z + 0.21 * s, 0.162 * s, 0.402 * s, 5, 0.215 * s, 36)
    cyl("36221c", x, y, z + 0.415 * s, 0.212 * s, 0.024 * s)
    ring("cc7d52", x, y, z + 0.391 * s, 0.215 * s, 0.021 * s, 5)
    for j in range(4):
        a = tau * j / 4

        def stem(v):
            return np.array(
                [
                    x + 0.196 * s * cos(a) * v,
                    y + 0.196 * s * sin(a) * v,
                    z + s * (0.41 + v * (1.16 - j * 0.174)),
                ]
            )

        rod("69562b", stem(0), stem(1), 0.012 * s, 1, 0.006 * s)
        for i in range(12):
            q = i * 2.39 + a
            v = stem(0.16 + i * 0.076)
            u, t = np.meshgrid(np.linspace(0, 1, 11), np.linspace(-1, 1, 7))
            l = random.uniform(0.25, 0.42) * s
            w = np.sin(pi * u) ** 0.76 * l * 0.23
            p = (
                v
                + (u * l)[..., None] * [cos(q), sin(q), 0]
                + (w * t)[..., None] * [-sin(q), cos(q), 0]
            )
            p[:, :, 2] += l * (
                0.69 * u
                - 0.84 * u * u
                + 0.13 * np.abs(t) * np.sin(pi * u)
                + 0.13 * u * j
            )
            grid(random.choice(["355f26", "547932", "264724", "819441"]), p, 7)


if private:
    if not valera:
        plant(-2.505 if sergey else -2.282, 2.248, 0.012, 1.13)
else:
    import knife, spectacles
    from winter import build as build_winter

    def shared_part(name):
        global part
        part = name

    build_winter(shared_part, grid, rod, cyl, ring, soft)
    knife.build(shared_part, grid)
    if "--echo" not in sys.argv:
        from sergey import build_computer

        def desk_part(name):
            shared_part("Таблицы • " + name)

        build_computer(desk_part, box, quad, cyl, rod, ring, soft, screen=117)

part = "Портрет судьи"
# The left bay on the east wall, viewed from the room. Screen right is -Y.
cy, cz = 0.75, 2.42
box(dark, 3.01, cy, cz, 0.078, 1.68, 1.16, 1, 0.05)
for width, height, thickness, x, color, layer in [
    (1.68, 1.16, 0.056, 2.96, oak, 1),
    (1.664, 1.144, 0.012, 2.944, gold, 2),
    (1.57, 1.05, 0.009, 2.945, brass, 2),
]:
    for side in (-1, 1):
        box(
            color,
            x,
            cy + side * (width - thickness) / 2,
            cz,
            0.027,
            thickness,
            height,
            layer,
            0.05,
        )
        box(
            color,
            x,
            cy,
            cz + side * (height - thickness) / 2,
            0.027,
            width - 2 * thickness,
            thickness,
            layer,
            0.05,
        )
quad(white, (2.961, cy, cz), (0, -1.566, 0), (0, 0, 1.044), 21, 0.03)


def wall_caption(text, center_y, center_z, width):
    """Extrude Cyrillic type in Blender and export it as regular two-by-two patches."""
    curve = bpy.data.curves.new(text, "FONT")
    curve.body = text
    font = bpy.data.fonts.load(
        os.environ.get(
            "ROOM_FONT", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
        )
    )
    curve.font = font
    curve.resolution_u = 5
    curve.extrude = 0.045
    obj = bpy.data.objects.new(text, curve)
    sc.collection.objects.link(obj)
    bpy.context.view_layer.update()
    mesh = obj.to_mesh()
    verts = np.array([v.co[:] for v in mesh.vertices])
    extent = np.ptp(verts, axis=0)
    verts -= (verts.min(axis=0) + verts.max(axis=0)) / 2
    verts *= width / extent[0]
    points = verts[:, [2, 0, 1]] * [-1, -1, 1] + [3.04, center_y, center_z]
    # Bisect the edge opposite A to match the web mesh's quad indexing.
    for tri in mesh.loop_triangles:
        a, b, c = points[list(tri.vertices)]
        normal = np.cross(b - a, c - a)
        if np.linalg.norm(normal) > 1e-10:
            grid(
                white,
                [[a, b], [c, (b + c) / 2]],
                8,
                n=np.broadcast_to(normal, (2, 2, 3)),
            )
    obj.to_mesh_clear()
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve)
    bpy.data.fonts.remove(font)


part = "АНАЛ ТАНАШЕВ"
wall_caption(part, cy, cz - 0.785, 1.54)


def book_rows(yc):
    for z in (0.773, 1.228, 1.683, 2.138):
        y = yc - 0.762
        for i in range(18):
            w = random.uniform(0.036, 0.103)
            h = random.uniform(0.226, 0.381)
            if y + w > yc + 0.8:
                break
            if i == 8:
                y += 0.18
            if y + w > yc + 0.8:
                break
            x = random.uniform(2.607, 2.671)
            col = random.choice(
                [
                    "944d30",
                    "543e37",
                    "365750",
                    "1b303a",
                    "c8af83",
                    "694a26",
                    "7b3324",
                ]
            )
            yield x, y, z, w, h, col
            y += w


part = "Книжные полки"
# Keep the original RNG sequence so the remaining books stay in their places.
list(book_rows(0.59))
yc = -1.23
box(dark, 2.984, yc, 1.33, 0.105, 1.76, 2.648, 1)
for j in [-1, 1]:
    box(oak, 2.78, yc + 0.849 * j, 1.33, 0.46, 0.063, 2.647, 1)
for z in [0.115, 0.773, 1.228, 1.683, 2.138, 2.593]:
    box(oak, 2.78, yc, z, 0.49, 1.76, 0.06, 1)
for x, y, z, w, h, col in book_rows(yc):
    box(col, x + 0.126, y + w / 2, z + 0.03 + h / 2, 0.252, w - 0.003, h, 5)
    for off in [0.045, h - 0.052]:
        box(gold, x - 0.001, y + w / 2, z + 0.03 + off, 0.004, w * 0.82, 0.006, 2)
if not private:
    part = "Дверцы нижней полки"
    spectacles.doors(box, rod, soft, gold, yc)
    part = "Розовые очки"
    spectacles.build(grid)
part = "Альбом корешей"
# The gap in the second row, with the gilded spine just past the shelf edge.
# Material 9 lets the viewer lift this whole volume out while reading.
by, bz = -1.36, 1.443
leather = "982b34"
box(ivory, 2.681, by, bz, 0.294, 0.087, 0.35, 9)
for side in [-1, 1]:
    box(leather, 2.665, by + side * 0.05, bz, 0.335, 0.013, 0.37, 9)
box(leather, 2.508, by, bz, 0.034, 0.112, 0.37, 9)
for offset in [-0.154, -0.141, 0.141, 0.154]:
    box(gold, 2.49, by, bz + offset, 0.004, 0.104, 0.005, 9)
for side in [-1, 1]:
    for dz in [-1, 1]:
        rod(
            gold,
            (2.488, by + side * 0.029, bz),
            (2.488, by, bz + dz * 0.043),
            0.003,
            9,
            m=8,
        )
part = "Наличники"
for side in [-1, 1]:
    box(dark, door_x + side * 0.669, -2.881, 1.228, 0.12, 0.138, 2.456, 1)
    box(oak, door_x + side * 0.666, -2.792, 1.228, 0.085, 0.043, 2.456, 1)
    bar(door_x + side * 0.641, -2.766, 1.228, 0.008, 0.01, 2.456)
    for z in [0.26, 1.13, 2.1]:
        if side == (1 if private and not kirill else -1):
            cyl(brass, door_x + side * 0.607, -2.88, z, 0.02, 0.15, 2)
box(dark, door_x, -2.884, 2.406, 1.475, 0.132, 0.132, 1)
box(oak, door_x, -2.794, 2.415, 1.519, 0.063, 0.078, 1)
bar(door_x, -2.763, 2.375, 1.46, 0.01, 0.012)
part = "Дверь"
# Both sides are modelled. Layers 22 and 23 rotate around the same hinge.
box(dark, door_x, -2.95, 1.17, 1.224, 0.076, 2.34, 22, 0.046)
handle = door_x + (-0.466 if private and not kirill else 0.466)
for j in [-1, 1]:
    for z in [0.61, 1.73]:
        box("74432b", door_x, -2.95 + j * 0.046, z, 1.052, 0.024, 0.944, 22, 0.04)
        frame(door_x, -2.95 + j * 0.062, z, 1.046, 0.939, 0.043, oak, 22)
        frame(door_x, -2.95 + j * 0.065, z, 0.958, 0.849, 0.012, brass, 23)
        frame(door_x, -2.95 + j * 0.061, z, 0.89, 0.782, 0.018, dark, 22)
    box(brass, handle, -2.95 + j * 0.063, 1.11, 0.082, 0.044, 0.264, 23, 0.018)
    rod(
        gold,
        (handle, -2.95 + j * 0.079, 1.15),
        (handle, -2.95 + j * 0.155, 1.15),
        0.026,
        23,
    )
    rod(
        gold,
        (handle, -2.95 + j * 0.155, 1.15),
        (handle + (0.186 if private else -0.186), -2.95 + j * 0.155, 1.15),
        0.022,
        23,
    )
    rod(
        ink,
        (handle, -2.95 + j * 0.083, 1.043),
        (handle, -2.95 + j * 0.087, 1.043),
        0.011,
        22,
    )
part = "Проигрыватель"
for x in [0.2, 2.24]:
    for y in [-2.7, -2.262]:
        cyl(ink, x, y, 0.175, 0.033, 0.34, 2)
box(oak, 1.22, -2.48, 0.57, 2.27, 0.64, 0.59, 1)
for i in range(55):
    box(dark, 0.137 + i * 0.04, -2.149, 0.57, 0.019, 0.03, 0.502, 1)
for x in [0.41, 2.031]:
    box(ink, x, -2.5, 1.13, 0.415, 0.439, 0.534, 5)
    for z, r in [(1.061, 0.158), (1.287, 0.05)]:
        for dy, dr, col in [
            (0, 1, brass),
            (0.012, 0.96, "303030"),
            (0.031, 0.37, "121212"),
        ]:
            rod(col, (x, -2.292 + dy, z), (x, -2.26 + dy, z), r * dr, 2, m=36)
box("34261d", 1.224, -2.48, 0.919, 0.852, 0.56, 0.11, 1)
cyl(ink, 1.28, -2.48, 0.993, 0.26, 0.038, 3, m=64)
for i in range(14):
    ring("363634", 1.28, -2.48, 1.013, 0.09 + i * 0.012, 0.0018, 3, 64)
cyl("ee7732", 1.28, -2.48, 1.015, 0.082, 0.006)
rod(silver, (0.883, -2.639, 1.051), (1.087, -2.355, 1.044), 0.012, 3)
if not sergey:
    ring(brass, 1.22, -2.83, 2.233, 0.443, 0.035, 2, 64, True)
    rod(ivory, (1.22, -2.905, 2.233), (1.22, -2.835, 2.233), 0.44, 0, m=64)
    for i in range(12):
        a = tau * i / 12
        rod(
            dark,
            (1.22 + 0.35 * cos(a), -2.812, 2.233 + 0.35 * sin(a)),
            (1.22 + 0.4 * cos(a), -2.812, 2.233 + 0.4 * sin(a)),
            0.009,
        )
    for dx, dz in [(0.23, 0.14), (-0.303, 0.206)]:
        rod(ink, (1.22, -2.78, 2.233), (1.22 + dx, -2.78, 2.233 + dz), 0.014)
part = "Афиша • Макс Корж"
# Looking towards the turntable, screen right is the negative X direction.
box(ink, 0, -2.917, 1.74, 1.18, 0.06, 1.46, 1)
frame(0, -2.846, 1.74, 1.18, 1.46, 0.03, dark, 1)
frame(0, -2.831, 1.74, 1.15, 1.43, 0.009, gold, 2)
quad(white, (0, -2.851, 1.74), (-1.12, 0, 0), (0, 0, 1.4), 20, 0.035)
part = "Люстра"
cyl(brass, 0, -0.52, 3.217, 0.206, 0.063, 2, 0.245)
cyl(dark, 0, -0.52, 3.067, 0.02, 0.312, 2)
for r in [0.26, 0.35, 0.76, 0.799]:
    ring("c5a57a", 0, -0.52, 3.235, r, 0.014, 2, 72)
for r, z in [(0.468, 2.877), (0.461, 2.916), (0.452, 2.886)]:
    ring(gold, 0, -0.52, z, r, 0.009, 2, 72)
cyl(brass, 0, -0.52, 2.89, 0.089, 0.129, 2, 0.055)
soft(gold, 0, -0.52, 2.814, 0.098, 0.098, 0.124, 2, 1, m=18)
for i in range(8):
    a = pi * (i + 0.5) / 4
    x = 0.461 * cos(a)
    y = 0.461 * sin(a)
    rod(brass, (0, -0.52, 2.9), (x, y - 0.52, 2.9), 0.012, 2)
    cyl(brass, x, y - 0.52, 2.904, 0.048, 0.077, 2, 0.061)
    soft("ffe1a0", x, y - 0.52, 3.032, 0.178, 0.178, 0.198, 4, 0.93, m=20)
    if i % 2 == 0:
        rod(gold, (0, -0.52, 3.17), (x, y - 0.52, 2.913), 0.006, 2)
if private:
    shared = {
        "Стены и карнизы",
        "Окно • пятый этаж",
        "Галерея",
        "Ковёр",
        "Дубовый стол",
        "Люстра",
        "Торшер",
        "Фикус",
        "Наличники",
        "Дверь",
    }
    if valera or damir:
        shared.add("Кожаный диван")
    if slava or sergey:
        shared.add("Проигрыватель")
    groups = {key: items for key, items in groups.items() if key[0] in shared}
    # Collection uses the same modelling helpers and export pipeline.

    def select_part(name):
        global part
        part = name

    if kirill:
        from kirill import furnish, bed
        from accord import build as accord

        accord(select_part, grid)

        furnish(select_part, grid, box, rod, cyl, ring, soft, ty)
        bed(select_part, grid, box, cyl, soft)
    elif sergey:
        from sergey import build_still_life, build_computer
        from jersey import build_jersey

        from threshold import tape

        part = "Закулисье • малярная лента"
        tape(grid, inside=False)

        part = "Карта путешествий Сергея"
        x, z = 1.575, 1.837
        w, h = 1.76, 0.99
        box(dark, x, 2.907, z, w + 0.094, 0.068, h + 0.094, 1, 0.06)
        frame(x, 2.852, z, w + 0.094, h + 0.094, 0.047, oak, 1)
        frame(x, 2.836, z, w + 0.091, h + 0.091, 0.009, gold, 2)
        frame(x, 2.836, z, w + 0.016, h + 0.016, 0.011, brass, 2)
        quad(white, (x, 2.862, z), (w, 0, 0), (0, 0, h), 30, 0.032)
        for side in (-1, 1):
            cx = x + side * 0.33
            rod(brass, (cx, 2.95, 2.56), (cx, 2.655, 2.56), 0.014, 2)
        rod(gold, (x - 0.52, 2.655, 2.56), (x + 0.52, 2.655, 2.56), 0.038, 2)
        box(ivory, x, 2.647, 2.527, 0.99, 0.034, 0.012, 4)
        build_jersey(select_part, grid, ty)

        build_still_life(select_part, grid, rod, ring, cyl, soft, ty)
        build_computer(select_part, box, quad, cyl, rod, ring, soft)
    elif slava:
        from slava import build_table, build_balloon
        from amsterdam import build as opener

        opener(select_part, grid)

        build_table(select_part, grid, ty)
        build_balloon(select_part, grid)
    elif damir:
        from damir import build_bag, build_cabinet, build_dish
        if "--echo" not in sys.argv:
            import kaka, scaletta

            kaka.build(select_part, grid)
            scaletta.build(select_part, grid)

        build_cabinet(select_part, box, cyl, rod, soft, frame, grid, krombacher)
        build_dish(select_part, grid, soft, ty)
        build_bag(select_part, grid, ty)
    else:
        from collection import build
        from display import baton
        import madara, hashirama

        # The second sofa stops before the portrait, leaving a clear strip
        # of wall between the right arm and the outer edge of the frame.
        madara_x, hashirama_x = -0.67, -0.99
        if "--echo" not in sys.argv:
            for (name, c, k), patches in list(groups.items()):
                if name == "Кожаный диван":
                    groups[("Диван Хаширамы", c, k)] = patches
            # The characters' local axes are a half turn apart. A matching
            # head rotation aligns their eyes across the table.
            gaze = math.atan2(madara_x - hashirama_x, 2 * 2.08)
            madara.build(select_part, grid, gaze)
            hashirama.build(select_part, grid, gaze)
            select_part("Тонфа • литая рукоять")
            baton(grid, ty)
        build(box, grid, select_part)

    # The side passage has one moving leaf and a casing on each side.
    if side_door is not None:
        for (name, c, k), patches in list(groups.items()):
            if name not in ("Наличники", "Дверь"):
                continue
            key = (name + " • Кирилл", c, {22: 62, 23: 63}.get(k, k))
            for p, n, uv, f in patches:
                pts = p[:, [1, 0, 2]] * (-1, 1, 1) + (0.10, side_door - door_x, 0)
                normals = n[:, [1, 0, 2]] * (-1, 1, 1)
                groups.setdefault(key, []).append((pts, normals, uv, f))
            if kirill:
                del groups[name, c, k]

    # The north door of one room is shared with the next room's south entrance.
    for (name, c, k), patches in list(groups.items()):
        if next_door is None or name not in ("Наличники", "Дверь"):
            continue
        key = ("Дверь • следующая комната", c, k)
        for p, n, uv, f in patches:
            pts = p * (-1, -1, 1) + (door_x + next_door, 0, 0)
            groups.setdefault(key, []).append((pts, n * (-1, -1, 1), uv, f))

    # Centre the seated figures under the prints.
    sofa_x = madara_x if valera else -0.31
    poster_lift = 0.47 if valera else 0.34 if damir else 0
    entry_posters = "Постеры • Рубин и Спартак"
    if valera:
        entry_posters = "Постер • Ожидание и реальность"
    elif kirill:
        entry_posters = "Постеры • Баскетбол Куроко и Зенит"
    posters = (
        [(28, -0.72, 1.0, 1.424), (29, 0.70, 1.12, 1.12)]
        if kirill
        else [(28, 0.77, 1.21, 1.21), (29, -0.77, 1.21, 1.21)]
        if sergey
        else [(28, 1.40, 1.10, 1.10), (29, 0, 0.93, 1.315), (30, -1.315, 0.93, 1.315)]
        if slava
        else [
            (28, 0.49, 1.26, 0.916),
            (29, -1.11, 1.35, 0.844),
            (30, 0, 1.28 * 1054 / 1492, 1.28),
        ]
        if damir
        else [
            (27, sofa_x, 1.84, 1.84 * 992 / 1585),
            # Leave the same 1.15 m at each end of the display wall.
            (28, 1.18, 1.12, 1.12),
            (29, -hashirama_x, 1.12, 1.12),
        ]
    )

    def on_entrance_wall(k):
        return k == 27 or kirill or (damir and k != 30)

    def has_picture_light(k):
        # The two prints over Valera's sofas receive only room light.
        return not valera or k == 28

    for k, y, w, h in posters:
        part = "Постер • Манчестер Сити"
        if valera and k == 29:
            part = "Постер • Зенит"
        elif on_entrance_wall(k):
            part = entry_posters
        elif sergey:
            part = "Постеры • Локомотив и Noize MC"
        elif slava:
            part = "Постеры • Зенит, Атака титанов и Наруто"
        elif damir:
            part = "Постер • Деклан Райс"
        z = 1.76
        if damir and k == 30:
            # Thin matte-black rails with a recessed inner edge. No glazing.
            box("101012", 3.012, y, z, 0.074, w + 0.036, h + 0.036, 0, 0.04)
            rails = [
                (0.015, 0.0105, "171719", 0, 2.964),
                (0.004, 0.001, "0b0b0c", 0, 2.968),
            ]
        else:
            box(dark, 3.012, y, z, 0.074, w + 0.115, h + 0.115, 1, 0.04)
            rails = [
                (0.041, 0.032, oak, 1, 2.964),
                (0.01, 0.052, gold, 2, 2.949),
                (0.011, 0.005, brass, 2, 2.958),
            ]
        quad(white, (2.969, y, z), (0, -w, 0), (0, 0, h), k, 0.035)
        for t, offset, c, layer, fx in rails:
            for side in [-1, 1]:
                box(
                    c,
                    fx,
                    y + side * (w / 2 + offset),
                    z,
                    0.024,
                    t,
                    h + 2 * offset + t,
                    layer,
                    0.04,
                )
                box(
                    c,
                    fx,
                    y,
                    z + side * (h / 2 + offset),
                    0.024,
                    w + 2 * offset - t,
                    t,
                    layer,
                    0.04,
                )
        if not has_picture_light(k):
            continue
        rod(brass, (3.05, y, 2.56), (2.79, y, 2.56), 0.017, 2)
        rod(gold, (2.79, y - 0.31, 2.56), (2.79, y + 0.31, 2.56), 0.037, 2)
        box(ivory, 2.796, y, 2.527, 0.036, 0.56, 0.014, 4)


# Build editable Blender objects and pass identical mesh data to the offline light baker.
echo = "--echo" in sys.argv
if echo:
    from echoes import FURNITURE
    room = next((name for name in FURNITURE if "--" + name in sys.argv), "room")
    furniture = {}
verts = []
faces = []
count = 0
for (label, c, k), items in sorted(groups.items(), key=lambda item: item[0][2]):
    pos, nor, tex, quads = zip(*items)
    offsets = np.cumsum([0] + [len(p) for p in pos[:-1]])
    idx = np.concatenate([q + o for q, o in zip(quads, offsets)]).astype("i")
    p, n, uv = map(np.concatenate, (pos, nor, tex))
    if label.startswith("Таблицы •"):
        # Turn Sergey's desk a quarter turn to face the east wall.
        # Its centreline at x=-0.28 now coincides with the referee at y=0.75.
        p = p[:, [1, 0, 2]] * (-1, 1, 1) + (0.10, 1.03, 0)
        n = n[:, [1, 0, 2]] * (-1, 1, 1)
    if valera and not echo and label.startswith(("Берёзовый стеллаж", "Коллекция •")):
        # Keep the entire display rigid, down to the little lights and toys.
        # The distorted Backrooms copy uses its original local coordinates.
        p = p[:, [1, 0, 2]] * (1, -1, 1) + (0.10, -0.35, 0)
        n = n[:, [1, 0, 2]] * (1, -1, 1)
    if (valera or damir) and (
        label in ("Кожаный диван", "Диван Хаширамы")
        or label.startswith(("Мадара •", "Кака •", "Хаширама •", "Скалетта •"))
    ):
        # Keep the seat height and depth, including the contact points of
        # both sandals. Only the sofa is narrower between door and lamp.
        if label in ("Кожаный диван", "Диван Хаширамы"):
            width = 0.7 if valera else 0.74
            if damir:
                # Deep petrol leather, ochre piping and warm ivory pillows.
                c = {
                    "723416": "142b32", "a45127": "234450", "b46534": "325762",
                    "673219": "16282a", "c0773b": "b39263", "cf8246": "af9467",
                    "164443": "8c422d", "d3a66a": "dec79e",
                }.get(c, c)
            p[:, 0] *= width
            n[:, 0] /= width
            n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-10)
        # Align the pelvis with the centre of each outer seat before rotation.
        if damir and label.startswith(("Кака •", "Скалетта •")):
            p[:, 0] += 1.042 * 0.74 * (-1 if label.startswith("Кака •") else 1)
        if label == "Диван Хаширамы" or label.startswith("Хаширама •"):
            p[:, 0] += hashirama_x
        else:
            p = p * (-1, -1, 1) + (sofa_x, 0, 0)
            n *= (-1, -1, 1)
    if private and label == entry_posters:
        # Rotate frames, prints and lamps together onto the entrance wall.
        p = p[:, [1, 0, 2]] * (1, -1, 1) + (0, 0.10, poster_lift)
        n = n[:, [1, 0, 2]] * (1, -1, 1)
    if label == "Постер • Зенит":
        # Face the other way across the table, directly above Hashirama.
        p = p[:, [1, 0, 2]] * (-1, 1, 1) + (0, -0.10, poster_lift)
        n = n[:, [1, 0, 2]] * (-1, 1, 1)
    if label == "Афиша • Макс Корж":
        p[:, 0] -= 0.16
    if label == "Проигрыватель":
        p *= 0.78
        p[:, 1] -= 2.95 * (1 - 0.78)
        if sergey:
            # Rotate around the console centre and move to the portrait wall.
            p[:, 0] = 1.575 - (p[:, 0] - 1.22 * 0.78)
            p[:, 1] *= -1
            n[:, :2] *= -1
        else:
            p[:, 0] += -1.25 if slava else 0.29
    if echo:
        if label.startswith(FURNITURE[room]):
            furniture[label + "|" + c + "|" + str(k)] = (p, n, idx)
        continue
    me = bpy.data.meshes.new(label)
    me.from_pydata(p.tolist(), [], idx.tolist())
    me.update()
    me.uv_layers.new().data.foreach_set("uv", uv[idx].astype("f").ravel())
    me.polygons.foreach_set("use_smooth", np.ones(len(idx), dtype=bool))
    me.normals_split_custom_set_from_vertices(n.tolist())
    ob = bpy.data.objects.new(label, me)
    ob.data.materials.append(mat(c, k))
    if k in (8, 37, 38, 71, 74):
        ob.visible_shadow = False
    sc.collection.objects.link(ob)
    if 97 <= k <= 99:
        # Keep a single local-space mesh per finish. All pairs share its data.
        for i, (x, y, z, angle) in enumerate(spectacles.layout()):
            instance = ob.copy() if i else ob
            if i:
                sc.collection.objects.link(instance)
            instance.location = (x, y, z)
            instance.rotation_euler.z = angle
    if (private and label == "Дверь") or (kirill and label == "Дверь • Кирилл"):
        continue  # The browser shares one moving door between the two spaces.
    a = np.empty((len(p), 12), dtype="f")
    a[:, :3] = p
    a[:, 3:6] = n
    a[:, 6:8] = uv
    a[:, 8:11] = list(bytes.fromhex(c))
    a[:, 11] = k
    verts.append(a)
    faces.append(idx + count)
    count += len(p)
if echo:
    arrays = {
        key + "|" + field: value
        for key, values in furniture.items()
        for field, value in zip("pnq", values)
    }
    np.savez(out / ("echo-" + room + ".npz"), **arrays)
    sys.exit(0)
with open(out / "mesh.bin", "wb") as f:
    np.array([count, sum(map(len, faces))], dtype="i").tofile(f)
    np.concatenate(verts).tofile(f)
    np.concatenate(faces).tofile(f)
print("vertices", count, flush=True)


def light(name, pt, color, watts, size, target=None):
    data = bpy.data.lights.new(name, "AREA" if target else "POINT")
    data.energy = watts
    data.color = color
    obj = bpy.data.objects.new(name, data)
    sc.collection.objects.link(obj)
    obj.location = pt
    if target:
        data.size = size
        obj.rotation_euler = (
            (Vector(target) - Vector(pt)).to_track_quat("-Z", "Y").to_euler()
        )
    else:
        data.shadow_soft_size = size


if sergey:
    light("Свет стадиона", (-2.68, 0.54, 2.18), (0.32, 0.62, 1), 82, 2.3, (0, 1, 0.8))
    light("Монитор", (-0.28, -2.52, 1.2), (0.15, 1, 0.82), 5, 0.47, (-0.28, -1.9, 0.8))
else:
    light("Дневной свет", (-2.68, 0.54, 2.18), (1, 0.88, 0.72), 392, 2.3, (0, 1, 0.8))
if not private:
    light("Таблицы", (2.65, 0.75, 1.2), (0.18, 0.75, 1), 5, 0.47, (2.1, 0.75, 0.8))
light("Мягкий свет", (0.25, -1, 3), (1, 0.77, 0.57), 172, 3, (0, 0, 0.4))
light(
    "Торшер",
    (*lamp_xy, 1.43),
    (1, 0.53, 0.22),
    36,
    0.31,
)
for x in portraits:
    light("Галерея", (x, 2.51, 2.94), (1, 0.78, 0.51), 12, 0.44, (x, 2.91, 1.79))
if private:
    for k, y, _, _ in posters:
        if not has_picture_light(k):
            continue
        source, target = (2.75, y, 2.5), (3, y, 1.7)
        if on_entrance_wall(k):
            source = (y, -2.65, 2.5 + poster_lift)
            target = (y, -2.9, 1.7 + poster_lift)
        light("Постер", source, (1, 0.87, 0.69), 8, 0.57, target)
    light("Стол", (0, -0.8, 2.2), (1, 0.95, 0.9), 24, 1.15, (0, ty, 0.97))
    if damir:
        for z in [0.66, 1.04, 1.42]:
            light(
                "Полка",
                (0.62, 2.38, z),
                (1, 0.87, 0.61),
                0.65,
                0.42,
                (0.62, 2.56, z - 0.21),
            )
    elif valera:
        light(
            "Витрина", (1.56, -0.90, 2.6), (1, 0.94, 0.86), 65, 1.95, (2.8, -0.90, 1.38)
        )
cam = bpy.data.objects.new("Вход", bpy.data.cameras.new("Камера"))
cam.location = (2.46, -2.05, 1.49) if kirill else (0.51, -2.46, 1.40)
cam.data.lens = 18
aim = (0.4, 0.45, 1.01) if kirill else (-0.38, 1.66, 1.27)
cam.rotation_euler = (Vector(aim) - cam.location).to_track_quat("-Z", "Y").to_euler()
sc.collection.objects.link(cam)
sc.camera = cam
for area in bpy.context.screen.areas:
    if area.type == "VIEW_3D":
        area.spaces.active.region_3d.view_perspective = "CAMERA"
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(out / (sc.name + ".blend")), compress=True)
