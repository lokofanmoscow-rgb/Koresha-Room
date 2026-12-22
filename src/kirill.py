"""Kirill's air conditioner, Spaten and glass, carved table and bed."""

import numpy as np
from math import pi


def furnish(part, grid, box, rod, cyl, ring, soft, ty):
    part("Кондиционер • 16 °C")
    x, z = 0.72, 2.28
    soft("c6ccd1", x, 2.80, z, 1.48, 0.29, 0.455, 74, 0.22, m=52)
    soft("f8f6f0", x, 2.69, z + 0.042, 1.47, 0.176, 0.35, 74, 0.26, m=56)
    soft("152635", x, 2.673, z - 0.15, 1.319, 0.104, 0.102, 74, 0.29)
    for i in range(-10, 11):
        box(
            "62707a", x + i * 0.061, 2.621, z - 0.151, 0.006, 0.045, 0.081, 74, ang=0.25
        )
    for h in [-0.14, -0.184]:
        soft("c8d0d5", x, 2.608, z + h, 1.287, 0.12, 0.009, 74, 0.19, 0.21)
    for i in range(5):
        box("879398", x, 2.73 + i * 0.033, z + 0.226, 1.29, 0.015, 0.005)
    # Recessed seven-segment thermostat behind smoked glass.
    x += 0.427
    soft("132636", x, 2.6, z + 0.037, 0.392, 0.024, 0.193, 74, 0.22)
    for cx, segments in [(x - 0.119, "bc"), (x + 0.004, "acdefg"), (x + 0.119, "abfg")]:
        d = 0.019 if segments == "abfg" else 0.034
        cz = z + (0.083 if d < 0.03 else 0.037)
        for label, u, v in zip(
            "abcdefg", [0, 1, 1, 0, -1, -1, 0], [2, 1, -1, -2, -1, 1, 0]
        ):
            if label in segments:
                w, h = (0.012, 1.7 * d) if u else (1.7 * d, 0.012)
                soft(
                    "acffff", cx + d * u, 2.585, cz + d * v, w, 0.006, h, 71, 0.48, m=12
                )
    for i in range(3):
        rod(
            "558299",
            (0.167 + i * 0.037, 2.597, z + 0.008),
            (0.202 + i * 0.037, 2.597, z + 0.067),
            0.009,
            74,
        )

    part("Spaten • Münchner Hell")
    metal = "cbd2d6"
    base = 0.802
    can_y = ty - 0.135
    glass_y = ty + 0.12

    def turn(c, y, profile, layer, label=False):
        radius, height = np.array(profile).T
        for side in [0, 1]:
            angle, r = np.meshgrid(np.linspace(-pi / 2, pi / 2, 57), radius)
            a = angle + side * pi
            zz = np.broadcast_to(height[:, None], r.shape)
            uv = (
                np.stack([0.5 + 0.5 * np.sin(angle), (zz - 0.014) / 0.263], axis=2)
                if label
                else None
            )
            grid(
                c,
                np.stack([r * np.cos(a), y + r * np.sin(a), base + zz], axis=2),
                layer,
                uv,
            )

    turn(
        "eadbca",
        can_y,
        [
            (0.043, 0.014),
            (0.050, 0.018),
            (0.053, 0.021),
            (0.054, 0.025),
            (0.054, 0.248),
            (0.0536, 0.253),
            (0.052, 0.257),
            (0.046, 0.269),
            (0.044, 0.274),
            (0.044, 0.277),
        ],
        65,
        True,
    )
    turn(
        metal,
        can_y,
        [
            (0.001, 0.007),
            (0.034, 0.007),
            (0.039, 0.001),
            (0.041, 0.001),
            (0.044, 0.005),
            (0.045, 0.012),
            (0.048, 0.016),
            (0.052, 0.019),
        ],
        66,
    )
    ring(metal, 0, can_y, base + 0.002, 0.040, 0.002, 66)
    ring(metal, 0, can_y, base + 0.279, 0.0433, 0.00265, 66, 80)
    cyl("a5adb4", 0, can_y, base + 0.275, 0.043, 0.003, 66, m=80)
    ring("7e8284", 0, can_y, base + 0.276, 0.037, 0.0011, 66)
    ring("e0e5e9", 0, can_y, base + 0.276, 0.035, 0.00085, 66)
    # Raised oval rim and recessed, already opened drinking aperture.
    for c, w, d, h, k in [
        (metal, 0.033, 0.027, 0.2767, 66),
        ("211810", 0.029, 0.023, 0.2774, 67),
    ]:
        soft(c, 0, can_y + 0.020, base + h, w, d, 0.0018, k, 0.74)
    soft("575757", 0, can_y + 0.011, base + 0.278, 0.022, 0.005, 0.0015, 66)
    for j in [-1, 1]:
        rod(
            metal,
            (j * 0.009, can_y - 0.019, base + 0.282),
            (j * 0.01, can_y + 0.003, base + 0.279),
            0.0025,
            66,
        )
    ring(metal, 0, can_y - 0.018, base + 0.282, 0.009, 0.0026, 66, 32)
    soft("d0cfc8", 0, can_y + 0.002, base + 0.28, 0.023, 0.014, 0.003, 66, 0.42)
    cyl("999c9d", 0, can_y, base + 0.282, 0.003, 0.003, 66)
    part("Пивной бокал • хрусталь")
    turn(
        "effaff",
        glass_y,
        [
            (0.0001, 0.004),
            (0.044, 0.002),
            (0.047, 0.0005),
            (0.05, 0.001),
            (0.052, 0.003),
            (0.052, 0.01),
            (0.05, 0.015),
            (0.048, 0.022),
            (0.048, 0.03),
            (0.05, 0.067),
            (0.064, 0.184),
            (0.0655, 0.209),
            (0.065, 0.232),
            (0.063, 0.255),
            (0.062, 0.257),
            (0.060, 0.257),
            (0.059, 0.255),
            (0.061, 0.232),
            (0.0615, 0.209),
            (0.06, 0.184),
            (0.046, 0.067),
            (0.044, 0.03),
            (0.042, 0.023),
            (0.039, 0.020),
            (0.0001, 0.020),
        ],
        68,
    )
    ring("f9fcff", 0, glass_y, base + 0.256, 0.061, 0.00165, 68, 96)
    ring("f9fcff", 0, glass_y, base + 0.006, 0.051, 0.001, 68, 96)
    # Both liquid surfaces share the same radius samples so that the web
    # renderer can incline the free surface as the glass approaches the lips.
    part("Светлое пиво и пена")
    turn(
        "eda321",
        glass_y,
        [
            (0, 0.02),
            (0.039, 0.02),
            (0.043, 0.024),
            (0.044, 0.03),
            (0.046, 0.067),
            (0.060, 0.184),
            (0.0615, 0.209),
            (0.061, 0.225),
            *[(r, 0.225) for r in np.linspace(0.06, 0, 24)],
        ],
        69,
    )
    turn(
        "fff1d2",
        glass_y,
        [
            (0.061, 0.225),
            (0.060, 0.242),
            (0.059, 0.247),
            *[(r, 0.246) for r in np.linspace(0.058, 0, 24)],
        ],
        70,
    )


