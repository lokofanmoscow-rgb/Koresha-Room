"""Common gallery furnishings, in metres in Blender world coordinates."""

from math import cos, sin, pi, tau
from random import Random

import numpy as np


def build(part, grid, rod, cyl, ring, soft):
    gold, bronze = "ffce6d", "b7782f"
    x, y = -2.244, -2.05
    rng = Random(2027)
    part("Ёлка • подставка")
    cyl("704026", x, y, 1.26, 0.048, 2.1, 1, 0.014)
    cyl("782031", x, y, 0.163, 0.178, 0.296, 5, 0.222, 48)
    for z, rad in [(0.036, 0.183), (0.061, 0.19), (0.282, 0.223), (0.302, 0.225)]:
        ring(gold, x, y, z, rad, 0.006)
    for j in range(24):
        a = tau * j / 24
        rod(
            "ae3740",
            (x + 0.186 * cos(a), y + 0.186 * sin(a), 0.067),
            (x + 0.218 * cos(a), y + 0.218 * sin(a), 0.276),
            0.009,
            5,
            m=6,
        )

    def point(a, r, z):
        return np.array([x + r * cos(a), y + r * sin(a), z])

    def radius(z):
        return max(0.045, 0.543 - 0.246 * (z - 0.5))

    # Each whorl has a drooping skeleton and sprays on both sides. A pair
    # of folded surfaces per shoot keeps the needles visible from below.
    part("Ёлка • ярусы хвои")
    u, v = np.meshgrid(np.linspace(0, 1, 3), np.linspace(0, 1, 5))
    sprig_uv = np.stack([u, v], axis=2)

    def shoot(start, end, width):
        d = end - start
        side = np.array([-d[1], d[0], 0])
        side /= np.linalg.norm(side)
        up = np.cross(d, side)
        up /= np.linalg.norm(up)
        spine = start + v[..., None] * d
        spine[:, :, 2] -= 0.029 * np.sin(v * pi)
        for a in [rng.uniform(-0.35, 0.35), rng.uniform(1.05, 1.85)]:
            p = spine + width * (
                (u - 0.5)[..., None] * (cos(a) * side + sin(a) * up)
                + (0.18 * np.abs(2 * u - 1))[..., None] * (cos(a) * up - sin(a) * side)
            )
            grid(rng.choice(["e3ffd9", "a4cdb0", "cff6db", "ffefbb"]), p, 75, sprig_uv)

    for layer in range(17):
        z = 0.495 + layer * 0.109
        count = round(13 - layer * 0.52)
        size = radius(z)
        for j in range(count):
            a = tau * j / count + layer * 2.39 + rng.uniform(-0.105, 0.105)
            r = size * rng.uniform(0.91, 1.02)
            base = point(a, 0.012, z + 0.09)
            tip = point(a, r, z + rng.uniform(-0.045, 0.045))
            mid = point(a, 0.56 * r, z - 0.012)
            rod("563c21", base, mid, 0.011, 0, 0.005, m=5)
            shoot(mid - (mid - base) * 0.28, tip, 0.093 + r * 0.15)
            for s in [-1, 1]:
                for t in [0.35, 0.58, 0.79]:
                    root = base + (mid - base) * t
                    out = point(
                        a + s * (0.54 - 0.39 * t),
                        r * (t * 0.68 + 0.373),
                        z + rng.uniform(-0.06, 0.09),
                    )
                    shoot(root, out, 0.078 + r * 0.121)
            shoot((mid + base) * 0.5, point(a, r * 0.78, z + 0.156), 0.103)
    for j in range(7):
        a = tau * j / 7
        shoot(point(a, 0.01, 2.14), point(a, 0.048, 2.345), 0.066)

    part("Ёлка • стеклянные шары ONLY 2027")
    palette = ["ce1234", "145ba8", "d98b0a", "098579", "972163", "622ece", "ed4524"]
    # Two equal prints, one on each hemisphere. Bias the hanging angle
    # towards the room so a whole inscription faces the viewer.
    a, b = np.meshgrid(
        np.linspace(-pi / 2, pi / 2, 19), np.linspace(-pi / 2, pi / 2, 22)
    )
    uv = np.stack([a / pi + 0.5, 0.5 + 0.5 * np.sin(b)], axis=2)
    hooks = []
    for tier, num in enumerate([8, 7, 7, 6, 5, 4, 3]):
        for j in range(num):
            angle = 0.82 + tau * (j + (tier % 2) * 0.48) / num
            z = 0.503 + 0.245 * tier + rng.uniform(-0.036, 0.036)
            r = 0.083 - 0.003 * tier + rng.uniform(-0.005, 0.004)
            dist = radius(z) + r * 0.73
            pt = point(angle, dist, z)
            col = palette[(j * 3 + tier * 2) % len(palette)]
            yaw = 0.82 + 0.48 * sin(angle - 0.82)
            for face in [0, pi]:
                n = np.stack(
                    [
                        np.cos(b) * np.cos(a + face),
                        np.cos(b) * np.sin(a + face),
                        np.sin(b),
                    ],
                    axis=2,
                )
                tilt = 0.25 * (1.55 - z)
                normal = (
                    n
                    @ np.array(
                        [
                            [cos(tilt), 0, sin(tilt)],
                            [0, 1, 0],
                            [-sin(tilt), 0, cos(tilt)],
                        ]
                    )
                    @ np.array(
                        [[cos(yaw), sin(yaw), 0], [-sin(yaw), cos(yaw), 0], [0, 0, 1]]
                    )
                )
                grid(col, pt + r * normal, 76, uv, n=normal)
            bx, by, _ = pt
            cyl(gold, bx, by, z + r + 0.005, 0.019, 0.018, 2, 0.014, m=12)
            ring(bronze, bx, by, z + r + 0.021, 0.009, 0.0023, m=10, vert=True)
            cord = point(angle, dist, z + r + 0.029)
            hook = point(angle, dist - 0.007, z + r + 0.076)
            rod(gold, cord, hook, 0.0022, 2, m=6)
            hooks.append((angle, dist, hook))
    part("Ёлка • концы ветвей под подвесками")
    for a, d, hook in hooks:
        h = hook[2]
        root = point(a, max(0.01, d - 0.26), h + 0.04)
        rod("443615", root, hook, 0.006, 0, 0.002, m=5)
        shoot(root, point(a, d + 0.048, h + 0.033), 0.098)
        for side in (-1, 1):
            shoot(root, point(a + side * 0.154, d + 0.005, h + 0.049), 0.087)
            shoot(root, point(a + side * 0.29, d - 0.022, h - 0.02), 0.086)
    part("Ёлка • тёплая гирлянда")
    prev = None
    for i in range(192):
        a = tau * i / 32
        z = 0.516 + i * 0.00876 + 0.042 * sin(3 * a + 0.8)
        pt = point(a, radius(z) + 0.029, z)
        if prev is not None:
            rod("91733a", prev, pt, 0.003, 0, m=4)
        prev = pt
        if i % 2 == 0:
            soft("ffc76c", *pt, 0.029, 0.029, 0.033, 79, 1, m=8)
    part("Ёлка • гранёная звезда")
    cyl(gold, x, y, 2.345, 0.027, 0.169, 2, 0.01, m=12)

    def star(a, r, h):
        return (
            point(0.82, h, 2.50)
            + np.array([-0.731, 0.682, 0]) * r * sin(a)
            + [0, 0, r * cos(a)]
        )

    for s in [-1, 1]:
        for i in range(10):
            p = star(pi * i / 5, 0.081 if i % 2 else 0.19, 0)
            q = star(pi * (i + 1) / 5, 0.19 if i % 2 else 0.081, 0)
            if s < 0:
                p, q = q, p
            tip = star(0, 0, s * 0.055)
            grid(gold if i % 2 else "e4942f", [[tip, p], [q, 0.5 * (p + q)]], 80)
    # Valera hangs at -2.06 on the north wall.
    part("Мявс • фарфоровая миска")
    x, y = -2.165, 2.36
    soft("294244", x, y, 0.005, 0.617, 0.476, 0.01, 5, 0.32, m=48)
    soft("bf7141", x, y, 0.009, 0.604, 0.463, 0.007, 5, 0.32, m=48)
    soft("88482d", x, y, 0.012, 0.59, 0.449, 0.005, 5, 0.32, m=48)
    cyl("183239", x, y, 0.022, 0.159, 0.015, 0, m=60)
    ring(gold, x, y, 0.033, 0.163, 0.004)
    # Wheel-thrown flared foot, contrasting interior and rolled lip.
    for col, k, profile in [
        (
            "117379",
            77,
            [
                (0.157, 0.025),
                (0.166, 0.031),
                (0.167, 0.041),
                (0.148, 0.098),
                (0.15, 0.102),
            ],
        ),
        (
            "fff1cc",
            0,
            [
                (0.15, 0.102),
                (0.149, 0.108),
                (0.143, 0.111),
                (0.136, 0.107),
                (0.134, 0.098),
                (0.118, 0.05),
                (0.111, 0.045),
                (0.10, 0.043),
                (0, 0.043),
            ],
        ),
    ]:
        rr, hh = np.array(profile).T
        a, rad = np.meshgrid(np.linspace(-pi / 2, pi / 2, 39), rr)
        h = np.broadcast_to(hh[:, None], rad.shape)
        for side in [0, pi]:
            phi = a + side + 0.22
            grid(
                col,
                np.stack([x + rad * np.sin(phi), y - rad * np.cos(phi), h], axis=2),
                k,
                np.stack([a / pi + 0.5, np.clip((h - 0.033) / 0.069, 0, 1)], axis=2),
            )
    ring(gold, x, y, 0.101, 0.15, 0.0032)
    part("Мявс • сухой корм")
    for layer in range(4):
        # Stagger the pellets and fill from the centre out. The packed UVs
        # give every piece a stable removal order shared with the animation.
        count = [60, 64, 65, 34][layer]
        for j in range(count):
            a = j * 2.40 + layer
            r = [0.104, 0.110, 0.111, 0.084][layer] * ((j + 0.5) / count) ** 0.5
            cx, cy, z = point(a, r, 0.054 + 0.019 * layer + rng.uniform(-0.002, 0.002))
            u, v = np.meshgrid(np.linspace(0, tau, 8), np.linspace(-pi / 2, pi / 2, 5))
            w = 0.012 * (1 + 0.12 * np.cos(3 * u)) * (np.maximum(0, np.cos(v)) ** 0.6)
            p = np.stack(
                [cx + w * np.cos(u + a), cy + w * np.sin(u + a), z + 0.009 * np.sin(v)],
                axis=2,
            )
            uv = np.zeros_like(p[:, :, :2])
            uv[:, :, 0] = (layer + (j + 0.5) / count) * 0.25
            uv[:, :, 1] = rng.uniform(0.1, 0.98)
            grid(
                rng.choice(["8e3c18", "b55b24", "dc9142", "9a4821", "d57738"]),
                p,
                78,
                uv,
            )
