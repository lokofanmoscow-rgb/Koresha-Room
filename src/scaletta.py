"""Vito on the right seat. Coordinates in centimetres, facing local -Y."""

from math import pi, tau

import numpy as np

import kaka
from miniature import Model, curve, line, loft, sweep, unit

FACE = 118
HAIR = 119
WOOL = (120, "22232e")
LAPEL = (120, "2c2d39")
STITCH = (120, "40404a")
CREASE = (120, "11121b")
LINEN = (120, "f3eddf")
HEM = (120, "c4bcaa")
TIE = (121, "171923")
KNOT = (121, "20232d")
LEATHER = (122, "181618")
HORN = (122, "353335")
SILVER = (122, "aaa398")
SKIN = (123, "ae795a")
NAIL = (123, "ce9981")
EYE_Y = 624
SCALE = 45.5


def project(h, layer, points, u, v):
    uv = np.stack(np.broadcast_arrays(u / 1122, 1 - v / 1402), axis=-1)
    h.grid(
        "ffffff", points @ h.axes + h.center, layer, np.broadcast_to(uv, points.shape[:2] + (2,))
    )


def portrait(h):
    # The reference is frontal. Separate arcs describe the face and cranium.
    # Pixel row, half width, front depth, ear plane and back depth.
    levels = [
        (1171, 0.1, 7.6, -7.55, -7.5),
        (1158, 2.24, 8.53, -6.31, -5.2),
        (1120, 4.1, 9.18, -4.23, -2.41),
        (1060, 5.79, 9.13, -2.39, -0.5),
        (991, 6.46, 9.21, -1.11, 2.74),
        (922, 6.72, 9.32, -0.33, 6.1),
        (841, 6.89, 9.16, 0.34, 8.77),
        (753, 7.14, 9.21, 0.44, 9.6),
        (688, 7.25, 9.03, 0.41, 10.1),
        (618, 7.27, 8.88, 0.4, 10.38),
        (547, 7.41, 9.42, 0.56, 10.67),
        (418, 7.59, 9.36, 0.7, 10.61),
        (316, 7.53, 8.85, 0.84, 9.72),
        (215, 6.91, 7.72, 0.96, 8.13),
        (140, 5.48, 5.63, 1.21, 6.44),
        (89, 3.78, 3.47, 1.52, 4.36),
        (63, 0.07, -1.61, 1.63, 1.65),
    ]
    py, w, depth, side, rear = curve(levels, 5).T[:, :, None]
    a = np.linspace(-pi / 2, pi / 2, 99)[None]
    x = w * np.sin(a)
    z = (EYE_Y - py) / SCALE + 0 * a
    ca = np.cos(a)
    y = side - (depth + side) * ca**0.74

    def sculpt(cx, cz, width, height):
        return np.exp(-(((abs(x) - cx) / width) ** 2 + ((z - cz) / height) ** 2))

    # Orbit, eyelid, brow, zygoma, bridge and wings of the nose, philtrum,
    # lips, mental crease and cleft. All join the same continuous surface.
    y -= ca * (
        -0.86 * sculpt(3.43, 0, 2.02, 1.18)
        + 0.37 * sculpt(3.37, 0.02, 0.99, 0.56)
        + 0.44 * sculpt(3.1, 1.36, 2.32, 0.62)
        + 0.68 * sculpt(4.05, -2.06, 1.95, 1.38)
        - 0.44 * sculpt(5.2, -4.72, 1.43, 1.6)
        + 1.71 * sculpt(0, -2.14, 0.82, 2.58)
        + 1.68 * sculpt(0, -3.85, 0.87, 0.74)
        + 0.91 * sculpt(1.09, -4.15, 0.59, 0.64)
        - 0.23 * sculpt(0.94, -4.58, 0.31, 0.24)
        + 0.31 * sculpt(0.39, -5.87, 0.48, 0.81)
        + 0.58 * sculpt(0, -6.75, 2.34, 0.55)
        + 0.64 * sculpt(0, -7.52, 2.03, 0.39)
        - 0.21 * sculpt(2.74, -7.26, 0.7, 0.54)
        - 0.37 * sculpt(0, -8.34, 1.87, 0.47)
        + 0.59 * sculpt(0, -10.19, 2.45, 1.0)
        - 0.16 * sculpt(0, -10.44, 0.42, 0.63)
    )
    # Follow the very slight asymmetry of the nose without moving the jaw.
    centre = np.interp(py, [170, 620, 808, 958, 1170], [562, 574, 580, 571, 565])
    width = np.interp(py, [150, 360, 612, 775, 954, 1060, 1158], [43, 43, 42, 42.6, 42.3, 42, 36])
    u = 561 + x * width + (centre - 561) * ca**1.4
    project(h, FACE, np.stack([x, y, z], -1), u, py)
    # Continue the jaw texture round the ear plane, then blend the UVs
    # towards the nape. Do not leave an untextured wedge under the ears.
    back = np.stack([-x, side + (rear - side) * ca, z], -1)
    blend = np.minimum(ca * 2.8, 1)
    project(
        h,
        FACE,
        back,
        561 - x * (width * (1 - blend) + 34 * blend),
        py * (1 - blend) + (1162 - 2.85 * x * x) * blend,
    )

    for s in (-1, 1):
        # Curled outer helix, concha and lobe on a tilted ear.
        a, t = np.meshgrid(np.linspace(0, tau, 45), np.linspace(0.001, 1, 19))
        dx, dz = t * np.cos(a), t * np.sin(a)
        px = s * (7.47 + 1.52 * dx + 0.45 * dz)
        pz = -2.21 + 3.06 * dz
        py = 0.65 * dx - 0.55 * np.sin(pi * t) - 0.76 * np.exp(-(((t - 0.8) / 0.16) ** 2))
        py -= 0.52 * np.exp(-(((dz + 0.15 - 0.42 * dx) / 0.16) ** 2) - (dx / 0.73) ** 2)
        ear = np.stack([px, py, pz], -1)
        project(h, FACE, ear, 562 + s * (343 + 59 * dx + 14 * dz), 720 - 129 * dz)
        back = ear + np.stack([0 * dx, 1.34 * (1 - t * t), 0 * dx], -1)
        project(h, FACE, back, 562 + s * (343 + 59 * dx + 14 * dz), 720 - 129 * dz)


