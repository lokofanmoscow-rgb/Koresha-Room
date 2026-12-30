"""Model the resting dog in Blender. Run in an empty Blender session.

The sculpt uses a local grid in the proportions of the reference. The dog
looks down -Y, X is image right. Only the finished geometry uses metres.
"""

from math import cos, pi, sin
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.view_settings.view_transform = "Standard"
out = Path("build")
out.mkdir(exist_ok=True)
rng = np.random.default_rng(2160)
scale = 0.00182
parts = []


def unit(a):
    return a / np.maximum(1e-8, np.linalg.norm(a, axis=-1, keepdims=True))


def blend(a, b, t):
    t = np.clip(t, 0, 1)[..., None]
    return a * (1 - t) + b * t


def rot(yaw=0, roll=0, pitch=0):
    c, s = cos(yaw), sin(yaw)
    r = np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
    c, s = cos(roll), sin(roll)
    r = r @ np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
    c, s = cos(pitch), sin(pitch)
    return r @ np.array([[1, 0, 0], [0, c, -s], [0, s, c]])


face_rotation = rot(0.172, 0.141, -0.089)
head_scale = np.array([0.887, 1.049, 0.97])
pivot = np.array([0, 0, 248])
offset = np.array([-19, -45, -14])


def head(p):
    return ((p - pivot) * head_scale) @ face_rotation.T + pivot + offset


def unhead(p):
    return (p - offset - pivot) @ face_rotation / head_scale + pivot


def normals(p, tri):
    n = np.zeros_like(p)
    a, b, c = p[tri].transpose(1, 0, 2)
    fn = np.cross(b - a, c - a)
    for k in range(3):
        np.add.at(n, tri[:, k], fn)
    return unit(n)


class Sculpt:
    """Blend soft volumes and cut recesses, then extract a shared-vertex surface."""

    def __init__(self, lo, hi, step):
        self.lo = np.array(lo)
        self.step = step
        dims = np.ceil((np.array(hi) - lo) / step).astype(int) + 1
        self.d = np.full(dims, 1e4, dtype=np.float32)

    def form(self, centre, radii, soft=8, rotation=None, cut=False, power=2):
        r = np.array(radii)
        basis = np.eye(3) if rotation is None else rotation
        a = (centre - self.lo) / self.step
        margin = (abs(basis) @ r + soft + 2 * self.step) / self.step
        sl = tuple(
            slice(max(0, int(i)), int(j) + 1) for i, j in zip(a - margin, a + margin)
        )
        u = self.d[sl]
        coord = np.ogrid[tuple(slice(0, n) for n in u.shape)]
        xyz = [
            (x.astype("f") + s.start - i) * self.step for x, s, i in zip(coord, sl, a)
        ]
        q = [
            sum(v * f for v, f in zip(xyz, col)) / radius
            for col, radius in zip(basis.T, r)
        ]
        dist = (sum(abs(x) ** power for x in q) ** (1 / power) - 1) * min(r)
        if cut:
            u *= -1
        diff = np.maximum(0, soft - abs(u - dist))
        u[:] = np.minimum(u, dist) - diff * diff / (4 * soft)
        if cut:
            u *= -1

    def surface(self):
        # Average all zero crossings of each occupied cell. Adjacent cells
        # form a quad around each crossing, oriented by the sign of the SDF.
        v = self.d
        assert all(np.min(v.take([0, -1], axis=i)) > 0 for i in range(3))
        edges = []
        for i in range(3):
            a, b = np.moveaxis(v, i, 0)[:-1], np.moveaxis(v, i, 0)[1:]
            idx = np.array(np.nonzero(np.moveaxis((a < 0) != (b < 0), 0, i))).T
            axis = np.eye(3, dtype=int)
            h = v[tuple(idx.T)]
            r = h / (h - v[tuple((idx + axis[i]).T)])
            cross = idx + r[:, None] * axis[i]
            u, w = axis[(i + 1) % 3], axis[(i + 2) % 3]
            quad = idx[:, None, :] + np.array([-u - w, -w, 0 * u, -u])
            quad[h > 0] = quad[h > 0, ::-1]
            edges.append(
                (cross, np.ravel_multi_index(quad.transpose(2, 0, 1), v.shape))
            )
        cross = np.concatenate([e[0] for e in edges])
        _, ids = np.unique(
            np.concatenate([e[1] for e in edges]).ravel(), return_inverse=True
        )
        quad = ids.reshape(-1, 4)
        counts = np.bincount(ids)
        p = np.array(
            [np.bincount(ids, weights=x.repeat(4)) / counts for x in cross.T]
        ).T
        p = p * self.step + self.lo
        tri = quad[:, [0, 1, 2, 2, 3, 0]].reshape(-1, 3)
        return p, tri


