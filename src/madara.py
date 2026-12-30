"""Seated figure for the centre cushion. Local coordinates in centimetres,
X across the sofa, negative Y towards the table, Z measured from the floor.
The same lofts produce Blender's editable meshes and the browser patches.
"""

from math import cos, pi, sin, tau

import numpy as np

from miniature import Model, curve, line, loft, sweep, unit

# Separate finishes for cloth, lacquer, skin, hair and graphic ink.
CLOTH = (100, "222224")
DARK = (100, "15151a")
GLOVE = (100, "26262a")
WRAP = (100, "eeeeed")
ARMOR = (101, "a83d42")
EDGE = (101, "621e28")
TRIM = (101, "cf6354")
CORD = (100, "d99b58")
SKIN = (102, "efbd98")
HAIR = (103, "09090c")
LOCK = (103, "101014")
INK = (104, "07070a")
FINE = (104, "434246")


def blade(m, mat, points, thickness=0.5, edge=True):
    """Rolled plate from top to bottom. Keep the rim in the silhouette."""
    front = np.asarray(points)
    normal = unit(np.cross(np.gradient(front, axis=0), np.gradient(front, axis=1)))
    rear = front - normal * thickness
    m.patch(mat, front[::-1])
    m.patch(EDGE, rear)
    for a, b in [
        (front[0], rear[0]),
        (front[-1], rear[-1]),
        (front[:, 0], rear[:, 0]),
        (front[:, -1], rear[:, -1]),
    ]:
        m.patch(EDGE, [a, b])
        if edge:
            m.wire(INK, a, 0.135, 5)
    return front


def stitch(m, p, q):
    p, q = np.asarray(p), np.asarray(q)
    v = (q - p) / 3
    for a in (p, q):
        m.oval(INK, a, (0.6, 0.45, 0.6), sides=9, rows=5)
    line(
        m,
        CORD,
        [p, p + v + [0, -0.55, 0], q - v + [0, -0.55, 0], q],
        (0.29, 0.386, 0.36, 0.28),
        8,
        2,
    )


def plate(m, top, bottom, mat=ARMOR, bow=3.0, laces=True):
    # top/bottom are centreline and half-width. A shallow curve in both
    # directions gives each laced tier a distinct lower lip.
    a, b = np.array(top), np.array(bottom)

    def row(t):
        x, y, z, w = a + (b - a) * t
        u = np.linspace(-1, 1, 19)
        rounding = 1 - 0.045 * abs(2 * t - 1) ** 10
        return np.stack(
            [
                x + w * u * rounding,
                y + bow * u * u - 0.45 * np.sin(t * pi),
                z + 1.25 * u * u + 0.48 * u**10 * (2 * t - 1),
            ],
            axis=1,
        )

    p = blade(m, mat, [row(t) for t in (0, 0.082, 0.32, 0.6, 0.87, 0.956, 1)])
    m.wire(TRIM, p[-2], 0.116, 5)
    if laces:
        for i in (3, 15):
            stitch(m, p[4, i], p[-1, i] + [0, -0.29, -1.64])


def sandals(m, x, y, z, angle):
    shoe = Model(m.grid, (x * 0.01, 2.19 + y * 0.01, z * 0.01), angle, 0.01)
    # Sole, welt, heel cup, open instep, and individually shaped toes.
    for h, size, mat in [(1.02, 1.02, DARK), (2.03, 0.38, GLOVE), (2.49, 0.18, INK)]:
        shoe.oval(mat, (0, -5.7, h), (5.16, 12, size), 0.42, 30, 10)
    shoe.oval(SKIN, (0, -6, 4), (4.65, 9.8, 2.43), 0.64, 24, 10)
    for i in range(5):
        d = (1.34, 1.02, 0.92, 0.79, 0.69)[i]
        j = 1 if x > 0 else -1
        tx = j * (-3.12 + 2.18 * i - 0.079 * i * i)
        ty = -15.52 + 0.22 * i + 0.126 * i * i
        shoe.oval(SKIN, (tx, ty, 3.54), (d, 1.94, d * 0.95), 0.83, 12, 8)
        shoe.oval(
            (102, "fad0b5"),
            (tx, ty - 0.86, 3.54 + d * 0.88),
            (d * 0.63, 0.68, 0.115),
            0.68,
            10,
            5,
        )
    loft(
        shoe,
        DARK,
        [
            (0, -1.2, 2.1, 4.76, 6.52),
            (0, -1.5, 4, 4.81, 6.53),
            (0, -1, 7, 4.44, 6.1),
            (0, 0, 9.5, 4.2, 4.94),
            (0, 0, 13, 4.25, 4.84),
            (0, 0, 13.3, 0.01, 0.01),
        ],
        24,
        2,
        0.8,
    )
    for start, end, shade in [
        (-12.98, -6.7, CLOTH),
        (-8.5, -4.42, DARK),
        (-6, -1.27, CLOTH),
    ]:
        t = np.linspace(0, pi, 19)

        def strap(k, start=start, end=end, t=t):
            v = start + (end - start) * k
            return np.stack(
                [
                    -4.93 * np.cos(t),
                    v - 0.65 * np.sin(t),
                    2.27 + (5.2 + 0.22 * (v + 13)) * np.sin(t) ** 0.64,
                ],
                1,
            )

        p = [strap(k) for k in (0, 0.18, 0.52, 0.76, 1)]
        shoe.patch(shade, p)
        shoe.wire(INK, p[0], 0.17, 6)
        shoe.wire(GLOVE, p[1], 0.13, 5)


