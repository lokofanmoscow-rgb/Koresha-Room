"""Valera's display cabinet and toy collection. Local +Z is up, -Y faces the viewer."""

from functools import lru_cache
import random
from math import sin, cos, pi
import numpy as np


@lru_cache(None)
def surface(m, exponent):
    # Reuse the unit superellipsoid and its normals for the moulded plastic parts.
    lat, lon = np.meshgrid(
        np.linspace(-pi / 2, pi / 2, m // 2 + 1),
        np.linspace(0, 2 * pi, m + 1),
        indexing="ij",
    )
    a = np.stack(
        (np.cos(lat) * np.cos(lon), np.cos(lat) * np.sin(lon), np.sin(lat)), axis=2
    )
    a[np.abs(a) < 1e-8] = 0
    return tuple(np.sign(a) * np.abs(a) ** p for p in (exponent, 2 - exponent))


def build(box, grid, part):
    rng = random.Random(190)
    cx = 0.55
    # Open-back birch carcass. Three rows of two bays plus the display on top.
    part("Берёзовый стеллаж")
    for x in [cx - 0.873, cx, cx + 0.873]:
        box("fff4db", x, 2.52, 1.14, 0.043, 0.66, 2.14, 25, 0.03)
    for i in range(4):
        z = 0.09 + 0.70 * i
        box("fff5e3", cx, 2.52, z, 1.795, 0.666, 0.043, 25, 0.026)
        box("fff9e9", cx, 2.184, z, 1.796, 0.012, 0.042, 25, 0.019)
        if i:
            box("ffeec8", cx, 2.24, z - 0.025, 1.692, 0.016, 0.006, 4)
    box("caba9e", cx, 2.54, 0.034, 1.72, 0.59, 0.068, 25, 0.04)
    for tier in [1, 2]:
        for row in range(1, 4):
            h = row * 0.072
            box(
                "eee0c8",
                cx,
                2.296 + 0.153 * row,
                0.1115 + tier * 0.7 + h / 2,
                1.71,
                0.155,
                h,
                25,
                0.024,
            )

    masks = ["ff741d", "d9142c", "1686ef", "a054ce"]
    greens = [
        ["128875", "459247", "2a913f", "4c7f36"],
        ["70ad35", "38954d", "16a67d", "82a836"],
        ["236b3c", "196438", "09714b", "586638"],
        ["347a50", "50965b", "165848", "574331"],
        ["059774", "2a9946", "0a884d", "85be3a"],
    ]
    brown, metal, black, gold = "572e24", "c4ced7", "17151c", "ffd256"

    def toy(x, y, z, height, hero, edition, pose, detail=8, flat=False, duck=False):
        a = rng.uniform(-0.24, 0.24) if not flat else 0
        rot = np.array([[cos(a), -sin(a), 0], [sin(a), cos(a), 0], [0, 0, 1]])
        transform = height * rot @ np.diag([1, 0.16 if flat else 1, 1])
        normal = rot @ np.diag([1, 6.25 if flat else 1, 1])
        origin = np.array([x, y, z])

        def piece(c, p, size, exp=1, axis=None, quality=0):
            mesh, n = surface(max(6, detail + quality), exp)
            scale = np.array(size) * 0.5
            m = transform if axis is None else transform @ axis
            nm = normal if axis is None else normal @ axis
            grid(
                c,
                origin + transform @ p + (mesh * scale) @ m.T,
                24,
                n=(n / scale) @ nm.T,
            )

        def limb(c, p, q, r, exp=0.88, fat=1):
            p, q = np.asarray(p), np.asarray(q)
            length = np.linalg.norm(q - p)
            w = (q - p) / length
            u = np.array([w[2], 0, -w[0]])
            if np.linalg.norm(u) < 0.01:
                u = np.array([1.0, 0, 0])
            u /= np.linalg.norm(u)
            v = np.cross(w, u)
            piece(
                c,
                (p + q) / 2,
                (r * 2, r * 2 * fat, length + r * 0.52),
                exp,
                np.column_stack((u, v, w)),
                -2,
            )

        mask = masks[hero]
        skin = greens[edition][hero]
        plate = ["efb555", "ffe29c", "ffc232", "c69157", "ffac24"][edition]
        if flat and edition == 1:
            skin = "b86a29"
        pad = mask if edition in (0, 2, 4) else brown
        if duck:
            piece("19181a", (0, 0, 0.12), (1.04, 0.92, 0.29), 0.44)
            piece("ffbf16", (0, 0, 0.38), (0.76, 0.7, 0.46))
            piece("77c92a", (0, -0.045, 0.65), (0.74, 0.7, 0.69))
            piece(mask, (0, -0.055, 0.66), (0.77, 0.74, 0.18), 0.7)
            piece("ff8220", (0, -0.4, 0.51), (0.46, 0.29, 0.12))
            for s in [-1, 1]:
                piece(black, (s * 0.143, -0.396, 0.66), (0.079, 0.067, 0.088))
            return

        # Shell, rim, plated chest, belt and the individual letter buckle.
        piece("36221a", (0, 0.072, 0.59), (0.476, 0.28, 0.544), 0.89)
        piece("968044", (0, 0.089, 0.59), (0.487, 0.21, 0.53), 0.87)
        piece("53422a", (0, 0.132, 0.59), (0.452, 0.225, 0.5))
        piece(skin, (0, 0, 0.588), (0.444, 0.298, 0.484), 0.83)
        piece("a36426", (0, -0.117, 0.586), (0.357, 0.126, 0.408), 0.66)
        for side in (-1, 1):
            for h, w, d in [
                (0.431, 0.130, 0.112),
                (0.559, 0.161, 0.131),
                (0.697, 0.179, 0.151),
            ]:
                piece(plate, (side * (w * 0.5 + 0.001), -0.159, h), (w, 0.122, d), 0.48)
            if detail >= 12:
                # Small fabric tails tied beneath the belt.
                limb(
                    brown,
                    (0, -0.214, 0.47),
                    (0.046 * side, -0.2, 0.356),
                    0.016,
                    0.53,
                    0.42,
                )
        piece(brown, (0, -0.015, 0.47), (0.423, 0.439, 0.071), 0.43)
        piece(metal, (0, -0.238, 0.47), (0.095, 0.024, 0.094))
        piece(black, (0, -0.251, 0.47), (0.076, 0.012, 0.076))
        if detail >= 10:
            letter = [
                [(0, 0), (0, 1), (0.5, 0.4), (1, 1), (1, 0)],
                [(0, 0), (0, 1), (0.95, 1), (0.95, 0.55), (0, 0.55), (1, 0)],
                [(0, 1), (0, 0), (1, 0)],
                [(0, 0), (0, 1), (0.8, 0.85), (1, 0.5), (0.8, 0.15), (0, 0)],
            ][hero]
            pts = [((u - 0.5) * 0.032, -0.26, 0.45 + v * 0.04) for u, v in letter]
            for a, b in zip(pts, pts[1:]):
                limb(gold, a, b, 0.005, 0.48)
        if edition in (0, 3) or hero == 2 and edition == 1:
            limb(
                brown,
                (-0.165, -0.161, 0.784),
                (0.142, -0.221, 0.504),
                0.026,
                0.46,
                0.54,
            )
            piece(gold, (-0.068, -0.208, 0.693), (0.041, 0.02, 0.041))
        # Wide muzzle, tied eye mask, raised brows, eyes and different expressions.
        piece(skin, (0, -0.025, 0.797), (0.184, 0.187, 0.178))
        piece(skin, (0, -0.055, 0.89), (0.294, 0.284, 0.235), 0.92, quality=2)
        piece(mask, (0, -0.066, 0.904), (0.318, 0.313, 0.095), 0.61, quality=2)
        piece(skin, (0, -0.129, 0.85), (0.3, 0.222, 0.133), 0.84, quality=2)
        piece(
            black, (0, -0.235, 0.833), (0.16, 0.018, 0.04 if pose % 3 else 0.018), 0.72
        )
        if pose % 3:
            piece("fff9dc", (0, -0.243, 0.836), (0.141, 0.009, 0.025), 0.72)
            if detail >= 12:
                for dx in [-0.034, 0, 0.034]:
                    piece(
                        "94735c",
                        (dx, -0.248, 0.836),
                        (0.002, 0.003, 0.021),
                        0.55,
                        quality=-6,
                    )
        for s in (-1, 1):
            if detail >= 10:
                limb(
                    "241622",
                    (s * 0.023, -0.219, 0.898),
                    (s * 0.103, -0.197, 0.918),
                    0.022,
                    0.70,
                )
            limb(
                "fffbe4",
                (s * 0.024, -0.226, 0.898),
                (s * 0.102, -0.203, 0.919),
                0.018,
                0.72,
            )
            if edition != 2:
                piece(black, (s * 0.059, -0.233, 0.906), (0.019, 0.011, 0.025))
            piece("1b492d", (s * 0.026, -0.235, 0.868), (0.013, 0.012, 0.009))
        knot = 1 if pose % 2 else -1
        piece(mask, (knot * 0.105, 0.036, 0.9), (0.082, 0.083, 0.086))
        for i in range(2):
            limb(
                mask,
                (knot * 0.109, 0.038, 0.9),
                (knot * (0.237 + i * 0.058), 0.064, 0.875 + 0.066 * i),
                0.022,
                0.67,
                0.46,
            )
            limb(
                mask,
                (knot * (0.237 + i * 0.058), 0.064, 0.875 + 0.066 * i),
                (knot * (0.32 + i * 0.054), 0.063, 0.81 + 0.127 * i),
                0.019,
                0.8,
                0.48,
            )

        for s in [-1, 1]:
            # Sculpted thighs, knee armour, calf, split toes and ankle wraps.
            spread = 0.133 + 0.016 * ((pose + s) % 3)
            knee = (s * spread, -0.034, 0.23)
            ankle = (s * (spread + 0.022), 0, 0.077)
            limb(skin, (s * 0.087, 0, 0.418), knee, 0.087)
            limb(skin, knee, ankle, 0.066)
            piece(pad, knee, (0.155, 0.162, 0.083), 0.67)
            piece(pad, (s * spread, -0.1, 0.23), (0.123, 0.07, 0.111), 0.74)
            piece(
                "d6c6a9" if edition == 3 else pad,
                (s * (spread + 0.02), 0, 0.096),
                (0.131, 0.13, 0.041),
                0.6,
            )
            piece(skin, (ankle[0], -0.033, 0.055), (0.137, 0.198, 0.104), 0.75)
            for toe in [-1, 1]:
                piece(
                    skin,
                    (ankle[0] + toe * 0.039, -0.115, 0.037),
                    (0.075, 0.118, 0.074),
                    0.74,
                )
            # Offset shoulder and elbow joints give each row different silhouettes.
            lift = ((pose + s * 2) % 5) * 0.043
            shoulder = (s * 0.218, -0.012, 0.703)
            elbow = (s * (0.271 + lift * 0.28), -0.054, 0.527 + lift * 0.39)
            hand = (
                s * (0.328 - lift * 0.64),
                -0.172 - lift * 0.41,
                0.384 + lift * 1.41,
            )
            piece(skin, shoulder, (0.169, 0.184, 0.174))
            if edition == 0 and hero in [1, 3]:
                piece(pad, (s * 0.221, -0.018, 0.744), (0.182, 0.189, 0.11), 0.65)
            limb(skin, shoulder, elbow, 0.074)
            piece(pad, elbow, (0.139, 0.143, 0.105), 0.63)
            limb(skin, elbow, hand, 0.066)
            wrist = np.array(hand) * 0.77 + np.array(elbow) * 0.23
            piece(pad, wrist, (0.127, 0.118, 0.069), 0.59)
            piece(skin, hand, (0.119, 0.107, 0.116), 0.63)
            if detail >= 10:
                for dz in [-0.024, 0.024]:
                    piece(
                        skin,
                        (hand[0], hand[1] - 0.041, hand[2] + dz),
                        (0.107, 0.058, 0.048),
                        0.6,
                        quality=-4,
                    )
            piece(
                skin,
                (hand[0] - s * 0.041, hand[1] - 0.041, hand[2] + 0.021),
                (0.059, 0.047, 0.061),
            )
            hx, hy, hz = hand
            if hero == 0:
                limb(
                    "bc662d",
                    (hx, hy, hz - 0.09),
                    (hx + s * 0.018, hy, hz + 0.15),
                    0.017,
                    0.38,
                )
                limb(
                    metal,
                    (hx + s * 0.018, hy, hz + 0.15),
                    (hx + s * 0.061, hy - 0.008, hz + 0.103),
                    0.006,
                )
                limb(
                    "dc8c38",
                    (hx + s * 0.061, hy - 0.008, hz + 0.103),
                    (hx + s * 0.043, hy - 0.012, hz - 0.067),
                    0.016,
                    0.37,
                )
            elif hero == 1:
                limb(black, (hx, hy, hz - 0.055), (hx, hy, hz + 0.065), 0.016, 0.47)
                for j in [-1, 0, 1]:
                    limb(
                        metal,
                        (hx, hy, hz + 0.062),
                        (hx + j * 0.056, hy, hz + 0.157 if j else hz + 0.297),
                        0.009,
                    )
            elif hero == 2:
                if s == 1 and edition in (2, 3):
                    limb(
                        metal,
                        (hx - 0.036, hy - 0.028, hz - 0.034),
                        (hx - 0.53, hy - 0.16, max(0.067, hz - 0.41)),
                        0.019,
                        0.48,
                        0.32,
                    )
                    limb(
                        metal,
                        (hx - 0.065, hy - 0.02, hz + 0.012),
                        (hx - 0.006, hy - 0.042, hz - 0.082),
                        0.012,
                        0.51,
                    )
                    limb(
                        mask,
                        (hx, hy, hz),
                        (hx + 0.073, hy + 0.017, hz + 0.071),
                        0.016,
                        0.54,
                    )
                else:
                    limb(
                        black,
                        (-s * 0.158, 0.177, 0.379),
                        (s * 0.22, 0.166, 0.872),
                        0.024,
                        0.46,
                    )
                    limb(
                        metal, (s * 0.194, 0.165, 0.84), (s * 0.25, 0.165, 0.881), 0.016
                    )
                    limb(
                        mask,
                        (s * 0.222, 0.164, 0.867),
                        (s * 0.313, 0.16, 0.982),
                        0.017,
                        0.5,
                    )
            elif s == 1:
                limb(
                    "ad662f",
                    (hx - 0.135, hy, 0.075),
                    (hx + 0.062, hy, 1.061),
                    0.017,
                    0.4,
                )
                limb("ffe0ad", (hx - 0.04, hy, 0.5), (hx + 0.012, hy, 0.76), 0.018, 0.4)

    # The front of each bay is the small quartet. The figures get larger
    # and stand higher towards the back, as in the collector's photographs.
    for tier in (1, 2):
        for bay in (-1, 1):
            part(f"Коллекция • ряд {tier + 1} • секция {bay}")
            for row in range(4):
                for i in range(4):
                    edition = (tier * 2 + bay + row) % 5
                    h = [0.216, 0.236, 0.249, 0.288][row] * rng.uniform(0.91, 1.04)
                    toy(
                        cx + bay * 0.435 + (i - 1.5) * 0.201,
                        2.296 + row * 0.153,
                        0.1115 + tier * 0.7 + row * 0.072,
                        h,
                        i,
                        edition,
                        rng.randrange(10),
                        12 if not row else 8,
                    )
    for bay in (-1, 1):
        part(f"Коллекция • большие • секция {bay}")
        for i in range(4):
            row = i in [0, 3]
            toy(
                cx + bay * 0.435 + (0.195 if i >= 2 else -0.195),
                2.697 if row else 2.454,
                0.112,
                0.581 if row else 0.536,
                i,
                2 if bay < 0 else 3,
                i + bay,
                12 if row else 16,
            )
            toy(cx + bay * 0.435 + (i - 1.5) * 0.195, 2.265, 0.112, 0.182, i, 3, i, 10)
    part("Коллекция • миниатюры")
    for i in range(8):
        toy(cx + (i - 3.5) * 0.197, 2.784, 2.2115, 0.401, i % 4, i // 4, i, 10, True)
    for row in range(3):
        for i in range(9):
            toy(
                cx + (i - 4) * 0.154,
                2.26 + row * 0.17,
                2.2115,
                [0.109, 0.158, 0.218][row],
                i % 4,
                (i + row) % 5,
                rng.randrange(12),
                8,
            )
    for i in range(4):
        toy(
            cx + (-0.789 if i < 2 else 0.789),
            2.291 + i % 2 * 0.149,
            2.212,
            0.138,
            i,
            i,
            i,
            12,
            duck=True,
        )