def strip(n, m):
    i = np.arange((n - 1) * m).reshape(-1, m)
    j = np.roll(i, -1, axis=1)
    return np.stack([i, j, i + m, j, j + m, i + m], axis=-1).reshape(-1, 3)


def spline(points, n):
    a = np.array(points, float)
    t = np.linspace(0, len(a) - 1, n)
    i = np.minimum(t.astype(int), len(a) - 2)
    t = (t - i)[:, None]
    m = np.gradient(a, axis=0)
    return (
        a[i]
        + t * m[i]
        + t
        * t
        * ((3 - 2 * t) * (a[i + 1] - a[i]) + (t - 2) * m[i] + (t - 1) * m[i + 1])
    )


def tube(points, n=24, m=8):
    a = spline(points, n)
    tangent = unit(np.gradient(a[:, :3], axis=0))
    ref = np.eye(3)[np.argmin(np.max(abs(tangent), axis=0))]
    u = unit(np.cross(tangent, ref))
    v = np.cross(tangent, u)
    t = np.arange(m) * 2 * pi / m
    p = a[:, None, :3] + a[:, None, 3:] * (
        u[:, None] * np.cos(t)[None, :, None] + v[:, None] * np.sin(t)[None, :, None]
    )
    return p.reshape(-1, 3), strip(n, m)


def add(name, kind, mesh, color=None, local=False, groom=0):
    p, tri = mesh
    if local:
        p = head(p)
    parts.append((name, kind, p, tri, color, groom))


# Resting on the sternum with weight shifted to one hip. The spine turns
# away to the right, and the tucked hind legs fold forward along the ribs.
body = Sculpt([-290, -274, -155], [345, 540, 374], 4.35)
f = body.form
f((7, 119, 118), (162, 197, 131), 42, rot(-0.25, 0.09, -0.085))
f((64, 262, 108), (140, 166, 114), 33, rot(-0.26))
f((51, 142, 63), (153, 165, 82), 33, rot(-0.19))
f((-30, 34, 151), (131, 117, 109), 40, rot(-0.17, -0.12, -0.15))
f((-24, -25, 167), (110, 82, 102), 28, rot(-0.1, 0.14, 0.22))
f((0, -57, 70), (109, 94, 98), 28, rot(-0.15))
f((-17, -83, 117), (85, 56, 70), 15, rot(0.21, 0.03, -0.26))
# Haunch, projecting knee, hock and toes. Offset the two legs in depth.
for side, hip, y in [(-1, -87, 241), (1, 159, 220)]:
    f((hip, y, 109), (72, 131, 98), 28, rot(-0.09 + 0.24 * side, 0, 0.36))
    f(
        (hip + 36 * side, y - 59, 67),
        (47, 79, 63),
        13,
        rot(0.17 * side, -0.2 * side, 0.33),
    )
    f((hip + 43 * side, y - 6, 40), (41, 96, 38), 11, rot(0.05 * side, 0, -0.13))
    f((hip + 43 * side, y - 102, 24), (31, 83, 24), 10, rot(-0.22 * side))
    for j in range(4):
        f(
            (hip + (j * 13 + 6) * side, y - 173 + abs(j - 1.5) * 7, 17),
            (8, 24, 14),
            3,
            rot(-0.16 * side),
        )
# Scapulae slope up to the withers. Upper arms turn back under the chest.
f((-125, 22, 136), (58, 97, 91), 28, rot(-0.2, 0.28, 0.25))
f((-140, -23, 80), (46, 74, 79), 13, rot(0, 0.27, -0.47))
f((94, 16, 128), (56, 95, 98), 21, rot(-0.17, -0.19, 0.38))
f((96, -31, 83), (45, 54, 74), 12, rot(0.25, -0.18, -0.59))
# Forearms taper into two different wrist angles. The near paw rests
# across the front, just ahead of the other forefoot.
f((-133, -84, 48), (41, 90, 43), 15, rot(0.41, 0, 0.29))
f((-92, -140, 33), (75, 34, 31), 12, rot(-0.61, 0.13))
f((-40, -174, 27), (42, 27, 25), 7, rot(-0.32))
f((97, -85, 62), (38, 80, 38), 11, rot(0.39, 0, 0.56))
f((124, -130, 32), (32, 42, 30), 10, rot(0.53, 0, 0.4))
# Tail curls along the distant haunch and follows the ground.
f((136, 372, 71), (36, 91, 40), 15, rot(0.96, -0.11, -0.4))
f((45, 416, 40), (102, 34, 32), 13, rot(-0.24))
f((-76, 385, 33), (89, 26, 24), 10, rot(0.69))
p, tri = body.surface()
p[:, 2] = np.where(p[:, 2] < 13, 13 * np.exp((p[:, 2] - 13) / 13), p[:, 2])
add("01  Спина, бока и грудь", "coat", (p, tri), groom=14)