def shin(m, ankle, knee):
    # A continuous spiral of cotton strips with a visible overlapping hem.
    a, b = np.array(ankle), np.array(knee)
    turns = 7 if a[2] < 30 else 5

    def band(u):
        t = np.linspace(0, tau * turns, turns * 26 + 1)
        v = (t / tau + u) / (turns + 1)
        p = a + (b - a) * v[:, None]
        r = 4.03 + 2.26 * v + 0.16 * np.sin(v * 4) + 0.11 * u
        p[:, 0] += r * np.cos(t)
        p[:, 1] += (r + 0.46) * np.sin(t)
        p[:, 2] += 0.64 * np.cos(t + 4 * v)
        return p

    sweep(m, WRAP, [(*a, 4.07), (*(0.5 * (a + b)), 5.11), (*b, 6.04)], 22)
    m.patch(WRAP, [band(0), band(0.19), band(0.78), band(1.09)])
    m.wire(FINE, band(1.08), 0.087, 5)


def legs(m):
    sandals(m, -23, -43, 1.6, -0.19)
    sandals(m, 22, -19, 52.4, 0.15)
    shin(m, (-23, -43, 11.8), (-25, -40, 40))
    shin(m, (22, -19, 62), (22, -24, 83))
    m.oval(DARK, (0, 0, 63.4), (21, 15, 11.9), 0.77, 30, 14)
    # Loose hakama. The left foot drops to the rug. The opposite knee is
    # tucked to the chest, with the sandal resting flat on the cushion.
    sweep(
        m,
        DARK,
        [
            (-9, 6, 64, 7),
            (-13, -3, 64, 11.6),
            (-16, -19, 62.2, 10.4),
            (-21, -33, 58, 9.72),
            (-24, -40, 55, 9),
            (-24, -41, 49, 8.35),
        ],
        26,
        3,
        0.047,
    )
    loft(
        m,
        CLOTH,
        [
            (-23, -41, 33, 3, 3),
            (-23.3, -41, 33.6, 7.6, 7),
            (-23.5, -41, 35, 9.4, 8.2),
            (-24, -41, 39, 9.7, 9.3),
            (-24, -41, 42, 8.33, 8.6),
            (-24.4, -40, 44.3, 10.1, 9.7),
            (-24.4, -41, 47.5, 9.6, 9.8),
            (-24, -41, 53, 10.6, 10),
            (-24, -40, 57.5, 10, 9.7),
            (-23, -38.5, 62, 7.79, 8.45),
            (-22, -37, 65, 3, 4),
            (-22, -37, 65.6, 0.05, 0.05),
        ],
        32,
        3,
        0.81,
        0.048,
    )
    sweep(
        m,
        DARK,
        [
            (10, 5, 62, 9),
            (12, -4, 67, 11.4),
            (16, -14, 78, 11),
            (21, -24, 92, 9.4),
            (21, -25, 96, 7.1),
        ],
        24,
        4,
        0.065,
    )
    loft(
        m,
        CLOTH,
        [
            (22, -22, 74, 3, 3),
            (22, -22, 75, 8, 7.8),
            (22, -22.6, 78, 9.3, 8.9),
            (22.5, -23, 84, 8.6, 9.5),
            (22, -23.9, 87, 9, 10.2),
            (21, -24.4, 89, 8.5, 9.1),
            (21, -25.1, 93, 9.6, 9.9),
            (21, -25.1, 97, 8.3, 8.6),
            (21, -25, 101, 5.4, 6),
            (21, -25, 102.4, 0.03, 0.03),
        ],
        30,
        4,
        0.85,
        0.042,
    )
    for points in [
        [(-32, -46, 46), (-29, -49.4, 43.4), (-24, -50.5, 43), (-21, -50, 42.4)],
        [(-22, -49, 48), (-20, -50, 52), (-19, -50, 56)],
        [(15, -31, 90), (18, -34.2, 89), (21, -35.3, 86), (23, -35.3, 81)],
        [(26, -33.5, 91), (27.2, -32, 88), (29, -30, 87)],
    ]:
        sweep(
            m,
            DARK,
            [
                (*v, 0.03 if i in (0, len(points) - 1) else 0.83)
                for i, v in enumerate(points)
            ],
            8,
        )


