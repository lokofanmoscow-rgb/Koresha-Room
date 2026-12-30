"""Static seated portrait of Kaká. The cushion centre is at Y=220 cm.
Work in centimetres, facing the table (-Y), before the room rotation.
"""

from math import pi, sin, tau

import numpy as np

from miniature import Model, curve, line, loft, sweep, unit

FACE = (111, "ffffff")
COTTON = (112, "fcfbf7")
SEAM = (112, "c4c6c8")
WOOL = (112, "1c1d22")
PLEAT = (112, "292a30")
BLACK = (113, "121215")
WELT = (113, "333032")
PEARL = (113, "f5f2e9")
SKIN = (114, "e3af91")
NAIL = (114, "edbcaa")
HAIR = (115, "241a19")
CHESTNUT = (115, "412e25")


def portrait(h):
    # Front projection in pixels of the portrait. Each row gives the image
    # ordinate, half breadth, depth of the front, and position of the ear
    # plane in cm. The temples, cheekbones, jaw and chin have different arcs.
    rows = [
        (1318, 0.2, 7.5, -7.4),
        (1298, 2.48, 8.6, -6.5),
        (1252, 3.63, 9.16, -5.3),
        (1168, 5.38, 9.14, -2.94),
        (1108, 6.08, 9.07, -1.32),
        (1016, 6.54, 9.21, -0.1),
        (931, 6.73, 9.23, 0.35),
        (842, 6.96, 9.15, 0.55),
        (778, 7.2, 9.18, 0.64),
        (680, 7.35, 9.08, 0.68),
        (590, 7.42, 9.53, 0.71),
        (494, 7.52, 9.6, 0.76),
        (372, 7.53, 9.35, 0.9),
        (287, 7.28, 8.94, 1),
        (204, 6.39, 8, 1),
        (124, 4.38, 5, 1.1),
        (93, 0.1, -1, 1.1),
    ]
    py, w, front, side = curve(rows, 5).T[:, :, None]
    a = np.linspace(-pi / 2, pi / 2, 85)[None]
    x = w * np.sin(a)
    z = (674 - py) / 50 + 0 * a
    y = side - (front + side) * (np.cos(a) ** 0.82)

    def bump(cx, cz, width, height):
        return np.exp(-(((abs(x) - cx) / width) ** 2) - ((z - cz) / height) ** 2)

    # Model the bridge, tip, nostrils, orbital rims and the lip line. Fade
    # the projection into the sides before the ear, keeping the nape bare.
    y -= (
        1.65 * bump(0, -2.83, 0.91, 0.86)
        + 1.24 * bump(0, -1.08, 0.78, 2.6)
        + 0.67 * bump(1.09, -3.48, 0.54, 0.58)
        - 0.18 * bump(0.87, -3.79, 0.37, 0.22)
        - 0.64 * bump(3.55, 0.08, 2.09, 1.09)
        + 0.35 * bump(3.5, 1.58, 2.29, 0.75)
        + 0.4 * bump(4.24, -2.2, 1.96, 1.27)
        + 0.45 * bump(0, -6.03, 2.35, 1.3)
        + 0.34 * bump(0, -7.27, 1.87, 0.43)
        - 0.21 * bump(0, -8.25, 1.82, 0.5)
        + 0.27 * bump(0, -10.02, 1.98, 1.07)
    ) * np.cos(a)
    p = np.stack([x, y, z], -1)
    uv = np.stack([(560 + x * 50) / 1122, 1 - (674 - z * 50) / 1402], -1)
    h.grid(FACE[1], p @ h.axes + h.center, FACE[0], uv)
    back = side + (front + side) * np.cos(a) * 1.08
    h.patch(SKIN, np.stack([-x, back, z], -1))
    for s in (-1, 1):
        h.oval(SKIN, (s * 7.44, 0.12, -3.2), (1.55, 1.35, 3), 0.87, 22, 14)
        h.oval((114, "b57a66"), (s * 8.27, -0.77, -3.12), (0.48, 0.4, 1.61))
        line(
            h,
            SKIN,
            [
                (s * 8, -1, -4.78),
                (s * 8.75, -0.77, -2.84),
                (s * 8.45, -0.54, -0.81),
                (s * 7.47, -0.73, -0.47),
            ],
            0.31,
            8,
        )