for x, y, angle, length in [(48, -193, -0.14, 1.11), (148, -142, -0.67, 0.78)]:
    foot = Sculpt([-105, -60, -34], [106, 64, 69], 2.45)
    foot.form((-27, 0, 23), (59, 26, 22), 7)
    foot.form((18, 0, 21), (33, 30, 20), 8)
    mat = rot(angle)

    def place(p, length=length, mat=mat, x=x, y=y):
        p[:, 0] *= length
        p[:, 2] = np.maximum(1, p[:, 2])
        return p @ mat.T + [x, y, 0]

    for j in range(4):
        v = (j - 1.5) * 15
        tip = 67 - abs(v) * 0.49
        foot.form((tip - 17, v, 16), (21, 8.6, 14.5), 2.3, rot(v * 0.004))
        nail, ids = tube(
            [(tip - 5, v, 13, 4.0), (tip + 3, v, 11, 3.2), (tip + 6, v, 6, 0.45)], 9
        )
        add("Коготок", "detail", (place(nail), ids), [65, 53, 43])
    p, ids = foot.surface()
    add("02  Передняя лапа", "coat", (place(p), ids), groom=5)

# Separate high resolution skull, eye sockets, brows, cheeks and muzzle.
face = Sculpt([-128, -186, 113], [132, 131, 360], 2.24)
f = face.form
f((0, -1, 245), (89, 90, 88), 17)
f((0, -33, 217), (84, 68, 70), 20, power=2.3)
f((0, -48, 191), (66, 56, 40), 19)
f((0, -96, 167), (43, 48, 18), 8)
f((0, -91, 231), (36, 51, 43), 14, rot(0, 0, 0.52))
f((0, -114, 212), (45, 38, 27), 9)
for side in [-1, 1]:
    f((side * 54, -47, 222), (34, 49, 51), 10, rot(-side * 0.21))
    f((side * 24, -109, 203), (31, 40, 32), 9, rot(-side * 0.23))
    f((side * 41, -88, 200), (22, 33, 30), 9, rot(-side * 0.4))
    f((side * 39, -69, 279), (31, 20, 14), 9, rot(side * 0.45, side * 0.13))
    f((side * 38, -82, 264), (18, 15, 12), 6, rot(side * 0.42), cut=True)
    f((side * 21, -77, 268), (5, 9, 21), 5, rot(0, -side * 0.25), cut=True)
    f((side * 43, -111, 170), (15, 29, 3), 2, rot(-side * 0.54, side * 0.16), cut=True)
f((0, -137, 176), (34, 17, 2.4), 2.3, cut=True)
p, tri = face.surface()
add("03  Голова и скулы", "coat", (p, tri), local=True, groom=6.9)

# Soft hanging pinnae. The front fold is doubled back over a recessed channel.
for side in [-1, 1]:
    n, m = 42, 36
    length = 1.11 if side > 0 else 0.80
    line = spline(
        [
            (69, -15, 298, 1, 1),
            (76, -23, 307, 14, 9),
            (89, -33, 295, 18, 15),
            (99, -42, 267, 15, 21),
            (104, -49, 236, 9, 14),
            (101, -51, 211, 5, 9),
            (100, -45, 206, 0.3, 0.3),
        ],
        n,
    )
    a = np.linspace(0, 2 * pi, m, endpoint=False)[None, :]
    x, y, z, w, d = [r[:, None] for r in line.T]
    ear = np.stack(
        (
            side * (x + w * np.cos(a)),
            y + d * np.sin(a) + 0.44 * w * np.sin(3 * a) + 0.68 * w * np.cos(a),
            298 + (z - 298) * length + 3 * np.cos(a),
        ),
        axis=2,
    ).reshape(-1, 3)
    ids = strip(n, m)
    if side > 0:
        ids = ids[:, ::-1]
    add("04  Висячее ухо", "ear", (ear, ids), local=True, groom=5)