def skirt(m):
    # Side panels of the long tunic fan out along the leather, with the
    # lamellar hip guards settling over them.
    for s in (-1, 1):
        a, b = np.meshgrid(np.linspace(0, 1, 22), np.linspace(0, 1, 18))
        p = np.stack(
            [
                s * (10 + 10 * a + b * (28 + 23 * a)),
                13
                - 40 * a
                - 5 * b
                + 3 * b * np.sin(5 * a)
                + (16 * a * (1 - b) ** 2 if s > 0 else 0),
                53.24
                + (25 - 3 * a) * (1 - b) ** 2.5
                + 0.78 * np.cos(23 * a + 2 * b) * (1 + 0.6 * b),
            ],
            2,
        )
        m.patch(DARK, p)
        m.wire(INK, p[-1], 0.31)
        m.wire(CLOTH, p[:, -1], 0.39)
        for i, (start, end) in enumerate(
            [(0, 0.34), (0.25, 0.57), (0.49, 0.81), (0.735, 1.0)]
        ):

            def row(t, start=start, end=end, s=s):
                v = start + (end - start) * t
                u = np.linspace(-1, 1, 19)
                w = (1 - 0.068 * min(1, abs(2 * t - 1)) ** 10) * u
                return np.stack(
                    [
                        s * (13 + 34 * v + (8 + 5 * v) * w),
                        -11
                        - 16 * v
                        + 5 * w
                        + 3 * w * w
                        + (6 * (1 - v) if s > 0 else 0),
                        56
                        + 25 * (1 - v) ** 2
                        + 1.7 * w * w
                        - 1.6 * w
                        + 0.52 * (2 * t - 1) * u**10,
                    ],
                    1,
                )

            blade(m, ARMOR, [row(t) for t in (0, 0.12, 0.43, 0.78, 0.9, 1)][::s])
            m.wire(TRIM, row(0.9), 0.13, 5)
            if i < 3:
                for j in (3, 15):
                    stitch(m, row(0.82)[j], row(1.12)[j] + [0, -0.52, 0])
    # Armour across the lap folds over the cushion edge.
    plate(m, (0, -14, 80, 12), (0, -23, 73, 11.5), bow=1.8)
    plate(m, (0, -22.4, 74.4, 11.9), (-0.8, -33.9, 67.1, 11.8), bow=1.45)
    plate(m, (-0.8, -33.4, 68.1, 11.9), (-0.8, -38, 58, 11.7), bow=1.35)
    plate(
        m, (-0.8, -37.4, 59.5, 11.5), (-1.6, -39.4, 48.5, 11.3), bow=1.72, laces=False
    )


