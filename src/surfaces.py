"""Generate seamless material swatches used by Blender and WebGL."""

from pathlib import Path
import numpy as np
from PIL import Image

rng = np.random.default_rng(864)
size = 1024
v, u = (np.indices((size, size), dtype="f") + 0.5) / size


def noise(nx, ny=None):
    """Bicubic lattice with periodically extended borders."""
    if not ny:
        ny = nx
    knots = rng.normal(size=(ny, nx)).astype("f")
    samples = Image.fromarray(np.pad(knots, 2, mode="wrap"))
    return np.asarray(
        samples.resize(
            (size, size), Image.Resampling.BICUBIC, box=(2, 2, nx + 2, ny + 2)
        )
    )


def store(name, sample):
    data = np.uint8(np.clip(sample, 0, 255))
    Image.fromarray(data).save(Path("docs/art") / (name + ".webp"), quality=88)


# Pressed vinyl, a four-leaf chevron woven into vertical stripes.
x = ((u + noise(24, 22) * 0.00044) * 6) % 1 - 0.5
y = v * 8 + noise(55, 40) * 0.003
spine = np.abs(x)
arc = (y + spine * 1.03 + 0.055 * np.sin(spine * 6.28)) % 1
ink = np.zeros_like(v)
for t in (0.155, 0.353, 0.552, 0.75):
    ink += np.clip((0.056 - abs(arc - t)) * 140, 0, 1) * np.clip(
        (0.446 - spine - 0.34 * abs(arc - t)) * 55, 0, 1
    )
ink = np.where(spine < 0.014, 0.53, ink)
fibres = noise(980, 41) * 2.8 + noise(1024) * 6 + noise(128, 27) * 2
shade = 182 + fibres + noise(4, 5) * 3 + noise(31) * 2.5
shade -= (22 + noise(15, 35) * 3) * ink + 6 * np.cos(2 * np.pi * u * 96)
shade -= 30 * np.exp(-np.mod(u, 0.5) * 395) + 7 * np.exp(-np.mod(0.5 - u, 0.5) * 70)
store("flock", shade)

# Needle-punch carpet with flattened paths, patches of water damage and pile.
nap = noise(990, 930) * 19 + noise(378, 265) * 9 + noise(712, 333) * 13
nap += noise(110, 119) * 6 + noise(58) * 4 + noise(11, 7) * 5
spot = noise(6, 4) * 0.79 + noise(10) * 0.24 + noise(43) * 0.10 + noise(255) * 0.055
nap -= 19 * np.clip((spot - 0.81) * 3, 0, 1) + 10 * np.exp(-abs(spot - 1.0) * 7)
store("pile", 170 + nap)

# Aged mineral-fibre sound baffles and the exposed T-bar flanges.
seam = np.minimum(abs(u * 2 - np.rint(u * 2)), abs(v * 2 - np.rint(v * 2)))
pits = np.maximum(0, noise(257, 362) + noise(530) * 0.42 - 0.89)
panel = 184 + 6 * noise(17) + noise(842) * 10 - 47 * pits + noise(112) * 4
panel -= 34 * np.exp(-abs(seam - 0.018) * 174) + 17 * np.exp(-seam * 22)
panel = np.where(seam < 0.0135, 140 + 38 * np.exp(-abs(seam - 0.010) * 590), panel)
store("baffle", panel)