def hair(h):
    # Asymmetric swept-back cap. The crown rolls over a high part on the
    # right; the hairline drops towards the sideburns and meets the nape.
    a, t = np.meshgrid(np.linspace(-pi, pi, 119), np.linspace(0, 1, 46))
    edge = np.interp(
        abs(a),
        [0, 0.51, 0.79, 0.97, 1.12, 1.26, 1.38, 1.63, 1.95, 2.26, pi],
        [7.28, 7.51, 7.72, 6.28, 3.12, -1.06, 0.48, 1.33, -0.54, -5.51, -7.46],
    )
    edge += 0.45 * np.sin(2 * a) + 0.13 * np.sin(7 * a) + 0.092 * np.sin(43 * a)
    arc = t * pi / 2
    z = edge + (13.32 - edge) * np.sin(arc)
    # Keep the sides nearly vertical up to the temples.
    taper = np.sqrt(np.maximum(0, 1 - (np.maximum(z - 6, 0) / 7.32) ** 2))
    part = np.exp(-(((a - 0.595 - 0.27 * t) / 0.05) ** 2))
    wave = np.exp(-(((a + 0.15) / 0.78) ** 2))
    direction = a + 0.46 * t + 0.14 * np.sin(5 * t)
    ridges = 0.072 * np.cos(61 * direction) + 0.048 * np.sin(33 * direction + 2.4 * t)
    r = taper * (1 + (ridges - 0.36 * part + 0.51 * wave) / 8)
    # Taper around the ears and curve into the nape instead of a straight cut.
    r *= 1 - 0.114 * np.clip((6 - z) / 7, 0, 1) ** 1.37
    r *= 1 - 0.205 * np.clip(-z / 7, 0, 1) ** 1.46
    x = 8.63 * r * np.sin(a) - 0.55 * t
    y = 0.67 - (10.57 + 0.62 * wave) * r * np.cos(a) + 1.02 * t
    y += np.clip((z - 9.7) * 0.29, 0, 0.79) * wave
    z += (wave * 0.59 - 0.54 * part + ridges) * taper
    # Project actual strands over the front, then reuse the dark hair
    # above the temples around the back, without sampling the background.
    v = np.clip(EYE_Y - z * SCALE, 40, 555)
    border = np.interp(
        v, [40, 70, 105, 166, 245, 330, 420, 555], [84, 170, 231, 294, 347, 387, 389, 366]
    )
    low = np.interp(v, [40, 239, 275, 327, 420, 555], [0, 0, 239, 288, 312, 335])
    u = np.clip(abs(x) * 44, low, border)
    mix = np.clip((abs(a) - 1.21) / 0.62, 0, 1)
    u = u * (1 - mix) + (low + (border - low) * (0.48 + 0.39 * np.sin(a * 7 + t))) * mix
    project(h, HAIR, np.stack([x, y, z], -1), 562 + np.sign(a) * u, v)
    # Turn the rim inward so no daylight shows below the swept forelock.
    rim = np.stack([x[0], y[0], z[0]], -1)
    project(
        h,
        HAIR,
        np.stack([rim, rim * [0.76, 0.73, 1] + [0, 0, 0.26]]),
        562 + np.sign(a[0]) * u[0],
        v[0],
    )


