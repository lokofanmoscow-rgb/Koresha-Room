"""Still life on the far side of the round table. Dimensions in millimetres."""

from math import pi, tau

import numpy as np

from miniature import Model, arc, curve


def build(part, grid):
    part("Нож • клинок")
    m = Model(grid, (0.18, 0.022, 0.802), pi - 0.215, 0.001)
    steel = (90, "d7dce0")
    nickel = (90, "f3e7d4")
    bronze = (90, "dba15d")
    # Sections measured along the spine. The tip rests on the table.
    x, edge, spine, thick = curve(
        [
            (-175, 8, 8.15, 0.12),
            (-159, -2, 10.4, 0.55),
            (-132, -13, 13.2, 0.88),
            (-102, -20, 15, 1.12),
            (-56, -24.3, 16.3, 1.42),
            (-9, -25.5, 17, 1.68),
            (16, -26, 17.1, 1.84),
            (25, -26, 17.1, 1.94),
        ],
        7,
    ).T
    center = 0.36 + (x + 175) * 0.047

    def line(v, t):
        return np.stack((x, edge + v * (spine - edge), center + t * thick), axis=-1)

    for sign in (-1, 1):
        for mat, sections in [
            (nickel, [(0, 0), (0.032, 0.15)]),
            (steel, [(0.032, 0.15), (0.22, 0.62), (0.36, 0.8)]),
            ((90, "bcc5ca"), [(0.36, 0.8), (0.61, 0.936), (0.94, 1), (0.98, 0.98)]),
            (nickel, [(0.98, 0.98), (1, 0.78), (1, 0)]),
        ]:
            m.patch(mat, [line(v, sign * t) for v, t in sections[::sign]])
    # Heel and bolster transition.
    heel = curve(
        [(25, -26, 10), (25, -19, 10), (25.6, -12, 10), (28, -10, 10), (33, -10, 10)]
    )
    m.wire(steel, heel, 1.13)
    # A small recessed maker's mark near the spine.
    for size in [4.1, 2.4]:
        m.wire(
            (90, "707983"),
            [
                (8 + a, 6 + b, 10.92 + 0.047 * a)
                for a, b in [(0, size), (size, 0), (0, -size), (-size, 0)]
            ],
            0.34,
            6,
            True,
        )
    part("Нож • орех, больстер и заклёпки")

    def grip(mat, profile, power=0.62):
        sec = curve(profile, 4)
        angles = np.linspace(0, tau, 49)

        def exp(n):
            return np.sign(n) * np.abs(n) ** power

        def row(x, y, w, h):
            return np.stack(
                [
                    np.full_like(angles, x),
                    y + w * exp(np.cos(angles)),
                    11.52 + h * exp(np.sin(angles)),
                ],
                axis=1,
            )

        p = np.array([row(*s) for s in sec])
        m.patch(mat, p)
        for end in (0, -1):
            m.patch(
                mat,
                [
                    p[end],
                    np.broadcast_to([sec[end, 0], sec[end, 1], 11.52], p[end].shape),
                ],
            )

    grip(
        steel,
        [
            (24.6, 3.55, 13.45, 2),
            (26, 3.35, 13.8, 5.6),
            (30, 2.6, 14.4, 9.5),
            (35, 2.9, 14.1, 10.53),
            (40, 3.5, 13.62, 10.53),
        ],
    )
    grip(bronze, [(39.9, 3.5, 13.69, 10.6), (41.7, 3.5, 13.69, 10.6)])
    grip(
        (91, "824022"),
        [
            (41.6, 3.5, 13.62, 10.45),
            (50, 4, 13.1, 10.1),
            (68, 4.32, 12.4, 9.83),
            (97, 3.82, 13.88, 10.68),
            (124, 3.16, 14.2, 11.38),
            (142, 2, 14.12, 11.28),
            (154, 0.71, 15.1, 10.82),
            (161, -0.63, 16.1, 10.11),
        ],
    )
    grip(bronze, [(161, -0.63, 16.2, 10.24), (162.6, -0.63, 16.32, 10.21)])
    grip(
        steel,
        [
            (162.6, -0.63, 16.24, 10.16),
            (165, -0.7, 16.3, 10.1),
            (169, -0.91, 15.1, 8.7),
            (171, -1, 12.7, 5.4),
            (171.6, -1, 8.64, 0.25),
        ],
    )
    for cx, cy, z in ((56, 4.2, 21.58), (101, 3.75, 22.43), (145, 1.8, 22.8)):
        m.oval((90, "3b241b"), (cx, cy, z - 0.54), (4, 4, 0.86), 1, 24)
        m.oval(bronze, (cx, cy, z - 0.17), (3.56, 3.56, 0.74), 1, 24)
        m.wire(
            nickel, [(a, b, z + 0.51) for a, b in arc(cx, cy, 2.73, segments=22)], 0.31
        )
        m.oval(steel, (cx, cy, z + 0.55), (1.54, 1.54, 0.22), 1)
    part("Записка • На случай окончания СВО")
    # Leave space for the paper between the handle and the brass inlay.
    paper = Model(grid, (0.139, 0.133, 0.8031), pi + 0.084, 0.001)
    a, b = np.meshgrid(np.linspace(-1, 1, 29), np.linspace(-1, 1, 21))
    # Curl up one corner and gently bow the opposite edge.
    h = (
        0.36 * np.sin(5 * b + 2 * a)
        + 1.4 * a**6
        + 6.1 * np.maximum(0, (a - b - 1.42) / 0.58) ** 2
    )
    paper.patch((92, "fff7dd"), np.stack([76 * a, 47.5 * b, h], axis=2))
