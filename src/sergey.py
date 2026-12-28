"""Still life, workstation and chair for the last room. World units are metres."""

from math import cos, sin, pi, tau

import bpy
import numpy as np


def emboss(grid, x, y, z, radius, twist):
    """Wrap raised lettering around the cylindrical band above the label."""
    curve = bpy.data.curves.new("Тиснение", "FONT")
    curve.body = "PAULANER"
    curve.space_character = 1.16
    curve.resolution_u = 4
    curve.extrude = 0.045
    curve.bevel_depth = 0.012
    curve.bevel_resolution = 0
    obj = bpy.data.objects.new(curve.name, curve)
    bpy.context.scene.collection.objects.link(obj)
    bpy.context.view_layer.update()
    mesh = obj.to_mesh()
    verts = np.array([v.co[:] for v in mesh.vertices])
    verts -= (verts.min(axis=0) + verts.max(axis=0)) / 2
    u, v, relief = (0.129 * verts / np.ptp(verts[:, 0])).T
    angle = twist + u / radius
    r = radius + relief
    points = np.column_stack((x + r * np.sin(angle), y - r * np.cos(angle), z + v))
    for tri in mesh.loop_triangles:
        a, b, c = points[list(tri.vertices)]
        normal = np.cross(b - a, c - a)
        if np.linalg.norm(normal) > 1e-10:
            grid(
                "291610",
                [[a, b], [c, (b + c) / 2]],
                46,
                n=np.broadcast_to(normal, (2, 2, 3)),
            )
    obj.to_mesh_clear()
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve)


