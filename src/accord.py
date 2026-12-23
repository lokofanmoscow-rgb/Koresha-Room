"""2008 Accord CU, a 1:13.5 model in Kirill's room.

Body stations are millimetres. X runs from the nose to the tail, Z is up.
Where panels meet, sample the same station curves to avoid open seams.
"""

from math import tau

import numpy as np

from miniature import Model, arc, curve

paint = (84, "101319")
glass = (85, "182731")
chrome = (86, "dddfe1")
alloy = (86, "abaeb4")
tyre = (87, "212123")
recess = (88, "06080b")
rubber = (88, "1a1b20")
red = (89, "cb0d21")
lens = (89, "c3d1db")


def interp(x, points):
    return np.interp(x, *np.array(points).T)


def build(part, grid):
    car = Model(grid, (0.058, 0.50, 0.802), 2.485, 1 / 13500)
    part("Honda Accord • монокок")
    car.oval(recess, (0, 0, 227), (2150, 687, 77), 0.28, 28)

    # Curve the wings back toward the wheels at the ends of the bumpers.
    def sweep(x, y):
        return (
            x
            - np.sign(x)
            * np.clip((np.abs(x) - 1790) / 560, 0, 1) ** 2
            * (np.abs(y) / 800) ** 3
            * 177
        )

    def width(x):
        return interp(
            x,
            [
                (-2350, 800),
                (-2230, 854),
                (-1850, 891),
                (-1410, 908),
                (-912, 904),
                (20, 900),
                (1400, 912),
                (1950, 900),
                (2240, 870),
                (2350, 816),
            ],
        )

    def shoulder(x):
        return interp(
            x,
            [
                (-2350, 699),
                (-2020, 765),
                (-1400, 820),
                (-1030, 832),
                (1400, 936),
                (2060, 945),
                (2350, 929),
            ],
        )

    def side(x, h, s, bump=0):
        w = width(x) + np.interp(
            h / shoulder(x),
            [0, 0.21, 0.26, 0.30, 0.45, 0.82, 0.87, 0.90, 0.925, 0.97, 1],
            [-28, -19, -7, -13, 1, 6, 9, 10, 6, -6, -37],
        )
        return np.stack(np.broadcast_arrays(sweep(x, w), s * (w + bump), h), axis=-1)

    def edge(x):
        gap = np.abs(np.abs(x) - 1350)
        return interp(
            gap,
            [
                (0, 711),
                (91, 700),
                (170, 673),
                (240, 626),
                (302, 561),
                (343, 486),
                (367, 407),
                (380, 310),
                (394, 155),
                (1700, 155),
            ],
        )

    xs = np.unique(
        np.r_[
            np.linspace(-2350, 2350, 85),
            [
                q * 1350 + i * d
                for i in [-1, 1]
                for q in [-1, 1]
                for d in [0, 91, 170, 240, 302, 343, 367, 380, 394, 407]
            ],
        ]
    )
    # The upper crease runs the length of the doors, ending in the taillights.
    for s in [-1, 1]:
        low = edge(xs)
        high = shoulder(xs)
        car.patch(
            paint,
            [
                side(xs, np.maximum(low, high * t), s)
                for t in (
                    0,
                    0.21,
                    0.26,
                    0.30,
                    0.45,
                    0.73,
                    0.82,
                    0.87,
                    0.90,
                    0.925,
                    0.97,
                    1,
                )
            ],
        )
        for axle in [-1350, 1350]:
            xx = xs[np.abs(xs - axle) <= 394]
            arch = side(xx, edge(xx), s)
            flared = arch + [0, 13 * s, 0]
            dr = np.stack([xx - axle, 0 * xx, np.maximum(0, edge(xx) - 330)], -1)
            dr = dr / np.linalg.norm(dr, axis=1, keepdims=True)
            car.patch(
                paint,
                [
                    arch - [0, 36 * s, 0],
                    flared,
                    flared + dr * 18,
                    side(xx, edge(xx) + dr[:, 2] * 48, s) + dr * [33, 0, 0],
                ],
            )
            car.patch(recess, [arch - [0, 180 * s, 0], arch])
        car.oval(paint, (0, 875 * s, 181), (974, 31, 43), 0.36, 24)
        car.wire(
            alloy, [(-963, 900 * s, 168), (-390, 904 * s, 157), (937, 902 * s, 171)], 4
        )
        for x in (-959, 101, 1083):
            floor = 161 if x < 1000 else 207
            pts = curve(
                [
                    (x, floor),
                    (x + (-5 if x < 1000 else -116), 224),
                    (x + (-26 if x < 1000 else -78), 480),
                    (x + 5, shoulder(x) - 122),
                    (x, shoulder(x)),
                ]
            )
            if x > 1000:
                pts[:, 0] = np.interp(
                    pts[:, 1],
                    [207, 390, 540, 705, shoulder(x)],
                    [951, 961, 995, 1100, 1186],
                )
            car.wire(recess, side(pts[:, 0], pts[:, 1], s, 2), 5.4)
        for x in [-111, 910]:
            h = shoulder(x) * 0.862
            p = side(x, h, s, 4)
            car.oval(rubber, p, (100, 8, 32), 0.68)
            car.wire(
                chrome,
                curve(
                    [
                        p + [-86, 2 * s, 6],
                        p + [-57, 35 * s, 6],
                        p + [32, 36 * s, 10],
                        p + [84, 5 * s, 11],
                    ]
                ),
                12,
            )
            car.oval(chrome, p + [71, 16 * s, 10], (26, 21, 15), 0.6)
        if s == -1:
            t = arc(1605, 764, 73)
            car.wire(recess, [side(x, h, s, 3) for x, h in t], 4)
    part("Honda Accord • капот, стёкла, крыша и стойки")
    # At every station: X, height at edge of roof, half-width of roof, crown.
    stations = [
        (-2350, 699, 748, 36),
        (-2250, 736, 755, 38),
        (-1880, 797, 760, 40),
        (-1520, 838, 753, 41),
        (-1325, 852, 750, 39),
        (-1140, 987, 715, 48),
        (-835, 1207, 678, 48),
        (-574, 1342, 656, 42),
        (-390, 1383, 655, 39),
        (0, 1401, 653, 38),
        (403, 1396, 654, 37),
        (755, 1360, 657, 39),
        (934, 1301, 660, 43),
        (1130, 1220, 670, 44),
        (1405, 1092, 687, 43),
        (1740, 963, 750, 34),
        (1870, 960, 783, 29),
        (2250, 952, 786, 26),
        (2350, 929, 778, 23),
    ]
    roof = curve(stations, 6)

    def roof_at(x):
        return [np.interp(x, roof[:, 0], roof[:, i]) for i in range(1, 4)]

    def top(x, t):
        h, w, c = roof_at(x)
        return np.stack(
            np.broadcast_arrays(sweep(x, t * w), t * w, h + c * (1 - t * t)), axis=-1
        )

    for a, b, material in [
        (0, 4, paint),
        (4, 7, glass),
        (7, 12, paint),
        (12, 15, glass),
        (15, 18, paint),
    ]:
        xx = roof[a * 6 : b * 6 + 1, 0]
        car.patch(material, [top(xx, u) for u in np.linspace(-1, 1, 25)])
        if material == glass:
            for x in (xx[0], xx[-1]):
                car.wire(rubber, top(x, np.linspace(-1, 1, 33)), 10)
            for s in (-1, 1):
                car.wire(rubber, top(xx, s * 0.986), 9)
    for x in np.linspace(1030, 1640, 11):
        car.wire((88, "433935"), top(x, np.linspace(-0.9, 0.9, 19)) + [0, 0, 2], 1.6, 4)
    for s in (-1, 1):
        # Fine panel gap between the bonnet and both wings.
        car.wire(recess, top(np.linspace(-2282, -1325, 27), 0.88 * s), 4)

        # Separate curved panes with black B pillars, quarter glass, and bright trim.
        def flank(x, t, bump=0, s=s):
            sill = side(x, shoulder(x), s)
            point = sill + (top(x, s) - sill) * np.asarray(t)[..., None]
            point[..., 1] += s * (bump + 28 * t * (1 - t))
            return point

        wing_x = roof[:, 0]
        for xx in (
            np.r_[wing_x[wing_x < -1203], -1203],
            np.r_[1551, wing_x[wing_x > 1551]],
        ):
            car.patch(paint, [flank(xx, u) for u in np.linspace(0, 1, 7)])

        def window(x, t, depth=7):
            h = roof_at(x)[0] - shoulder(x)
            lower = 15 / h
            # Rounded rear quarter-light, with extra metal in the C pillar.
            upper = np.clip(
                1 - (54 + np.maximum(0, (x - 1300) * 0.083)) / h, lower + 0.01, 0.92
            )
            return flank(x, lower + (upper - lower) * t, depth)

        for a, b, m in [
            (-1203, 47, glass),
            (47, 147, recess),
            (147, 991, glass),
            (991, 1015, rubber),
            (1015, 1551, glass),
        ]:
            xx = np.linspace(a, b, max(3, int((b - a) / 26)))
            car.patch(m, [window(xx, t) for t in [0, 0.24, 0.49, 0.73, 1]])
            car.patch(paint, [flank(xx, 0), window(xx, 0)])
            car.patch(paint, [window(xx, 1), flank(xx, 1)])
        for t in [0, 1]:
            line = window(np.linspace(-1203, 1551, 77), t, 11)
            car.wire(rubber, line, 15)
            car.wire(chrome, line + [0, 12 * s, 0], 10)
        for x in [-1203, 1551]:
            car.wire(chrome, [window(x, t, 11) for t in (0, 1)], 8)
        part("Honda Accord • зеркала и повторители")
        car.wire(recess, [(-915, 851 * s, 852), (-877, 956 * s, 878)], 38)
        car.oval(recess, (-873, 988 * s, 911), (98, 126, 56), 0.78)
        car.oval(paint, (-880, 990 * s, 932), (96, 124, 44), 0.76)
        car.oval((86, "90a7b3"), (-786, 1000 * s, 918), (14, 97, 37), 0.7)
        car.wire(
            lens,
            [(-916, 1100 * s, 912), (-884, 1111 * s, 912), (-832, 1102 * s, 912)],
            6,
        )
        part("Honda Accord • капот, стёкла, крыша и стойки")
    for x in [-760, 0]:
        car.wire(
            rubber,
            top(-1290, np.linspace(x / 840, (x + 710) / 840, 18)) + [0, 0, 8],
            7,
            5,
        )
    part("Honda Accord • салон")
    seat = (88, "302e30")
    car.oval(rubber, (-984, 0, 778), (356, 785, 84), 0.5, 26)
    car.oval(rubber, (1280, 0, 826), (415, 794, 96), 0.55, 26)
    car.oval(recess, (0, 0, 387), (1340, 798, 94), 0.25, 24)
    car.oval(rubber, (-678, 0, 1281), (46, 122, 41), 0.45)
    car.wire(recess, [(-678, 0, 1290), (-642, 0, 1340)], 12)
    for s in (-1, 1):
        car.oval(seat, (-122, s * 388, 789), (95, 270, 287), 0.51)
        car.oval(seat, (-70, s * 392, 1166), (93, 157, 110), 0.66)
        car.oval(seat, (944, s * 389, 725), (113, 362, 239), 0.47)
        car.oval(seat, (954, s * 398, 1027), (93, 142, 83), 0.54)
        for x, z in [(-83, 1069), (935, 956)]:
            for y in [-71, 71]:
                car.wire(alloy, [(x, y + 390 * s, z - 72), (x, y + 390 * s, z + 55)], 8)
    car.wire(
        rubber,
        [(-647 + 0.32 * z, y - 357, 839 + z) for y, z in arc(0, 0, 166)[:-1]],
        20,
        9,
        True,
    )
    car.wire(rubber, [(-644, -511, 836), (-652, -357, 830), (-644, -206, 836)], 23)
    car.oval(rubber, (-681, -357, 821), (81, 77, 67), 0.56)
    wheels(car, part)
    fascias(car, part, side, top, sweep)


