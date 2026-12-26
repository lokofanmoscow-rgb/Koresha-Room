import numpy as np, gzip, struct, sys

with open("build/mesh.bin", "rb") as f:
    nv, nq = np.fromfile(f, "<u4", 2)
    v = np.fromfile(f, "<f4", nv * 12).reshape(nv, 12)
    q = np.fromfile(f, "<i4", nq * 4).reshape(nq, 4)
light = np.fromfile("build/light.bin", "<f4").reshape(nv, 3)


def diff(a):
    x = a.T.copy()
    x[:, 1:] -= x[:, :-1]
    return x.tobytes()


maze = "--backrooms" in sys.argv
with gzip.open(
    "docs/backrooms.bin"
    if maze
    else "docs/kirill.bin"
    if "--kirill" in sys.argv
    else "docs/sergey.bin"
    if "--sergey" in sys.argv
    else "docs/slava.bin"
    if "--slava" in sys.argv
    else "docs/damir.bin"
    if "--damir" in sys.argv
    else "docs/valera.bin"
    if "--valera" in sys.argv
    else "docs/room.bin",
    "wb",
    6,
) as f:
    f.write(struct.pack("<II", nv, nq))
    # The labyrinth needs millimetre precision over a much larger footprint.
    scale = 2000 if maze else 9000
    f.write(diff(np.rint(v[:, :3] * scale).astype("<i4" if maze else "<i2")))
    f.write(diff(np.rint(v[:, 3:6] * 127).astype("i1")))
    f.write(diff(np.rint(v[:, 6:8] * 65535).astype("<u2")))
    f.write(v[:, 8:12].astype("u1").T.tobytes())
    f.write(np.uint8(np.clip(light * 128, 0, 255)).T.tobytes())
    # quads from each regular patch share a row stride
    f.write(diff(q[:, [0]]))
    f.write((q[:, 3] - q[:, 0]).astype("<u2").tobytes())
    if maze:
        # Colliders follow the index buffer, as local-space min/max pairs.
        with open("build/walls.bin", "rb") as boxes:
            f.write(boxes.read())
    elif np.any(v[:, 11] == 97):
        # Shared room only. One xyz + rotation record per linked pair.
        from spectacles import layout

        f.write(np.asarray(layout(), "<f4").tobytes())