def trunk(m, broad_plates=False):
    loft(
        m,
        DARK,
        [
            (0, 0, 58, 14, 9),
            (0, -1, 73, 15, 12),
            (0, -2, 89, 16, 11.3),
            (0, -4, 102, 21, 13),
            (0, -4.2, 110, 23, 11),
            (0, -5, 115, 19, 9),
            (0, -6, 119, 9, 7),
            (0, -7, 125, 7.6, 7),
        ],
        36,
        3,
        0.78,
    )
    loft(
        m,
        CLOTH,
        [
            (0, -5, 112, 12, 8),
            (0, -6, 118, 10.3, 9),
            (0, -7, 124, 9.3, 9),
            (0, -7.3, 126, 9.5, 9),
            (0, -7.3, 126.4, 6, 5),
        ],
        30,
        2,
        0.81,
    )
    for z in [121.4, 124.4]:
        line(
            m,
            DARK,
            [
                (-9, -10, z),
                (-4, -15.5, z - 0.8),
                (2, -16.3, z - 1.6),
                (8, -13.6, z - 0.5),
            ],
            (0.1, 0.34, 0.06),
        )
    for j in range(4):
        z = 78.4 + j * 6.4
        loft(
            m,
            EDGE,
            [
                (0, -2, z - 1, 15 + j * 0.96, 12 + j * 0.74),
                (0, -2, z, 17.4 + j * 0.96, 13.4 + j * 0.74),
                (0, -2, z + 5.9, 17 + j * 0.96, 13 + j * 0.74),
                (0, -2, z + 6.6, 16 + j * 0.96, 12 + j * 0.74),
            ],
            32,
            2,
            0.78,
        )
    if broad_plates:
        plate(m, (0, -16, 86, 16), (0, -17.9, 73, 16.8), laces=False)
        plate(m, (0, -18.3, 104, 16.8), (0, -19.1, 84, 18.2))
        plate(m, (0, -19.6, 110.2, 15.4), (0, -20.1, 102, 16.6))
    else:
        for j, (z, y, w) in enumerate(
            [(82, -16.6, 15), (91, -18.3, 16), (101, -19.8, 17), (108.9, -20, 16.3)]
        ):
            plate(
                m, (0, y + 1, z, w - 0.3), (0, y - 0.36, z - 10.4, w), bow=3, laces=j != 0
            )
    for j in range(3):
        loft(
            m,
            DARK,
            [
                (0, -1.7, 72 + 2 * j, 17, 14),
                (0, -1.7, 73.2 + 2 * j, 18, 14.4),
                (0, -1.7, 74.4 + 2 * j, 17.54, 14.1),
            ],
            34,
            2,
            0.75,
        )
    for s in (-1, 1):
        for r, mat in [(1.07, INK), (0.64, CORD)]:
            line(
                m,
                mat,
                [
                    (s * 10.2, -20.4 + r * 1.25, 107),
                    (s * 11.4, -16.25 + r * 1.1, 113),
                    (s * 13, -11.9, 117),
                    (s * 14, -6, 117),
                    (s * 15, 4, 110),
                ],
                r,
                9,
            )
        # High guards around the neck and layered, curving shoulder lames.
        u, v = np.meshgrid(np.linspace(0, 1, 16), np.linspace(0, 1, 11))
        p = np.stack(
            [
                s * (10.3 + 5 * u + 6 * v + 1.55 * np.sin(pi * u)),
                -15 + 25 * u + 1 * v,
                121.6 + 7.6 * np.sin(pi * u) - v * (9.6 + 6.4 * np.sin(pi * u)),
            ],
            2,
        )
        blade(m, ARMOR, p[:, ::s], 1.22)
        m.wire(TRIM, p[0], 0.25)
        for i in range(3):

            def shoulder(t, i=i, s=s):
                v = (i + 0.94 * t) / 2.86
                a = np.linspace(-1, 1, 23)
                u = a * (1 - 0.05 * min(1, abs(2 * t - 1)) ** 8)
                return np.stack(
                    [
                        s
                        * (
                            13.8
                            + (36 if s > 0 else 31) * v
                            - 5.15 * v * v
                            - 1.6 * u * u
                        ),
                        -6 - 6 * v + (13.8 + 1.6 * v) * u,
                        123.1
                        - (17 if s > 0 else 23) * v ** (2.35 if s > 0 else 1.6)
                        - (3.4 if s > 0 else 6.1) * u * u
                        + 0.48 * (2 * t - 1) * a**10,
                    ],
                    1,
                )

            blade(
                m,
                ARMOR,
                [shoulder(t) for t in (0, 0.16, 0.48, 0.8, 0.93, 1.08)][::s],
                1.28,
            )
            m.wire(TRIM, shoulder(0.98), 0.16)
            if i < 2:
                for j in (3, 17):
                    start = shoulder(0.86)[j]
                    end = shoulder(1.22)[j]
                    offset = [0.43 * s, -0.3, 0.44]
                    line(
                        m, CORD, [start, start + offset, end + offset, end], 0.37, 7, 2
                    )
                    for q in (start, end):
                        m.oval(INK, q, (0.78, 0.78, 0.72), sides=9, rows=5)


