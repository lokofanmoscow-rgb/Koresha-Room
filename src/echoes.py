"""Only physical furnishings cross over. Never import room texture layers."""

import numpy as np

FURNITURE = (
    "Дубовый стол",
    "Кожаный диван",
    "Книжные полки",
    "Проигрыватель",
    "Берёзовый стеллаж",
    "Шкаф •",
    "Кровать •",
    "Кондиционер •",
    "Рабочий стол •",
    "Монитор •",
    "Системный блок",
    "Клавиатура и мышь",
    "Рабочее кресло •",
    "Торшер",
)

# Name, west/south perimeter, centre along that wall, local door offset.
ROOMS = [
    ("room", "S", -15, -1.55),
    ("valera", "S", 20, 1.55),
    ("damir", "W", 6, 1.45),
    ("slava", "W", 17, -1.65),
    ("sergey", "W", 27, 1.45),
    ("kirill", "W", 43, -1.35),
]


def build(groups, surface, grid, box, pose, block, lights, height, out):
    # Split the outer wallpaper only at real openings. The old tape and
    # window keep their special collision rules in moveInMaze.
    pose("Периметр")
    for side in ("W", "S"):

        def edge(t):
            return (-24, t) if side == "W" else (-t, 0)

        start = 0 if side == "W" else -24
        stop = 52.8 if side == "W" else 24
        doors = sorted(
            (c if side == "W" else -c) + d for _, s, c, d in ROOMS if s == side
        )
        for t in doors + [stop + 0.73]:
            surface("e0d487", edge(start), edge(t - 0.73), 0, height)
            end = t - 0.73
            if side == "W":
                block(-24.6, start, -24, end)
            elif start < 0 < end:
                block(-end, -0.6, -0.73, 0)
                block(0.73, -0.6, -start, 0)
            else:
                block(-end, -0.6, -start, 0)
            if t < stop:
                surface("e0d487", edge(t - 0.73), edge(t + 0.73), 2.26, height)
            start = t + 0.73

    for i, (name, side, centre, door) in enumerate(ROOMS):
        rot = (
            np.array([[0, -1, 0], [1, 0, 0], [0, 0, 1]])
            if side == "W"
            else np.diag([-1, -1, 1])
        )
        origin = np.array((-27.6, centre, 0) if side == "W" else (centre, -3.6, 0))
        pose("Эхо • " + name, origin, (0, 0, 90 if side == "W" else 180))

        def solid(a, b, c, d):
            p, q = np.array([[a, b, 0], [c, d, 0]]) @ rot.T + origin
            block(*np.minimum(p, q)[:2], *np.maximum(p, q)[:2])

        left, right = door - 0.73, door + 0.73
        solid(-3.6, -3.6, left, -3)
        solid(right, -3.6, 3.6, -3)
        solid(-3.6, -3, -3, 3.6)
        solid(3, -3, 3.6, 3.6)
        solid(-3, 3, 3, 3.6)
        ring = [
            (left, -3.6),
            (left, -3),
            (-3, -3),
            (-3, 3),
            (3, 3),
            (3, -3),
            (right, -3),
            (right, -3.6),
        ]
        for a, b in zip(ring, ring[1:]):
            surface("e4cd76", a, b, 0, height)
        surface("e4cd76", (right, -3), (left, -3), 2.26, height)
        box("c9b066", (door, -3.3, 2.29), (1.46, 0.6, 0.06))
        for x in (left, right):
            box("75542d", (x, -3.02, 1.13), (0.065, 0.1, 2.26), 56, 0.009)
        for a, b, c, d, z in [
            (-3, -3, 3, 3, 0),
            (left, -3.6, right, -3, 0),
            (-3, 3, 3, -3, height),
        ]:
            x, y = np.meshgrid(
                np.linspace(a, c, 1 + round((c - a) * 10)),
                np.linspace(b, d, 1 + round(abs(d - b) * 10)),
            )
            grid(
                "d6c491" if not z else "d4cda2",
                np.stack([x, y, x * 0 + z], axis=2),
                54 if z else 53,
            )
        # High, blind transoms. Several panes share a single unbroken wall.
        count = (5, 7, 4, 8, 6, 5)[i]
        sill = (2.31, 2.44, 2.24, 2.37, 2.18, 2.36)[i]
        for j in range(count):
            u = (j - (count - 1) / 2) * 0.44
            box(
                "938e6c" if (j + i) % 3 else "605b46",
                (-2.976, u, sill + 0.22),
                (0.045, 0.43, 0.42),
                61,
            )
            for h in (0.06, 0.31):
                box("57442a", (-2.94, u, sill + h), (0.052, 0.44, 0.022), 56)
            box(
                "654d30", (-2.94, u - 0.22, sill + 0.22), (0.062, 0.04, 0.45), 56, 0.005
            )
        box(
            "654d30", (-2.94, count * 0.22, sill + 0.22), (0.062, 0.04, 0.45), 56, 0.005
        )
        for h in (0, 0.44):
            box(
                "907349",
                (-2.93, 0, sill + h),
                (0.138, count * 0.44 + 0.12, 0.057),
                56,
                0.008,
            )
        # A panelled door without a handle, progressively swallowed by the wall.
        u = -2.15 if name == "kirill" else 1.48
        h = 2.15 - 0.11 * i
        box("56341e", (2.975, u, h / 2), (0.05, 1.04, h), 56)
        for sign in (-1, 1):
            box("775332", (2.94, u + sign * 0.55, h / 2), (0.13, 0.095, h), 56, 0.008)
            for z in (0.26, 0.74):
                box(
                    "724929",
                    (2.94, u + sign * 0.236, h * z),
                    (0.045, 0.396, h * 0.403),
                    56,
                    0.014,
                )
        box("775332", (2.94, u, h), (0.13, 1.2, 0.105), 56, 0.008)
        for sign in (-1, 1):
            box("8b6a40", (sign * 2.98, 0, 0.044), (0.04, 6, 0.088), 56, 0.006)
        box("8b6a40", (0, 2.98, 0.044), (6, 0.04, 0.088), 56, 0.006)
        # One low opal fitting, offset differently in each room.
        x = (-1) ** i * 0.68
        box("654a32", (x, 0.42, height - 0.045), (0.44, 0.44, 0.09), 56, 0.035)
        box("ffdf92", (x, 0.42, height - 0.14), (0.34, 0.34, 0.15), 55, 0.07, 0.045)
        lights.append((*(origin + rot @ (x, 0.42, height - 0.23)), 2.5, 0.38, 0.38))

        bounds = {}
        with np.load(out / ("echo-" + name + ".npz")) as data:
            for key in data.files:
                if not key.endswith("|p"):
                    continue
                label, color, layer, _ = key.split("|")
                p = data[key].copy()
                n = data[key[:-1] + "n"].copy()
                q = data[key[:-1] + "q"]
                # Splay the walls' contents and bow horizontal surfaces.
                # Apply the inverse transpose of the warp to the normals.
                x, y, z = p.T
                if name == "slava" and label == "Проигрыватель":
                    p[:, :2] *= -1
                    n[:, :2] *= -1
                elif name == "sergey" and label.startswith("Рабочее кресло"):
                    x -= 1.65
                    y += 0.94
                    z -= 0.16
                elif name == "damir" and label.startswith("Шкаф"):
                    x -= 1.77
                    y += 0.08
                elif name == "kirill" and label == "Дубовый стол":
                    x -= 1.24
                    y += 0.65
                elif name == "valera" and label == "Кожаный диван":
                    y += 0.95
                phase = 1.63 * x + 0.84 * y + i
                slope = 0.11 * 1.63 * np.cos(phase)
                z += 0.11 * np.sin(phase) - (
                    0.37 if label.startswith(("Кровать", "Кожаный")) else 0.23
                )
                n[:, 0] -= 1.63 * slope * n[:, 2]
                n[:, 1] -= 0.84 * slope * n[:, 2]
                x *= 1.095
                y *= 1.115
                n[:, 0] /= 1.095
                n[:, 1] /= 1.115
                x += 0.09 * z * z * (-1) ** i
                n[:, 2] -= 0.18 * z * (-1) ** i * n[:, 0]
                n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
                if z.max() > 0.1 and z.min() < 1.6:
                    bounds.setdefault(label, []).append(
                        (x.min(), y.min(), x.max(), y.max())
                    )
                kind = {1: 56, 2: 59, 3: 57}.get(int(layer), 58)
                groups.setdefault((name + " • " + label, color, kind), []).append(
                    (p @ rot.T + origin, n @ rot.T, p[:, :2].copy(), q)
                )
        for parts in bounds.values():
            a, b, c, d = np.array(parts).T
            solid(a.min(), b.min(), c.max(), d.max())
    pose("Периметр")
