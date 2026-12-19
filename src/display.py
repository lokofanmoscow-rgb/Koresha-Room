"""Static tabletop sculptures, built at table height in the editable Blender scene."""

from math import cos, pi, sin

import numpy as np

from collection import surface

INK, BLACK, SILVER, GOLD = "161522", "232534", "c6d1de", "eebb5b"
SKIN, WHITE, RED, BLUE = "ffcca6", "fffaf0", "cf172c", "233666"
ORANGE, GREEN, VIOLET = "ff7517", "688357", "9371b6"


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-10)


def frame(direction):
    z = unit(np.array(direction))
    x = unit(np.cross([0, 1, 0] if abs(z[1]) < 0.9 else [0, 0, 1], z))
    return np.stack((x, np.cross(z, x), z))


class Sculpture:
    def __init__(self, grid, layer, center, size, angle):
        self.grid = grid
        self.layer = layer
        self.center = center
        self.rot = np.array(
            [[cos(angle), sin(angle), 0], [-sin(angle), cos(angle), 0], [0, 0, 1]]
        )
        self.scale = size * self.rot

    def patch(self, color, points, normals=None):
        self.grid(
            color,
            self.center + points @ self.scale,
            self.layer,
            n=normals @ self.rot if normals is not None else None,
        )

    def form(self, c, p, d, e=1, res=12, axis=(0, 0, 1)):
        pts, n = surface(res, e)
        dims = np.array(d) * 0.5
        basis = frame(axis)
        self.patch(c, p + (pts * dims) @ basis, (n / dims) @ basis)

    def link(self, c, a, b, width, e=0.73, res=12):
        a, b = np.array(a), np.array(b)
        self.form(
            c,
            (a + b) * 0.5,
            (width, width, np.linalg.norm(b - a) + width * 0.25),
            e,
            res,
            b - a,
        )

    def lathe(self, c, p, axis, profile, res=32, depth=1):
        # Shared ring vertices along a turned profile with smoothly bevelled edges.
        t = np.linspace(0, 2 * pi, res + 1)
        z, r = np.array(profile).T[:, :, None]
        xyz = np.stack([r * np.cos(t), depth * r * np.sin(t), z + 0 * t], axis=2)
        dz, dr = np.gradient(z, axis=0), np.gradient(r, axis=0)
        n = np.stack([dz * np.cos(t), dz * np.sin(t) / depth, -dr + 0 * t], axis=2)
        basis = frame(axis)
        self.patch(c, p + xyz @ basis, n @ basis)

    def sweep(self, c, points, radius, res=7, depth=1):
        # Path in local space, with variable thickness for hair, folds and fine lines.
        pts = np.array(points)
        tang = unit(np.gradient(pts, axis=0))
        ref = np.eye(3)[np.argmin(np.max(abs(tang), axis=0))]
        left = unit(np.cross(ref, tang))
        up = np.cross(tang, left)
        t = np.linspace(0, 2 * pi, res + 1)[None, :, None]
        n = left[:, None] * np.cos(t) + up[:, None] * np.sin(t)
        r = np.broadcast_to(radius, (len(pts),))[:, None, None]
        self.patch(c, pts[:, None] + n * r * [1, depth, 1], n / [1, depth, 1])

    def lock(self, c, a, b, d, r):
        t = np.linspace(0, 1, 6)[:, None]
        path = (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t**2 * d
        self.sweep(c, path, r * np.array([0.78, 1, 0.87, 0.61, 0.32, 0.002]), 10, 0.8)


def baton(grid, ty):
    rubber = "22232a"
    obj = Sculpture(grid, 31, (0, ty - 0.263, 0.8258), 1, 0.135)
    # The tips of both wider grip rims and the rounded end touch the table.
    obj.rot = frame((-0.008, 0.009, 1)) @ obj.rot
    obj.scale = obj.rot

    def grip(start, stop, count):
        points = []
        for z in np.linspace(start, stop, count):
            for dz, dr in [
                (-0.002, 0),
                (-0.001, -0.00035),
                (0, -0.00086),
                (0.001, -0.00035),
                (0.002, 0),
            ]:
                points.append((z + dz, 0.021 + dr))
        return points

    rim = [
        (-0.018, 0.021),
        (-0.015, 0.0213),
        (-0.013, 0.023),
        (-0.011, 0.0258),
        (-0.009, 0.0267),
        (-0.006, 0.0268),
        (-0.003, 0.0256),
        (-0.001, 0.023),
        (-0.0003, 0.018),
        (0, 0),
    ]
    tip = [
        (-0.354 - 0.021 * cos(a), 0.021 * sin(a)) for a in np.linspace(0, pi / 2, 12)
    ]
    obj.lathe(
        rubber,
        (0, 0, 0),
        (1, 0, 0),
        tip
        + [(u, 0.021) for u in np.linspace(-0.35, 0.17, 42)]
        + grip(0.184, 0.34, 10)
        + [(0.375 + z, r) for z, r in rim],
        56,
    )
    obj.lathe(
        rubber,
        (0.145, 0, 0),
        (0, -1, 0),
        [(0, 0.023), (0.012, 0.023), (0.021, 0.022), (0.028, 0.021)]
        + grip(0.045, 0.15, 7)
        + [(0.182 + z, r) for z, r in rim],
        48,
    )
    obj.form("1c1c23", (0.122, 0, 0.017), (0.096, 0.031, 0.011), 0.62, 28)
    obj.form("2a2a31", (0.122, 0, 0.022), (0.09, 0.027, 0.003), 0.64, 24)


# Left to right, following the arc of the oak tabletop. The same indices are used by the viewer.
HEROES = [
    ("Итачи", "23202f", "cc1732", RED),
    ("Сакура", "fc91ac", "209c76", "ff83a0"),
    ("Наруто", "ffcc20", "2189e6", ORANGE),
    ("Саске", "202134", "97384c", VIOLET),
    ("Какаши", "cbd2e0", "494552", "729c72"),
    ("Минато", "ffdf54", "227ab4", "e94c36"),
]


class Figure(Sculpture):
    def __init__(self, grid, i, ty):
        x = (i - 2.5) * 0.168
        super().__init__(
            grid, 32, (x, ty + 0.164 - x * x * 0.98, 0.802), 0.253, -x * 0.7
        )
        self.i = i
        _, self.hair, self.iris, self.accent = HEROES[i]
        self.stand()
        self.costume()
        self.pose()
        # A smaller portrait sculpt, centred on the neck joint.
        self.center = self.center + np.array([0, 0, 0.59]) @ self.scale
        self.scale = np.diag([0.762, 0.8, 0.785]) @ self.scale
        self.center -= np.array([0, 0, 0.59]) @ self.scale
        self.face()
        self.hairstyle()

    def stand(self):
        for c, profile in [
            (
                INK,
                [
                    (0, 0),
                    (0, 0.22),
                    (0.004, 0.239),
                    (0.012, 0.247),
                    (0.04, 0.247),
                    (0.052, 0.24),
                    (0.057, 0.215),
                    (0.057, 0),
                ],
            ),
            (
                self.accent,
                [(0.014, 0.2475), (0.016, 0.248), (0.031, 0.248), (0.033, 0.2475)],
            ),
            (GOLD, [(0.037, 0.247), (0.04, 0.248), (0.044, 0.246)]),
            ("383746", [(0.056, 0.2), (0.059, 0.194), (0.059, 0)]),
        ]:
            self.lathe(c, (0, 0, 0), (0, 0, 1), profile, 48)

    def costume(self):
        i = self.i
        f, link = self.form, self.link
        pants = [BLACK, INK, ORANGE, "39364d", BLUE, BLUE][i]
        top = [BLACK, RED, ORANGE, "dedbea", GREEN, GREEN][i]
        # Splayed boots with exposed toes, soles, shin guards and ankle wraps.
        for j in [-1, 1]:
            x = j * 0.097
            link(pants, (j * 0.059, 0, 0.357), (j * 0.09, 0.002, 0.21), 0.106, 0.64, 16)
            link(
                pants if i == 2 else BLACK,
                (j * 0.09, 0, 0.243),
                (x, -0.01, 0.127),
                0.086,
            )
            for z in [0.138, 0.15, 0.162]:
                f(
                    "e4dbcd" if i != 1 else "513542",
                    (x, -0.006, z),
                    (0.09, 0.09, 0.015),
                    0.45,
                )
            f(INK, (x, -0.031, 0.071), (0.107, 0.165, 0.027), 0.44, 16)
            f(
                BLUE if i in (2, 5) else BLACK,
                (x, -0.021, 0.102),
                (0.103, 0.14, 0.067),
                0.53,
                16,
            )
            for b in range(4):
                f(
                    SKIN,
                    (x + j * (b - 1.6) * 0.02, -0.099, 0.091),
                    (0.024, 0.037, 0.021),
                    0.77,
                    8,
                )
            if j == -1 and i in (1, 2, 4, 5):
                for z in [0.251, 0.284]:
                    f("ddd5c5", (-0.078, 0, z), (0.114, 0.112, 0.02), 0.48)
                f(INK, (-0.128, -0.023, 0.266), (0.034, 0.079, 0.094), 0.36)
        f(top, (0, 0, 0.46), (0.274, 0.189, 0.285), 0.56, 24)
        f(SKIN, (0, 0, 0.588), (0.136, 0.129, 0.125))
        if i in (0, 5):
            cloth = BLACK if i == 0 else WHITE
            self.lathe(
                cloth,
                (0, 0.012, 0),
                (0, 0, 1),
                [
                    (0.168, 0.201),
                    (0.177, 0.199),
                    (0.25, 0.181),
                    (0.39, 0.149),
                    (0.523, 0.15),
                    (0.563, 0.153),
                    (0.579, 0),
                ],
                36,
                0.74,
            )
            if i == 0:
                f(BLACK, (0, -0.016, 0.581), (0.365, 0.295, 0.154), 0.43, 24)
                f(RED, (0, -0.018, 0.637), (0.367, 0.296, 0.022), 0.42, 24)
                self.sweep(
                    RED,
                    [
                        (0, -0.166, 0.635),
                        (0, -0.166, 0.527),
                        (0.001, -0.103, 0.484),
                        (0.002, -0.1, 0.38),
                        (0.003, -0.14, 0.167),
                    ],
                    0.004,
                )
                for x, y, z, r in [
                    (0.041, -0.122, 0.347, 0.054),
                    (-0.122, -0.106, 0.242, 0.029),
                    (0.129, -0.09, 0.49, 0.024),
                ]:
                    for col, d, k in [(WHITE, 0, 1.14), (RED, -0.006, 1)]:
                        for a, b, w in [
                            (-0.84, 0.12, 0.95),
                            (0, 0.44, 1.37),
                            (0.83, 0.02, 1.04),
                            (-0.32, -0.35, 1.39),
                        ]:
                            f(
                                col,
                                (x + a * r, y + d, z + b * r),
                                (w * r * k, 0.014, w * r * 0.87 * k),
                                1,
                                14,
                            )
            else:
                for j in [-1, 1]:
                    link(
                        WHITE, (j * 0.115, 0.01, 0.51), (j * 0.195, 0.046, 0.17), 0.069
                    )
                    link(
                        WHITE,
                        (j * 0.074, -0.05, 0.518),
                        (j * 0.196, 0.007, 0.672),
                        0.095,
                    )
                    for a in np.linspace(0, 1.46, 7):
                        b = j * 0.194 * sin(a)
                        y = 0.012 - 0.148 * cos(a)
                        self.lock(
                            RED,
                            (b, y, 0.168),
                            (b - j * 0.019, y, 0.196),
                            (b + j * 0.009, y, 0.222 + 0.034 * cos(a * 8)),
                            0.02,
                        )
        if i in (4, 5):
            f(GREEN, (0, -0.06, 0.448), (0.269, 0.157, 0.264), 0.53, 20)
            f(BLUE, (0, -0.044, 0.564), (0.237, 0.215, 0.085), 0.49, 18)
            for j in [-1, 1]:
                link(
                    "94a372",
                    (j * 0.099, -0.117, 0.445),
                    (j * 0.114, -0.065, 0.562),
                    0.056,
                    0.48,
                )
                for a in range(3):
                    x = j * (0.036 + 0.032 * a)
                    f("82986b", (x, -0.14, 0.447), (0.031, 0.03, 0.098), 0.39)
                    f("b1ba85", (x, -0.16, 0.479), (0.032, 0.01, 0.016), 0.48)
            link(INK, (0, -0.143, 0.325), (0, -0.143, 0.558), 0.01)
        if i in (1, 2):
            f(RED if i == 1 else BLUE, (0, 0, 0.53), (0.315, 0.211, 0.125), 0.55, 20)
            f(
                RED if i == 1 else WHITE,
                (0, -0.014, 0.58),
                (0.259 if i == 1 else 0.336, 0.24, 0.085),
                0.56,
                24,
            )
            for j in range(-5, 6):
                a = j * 0.238
                if i == 2:
                    link(
                        "eee8dc",
                        (0.156 * sin(a), -0.02 - 0.109 * cos(a), 0.554),
                        (0.162 * sin(a), -0.03 - 0.115 * cos(a), 0.604),
                        0.028,
                    )
            link(WHITE if i == 1 else INK, (0, -0.094, 0.33), (0, -0.117, 0.573), 0.014)
            f(SILVER, (0, -0.126, 0.529), (0.019, 0.012, 0.034), 0.35)
            if i == 1:
                f("eec8be", (0, 0, 0.319), (0.309, 0.201, 0.105), 0.57, 18)
                link("c38089", (-0.053, -0.104, 0.356), (-0.073, -0.104, 0.287), 0.008)
        if i == 3:
            f("51496e", (0, 0, 0.334), (0.301, 0.199, 0.127), 0.55, 18)
            for j in [-1, 1]:
                link(
                    "d5d4e5",
                    (j * 0.136, -0.038, 0.644),
                    (j * 0.07, -0.101, 0.488),
                    0.078,
                    0.44,
                )
                link("585268", (j * 0.074, -0.114, 0.511), (0, -0.101, 0.399), 0.011)
            f(SKIN, (0, -0.089, 0.537), (0.118, 0.025, 0.173), 1, 14)
            for phase in [0, pi]:
                a = np.linspace(0, 2 * pi, 81)
                self.sweep(
                    VIOLET if phase else "755691",
                    np.stack(
                        [
                            0.158 * np.sin(a),
                            -0.113 * np.cos(a),
                            0.364 + 0.014 * np.sin(14 * a + phase),
                        ],
                        1,
                    ),
                    0.018,
                )
            for j in [-1, 1]:
                f(VIOLET, (0.031 * j, -0.124, 0.358), (0.073, 0.073, 0.065))
                link(
                    VIOLET, (j * 0.017, -0.119, 0.35), (j * 0.064, -0.127, 0.254), 0.03
                )
            link(INK, (-0.217, 0.1, 0.152), (0.251, 0.1, 0.662), 0.034)
            link(SILVER, (0.141, 0.1, 0.576), (0.186, 0.095, 0.534), 0.02)

    def face(self):
        f, s = self.form, self.sweep
        i = self.i
        f(SKIN, (0, -0.013, 0.753), (0.417, 0.36, 0.38), 0.83, 36)
        for j in [-1, 1]:
            f(SKIN, (j * 0.2, -0.01, 0.716), (0.058, 0.079, 0.088), 0.9, 14)
            f("e79a7d", (j * 0.214, -0.036, 0.716), (0.027, 0.034, 0.044))

        # Features follow the curvature of the face in the XZ plane.
        def front(x, z):
            return (
                -0.013
                - 0.18
                * max(0, 1 - abs(x / 0.2085) ** 2.41 - abs((z - 0.753) / 0.19) ** 2.41)
                ** 0.415
            )

        def stroke(c, coords, r, offset=0.003):
            s(c, [(x, front(x, z) - offset, z) for x, z in coords], r)

        if i == 4:
            f("202740", (0, -0.048, 0.651), (0.397, 0.336, 0.153), 0.76, 28)
            f("364064", (0, -0.098, 0.698), (0.18, 0.24, 0.066), 0.72, 22)
        else:
            stroke(
                "b66b4b",
                [(-0.004, 0.693), (-0.009, 0.676), (0.002, 0.673)],
                [0.001, 0.003, 0.001],
            )
            smile = 0.011 if i in (1, 2, 5) else -0.003
            stroke(
                "6a3434",
                [(a * 0.045, 0.632 + smile * a * a) for a in np.linspace(-1, 1, 9)],
                0.0035,
            )

        def paint_side(j):
            x = j * 0.089
            if i == 4 and j == 1:
                return
            # Painted eyes lie on the curved face. Shape the lid and the iris
            # independently, trimming each colour at the upper and lower lash lines.
            height = [0.017, 0.024, 0.024, 0.018, 0.014, 0.021][i]
            tilt = [0.006, 0.003, 0.005, 0.01, 0.003, 0.004][i]

            def lid(u):
                baseline = 0.733 + tilt * u
                arc = max(0, 1 - u * u) ** 0.7
                return baseline - 0.84 * height * arc, baseline + height * arc

            def band(color, radius, depth):
                columns = []
                for u in np.linspace(-1, 1, 17):
                    dx = radius * u
                    low, high = lid(dx / 0.049)
                    if radius < 0.049:
                        dy = radius * max(0, 1 - u * u) ** 0.5
                        low = max(low, 0.736 - dy)
                        high = min(high, 0.736 + dy)
                    px = x + j * dx
                    columns.append(
                        [
                            (px, front(px, z) - depth, z)
                            for z in np.linspace(low, high, 5)
                        ]
                    )
                pts = np.array(columns).transpose(1, 0, 2)
                self.patch(color, pts[:, ::j], np.broadcast_to([0, -1.0, 0], pts.shape))

            band(WHITE, 0.049, 0.004)
            band(INK, 0.023, 0.006)
            band(self.iris, 0.0195, 0.008)
            band(INK, 0.010, 0.010)
            steps = np.linspace(-1, 1, 15)
            stroke(
                INK,
                [(x + j * 0.049 * u, lid(u)[1]) for u in steps],
                np.linspace(0.003, 0.0055, len(steps)),
                0.011,
            )
            stroke(
                "783e36", [(x + j * 0.049 * u, lid(u)[0]) for u in steps], 0.0018, 0.006
            )
            brow = [0.013, 0.009, 0.017, 0.021, 0.01, 0.015][i]
            stroke(
                "945826" if i in (2, 5) else "492332",
                [(j * 0.027, 0.758), (x, 0.762 + brow), (j * 0.146, 0.766 + brow)],
                [0.004, 0.006, 0.001],
                0.005,
            )
            if i == 0:
                stroke(
                    "ae7164",
                    [(j * 0.04, 0.718), (j * 0.055, 0.686), (j * 0.1, 0.655)],
                    [0.001, 0.003, 0.001],
                )
            if i == 2:
                for a in range(3):
                    z = 0.682 - a * 0.024
                    stroke(
                        "713e32",
                        [
                            (j * 0.109, z),
                            (j * 0.13, z + 0.003 - a * 0.004),
                            (j * (0.177 - a * 0.011), z + 0.009 - a * 0.009),
                        ],
                        [0.002, 0.004, 0.002],
                    )
            if i == 1:
                for a in range(3):
                    stroke(
                        "e88575",
                        [
                            (j * (0.116 + 0.011 * a), 0.673),
                            (j * (0.121 + 0.011 * a), 0.683),
                        ],
                        0.0026,
                    )

        paint_side(-1)
        paint_side(1)
        if i == 1:
            f("8b3867", (0, -0.191, 0.806), (0.013, 0.009, 0.023), 0.92)

    def hairstyle(self):
        i = self.i
        f, s, lock = self.form, self.sweep, self.lock
        c = self.hair
        f(c, (0, 0.022, 0.848), (0.458, 0.405, 0.302), 0.84, 30)
        f(c, (0, 0.104, 0.757), (0.424, 0.236, 0.34), 0.75, 22)
        if i in (0, 1, 3):
            for j in [-1, 1]:
                for a in range(4):
                    k = 0.113 if i == 0 else 0.03
                    lock(
                        c,
                        (0.134 * j, 0.086, 0.889),
                        (j * (0.25 - a * 0.018), 0.114 - a * 0.055, 0.769),
                        (
                            j * (0.266 - a * 0.019),
                            0.098 - a * 0.056,
                            0.603 + 0.032 * sin(a) - k,
                        ),
                        0.066,
                    )
            if i == 0:
                f(c, (0, 0.173, 0.614), (0.179, 0.159, 0.334), 0.81, 20)
        if i in (2, 3, 4, 5):
            for layer in range(2):
                count = 14 if not layer else 10
                for a in range(count):
                    phi = 2 * pi * (a + 0.5 * layer) / count
                    dx, dy = sin(phi), -cos(phi)
                    r = (
                        0.282 + 0.03 * cos(7 * phi)
                        if layer == 0
                        else 0.215 + 0.039 * cos(5 * phi)
                    )
                    z = 0.924 + 0.041 * sin(9 * phi) + layer * 0.139
                    if i == 4:
                        r *= 0.8
                        z += 0.051
                    if i == 3:
                        z -= 0.099 * dy
                    shift = -0.113 if i == 4 else 0.012
                    lock(
                        c,
                        (0.10 * dx, 0.09 * dy, 0.876 + 0.051 * layer),
                        (0.187 * dx + shift * 0.3, 0.16 * dy, 0.919 + 0.074 * layer),
                        (r * dx + shift, r * 0.76 * dy, z),
                        0.072 if i != 4 else 0.078,
                    )
            lock(
                c,
                (0, 0, 0.91),
                (-0.012, 0, 1),
                (-0.085 if i == 4 else 0.03, 0.045, 1.119),
                0.095,
            )
        # Forehead protector with a curved metal plate, rivets and raised Leaf insignia.
        if i in (0, 2, 4, 5):
            roll = 0.446 if i == 4 else 0
            center = np.array([0, -0.006, 0.84 if i != 4 else 0.811])
            axis = np.array([sin(roll), 0, cos(roll)])
            basis = frame(axis)

            def point(x, y, z):
                return center + np.array((x, y, z)) @ basis

            f(
                BLUE if i in (2, 5) else BLACK,
                center,
                (0.455, 0.421, 0.124),
                0.48,
                30,
                axis,
            )
            f("464a57", point(0, -0.203, 0), (0.287, 0.043, 0.105), 0.38, 24, axis)
            f(SILVER, point(0, -0.21, 0), (0.279, 0.039, 0.096), 0.34, 26, axis)
            for j in [-1, 1]:
                for z in [-0.028, 0, 0.028]:
                    f(
                        "5f6872",
                        point(j * 0.116, -0.228, z),
                        (0.009, 0.006, 0.009),
                        1,
                        8,
                    )
            leaf = [(0.043, 0.034), (0.027, 0.025)] + [
                (r * cos(a), r * sin(a))
                for a, r in zip(
                    np.linspace(1.02, 8.85, 26), np.linspace(0.034, 0.009, 26)
                )
            ]
            for line in [leaf, [(-0.028, 0.002), (-0.048, -0.026), (-0.009, -0.026)]]:
                s("394255", [point(x, -0.231, z) for x, z in line], 0.0042)
            if i == 0:
                s(INK, [point(x, -0.235, 0) for x in [-0.119, 0.119]], 0.003)
        if i in (0, 1, 3, 5):
            for j in [-1, 1]:
                z = [0.642, 0.712, 0, 0.686, 0, 0.579][i]
                x = 0.211 if i == 5 else 0.159
                lock(
                    c,
                    (j * 0.089, -0.104, 0.949),
                    (j * 0.19, -0.203, 0.867),
                    (j * x, -0.166, z),
                    0.047,
                )
                if i != 5:
                    lock(
                        c,
                        (j * 0.019, -0.108, 0.96),
                        (j * 0.112, -0.212, 0.909),
                        (j * 0.152, -0.175, 0.76),
                        0.043,
                    )
                if i == 3:
                    lock(
                        c,
                        (j * 0.053, -0.129, 0.94),
                        (j * 0.045, -0.218, 0.865),
                        (j * 0.065, -0.194, 0.793),
                        0.042,
                    )
                if i == 1:
                    lock(
                        c,
                        (j * 0.08, -0.09, 0.95),
                        (j * 0.27, -0.157, 0.88),
                        (j * 0.278, -0.041, 0.658),
                        0.064,
                    )
            if i == 1:
                f(RED, (0, 0.016, 0.899), (0.459, 0.111, 0.232), 0.96, 24)
        if i == 4:
            lock(
                c,
                (-0.03, -0.104, 0.978),
                (0.147, -0.173, 0.936),
                (0.222, -0.112, 0.82),
                0.076,
            )

    def pose(self):
        f, link, s = self.form, self.link, self.sweep
        i = self.i
        # Separate poses keep the silhouette and hand props readable from the table edge.
        poses = [
            [
                (-0.173, -0.049, 0.418),
                (-0.192, -0.168, 0.576),
                (0.19, 0, 0.422),
                (0.181, -0.041, 0.306),
            ],
            [
                (-0.185, -0.045, 0.408),
                (0.043, -0.196, 0.455),
                (0.178, -0.041, 0.402),
                (-0.03, -0.161, 0.517),
            ],
            [
                (-0.204, -0.043, 0.418),
                (-0.213, -0.167, 0.446),
                (0.19, 0, 0.411),
                (0.14, -0.143, 0.371),
            ],
            [
                (-0.179, -0.024, 0.405),
                (-0.181, -0.07, 0.293),
                (0.19, 0, 0.415),
                (0.192, -0.111, 0.313),
            ],
            [
                (-0.186, -0.017, 0.427),
                (-0.119, -0.18, 0.434),
                (0.19, -0.022, 0.429),
                (0.128, -0.18, 0.431),
            ],
            [
                (-0.175, 0.009, 0.394),
                (-0.195, -0.095, 0.351),
                (0.175, -0.003, 0.415),
                (0.18, -0.116, 0.392),
            ],
        ][i]
        sleeve = [BLACK, SKIN, BLUE, "dddce8", BLUE, WHITE][i]
        for j, (elbow, hand) in zip([-1, 1], [poses[:2], poses[2:]]):
            a, b = np.array(elbow), np.array(hand)
            link(sleeve, (j * 0.114, 0, 0.526), a, 0.091 if i == 1 else 0.113)
            link(
                [BLACK, SKIN, ORANGE, SKIN, BLUE, BLUE][i],
                a,
                b,
                0.081 if i in (1, 3) else 0.098,
            )
            if i in (4, 5):
                f(RED, (j * 0.191, -0.02, 0.475), (0.037, 0.068, 0.071))
            if i == 0:
                link(BLACK, a, b, 0.135)
                link(RED, 0.18 * a + 0.82 * b, b, 0.114)
            link(BLACK if i != 2 else BLUE, 0.34 * a + 0.66 * b, b, 0.083)
            glove = BLACK if i in (1, 4) else SKIN
            f(glove, b, (0.079, 0.078, 0.084), 0.82, 14)
            for v in range(4):
                f(
                    glove,
                    b + [(v - 1.5) * 0.016, -0.026, 0.004],
                    (0.019, 0.032, 0.048),
                    0.75,
                    8,
                )
            f(glove, b + [-j * 0.03, -0.023, 0.011], (0.032, 0.032, 0.047), 0.76, 10)
        if i == 0:
            for x in [-0.209, -0.187]:
                link(SKIN, (x, -0.176, 0.58), (x - 0.008, -0.164, 0.664), 0.022)
            f(RED, (-0.205, -0.207, 0.587), (0.014, 0.013, 0.013))
        if i == 2:
            f("50d7ff", (-0.225, -0.167, 0.543), (0.131, 0.131, 0.131), 1, 24)
            for a in range(4):
                t = np.linspace(0, 2 * pi, 26)
                s(
                    "d7fcff",
                    np.stack(
                        [
                            -0.225 + 0.067 * np.sin(t),
                            -0.167 + 0.067 * np.cos(t) * cos(a),
                            0.543 + 0.067 * np.cos(t) * sin(a),
                        ],
                        1,
                    ),
                    0.0035,
                )
        if i == 4:
            for j in [-1, 1]:
                c = (0.061 * j, -0.212, 0.456)
                f("f17c2c", c, (0.13, 0.027, 0.154), 0.22, 16, (-0.09 * j, 0, 1))
                f(WHITE, (0.061 * j, -0.21, 0.535), (0.126, 0.021, 0.009), 0.3)
                f("ffce56", (0.058 * j, -0.227, 0.455), (0.071, 0.006, 0.079))
                f(RED, (0.058 * j, -0.231, 0.455), (0.035, 0.006, 0.041))
            link("ab401e", (0, -0.219, 0.379), (0, -0.219, 0.533), 0.01)
        if i == 5:
            link("926131", (0.184, -0.118, 0.323), (0.213, -0.145, 0.468), 0.022)
            for dx in [-0.045, 0, 0.045]:
                self.lock(
                    SILVER,
                    (0.207, -0.14, 0.453),
                    (0.218 + dx, -0.154, 0.473),
                    (0.229 + dx, -0.16, 0.562 - abs(dx)),
                    0.017,
                )


def build_display(grid, part, ty):
    part("Тонфа • литая рукоять")
    baton(grid, ty)
    for i, hero in enumerate(HEROES):
        part("Миниатюра • " + hero[0])
        Figure(grid, i, ty)
