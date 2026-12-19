"""Damir’s cupboard, hand-crimped echpochmak and takeaway bag."""

from math import cos, pi, sin, tau

import numpy as np

from display import Sculpture

WALNUT, DARK, BRASS, GOLD = "8d5031", "4d291b", "b67c39", "f7ce74"
EMERALD, RUBY, CREAM = "176459", "99404a", "fff5dd"


def build_cabinet(part, box, cyl, rod, soft, frame, grid, can):
    x = 0.62
    part("Шкаф • корпус и три полки")
    for j in [-1, 1]:
        for y in [2.41, 2.77]:
            cyl(DARK, x + j * 0.296, y, 0.117, 0.037, 0.21, 36, 0.049)
            cyl(BRASS, x + j * 0.296, y, 0.043, 0.039, 0.037, 2)
            soft(WALNUT, x + j * 0.296, y, 0.156, 0.12, 0.1, 0.087, 36, 1, m=16)
        box(WALNUT, x + j * 0.334, 2.59, 0.908, 0.045, 0.452, 1.26, 36, 0.028)
        box(DARK, x + j * 0.334, 2.36, 0.903, 0.048, 0.02, 1.24, 36, 0.028)
        box(BRASS, x + j * 0.334, 2.343, 0.903, 0.007, 0.012, 1.205, 2)
    box("593221", x, 2.801, 0.913, 0.637, 0.032, 1.20, 36, 0.023)
    for z in [0.21, 1.553]:
        box(DARK, x, 2.588, z, 0.774, 0.518, 0.067, 36, 0.026)
        box(WALNUT, x, 2.588, z + 0.027, 0.79, 0.53, 0.029, 36, 0.026)
        box(GOLD, x, 2.588, z + 0.006, 0.78, 0.525, 0.007, 2)
    box(WALNUT, x, 2.587, 0.268, 0.71, 0.455, 0.079, 36, 0.025)
    box(WALNUT, x, 2.587, 1.5, 0.71, 0.455, 0.058, 36, 0.025)
    for i in range(3):
        z = 0.342 + 0.38 * i
        box("c68c51", x, 2.58, z - 0.017, 0.64, 0.423, 0.034, 36, 0.013)
        box(BRASS, x, 2.364, z - 0.016, 0.632, 0.009, 0.009, 2)
        box("ffe0a6", x, 2.406, z + 0.333, 0.573, 0.036, 0.008, 4)
        for row in range(2):
            for col in range(5):
                part(f"Krombacher Pils • полка {i + 1}")
                turn = 0.063 * sin(i * 7 + col * 4 + row)
                can(x + 0.118 * (col - 2), 2.478 + row * 0.143, z, turn)
        part("Шкаф • корпус и три полки")
    for z in [0.432, 0.92, 1.386]:
        cyl(BRASS, 0.976, 2.337, z, 0.013, 0.087, 2)
        for offset in [-0.042, 0.042]:
            cyl(GOLD, 0.976, 2.337, z + offset, 0.014, 0.006, 2)

    # Layers 37/38 move as one leaf around the right edge in the viewer.
    part("Шкаф • дверца с латунной инкрустацией")
    box(WALNUT, x, 2.331, 0.909, 0.702, 0.035, 1.21, 37, 0.025)
    for w, h, width, color, layer, y in [
        (0.687, 1.195, 0.017, DARK, 37, 2.308),
        (0.661, 1.169, 0.007, GOLD, 38, 2.306),
        (0.562, 1.072, 0.026, DARK, 37, 2.306),
        (0.525, 1.035, 0.01, BRASS, 38, 2.303),
    ]:
        frame(x, y, 0.909, w, h, width, color, layer)
    box("672f20", x, 2.306, 0.909, 0.507, 0.021, 1.022, 37, 0.025)
    box("174638", x, 2.294, 0.909, 0.457, 0.012, 0.975, 38, 0.024)
    frame(x, 2.298, 0.909, 0.459, 0.977, 0.009, GOLD, 38)
    # Eight-point rosette and tulips, repeated on the plate.
    ornament = Sculpture(grid, 38, (x, 2.284, 0.909), 1, 0)
    for k in range(8):
        a = k * tau / 8
        dx, dz = sin(a), cos(a)
        ornament.sweep(
            GOLD,
            [
                (dx * r + dz * w, 0, dz * r - dx * w)
                for r, w in [
                    (0.022, 0),
                    (0.103, 0.04),
                    (0.183, 0),
                    (0.103, -0.04),
                    (0.022, 0),
                ]
            ],
            0.0035,
        )
        soft(
            RUBY if k % 2 == 0 else CREAM,
            x + dx * 0.101,
            2.285,
            0.909 + dz * 0.101,
            0.023,
            0.005,
            0.023,
            38,
            1,
            m=12,
        )
    for sign in [-1, 1]:
        dz = sign * 0.334
        for j in [-1, 1]:
            arc = np.linspace(0, pi, 18)
            ornament.sweep(
                GOLD,
                [(0.17 * j * sin(t), 0, dz + sign * 0.115 * cos(t)) for t in arc],
                0.0028,
            )
            ornament.sweep(
                GOLD,
                [
                    (j * 0.011, 0, dz - sign * 0.057),
                    (j * 0.066, 0, dz - sign * 0.013),
                    (j * 0.078, 0, dz + sign * 0.052),
                ],
                [0.005, 0.014, 0.001],
            )
            for side in [-1, 1]:
                ornament.sweep(
                    BRASS,
                    [
                        (j * 0.216, 0, side * 0.164),
                        (j * 0.182, 0, side * 0.135),
                        (j * 0.174, 0, side * 0.089),
                    ],
                    0.003,
                )
        soft("c25348", x, 2.285, 0.909 + dz, 0.052, 0.007, 0.127, 38, 0.96, m=18)
    soft(GOLD, x, 2.279, 0.909, 0.055, 0.016, 0.055, 38, 1, m=18)
    for z in [0.836, 0.988]:
        rod(BRASS, (0.322, 2.314, z), (0.322, 2.25, z), 0.012, 38)
        soft(GOLD, 0.322, 2.307, z, 0.04, 0.021, 0.04, 38, 1, m=14)
    cyl(GOLD, 0.322, 2.25, 0.912, 0.012, 0.177, 38, m=20)