def arms(m, guards=False):
    # Gathered sleeves and cuffs. The left forearm lies across the raised knee.
    for data in [
        [
            (-19, -5, 108, 8),
            (-22, -10, 101, 9.4),
            (-26, -15, 92, 7.5),
            (-28, -20, 86, 8.2),
            (-27, -24, 83, 7.8),
            (-26, -26, 83, 8.55),
            (-25, -29, 80, 7.68),
            (-22, -33, 76, 6.85),
            (-21, -34, 73, 7.71),
            (-19, -37, 70, 6.32),
            (-18, -38, 69, 4.2),
        ],
        [
            (20, -4, 109, 7),
            (25, -10, 105, 8.3),
            (29, -17, 103, 7.84),
            (29, -22, 105, 7.54),
            (26, -26, 106.4, 7.24),
            (22, -28, 106.5, 7.25),
            (18, -29, 105.5, 6.87),
            (16, -30, 105, 7.5),
            (13, -31, 104, 6.38),
            (10, -32.6, 103, 6.66),
            (9, -33, 102.8, 4.08),
        ],
    ]:
        if guards:
            # Sleeves stop at the elbows. Fitted plates taper along both
            # forearms, following the bend above the raised knee.
            # Tuck the last cloth rings inside the lip of the bracer.
            sleeve = data[:4] + [(*data[4][:3], 6.9), (*data[5][:3], 4.1)]
            sweep(m, CLOTH, sleeve, 25, 3, 0.051)
            left = data[0][0] < 0
            end = (-14.4, -43.2, 61.6) if left else (1.5, -35.6, 98.2)
            guard = sweep(m, ARMOR, [
                (*data[4][:3], 8.38 if left else 8.14),
                (*data[6][:3], 7.43 if left else 7.18),
                (*data[8][:3], 6.46),
                (*data[10][:3], 5.59),
                (*end, 4.52),
            ], 22, 3)
            for i, inner in [(0, 0.56), (-1, 0.64)]:
                rim = guard[i]
                m.patch(EDGE, [rim, rim.mean(axis=0) * (1 - inner) + rim * inner])
                m.wire(EDGE, rim, 0.24)
            m.wire(TRIM, guard[-2], 0.105)
        else:
            sweep(m, CLOTH, data, 25, 3, 0.051)
    for a, b, c in [
        ((-19, -36.8, 71), (-15, -42.3, 63.4), (-13.7, -44.3, 60)),
        ((11, -32, 103), (3, -35, 99), (-1, -36.9, 96.4)),
    ]:
        a, b, c = map(np.array, (a, b, c))
        sweep(m, SKIN, [(*a, 4.1), (*b, 3.54), (*c, 3.6)], 18)
        if not guards:
            # A soft, continuous glove from the wrist into the palm.
            t = unit(c - b)
            leather = sweep(m, GLOVE, [
                (*(b - t * 1.8), 3.92), (*b, 3.86), (*c, 3.74), (*(c + t * 2.2), 3.5)
            ], 20)
            m.wire(FINE, leather[0], 0.105, 6)
    hand = SKIN if guards else GLOVE
    # Each knuckle follows a separate arc.
    for palm, theta, xdir in [
        ((-12.7, -46.8, 56.5), 0.17, 1),
        ((-3.75, -38.7, 92.9), -0.71, -1),
    ]:

        def pos(x, y, d, palm=palm, theta=theta):
            return np.array(palm) + [
                x * cos(theta) + d * sin(theta),
                y,
                -d * cos(theta) + x * sin(theta),
            ]

        palm_surface = sweep(
            m,
            hand,
            [
                (*pos(0, 2.1, -5), 3.7, 2.8),
                (*pos(0, 0, -1), 4.35, 2.4),
                (*pos(0, -0.8, 2.7), 4.24, 2.1),
                (*pos(0, -0.81, 4.45), 3.62, 1.42),
            ],
            18,
            3,
            0.029,
            (1, 0, 0),
        )
        if not guards:
            # Three raised darts on the back of the hand, with soft seams
            # around the knuckles instead of the old pair of wrist rings.
            for j in (3, 5, 7):
                path = palm_surface[2:-1, j]
                m.wire(FINE, path, np.linspace(0.06, 0.12, len(path)), 5)
        for i in range(4):
            x = xdir * (i - 1.5) * 2.03
            l = (5.28, 7.26, 8.05, 7.43)[i]
            base = pos(x, -1, 3)
            drift = 0.6 if theta > 0 else 3.25
            finger = sweep(
                m,
                hand,
                [
                    (*base, 1.09),
                    (*(base + [0.04, -0.15, l * -0.36]), 1.06),
                    (*(base + [0.15 + drift * 0.22, 0.05, -l * 0.7]), 0.93),
                    (*(base + [drift * 0.78, 1, -l]), 0.83),
                    (*(base + [drift, 1.45, -l - 0.5]), 0.22),
                ],
                10,
                3,
            )
            if not guards:
                m.wire(INK, finger[3], 0.075, 5)
                m.wire(INK, finger[6], 0.07, 5)
            m.oval(hand, base + [0, -0.8, -0.25], (0.87, 0.41, 1.13), sides=10, rows=6)
        sweep(
            m,
            hand,
            [
                (*pos(2.42 * xdir, 1, -2.61), 1.81),
                (*pos(4.4 * xdir, 1.33, 0.53), 1.49),
                (*pos(5.56 * xdir, 2, 2.49), 1.37),
                (*pos(5.17 * xdir, 2.94, 4.89), 1),
                (*pos(4.96 * xdir, 3.16, 5.3), 0.25),
            ],
            12,
        )


