"""Blender model and running cycle of the figure in the yellow corridors.

Local +X is the direction of travel. Export the same rigid links and
sampled transforms used in the editable scene, in metres, Z up.
"""

import gzip
from math import cos, sin, sqrt, tau
from pathlib import Path
from random import Random

import bpy
import numpy as np
from mathutils import Matrix, Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.name = "За поворотом"
scene.render.fps = 60
scene.frame_start, scene.frame_end = 1, 25
rng = Random(231)
rand = rng.uniform
links = []
ink = bpy.data.materials.new("Обугленный провод")
ink.use_nodes = True
bs = ink.node_tree.nodes.get("Principled BSDF")
bs.inputs["Base Color"].default_value = (0.008, 0.005, 0.004, 1)
bs.inputs["Roughness"].default_value = 0.49
bs.inputs["Metallic"].default_value = 0.32


class Link:
    def __init__(self, name):
        self.name = name
        self.points, self.faces, self.tint = [], [], []
        links.append(self)

    def wire(self, path, radii, n=5):
        """Sweep a tapered strand, transporting its section around the bends."""
        points = list(map(Vector, path))
        color = rng.randint(55, 215)
        axis = Vector((0, 1, 0))
        for i, p in enumerate(points):
            tangent = (
                points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]
            ).normalized()
            if abs(axis.dot(tangent)) > 0.99:
                axis = Vector((1, 0, 0)) if abs(tangent.x) < 0.9 else Vector((0, 0, 1))
            right = axis.cross(tangent).normalized()
            axis = tangent.cross(right)
            k = len(self.points)
            for j in range(n):
                a = tau * j / n
                self.points.append(p + (axis * cos(a) + right * sin(a)) * radii[i])
                self.tint.append(color)
                if i:
                    u, v = k + j, k + (j + 1) % n
                    self.faces.append((u - n, u, v, v - n))

    def cable(self, path, r, tip=None, n=5):
        self.wire(path, np.linspace(r, tip if tip is not None else r, len(path)), n)

    def knot(self, center, size, n=8):
        x, y, z = center
        self.wire(
            [(x, y, z + size * t) for t in [-1, -0.53, 0, 0.62, 1]],
            [size * k for k in [0.04, 0.87, 1.03, 0.82, 0.04]],
            n,
        )

    def build(self):
        mesh = bpy.data.meshes.new(self.name)
        mesh.from_pydata(self.points, [], self.faces)
        mesh.update()
        mesh.materials.append(ink)
        mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
        self.obj = bpy.data.objects.new(self.name, mesh)
        scene.collection.objects.link(self.obj)


# Asymmetric braided spine, a narrow pelvis and a hollow cage of loose ribs.
body = Link("Позвоночник")
body.wire(
    [
        (0, 0, 0),
        (0.04, 0, 0.18),
        (-0.035, 0, 0.43),
        (-0.023, 0, 0.58),
        (0, 0, 0.73),
        (0, 0, 0.91),
    ],
    [0.07, 0.048, 0.03, 0.046, 0.069, 0.055],
    8,
)
for i in range(5):
    body.cable(
        [
            (0.048 * sin(i * 3 + t * 10), 0.059 * cos(i * 3 + t * 10), t * 0.85)
            for t in np.linspace(0, 1, 14)
        ],
        rand(0.008, 0.015),
    )
body.cable([(0, -0.16, 0.02), (0, 0, 0), (0, 0.155, 0.029)], 0.035, 0.04)
body.cable(
    [(-0.03, -0.256, 0.72), (0.025, 0, 0.775), (0.005, 0.252, 0.722)], 0.045, 0.036, 7
)
for s in [-1, 1]:
    for j in range(5):
        z = 0.44 + 0.062 * j
        w = 0.11 + 0.019 * j
        body.cable(
            [
                (-0.055, 0, z),
                (-0.104, s * w * 0.68, z + 0.02),
                (-0.05, s * w, z),
                (0.08, s * w, z - 0.026),
                (0.138, s * w * 0.51, z - 0.061),
                (0.07, 0, z - 0.096),
            ],
            0.018,
            0.008,
        )
    body.cable(
        [
            (0, s * 0.22, 0.73),
            (-0.12, s * 0.30, 0.77),
            (-0.24, s * 0.31, 0.53),
            (-0.23, s * 0.28, 0.42),
            (-0.154, s * 0.24, 0.37),
        ],
        0.015,
        0.002,
    )
    body.cable(
        [
            (0, 0, 0.41),
            (-0.085, s * 0.15, 0.35),
            (-0.13, s * 0.17, 0.14),
            (0.02, s * 0.13, 0.03),
        ],
        0.012,
    )

