"""Partial, distorted memories of the furnishings. Coordinates are in metres."""

import numpy as np

# Use the same selection when exporting and reading: an old archive may still
# contain all the tables, lamps and record players from the original rooms.
FURNITURE = {
    "room": ("Кожаный диван", "Дубовый стол"),
    "valera": ("Берёзовый стеллаж", "Кожаный диван"),
    "damir": ("Шкаф •",),
    "slava": ("Проигрыватель",),
    "sergey": ("Рабочее кресло •", "Рабочий стол •"),
    "kirill": ("Кровать •", "Кондиционер •"),
}

# Name, west/south perimeter, centre along that wall, local door offset.
ROOMS = [
    ("room", "S", -15, -1.55),
    ("valera", "S", 20, 1.55),
    ("damir", "W", 6, 1.45),
    ("slava", "W", 17, -1.65),
    ("sergey", "W", 27, 1.45),
    ("kirill", "W", 43, -1.35),
]


# These mappings operate on the source room coordinates, before placement
# in the maze. Each part of a piece follows the same deformation.
def drowned_sofa(x, y, z):
    return (
        1.51 * x - 0.44,
        2.57 + (y - 2.35) * 1.46,
        1.55 * z - 0.52 + 0.29 * x - 0.13 * x * x,
    )


def table(x, y, z):
    # The far lip rises over a metre. The near lip disappears into carpet.
    return (
        1.25 + 1.96 * x,
        0.17 + 1.04 * (y + 0.48) - 0.57 * (z - 0.8),
        0.54 + 1.05 * (y + 0.48) + 0.89 * (z - 0.8) + 0.22 * x,
    )


def upright_sofa(x, y, z):
    # Valera's seat is standing on one arm, with its feet in the left wall.
    return -3.21 + 1.41 * z, 0.42 - 1.2 * (y + 2.35), 1.23 + 1.51 * (x + 0.67)


def shelves(x, y, z):
    return (
        1.65 * (x - 0.55) + 0.41 * z * z - 0.5,
        2.73 + (y - 2.52) * 1.5,
        1.68 * z - 0.37 - 0.24 * np.cos(x * 2.7),
    )


def short_shelves(x, y, z):
    return 1.42 + 0.86 * x, 2.33 + (y - 2.52) * 1.3, 0.64 * z - 0.19 + 0.14 * x


def cupboard(cx, scale, h, sink):
    def warp(x, y, z):
        return (
            cx + (x - 0.62) * scale,
            2.58 + 1.25 * (y - 2.24) + sink,
            h * (z - 0.28) - 0.19,
        )

    return warp


def stereo(x, y, z):
    # Only the console, two speaker boxes, centre plate and dark cones survive.
    # Lift the left channel out of the carpet and pull the right into the wall.
    u = -x - 0.3
    return (
        -0.4 + 2.21 * u,
        2.15 - 1.65 * (y + 2.31) + 0.75 * u,
        1.38 * z - 0.56 - 0.56 * u + 0.37 * u * u,
    )


def desk(x, y, z):
    u = -x - 0.28
    return -0.45 + 2.08 * u, 2.15 - 1.47 * (y + 2.02), 1.31 * z - 0.24 - 0.77 * u


def chair(x, y, z):
    # Turn the floor into the left wall. The seat now faces the doorway.
    return -3.81 + 1.74 * z, -0.28 + 1.82 * (y + 1.71), 1.51 - 2.06 * (x + 0.28)


def bed(x, y, z):
    # Roll the mattress around a quarter circle, preserving its thickness.
    radius = 1.24
    arc = np.pi / 2
    distance = 2.12 * (x - 1.25)
    angle = np.clip(distance / radius, 0, arc)
    return (
        1.67 + np.minimum(distance, 0) + (radius - z) * np.sin(angle),
        1.48 + 1.56 * (y - 2.135),
        radius
        - 0.32
        - (radius - z) * np.cos(angle)
        + np.maximum(distance - radius * arc, 0),
    )


def vent(x, y, z):
    return -1.14 + 2.38 * (x - 0.72), y + 0.07, 0.19 + 0.72 * (z - 2.28)


def fragments(name, label, color, layer):
    """Select large shapes only, dropping hardware, lettering and ornament."""
    if label.startswith("Кожаный") and color in ("723416", "a45127", "b46534"):
        yield (drowned_sofa if name == "room" else upright_sofa), "955137", 57
    elif label.startswith("Дубовый") and layer in (1, 19):
        # The white material in the source is a placeholder for a wood map.
        yield table, "9f653a" if layer == 19 else "61371e", 56
    elif label.startswith("Берёзовый") and color in ("fff4db", "fff5e3"):
        yield shelves, "d2bb8a", 58
        yield short_shelves, "c1aa75", 58
    elif label.startswith("Шкаф") and (
        (layer == 36 and color in ("4d291b", "8d5031"))
        or layer == 37
        or color == "174638"
    ):
        # A run of diminishing doors. The last is just a coloured impression.
        for warp in CUPBOARDS:
            yield warp, color, 58 if color == "174638" else 56
    elif label == "Проигрыватель":
        if layer == 1 and color != "452618":
            yield stereo, "714126", 56
        elif layer == 5 or (layer == 3 and color == "191b1a"):
            yield stereo, "44392c", 58
        elif color == "303030":
            yield stereo, "211d18", 58
    elif label.startswith("Рабочий стол") and layer == 1:
        yield desk, "68422b", 56
    elif label.startswith("Рабочее кресло") and color not in ("283837", "aaa79b"):
        yield chair, "36332a", 57 if layer == 5 else 58
    elif (
        label.startswith("Кровать")
        and layer not in (2, 5)
        and color not in ("cdbda0", "c4aa80", "b28a54", "e7ba75")
    ):
        if layer == 73:
            yield bed, "516566" if color in ("426782", "843145") else "d3c197", 57
        else:
            yield bed, "73482c", 56
    elif label.startswith("Кондиционер") and color in ("c6ccd1", "f8f6f0", "152635"):
        yield vent, "bfb79f" if color != "152635" else "393324", 58