def tailoring(m):
    # Shirt front and neck behind a single-breasted suit. The fronts fall
    # apart across the lap, then roll back into notched lapels at the chest.
    # Continue the skin below the jaw, tapering from the mastoids to the
    # shirt collar. The two oblique ridges follow the neck muscles.
    z, w, d, center = curve(
        [
            (113, 7.13, 7.37, -5.45),
            (118.5, 6.38, 7.21, -5.85),
            (121.12, 5.86, 6.98, -6.17),
            (124.49, 5.69, 7.42, -6.49),
            (127.9, 6.07, 7.68, -6.86),
            (131.4, 6.58, 7.21, -7.11),
        ],
        5,
    ).T[:, :, None]
    a = np.linspace(-pi, pi, 65)[None]
    tendon = 0.31 * np.exp(-(((abs(a) - 0.62 - (z - 119) * 0.075) / 0.21) ** 2))
    x = (w + tendon) * np.sin(a)
    y = center - (d + tendon) * np.cos(a)
    y -= 0.28 * np.exp(-(((z - 121.7) / 0.81) ** 2) - (a / 0.23) ** 2)
    neck = np.stack([x, y, z + 0 * x], -1)
    project(m, FACE, neck, 562 + 34 * x, 1162 + (128 - z) * 12.46 - 2.85 * x * x)
    shirt = loft(
        m,
        LINEN,
        [
            (0, -1.2, 71, 16, 13.17),
            (0, -1.84, 87.6, 16.9, 13.62),
            (0, -2.52, 101, 17.83, 14.19),
            (0, -3.48, 109, 16.9, 13.26),
            (0, -4.6, 114, 13.26, 11.41),
            (0, -5.62, 118, 8.05, 8.91),
            (0, -5.61, 120.1, 7.45, 8.11),
        ],
        48,
        4,
    )
    placket = shirt[:, 36]
    # Turn the band into the neck, closing the top of the shirt.
    edge = shirt[-1]
    m.patch(LINEN, np.stack([edge, (edge - [0, -6, 120.1]) * [0.69, 0.67, 1] + [0, -6, 119.7]]))
    m.wire(HEM, edge, 0.064)
    for s in (-1, 1):
        m.wire(HEM, placket[placket[:, 2] < 112] + [1.35 * s, -0.02, 0], 0.06)
    # Twill tie, knotted over a curved neckband and a shallow dimple.
    loft(
        m,
        TIE,
        [
            (0, -15.24, 73.1, 0.34, 0.2),
            (0, -15.44, 76.79, 3.38, 0.44),
            (0, -16.37, 89.2, 3.23, 0.6),
            (0, -17.48, 102, 2.52, 0.66),
            (-0.11, -17.62, 109.9, 1.89, 0.58),
            (0, -17.04, 113.81, 1.5, 0.76),
        ],
        28,
        4,
        0.58,
    )
    line(
        m,
        CREASE,
        [(0, -18.04, 108.91), (0, -18.24, 111.29), (0, -17.88, 113.4)],
        (0.01, 0.19, 0.23),
    )
    loft(
        m,
        KNOT,
        [
            (0, -17.27, 112.61, 1.41, 1.03),
            (0, -17.09, 113.32, 1.97, 1.39),
            (0, -16.37, 116.9, 3.12, 1.9),
            (0, -15.9, 118.05, 2.83, 1.6),
            (0, -14.41, 118.26, 0.27, 0.32),
        ],
        28,
        3,
        0.7,
        0.019,
    )

    # Height, body half-width, depth, centre, distance to opening.
    rows = curve(
        [
            (55.7, 21.64, 15.18, -0.56, 20.25),
            (60, 22.61, 16.89, -1, 17.8),
            (65, 22.87, 18.86, -1.6, 13.75),
            (70, 21.62, 19.46, -1.91, 8.48),
            (75.4, 20.57, 16.31, -1.77, 5.84),
            (83, 19.36, 15.45, -1.89, 4.2),
            (90, 19.93, 15.77, -2.16, 4.82),
            (100, 21.31, 16.1, -2.81, 6.58),
            (107.9, 22.6, 14.66, -3.53, 8.59),
            (113.84, 23.11, 12.06, -4.33, 9.54),
            (116.82, 19.1, 10.77, -4.64, 8.69),
            (119.84, 10.31, 9.22, -5.26, 7.19),
            (121, 8.5, 8.61, -5.51, 6.24),
        ],
        5,
    )
    z, w, d, y, gap = rows.T[:, :, None]
    angle = np.arcsin(gap / w)
    a = angle + np.linspace(0, 1, 91)[None] * (tau - 2 * angle)
    ripple = 0.23 * np.sin(10 * a + 0.13 * z) + 0.13 * np.sin(17 * a - 0.08 * z)
    ripple += 0.6 * np.sin(1.54 * z + 4 * a) * np.exp(-(((z - 74) / 6) ** 2))
    panel = np.stack([(w + ripple) * np.sin(a), y - (d + ripple) * np.cos(a), z + 0 * a], -1)
    m.patch(WOOL, panel)
    for rim in (panel[:, 0], panel[:, -1], panel[0]):
        m.wire(CREASE, rim, 0.16)

    # Both lapels follow the curvature of this specific chest.
    def facing(s, mat, pattern, roll, offset):
        height, inside, outside = curve(pattern, 4).T[:, :, None]
        u = np.linspace(0, 1, 16)[None]
        x = inside + (outside - inside) * u
        w, d, y = [np.interp(height, rows[:, 0], col) for col in rows.T[1:4]]
        front = y - d * np.sqrt(np.maximum(0.01, 1 - (x / w) ** 2))
        front -= offset + roll * np.sin(u * pi)
        surface = np.stack([s * x, front, height + 0 * x], -1)
        m.patch(mat, surface[:, ::s])
        m.wire(CREASE, surface[:, -1], 0.105)
        m.wire(STITCH, surface[:, -2], 0.038)
        return surface

    for s in (-1, 1):
        lapel = facing(
            s,
            LAPEL,
            [
                (82.4, 4.09, 4.28),
                (92, 4.37, 7.11),
                (102, 5.82, 11.24),
                (109.62, 7.42, 15.63),
                (110.21, 7.51, 15.81),
                (112.73, 7.92, 11.23),
                (114.85, 8.01, 8.27),
            ],
            0.68,
            0.47,
        )
        m.wire(STITCH, lapel[:, 0], 0.09)
        facing(
            s,
            WOOL,
            [
                (111.91, 11.32, 11.59),
                (113.81, 8.23, 14.85),
                (116.91, 7.16, 11.65),
                (119.58, 6.42, 9.43),
                (120.85, 6.3, 7.76),
            ],
            0.69,
            0.67,
        )
        for h in (79, 89, 99):
            # Horn buttons on one front and narrow bound holes on the other.
            i = np.argmin(abs(rows[:, 0] - h))
            pos = panel[i, 1 if s == 1 else -2]
            if s == 1:
                m.oval(HORN, pos + [0, -0.25, 0], (0.81, 0.31, 0.81), 0.86)
                for dx in (-0.18, 0.18):
                    m.oval(CREASE, pos + [dx, -0.55, 0], (0.09, 0.06, 0.12), sides=8, rows=4)
            else:
                m.oval(CREASE, pos + [0, -0.18, 0], (0.73, 0.09, 0.13))
        # Folded ivory shirt collar points overlap the knot and lapels.
        outline = curve(
            [
                (1.44, -15.81, 118.56, 6.21, -18.96, 108.32),
                (2.76, -15.52, 119.61, 7.11, -18.41, 109.18),
                (5.52, -13.27, 120.64, 9.83, -16.43, 114.2),
                (6.72, -10.52, 121.26, 9.64, -13.76, 116.77),
                (7.42, -6.49, 121.86, 8.6, -6.91, 117.26),
                (6.85, -2.21, 122.2, 8.21, -2.44, 117.55),
                (0, 2.59, 122.72, 0, 3.21, 117.42),
            ],
            5,
        )
        t = np.linspace(0, 1, 18)[:, None, None]
        collar = (1 - t) * outline[None, :, :3] + t * outline[None, :, 3:]
        collar[..., 0] *= s
        collar[..., 1] -= 0.94 * np.sin(pi * t[..., 0])
        band = collar[0]
        m.patch(LINEN, np.stack([band, band * [0.79, 0.85, 1] + [0, -1.23, -1.46]]))
        m.patch(LINEN, collar[:, ::-s])
        for hem in (collar[-1], collar[:, 0]):
            m.wire(HEM, hem, 0.075)
        m.wire(HEM, collar[-2], 0.036)
    # Curved breast welt, tacked ends and a narrow folded pocket square.
    pocket = curve(
        [
            (11.03, -17.18, 99.41),
            (14.6, -15.58, 99.85),
            (17.32, -12.88, 100.38),
            (19.64, -9.98, 100.87),
        ],
        6,
    )
    m.patch(LAPEL, np.stack([pocket, pocket + [0, 0, 1.58]]))
    m.wire(STITCH, pocket + [0, 0, 1.43], 0.077)
    m.patch(LINEN, np.stack([pocket[2:-2] + [0, 0.13, 1.4], pocket[2:-2] + [0, 0.14, 2.1]]))