# The upper eyelid follows the globe. Only an almond of cornea is exposed.
for side in [-1, 1]:

    def eye_surface(u, v, side=side):
        curve = np.maximum(0, 1 - u * u)
        x = 38 + u * 13.4
        z = (
            264
            + v * curve**0.64 * (8.48 if side < 0 else 8.19)
            + 0.91 * u
            + 0.25 * curve
        )
        y = -83 + 0.43 * (x - 38) - 4.1 * curve * (1 - 0.73 * v * v)
        return [side * x, y, z]

    n, m = 43, 26
    p = np.array(
        [
            eye_surface(u, v)
            for u in np.linspace(-1, 1, n)
            for v in np.linspace(-1, 1, m)
        ]
    )
    ids = np.arange(n * m).reshape(n, m)[:-1, :-1].ravel()
    tri = np.stack(
        [ids, ids + m, ids + 1, ids + m, ids + m + 1, ids + 1], axis=1
    ).reshape(-1, 3)
    if side < 0:
        tri = tri[:, ::-1]
    ex, ey, ez = p.T
    r = np.hypot(abs(ex) - 37, ez - 265.4)
    color = blend(
        [20, 15, 12],
        [55, 36, 23],
        np.exp(-(((r - 9) / 2.8) ** 2)) * (0.72 - 0.032 * (ez - 265)),
    )
    color = blend(color, [10, 8, 7], np.clip(8.6 - r, 0, 1))
    # Reflection of the open sky above the darker iris and two catchlights.
    color += np.array([13, 19, 21]) * np.exp(-(((ez - 270) / 3.2) ** 2))[:, None]
    for dx, dz, radius, bright in [
        (-4, 2.1, 1.47, 180),
        (-0.7, 2.8, 0.95, 70),
        (5.4, -3.3, 0.68, 51),
    ]:
        dist2 = (ex - 37 * side - dx) ** 2 + (ez - 266.6 - dz) ** 2
        color += bright * np.exp(-dist2 / radius**2)[:, None]
    add("05  Карий глаз", "eyes", (p, tri), color, True)
    for v in [-1, 1]:
        line = []
        lash = []
        for u in np.linspace(-1, 1, 17):
            x, y, z = eye_surface(u, v)
            line.append([x, y + 3.8, z + v * 3.1, 5.24 + (1 - u * u) * 0.35])
            lash.append([x, y - 0.25, z, 0.93 if v < 0 else 1.31])
        add("06  Веко", "coat", tube(line, 44, 12), local=True, groom=2.2)
        add("06  Край века", "detail", tube(lash, 48, 8), [26, 21, 19], True)

nose = Sculpt([-33, -180, 191], [33, -121, 256], 1.18)
nose.form((0, -148, 227), (23, 16, 15), 4, power=2.4)
nose.form((0, -149, 219), (14, 13, 12), 4)
for side in [-1, 1]:
    nose.form(
        (side * 12, -162, 225),
        (6.6, 9, 5.6),
        1.6,
        rot(side * 0.38, -side * 0.43),
        cut=True,
    )
    nose.form(
        (side * 18, -158, 222),
        (7, 4.7, 1.4),
        1.1,
        rot(side * 0.64, side * 0.5),
        cut=True,
    )
nose.form((0, -164, 213), (1.2, 2, 12), 0.9, cut=True)
p, tri = nose.surface()
no = np.exp(-(((abs(p[:, 0]) - 12) / 6.7) ** 2) - ((p[:, 2] - 225) / 6.2) ** 2)
add(
    "07  Нос и ноздри",
    "nose",
    (p, tri),
    blend([41, 39, 40], [5, 4, 4], no * 1.5)
    + np.exp(-(((p[:, 2] - 235) / 4) ** 2) - ((p[:, 1] + 161) / 7) ** 2)[:, None]
    * [23, 26, 32]
    + rng.normal(0, 4, (len(p), 1)),
    True,
)
add(
    "08  Губы",
    "detail",
    tube(
        [
            (-40, -113, 171, 0.6),
            (-30, -125, 172, 1.83),
            (-15, -134, 175, 1.86),
            (0, -136, 176, 1.94),
            (16, -134, 175, 1.94),
            (32, -122, 171, 1.56),
            (40, -113, 171, 0.5),
        ],
        56,
        10,
    ),
    [49, 33, 34],
    True,
)
add(
    "08  Нижняя губа",
    "detail",
    tube(
        [
            (-24, -130, 171, 0.9),
            (-12, -134, 172, 1.48),
            (0, -136, 172, 1.2),
            (15, -132, 172, 1.36),
            (24, -130, 171, 0.7),
        ],
        30,
        8,
    ),
    [104, 72, 70],
    True,
)
add(
    "08  Бороздка",
    "detail",
    tube(
        [
            (0, -161, 214, 1.4),
            (0, -151, 204, 1.8),
            (0, -144, 188, 1.3),
            (0, -137, 176, 0.55),
        ],
        25,
    ),
    [40, 31, 30],
    True,
)