# The reference has a dense, featureless tangle above the bare shoulders.
head = Link("Узел")
head.wire(
    [
        (-0.03, 0, -0.12),
        (-0.014, 0, -0.055),
        (0, 0, 0.025),
        (0.02, 0, 0.105),
        (0.04, 0, 0.136),
    ],
    [0.045, 0.116, 0.14, 0.10, 0.01],
    10,
)
for j in range(19):
    a0 = rand(-2, 2)
    w, h = rand(0.115, 0.196), rand(0.073, 0.168)
    skew = rand(-0.8, 0.8)
    head.cable(
        [
            (
                w * cos(a),
                0.86 * w * sin(a) * cos(skew) - h * cos(a * 2) * sin(skew),
                h * sin(a + skew) * 0.76 + 0.05 * cos(3 * a + j),
            )
            for a in np.linspace(a0, a0 + 7, 17)
        ],
        rand(0.012, 0.024),
        0.008,
    )
for i in range(9):
    y, z = rand(-0.14, 0.14), rand(-0.14, 0.16)
    head.cable(
        [
            (0.09, y, z * 0.45),
            (-0.08, y, z),
            (-0.19, y * 0.8, z + 0.013),
            (-rand(0.28, 0.50), y * 1.35, z + rand(-0.095, 0.06)),
        ],
        0.015,
        0.003,
    )
head.cable(
    [
        (-0.13, 0, 0),
        (-0.23, -0.02, 0.08),
        (-0.33, 0.01, 0.03),
        (-0.28, 0.02, -0.04),
        (-0.16, 0, -0.095),
    ],
    0.016,
)


# Each joint has a heavy load-bearing core and several finer, slack wires.
def limb(name, length, radius, s):
    link = Link(name)
    link.knot((0, 0, 0), radius * 1.31)
    link.wire(
        [
            (0, 0, 0),
            (0.018, 0, length * 0.26),
            (-0.017, s * 0.009, length * 0.77),
            (0, 0, length),
        ],
        [radius * 0.93, radius * 0.73, radius * 0.54, radius * 0.72],
        7,
    )
    for i in range(3):
        spread = rand(0.019, 0.052)
        link.cable(
            [
                (
                    spread * sin(i * 2 + t * 6) * sin(t * 3.14),
                    spread * cos(i * 2 + t * 6) * sin(t * 3.14),
                    length * t,
                )
                for t in np.linspace(0, 1, 8)
            ],
            0.009,
            0.006,
        )
    link.cable(
        [
            (0, 0, 0.02),
            (0.065, s * 0.035, length * 0.4),
            (0.05, 0, length * 0.63),
            (0, 0, length),
        ],
        0.011,
        0.006,
    )
    return link


for s, side in [(-1, "П"), (1, "Л")]:
    limb("Бедро " + side, 0.65, 0.051, s)
    limb("Голень " + side, 0.65, 0.044, s)
    foot = Link("Стопа " + side)
    foot.knot((0, 0, 0), 0.044)
    for j in [-1, 0, 1]:
        foot.cable(
            [
                (-0.058, 0, -0.032),
                (0, j * 0.023, 0),
                (0.091, j * 0.047, -0.034),
                (0.208 - 0.032 * abs(j), j * 0.063, -0.052),
            ],
            0.023,
            0.008,
        )
    limb("Плечо " + side, 0.74, 0.043, s)
    arm = limb("Предплечье " + side, 0.84, 0.034, s)
    for j in range(4):
        t = (j - 1.5) * 0.032
        arm.cable(
            [
                (0, 0, 0.77),
                (0.016, t, 0.89),
                (-0.046 + t, t * 1.46, rand(0.97, 1.09)),
                (-0.124 + t, t * 1.73, rand(1.11, 1.21)),
            ],
            0.012,
            0.003,
        )
    arm.cable(
        [(0, 0, 0.42), (0.08, 0.02, 0.65), (0.027, 0.034, 0.98), (0.13, 0, 1.16)],
        0.009,
        0.002,
    )

for link in links:
    link.build()


