"""A sliding lift, two landings and a linked run of numbered doors.
Metres, +Y leads out of the car on both levels. The lower landing rotates
by 180 degrees in the Blender plan of the labyrinth.
"""

import gzip
import json
from math import pi
import bpy
import numpy as np

LANDING_X, OPENING = 13.2, 0.72
COUNT, PITCH, START, FIRST = 112, 1.68, 3.25, 9993783
PAINT, STEEL, CHROME, LAMP, CALL, DISPLAY, PILE, NUMBER, TIMBER, WHITE_FLOOR = range(10)


def build_lift(root, maze, depth, groups, pose, box, rod, grid):
    def slab(color, xyz, size, kind=PAINT, bevel=0):
        box(color, xyz, size, kind, bevel, step=4)

    def panel(color, x, y, z, width, height, kind, outward=False):
        half = width * (-0.5 if outward else 0.5)
        grid(
            color,
            [
                [[x - half, y, a], [x + half, y, a]]
                for a in (z - height / 2, z + height / 2)
            ],
            kind,
        )

    def disc(x, y, z, radius, length, color, kind=CHROME):
        rod(color, (x, y, z), (x, y + length, z), radius, kind, sides=32)

    nickel, bronze, black, light = "b9b6ac", "bd9562", "28232a", "fff7ce"
    pose("portal")
    for s in (-1, 1):
        # Deep returns conceal the sliding leaves on both sides.
        slab(black, (s * 0.746, 0, 1.19), (0.17, 0.05, 2.38))
        slab(bronze, (s * 0.741, 0.035, 1.18), (0.145, 0.065, 2.36), STEEL, 0.006)
        slab(nickel, (s * 0.685, -0.088, 1.15), (0.07, 0.20, 2.30), STEEL, 0.005)
        slab(black, (s * 0.70, -0.218, 1.15), (0.15, 0.06, 2.30))
        slab(nickel, (s * 0.83, -0.267, 1.155), (0.36, 0.044, 2.31), STEEL, 0.003)
        slab("f2ce89", (s * 0.79, 0.069, 1.17), (0.009, 0.005, 2.34), CHROME)
    slab(bronze, (0, 0.026, 2.32), (1.63, 0.092, 0.146), STEEL, 0.006)
    slab(black, (0, -0.13, 2.315), (1.36, 0.3, 0.13))
    slab(nickel, (0, -0.269, 2.309), (1.35, 0.04, 0.12), STEEL)
    slab(black, (0, 0.042, 2.54), (0.43, 0.066, 0.175), STEEL, 0.008)
    panel("101014", 0, 0.076, 2.54, 0.401, 0.151, DISPLAY, True)
    slab(black, (0, -0.27, 2.39), (0.385, 0.05, 0.14), STEEL, 0.005)
    panel("101014", 0, -0.298, 2.39, 0.364, 0.127, DISPLAY)
    slab(nickel, (0, -0.108, 0.003), (1.38, 0.33, 0.009), STEEL)
    for i in range(7):
        slab(black, (0, 0.026 - i * 0.045, 0.008), (1.34, 0.009, 0.002))

    pose("call")
    slab(black, (-0.992, 0.013, 1.2), (0.18, 0.032, 0.365), PAINT, 0.009)
    slab(bronze, (-0.992, 0.034, 1.2), (0.171, 0.021, 0.35), STEEL, 0.008)
    for z in (1.055, 1.345):
        disc(-0.992, 0.044, z, 0.007, 0.003, nickel)
        slab("46382a", (-0.992, 0.048, z), (0.009, 0.002, 0.0017))
    disc(-0.992, 0.043, 1.2, 0.063, 0.01, black)
    disc(-0.992, 0.053, 1.2, 0.055, 0.005, light, CALL)
    disc(-0.992, 0.058, 1.2, 0.046, 0.006, nickel)
    for s in (-1, 1):
        rod(
            "44382d",
            (-0.992 + s * 0.02, 0.065, 1.192),
            (-0.992, 0.065, 1.213),
            0.004,
            PAINT,
        )

    for s, name in [(-1, "left"), (1, "right")]:
        pose(name)
        slab("242126", (s * 0.345, -0.211, 1.139), (0.69, 0.049, 2.27))
        for side in (-1, 1):
            slab(
                "b7ada0",
                (s * 0.346, -0.211 + side * 0.025, 1.14),
                (0.685, 0.015, 2.255),
                STEEL,
                0.004,
            )
            slab(
                "d1c3aa",
                (s * 0.018, -0.211 + side * 0.033, 1.14),
                (0.015, 0.002, 2.25),
                CHROME,
            )
    pose("car")
    slab("413e40", (0, -1.304, -0.014), (2.12, 2.078, 0.028))
    slab("73665e", (0, -1.305, 0.001), (1.86, 1.826, 0.003), PILE)
    slab("484544", (0, -1.31, 2.56), (2.16, 2.18, 0.075))
    for s in (-1, 1):
        slab(nickel, (s * 0.947, -1.31, 0.003), (0.019, 1.9, 0.004), STEEL)
        slab(nickel, (0, -1.31 + s * 0.944, 0.003), (1.91, 0.018, 0.004), STEEL)
        slab(nickel, (s * 1.04, -1.31, 1.25), (0.08, 2.11, 2.54), STEEL)
        slab(nickel, (s * 0.85, -0.252, 1.26), (0.33, 0.077, 2.52), STEEL)
        slab("4e433d", (s * 0.966, -1.31, 0.076), (0.067, 2.04, 0.15), STEEL)
        for i in range(4):
            slab(
                "8d5030",
                (s * 0.994, -0.55 - 0.5 * i, 1.31),
                (0.033, 0.486, 2.29),
                TIMBER,
                0.004,
            )
        for y in (-0.64, -1.3, -1.99):
            rod(nickel, (s * 0.985, y, 0.905), (s * 0.9, y, 0.905), 0.018, CHROME)
        rod(
            nickel,
            (s * 0.90, -0.45, 0.905),
            (s * 0.90, -2.16, 0.905),
            0.028,
            CHROME,
            sides=24,
        )
        for y in (-0.78, -1.79):
            slab("302820", (s * 0.466, y, 2.509), (0.903, 0.96, 0.043), STEEL, 0.01)
            slab(light, (s * 0.466, y, 2.481), (0.851, 0.901, 0.025), LAMP, 0.01)
    slab(nickel, (0, -2.34, 1.261), (2.07, 0.08, 2.534), STEEL)
    slab(nickel, (0, -0.24, 2.432), (1.4, 0.076, 0.203), STEEL)
    for i in range(4):
        slab(
            "8d5030", (-0.75 + i * 0.5, -2.29, 1.31), (0.486, 0.04, 2.29), TIMBER, 0.004
        )
    rod(nickel, (-0.906, -2.19, 0.905), (0.906, -2.19, 0.905), 0.028, CHROME, sides=24)
    for x in (-0.79, 0, 0.79):
        rod(nickel, (x, -2.295, 0.905), (x, -2.19, 0.905), 0.018, CHROME)
    # Speaker grille, inspection light and the two stops.
    slab(black, (0.825, -0.298, 1.32), (0.223, 0.024, 0.72), STEEL, 0.008)
    for i in range(6):
        slab("0e0a09", (0.825, -0.311, 1.548 + i * 0.013), (0.123, 0.002, 0.006))
    for z in (1.135, 1.287):
        disc(0.825, -0.311, z, 0.053, -0.007, bronze)
        disc(0.825, -0.318, z, 0.044, -0.005, nickel, STEEL)
    for s in (-1, 1):
        rod(
            light,
            (0.825 + s * 0.019, -0.325, 1.279),
            (0.825, -0.325, 1.3),
            0.0035,
            LAMP,
        )
        rod(
            light,
            (0.825 + s * 0.019, -0.325, 1.143),
            (0.825, -0.325, 1.122),
            0.0035,
            LAMP,
        )
    # Upper vestibule. The wall is pierced at both stops.
    paint, trim = "f7f4f6", "fefaff"
    pose("lobby")
    for s in (-1, 1):
        slab(paint, (s * 1.16, -0.05, 1.43), (0.88, 0.1, 2.86))
    slab(paint, (0, -0.05, 2.61), (1.44, 0.1, 0.50))

    def section(length):
        slab("777278", (0, length / 2, -0.024), (3.2, length, 0.048), PILE)
        slab("e4dee1", (0, length / 2, 2.88), (3.2, length, 0.04))
        for s in (-1, 1):
            slab(paint, (1.59 * s, length / 2, 1.43), (0.08, length, 2.86))
            slab("817777", (1.54 * s, length / 2, 0.055), (0.03, length, 0.11))
        slab("aea9ab", (0, length / 2, 2.846), (0.45, 0.82, 0.028), STEEL, 0.006)
        slab("fffaff", (0, length / 2, 2.827), (0.425, 0.789, 0.016), LAMP, 0.004)

    section(START)
    pose("gallery")
    section(PITCH)
    pose("jamb")
    slab(paint, (0, 0, 2.535), (3.1, 0.128, 0.65))
    for s in (-1, 1):
        slab(paint, (s * 1.049, 0, 1.105), (1.002, 0.128, 2.21))
        slab("796e70", (s * 1.06, -0.071, 0.054), (0.95, 0.018, 0.108))
        slab(trim, (s * 0.572, 0, 1.107), (0.083, 0.184, 2.214), PAINT, 0.008)
        slab("d9d3d4", (s * 0.602, -0.092, 1.11), (0.015, 0.018, 2.22), PAINT, 0.004)
    slab(trim, (0, 0, 2.218), (1.227, 0.183, 0.081), PAINT, 0.008)
    slab("d9d3d4", (0, -0.092, 2.249), (1.22, 0.018, 0.014), PAINT, 0.004)
    # The return journey sees the reverse face of every lintel.
    panel("ffffff", 0, -0.065, 2.52, 1.39, 0.345, NUMBER)
    panel("ffffff", 0, 0.065, 2.52, 1.39, 0.345, NUMBER, True)
    # A shallow reveal and a metal sill frame the opening on the white side.
    pose("threshold")
    for s in (-1, 1):
        slab("c9c4c9", (s * 0.639, 0.087, 1.143), (0.076, 0.075, 2.286), PAINT, 0.006)
        slab(trim, (s * 0.589, 0.107, 1.106), (0.071, 0.061, 2.212), PAINT, 0.006)
        slab("79747a", (s * 1.11, 0.072, 0.054), (0.87, 0.016, 0.108))
    slab("c9c4c9", (0, 0.087, 2.267), (1.355, 0.075, 0.05), PAINT, 0.006)
    slab(trim, (0, 0.107, 2.224), (1.249, 0.061, 0.059), PAINT, 0.006)
    slab("b6b3b0", (0, 0.064, 0.005), (1.122, 0.185, 0.01), STEEL, 0.002)
    for y in (0.045, 0.079, 0.113):
        slab("716e71", (0, y, 0.011), (1.08, 0.007, 0.002))
    # A white receiving plane for the local shadow around the jamb.
    grid("ffffff", [[[-5, y, 0], [5, y, 0]] for y in (0, 5)], WHITE_FLOOR)

    # Leaf origin is on the hinge line. Both sides of the lock have a
    # turned chrome rose, tapered stem, round knob and recessed key slot.
    pose("leaf")
    slab("f5f2f4", (0.529, 0.021, 1.093), (1.054, 0.046, 2.167), PAINT, 0.004)
    for z in (0.21, 1.08, 1.951):
        rod(nickel, (0, 0, z), (0, 0, z + 0.115), 0.012, CHROME)
    for s in (-1, 1):
        y = 0.021 + s * 0.024
        disc(0.944, y, 1.041, 0.067, 0.01 * s, nickel)
        disc(0.944, y + 0.01 * s, 1.041, 0.047, 0.01 * s, "878789")
        disc(0.944, y + 0.02 * s, 1.041, 0.022, 0.038 * s, nickel)
        t, a = np.meshgrid(np.linspace(0, 2 * pi, 25), np.linspace(-pi / 2, pi / 2, 15))
        n = np.stack((np.cos(a) * np.cos(t), np.cos(a) * np.sin(t), np.sin(a)), axis=2)
        grid(
            "dfdbdb",
            np.array([0.944, y + s * 0.085, 1.041]) + n * [0.054, 0.046, 0.054],
            CHROME,
            n=n,
        )
        disc(0.944, y + 0.13 * s, 1.041, 0.019, 0.002 * s, nickel)
        slab("4e4845", (0.944, y + 0.133 * s, 1.041), (0.005, 0.002, 0.022))
    export_lift(root, maze, depth, groups)


