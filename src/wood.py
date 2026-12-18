# Procedural oak with rays and fine grain
import numpy as np
from PIL import Image

rng = np.random.default_rng(413)


def noise(x, y):
    return np.array(
        Image.fromarray(rng.normal(size=(y, x)).astype("f")).resize(
            (1536, 1536), Image.Resampling.BICUBIC
        )
    )


y, x = np.indices((1536, 1536))
t = y + noise(4, 4) * 10 + noise(9, 8) * 2 + noise(20, 18) * 0.64
q = np.sin(0.09 * t + noise(6, 23) * 0.9)
a = (
    8 * noise(4, 23)
    + 4 * noise(7, 128)
    + 5 * noise(20, 512)
    + 3 * noise(90, 1180)
    - 14 * (0.5 + 0.5 * q) ** 6
    + 2 * np.sin(t * 0.86)
    + 3 * noise(1536, 1536)
)
for i in range(0, 1536, 256):
    a[i : i + 256] += rng.uniform(-8, 7)
    a[i] -= 33
    a[i + 1] += 14
rgb = np.array([157, 89, 44]) + a[..., None] * np.array([1.13, 0.91, 0.67])
Image.fromarray(np.uint8(rgb.clip(0, 255))).save("docs/art/wood.jpg", quality=91)