class HairProjection:
    """Front projection over the fringe, wrapping around the temples."""

    def __init__(self, head):
        self.head = head

    def patch(self, material, points):
        x, y, z = points.transpose(2, 0, 1)
        # On the sides use the arc around the skull instead of X. Varying
        # the depth coordinate here prevents streaks when seen in profile.
        around = np.arctan2(y, np.abs(x)) / pi + 0.5
        blend = np.clip((y + 6.6) / 5.9, 0, 1)
        blend = blend**2 * (3 - 2 * blend)
        v = (674 - 50 * z) * (1 - blend) + (597 - 34 * z) * blend
        v = np.clip(v, 45, 723)
        levels = [45, 75, 110, 170, 240, 310, 420, 530, 660, 723]
        inner = [0, 0, 0, 0, 0, 198, 288, 322, 351, 376]
        outer = [71, 151, 236, 301, 354, 406, 445, 474, 477, 455]
        lo = np.interp(v, levels, inner)
        hi = np.interp(v, levels, outer)
        strand = 0.51 + 0.40 * np.sin(12 * around + z * 0.18)
        u = np.clip(np.abs(x) * 50, lo, hi) * (1 - blend)
        u += (lo + strand * (hi - lo)) * blend
        uv = np.stack([(560 + u * np.sign(x)) / 1122, 1 - v / 1402], axis=-1)
        h = self.head
        h.grid(material[1], points @ h.axes + h.center, 116, uv)


def hair(h):
    # Cover the back and crown. Bring the two sides down behind the ears
    # and sweep the fringe away from the centre of the forehead.
    locks = HairProjection(h)
    u, t = np.meshgrid(np.linspace(-pi, pi, 65), np.linspace(0, 1, 28))
    edge = np.interp(
        abs(u), [0, 0.68, 1, 1.32, 1.68, 2.1, pi], [7.75, 7.23, 4.1, 0.1, -1.13, -9.36, -10.1]
    )
    z = edge + (12.6 - edge) * np.sin(t * pi / 2)
    radius = np.sqrt(np.maximum(0.001, 1 - (np.maximum(z - 3.1, 0) / 9.5) ** 2))
    radius *= 1 + 0.029 * np.sin(12 * u + 2 * t)
    locks.patch(
        HAIR, np.stack([8.25 * np.sin(u) * radius, 0.84 - 10.77 * np.cos(u) * radius, z], -1)
    )
    for s in (-1, 1):
        # Chunky overlapping locks with a few thinner, lighter ridges.
        for i in range(8):
            f = i / 7
            path = [
                (s * 0.56, -3.2 + 6 * f, 11.6 - f, 0.67),
                (s * 3.62, -5 + 9 * f, 11.67 - f, 1.12),
                (s * 6.81, -6.34 + 12 * f, 8.7 - 2 * f, 1.63),
                (s * 8.2, -4.89 + 12 * f, 4.2 - 3 * f, 1.48),
                (s * (8.39 + 0.55 * sin(i * 3)), -3.43 + 11 * f, 1 - 4.3 * f, 1.27),
                (s * (9.74 - f), -2.51 + 11 * f, 0.13 - 5 * f, 0.12),
            ]
            sweep(locks, HAIR if i % 3 else (115, "30211c"), path, 12, 4, 0.061)
            line(
                h,
                CHESTNUT,
                [(x + 0.72 * s, y - 0.5, z + 0.59) for x, y, z, _ in path],
                (0.007, 0.122, 0.16, 0.055, 0.004),
            )
        for i in range(5):
            f = i / 4
            sweep(
                h,
                HAIR if i % 2 else (115, "31211b"),
                [
                    (s * 6, 1 + 6 * f, 0.6, 1.5),
                    (s * 7, 2 + 5.4 * f, -3.4, 1.6),
                    (s * (6.45 - f), 2.2 + 5 * f, -7.91, 1.47),
                    (s * (7.38 - 2.3 * f), 1.1 + 6 * f, -9.65 - f, 1.04),
                    (s * (8.66 - 2 * f), 1.45 + 6 * f, -9.02 - 2 * f, 0.06),
                ],
                12,
                4,
                0.09,
            )
        sweep(
            locks,
            HAIR,
            [
                (s * 7.5, -3.5, 3, 1.44),
                (s * 7.3, -3.72, 0.5, 1.1),
                (s * 7.08, -3.27, -2, 0.54),
                (s * 6.94, -2.49, -4.35, 0.06),
            ],
        )
        sweep(
            locks,
            HAIR,
            [
                (0.32, -4.8, 11.67, 0.69),
                (s * 3.57, -7.4, 10.8, 1.46),
                (s * 6.41, -7.95, 7.91, 1.71),
                (s * 6.94, -6.3, 4.28, 1.2),
                (s * 6.54, -5.59, 2.04, 0.74),
                (s * 7.5, -5.93, 0.7, 0.06),
            ],
            14,
            4,
            0.054,
        )
    # The loose curl over his right brow and the shorter parted forelock.
    line(
        h,
        HAIR,
        [
            (-2, -8, 10.3),
            (-4.65, -9.17, 7.85),
            (-4.72, -9.25, 4.86),
            (-3.35, -9.59, 3.52),
            (-1.84, -9.59, 3.48),
            (-0.34, -9.53, 4.16),
        ],
        (0.22, 0.72, 0.56, 0.26, 0.12, 0.005),
        10,
        5,
    )
    line(
        h,
        HAIR,
        [
            (2, -8.14, 10.24),
            (3.77, -9.45, 7.33),
            (3.07, -9.39, 4.33),
            (4.11, -9.22, 2.2),
            (5.66, -8.16, 1.35),
        ],
        (0.09, 0.43, 0.21, 0.08, 0.006),
        9,
        5,
    )