def build_still_life(part, grid, rod, ring, cyl, soft, ty):
    # Profiles are in millimetres, from the contact edge up. Keep normals
    # identical across the seam, including on the scalloped crown cap.
    base = 0.802
    white, brass, chrome = "ffffff", "d39244", "e0d7c6"

    def profile(x, y, points, c, k, twist=0, label=None, crown=False):
        radius, height = 0.001 * np.array(points).T
        for side in range(2 if label else 1):
            t, z = np.meshgrid(
                np.linspace(-pi / 2, pi / 2, 65)
                if label
                else np.linspace(0, tau, 169 if crown else 89),
                height,
            )
            a = twist + pi * side + t
            r = radius[:, None]
            if crown:
                r = r + 0.0013 * np.cos(21 * a) * np.clip((0.429 - z) / 0.010, 0, 1)
            p = np.stack([x + r * np.sin(a), y - r * np.cos(a), base + z], axis=2)
            uv = None
            if label:
                u, v, w, h = label
                # The bottle and can share one print sheet. Project the design
                # onto both broad sides so the type reads from across the table.
                uv = np.stack(
                    [
                        u + 0.496 * w * np.sin(t),
                        v + h * (z - height[0]) / (height[-1] - height[0]),
                    ],
                    axis=2,
                )
            normals = np.cross(np.gradient(p, axis=1), np.gradient(p, axis=0))
            if not label:
                normals[:, 0] = normals[:, -1] = (normals[:, 0] + normals[:, -1]) * 0.5
            grid(c, p, k, uv, normals)

    part("Paulaner • тёмное стекло")
    x, y = 0.175, ty + 0.034
    profile(
        x,
        y,
        [
            (0, 8),
            (31, 8),
            (51, 2),
            (55, 0.35),
            (59, 1),
            (62, 4),
            (64, 9),
            (65, 16),
            (65, 20),
            (64, 26),
            (64, 193),
            (65, 201),
            (65, 224),
            (64, 236),
            (61, 249),
            (56, 264),
            (47, 284),
            (38, 306),
            (31, 325),
            (27, 344),
            (25, 363),
            (25, 386),
            (26, 391),
            (28, 393),
            (28, 398),
            (26, 400),
            (25, 403),
            (26, 410),
            (29, 414),
            (29, 425),
            (26, 430),
            (0, 430),
        ],
        "21100a",
        46,
    )
    emboss(grid, x, y, base + 0.218, 0.065, -0.17)
    for z, rad in [(20, 65), (204, 65), (390, 26), (413, 28)]:
        ring("371b10", x, y, base + z * 0.001, rad * 0.001, 0.0011, 46, 80)
    for i in range(84):
        a = tau * i / 84
        rod(
            "2c140c",
            (x + 0.064 * cos(a), y + 0.064 * sin(a), base + 0.009),
            (x + 0.064 * cos(a), y + 0.064 * sin(a), base + 0.016),
            0.0011,
            46,
            m=5,
        )
    part("Paulaner Weissbier Dunkel • этикетка")
    profile(
        x,
        y,
        [
            (64.4, 27),
            (64.7, 28),
            (64.7, 63),
            (64.7, 101),
            (64.7, 143),
            (64.7, 172),
            (64.7, 196),
            (64.4, 197),
        ],
        white,
        44,
        -0.17,
        (0.25, 0.451, 0.5, 0.548),
    )
    part("Paulaner • кроненпробка")
    profile(
        x,
        y,
        [
            (28, 416),
            (31.5, 416),
            (32, 417),
            (31, 421),
            (30, 426),
            (29, 429),
            (27, 431),
            (25, 431.5),
            (0, 431.5),
        ],
        "d5b672",
        2,
        crown=True,
    )
    t, r = np.meshgrid(np.linspace(0, tau, 81), np.linspace(0, 1, 7))
    u, v = r * np.cos(t), r * np.sin(t)
    grid(
        white,
        np.stack([x + 0.026 * u, y + 0.026 * v, base + 0.4319 + 0 * u], axis=2),
        44,
        np.stack([0.25 + 0.243 * u, 0.2 + 0.194 * v], axis=2),
    )
    ring(brass, x, y, base + 0.431, 0.026, 0.0009, 2, 64)

    part("Guinness Draught • алюминий")
    x, y = -0.168, ty + 0.014
    profile(
        x,
        y,
        [
            (0, 6),
            (32, 6),
            (39, 0.4),
            (42, 0.8),
            (43.5, 4),
            (45, 8),
            (50, 11),
            (52.5, 14),
            (53, 18),
            (53, 25),
            (53, 65),
            (53, 115),
            (53, 170),
            (53, 217),
            (53, 232),
            (52.6, 236),
            (51, 240),
            (46, 247),
            (43, 253),
            (43, 258),
        ],
        white,
        45,
        0.17,
        (0.75, 0.001, 0.50, 0.998),
    )
    top = base + 0.26
    ring("a09a92", x, y, base + 0.002, 0.041, 0.002, 3, 72)
    cyl("a19883", x, y, top - 0.004, 0.043, 0.003, 3, m=80, step=0.007)
    for r, th, dz, c in [
        (0.043, 0.0026, 0, brass),
        (0.040, 0.0007, -0.001, chrome),
        (0.036, 0.0018, -0.003, "625948"),
        (0.033, 0.001, -0.002, chrome),
    ]:
        ring(c, x, y, top + dz, r, th, 3, 80)
    part("Guinness • язычок и насечка")
    for w, h, dz, c in [
        (0.03, 0.024, -0.002, "55493b"),
        (0.028, 0.022, -0.0014, chrome),
    ]:
        soft(c, x, y - 0.016, top + dz, w, h, 0.0012, 3, 0.75, m=24)
    soft("d1aa6c", x, y - 0.002, top, 0.019, 0.018, 0.0025, 3, 0.54, m=20)
    a, b = np.meshgrid(np.linspace(0, tau, 37), np.linspace(0, tau, 9))
    grid(
        "d6b475",
        np.stack(
            [
                x + (0.009 + 0.0026 * np.cos(b)) * np.cos(a),
                y + 0.011 + (0.011 + 0.0032 * np.cos(b)) * np.sin(a),
                top + 0.001 + 0.0015 * np.sin(b),
            ],
            axis=2,
        ),
        3,
    )
    cyl(chrome, x, y, top + 0.0016, 0.0032, 0.0023, 3)

    part("Зелёное яблоко • кожица")
    x, y = 0.006, ty - 0.113
    a, t = np.meshgrid(np.linspace(0, tau, 97), np.linspace(-pi / 2, pi / 2, 66))
    h = np.sin(t)
    lobes = np.cos(5 * a + 0.32 * h)
    r = 0.083 * np.cos(t) * (1 + 0.115 * h + 0.028 * lobes + 0.012 * np.sin(3 * a))
    z = (
        0.083
        + 0.086 * h
        - 0.030 * np.exp(-15 * (1 - h))
        + 0.018 * np.exp(-21 * (1 + h))
        + 0.005 * lobes * np.cos(t) * h**3
        + 0.004 * np.cos(a) * np.cos(t)
    )
    grid(
        "98c633",
        np.stack(
            [x + r * np.cos(a), y + r * np.sin(a), base + z - z.min() + 0.0003], axis=2
        ),
        47,
    )
    part("Зелёное яблоко • черенок и лист")
    z0 = base + 0.13

    def twig(t):
        return (x - 0.012 * t * t, y + 0.007 * t, z0 + 0.059 * t)

    for i in range(8):
        rod("614120", twig(i / 8), twig((i + 1) / 8), 0.0037 - 0.00014 * i, 1, m=12)
    u, v = np.meshgrid(np.linspace(0, 1, 32), np.linspace(-1, 1, 13))
    w = 0.020 * np.sin(pi * u) ** 0.83
    points = np.stack(
        [
            twig(0.72)[0] - 0.079 * u - 0.004 * v * w,
            y + 0.005 + 0.021 * u + v * w,
            twig(0.72)[2]
            + 0.021 * np.sin(u * 3.1)
            - 0.027 * u
            - 0.5 * w * abs(v)
            + 0.42 * v * w,
        ],
        axis=2,
    )
    grid("427721", points[::-1], 7)
    for i in range(4, 26, 4):
        for side in (-1, 1):
            for j in range(5):
                a, b = (
                    points[6 + side * j, i + j],
                    points[6 + side * (j + 1), i + j + 1],
                )
                rod("7e9c36", a, b, 0.0004 - 0.00005 * j, 7, m=5)
    for i in range(0, 30, 3):
        rod(
            "8aa337",
            points[6, i] + [0, 0, 0.0003],
            points[6, i + 3] + [0, 0, 0.0003],
            0.00085 * (1 - i / 36),
            7,
            m=6,
        )