def sleeves(m):
    # One hand rests on the knee, the other curls over the outside armrest.
    for s, sleeve, end, palm in [
        (
            -1,
            [
                (-15, -4, 114, 1.7),
                (-19, -5.5, 112.6, 5.48),
                (-22, -6.8, 109.8, 6.83),
                (-23.2, -8, 104, 7.17),
                (-24, -9.6, 97, 6.74),
                (-24.5, -11.7, 91, 6.1),
                (-24.4, -13.7, 86.2, 6.53),
                (-23, -17.5, 81, 6.36),
                (-20.7, -22, 76.8, 5.66),
                (-18.7, -27.5, 73.8, 5.49),
                (-17.32, -32.67, 71.45, 5.14),
            ],
            (-16.82, -34.86, 70.54),
            (-15.56, -40.54, 68.1),
        ),
        (
            1,
            [
                (15, -4, 114, 1.7),
                (19, -5, 112.6, 5.34),
                (23, -6, 110.53, 6.82),
                (26.26, -6.1, 105.5, 7.13),
                (31.7, -6.19, 98, 6.61),
                (36.2, -6.47, 90.13, 6.25),
                (39.82, -7.76, 85.17, 6.53),
                (42.37, -12, 83.37, 6.61),
                (44.75, -18, 82.64, 6.19),
                (46.04, -23.48, 82.19, 5.58),
                (46.62, -28.74, 81.97, 5.17),
            ],
            (46.6, -31.37, 81.88),
            (46.45, -37.4, 80.14),
        ),
    ]:
        # Small compression folds at the elbow and a tailored sleeve head.
        data = curve(sleeve, 7)
        path = data[:, :3]
        tangent = unit(np.gradient(path, axis=0))
        side = unit(np.cross(tangent, [1, 0, 0]))
        axis = np.cross(side, tangent)
        a = np.linspace(0, tau, 35)[None, :, None]
        t = np.linspace(0, 1, len(path))[:, None, None]
        r = data[:, None, 3:4] * (1 + 0.028 * np.cos(5 * a + 8 * t))
        folds = 0.45 * np.sin(81 * t + 2.7 * np.sin(a)) + 0.21 * np.cos(123 * t - 3 * a)
        r += folds * (
            np.exp(-(((t - 0.615) / 0.129) ** 2)) + 0.55 * np.exp(-(((t - 0.915) / 0.052) ** 2))
        )
        fabric = path[:, None] + r * (axis[:, None] * np.cos(a) + side[:, None] * np.sin(a))
        m.patch(WOOL, fabric)
        m.wire(STITCH, fabric[-1], 0.105)
        wrist = np.array(end)
        hem = np.array(sleeve[-1][:3])
        forward = unit(wrist - hem)
        cuff = sweep(
            m,
            LINEN,
            [
                (*(hem - forward * 2.7), 4.65),
                (*hem, 4.59),
                (*wrist, 4.19),
                (*(wrist + forward * 0.11), 3.1),
            ],
            26,
            3,
        )
        m.wire(HEM, cuff[-3], 0.08)
        for i in [3, 5, 7, 9]:
            pos = fabric[-i, 1 if s == 1 else 16]
            m.oval(HORN, pos, (0.34, 0.61, 0.61), sides=12, rows=6)
        kaka.hand(m, s, wrist, np.array(palm), forward)