# Locate follicles on the actual jowls before tilting the head.
cheeks = next(unhead(p) for name, _, p, *_ in parts if name.startswith("03"))
for side in [-1, 1]:
    for j in range(13):
        seed = [
            side * rng.uniform(21, 51),
            rng.uniform(-142, -122),
            rng.uniform(193, 215),
        ]
        q = cheeks[np.argmin(np.sum((cheeks - seed) ** 2, axis=1))]
        d = np.array(
            [side * rng.uniform(18, 33), -rng.uniform(7, 25), rng.uniform(-11, 6)]
        )
        strand = [
            [*(q + t * d - [0, 0, t * t * 7]), 0.25 * (1 - t) + 0.054]
            for t in (0, 0.5, 1)
        ]
        add(
            "09  Усы",
            "detail",
            tube(strand, 6, 4),
            [178, 160, 143] if j % 3 else [82, 71, 62],
            True,
        )


def noise(p, size):
    """Trilinear value noise with a fixed seed, shared across the coat seams."""
    q = p / size
    cell = np.floor(q).astype(int)
    t = q - cell
    t = t * t * (3 - 2 * t)
    value = 0.0
    for i in range(8):
        corner = (i >> np.arange(3)) & 1
        a = (cell + corner) @ [233, 1427, 6329]
        h = np.sin(a * 0.54137) * 43758.5453
        value += (h - np.floor(h) - 0.5) * np.prod(np.where(corner, t, 1 - t), axis=1)
    return value * 4.9