def carved_top(grid, ty, a, b):
    """Refine only the patch under the lettering. No decal or overlapping lid."""

    def wood(x, y, depth=0):
        grid(
            "ffffff",
            np.stack([0.775 * x, ty + 0.775 * y, 0.802 - depth + 0 * x], axis=2),
            19,
            np.stack([0.5 + 0.5 * x, 0.5 + 0.5 * y], axis=2),
        )

    # Straight patch boundaries prevent subpixel cracks after quantization.
    left, right, lo, hi = 83, 94, 49, 95

    def patch(scale):
        return np.meshgrid(
            np.linspace(0.115, 0.232, (right - left) * scale + 1) / 0.775,
            np.linspace(-0.242, 0.242, (hi - lo) * scale + 1) / 0.775,
        )

    area = np.s_[lo : hi + 1, left : right + 1]
    a[area], b[area] = patch(1)
    for s in (
        np.s_[: lo + 1, :],
        np.s_[hi:, :],
        np.s_[lo : hi + 1, : left + 1],
        np.s_[lo : hi + 1, right:],
    ):
        wood(a[s], b[s])

    x, y = patch(11)
    # Knife strokes in millimetres. Let the cut drift slightly and break up
    # at the ends. Their V sections expose the pale wood under the varnish.
    strokes = {
        "M": [(0, 0, 1, 55), (1, 55, 15, 23), (15, 23, 29, 55), (29, 55, 30, 0)],
        "E": [(0, 0, 1, 55), (1, 54, 24, 55), (1, 28, 21, 29), (0, 0, 25, 1)],
        "H": [(0, 55, 0, 0), (26, 55, 25, 0), (-1, 27, 26, 28)],
        "T": [(0, 54, 30, 55), (15, 54, 14, 0)],
        "Y": [(0, 55, 14, 27), (29, 55, 14, 27), (14, 27, 14, 0)],
        "I": [(0, 55, 12, 55), (6, 55, 6, 0), (0, 0, 12, 1)],
        "L": [(1, 55, 0, 0), (0, 0, 24, 0)],
        "A": [(0, 0, 14, 55), (14, 55, 29, 0), (6, 20, 23, 20)],
        "Z": [(0, 55, 27, 55), (27, 55, 0, 0), (0, 0, 28, 1)],
    }
    text = "MEHMET YILMAZ"
    advance = {
        c: max(max(i, k) for i, _, k, _ in lines) + 10 for c, lines in strokes.items()
    }
    advance[" "] = 16
    rng = np.random.default_rng(716)
    depth = np.zeros_like(x)
    X, Y = y * 775, 178 - x * 775
    offset = -sum(advance[c] for c in text) * 0.5 + 5
    for c in text:
        lean = rng.uniform(-0.015, 0.082)
        base = rng.uniform(-2.2, 2.2) - 27
        for i, j, k, l in strokes.get(c, []):
            i, j, k, l = np.array(
                [i + offset + j * lean, j + base, k + offset + l * lean, l + base]
            ) + rng.normal(0, 0.68, 4)
            dx, dy = k - i, l - j
            size = np.hypot(dx, dy)
            along = ((X - i) * dx + (Y - j) * dy) / size
            across = ((Y - j) * dx - (X - i) * dy) / size
            across += (
                0.38 * np.sin(along * 0.21 + offset)
                + 0.19 * np.sin(along * 0.71)
                + rng.normal(0, 0.105, x.shape)
            )
            taper = np.clip(np.minimum(along + 3, size + 3 - along) * 0.32, 0, 1)
            width = rng.uniform(2.3, 3.0) * taper
            cut = np.maximum(0, width - np.abs(across)) * 0.86
            # Shallow parallel score where the blade skipped.
            cut += (
                np.maximum(0, 1.15 * taper - np.abs(across - 3.1))
                * np.maximum(0, np.sin(along * 0.13))
                * 0.62
            )
            depth = np.maximum(depth, cut)
        offset += advance[c]
    wood(x, y, depth * 0.001)