def wheels(car, part):
    part("Honda Accord • шины и дисковые тормоза")
    for x in [-1350, 1350]:
        for s in [-1, 1]:

            def rim(r, y, t, x=x, s=s):
                return np.stack(
                    np.broadcast_arrays(x + r * np.cos(t), y * s, 329 + r * np.sin(t)),
                    axis=-1,
                )

            def lathe(m, profile, n=48):
                t = np.linspace(0, tau, n + 1)
                car.patch(m, [rim(r, y, t) for r, y in profile])

            lathe(
                tyre,
                [
                    (211, 883),
                    (223, 890),
                    (249, 897),
                    (286, 893),
                    (306, 882),
                    (324, 859),
                    (329, 840),
                    (329, 682),
                    (320, 652),
                    (286, 637),
                    (201, 635),
                    (198, 839),
                    (211, 883),
                ],
                64,
            )
            for y in [709, 760, 810]:
                lathe(recess, [(329.7, y - 4), (329.7, y + 4)])
            for radius, depth in [(240, 897), (271, 896), (293, 892)]:
                lathe((87, "333337"), [(radius - 2, depth), (radius + 2, depth)])
            # Angled cuts across the tread shoulder.
            for t in np.linspace(0, tau, 49)[:-1]:
                car.patch(
                    recess,
                    [
                        [
                            rim(r, y, t + a + dt)
                            for r, y, a in [
                                (329.8, 792, 0.025),
                                (329.9, 840, 0),
                                (325, 859, -0.01),
                                (307, 882, -0.03),
                            ]
                        ]
                        for dt in [0, 0.013]
                    ],
                )
            lathe(recess, [(207, 878), (196, 771), (0, 766)])
            lathe(
                alloy,
                [
                    (224, 885),
                    (224, 897),
                    (217, 904),
                    (203, 902),
                    (201, 890),
                    (208, 879),
                ],
            )
            lathe((86, "64616a"), [(169, 831), (163, 844), (55, 844), (55, 826)])
            lathe((88, "514948"), [(156, 845), (152, 845)])
            car.oval((86, "746e63"), (x + 121, 852 * s, 339), (42, 23, 84), 0.55, 10, 5)
            lathe(chrome, [(73, 864), (63, 889), (34, 905), (30, 905), (0, 907)], 24)
            for j in range(5):
                a = tau * j / 5 + 0.32
                car.oval(recess, rim(46, 898, a), (11, 4, 11), sides=8, rows=4)
                car.oval(chrome, rim(46, 902, a), (7, 5, 7), 0.49, 6, 4)
                for d in (-1, 1):
                    # Ten spokes branching in pairs, each with a folded polished face.
                    car.patch(
                        chrome,
                        [
                            [
                                rim(r, y + dy, a + d * offset + width / r)
                                for width, dy in [
                                    (-18, -31),
                                    (-16, 0),
                                    (0, 4),
                                    (16, 0),
                                    (18, -31),
                                ]
                            ]
                            for r, y, offset in [
                                (49, 889, 0.45),
                                (100, 913, 0.295),
                                (167, 915, 0.184),
                                (211, 900, 0.159),
                            ]
                        ],
                    )
            for yy in (-11, 11):
                car.wire(
                    recess,
                    [(x + yy, 909 * s, 316), (x + yy * 1.17, 909 * s, 342)],
                    3,
                    4,
                )
            car.wire(recess, [(x - 11, 909 * s, 328), (x + 11, 909 * s, 328)], 3, 4)


