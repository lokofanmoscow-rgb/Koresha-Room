"""A short-sleeve away shirt laid across the round table, back facing up."""

from math import sin, cos, pi

import numpy as np


def build_jersey(part, grid, table_y):
    angle = 0.59
    right = np.array([cos(angle), sin(angle), 0])
    out = np.array([sin(angle), -cos(angle), 0])
    white, green, red = "efe9df", "17492f", "b62132"

    def drape(x, y, lift=0):
        """Bend each lengthwise strip at its intersection with the circular lip."""
        x, y = np.broadcast_arrays(x, y)
        distance = 0.346 + y
        start = np.sqrt(0.755**2 - x**2)
        past = distance - start
        bend = np.clip(past / 0.043, 0, pi / 2)
        fall = np.maximum(0, past - 0.043 * pi / 2)
        # Diagonal creases from the underarms and longitudinal folds under gravity.
        warp = x + 0.012 * np.sin(10 * y + 7 * x) + 0.008 * np.sin(17 * x - 5 * y)
        side = np.clip((abs(x) - 0.098) / 0.16, 0, 1)
        wave = (
            np.sin(64 * warp + 1.6)
            + 0.52 * np.sin(133 * warp)
            + 0.21 * np.cos(223 * warp - 7 * y)
        )
        ridges = (
            0.010
            * np.exp(-(((y - 0.297 + (0.26 - abs(x)) * 0.66) / 0.021) ** 2))
            * side
        )
        folds = (
            (0.003 + 0.009 * side)
            * (0.64 + 0.36 * np.cos(17 * y + 8 * x))
            * (1 + wave * 0.5)
        )
        folds += ridges + 0.0013 * np.sin(43 * y + 27 * x) * np.sin(x * 11)
        folds += np.minimum(1, fall * 5) * (
            0.004 * wave + 0.007 * np.cos(21 * x + 13 * y)
        )
        # A small rolled edge and a hem that hangs freely below the table.
        # Clearance over the raised wood bead above the brass trim.
        bead = 0.008 * np.exp(-(((past - 0.025) / 0.034) ** 2))
        radius = 0.043 + folds + lift + bead
        d = np.minimum(distance, start) + radius * np.sin(bend) + 0.014 * fall
        z = 0.767 + radius * np.cos(bend) - fall
        x = x + 0.005 * np.sin(17 * x + 12 * y) * np.minimum(1, fall * 8)
        return (
            x[..., None] * right
            + d[..., None] * out
            + np.stack([0 * z, table_y + 0 * z, z], axis=-1)
        )

    def cloth(color, x, y, lift=0, printed=False, edge=False):
        x, y = np.broadcast_arrays(x, y)
        uv = np.stack([x / 0.56 + 0.5, 1 - y / 0.84], axis=-1) if printed else None
        p = drape(x, y, lift)
        # The pattern is drafted from the collar down, clockwise viewed from above.
        if x[0, -1] >= x[0, 0]:
            p = p[::-1]
            if printed:
                uv = uv[::-1]
        grid(color, p, 49 if printed else 50, uv)
        if edge:
            under = drape(x, y, lift - 0.0032)
            if x[0, -1] >= x[0, 0]:
                under = under[::-1]
            grid(color, under[::-1], 50)
            for a, b in [(p, under), (np.swapaxes(p, 0, 1), np.swapaxes(under, 0, 1))]:
                for j in (0, -1):
                    grid(color, np.stack([a[j], b[j]]), 50)

    def neck(x):
        return (
            0.011
            + 0.032 * np.sqrt(np.maximum(0, 1 - (x / 0.106) ** 2))
            + 0.205 * np.maximum(abs(x) - 0.106, 0)
        )

    def width(t):
        return (
            0.262
            - 0.012 * np.sin(pi * t)
            + 0.004 * np.sin(9 * t)
            - 0.025 * np.exp(-t * 16)
        )

    # Body and cuffs use the same deformation at every stitched join.
    part("Локомотив • спинка • КОРЕШ")
    u, t = np.meshgrid(np.linspace(-1, 1, 93), np.linspace(0, 1, 133))

    def body(u, t):
        x = u * width(t)
        y = (
            neck(u * width(0)) * (1 - t)
            + (0.813 + 0.010 * np.sin(x * 18 + 0.76) + 0.002 * np.cos(x * 36)) * t
        )
        return x, y

    x, y = body(u, t)
    cloth(white, x, y, printed=True, edge=True)

    def seam(x, y, color="d0c6b7", lift=0.0011):
        # Topstitching ridges along the sides and hem.
        dx, dy = np.gradient(x), np.gradient(y)
        inv = 0.0009 / np.maximum(np.hypot(dx, dy), 0.00001)
        a = np.array([[1.0], [0.0], [-1.0]])
        grid(
            color,
            drape(x - a * dy * inv, y + a * dx * inv, lift * (1 - a * a * 0.9)),
            50,
        )

    part("Локомотив • двойной подгиб")
    for t0 in [0.973, 0.982, 0.998]:
        seam(*body(u[0], t0))
    for sign in (-1, 1):
        seam(*body(sign * 0.986, t[:, 0]))
        part("Локомотив • рукав")

        def sleeve(s, v):
            inner_x, inner_y = body(sign, v * 0.333333)
            outer_x = sign * (0.461 - 0.10 * v + 0.006 * np.sin(pi * v))
            outer_y = 0.188 + 0.139 * v - 0.006 * np.sin(2 * pi * v)
            x = inner_x * (1 - s) + outer_x * s
            y = (
                inner_y * (1 - s)
                + outer_y * s
                - 0.009 * np.sin(s * pi) * np.cos(v * pi)
            )
            z = (
                0.004 * np.sin(s * pi) * (1 + np.cos(21 * v + 2 * s))
                + 0.0024 * np.sin(v * 9 + s * 4) ** 2 * s
            )
            return x, y, z

        for start, end, c in [(0, 0.865, white), (0.865, 1, green)]:
            s, v = np.meshgrid(
                np.linspace(start, end, 33 if c == white else 8), np.linspace(0, 1, 45)
            )
            cloth(c, *sleeve(s, v), edge=True)
        for t0, c in [(0, "c5bbae"), (0.862, "c3bbac"), (0.962, "376246")]:
            x, y, z = sleeve(t0, v[:, 0])
            seam(x, y, c, z + 0.0017)

    part("Локомотив • красный воротник")
    u, v = np.meshgrid(np.linspace(-1, 1, 63), np.linspace(0, 1, 14))
    x = (0.092 + 0.015 * v) * u
    y = neck(0.106 * u) * v + (1 - v) * (-0.014 + 0.005 * np.cos(pi * u))
    cloth(red, x, y, 0.002 + 0.006 * np.sin(pi * v), edge=True)
    seam(x[-1], y[-1], "961a22", 0.0035)
