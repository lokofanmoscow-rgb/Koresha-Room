"""Generate seamless material swatches used by Blender and WebGL."""

from pathlib import Path
import numpy as np
from PIL import Image

rng = np.random.default_rng(864)
size = 2048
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
    Image.fromarray(data).save(
        Path("docs/art") / (name + ".webp"), quality=86, method=5
    )


def relief(field):
    """High frequency shading from a height field, without a border seam."""
    return (
        (np.roll(field, -1, 0) - np.roll(field, 1, 0)) * 0.6
        + np.roll(field, 1, 1)
        - np.roll(field, -1, 1)
    )


# Three 53 cm drops of lightly embossed paper. A fine roller stipple and
# bundles of pulp fibres sit on a much softer vertically brushed ground.
warp = u * 3 + noise(28, 16) * 0.00052 + noise(140, 180) * 0.0002
join = warp - np.rint(warp)
lap = 6 * np.exp(-abs(join - 0.0021) * 465) - 13 * np.exp(-abs(join) * 850)
grain = (
    noise(1880, 170) * 0.38
    + noise(1311, 1739) * 0.65
    + noise(433, 197) * 0.51
    + noise(781, 380) * 0.44
)
cloud = noise(21, 33) * 1.55 + noise(107, 38) * 1.25 + noise(74, 91) * 1.7
brush = noise(82, 6) * 1.1 + noise(253, 17) * 1.3 + noise(803, 31) * 1.35
paper = 180 + lap + cloud + brush + grain * 2.8 + relief(grain) * 3.8
store("flock", paper)

# Low loop-pile carpet. Small clumps change direction where the nap has
# been brushed down, without printing a repeating stain on the floor.
pile = noise(1490, 1851) * 0.72 + noise(1262, 725) * 0.5 + noise(630, 448) * 0.27
lay = noise(53, 47) * 0.9 + noise(253, 155) * 1.3 + noise(13, 16) * 0.9
store("pile", 180 + lay + pile * 8 + relief(pile) * 6.8 + noise(2024) * 3)

# Four 600 mm mineral-fibre tiles. Short fissures and fine perforations
# break up a rolled mat. The painted T profiles are modelled in Blender.
pulp = noise(330, 251) + noise(747, 559) * 0.63 + noise(1508) * 0.43
pores = np.clip((pulp - 1.6) * 1.75, 0, 1)
cracks = noise(61, 143) + noise(157, 326) * 0.44 + noise(802) * 0.23
pores += np.clip((cracks - 1.74) * 3, 0, 1) * np.clip(pulp + 0.35, 0, 1)
mineral = 182 + noise(27) * 1.7 + 4.1 * noise(1824) + noise(142) * 1.8
mineral += relief(pulp) * 2.7 + relief(pores) * 7 - pores * 29
gap = np.minimum(abs(u * 2 - np.rint(u * 2)), abs(v * 2 - np.rint(v * 2))) * 600
reveal = 29 * np.exp(-abs(gap - 9.5) * 0.81) + 10 * np.exp(-abs(gap - 11) * 0.14)
enamel = 173 + 6 * np.exp(-abs(gap - 6.6) * 1.4) + noise(1134) * 1.1
store("baffle", np.where(gap < 8, enamel, mineral - reveal))