def fascias(car, part, side, top, sweep):
    # Curved apron at either end. Project the trim onto the same surface.
    part("Honda Accord • бамперы и крышка багажника")

    def front(y, h, extra=0):
        x = sweep(-2350, y) - extra
        return np.stack(np.broadcast_arrays(x, y, h), -1)

    def back(y, h, extra=0):
        x = sweep(2350, y) + extra
        return np.stack(np.broadcast_arrays(x, y, h), -1)

    for s, cap, w, z in [(-1, front, 763, 699), (1, back, 779, 929)]:
        u = np.linspace(-1, 1, 39)
        car.patch(
            paint,
            [
                cap(u * w, h, d)
                for h, d in [
                    (155, -11),
                    (171, 2),
                    (198, 10),
                    (220, 0),
                    (372, 1),
                    (444, 4),
                    (468, -1),
                    (532, 0),
                    (z, 0),
                ]
            ],
        )
        car.patch(paint, [cap(u * w, z), top(2350 * s, u)])
        for k in (-1, 1):
            h = np.array([155, 190, 218, 285, 399, 512, 588, 656, z])
            ends = cap(k * w, h)
            rail = side(2350 * s, h, k)
            car.patch(paint, [ends, ends * 0.6 + rail * 0.4 + [20 * s, 6 * k, 0], rail])

    # Each row of a wraparound light/grille is given by the centre line
    # and taper of its lower and upper edges.
    def ribbon(mat, cap, s, points, depth):
        car.patch(
            mat,
            [
                [
                    cap(s * y, a + (b - a) * t, depth + boost)
                    for y, a, b, boost in points
                ]
                for t in [0, 0.35, 0.72, 1]
            ],
        )

    def crest(cap, h, w, d):
        def wire(p, thick):
            car.wire(chrome, [cap(y * w, h + z * w, d) for y, z in p], w * thick)

        wire(
            curve(
                [
                    (-0.48, 0.29),
                    (-0.4, 0.37),
                    (0, 0.39),
                    (0.4, 0.37),
                    (0.48, 0.29),
                    (0.42, -0.28),
                    (0.35, -0.34),
                    (0, -0.36),
                    (-0.35, -0.34),
                    (-0.42, -0.28),
                    (-0.48, 0.29),
                ],
                3,
            ),
            0.038,
        )
        for s in (-1, 1):
            wire(
                [
                    (s * 0.27, 0.32),
                    (s * 0.194, 0.04),
                    (s * 0.183, -0.09),
                    (s * 0.20, -0.32),
                ],
                0.059,
            )
        wire([(-0.18, -0.035), (0, -0.02), (0.18, -0.035)], 0.059)

    part("Honda Accord • решётка и линзы фар")
    # Pentagonal split grille, a satin top rail and two bright blades.
    for s in (-1, 1):
        ribbon(
            recess,
            front,
            s,
            [
                (0, 434, 712, 0),
                (286, 489, 711, 1),
                (357, 510, 707, 1),
                (448, 696, 705, 1),
            ],
            17,
        )
        for p, r in [
            ([(0, 433), (89, 441), (282, 482), (358, 507), (451, 707)], 14),
            ([(0, 710), (300, 708), (449, 704)], 13),
            ([(0, 535), (201, 549), (382, 566)], 10),
            ([(0, 625), (260, 629), (419, 642)], 11),
        ]:
            car.wire(chrome, [front(y * s, h, 39) for y, h in p], r)
        ribbon(
            recess,
            front,
            s,
            [
                (0, 195, 370, 0),
                (384, 199, 356, 0),
                (454, 208, 355, 0),
                (393, 357, 370, 0),
            ],
            18,
        )
        for i in range(4):
            car.wire(
                (88, "222326"),
                [front(s * y, 222 + 36 * i, 26) for y in (0, 178, 368, 415)],
                6,
                5,
            )
        car.wire(
            paint,
            [
                front(s * y, h, 27)
                for y, h in [(0, 162), (434, 177), (664, 190), (762, 192)]
            ],
            18,
        )
        ribbon(
            recess,
            front,
            s,
            [
                (481, 222, 337, 0),
                (514, 219, 362, 0),
                (668, 222, 366, 0),
                (733, 225, 370, 0),
                (750, 256, 355, 0),
            ],
            18,
        )

        def lamp(center, height, r, depth, s=s):
            for m, ratio, d in [
                (chrome, 1, 0),
                (recess, 0.81, 4),
                (lens, 0.63, 9),
                ((89, "f6f7ee"), 0.34, 13),
            ]:
                car.oval(
                    m,
                    front(s * center, height, depth + d),
                    (12, r * ratio, r * ratio),
                    sides=16,
                    rows=6,
                )

        lamp(624, 292, 52, 36)
        ribbon(
            (89, "35414b"),
            front,
            s,
            [
                (381, 530, 584, 0),
                (439, 535, 704, 0),
                (567, 559, 719, 1),
                (725, 604, 731, 1),
                (775, 637, 709, 3),
            ],
            21,
        )
        lamp(489, 615, 62, 43)
        lamp(620, 652, 54, 46)
        for p in [
            [(388, 526), (492, 540), (640, 571), (768, 617)],
            [(442, 702), (545, 715), (671, 725), (774, 725)],
        ]:
            car.wire(lens, [front(s * y, h, 45) for y, h in p], 8)
        for j in range(5):
            car.wire(lens, [front(s * (695 + j * 15), h, 38) for h in [642, 696]], 4)
        car.patch(
            lens,
            [
                [
                    front(768 * s, h, 30),
                    (-2102, 843 * s, h + 23),
                    (-1990, 871 * s, h + 37),
                    (-1864, 900 * s, 747),
                ]
                for h in (610, 715)
            ],
        )
    car.oval(recess, front(0, 594, 48), (16, 81, 75), 0.7, 16)
    crest(front, 590, 129, 73)
    car.oval(rubber, front(0, 347, 34), (14, 236, 76), 0.24)
    lettering(car, front, "ACCORD", 0, 347, 44, 52, alloy)

    part("Honda Accord • фонари, спойлер и два патрубка")
    for s in (-1, 1):
        car.wire(
            recess,
            [
                back(s * y, z, 12)
                for y, z in [(0, 483), (366, 483), (445, 500), (493, 595), (514, 819)]
            ],
            8,
        )
        ribbon(
            recess,
            back,
            s,
            [
                (0, 504, 798, 0),
                (270, 509, 799, 0),
                (336, 586, 804, 0),
                (373, 786, 804, 0),
            ],
            11,
        )
        ribbon(
            (89, "84081c"),
            back,
            s,
            [
                (332, 597, 789, 0),
                (497, 602, 799, 0),
                (683, 643, 804, 0),
                (797, 692, 795, 0),
            ],
            17,
        )
        ribbon(
            red,
            back,
            s,
            [
                (352, 619, 777, 0),
                (490, 620, 783, 0),
                (655, 653, 797, 0),
                (790, 687, 783, 0),
            ],
            26,
        )
        ribbon(lens, back, s, [(541, 650, 779, 0), (636, 665, 782, 0)], 39)
        for h in [667, 697, 727, 757]:
            car.wire((89, "f74443"), [back(s * y, h, 39) for y in (380, 452, 484)], 6)
        car.wire(recess, [back(509 * s, h, 44) for h in (609, 799)], 7)
        car.patch(
            red,
            [
                [back(782 * s, h, 24), (2078, 897 * s, h - 12), (1856, 914 * s, 716)]
                for h in (675, 788)
            ],
        )
        car.wire(chrome, [back(y * s, 814, 27) for y in [0, 166, 337, 456, 634]], 9)
        car.wire(red, [back(s * y, 266, 25) for y in (493, 560, 681)], 15)
        car.oval(recess, back(569 * s, 173, 9), (54, 99, 53), 0.53)
        angle = np.linspace(0, tau, 25)

        def exhaust(r, d, s=s, angle=angle):
            return np.stack(
                np.broadcast_arrays(
                    2294 + d, 570 * s + r * np.cos(angle), 156 + r * np.sin(angle)
                ),
                axis=-1,
            )

        car.patch(
            chrome,
            [exhaust(47, -130), exhaust(48, 56), exhaust(40, 56), exhaust(40, 42)],
        )
        car.patch(recess, [exhaust(40, 42), exhaust(0, 42)])
    car.oval(paint, (2316, 0, 939), (71, 750, 27), 0.43, 36)
    crest(back, 877, 91, 24)
    car.oval((88, "f6f6ed"), back(0, 688, 31), (13, 261, 64), 0.25, 24)
    lettering(car, back, "O554KC", -73, 688, 73, 53, recess, reverse=True)
    lettering(car, back, "124", 182, 693, 54, 53, recess, reverse=True)
    car.wire(recess, [back(110, h, 51) for h in [631, 748]], 4)
    for i, c in enumerate(["f3f5fc", "263c81", "cc122b"]):
        car.wire((88, c), [back(y, 651 - i * 7, 52) for y in (235, 170)], 4, 4)
    lettering(car, back, "ACCORD", 551, 852, 29, 28, chrome, reverse=True)