def sculpt(m, square_jaw=False):
    # Local zero is the line of sight. Sculpt the jaw and eye sockets, then
    # project the small graphic features onto that same surface.
    profile = curve(
        [
            (-12.2, 0.1, 0.12, -7.12),
            (-11.8, 2, 2.4, -5.7),
            (-10, 4.27, 5.69, -2.83),
            (-7, 6.6, 7.99, -0.92),
            (-5, 7.38, 8.94, -0.31),
            (-2.2, 8.24, 9.43, -0.11),
            (0, 8.46, 9.68, 0),
            (3.8, 8.68, 10.05, 0.25),
            (9, 7.62, 9, 0.54),
            (12, 4.6, 6, 0.55),
            (13, 0.08, 0.08, 0.5),
        ],
        5,
    )

    if square_jaw:
        # A broader chin and straighter cheeks on the second head.
        height = profile[:, 0]
        profile[:, 1] += np.interp(
            height, [-12.2, -11.8, -9.8, -6.8, -3, 1, 13],
            [0, 0.96, 1.1, 0.7, 0.28, 0, 0],
        )

    def contour(z):
        return [np.interp(z, profile[:, 0], v) for v in profile.T[1:]]

    def nose(x, z):
        return (
            1.85 * np.exp(-(((z + 4.37) / 1.07) ** 2) - (x / 1.17) ** 2)
            + 0.95 * np.exp(-(((z + 2.28) / 2.61) ** 2) - (x / 0.82) ** 2)
            - 0.43 * np.exp(-((z / 1.43) ** 2) - ((abs(x) - 3.72) / 2.31) ** 2)
            + 0.24 * np.exp(-(((z + 7) / 0.81) ** 2) - (x / 2.09) ** 2)
        )

    def point(x, z, offset=0.13):
        w, d, y = contour(z)
        v = np.maximum(0.0, 1 - (abs(x) / w) ** 2.4) ** (1 / 2.4)
        return np.stack((x, y - d * v - nose(x, z) - offset, z), -1)

    a, z = np.meshgrid(
        np.linspace(-pi, pi, 97),
        np.unique(np.r_[profile[:, 0], np.arange(-10, 5, 0.31)]),
    )
    w, d, y = contour(z)
    x = w * np.sin(a)
    c = np.cos(a)
    y -= np.sign(c) * d * np.maximum(0, 1 - abs(np.sin(a)) ** 2.4) ** (
        1 / 2.4
    ) + np.where(c > 0, nose(x, z), 0)
    m.patch(SKIN, np.stack([x, y, z], 2))

    def draw(points, r, mat=INK, off=0.155):
        x, z = curve(points, 5).T
        p = point(x, z, off)
        m.wire(
            mat,
            p,
            np.interp(np.linspace(0, 1, len(p)), np.linspace(0, 1, len(r)), r),
            6,
        )

    return point, draw