def trousers(m, ankles=(-55, -43)):
    m.oval(WOOL, (0, 0, 62), (19, 16, 11.6), 0.78, 32, 16)
    for s in (-1, 1):
        # The right foot is further forward. Each shin changes direction
        # at the turn-up; keep both heels on the carpet.
        y = ankles[0 if s == -1 else 1]
        sweep(
            m,
            WOOL,
            [
                (s * 9, 8, 63, 8.7, 9.24),
                (s * 9.6, -7, 63.5, 10.77, 11),
                (s * 12.51, -19, 62.6, 9.6, 10.6),
                (s * 15, -32, 60.2, 8.68, 9.04),
                (s * 17.4, -41, 58.2, 8.42, 8.57),
                (s * 18.9, -46.6, 57, 8.16, 8.44),
                (s * 19.24, -49.65, 55, 7.94, 8.57),
                (s * 19.37, -51.26, 51, 7.54, 7.73),
                (s * 19.64, -50.2, 47.36, 7.87, 7.72),
                (s * 20.25, -49.32, 44.65, 7.28, 7.91),
                (s * 20.55, -49.02, 39.05, 7.57, 8.19),
                (s * 20.25, -49 + 0.45 * (y + 49), 28, 7.11, 7.28),
                (s * 20.66, y, 18.2, 6.51, 6.46),
                (s * 20.73, y - 0.42, 16.4, 6.95, 7.1),
                (s * 20.62, y, 14.67, 6.57, 6.1),
                (s * 20.7, y - 0.21, 12.65, 7.05, 6.83),
                (s * 20.7, y, 12.42, 6.18, 5.85),
            ],
            26,
            3,
            0.035,
            (1, 0, 0),
        )
        line(
            m,
            PLEAT,
            [(s * 19.5, -59.23, 52), (s * 20.53, -57.25, 39), (s * 20.67, y - 6.55, 17)],
            (0.05, 0.16, 0.08),
        )
        # Black Oxford shoes, with separate stacked heel, welt and laces.
        shoe = Model(m.grid, (s * 0.207, 2.2 + y * 0.01, 0.016), s * 0.18, 0.01)
        shoe.oval(BLACK, (0, 1.1, 1.2), (4.72, 5.64, 1.2), 0.34, 24)
        shoe.oval(BLACK, (0, -8, 1.57), (5.68, 15.18, 1.04), 0.51, 32, 10)
        shoe.oval(WELT, (0, -8, 2.36), (5.79, 15.16, 0.35), 0.47, 32)
        loft(
            shoe,
            BLACK,
            [
                (0, -8, 2.6, 5.68, 15),
                (0, -7.88, 4.65, 5.56, 14.55),
                (0, -7.48, 5.86, 5.32, 13.95),
                (0, -3.27, 8.42, 4.66, 9.46),
                (0, -0.54, 11.2, 4.36, 5.8),
                (0, 0, 11.7, 4.08, 4.55),
                (0, 0, 17, 3.8, 4.13),
            ],
            28,
            3,
            0.74,
        )
        for i in range(5):
            for d in (-1, 1):
                line(
                    shoe,
                    WELT,
                    [
                        (-2.17 * d, -12 + i, 7.63 + i * 0.58),
                        (0, -11.88 + i, 8.97 + i * 0.61),
                        (2.17 * d, -11.17 + i, 8.34 + i * 0.58),
                    ],
                    0.16,
                )
    loft(
        m,
        BLACK,
        [
            (0, 0, z, w, d)
            for z, w, d in [
                (68, 18, 14),
                (68.3, 18.83, 14.47),
                (72, 18.66, 14.67),
                (72.15, 17.22, 14),
            ]
        ],
        38,
        2,
        0.8,
    )
    m.oval((113, "b7b2a1"), (0, -14.67, 70), (3.17, 0.45, 1.83), 0.25)
    m.oval(BLACK, (0, -15.02, 70), (2.65, 0.25, 1.32), 0.25)