def span(a, b, length):
    z = (b - a).normalized()
    x = Vector((0, 1, 0)).cross(z).normalized()
    return (
        Matrix.Translation(a)
        @ Matrix((x, z.cross(x), (b - a) / length)).transposed().to_4x4()
    )


def joint(a, b, length, bend):
    v = b - a
    axis = Vector((v.z, 0, -v.x)).normalized()
    return (a + b) * 0.5 - axis * (
        bend * sqrt(max(0, length * length - 0.25 * v.length_squared))
    )


def stride(t):
    # A planted foot travels backwards in model space at floor speed.
    # Lift the heel sharply, fold the knee, then reach for the next step.
    a = tau * t
    hip = Vector((0, 0, 1.135 - 0.067 * sin(2 * a)))
    shoulder = hip + Vector(
        (0.315 + 0.042 * sin(2 * a), 0.046 * sin(a), 0.742 - 0.034 * cos(2 * a))
    )
    neck = shoulder + Vector((0.09, 0, 0.14))
    yield span(hip, neck, 0.91)
    yield Matrix.Translation(
        neck + Vector((0.063, 0.01 * cos(a), 0.066))
    ) @ Matrix.Rotation(0.25 + 0.11 * sin(2 * a + 0.5), 4, "Y")
    for s in [-1, 1]:
        phase = (t + (0.5 if s > 0 else 0)) % 1
        swing = cos(tau * (phase + 0.1))
        root = hip + Vector((0.046 * swing, s * 0.126, 0))
        keys = [0, 0.14, 0.28, 0.40, 0.55, 0.69, 0.83, 0.94, 1]
        x = np.interp(
            phase, keys, [0.48, -0.00125, -0.4825, -0.87, -0.62, 0.02, 0.56, 0.67, 0.48]
        )
        z = np.interp(
            phase, keys, [0.061, 0.061, 0.061, 0.352, 0.67, 0.5, 0.317, 0.146, 0.061]
        )
        foot = Vector((x, s * 0.16, z))
        knee = joint(root, foot, 0.65, 1)
        knee.y += s * 0.065
        yield span(root, knee, 0.65)
        yield span(knee, foot, 0.65)
        yield Matrix.Translation(foot) @ Matrix.Rotation(
            0.85 * max(0, sin((phase - 0.28) * tau)), 4, "Y"
        )
        root = shoulder + Vector((-0.095 * swing, s * 0.226, -0.025))
        sweep = sin(tau * (phase - 0.27))
        wrist = root + Vector(
            (0.86 * sweep - 0.10, s * 0.06, -1.34 + 0.31 * sweep * sweep)
        )
        elbow = joint(root, wrist, 0.79, -1)
        elbow.y += 0.084 * s
        yield span(root, elbow, 0.74)
        yield span(elbow, wrist, 0.84)


poses = []
for frame in range(scene.frame_end + 1):
    matrices = list(stride(frame / scene.frame_end))
    poses.append(matrices)
    for link, matrix in zip(links, matrices, strict=True):
        obj = link.obj
        obj.rotation_mode = "QUATERNION"
        obj.matrix_world = matrix
        for key in ("location", "rotation_quaternion", "scale"):
            obj.keyframe_insert(data_path=key, frame=frame + 1)
scene.frame_set(1)
build = Path("build")
build.mkdir(exist_ok=True)
bpy.ops.wm.save_as_mainfile(
    filepath=str((build / "За поворотом.blend").resolve()), compress=True
)

vertices, triangles, attributes = [], [], []
for index, link in enumerate(links):
    mesh = link.obj.data
    offset = len(vertices)
    vertices.extend(v.co[:] for v in mesh.vertices)
    attributes.extend((index, c) for c in link.tint)
    mesh.calc_loop_triangles()
    triangles.extend(
        [offset + i for i in face.vertices] for face in mesh.loop_triangles
    )
assert len(vertices) < 65536
with gzip.GzipFile("docs/runner.bin", "wb", mtime=0) as out:
    out.write(
        np.array(
            [len(vertices), len(triangles), len(links), scene.frame_end], "<u4"
        ).tobytes()
    )
    out.write(np.array(poses, "<f4").transpose(0, 1, 3, 2).tobytes())
    out.write(np.rint(np.array(vertices) * 10000).astype("<i2").tobytes())
    out.write(np.array(attributes, "u1").tobytes())
    out.write(np.array(triangles, "<u2").tobytes())
print("Runner", len(links), "links", len(vertices), "vertices", len(triangles), "faces")