def bed(part, grid, box, cyl, soft):
    """Walnut bed, channelled headboard, layered linens and a woven runner."""
    y = 2.135
    walnut, oak, brass = "583223", "965532", "ce9451"
    cotton, blue, claret = "fff4da", "426782", "843145"
    part("Кровать • орех и латунь")
    for x in [0.397, 2.51]:
        for side in (-1, 1):
            cy = y + 0.555 * side
            cyl(walnut, x, cy, 0.122, 0.052, 0.21, 1, 0.072, 20)
            cyl(brass, x, cy, 0.038, 0.057, 0.036, 2, 0.056)
            cyl(brass, x, cy, 0.179, 0.069, 0.009, 2)
    soft(walnut, 1.43, y, 0.255, 2.306, 1.312, 0.204, 1, 0.13, m=48)
    for z, h, c, k in [
        (0.178, 0.012, brass, 2),
        (0.344, 0.054, oak, 1),
        (0.369, 0.009, brass, 2),
    ]:
        soft(c, 1.43, y, z, 2.32, 1.327, h, k, 0.12, m=48)
    for x in (0.68, 1.43, 2.18):
        box(oak, x, y - 0.654, 0.253, 0.707, 0.016, 0.105, 1)
        box(walnut, x, y - 0.664, 0.253, 0.665, 0.011, 0.078, 1)
    # Padded flutes set into a stepped wood surround.
    soft(walnut, 2.632, y, 0.719, 0.138, 1.355, 1.135, 1, 0.18, m=56)
    soft(brass, 2.554, y, 0.862, 0.031, 1.285, 0.774, 2, 0.19, m=48)
    soft("462119", 2.535, y, 0.86, 0.036, 1.26, 0.745, 0, 0.2, m=48)
    for j in range(-4, 5):
        soft("a35936", 2.515, y + j * 0.134, 0.856, 0.102, 0.136, 0.699, 5, 0.44, m=32)
    for j in (-1, 1):
        cy = y + j * 0.653
        cyl(oak, 2.62, cy, 0.72, 0.045, 1.113, 1, m=24)
        for z, r, h in [
            (1.26, 0.052, 0.024),
            (0.433, 0.047, 0.021),
            (1.294, 0.037, 0.047),
        ]:
            cyl(brass, 2.62, cy, z, r, h, 2)
        soft(brass, 2.62, cy, 1.323, 0.073, 0.073, 0.066, 2, 0.92, m=24)
    soft("e9dec6", 1.419, y, 0.463, 2.237, 1.26, 0.234, 73, 0.18, m=64)
    for z in [0.394, 0.531]:
        soft("cdbda0", 1.419, y, z, 2.238, 1.263, 0.012, 73, 0.13, m=48)
    part("Кровать • подушки с кантом")

    # Two pillowcases and an accent cushion. A pinched welt traces the equator.
    def pillow(cx, cy, cz, sx, sy, sz, pitch, turn, colour, cord):
        def points(a, b, r=0):
            def power(t, e):
                return np.sign(t) * np.abs(t) ** e

            u = power(np.cos(a) * np.cos(b), 0.47)
            v = power(np.sin(a) * np.cos(b), 0.47)
            w = power(np.sin(b), 0.77)
            fold = 0.012 * (v**8 * np.cos(u * 23) + u**8 * np.sin(v * 28 + u))
            X = u * (sx + r)
            Y = v * (sy + r)
            Z = w * sz + fold + 0.023 * (u * v) ** 4
            X, Z = (
                X * np.cos(pitch) - Z * np.sin(pitch),
                Z * np.cos(pitch) + X * np.sin(pitch),
            )
            return np.stack(
                [
                    cx + X * np.cos(turn) - Y * np.sin(turn),
                    cy + X * np.sin(turn) + Y * np.cos(turn),
                    cz + Z,
                ],
                axis=2,
            )

        a, b = np.meshgrid(np.linspace(0, 2 * pi, 81), np.linspace(-pi / 2, pi / 2, 37))
        grid(colour, points(a, b), 73)
        a, b = np.meshgrid(np.linspace(0, 2 * pi, 81), np.linspace(-0.025, 0.025, 5))
        grid(cord, points(a, b, 0.006 * np.cos(60 * b)), 73)

    for s in [-1, 1]:
        pillow(
            2.237,
            y + 0.301 * s,
            0.76,
            0.296,
            0.298,
            0.137,
            0.58,
            s * 0.055,
            cotton,
            "c4aa80",
        )
    pillow(1.979, y - 0.055, 0.708, 0.174, 0.329, 0.123, 0.67, -0.089, claret, "edbb6b")

    part("Кровать • стёганое покрывало")

    # A single surface bends around both mattress edges. Layers share its
    # drape so that seams and borders follow the folds all the way down.
    def cloth(start, end, height, colour, nx, style, extent=0.89):
        u, v = np.meshgrid(np.linspace(0, 1, nx), np.linspace(-extent, extent, 137))
        d = start + (end - start) * u
        edge = np.abs(v)
        bend = np.clip((edge - 0.536) / 0.176, 0, 1) * pi / 2
        fall = np.maximum(edge - 0.712, 0)
        vertical = np.sin(bend)
        folds = (
            0.008 * np.sin(19 * d + v * 5)
            + 0.004 * np.cos(36 * d + v * 7)
            + 0.003 * np.cos(24 * v + 3 * d)
        )
        loft = height + folds + 0.013 * np.cos(7 * v) * np.sin(5.5 * d)
        if style == "quilt":
            # Compressed channels between the padded diamonds.
            q = np.abs(np.sin((d + v) * 12.8) * np.sin((d - v) * 12.8))
            loft += 0.021 * np.sqrt(q)
        elif style == "cuff":
            t = (d - 1.556) / 0.346
            loft += 0.019 * np.maximum(0, np.sin(pi * t)) ** 0.45 + 0.006 * np.sin(
                14 * v + 3 * t
            )
            d += 0.012 * np.cos(10 * v) + 0.012 * v
        elif style == "runner":
            loft += 0.008 * np.cos(41 * d + 3 * v) + 0.016 * np.sin(
                pi * (d - 0.478) / 0.397
            )
            d += 0.012 * np.cos(9 * v) - 0.013 * v
        d += 0.01 * np.sin(v * 8 + d) * vertical
        rad = 0.112 + loft
        # Flare the hem around the wood trim below the mattress.
        cy = y + np.sign(v) * (
            np.minimum(edge, 0.536) + rad * vertical + 0.04 * vertical**3
        )
        z = 0.515 + rad * np.cos(bend) - fall * (0.92 + 0.085 * np.sin(19 * d))
        if style == "quilt":
            # Round the foot and let the corners hang a little lower.
            d += (
                0.257
                * np.clip((edge - 0.512) / 0.378, 0, 1) ** 2
                * np.maximum(0, 1 - d / 0.6) ** 2
            )
            over = np.maximum(0, 0.39 - d)
            angle = np.minimum(over / 0.14, pi / 2)
            drop = 0.14 * (1 - np.cos(angle)) + np.maximum(0, over - 0.14 * pi / 2)
            d += over - (0.14 + 0.012 * np.sin(19 * v) + folds) * np.sin(angle)
            z -= drop * (1 - 0.52 * vertical)
        grid(
            colour,
            np.stack([d, cy, z], axis=2),
            73,
            np.stack([u, (v / extent + 1) * 0.5], axis=2),
        )

    cloth(0.007, 1.956, 0, blue, 201, "quilt")
    cloth(1.556, 1.902, 0.027, cotton, 39, "cuff", 0.867)
    cloth(1.591, 1.603, 0.029, "b28a54", 4, "cuff", 0.869)
    cloth(0.478, 0.875, 0.033, claret, 51, "runner", 0.981)
    for x, w, c in [
        (0.508, 0.013, "e7ba75"),
        (0.535, 0.006, cotton),
        (0.806, 0.006, cotton),
        (0.828, 0.013, "e7ba75"),
    ]:
        cloth(x, x + w, 0.035, c, 4, "runner", 0.982)
