"""Export the supplied Dreamcore-01-Home scene with Blender 4.3 (Z up).

Only evaluated geometry, the Light vertex colours, transforms and collision
boxes are used. No text blocks, scripts, cameras or reference images ship.
"""

import gzip
import json
import struct
from collections import defaultdict
from pathlib import Path

import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

scene = bpy.context.scene
scene.frame_set(1)
assert scene.get("level_id") == "meadow"
groups = defaultdict(list)
patches = defaultdict(list)
terrain = []
boxes = []
rotors = []


def array(source, field, size, dtype="f"):
    a = np.empty((len(source), size), dtype)
    source.foreach_get(field, a.ravel())
    return a


def geometry(obj, local=False):
    mesh = obj.data
    xyz = array(mesh.vertices, "co", 3)
    if not local:
        mat = np.array(obj.matrix_world)
        xyz = xyz @ mat[:3, :3].T + mat[:3, 3]
    attr = mesh.color_attributes["Light"]
    assert attr.domain == "POINT"
    colors = array(attr.data, "color_srgb", 4)[:, :3]
    indices = array(mesh.loop_triangles, "vertices", 3, "i")
    return xyz, np.rint(colors * 255).astype("u1"), indices


for obj in scene.objects:
    if obj.name.endswith("Зелёная дверь"):
        continue  # Keep the garden open behind the landing spot.
    if "game_box" in obj:
        x, y, w, h, angle = obj["game_box"]
        boxes.append([x, -y, w, h, -angle])
    if obj.type != "MESH" or obj.hide_render:
        continue
    name = obj.name
    collection = obj.users_collection[0].name
    kind = "land"
    if collection.startswith("Трава вдоль"):
        # Linked patches along the 150 m path share a single vertex buffer.
        patches[obj.data].append(obj)
        continue
    if collection.startswith("Трава"):
        kind = "grass"
    elif name.startswith("Лопасти"):
        rotors.append(obj)
        continue
    elif name == "Синий полдень":
        kind = "sky"
    elif name == "Тёмный проход":
        kind = "hall"
    elif name.endswith("•  Выход") and not name.startswith("Коробка"):
        kind = "door"
    elif name.startswith("Берег"):
        kind = "pool"
    part = geometry(obj)
    if collection.startswith("05 "):
        terrain.append(part)
    if kind == "grass":
        # Separate batches for distance culling.
        groups[(kind, name)].append(part)
    else:
        groups[(kind, "")].append(part)


def merge(parts):
    vertices, colors, triangles = [], [], []
    offset = 0
    for xyz, rgb, tri in parts:
        vertices.append(xyz)
        colors.append(rgb)
        triangles.append(tri + offset)
        offset += len(xyz)
    return tuple(map(np.concatenate, (vertices, colors, triangles)))


def heights():
    # Sample the actual triangles, including the depression between hills.
    xyz, _, tri = merge(terrain)
    tree = BVHTree.FromPolygons(xyz.tolist(), tri.tolist(), all_triangles=True)
    data = np.empty((481, 481), dtype="<i2")
    for row in range(481):
        for col in range(481):
            hit = tree.ray_cast((col - 240, row - 200, 30), (0, 0, -1))[0]
            data[row, col] = round(hit.z * 1000) if hit else -32768
    # Fill rare samples on the exact boundary of adjacent terrain meshes.
    for j, i in zip(*np.where(data == -32768)):
        data[j, i] = data[max(0, j - 1) : j + 2, max(0, i - 1) : i + 2].max()
    assert data.min() > -10000
    return data


def matrix(obj):
    return [round(float(x), 6) for x in np.array(obj.matrix_world).ravel()]


def delta(a):
    values = np.asarray(a, dtype="<i4").ravel()
    return np.diff(values, prepend=np.int32(0)).tobytes()


parts = []
payload = [heights().tobytes()]


def write(kind, mesh, precision=2000, **extra):
    xyz, rgb, tri = mesh
    parts.append(
        dict(kind=kind, n=len(xyz), count=tri.size, precision=precision, **extra)
    )
    payload.extend([delta(np.rint(xyz.T * precision)), rgb.T.tobytes(), delta(tri)])


for (kind, _), group in groups.items():
    write(kind, merge(group))
for linked in patches.values():
    write("path", geometry(linked[0], True), transforms=[matrix(o) for o in linked])
for o in rotors:
    # Preserve the axis of the hub and its original speed in radians/sec.
    m = np.array(o.matrix_world)
    curve = next(
        f for f in o.animation_data.action.fcurves if f.data_path == "rotation_euler"
    )
    rate = (
        (curve.evaluate(2) - curve.evaluate(1))
        * scene.render.fps
        / scene.render.fps_base
    )
    axis = m[:3, curve.array_index]
    write(
        "rotor",
        geometry(o),
        center=m[:3, 3].tolist(),
        axis=(axis / np.linalg.norm(axis)).tolist(),
        rate=rate,
    )

# Retain local coordinates and finer quantization for the whiskers and eyes.
# Only load our generated meshes. No second world or camera enters the field.
dog = Path("build/Собака.blend")
with bpy.data.libraries.load(str(dog.resolve())) as (source, dest):
    dest.objects = sorted(source.objects)
surfaces = defaultdict(list)
textures = defaultdict(list)
for obj in dest.objects:
    if obj.type == "MESH":
        kind = obj.data.materials[0].name
        surfaces[kind].append(geometry(obj, True))
        attr = obj.data.attributes.get("CoatUV")
        textures[kind].append(
            array(attr.data, "vector", 3)
            if attr
            else np.zeros((len(obj.data.vertices), 3), "f")
        )
for surface, meshes in surfaces.items():
    uv = np.concatenate(textures[surface])
    mapped = bool(uv[:, 2].any())
    write("dog_" + surface, merge(meshes), precision=12000, mapped=mapped)
    if mapped:
        payload.append(np.rint(uv * 65535).astype("<u2").tobytes())


assert len(rotors) == 22 and len(boxes) == 56
meta = json.dumps({"parts": parts, "boxes": boxes}, separators=(",", ":")).encode()
file = Path("docs/meadow.bin")
with (
    file.open("wb") as raw,
    gzip.GzipFile(fileobj=raw, mode="wb", mtime=0, compresslevel=6) as out,
):
    out.write(struct.pack("<I", len(meta)))
    out.write(meta)
    for block in payload:
        out.write(block)
print("Meadow", len(parts), sum(r["n"] for r in parts), file.stat().st_size)
