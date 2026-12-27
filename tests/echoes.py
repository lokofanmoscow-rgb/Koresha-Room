"""Run in Blender against the generated Backrooms scene (see README)."""

import bpy

scene = bpy.data.scenes["Закулисье"]
depsgraph = bpy.context.evaluated_depsgraph_get()
meshes = [obj for obj in scene.objects if obj.type == "MESH"]

for label, room in [
    ("Дубовый стол", "room"),
    ("Проигрыватель", "slava"),
    ("Шкаф", "damir"),
    ("Кровать", "kirill"),
    ("Рабочее кресло", "sergey"),
    ("Берёзовый стеллаж", "valera"),
]:
    owners = {
        obj.name.split(" • ")[0] for obj in meshes if " • " + label in obj.name
    }
    assert owners == {room}, (label, owners)

# Trace through each pane, avoiding its own surface. The next hit should
# be wallpaper, not a second pane, a picture, or a distant perimeter wall.
panes = 0
for obj in meshes:
    if not obj.active_material or not obj.active_material.name.startswith("63 •"):
        continue
    for face in obj.data.polygons:
        point = obj.matrix_world @ face.center
        direction = -(obj.matrix_world.to_3x3() @ face.normal)
        hit, _, _, _, other, _ = scene.ray_cast(
            depsgraph, point + 0.01 * direction, direction, distance=0.3
        )
        assert hit and other.active_material.name.startswith("52 •"), (point, other)
        panes += 1

assert panes == 11, panes
print("Verified six sets of furnishings and", panes, "wall-backed panes")
