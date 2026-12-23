"""Two-tone cast souvenir. Dimensions are in rectified reference coordinates."""

from math import cos, pi, sin, tau

import numpy as np
from mathutils import Vector
from mathutils.geometry import tessellate_polygon

from miniature import Model, arc, curve, unit

nickel = (81, "dedede")
brass = (82, "e3bf77")
relief = (83, "f3eee1")


def build(part, grid):
    # Positive Y runs down the design. In Slava's room the table faces south.
    scale = 0.185 / 1260
    angle = 0.425
    opener = Model(
        grid,
        (-360 * scale * sin(angle), -0.167 + 360 * scale * cos(angle), 0.802),
        angle,
        [scale, -scale, scale],
    )

    def plate(outline, material, h, bevel, inside=None, base=0):
        """Round over both cut edges and triangulate the flat face around the hole."""
        rims = []
        for i, path in enumerate([outline, inside] if inside else [outline]):
            p = np.array(path, dtype=float)
            if np.linalg.norm(p[-1] - p[0]) < 0.01:
                p = p[:-1]
            d = unit(np.roll(p, -1, axis=0) - p)
            normal = np.stack([d[:, 1], -d[:, 0]], axis=-1)
            if np.sum(p * normal) < 0:
                normal = -normal
            if i:
                normal = -normal
            normal = unit(normal + np.roll(normal, 1, axis=0))
            rings = []
            for shift, z in [
                (bevel, base),
                (0.29 * bevel, base + 0.29 * bevel),
                (0, base + bevel),
                (0, h - bevel),
                (0.29 * bevel, h - 0.29 * bevel),
                (bevel, h),
            ]:
                q = p - shift * normal
                rings.append(np.c_[q, np.full(len(q), z)])
            opener.patch(material, np.array(rings)[:, [*range(len(p)), 0]])
            rims.append([Vector(x) for x in rings[-1]])
        # Blender 4.x returns indices into the flattened loops.
        triangles = tessellate_polygon(rims)
        a = np.array([list(v) for rim in rims for v in rim])[triangles]
        for z, side in [(base, -1), (h, 1)]:
            if z == base and base:
                continue
            for tri in a:
                tri[:, 2] = z
                opener.patch(
                    material, [[tri[0], tri[1]], [tri[2], tri[2]]], [0, 0, side]
                )

    part("Amsterdam • корпус и сквозной захват")
    body = arc(0, 0, 263, pi, tau, 52) + arc(0, 735, 263, 0, pi, 52)
    opening = curve(
        [
            (-148, -81),
            (-107, -59),
            (-50, -45),
            (0, -41),
            (50, -45),
            (107, -59),
            (148, -81),
        ]
    ).tolist()
    side = curve(
        [(148, -81), (180, -38), (195, 23), (190, 83), (168, 142), (134, 177)]
    ).tolist()
    opening += (
        side[1:] + [(108, 144), (-108, 144)] + [(-x, y) for x, y in reversed(side)]
    )
    plate(body, nickel, 30, 6, opening)
    opener.patch(
        (81, "a4a4a5"),
        [[(-108, 144, 31), (108, 144, 31)], [(-132, 177, 31), (132, 177, 31)]],
    )
    plate(
        arc(0, 0, 241, pi + 0.685, tau - 0.685, 45)
        + curve(
            [
                (185, -146),
                (145, -111),
                (75, -83),
                (0, -75),
                (-75, -83),
                (-145, -111),
                (-185, -146),
            ]
        ).tolist(),
        brass,
        35,
        3,
        base=27,
    )
    plate(
        arc(0, 0, 252, pi - 0.305, 0.305, 54) + arc(0, 735, 241, 0, pi, 52),
        brass,
        35,
        3,
        base=27,
    )

    def stroke(points, r=4, z=38, loop=False):
        opener.wire(relief, [(x, y, z) for x, y in points], r * 1.24, 8, loop)

    def line(x, y, u, v, r=4, z=38):
        stroke([(x, y), (u, v)], r, z)

    def dot(x, y, r, z=38):
        opener.oval(relief, (x, y, z), (r, r, min(r, 6)), sides=9, rows=4)

    def star(x, y, r):
        v = []
        for i in range(10):
            a = pi / 2 + i * pi / 5
            w = r if i % 2 == 0 else 0.44 * r
            v.append((x + w * cos(a), y + w * sin(a)))
        plate(v, relief, 46, 3, base=34)

    part("Amsterdam • три звезды")
    star(0, -153, 56)
    star(-154, 288, 27)
    star(73, 879, 27)
    part("Amsterdam • фасады, арки и фонарь")
    # Two stepped canal houses with raised window frames and cornices.
    for x, y, width in [(-55, 379, 48), (94, 334, 51)]:
        stroke(arc(x, y, width / 2, pi, tau, 14), 5)
        line(x - width / 2, y, x + width / 2, y, 4.5)
        for side in (-1, 1):
            u = x + side * width / 2
            stroke([(u, y + 6), (u, 433), (x + side * 51, 454)], 4.7)
            line(u + side * 10, y + 13, u + side * 10, 450, 3.8)
            line(x + side * 56, 466, x + side * 56, 508, 5)
        for h in [455, 471]:
            line(x - 57, h, x + 57, h, 5)
        if x > 0:
            line(x - 30, y + 39, x + 30, y + 39, 5)
            for i in (-16, 16):
                line(x + i, y + 52, x + i, 433, 5)
            dot(x, 422, 4)
        line(x - width / 2, y + 7, x + width / 2, y + 7, 4.8)
        line(x - width / 2, 424, x + width / 2, 424, 4)
        dot(x, y + 24, 6)
        dot(x, 441, 5)
        for i in (-13, 13):
            line(x + i, 474, x + i, 501, 5)
        for i in (-35, 35):
            dot(x + i, 488, 5)
    line(-114, 516, 152, 516, 5)
    for i in range(4):
        stroke(arc(24 + i * 36, 537, 16, pi, 2 * pi, 14), 4)
    line(7, 539, 152, 539, 4)
    for i in range(7):
        for j in range(2):
            dot(-88 + i * 12, 530 + 13 * j, 3.5)
    for x in [-48, -36, -24, 36, 49, 61]:
        line(x, 555, x, 574, 3)
    line(-113, 480, -113, 546, 5)
    line(150, 515, 150, 559, 5)
    line(178, 483, 178, 559, 5.5)
    stroke([(161, 445), (195, 445), (189, 483), (167, 483)], 5, loop=True)
    line(178, 429, 178, 489, 4)
    line(156, 441, 200, 441, 4)
    line(160, 501, 197, 501, 4)
    for x, y in [(159, 501), (197, 501), (178, 429)]:
        dot(x, y, 7)

    part("Amsterdam • дерево у канала")
    stroke(curve([(-149, 410), (-163, 478), (-164, 526), (-151, 574)]), 4)
    for i in range(9):
        x = -160 + (0.65 * (i - 4) ** 2)
        y = 416 + 17 * i
        for sign in (-1, 1):
            if sign > 0 and i > 6:
                continue
            dx = (17 + 4 * (i % 3)) * sign
            line(x + dx, y, x + dx * 1.35, y - 6, 4)
            if sign < 0:
                line(x + dx * 1.85, y + 4, x + dx * 1.95, y + 10, 4)
    stroke([(-200, 517), (-186, 528), (-164, 558)], 3.5)
    line(-149, 564, -118, 520, 4)

    part("Amsterdam • велосипед с цепью, крыльями и педалями")
    for x in (-111, 133):
        stroke(arc(x, 645, 68, segments=58)[:-1], 6, 40, True)
        stroke(arc(x, 645, 82, pi * 1.02, pi * 1.94, 28), 4.3)
        dot(x, 645, 10, 42)
    stroke([(-111, 645), (-89, 638), (-40, 517), (-31, 508), (-10, 510)], 5, 42)
    line(-60, 562, 60, 555, 5, 41)
    stroke([(-59, 574), (29, 651), (62, 554), (134, 646), (29, 651)], 5, 43)
    stroke([(60, 556), (65, 539), (82, 539)], 5, 42)
    stroke([(-39, 537), (-26, 529), (-15, 530)], 3, 42)
    stroke([(40, 537), (89, 535), (82, 547), (50, 545)], 5, 45, True)
    stroke([(85, 549), (196, 548), (144, 644)], 4, 42)
    stroke([(28, 627), (134, 639), (137, 653), (30, 674)], 3, 45)
    stroke(arc(26, 651, 22, segments=24)[:-1], 4, 46, True)
    line(15, 668, 41, 632, 4, 47)
    line(10, 669, 23, 669, 4, 47)
    dot(26, 651, 6, 48)
    part("Amsterdam • выпуклые литеры")
    letters = {
        "A": [[(0, 1), (0.48, 0), (1, 1)], [(0.21, 0.66), (0.79, 0.66)]],
        "M": [[(0, 1), (0, 0), (0.5, 0.4), (1, 0), (1, 1)]],
        "S": [
            [
                (1, 0.03),
                (0.22, 0.03),
                (0, 0.14),
                (0, 0.35),
                (1, 0.67),
                (1, 0.86),
                (0.8, 0.98),
                (0, 0.98),
            ]
        ],
        "T": [[(0, 0), (1, 0)], [(0.5, 0), (0.5, 1)]],
        "E": [[(1, 0), (0, 0), (0, 1), (1, 1)], [(0, 0.48), (0.75, 0.48)]],
        "R": [
            [(0, 1), (0, 0), (0.77, 0), (1, 0.1), (1, 0.38), (0.77, 0.49), (0, 0.49)],
            [(0.44, 0.49), (1, 1)],
        ],
        "D": [[(0, 1), (0, 0), (0.66, 0), (1, 0.13), (1, 0.87), (0.66, 1), (0, 1)]],
    }
    for i, c in enumerate("AMSTERDAM"):
        for path in letters[c]:
            stroke([(-193 + 45 * i + x * 26, 733 + y * 58) for x, y in path], 4.6)
    line(-198, 807, 198, 807)
    line(-199, 719, -163, 719)
    line(164, 719, 199, 719)
    line(-79, 719, 97, 719)