def plate(grid, center):
    dish = Sculpture(grid, 34, center, 1, 0)
    # Foot ring, gently rolled lip and the flat well which supports the pastry.
    dish.lathe(
        CREAM,
        (0, 0, 0),
        (0, 0, 1),
        [
            (0.009, 0),
            (0.006, 0.092),
            (0.001, 0.096),
            (0, 0.1),
            (0.001, 0.105),
            (0.007, 0.109),
            (0.009, 0.133),
            (0.012, 0.148),
            (0.026, 0.174),
            (0.035, 0.19),
            (0.036, 0.197),
            (0.038, 0.2),
            (0.042, 0.2),
            (0.044, 0.197),
            (0.044, 0.19),
            (0.036, 0.175),
            (0.019, 0.15),
            (0.016, 0.137),
            *((0.016, r) for r in np.linspace(0.134, 0.04, 33)),
            (0.016, 0),
        ],
        120,
    )

    def height(r):
        return (
            np.interp(
                r,
                [0.137, 0.15, 0.175, 0.19, 0.197],
                [0.016, 0.019, 0.036, 0.044, 0.044],
            )
            + 0.0008
        )

    for radius, width, color in [
        (0.14, 0.0015, BRASS),
        (0.146, 0.002, EMERALD),
        (0.152, 0.001, BRASS),
        (0.186, 0.002, EMERALD),
        (0.193, 0.002, GOLD),
        (0.197, 0.001, BRASS),
    ]:
        dish.lathe(
            color,
            (0, 0, 0),
            (0, 0, 1),
            [(height(r), r) for r in [radius + width / 2, radius - width / 2]],
            120,
        )
    u, v = np.meshgrid(np.linspace(-1, 1, 5), np.linspace(0, 1, 10))
    for k in range(30):
        a = tau * k / 30
        for side in [-1, 0, 1]:
            r = 0.155 + (0.027 if not side else 0.023) * v
            theta = a + side * 0.084 * v + u * 0.026 * np.sin(v * pi)
            pts = np.stack([r * np.cos(theta), r * np.sin(theta), height(r)], axis=2)
            dish.patch(RUBY if not side else EMERALD, pts[:, ::-1])
    for k in range(60):
        a = tau * k / 60
        dish.form(
            GOLD, (0.19 * cos(a), 0.19 * sin(a), 0.0446), (0.003, 0.003, 0.0015), 1, 8
        )