def face(m):
    point, draw = sculpt(m)
    for s in (-1, 1):
        m.oval(SKIN, (s * 8.15, -0.45, -2.35), (1.54, 1.39, 3.05), 0.86)
        # Eyelid, deep socket and concentric iris are separate curved patches.
        u, v = np.meshgrid(np.linspace(0, 1, 29), np.linspace(0, 1, 11))
        aa = np.sin(np.pi * u) ** 0.69
        x = s * (1.46 + 5.23 * u)
        z = -0.4 + 0.98 * u + aa * (1.42 * v - 0.91)
        m.patch((102, "fafafa"), point(x, z, 0.13))
        m.patch(
            INK,
            point(x, z + 0.075, 0.16)[-1:].repeat(2, 0)
            + np.array([[[0, 0, -0.17]], [[0, 0, 0.14]]]),
        )
        for r, mat, offset in [
            (0.98, INK, 0.184),
            (0.806, (104, "37373b"), 0.21),
            (0.65, INK, 0.24),
            (0.54, (104, "25252a"), 0.26),
            (0.37, INK, 0.285),
        ]:
            theta, h = np.meshgrid(np.linspace(0, tau, 28), np.array([0.01, 0.55, 1.0]))
            m.patch(
                mat,
                point(
                    s * (3.92 + r * h * np.cos(theta)),
                    0.005 + 0.761 * r * h * np.sin(theta),
                    offset,
                ),
            )
        m.oval(
            WRAP, point(s * 3.55, 0.29, 0.36), (0.115, 0.076, 0.084), sides=9, rows=5
        )
        draw(
            [
                (1.15 * s, -0.43),
                (2.25 * s, 0.25),
                (4.34 * s, 0.66),
                (6.71 * s, 0.55),
                (7 * s, 0.76),
            ],
            (0.055, 0.25, 0.3, 0.056),
            off=0.35,
        )
        draw(
            [(1.42 * s, -0.48), (3.36 * s, -0.87), (5.15 * s, -0.62), (6.69 * s, 0.54)],
            (0.045, 0.157, 0.18, 0.01),
            off=0.29,
        )
        draw([(1.32 * s, 0.65), (3.82 * s, 1.4), (6.3 * s, 1.36)], (0.04, 0.125, 0.02))
        draw(
            [(1.03 * s, 0.81), (2.29 * s, 1.54), (4.61 * s, 2.48), (7.13 * s, 2.69)],
            (0.045, 0.313, 0.29, 0.04),
        )
        draw(
            [(2.17 * s, -1.28), (3.85 * s, -1.64), (5.91 * s, -1.28)],
            (0.02, 0.105, 0.02),
            FINE,
        )
        draw(
            [(0.56 * s, -5.16), (1.1 * s, -4.98), (1.46 * s, -5.12)],
            (0.025, 0.121, 0.015),
        )
    draw(
        [(-0.18, -0.44), (-0.42, -2.32), (-1.22, -4.08), (-0.26, -5.04)],
        (0.02, 0.085, 0.12, 0.02),
        FINE,
    )
    draw(
        [(-2.79, -7.36), (-1.43, -7.07), (0.26, -7), (1.73, -7.05), (2.78, -7.27)],
        (0.042, 0.18, 0.15, 0.037),
    )
    draw([(-1.18, -8.32), (-0.28, -8.18), (0.9, -8.32)], (0.03, 0.143, 0.01), FINE)
    for pts in [
        [
            (1.26, 0.55),
            (1.74, -1.61),
            (2.88, -2.63),
            (3.36, -3.69),
            (4.83, -5.78),
            (5.09, -7.25),
        ],
        [(2.88, -2.63), (4.53, -3.25), (5.37, -3.33), (6.48, -4.82), (7.02, -5.27)],
        [(6.33, 1.98), (6.84, 0.85), (6.57, -1.38), (7.42, -2.71)],
        [(-1.28, -2.29), (-2.12, -4.7), (-4.77, -6.18), (-5.37, -7.8)],
    ]:
        draw(pts, (0.028, 0.116, 0.087, 0.021), FINE)


def lock(m, mat, rows):
    # A curved, pointed wedge with a ridge offset from its centre line.
    data = curve(rows, 4)
    t = unit(np.gradient(data[:, :3], axis=0))
    u = unit(np.cross([0, 1, 0], t))
    v = np.cross(t, u)
    a = np.linspace(0, tau, 13)[None, :, None]
    p = (
        data[:, None, :3]
        + u[:, None] * data[:, None, 3:4] * np.cos(a)
        + v[:, None] * data[:, None, 4:5] * np.sin(a) * (1 + 0.25 * np.cos(a))
    )
    m.patch(mat, p)
    m.wire(INK, p[:, 6], np.linspace(0.118, 0.012, len(p)), 4)