def shirt(m):
    # Tucked-in shirt with an open neck. Keep the two sides of the placket
    # on the very same folded surface as the shoulders and waist.
    loft(
        m,
        SKIN,
        [
            (0, -4.7, 105, 7, 8.44),
            (0, -5.3, 113.8, 7.22, 9.23),
            (0, -6.31, 119.5, 6.76, 6.45),
            (0, -6.94, 123.23, 5.91, 6.5),
            (0, -7.35, 130, 6.1, 7),
        ],
        32,
    )
    # Taper from the yoke into the waist, then loosen over the belt.
    rows = [
        (71.4, 17.33, 13.41, 0),
        (72.56, 18.01, 14.19, -0.22),
        (74.31, 18.61, 14.22, -0.46),
        (75.38, 18.3, 14.28, -0.51),
        (77.4, 18.47, 14.3, -0.61),
        (82, 17.7, 13.82, -1.02),
        (87.72, 17.05, 13.52, -1.37),
        (93, 17.78, 13.94, -1.94),
        (100, 19.03, 14.31, -2.57),
        (105, 19.68, 13.82, -3.09),
        (109.3, 20.86, 12.74, -3.62),
        (113.55, 20.8, 10.77, -4.43),
        (115.64, 18.58, 9.91, -4.88),
        (117.08, 14.09, 8.67, -5.25),
        (119.38, 7.61, 7.48, -5.93),
    ]
    z, w, d, y = curve(rows, 6).T[:, :, None]
    gap = np.arcsin(np.maximum(0, z - 110.2) * 0.468 / w)
    a = gap + np.linspace(0, 1, 101)[None] * (tau - 2 * gap)
    x = w * np.sin(a)
    # Diagonal tension at the armholes and soft compression folds where
    # the shirt is tucked in. Keep the centre under the buttons flat.
    waist = np.exp(-(((z - 76.73) / 5.12) ** 2))
    shoulder = np.exp(-(((z - 99.3 - abs(x) * 0.4) / 6) ** 2))
    folds = 0.22 * np.sin(12 * a + 0.093 * z) + 0.17 * np.cos(18 * a - z * 0.076)
    folds += waist * (0.62 * np.sin(z * 2.3 + 0.42 * x) + 0.41 * np.cos(z + 9 * a))
    folds += 0.34 * shoulder * np.sin(z * 1.18 - abs(x) * 1.26) * abs(np.sin(a)) ** 2
    folds *= np.minimum(1, abs(x) / 4.1)
    px = (w + folds) * np.sin(a)
    py = y - (d + folds) * np.cos(a)
    surface = np.stack([px, py, z + a * 0], -1)
    m.patch(COTTON, surface)

    # A patch pocket following the actual curvature of the chest.
    chest = surface[:, :25]

    def front(x, z):
        heights = chest[:, 0, 2]
        i = np.searchsorted(heights, z)
        f = (z - heights[i - 1]) / (heights[i] - heights[i - 1])
        ring = chest[i - 1] * (1 - f) + chest[i] * f
        return np.interp(x, ring[:, 0], ring[:, 1])

    patch = []
    for t in np.linspace(0, 1, 19):
        row = []
        for v in np.linspace(-1, 1, 17):
            x = 9.88 + v * 5.57
            z0 = 91.78 + 12.11 * t + 1.78 * (1 - t) * abs(v)
            y0 = front(x, z0) - 0.16 - 0.31 * (1 - v * v) * (0.6 + 0.4 * t)
            row.append([x, y0, z0])
        patch.append(row)
    pocket = np.array(patch)
    m.patch(COTTON, pocket)
    m.wire(SEAM, pocket[-1], 0.097)
    m.wire(SEAM, pocket[-3], 0.048)
    for hem in [pocket[:, 0], pocket[:, -1], pocket[0]]:
        m.wire(SEAM, hem, 0.054)
    for i in (0, -1):
        line(m, SEAM, surface[:, i], 0.095, 5, 1)
    edge = surface[:, 0]
    strip = edge[edge[:, 2] <= 110.21]
    for s in (-1, 1):
        flap = strip + [s * 1.37, 0, 0]
        m.patch(COTTON, np.stack([strip + [0, -0.28, 0], flap + [0, -0.22, 0]], 1)[:, ::s])
        m.wire(SEAM, flap + [0, -0.21, 0], 0.072)
        # Roll the collar from the neckline to the two points in one
        # continuous piece. Each row pairs the fold with the free edge.
        collar = curve(
            [
                (4.17, -13.49, 119.47, 5.92, -17.58, 108.53),
                (5.06, -12.82, 119.88, 8.02, -16.55, 110.92),
                (6.14, -11.2, 120.61, 10.77, -14.7, 114.33),
                (6.85, -8.62, 121.26, 10.37, -11.12, 116.41),
                (7.12, -6.32, 121.73, 9.04, -6.21, 117.1),
                (6.47, -3.2, 122.11, 8.39, -2.63, 117.24),
                (4.27, 0.61, 122.34, 5.64, 1.02, 117.25),
                (0, 1.61, 122.68, 0, 2.45, 117.28),
            ],
            4,
        )
        t = np.linspace(0, 1, 16)[:, None, None]
        flap = (1 - t) * collar[None, :, :3] + t * collar[None, :, 3:]
        flap[..., 0] *= s
        flap[..., 1] -= 0.73 * np.sin(pi * t[..., 0])
        m.patch(COTTON, flap[:, ::-s])
        m.wire(SEAM, flap[:, 0], 0.072)
        m.wire(SEAM, flap[-1], 0.089)
        m.wire(SEAM, flap[0], 0.062)
        m.wire(SEAM, flap[-2, 1:], 0.032)
    for height in [74.25, 82.4, 90.56, 98.71, 106.85]:
        front = np.interp(height, strip[:, 2], strip[:, 1])
        m.oval(PEARL, (0, front - 0.52, height), (0.55, 0.22, 0.55), 0.81)
        for s in (-1, 1):
            m.oval(SEAM, (s * 0.13, front - 0.735, height), (0.072, 0.032, 0.072), sides=7, rows=4)


