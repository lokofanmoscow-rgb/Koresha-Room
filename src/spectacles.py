"""One wraparound frame shared by the linked Blender objects and WebGL instances."""

from math import pi
from random import Random

import numpy as np

from miniature import Model, curve


def layout():
    # Both ranks stand on the existing bottom board. As the rims touch,
    # offset each new pair slightly to follow the rake of the acetate.
    rng = Random(213)
    stacks = [
        (2.793, (13, 14, 11, 13, 12, 14, 15, 13, 12, 14)),
        (2.650, (9, 6, 8, 10, 9, 6, 8, 7, 9, 8)),
    ]
    return [
        (
            depth - 0.0012 * level + rng.uniform(-0.001, 0.001),
            -1.23 + (column - 4.5) * 0.162 + rng.uniform(-0.003, 0.003),
            0.145 + 0.0197 + 0.0382 * level,
            rng.uniform(-0.054, 0.054),
        )
        for depth, heights in stacks
        for column, height in enumerate(heights)
        for level in range(height)
    ]


def doors(box, rod, soft, gold, yc):
    for side, k in [(-1, 93), (1, 95)]:
        knob = yc + 0.095 * side
        box("6a3e24", 2.596, yc + 0.406 * side, 0.441, 0.067, 0.803, 0.592, k, 0.06)
        rod(gold, (2.568, knob, 0.493), (2.538, knob, 0.493), 0.009, k + 1)
        soft(gold, 2.54, knob, 0.493, 0.05, 0.04, 0.04, k + 1, 1, m=14)


def build(grid):
    # Local X goes to the viewer's right. Curve the front around the temples.
    m = Model(grid, (0, 0, 0), -pi / 2, 0.001)
    acetate = (97, "ff73b9")
    edge = (97, "b42062")
    rose = (97, "f74196")
    lens = (98, "ff92c4")
    metal = (99, "ffdab8")

    def loop(p):
        return curve([p[-1], *p, p[0], p[1]], 3)[3:-3]

    outer = loop(
        [
            (5, 10),
            (14, 15),
            (35, 18.3),
            (58, 18.3),
            (69, 16),
            (72, 9),
            (71, -4),
            (67, -12),
            (57, -16.5),
            (40, -19.3),
            (23, -18),
            (14, -14),
            (9, -6),
            (5, 1),
        ]
    )
    inner = loop(
        [
            (11, 7),
            (17, 11),
            (36, 14.4),
            (51, 14.6),
            (58, 12),
            (60, 6),
            (59, -4),
            (56, -10),
            (49, -13.6),
            (38, -15.6),
            (24, -14.5),
            (17, -11.2),
            (13, -5),
            (11, 0.6),
        ]
    )

    def depth(x, z):
        return 0.0028 * x * x + 0.003 * z * z - 0.072 * z

    for side in (-1, 1):

        def rim(t, y):
            x, z = (outer * (1 - t) + inner * t).T
            return np.stack((side * x, depth(x, z) + y, z), axis=-1)[::-side]

        # Rolled outer edge, slightly recessed glossy fascia, lens seat and back.
        for mat, sections in [
            (rose, [(0.09, 4.7), (0, 3.8), (0, 1.1)]),
            (
                acetate,
                [(0, 1.1), (0.1, 0.21), (0.25, 0), (0.77, 0), (0.93, 0.37), (1, 1.22)],
            ),
            (edge, [(1, 1.22), (1, 3.6), (0.9, 4.55)]),
            (rose, [(0.9, 4.55), (0.09, 4.7)]),
        ]:
            m.patch(mat, [rim(*p) for p in sections])

        def glass(t):
            x, z = (inner * t + np.array([35, 0]) * (1 - t)).T
            return np.stack(
                (side * x, depth(x, z) + 2.32 + 0.0022 * (x - 35) ** 2, z), axis=-1
            )[::-side]

        m.patch(lens, [glass(t) for t in (1.01, 0.74, 0.5, 0.25, 0.001)])
        # Translucent swept temples, wide at the hinge with a curved ear hook.
        sections = curve(
            [
                (17.1, 66.8, 5.1, 7.8),
                (26, 67, 5.1, 8),
                (53, 67.1, 5, 7.4),
                (64, 67, 5.4, 6.6),
                (75, 66.5, 6.9, 4.5),
                (98, 64.5, 7.6, 3.1),
                (111, 62, 4.7, 3.1),
                (122, 60, -4, 3.5),
                (128, 58, -14.3, 4.2),
                (130.5, 57.5, -16.7, 2.5),
                (131, 57.6, -17, 0.3),
            ],
            2,
        )
        shape = [
            (-1.5, 0.87),
            (-0.95, 1),
            (0.9, 1),
            (1.6, 0.85),
            (1.6, -0.84),
            (0.97, -1),
            (-0.95, -1),
            (-1.5, -0.87),
            (-1.5, 0.87),
        ]
        m.patch(
            acetate,
            [
                [(side * (x + a), y, z + h * b) for a, b in shape[::side]]
                for y, x, z, h in sections
            ],
        )
        m.wire(rose, [(side * (x + 0.48), y, z + h) for y, x, z, h in sections], 0.6, 5)
        m.oval(rose, (side * 9.3, 5.2, -2.4), (2.8, 3.5, 5.4), 0.8, 10, 5)
        # Embedded hinge, pin and the two small rivets visible through the frame.
        m.oval(metal, (side * 64.8, 17, 5.8), (1.05, 3.5, 2.28), 0.3, 8, 4)
        m.wire(metal, [(side * 65, 18, 3), (side * 65, 18, 9)], 1.26, 7)
        for z in (4.38, 7.65):
            m.oval(
                metal, (side * 66.15, depth(66.15, z), z), (0.88, 0.52, 0.86), 1, 8, 4
            )
    # Continuous saddle bridge with a radiused lip.
    shape = [
        (-1, 0.68),
        (-0.84, 0.93),
        (-0.46, 1),
        (0.62, 1),
        (1, 0.74),
        (1, -0.72),
        (0.68, -1),
        (-0.5, -1),
        (-0.86, -0.94),
        (-1, -0.68),
        (-1, 0.68),
    ]

    def bridge(x, a, b):
        q = (x / 8) ** 2
        z = 6.2 - 1.42 * q + b * (4.48 + 2.36 * q)
        return x, depth(x, z) + 2.41 + 2.41 * a, z

    m.patch(
        acetate,
        [[bridge(x, a, b) for a, b in shape] for x in np.linspace(-8.1, 8.1, 13)],
    )
