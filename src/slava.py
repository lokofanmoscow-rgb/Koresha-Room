"""Table and ceiling decorations for Slava, dimensions in metres."""

from math import cos, sin, tau, pi
import numpy as np
from display import Sculpture
from damir import plate


def buuza(grid, base, size, angle, rng):
    # The dough changes from round at the base to overlapping, twisted
    # pleats around a small open steam hole. Continue down the inside lip.
    shell = Sculpture(grid, 41, base, size, angle)
    profile = [
        (0, 0.002, 0),
        (0, 0.026, 0),
        (0.002, 0.037, 0.0002),
        (0.007, 0.044, 0.0006),
        (0.016, 0.048, 0.0011),
        (0.026, 0.0485, 0.0017),
        (0.034, 0.046, 0.0021),
        (0.040, 0.042, 0.0027),
        (0.046, 0.036, 0.0031),
        (0.052, 0.029, 0.0035),
        (0.056, 0.023, 0.0034),
        (0.060, 0.019, 0.003),
        (0.064, 0.017, 0.0023),
        (0.067, 0.0165, 0.0016),
        (0.068, 0.015, 0.0014),
        (0.067, 0.012, 0.001),
        (0.063, 0.0105, 0.001),
        (0.055, 0.011, 0.0008),
        (0.047, 0.015, 0.0006),
        (0.043, 0.020, 0),
    ]
    h, radius, depth = np.array(profile).T[:, :, None]
    count = int(rng.integers(16, 20))
    a = np.linspace(0, tau, count * 7 + 1)[None, :]
    u = h / 0.068
    phase = a * count - 7 * u**1.8 + 0.53 * np.sin(3 * a + u) + 0.26 * np.sin(7 * a)
    crease = np.cos(phase) - 0.42 * np.cos(2 * phase + 0.69)
    r = (
        radius * (1 + 0.023 * np.cos(3 * a + 2 * u) + 0.018 * np.sin(5 * a))
        + depth * crease
    )
    z = h + 0.0013 * np.sin(3 * a) * u**2 + 0.0017 * crease * u**4
    pts = np.stack([r * np.cos(a) + 0.002 * u, r * np.sin(a), z], axis=2)
    shell.patch(rng.choice(["ffdfaa", "ffe8c5", "ffe7bb"]), pts)
    filling = Sculpture(grid, 43, base, size, angle)
    filling.form("6c3921", (0, 0, 0.045), (0.035, 0.035, 0.01))
    for j in range(13):
        t = rng.uniform(0, tau)
        d = rng.uniform(0, 0.011)
        filling.form(
            rng.choice(["81462b", "a7633e", "713a24", "be8c59"]),
            (0.002 + d * cos(t), d * sin(t), rng.uniform(0.048, 0.053)),
            (0.008, 0.007, 0.006),
            1,
            6,
        )