def build_dish(part, grid, soft, ty):
    part("Фарфор • тюльпаны и позолота")
    center = np.array([0, ty - 0.19, 0.802])
    plate(grid, center)
    part("Өчпочмак • печёное тесто")
    origin = center + [0, 0, 0.016]
    pastry = Sculpture(grid, 33, origin, 1, 0)
    corners = pi / 2 + 0.296 + np.arange(3) * tau / 3

    def outline(a):
        # Smooth intersection of three sides. Keep the vertex tips rounded.
        return 0.077 / np.sum(
            np.maximum(0, -np.cos(a[..., None] - corners)) ** 7, axis=-1
        ) ** (1 / 7)

    def height(t, a):
        puff = 0.067 * np.maximum(0, 1 - t**1.71) ** 0.70
        folds = 0.0032 * np.cos(3 * (a - corners[0])) * np.sin(pi * t)
        uneven = (
            0.00115 * np.sin(9 * a + 3 * t)
            + 0.00085 * np.cos(17 * a + 2 * t)
            + 0.00058 * np.sin(28 * a - 5 * t)
        )
        return 0.013 + puff + folds + uneven

    a, t = np.meshgrid(np.linspace(0, tau, 181), np.linspace(1, 0, 46))
    rad = outline(a)
    r = 0.022 + (0.0008 * np.sin(6 * a)) * (1 - t) + (rad - 0.022) * t
    top = np.stack([r * np.cos(a), r * np.sin(a), height(t, a)], axis=-1)
    pastry.patch("e6a14e", top)
    for bound, profile, color in [
        (
            top[0],
            [(0.001, 0.001), (0.914, 0), (0.972, 0.002), (0.993, 0.006), (1, None)],
            "bd6c30",
        ),
        (
            top[-1],
            [(1, None), (0.946, 0.077), (0.928, 0.072), (0.94, 0.054), (0.86, 0.042)],
            "e4a95c",
        ),
    ]:
        pastry.patch(
            color,
            np.array(
                [
                    bound if z is None else bound * [s, s, 0] + [0, 0, z]
                    for s, z in profile
                ]
            ),
        )
    # Continuous hand-pinched seams. The diagonal grooves narrow toward each tip.
    for angle in corners:
        theta, u = np.meshgrid(np.linspace(0, tau, 25), np.linspace(0, 1, 142))
        phase = u * 11 * tau + 1.55 * np.cos(theta)
        size = (1 - 0.48 * u) * np.minimum(1, 12 * (1 - u)) * (1 + 0.14 * np.sin(phase))
        radial = 0.0215 + (outline(np.array(angle)) - 0.0215) * u
        lateral = 0.0087 * size * np.cos(theta) + 0.0017 * np.sin(tau * 11 * u)
        z = height(u, angle) + size * (
            0.004 + 0.0084 * np.sin(theta) + 0.0014 * np.sin(phase)
        )
        pastry.patch(
            "cd7430",
            np.stack(
                [
                    radial * cos(angle) - lateral * sin(angle),
                    radial * sin(angle) + lateral * cos(angle),
                    z,
                ],
                axis=-1,
            ),
        )
    # A mix of potato, onion and browned meat peeking through the centre vent.
    part("Өчпочмак • начинка")
    rng = np.random.default_rng(128)
    soft("764427", *origin[:2], origin[2] + 0.057, 0.05, 0.05, 0.023, 35, 0.75, m=18)
    for i in range(24):
        radius = 0.016 * np.sqrt(i / 24)
        angle = i * 2.39996
        p = origin + [
            radius * cos(angle),
            radius * sin(angle),
            rng.uniform(0.066, 0.074),
        ]
        shape = rng.uniform(0.006, 0.012, 3)
        soft(
            ["a95625", "efd392", "65301a", "e5a84c", "834121"][i % 5],
            *p,
            *shape,
            35,
            0.44,
            rng.uniform(-0.6, 0.6),
            angle,
            12,
        )
    # A few darker baking blisters, with a scattering of crumbs on the glaze.
    part("Өчпочмак • корочка")
    for i in range(164):
        a = rng.uniform(0, tau)
        t = rng.uniform(0.13, 0.96)
        r = 0.022 + (outline(np.array(a)) - 0.022) * t
        d = rng.uniform(0.0007, 0.0025)
        pastry.form(
            rng.choice(["b46a2a", "f1bb70", "ac5e26"]),
            (r * cos(a), r * sin(a), height(t, a)),
            (d * 1.6, d, d * 0.7),
            0.9,
            8,
        )
    for i in range(29):
        a = rng.uniform(0, tau)
        r = rng.uniform(0.097, 0.139)
        d = rng.uniform(0.001, 0.0035)
        pastry.form(
            "e3ac63", (r * cos(a), r * sin(a), d * 0.32), (d, d * 1.5, d), 0.72, 8
        )