def coat(p, kind, part):
    # Sable guard hairs over warm grey underfur. The face is painted in the
    # local axes of the skull, so the marks follow even the turn of the chin.
    x, y, z = p.T
    speckle = noise(p, 7)
    large = noise(p, 23)
    variation = speckle * 0.45 + large * 0.55 + noise(p, 3) * 0.18
    color = blend([104, 90, 82], [171, 144, 115], 0.55 + variation * 0.29)
    back = (z - 97) / 144 + large * 0.16
    color = blend(color, [74, 66, 65], back * 0.76)
    color = blend(color, [179, 151, 117], (87 - z) * 0.015 + variation * 0.13)
    # Dark brindled fur on the neck and left shoulder fades into a
    # warm buff on the lower legs. Keep the markings off the forepaws.
    chest = np.exp(-(((x + 34) / 108) ** 2) - ((z - 108) / 29) ** 2)
    shoulder = np.exp(-(((x + 139) / 57) ** 2) - ((z - 133) / 101) ** 2)
    front = np.clip((-y + 60) / 109, 0, 1)
    color = blend(
        color,
        [49, 42, 37],
        front * (chest + shoulder * 0.66) * (1.03 + variation * 0.87),
    )
    color = blend(color, [194, 169, 138], front * np.clip((65 - z) / 64, 0, 1) * 0.63)
    color = blend(
        color,
        [70, 61, 53],
        np.exp(-(((x + 44) / 35) ** 2) - ((y + 166) / 37) ** 2) * 0.68,
    )
    color = blend(
        color,
        [80, 66, 56],
        np.clip((x - 136) / 71, 0, 1)
        * np.exp(-(((y - 116) / 133) ** 2))
        * (0.54 + variation * 0.29),
    )
    if part.startswith("01"):
        # Smoky saddle down to the haunches, with a warmer undercoat.
        saddle = np.exp(-(((x - 0.22 * y) / 116) ** 2) - ((z - 225) / 84) ** 2)
        color = blend(color, [57, 48, 44], saddle * (0.83 + variation * 0.35))
        color = blend(
            color,
            [183, 155, 122],
            np.exp(-(((x - 140) / 54) ** 2) - ((z - 140) / 66) ** 2)
            * (0.51 + variation * 0.33),
        )
        color = blend(
            color,
            [182, 153, 124],
            np.exp(-(((x + 15) / 72) ** 2) - ((z - 139) / 19) ** 2)
            * front
            * (0.89 + variation * 0.41),
        )
        color += 7 * variation[:, None]
    if kind == "ear":
        color = blend([18, 16, 19], [53, 44, 40], variation * 0.28 + (z - 206) / 157)
    if part.startswith(("03", "06")):
        x, y, z = (unhead(p)).T
        x = abs(x)

        def spot(a, b, w, h):
            return np.exp(-(((x - a) / w) ** 2) - ((z - b) / h) ** 2)

        def paint(rgb, amount):
            nonlocal color
            color = blend(color, rgb, amount)

        front = np.clip((-y + 9) / 53, 0, 1)
        paint([82, 70, 62], 0.95)
        paint([40, 36, 36], 0.30 + (z - 237) / 87 + variation * 0.21)
        paint([138, 116, 95], front * (0.51 + variation * 0.19))
        paint([165, 146, 124], front * spot(59, 223, 19, 37) * (0.7 + variation * 0.26))
        paint(
            [49, 42, 38],
            front
            * (spot(0, 287, 25, 48) + spot(67, 267, 30, 22) + spot(20, 258, 10, 25))
            * 0.96,
        )
        paint([140, 122, 98], front * spot(40, 283, 14, 7) * (0.56 + variation * 0.23))
        paint(
            [194, 172, 140], front * (spot(32, 283, 7, 5) + spot(51, 281, 6, 4)) * 0.61
        )
        paint(
            [46, 36, 33], front * (spot(37, 262, 23, 15) * 1.29 + spot(22, 248, 8, 19))
        )
        paint([30, 25, 25], front * spot(39, 263, 17, 10) * 1.2)
        paint(
            [182, 164, 141], front * (spot(31, 252, 11, 4) + spot(52, 255, 7, 5)) * 0.44
        )
        paint([117, 99, 81], front * spot(1, 243, 21, 24) * 0.73)
        paint([166, 155, 142], front * spot(30, 203, 29, 35) * (0.85 + variation * 0.2))
        paint([171, 144, 118], front * spot(0, 159, 35, 11))
        paint(
            [54, 49, 49],
            front
            * (spot(0, 211, 27, 29) + spot(42, 183, 9, 16) + spot(7, 188, 30, 14))
            * 0.93,
        )
        paint(
            [78, 65, 57],
            front
            * (
                spot(49, 203, 6, 8)
                + spot(35, 212, 5, 4)
                + spot(24, 222, 4, 3)
                + spot(37, 201, 4, 3)
            ),
        )
        paint(
            [40, 33, 32],
            front
            * (
                spot(46, 189, 6, 8)
                + spot(17, 207, 4, 3)
                + spot(38, 194, 3, 3)
                + spot(33, 195, 3, 3)
                + spot(38, 202, 4, 4)
                + spot(44, 196, 3, 3)
                + spot(27, 217, 4, 5)
            ),
        )
        paint([55, 48, 42], front * spot(32, 179, 26, 6))
        paint(
            [56, 47, 45], front * spot(53, 187, 4, 9) * np.where(p[:, 0] < 0, 1.3, 0.55)
        )
        paint(
            [174, 157, 133],
            front * spot(49, 219, 18, 26) * np.where(p[:, 0] < 0, 0.34, 0.15),
        )
        paint([66, 57, 51], front * spot(53, 245, 7, 17) * 0.64)
        color += variation[:, None] * 12
    return color + speckle[:, None] * 5


def light(points, n):
    # Bake occlusion and soft skylight by sampling the first depth layer of
    # the whole sculpt, including self-shadowing between toes and coat folds.
    count = len(points)
    center = points - [0, 90, 160]
    lit = np.zeros(count)
    total = np.zeros(count)
    for i in range(38):
        h = (i + 0.5) / 38
        theta = 2.399963 * i
        d = np.array(
            [cos(theta) * np.sqrt(1 - h * h), sin(theta) * np.sqrt(1 - h * h), h]
        )
        right = np.array([sin(theta), -cos(theta), 0])
        u = (center @ right / 7 + 72).astype(int)
        v = (center @ np.cross(right, d) / 7 + 72).astype(int)
        idx = u + 144 * v
        depth = center @ d
        buf = np.full(144**2, -1e3)
        np.maximum.at(buf, idx, depth)
        k = np.maximum(0.07, n @ d)
        lit += k * np.clip(1.48 - (buf[idx] - depth) / 14, 0, 1)
        total += k
    sky = 0.44 + 0.56 * lit / total
    fill = 0.82 + 0.2 * np.clip(n @ unit(np.array([0.76, -0.28, 0.71])), -1, 1)
    ground = 0.62 + 0.38 * np.clip(points[:, 2] / 39, 0, 1)
    return sky * fill * ground