def orbit(fps):
    # Approach the last door head on, then round the corner and follow
    # a closed path entirely on its white side. Both position and speed
    # match at the join and at the seam of the repeating movement.
    radius, lap, approach = 37, 36, 10
    t = np.arange((approach + lap) * fps + 1) / fps
    f = np.minimum(t / approach, 1)
    w = 2 * pi / lap
    theta = w * (t - approach)
    # Accelerate sideways over the last four seconds of the approach.
    turn = np.clip((t - 6) / 4, 0, 1)
    center = 2 * w * radius
    x = np.where(t < approach, center * turn**2, center + radius * np.sin(theta))
    y = np.where(
        t < approach, 204 - 155 * f * f * (3 - 2 * f), 86 - radius * np.cos(theta)
    )
    dx, dy = np.diff(x), np.diff(y)
    yaw = np.unwrap(np.arctan2(dx, -dy))
    arc = np.r_[0, np.cumsum(np.hypot(dx, dy))]
    # Duplicate the first tangent of the circle one revolution later.
    route = np.stack((x, y, np.r_[yaw, yaw[approach * fps] + 2 * pi], arc), axis=1)
    return dict(fps=fps, repeat=approach * fps, keys=route.round(6).tolist())


def export_lift(root, maze, depth, groups):
    upper = bpy.data.scenes.new("9,993,783")
    upper.render.engine = "CYCLES"
    upper.world = bpy.data.worlds.new("Белый свет")
    upper.world.color = (1, 1, 1)
    upper.view_settings.view_transform = "Standard"
    upper.render.fps = 30
    upper.frame_end = 300
    upper.cycles.use_denoising = False
    data = dict(
        x=LANDING_X,
        depth=depth,
        start=START,
        pitch=PITCH,
        count=COUNT,
        first=FIRST,
        orbit=orbit(upper.render.fps),
        parts={},
    )
    templates = {}

    def obj(scene, name, asset=None, pos=(0, 0, 0), parent=None):
        o = bpy.data.objects.new(name, asset)
        scene.collection.objects.link(o)
        o.parent = parent
        o.location = pos
        return o

    for (name, c, k), items in groups.items():
        points, normals, uv, quads = zip(*items)
        offsets = np.cumsum([0] + [len(p) for p in points[:-1]])
        q = np.concatenate([f + o for f, o in zip(quads, offsets)]).astype("i")
        p, n, t = map(np.concatenate, (points, normals, uv))
        me = bpy.data.meshes.new(name)
        me.from_pydata(p.tolist(), [], q.tolist())
        me.update()
        me.polygons.foreach_set("use_smooth", np.ones(len(q), dtype=bool))
        me.normals_split_custom_set_from_vertices(n.tolist())
        me.uv_layers.new().data.foreach_set("uv", t[q].astype("f").ravel())
        m = bpy.data.materials.new(name + " " + c)
        m.use_nodes = True
        bs = m.node_tree.nodes.get("Principled BSDF")
        color = list(bytes.fromhex(c))
        m.diffuse_color = tuple((a / 255) ** 2.2 for a in color) + (1,)
        bs.inputs["Base Color"].default_value = m.diffuse_color
        if k in (STEEL, CHROME):
            bs.inputs["Metallic"].default_value = 0.84
            bs.inputs["Roughness"].default_value = 0.16 if k == CHROME else 0.34
        if k in (LAMP, CALL, WHITE_FLOOR):
            bs.inputs["Emission Color"].default_value = m.diffuse_color
            bs.inputs["Emission Strength"].default_value = 1 if k == WHITE_FLOOR else 4
        me.materials.append(m)
        templates.setdefault(name, []).append(me)
        # One draw per moving part. 0.1 mm positions, signed normals, and
        # the material index in the fourth byte of the colour attribute.
        batch = data["parts"].setdefault(name, dict(p=[], n=[], c=[], uv=[], i=[]))
        base = len(batch["p"]) // 3
        batch["p"].extend(np.rint(p * 10000).astype(int).ravel().tolist())
        batch["n"].extend(np.rint(n * 127).astype(int).ravel().tolist())
        batch["c"].extend((color + [k]) * len(p))
        batch["uv"].extend(np.rint(t * 255).astype(int).ravel().tolist())
        batch["i"].extend((base + q[:, [0, 1, 2, 0, 2, 3]]).ravel().tolist())
    with gzip.open(root / "docs/lift.bin", "wt", compresslevel=7) as f:
        json.dump(data, f, separators=(",", ":"))

    def instance(sc, name, xyz=(0, 0, 0), parent=None):
        node = obj(sc, name, None, xyz, parent)
        for mesh in templates[name]:
            obj(sc, name, mesh, parent=node)
        return node

    for sc in (maze, upper):
        landing = obj(sc, "Лифт")
        if sc == maze:
            landing.location = (LANDING_X, depth, 0)
            landing.rotation_euler.z = pi
            instance(sc, "call", parent=landing)
        for name in ("portal", "car", "left", "right"):
            part = instance(sc, name, parent=landing)
            if name in ("left", "right"):
                for frame, travel in ((1, 0), (35, 0.674)):
                    part.location.x = travel * (-1 if name == "left" else 1)
                    part.keyframe_insert(data_path="location", frame=frame)
    instance(upper, "lobby")
    ink = bpy.data.materials.new("Номер")
    ink.diffuse_color = (0.012, 0.01, 0.015, 1)
    for i in range(COUNT):
        y = START + PITCH * i
        if i + 1 < COUNT:
            instance(upper, "gallery", (0, y, 0))
        instance(upper, "jamb", (0, y, 0))
        text = bpy.data.curves.new("Номер", "FONT")
        text.body = f"{FIRST - i:,}"
        text.align_x = text.align_y = "CENTER"
        text.size = 0.259
        text.materials.append(ink)
        label = obj(upper, text.body, text, (0, y - 0.066, 2.52))
        label.rotation_euler.x = pi / 2
        back = obj(upper, text.body, text, (0, y + 0.066, 2.52))
        back.rotation_euler = (pi / 2, 0, pi)
        door = instance(upper, "leaf", (-0.53, y - 0.034, 0))
        for frame, angle in [(0, 0), (14, pi / 2)]:
            door.rotation_euler.z = angle
            door.keyframe_insert(
                data_path="rotation_euler",
                frame=46 + (int(21 + (i - 1) * 1.74) if i else 0) + frame,
            )
    instance(upper, "threshold", (0, y, 0))
    cam = obj(upper, "Верхний этаж", bpy.data.cameras.new("Коридор"), (0, 0.61, 1.52))
    cam.rotation_euler = (pi / 2 - 0.052, 0, 0)
    cam.data.lens = 25
    cam.data.clip_end = 650
    upper.camera = cam
    model = root / "build/Рыжик.blend"
    if model.exists():
        with bpy.data.libraries.load(str(model), link=False) as (source, dest):
            dest.objects = source.objects
        rig = next(o for o in dest.objects if o.type == "ARMATURE")
        giant = obj(upper, "Мявс × 100")
        keys = data["orbit"]["keys"]
        upper.frame_end = 300 + len(keys) - 1
        for frame, (px, py, angle, arc) in enumerate(keys, 300):
            giant.location = (px, y + py, 0)
            giant.rotation_euler.z = angle
            giant.keyframe_insert("location", frame=frame)
            giant.keyframe_insert("rotation_euler", index=2, frame=frame)
        # Drive the existing 30-frame step by arc length. The action
        # contains four strides and can be cycled during the entire lap.
        distances = np.array(keys)[:, 3]
        for fc in rig.animation_data.action.fcurves:
            frames = np.array([k.co.x for k in fc.keyframe_points])
            values = np.array([k.co.y for k in fc.keyframe_points])
            ticks = np.arange(0, len(keys), 3)
            values = np.interp(1 + (distances[ticks] / 24 * 30) % 120, frames, values)
            fc.keyframe_points.clear()
            fc.keyframe_points.add(len(ticks))
            fc.keyframe_points.foreach_set(
                "co", np.stack((ticks + 300, values), axis=1).astype("f").ravel()
            )
            fc.update()
        for part in rig.children:
            if part.data.shape_keys:
                for fc in part.data.shape_keys.animation_data.action.fcurves:
                    fc.modifiers.new("CYCLES")
        close = obj(
            upper, "Из тумана", bpy.data.cameras.new("Мявс"), (0, y + 0.4, 1.52)
        )
        close.rotation_euler = (pi / 2 + 0.22, 0, 0)
        close.data.lens = 17
        close.data.clip_end = 650
        upper.timeline_markers.new("Двери", frame=1).camera = cam
        upper.timeline_markers.new("Мявс", frame=300).camera = close
        rig.parent = giant
        for o in [rig, *rig.children]:
            upper.collection.objects.link(o)