def croutons(grid, center, rng):
    pan = Sculpture(grid, 34, center, 1, 0)
    pan.lathe(
        "403637",
        (0, 0, 0),
        (0, 0, 1),
        [
            (0.009, 0),
            (0.002, 0.128),
            (0, 0.14),
            (0.004, 0.151),
            (0.011, 0.168),
            (0.032, 0.19),
            (0.037, 0.193),
            (0.039, 0.19),
            (0.036, 0.185),
            (0.021, 0.164),
            (0.014, 0.148),
            *((0.013, r) for r in np.linspace(0.139, 0, 18)),
        ],
        96,
    )
    rim = Sculpture(grid, 2, center, 1, 0)
    rim.lathe(
        "cd9862",
        (0, 0, 0),
        (0, 0, 1),
        [(0.034, 0.192), (0.037, 0.194), (0.039, 0.193), (0.040, 0.189)],
        96,
    )
    paper = Sculpture(grid, 43, center, 1, 0.21)
    u, v = np.meshgrid(np.linspace(-1, 1, 39), np.linspace(-1, 1, 39))
    r = np.hypot(u, v)
    h = 0.015 + 0.098 * np.maximum(r - 0.97, 0) ** 1.18
    h += (
        (0.00045 + 0.0013 * np.maximum(r - 0.88, 0))
        * (np.sin(15 * u + 11 * v) + np.cos(21 * v - 5 * u))
        * r**3
    )
    h += 0.009 * np.maximum(0, r - 1.10) * np.sin(22 * v + 9 * u)
    paper.patch("f8f2e7", np.stack([u * 0.145, v * 0.147, h], axis=2))
    # Rye sticks, rounded cut edges, crumbs and changing toast colour.
    for layer in range(4):
        for slot in [-1, 1]:
            angle = -0.18 + (layer + 1) * pi / 2 + rng.uniform(-0.042, 0.042)
            base = center + [0, 0, 0.016 + 0.040 * (0.5 + layer)]
            bread = Sculpture(grid, 42, base, 1, angle)
            offset = slot * rng.uniform(0.052, 0.063)
            length = rng.uniform(0.202, 0.222)
            x = rng.uniform(-0.01, 0.01)
            body = rng.choice(["8e4523", "854320", "a25626", "914a26"])
            # Bevelled crust around a lighter, irregular cut face.
            a = np.linspace(0, tau, 29)
            side = np.sign(np.cos(a)) * np.abs(np.cos(a)) ** 0.26
            z = np.sign(np.sin(a)) * np.abs(np.sin(a)) ** 0.26
            t = np.r_[-1, -0.976, np.linspace(-0.94, 0.94, 24), 0.976, 1][:, None]
            scale = np.minimum(1, 1.18 - 0.27 * np.abs(t) ** 12)
            scale = scale + rng.normal(0, 0.023, (len(t), len(a)))
            scale[:, -1] = scale[:, 0]
            p = np.stack(
                [
                    x + t * length / 2 + 0 * a,
                    offset + 0.023 * scale * side,
                    0.020 * scale * z,
                ],
                axis=2,
            )
            bread.patch(body, p)
            for sign in (-1, 1):
                edge = p[0 if sign < 0 else -1, ::sign]
                tip = np.array([x + sign * length / 2, offset, 0])
                bread.patch(
                    "ac602d",
                    tip + (edge - tip) * np.linspace(1, 0.001, 6)[:, None, None],
                )
            for j in range(28):
                p = (
                    x + rng.uniform(-0.46, 0.46) * length,
                    offset + rng.uniform(-0.018, 0.018),
                    0.020,
                )
                bread.form(
                    rng.choice(["cc843e", "703820", "edbc77"]),
                    p,
                    (0.0038, 0.0032, 0.0027),
                    0.74,
                    5,
                )
    for i in range(50):
        t = rng.uniform(0, tau)
        d = rng.uniform(0.096, 0.136)
        paper.form(
            rng.choice(["914926", "cc843e", "572711"]),
            (cos(t) * d, sin(t) * d, 0.017),
            (0.006, 0.004, 0.004),
            0.72,
            6,
        )


def build_table(part, grid, ty):
    rng = np.random.default_rng(312)
    part("Буузы • расписной фарфор")
    center = np.array([-0.235, ty - 0.08, 0.802])

    def porcelain(color, p, k, n=None):
        # Cobalt, turquoise and gold on warm porcelain.
        grid({"176459": "254c97", "99404a": "188e97"}.get(color, color), p, k, n=n)

    plate(porcelain, center)
    part("Буузы • тесто и начинка")
    for j in range(5):
        a = tau * j / 5 + 0.14
        buuza(
            grid,
            center + [0.087 * cos(a), 0.087 * sin(a), 0.016],
            rng.uniform(0.94, 1.03),
            a,
            rng,
        )
    buuza(grid, center + [0.002, -0.002, 0.043], 1.045, 1.12, rng)
    part("Гренки • ржаной хлеб на пергаменте")
    croutons(grid, np.array([0.235, ty - 0.035, 0.802]), rng)


def build_balloon(part, grid):
    part("Белый шар • латекс и атласная лента")
    balloon = Sculpture(grid, 40, (-0.945, 1.43, 2.966), 1, 0)
    z = np.linspace(-pi / 2, pi / 2, 44)
    balloon.lathe(
        "fffffe",
        (0, 0, 0),
        (0, 0, 1),
        [(0.323 * sin(t) - 0.041, 0.255 * cos(t) * (1 + 0.23 * sin(t))) for t in z],
        64,
    )
    balloon.lathe(
        "f5f2eb",
        (0, 0, 0),
        (0, 0, 1),
        [
            (-0.402, 0.018),
            (-0.398, 0.017),
            (-0.380, 0.006),
            (-0.376, 0.012),
            (-0.37, 0.013),
            (-0.365, 0.009),
            (-0.358, 0.028),
        ],
        28,
    )
    t, u = np.meshgrid(np.linspace(0, 1, 150), [-1, 0, 1], indexing="ij")
    a = 16 * t + 24 * t**4
    x = 0.038 * np.sin(a) * t + 0.009 * u * np.cos(a)
    y = 0.034 * (1 - np.cos(a)) * t + 0.009 * u * np.sin(a)
    balloon.patch(
        "fffdf6", np.stack([x, y, -0.374 - 1.29 * t + 0.013 * np.sin(a)], axis=2)
    )