def fibres(p, n, tri, base, length, name):
    a, b, c = p[tri].transpose(1, 0, 2)
    area = np.linalg.norm(np.cross(b - a, c - a), axis=1) * 0.5
    count = int(area.sum() * (0.081 if length > 10 else 0.22))
    idx = tri[rng.choice(len(tri), count, p=area / area.sum())]
    w = rng.dirichlet([1, 1, 1], size=count)
    roots = np.sum(p[idx] * w[:, :, None], axis=1)
    normals = unit(np.sum(n[idx] * w[:, :, None], axis=1))
    dye = np.sum(base[idx] * w[:, :, None], axis=1)
    x, y, z = roots.T
    l = length * rng.uniform(0.52, 1.4, count)
    direction = np.stack([x * 0.005, np.ones(count) * 0.68, -1.62 + z * 0.004], axis=1)
    if name.startswith("03"):
        X, Y, Z = (unhead(roots)).T
        direction = (
            np.stack([X * 0.018, np.ones(count), (Z - 242) * 0.025], axis=1)
            @ face_rotation.T
        )
        l *= np.clip((Y + 81) / 55, 0.16, 1.0)
        eye = np.hypot(abs(X) - 38, (Z - 264) * 1.25)
        l *= np.where(Y < 0, np.clip((eye - 18) / 13, 0, 1), 1)
    elif name.startswith("04"):
        direction[:, 1:] = [0.12, -1.5]
    elif name.startswith("02"):
        direction[:] = [1, -0.38, -0.3]
    else:
        forelegs = (y < -69) & (z < 82)
        direction[forelegs] = [0.61, -0.7, -0.42]
        l[forelegs] *= 0.52
    a = unit(direction) + rng.normal(0, 0.22, (count, 3))
    tangent = unit(a - (a * normals).sum(axis=1, keepdims=True) * normals)
    side = unit(np.cross(normals, tangent))
    width = rng.uniform(0.29, 0.83, (count, 1)) * (0.74 if length < 10 else 1)
    tip = roots + l[:, None] * (tangent + normals * rng.uniform(0.11, 0.38, (count, 1)))
    start = roots - 0.64 * normals
    strands = np.stack([start - side * width, start + side * width, tip], axis=1)
    dye *= rng.normal(1.04, 0.22, (count, 1))
    rgb = dye[:, None, :] * np.array([0.85, 0.89, 1.17])[None, :, None]
    return strands.reshape(-1, 3), rgb.reshape(-1, 3)


# One material per surface response. Light is stored in the same colour
# space as the garden model. Blender can display the baked result directly.
mats = {}
sable = bpy.data.images.load(str(Path("docs/art/sable.jpg").resolve()))
sable.pack()


def coat_uv(p, name):
    """Match the two eye corners, bridge, nose, cheeks and lips in skull
    coordinates. Blend the texture into the baked fur at the temples."""
    x, y, z = unhead(p).T
    if name.startswith("04"):
        u = np.where(x < 0, 149, 1104) + (x - np.sign(x) * 94) * 4
        v = 186 + (301 - z) * 5.35
        mask = 0.7 * np.clip((-y - 8) / 35, 0, 1)
    elif name.startswith("07"):
        u, v = 675 + x * 5.68, 776 - (z - 227) * 5.9
        mask = np.clip((-y - 138) / 17, 0, 0.92)
    else:
        center = np.interp(
            z, [147, 175, 226, 265, 300, 335], [666, 673, 676, 648, 638, 635]
        )
        eye = np.interp(
            abs(x),
            [0, 21, 24, 38, 51, 60, 78, 89],
            [0, 146, 163, 221, 279, 320, 423, 464],
        )
        bridge = np.clip((255 - z) / 21, 0, 1)
        u = center + np.sign(x) * eye * (1 - bridge) + 5.7 * x * bridge
        v = (
            np.interp(
                z,
                [
                    145,
                    154,
                    168,
                    176,
                    191,
                    211,
                    228,
                    246,
                    258,
                    264,
                    271,
                    283,
                    303,
                    328,
                    335,
                ],
                [
                    1150,
                    1106,
                    1050,
                    1008,
                    948,
                    873,
                    774,
                    623,
                    495,
                    458,
                    419,
                    359,
                    206,
                    81,
                    69,
                ],
            )
            + 0.12 * x
        )
        mask = 0.96 * np.clip((-y + 6) / 58, 0, 1) * np.clip((88 - abs(x)) / 20, 0, 1)
        if name.startswith("05"):
            mask *= 0.61
        if name.startswith("03"):
            # Turn fur around the sides of the muzzle, avoiding streaks in profile.
            u += (
                np.sign(x)
                * np.clip((-y - 74) / 51, 0, 1)
                * np.clip((abs(x) - 23) / 23, 0, 1)
                * -47
            )
            mask *= 1 - 0.46 * np.clip((abs(x) - 43) / 26, 0, 1) * np.clip(
                (254 - z) / 37, 0, 1
            )
        if name.startswith("08"):
            mask *= 0.61
    return np.clip(np.column_stack([u / 1254, 1 - v / 1254, mask]), 0, 1).astype("f")