def hair(m):
    m.oval(HAIR, (0, 1.7, 5.8), (11.3, 11.4, 9.7), 0.91, 36, 22)
    # Uneven crown spikes, swept towards the right in the silhouette.
    for i, (x, y, z) in enumerate(
        [
            (-17, -2, 7),
            (-17, 1, 15),
            (-11, -2, 20),
            (-6, 1, 18.1),
            (-1, -3, 20.8),
            (2, 1, 22.2),
            (10, -0.5, 20.8),
            (15, -1, 18.3),
            (17, 0, 10.3),
            (17, 2, 4.4),
        ]
    ):
        lock(
            m,
            HAIR,
            [
                (x * 0.13, y + 1, 8, 4, 4),
                (x * 0.48 - 1, y, 9 + (0.32 * (z - 9)), 3.6, 3.2),
                (x * 0.77 - 1.1, y, 9 + (0.75 * (z - 9)), 1.37, 1.42),
                (x, y, z, 0.022, 0.03),
            ],
        )
    for s in (-1, 1):
        for i in range(3):
            lock(
                m,
                HAIR,
                [
                    (s * 4, 2, 9, 6.3, 6.1),
                    (s * (9 + i * 1.6), -0.4, 5 - i, 5.5, 5),
                    (s * (13 + i * 2.2), -1, -1 - i * 3, 3.2, 3.8),
                    (s * (19 + i), -3, -4 - i * 5, 0.02, 0.02),
                ],
            )
    # Asymmetric bangs. The lock over his right eye reaches the jaw.
    for i, rows in enumerate(
        [
            [
                (-2, -4, 12, 4, 3),
                (-7, -7, 7, 5, 3.6),
                (-11, -7, 0, 3.46, 2.6),
                (-14, -7, -12, 0.03, 0.05),
            ],
            [
                (2, -6, 12, 4, 3),
                (-5, -10, 7, 4.8, 2.6),
                (-8, -10, -1, 3.9, 2.5),
                (-8, -10, -14, 0.03, 0.05),
            ],
            [
                (2, -6, 12, 4, 2.5),
                (-1, -10, 7, 4.9, 2.45),
                (-3.9, -11.5, -1, 3.43, 2.25),
                (-3.29, -12.5, -10, 0.03, 0.04),
            ],
            [
                (3, -5, 12, 3, 2.6),
                (1.3, -10.9, 6, 2.79, 1.5),
                (0.1, -12, 1, 1.13, 1.23),
                (0.25, -12.4, -4.05, 0.02, 0.02),
            ],
            [
                (2, -6, 12, 4, 3),
                (7, -9, 7, 3.7, 2.52),
                (9.1, -8.5, -1, 2.35, 2.72),
                (10.54, -8, -10.5, 0.04, 0.05),
            ],
            [
                (6, -4, 11, 3.3, 2.1),
                (10, -6, 5, 3, 3),
                (11.81, -5, -3, 3.44, 2.61),
                (13, -7, -16, 0.04, 0.05),
            ],
            [
                (-2, -5, 12, 3, 2),
                (-7, -9, 9, 2.8, 2),
                (-13, -8, 4, 1.5, 1.5),
                (-18, -5, -2, 0.04, 0.02),
            ],
            [
                (0, -6, 11, 3.45, 3.4),
                (-4, -11, 7, 2.7, 2.2),
                (-7, -12, 2, 1.35, 1.69),
                (-9, -12, -6, 0.04, 0.02),
            ],
        ]
    ):
        lock(m, HAIR if i % 2 else LOCK, rows)


def mane(m):
    # Long back layers fan out over the backrest. The tips of the lower
    # locks curl forward instead of cutting through the leather.
    for s in (-1, 1):
        m.oval(HAIR, (s * 9, 8, 113), (15, 10, 26), 0.8, 28, 18)
        for i, (x, z) in enumerate(
            [
                (29, 132),
                (39, 127),
                (51, 118),
                (60, 101),
                (54, 93),
                (52, 81),
                (50, 73),
                (41, 65),
                (32, 60),
            ]
        ):
            x = x * (0.78 if s < 0 else 1)
            y = 11 - (i % 3) * 3
            lock(
                m,
                LOCK if i % 3 == 2 else HAIR,
                [
                    (s * 4, 2, 141 - i * 2.7, 7, 5),
                    (s * (13 + i * 0.81), y * 0.63, 129 - i * 4, 9, 7),
                    (s * x * 0.7, y, z + (-2.2 if i < 2 else 4 + i), 5.15, 5.75),
                    (s * x, y - 6, z, 0.04, 0.05),
                ],
            )
        for i, (x, z) in enumerate(
            [(24, 129), (34, 117), (42, 106), (47, 94), (40, 82)]
        ):
            lock(
                m,
                HAIR,
                [
                    (s * 7, -2, 139, 6, 6),
                    (s * (14 + i * 1.24), -1, 126 - i * 2, 6, 5),
                    (s * (x - 8), -2, z + 5, 4, 4),
                    (s * x, -3, z, 0.05, 0.05),
                ],
            )


def build(part, grid, gaze):
    m = Model(grid, (0, 2.19, 0), 0, 0.01)
    part("Мадара • поножи и сандалии")
    legs(m)
    part("Мадара • набедренные пластины")
    skirt(m)
    part("Мадара • нагрудник и наплечники")
    trunk(m)
    part("Мадара • рукава и перчатки")
    arms(m)
    part("Мадара • грива")
    mane(m)
    h = Model(grid, (0, 2.08, 1.352), gaze, 0.0104)
    part("Мадара • лицо")
    face(h)
    part("Мадара • чёлка")
    hair(h)