CUPBOARDS = (
    cupboard(-1.77, 2.52, 2.74, 0),
    cupboard(-0.19, 1.49, 1.73, 0.09),
    cupboard(0.81, 0.98, 1.1, 0.19),
    cupboard(1.47, 0.56, 0.69, 0.27),
    cupboard(1.86, 0.34, 0.45, 0.32),
)


def deform(p, normals, warp):
    # The cofactor of the local Jacobian transforms the source smooth normals,
    # including at the curved sections of the bed and warped shelving.
    def apply(points):
        return np.column_stack(warp(*points.T))

    points = apply(p)
    dx, dy, dz = (apply(p + delta) - points for delta in np.eye(3) * 0.0001)
    nx, ny, nz = normals.T[:, :, None]
    n = np.cross(dy, dz) * nx + np.cross(dz, dx) * ny + np.cross(dx, dy) * nz
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-18)
    return points, n


def furnish(name, out, groups, rot, origin, solid):
    bounds = {}
    with np.load(out / ("echo-" + name + ".npz")) as data:
        for key in data.files:
            if not key.endswith("|p"):
                continue
            label, color, layer, _ = key.split("|")
            if not label.startswith(FURNITURE[name]):
                continue
            for warp, tint, kind in fragments(name, label, color, int(layer)):
                p, n = deform(data[key], data[key[:-1] + "n"], warp)
                q = data[key[:-1] + "q"]
                # Ignore buried legs and high overhangs when sizing collision
                # boxes. Retain the end vertices of faces crossing eye level.
                z = p[q, 2]
                visible = (z.max(axis=1) > 0.04) & (z.min(axis=1) < 1.75)
                if visible.any():
                    xy = p[q[visible], :2].reshape(-1, 2)
                    bounds.setdefault(warp, []).append(
                        (*xy.min(axis=0), *xy.max(axis=0))
                    )
                groups.setdefault((name + " • " + label, tint, kind), []).append(
                    (p @ rot.T + origin, n @ rot.T, p[:, :2].copy(), q)
                )
    for parts in bounds.values():
        a, b, c, d = np.array(parts).T
        lo = np.maximum(-3, (a.min(), b.min()))
        hi = np.minimum(3, (c.max(), d.max()))
        if np.all(hi > lo):
            solid(*lo, *hi)


def blind_window(box, grid, solid, cx, sill, width, height, panes):
    """Real glazing and deep jambs, with uninterrupted wallpaper behind."""
    top = sill + height
    left = cx - width / 2
    solid(left - 0.08, 2.69, left + width + 0.08, 3)
    for x in (left, left + width):
        box(
            "785336",
            (x, 2.86, sill + height / 2),
            (0.112, 0.31, height + 0.13),
            56,
            0.009,
        )
        box(
            "cab27f",
            (x, 2.696, sill + height / 2),
            (0.146, 0.032, height + 0.19),
            58,
            0.005,
        )
    for z in (sill, top):
        box("755032", (cx, 2.85, z), (width + 0.12, 0.34, 0.105), 56, 0.007)
        box("c9b580", (cx, 2.677, z), (width + 0.224, 0.067, 0.067), 58, 0.006)
    box("ac8855", (cx, 2.705, sill - 0.067), (width + 0.28, 0.23, 0.055), 56, 0.008)
    for j in range(panes):
        x = left + j * width / panes
        if j:
            box(
                "594128",
                (x, 2.782, sill + height / 2),
                (0.061, 0.108, height),
                56,
                0.005,
            )
            box("cdb57d", (x, 2.717, sill + height / 2), (0.024, 0.024, height))
        # Normals face into the room, so the glass reflects a ceiling strip.
        u, v = np.meshgrid([x, x + width / panes], [sill, top])
        grid("acaa89", np.stack([u, u * 0 + 2.797, v], axis=2), 63)
    box("856341", (cx, 2.772, sill + 0.7 * height), (width, 0.08, 0.047), 56, 0.006)


