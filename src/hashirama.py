"""Hashirama on the opposite sofa. Body landmarks are shared with Madara;
the face, forehead protector, hair and colours follow the supplied portrait.
"""
from math import pi

import numpy as np

import madara
from miniature import Model, curve, line, loft

INK = (104, "181410")
SHADE = (104, "8c563d")
HAIR = (103, "171710")
SHINE = (103, "303025")
STEEL = (101, "c4c6bf")
BEVEL = (101, "76786f")

# The colour mapping also reaches the sandal submeshes in the shared pose.
FINISH = {
    madara.ARMOR: "934939", madara.EDGE: "582921", madara.TRIM: "b86953",
    madara.CORD: "b97051", madara.CLOTH: "383c31", madara.DARK: "2b3029",
    madara.WRAP: "e4e0ce", madara.SKIN: "e7ad7b", madara.GLOVE: "41423b",
    madara.FINE: "69655a", (102, "fad0b5"): "f1c79f",
}


def face(m):
    point, draw = madara.sculpt(m, square_jaw=True)
    for s in (-1, 1):
        m.oval(madara.SKIN, (s * 8.44, -0.5, -2.04), (1.51, 1.33, 2.94), 0.79)
        line(m, SHADE, [(s * 8.6, -1.84, -0.48), (s * 9.4, -1.69, -1.03),
                        (s * 9.07, -1.73, -2.73), (s * 8.52, -1.81, -3.27)],
             (0.03, 0.145, 0.12, 0.035))

        # Narrow almond eyes. Keep the iris inside both lids.
        u, v = np.meshgrid(np.linspace(0, 1, 36), np.linspace(0, 1, 12))
        x = s * (1.59 + 5.29 * u)
        mid = -0.36 + 0.83 * u
        height = np.sin(pi * u) ** 0.73
        z = mid + height * (1.36 * v - 0.81)
        m.patch((102, "fff4dd"), point(x, z, 0.135))
        for radius, color, depth in [
            (0.99, INK, 0.18), (0.81, (104, "573827"), 0.22), (0.6, INK, 0.26)
        ]:
            u, v = np.meshgrid(np.linspace(-1, 1, 28), np.linspace(-1, 1, 9))
            x = 4.07 + radius * u
            t = (x - 1.59) / 5.29
            h = np.sin(pi * t) ** 0.73
            mid = -0.36 + 0.83 * t
            z = np.clip(v * radius * np.sqrt(1 - u * u), mid - h * 0.81, mid + h * 0.55)
            m.patch(color, point(s * x, z, depth))
        m.oval((104, "fffcf4"), point(s * 4.07 - 0.32, 0.19, 0.32),
               (0.115, 0.07, 0.115), sides=9, rows=6)

        def stroke(coords, widths, mat=INK):
            draw([(s * x, y) for x, y in coords], widths, mat, 0.31)

        stroke([(1.45, -0.43), (2.76, 0.22), (4.6, 0.64), (6.86, 0.49), (7.2, 0.69)],
               (0.03, 0.22, 0.27, 0.21, 0.02))
        stroke([(1.54, -0.43), (3.27, -0.79), (5.51, -0.52), (6.9, 0.46)],
               (0.06, 0.13, 0.12, 0.03))
        stroke([(1.34, 0.11), (3.72, 1.06), (6.48, 1.01)], (0.03, 0.11, 0.02), SHADE)
        stroke([(1.04, 0.61), (2.23, 1.24), (5.38, 2.22), (7.24, 2.42)],
               (0.08, 0.34, 0.39, 0.04))
        stroke([(1.41, -0.73), (2.87, -2.5), (4.42, -4.01)],
               (0.022, 0.109, 0.008), SHADE)
        stroke([(0.55, -5.08), (1.08, -4.98), (1.56, -5.22)],
               (0.02, 0.146, 0.021), SHADE)
    draw([(-0.15, 0.03), (-0.5, -1.68), (-0.83, -3.3), (-0.48, -4.4)],
         (0.02, 0.121, 0.113, 0.014), SHADE)
    draw([(-3.13, -7.48), (-1.63, -7.18), (0, -7.21), (1.62, -7.17), (3.1, -7.46)],
         (0.028, 0.147, 0.174, 0.131, 0.024), INK)
    draw([(-1.32, -8.13), (0, -8.28), (1.33, -8.18)], (0.03, 0.17, 0.02), SHADE)