def mesh(name, kind, p, tri, color):
    if kind not in mats:
        mat = bpy.data.materials.new(kind)
        mat.use_nodes = True
        nodes = mat.node_tree.nodes
        attr = nodes.new("ShaderNodeVertexColor")
        attr.layer_name = "Light"
        emission = nodes.new("ShaderNodeEmission")
        shader = attr.outputs[0]
        if kind != "fur":
            coords = nodes.new("ShaderNodeAttribute")
            coords.attribute_name = "CoatUV"
            tex = nodes.new("ShaderNodeTexImage")
            tex.image = sable
            separate = nodes.new("ShaderNodeSeparateXYZ")
            mix = nodes.new("ShaderNodeMixRGB")
            link = mat.node_tree.links.new
            link(coords.outputs["Vector"], tex.inputs[0])
            link(coords.outputs["Vector"], separate.inputs[0])
            link(separate.outputs["Z"], mix.inputs[0])
            link(shader, mix.inputs[1])
            link(tex.outputs[0], mix.inputs[2])
            shader = mix.outputs[0]
        mat.node_tree.links.new(shader, emission.inputs[0])
        mat.node_tree.links.new(
            emission.outputs[0], nodes.get("Material Output").inputs[0]
        )
        mats[kind] = mat
    data = bpy.data.meshes.new(name)
    data.from_pydata((p * scale).tolist(), [], tri.tolist())
    data.update()
    attr = data.color_attributes.new(name="Light", type="BYTE_COLOR", domain="POINT")
    rgb = np.ones((len(p), 4), dtype="f")
    rgb[:, :3] = np.clip(color / 255, 0, 1)
    attr.data.foreach_set("color_srgb", rgb.ravel())
    if name.startswith(("03", "04", "05", "06", "07", "08")):
        coords = coat_uv(p, name)
        attr = data.attributes.new("CoatUV", "FLOAT_VECTOR", "POINT")
        attr.data.foreach_set("vector", coords.ravel())
    data.materials.append(mats[kind])
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    return obj


points = np.concatenate([p for _, _, p, *_ in parts])
norm = np.concatenate([normals(p, t) for _, _, p, t, *_ in parts])
illumination = light(points, norm)
cursor = 0
tufts = []
for name, kind, p, tri, c, length in parts:
    sl = slice(cursor, cursor + len(p))
    cursor += len(p)
    if c is None:
        c = coat(p, kind, name)
    else:
        c = np.broadcast_to(c, p.shape).astype(float)
    if kind != "eyes":
        c *= illumination[sl, None]
    if length:
        tufts.append(fibres(p, norm[sl], tri, c, length, name))
    mesh(name, "coat" if kind == "ear" else kind, p, tri, c)

p, c = map(np.concatenate, zip(*tufts))
p[:, 2] = np.maximum(0.5, p[:, 2])
mesh("10  Остевой волос и подшёрсток", "fur", p, np.arange(len(p)).reshape(-1, 3), c)

bpy.ops.object.camera_add(location=(0, -2.36, 1.22))
camera = bpy.context.object
camera.rotation_euler = (
    (Vector((0, 0.02, 0.303)) - camera.location).to_track_quat("-Z", "Y").to_euler()
)
camera.data.lens = 60
scene.camera = camera
scene.render.resolution_x = 1024
scene.render.resolution_y = 860
scene.render.resolution_percentage = 100
scene.world = bpy.data.worlds.new("Дневной свет")
scene.world.color = (0.32, 0.37, 0.38)
print("Surface", len(points), "Tufts", len(p) // 3)
bpy.ops.wm.save_as_mainfile(
    filepath=str((out / "Собака.blend").resolve()), compress=True
)