def sleeves(m):
    # The elbows stay outside the waist. Each cuff meets a slightly bent
    # wrist, with the palms lying on the thighs and fingers over the knees.
    for s in (-1, 1):
        reach = 2 if s == -1 else 0
        # Set-in sleeve. The top rings start inside the yoke and roll
        # over the deltoid. Let the elbow hang beside the ribs.
        data = [
            (15.82, -5.36, 113.94, 2.22),
            (17.91, -5.74, 113.01, 4.14),
            (18.81, -6.21, 111.79, 5.19),
            (19.57, -6.87, 109.83, 5.86),
            (20.07, -7.87, 107.16, 5.97),
            (20.44, -8.97, 104.31, 5.9),
            (20.8, -9.93, 101.81, 5.87),
            (21.14, -10.86, 99.15, 5.67),
            (21.48, -11.94, 95.74, 5.54),
            (21.7, -13.12, 92.4, 5.45),
            (21.81, -14.51, 88.95, 5.29),
            (21.71, -15.85, 86.22, 5.51),
            (21.33, -17.52, 83.64, 5.45),
            (20.83, -19.42, 81.22, 5.51),
            (20.38, -21.52, 78.9, 5.34),
            (19.79, -23.66, 77.17, 5.14),
            (19.18, -25.89 - 0.46 * reach, 75.33, 4.84),
            (18.47, -28 - reach, 73.24, 4.35),
        ]
        profile = curve(data, 6)
        path = profile[:, :3] * [s, 1, 1]
        idx = np.arange(len(path))
        tangent = unit(path[np.minimum(idx + 10, idx[-1])] - path[np.maximum(idx - 10, 0)])
        side = unit(np.cross(tangent, [1, 0, 0]))
        axis = np.cross(side, tangent)
        a = np.linspace(0, tau, 39)[None, :, None]
        u = idx[:, None, None] / idx[-1]
        elbow = np.exp(-(((u - 0.673) / 0.155) ** 2))
        waves = 0.42 * np.sin(87 * u + 2.45 * np.sin(a) + s)
        waves += 0.28 * np.sin(55 * u + 2 * a + 0.65 * s)
        r = profile[:, 3, None, None] * (1 + 0.029 * np.sin(6 * a + 8 * u))
        r += waves * (elbow + 0.52 * np.exp(-(((u - 0.935) / 0.063) ** 2)))
        sleeve = path[:, None] + r * (np.cos(a) * axis[:, None] + np.sin(a) * side[:, None])
        m.patch(COTTON, sleeve)
        wrist = np.array([s * 16.98, -33.58 - reach, 70.24])
        a = np.array([s * 18.71, -27.37 - reach, 73.72])
        b = unit(wrist - a)
        cuff = sweep(
            m,
            COTTON,
            [(*(a - b * 0.2), 4.58), (*a, 4.6), (*wrist, 4.15), (*(wrist + b * 0.23), 3.65)],
            24,
            2,
        )
        for ring in [cuff[1], cuff[-2]]:
            m.wire(SEAM, ring, 0.107)
        m.oval(PEARL, (wrist + a) / 2 + [3.78 * s, -1.91, 0.85], (0.32, 0.57, 0.57))
        palm = np.array([s * 15.85, -39.4 - reach, 68])
        hand(m, s, wrist, palm, b)