def architecture(name, box, grid, solid, ceiling):
    """Broken sight lines and dead ends, all within the original shell."""

    def partition(x1, y1, x2, y2, lo=0, hi=ceiling):
        box(
            "e3cb72",
            ((x1 + x2) / 2, (y1 + y2) / 2, (lo + hi) / 2),
            (x2 - x1, y2 - y1, hi - lo),
            52,
        )
        if lo < 1.8:
            solid(x1, y1, x2, y2)

    if name == "room":
        blind_window(box, grid, solid, -0.46, 2.06, 3.98, 0.59, 6)
        partition(2.16, 1.57, 3.03, 3.03)
    elif name == "valera":
        # A low piece of corridor cuts through the bottom of the smaller shelf.
        partition(1.13, 1.51, 3.03, 2.33, hi=0.58)
        partition(-3.03, 1.72, -2.36, 3.03)
    elif name == "damir":
        # A return wall that stops just short of the tiny final cupboard.
        partition(2.23, -0.24, 3.03, 3.03)
        partition(0.18, -0.21, 2.24, 0.42, lo=2.08)
        partition(-3.03, -0.83, -2.31, 0.27, hi=1.37)
    elif name == "slava":
        # Low listening booth. A second, tall window starts at the skirting.
        blind_window(box, grid, solid, 1.82, 0.15, 1.29, 1.95, 2)
        partition(-3.03, -3.02, -2.36, 1.17)
        partition(1.07, -3.02, 3.03, 0.22)
    elif name == "sergey":
        # Bare CRT shell. No screen image, fan grille, controls or lettering.
        box("39332a", (-0.98, 2.63, 1.62), (1.72, 0.84, 1.12), 58, 0.13, 0.09)
        box("242b25", (-0.98, 2.208, 1.62), (1.46, 0.096, 0.89), 61, 0.047, 0.09)
        solid(-1.85, 2.15, -0.11, 3)
        partition(1.92, 0.86, 3.03, 3.03, hi=1.17)
        # A handleless half-door hanging from the ceiling.
        box("694629", (2.954, 1.95, 2.27), (0.106, 1.25, 1.81), 56)
        for y in (1.33, 2.57):
            box("54361f", (2.89, y, 2.24), (0.146, 0.095, 1.84), 56)
        for y in (1.68, 2.22):
            box("815736", (2.886, y, 2.32), (0.051, 0.45, 1.51), 56, 0.009)
    elif name == "kirill":
        blind_window(box, grid, solid, -1.34, 0.73, 1.74, 1.64, 3)
        partition(-3.03, -3.03, -2.52, 3.03)
        partition(-3.03, -0.88, 2.99, -0.48, lo=2.27)


# Ceiling height, lamp coordinates, aperture, radiant power. Low, tight
# fixtures in the dead ends and broad fluorescent light over the workstation.
LIGHTS = {
    "room": (3.12, -1.39, 0.68, 0.39, 0.39, 2.15),
    "valera": (2.79, 1.24, 0.14, 0.42, 1.26, 1.66),
    "damir": (3.12, -1.08, 1.18, 0.34, 0.34, 1.61),
    "slava": (2.43, 0.34, 1.12, 0.34, 0.34, 1.28),
    "sergey": (3.12, -0.9, -0.26, 1.55, 0.29, 2.03),
    "kirill": (2.68, 0.78, 1.13, 0.53, 0.44, 1.83),
}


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

    for name, side, centre, door in ROOMS:
        height, lx, ly, width, depth, power = LIGHTS[name]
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
            surface("e4cd76", a, b, 0, height, step=0.084)
        surface("e4cd76", (right, -3), (left, -3), 2.26, height)
        box("c9b066", (door, -3.3, 2.29), (1.46, 0.6, 0.06))
        for x in (left, right):
            box("75542d", (x, -3.02, 1.13), (0.065, 0.1, 2.26), 56, 0.009)
        for a, b, c, d, z in [
            (-3, -3, 3, 3, 0),
            (left, -3.6, right, -3, 0),
            (-3, 3, 3, -3, height),
        ]:
            # Extra samples where the bent silhouettes meet the carpet.
            density = 10 if z else 19
            x, y = np.meshgrid(
                np.linspace(a, c, 1 + round((c - a) * density)),
                np.linspace(b, d, 1 + round(abs(d - b) * density)),
            )
            grid(
                "d6c491" if not z else "d4cda2",
                np.stack([x, y, x * 0 + z], axis=2),
                54 if z else 53,
            )
        for sign in (-1, 1):
            box("8b6a40", (sign * 2.98, 0, 0.044), (0.04, 6, 0.088), 56, 0.006)
        box("8b6a40", (0, 2.98, 0.044), (6, 0.04, 0.088), 56, 0.006)
        architecture(name, box, grid, solid, height)
        box(
            "654a32",
            (lx, ly, height - 0.036),
            (width + 0.10, depth + 0.10, 0.072),
            56,
            0.022,
        )
        box("ffdf92", (lx, ly, height - 0.115), (width, depth, 0.126), 55, 0.062, 0.07)
        world_w, world_d = (depth, width) if side == "W" else (width, depth)
        lights.append(
            (*(origin + rot @ (lx, ly, height - 0.19)), power, world_w, world_d)
        )
        furnish(name, out, groups, rot, origin, solid)
    pose("Периметр")