def build_computer(part, box, quad, cyl, rod, ring, soft, screen=48):
    # Facing the entry wall. In the viewer this room rotates by pi, so the
    # computer's positive local horizontal axis points toward negative X.
    wood, edge, brass = "8e502e", "472615", "d09b53"
    metal, ink, pad, led = "383e40", "141819", "223737", "53e4bd"
    part("Рабочий стол • орех")
    box(wood, -0.28, -2.445, 0.75, 2.13, 0.85, 0.073, 1, 0.065)
    box(edge, -0.28, -2.445, 0.705, 2.08, 0.816, 0.027, 1)
    box(brass, -0.28, -2.018, 0.739, 2.115, 0.005, 0.006, 2)
    box(edge, -0.28, -2.777, 0.43, 1.9, 0.05, 0.52, 1)
    for x in [0.511, -1.071]:
        box(edge, x, -2.46, 0.375, 0.435, 0.74, 0.665, 1)
        for i in range(3):
            z = 0.18 + 0.205 * i
            box(wood, x, -2.076, z, 0.403, 0.043, 0.19, 1, 0.05)
            for dx in [-0.062, 0.062]:
                rod(brass, (x + dx, -2.06, z), (x + dx, -2.016, z), 0.008, 2)
            rod(brass, (x - 0.068, -2.016, z), (x + 0.068, -2.016, z), 0.008, 2)
        box("241a12", x, -2.461, 0.045, 0.39, 0.69, 0.085, 1)
    part("Монитор • 16:9")
    box(ink, -0.28, -2.595, 1.196, 0.847, 0.064, 0.502, 5, 0.06)
    soft(metal, -0.28, -2.65, 1.162, 0.45, 0.082, 0.30, 3, 0.29, m=24)
    box(metal, -0.28, -2.656, 0.98, 0.08, 0.063, 0.355, 3)
    soft(metal, -0.28, -2.60, 0.8, 0.39, 0.248, 0.021, 3, 0.21, m=32)
    box("323636", -0.28, -2.56, 0.958, 0.846, 0.012, 0.029, 3)
    box(led, -0.638, -2.553, 0.958, 0.028, 0.004, 0.0035, 4)
    quad("0c322e", (-0.28, -2.561, 1.203), (-0.81, 0, 0), (0, 0, 0.455625), screen, 0.1)
    for x in [0.239, -0.799]:
        box(ink, x, -2.604, 0.913, 0.134, 0.134, 0.246, 5)
        for z, r in [(0.877, 0.053), (0.986, 0.03)]:
            rod("283035", (x, -2.54, z), (x, -2.526, z), r, 5, m=32)
            ring("82725a", x, -2.525, z, r, 0.0021, 2, 32, True)
            soft(ink, x, -2.526, z, r, r * 0.44, r, 3, 1, m=16)
    part("Системный блок")
    box(ink, -1.104, -2.504, 1.097, 0.302, 0.497, 0.579, 5, 0.05)
    box(metal, -1.104, -2.25, 1.097, 0.285, 0.017, 0.56, 3)
    for i in range(3):
        z = 0.924 + 0.17 * i
        rod(ink, (-1.104, -2.248, z), (-1.104, -2.23, z), 0.08, 5, m=40)
        for j in range(9):
            a = tau * j / 9
            rod(
                "343937",
                (-1.104, -2.229, z),
                (-1.104 + 0.06 * cos(a), -2.229, z + 0.06 * sin(a)),
                0.01,
                5,
                0.015,
                8,
            )
        ring(led, -1.104, -2.223, z, 0.074, 0.0037, 4, 48, True)
        rod(ink, (-1.104, -2.23, z), (-1.104, -2.211, z), 0.022, 5)
    for i in range(14):
        box("464c4a", -0.951, -2.669 + i * 0.024, 1.313, 0.003, 0.008, 0.083, 3)
    box(led, -1.196, -2.236, 1.353, 0.04, 0.011, 0.005, 4)
    part("Клавиатура и мышь")
    soft(pad, -0.36, -2.243, 0.789, 1.085, 0.368, 0.005, 5, 0.13, m=36)
    box(ink, -0.236, -2.22, 0.805, 0.568, 0.208, 0.025, 5)
    box("216456", -0.236, -2.22, 0.817, 0.557, 0.194, 0.003, 4)
    for i, widths in enumerate(
        [
            [1] * 15,
            [1] * 14,
            [1.5] + [1] * 11 + [1.5],
            [1.75] + [1] * 10 + [2.25],
            [2] + [1] * 10 + [2],
            [1.25] * 3 + [6.5] + [1.25] * 3,
        ]
    ):
        x = 0.026
        for j, w in enumerate(widths):
            w *= 0.0373
            c = "347060" if (i, j) in [(0, 0), (3, 11), (5, 3)] else "363c3e"
            cy = -2.299 + i * 0.032
            box(c, x - w / 2, cy, 0.826, w - 0.003, 0.029, 0.015, 5)
            if i < 5:
                box("bfc8bf", x - w / 2, cy - 0.005, 0.834, 0.006, 0.003, 0.001, 4)
            x -= w
    soft(ink, -0.722, -2.227, 0.81, 0.105, 0.167, 0.077, 5, 0.79, m=32)
    box(metal, -0.722, -2.266, 0.844, 0.004, 0.064, 0.006, 3)
    soft(led, -0.722, -2.248, 0.848, 0.014, 0.028, 0.01, 4, 0.6, m=12)
    # Guide both cords around the foot of the display.
    for x, dx in [(-0.722, 0.065), (-0.28, 0.27)]:

        def cable(t):
            return (
                x + dx * (1 - cos(pi * min(t * 2.15, 1))) / 2,
                -2.304 - 0.485 * t,
                0.792 + 0.014 * max(0, 1 - t * 6),
            )

        for j in range(24):
            rod(ink, cable(j / 24), cable((j + 1) / 24), 0.003, 5, m=6)
    part("Рабочее кресло • тёмная кожа")
    x, y = -0.28, -1.712
    for i in range(5):
        a = i * tau / 5
        end = (x + 0.295 * cos(a), y + 0.295 * sin(a), 0.088)
        rod(metal, (x, y, 0.145), end, 0.029, 3, 0.017)
        soft(ink, end[0], end[1], 0.049, 0.077, 0.061, 0.092, 5, 0.79, m=16)
    cyl(metal, x, y, 0.285, 0.039, 0.334, 3)
    cyl("aaa79b", x, y, 0.39, 0.025, 0.165, 3)
    soft(ink, x, y, 0.496, 0.573, 0.548, 0.138, 5, 0.35, m=32)
    soft(pad, x, y, 0.515, 0.566, 0.54, 0.128, 5, 0.41, m=32)
    for side in [-1, 1]:
        a = x + side * 0.272
        rod(metal, (a, y, 0.465), (a, y, 0.725), 0.016, 3)
        soft(ink, a, y, 0.727, 0.08, 0.312, 0.049, 5, 0.43, m=20)
        rod(metal, (a, y + 0.198, 0.49), (x + side * 0.22, y + 0.31, 0.953), 0.016, 3)
    soft(ink, x, y + 0.27, 0.815, 0.546, 0.116, 0.61, 5, 0.33, -0.15, m=36)
    soft(pad, x, y + 0.225, 0.83, 0.492, 0.109, 0.539, 5, 0.38, -0.15, m=32)
    for j in range(6):
        soft(
            "283837",
            x,
            y + 0.304 + j * 0.014,
            0.626 + j * 0.077,
            0.422,
            0.038,
            0.071,
            5,
            0.45,
            m=18,
        )