def headband(m):
    loft(m, (100, "202219"), [
        (0, 0, 2.8, 8.5, 9.82), (0, 0, 2.98, 9.4, 10.77),
        (0, 0, 5.72, 9.47, 10.97), (0, 0.12, 9.06, 9.17, 10.53),
        (0, 0.12, 9.26, 8.3, 10.17),
    ], 56, 3, 0.87)

    # Cambered steel, inset rim, rivets and a swept spiral on the plate.
    def surface(x, z, depth):
        return np.stack((x, -11.42 + 0.059 * x*x + 0.024 * (z-5.9)**2 - depth, z), -1)

    for w, h, depth, mat in [
        (7.53, 2.58, 0, INK), (7.4, 2.45, 0.082, BEVEL), (7.23, 2.31, 0.16, STEEL)
    ]:
        u, z = np.meshgrid(np.linspace(-1, 1, 43), np.linspace(-1, 1, 17))
        m.patch(mat, surface(u * (w - 0.36 * z**12), 5.91 + h * z, depth))
    for s in (-1, 1):
        for z in (4.44, 5.9, 7.36):
            p = surface(s * 6.63, z, 0.21)
            m.oval(INK, p, (0.19, 0.16, 0.209), sides=10, rows=6)
            m.oval(BEVEL, p - [0, 0.1, 0], (0.131, 0.131, 0.157), sides=10, rows=6)

    def engrave(xz, radius):
        x, z = curve(xz, 5).T
        m.wire((104, "373832"), surface(x, z, 0.24), radius, 7)

    engrave([(0.14, 5.77), (0.04, 6.14), (-0.38, 6.05), (-0.54, 5.62),
             (-0.13, 5.26), (0.54, 5.36), (0.92, 6.11), (0.43, 6.99),
             (-0.52, 7.04), (-1.24, 6.38), (-1.35, 5.47), (-0.85, 4.77),
             (0.03, 4.57), (0.84, 5.13), (1.35, 6.27), (2.42, 7.51)], 0.154)
    engrave([(-1.31, 6.06), (-2.32, 4.73), (-0.47, 4.67)], 0.145)


def hair(m):
    # Smooth parted crown, temples and long strands in front of the ears.
    loft(m, HAIR, [
        (0, 1.41, -5.9, 7.1, 5.4), (0, 1.2, 0, 9.18, 8.53),
        (0, 1.23, 6, 9.84, 10.1), (0, 0.36, 9, 9.41, 10.94),
        (0, 0.43, 12, 8.12, 9.69), (0, 0.84, 14.51, 5.11, 6.37),
        (0, 0.91, 15.62, 0.03, 0.06),
    ], 48, 4, 0.92)
    for s in (-1, 1):
        for i in range(5):
            f = i / 4
            line(m, SHINE if i % 2 == 0 else INK, [
                (s * (0.27 + 2.3*f), -0.72, 15.51 - 0.19*f),
                (s * (1.22 + 4.12*f), -6.31 + 1.26*f, 14.31 - 0.51*f),
                (s * (2.41 + 4.54*f), -9.48 + 2.82*f, 11.84 - 0.56*f),
                (s * (3.61 + 4.26*f), -9.81 + 3.28*f, 8.96),
            ], (0.008, 0.071, 0.1, 0.022))
        madara.lock(m, HAIR, [
            (s*5.1, -6.8, 12.32, 0.58, 1.18),
            (s*8.15, -6.44, 8.32, 1.49, 1.91),
            (s*8.92, -4.87, 4.1, 1.26, 2.14),
            (s*8.77, -3.87, 0.15, 0.99, 1.8),
            (s*8.73, -3.92, -3.51, 0.05, 0.05),
        ])
        for i in (0, 1):
            madara.lock(m, HAIR if not i else SHINE, [
                (s*(6.22+i), -7.61, 10.0, 0.54, 0.49),
                (s*(7.25+i), -8.85+i, 5.93, 0.67-i*0.19, 0.64),
                (s*(7.72+i), -8.75+i, 0.66, 0.56-i*0.19, 0.53),
                (s*(7.94+1.12*i), -8.84+i, -3.7, 0.31-i*0.13, 0.42),
                (s*(8.17+1.07*i), -9.18+i, -8.59+2.85*i, 0.023, 0.042),
            ])


def lengths(m):
    # Straight ribbons spread over the back of the armour and fall behind
    # the shoulders. Stagger the tips so the edge is visible from the sides.
    for i, t in enumerate(np.linspace(-1, 1, 17)):
        s = abs(t)
        x = 19.8*t
        madara.lock(m, HAIR if i % 3 else (103, "202019"), [
            (7.8*t, -7.1, 143.5, 1.77, 3.31),
            (9.91*t, -1 - 4.6*s, 135, 2.32, 3.25),
            (12.27*t, 5.12 - 5.24*s, 126.4, 2.79, 3.39),
            (17.87*t, 12.31 - 4.2*s, 114.2, 2.81, 3.7),
            (x, 15.9 - 5.68*s, 96.2, 3.19, 2.84),
            (x*1.12, 16.56 - 4.49*s, 82.4 + (i*3 % 5), 2.08, 1.64),
            (x*1.13, 16.18 - 3.4*s, 79.72 + (i*3 % 5), 0.07, 0.08),
        ])


def build(part, grid, gaze):
    def finish(c, p, k, n=None):
        grid(FINISH.get((k, c), c), p, k, n=n)

    body = Model(finish, (0, 2.19, 0), 0, 0.01)
    part("Хаширама • поножи и сандалии")
    madara.legs(body)
    part("Хаширама • набедренные пластины")
    madara.skirt(body)
    part("Хаширама • нагрудник и наплечники")
    madara.trunk(body, broad_plates=True)
    part("Хаширама • рукава и наручи")
    madara.arms(body, guards=True)
    part("Хаширама • длинные волосы")
    lengths(body)
    head = Model(finish, (0, 2.08, 1.352), gaze, 0.0104)
    part("Хаширама • лицо")
    face(head)
    part("Хаширама • налобная повязка")
    headband(head)
    part("Хаширама • пробор и пряди")
    hair(head)