def hand(m, s, wrist, palm, direction):
    """Palm, thumb, four articulated fingers and nails in the wrist frame."""
    sweep(
        m,
        SKIN,
        [
            (*(wrist - direction * 3), 3.39, 2.71),
            (*wrist, 3.14, 2.47),
            (*palm, 4.32, 2.11),
            (*(palm + [0, -3.26, -0.78]), 4.19, 1.81),
            (*(palm + [0, -5.44, -1.76]), 3.6, 0.69),
        ],
        18,
        3,
        0.009,
        (1, 0, 0),
    )
    for i, length in enumerate([7.24, 8.27, 7.5, 5.94]):
        u = i - 1.5
        width = 1.04 - 0.054 * i
        root = palm + [s * u * 1.99, -3.24, -0.82 - abs(u) * 0.17]
        tip = root + [s * (u * 0.38 - 1.44), -length, -3.07]
        sweep(
            m,
            SKIN,
            [
                (*root, width),
                (*(root + [-s * 0.58, -length * 0.5, -0.8]), width),
                (*(tip + [s * 0.25, 1.14, 1.03]), width * 0.83),
                (*tip, width * 0.77),
                (*(tip + [0, -0.34, -0.48]), 0.15),
            ],
            10,
            3,
        )
        m.oval(NAIL, tip + [0, -0.26, 0.64], (0.56, 0.57, 0.16), 0.75, 10, 5)
    sweep(
        m,
        SKIN,
        [
            (*(palm + [-s * 2.02, 2, -0.36]), 1.78),
            (*(palm + [-s * 4.34, -0.7, -1.18]), 1.42),
            (*(palm + [-s * 5.62, -3.9, -2.45]), 1.13),
            (*(palm + [-s * 5.83, -5, -2.94]), 0.46),
        ],
        12,
    )


def build(part, grid):
    m = Model(grid, (0, 2.2, 0), 0, 0.01)
    part("Кака • брюки и туфли")
    trousers(m)
    part("Кака • рубашка")
    shirt(m)
    part("Кака • рукава и кисти")
    sleeves(m)
    h = Model(grid, (0, 2.12, 1.34), -0.045, (0.01045, 0.01, 0.01))
    part("Кака • лицо")
    portrait(h)
    part("Кака • волосы")
    hair(h)