def build(part, grid):
    # Reuse the shoe and finger construction, with separate finishes and
    # positions. The outer hand bends down beyond the leather armrest.
    finishes = {
        kaka.WOOL: WOOL,
        kaka.PLEAT: LAPEL,
        kaka.BLACK: LEATHER,
        kaka.WELT: HORN,
        kaka.SKIN: SKIN,
        kaka.NAIL: NAIL,
        (113, "b7b2a1"): SILVER,
    }

    def finish(c, p, k, uv=None, n=None):
        k, c = finishes.get((k, c), (k, c))
        if k == 123 and np.max(p[..., 0]) > 0.4:
            p = p.copy()
            p[..., 2] -= 3.9 * np.maximum(0, 1.864 - p[..., 1]) ** 2
        grid(c, p, k, uv=uv, n=n)

    m = Model(finish, (0, 2.2, 0), 0, 0.01)
    part("Скалетта • брюки и оксфорды")
    kaka.trousers(m, (-44, -58))
    part("Скалетта • пиджак, рубашка и галстук")
    tailoring(m)
    part("Скалетта • рукава, манжеты и кисти")
    sleeves(m)
    head = Model(grid, (0, 2.128, 1.348), -0.167, 0.01)
    part("Скалетта • лицо")
    portrait(head)
    part("Скалетта • причёска")
    hair(head)