def build_bag(part, grid, ty):
    """Folded takeaway sack. Local -Y faces the visitor by the window."""
    part("McDonald’s • крафт-пакет")
    turn = 0.60
    origin = np.array([0.171, ty + 0.244, 0.802])
    right = np.array([cos(turn), sin(turn), 0])
    back = np.array([-sin(turn), cos(turn), 0])
    up = np.array([0, 0, 1])

    def patch(points, u, v, rect):
        x, y, w, h = rect
        uv = np.stack([(x + w * u) / 2048, 1 - (y + h * (1 - v)) / 1120], axis=2)
        grid("ffffff", points, 39, uv)

    def smooth(t):
        t = np.clip(t, 0, 1)
        return t * t * (3 - 2 * t)

    # Width coordinate s is -1..1. Both printed panels pinch together at
    # the top. Slightly irregular compression lines run out of the corners.
    def face(s, t, side=-1, lift=0):
        pinch = smooth((t - 0.39) / 0.61)
        x = s * (0.169 + 0.005 * np.sin(pi * t) + 0.002 * np.sin(12 * t + s))
        x += 0.005 * t + 0.0015 * np.sin(31 * t + 2 * s) * np.sin(pi * t)
        z = 0.458 * t + t**4 * (0.004 * s + 0.002 * np.sin(9 * s + 0.6))
        d = 0.091 * (1 - pinch) + 0.003
        d += 0.012 * (1 - s**2) * np.sin(pi * t)
        creases = 0.002 * np.sin(14 * s + 5 * t) + 0.001 * np.cos(25 * s - 8 * t)
        for a, b, slope, span in [
            (-0.91, 0.06, 0.74, 0.28),
            (0.86, 0.06, -0.5, 0.37),
            (0.82, 0.83, 0.86, 0.24),
            (-0.94, 0.88, -0.74, 0.21),
            (-0.4, 0.1, -0.33, 0.19),
            (0.56, 0.27, -0.62, 0.1),
        ]:
            q = (s - a - slope * (t - b)) / 0.068
            creases -= 0.006 * np.exp(-q * q - ((t - b) / span) ** 2)
        d += creases * (1 - t**6) - 0.003 * np.exp(-(((t - 0.05) / 0.012) ** 2))
        y = 0.008 * t**2 + side * (d + lift)
        return origin + x[..., None] * right + y[..., None] * back + z[..., None] * up

    u, v = np.meshgrid(np.linspace(0, 1, 49), np.linspace(0, 1, 41))
    for side in [-1, 1]:
        patch(face(-side * (2 * u - 1), v, side), u, v, (9, 8, 802, 1104))

    # Two inward pleats and triangular bottom folds in each striped gusset.
    u, t = np.meshgrid(np.linspace(0, 1, 17), v[:, 0])
    for edge in [-1, 1]:
        ridge = 1 - np.abs(2 * u - 1)
        fold = ridge * (0.009 + 0.064 * smooth((t - 0.36) / 0.64))
        fold *= smooth(t / 0.18)
        fold -= 0.006 * ridge * np.exp(-(((t - 0.21 * ridge) / 0.022) ** 2))
        # Sample between the actual creased faces, even at the pinched seam.
        s = edge * (1 - fold / 0.169)
        f, b = face(s, t), face(s, t, 1)
        p = f + (b - f) * u[..., None]
        patch(p[:, ::edge], u, t, (834, 14, 415, 1092))

    # The twice-turned lip wraps over the top and projects over the front.
    part("McDonald’s • загиб и пломба")
    u, v = np.meshgrid(np.linspace(0, 1, 49), [0, 0.04, 0.11, 0.38, 0.72, 0.94, 1])
    s = u * 2 - 1
    lip = np.array([0.003, 0.008, 0.010, 0.009, 0.008, 0.007, 0.005])[:, None]
    flap = face(s, 0.893 + 0.107 * v, lift=lip)
    patch(flap[1:], u[1:], v[1:], (12, 72, 790, 106))
    patch(flap[:2], u[:2], v[:2], (1610, 431, 400, 16))
    cap = np.stack([flap[-1], face(s[-1], v[-1], 1)]) + 0.0005 * up
    patch(cap, u[:2], v[:2], (15, 14, 790, 14))

    u, v = np.meshgrid(
        np.linspace(0, 1, 13), [0, 0.22, 0.375, 0.41, 0.47, 0.7, 0.96, 1]
    )
    lift = np.array([0.002, 0.002, 0.005, 0.012, 0.012, 0.011, 0.009, 0.007])[:, None]
    patch(
        face((u - 0.5) * 0.24, 0.824 + 0.176 * v, lift=lift),
        u,
        v,
        (1305, 402, 234, 448),
    )

    # Independent adhesive label conforming to the paper, with a lifted corner.
    part("McDonald’s • 7 заказ")
    u, v = np.meshgrid(np.linspace(0, 1, 43), np.linspace(0, 1, 17))
    s = (u - 0.5) * 1.62 + 0.012 * (v - 0.5)
    t = 0.568 + 0.232 * v - 0.013 * (u - 0.5)
    lift = 0.002 + 0.006 * smooth((u - v - 0.85) / 0.15)
    patch(face(s, t, lift=lift), u, v, (1283, 5, 745, 305))