def lettering(car, cap, text, y, h, size, depth, mat, reverse=False):
    letters = {
        "A": [[(0, 0), (0.5, 1), (1, 0)], [(0.25, 0.4), (0.75, 0.4)]],
        "C": [[(1, 0.94), (0.3, 1), (0, 0.8), (0, 0.16), (0.3, 0), (1, 0.05)]],
        "O": [
            [
                (0.71, 0),
                (0.27, 0),
                (0, 0.21),
                (0, 0.79),
                (0.28, 1),
                (0.72, 1),
                (1, 0.8),
                (1, 0.21),
                (0.71, 0),
            ]
        ],
        "R": [
            [(0, 0), (0, 1), (0.8, 1), (1, 0.84), (1, 0.59), (0.75, 0.47), (0, 0.47)],
            [(0.45, 0.47), (1, 0)],
        ],
        "D": [[(0, 0), (0, 1), (0.72, 1), (1, 0.75), (1, 0.23), (0.72, 0), (0, 0)]],
        "K": [[(0, 0), (0, 1)], [(1, 1), (0, 0.48), (1, 0)]],
        "1": [[(0, 0.7), (0.6, 1), (0.6, 0)]],
        "2": [[(0, 0.82), (0.26, 1), (0.83, 1), (1, 0.68), (0, 0), (1, 0)]],
        "4": [[(0.83, 0), (0.83, 1), (0, 0.31), (1, 0.31)]],
        "5": [
            [
                (1, 1),
                (0, 1),
                (0, 0.5),
                (0.74, 0.5),
                (1, 0.35),
                (0.94, 0.12),
                (0.72, 0),
                (0, 0.06),
            ]
        ],
    }
    for i, letter in enumerate(text):
        for stroke in letters[letter]:
            car.wire(
                mat,
                [
                    cap(
                        y
                        + (1 if reverse else -1)
                        * size
                        * (0.84 * (i - (len(text) - 1) * 0.5) + 0.57 * (u - 0.5)),
                        h + size * (v - 0.5),
                        depth,
                    )
                    for u, v in stroke
                ],
                size * 0.075,
                5,
            )
