"""Three slightly bowed strips of painter's tape, seen from either side."""

import numpy as np


def tape(grid, inside):
    # Offset the ribbon over each moulding instead of burying it in the wall.
    profile = (
        [(0, 0.023), (0.099, 0.023), (0.112, 0.004)]
        if inside
        else [
            (0, 0.096),
            (0.18, 0.096),
            (0.195, 0.106),
            (0.21, 0.106),
            (0.222, 0.079),
            (0.76, 0.079),
            (0.77, 0.098),
            (0.85, 0.098),
            (0.856, 0.106),
            (0.87, 0.106),
            (0.877, 0.004),
        ]
    )
    base = 0 if inside else -1.36
    for side in (-1, 1):
        height = 2.26 + (0.125 if side == 1 else 0.069)
        levels = np.unique(
            np.r_[np.linspace(0.006, height, 103), [p[0] for p in profile]]
        )
        w, z = np.meshgrid(np.linspace(-0.018, 0.018, 4), levels)
        x = base + 0.578 * side + 0.011 * np.sin(z * 6.3 + side) + 0.008 * np.sin(3 * z)
        d = np.interp(z, *zip(*profile)) + 0.0007 * np.cos(w * 137 + z * 18)
        y = d if inside else 2.95 - d
        p = np.stack([x + w, y, z], axis=2)
        grid("1876ab" if inside else "279df0", p[:, ::-1] if inside else p, 51)
    x, w = np.meshgrid(np.linspace(-0.765, 0.807, 91), np.linspace(-0.017, 0.017, 4))
    z = 2.26 + w - 0.009 * np.sin(6 * x) + 0.002 * np.cos(13 * x)
    y = (0.007 if inside else 2.943) + 0.0006 * np.sin(x * 70 + w * 42)
    p = np.stack([base + x, y, z], axis=2)
    grid("1a75a2" if inside else "2ca0ee", p[:, ::-1] if inside else p, 51)
