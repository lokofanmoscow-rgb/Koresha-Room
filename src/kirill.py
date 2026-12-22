"""Kirill's split-system unit, opened Spaten and a hollow lager glass."""

import numpy as np
from math import pi


def furnish(part, grid, box, rod, cyl, ring, soft, ty):
    part("Кондиционер • 16 °C")
    x, z = 0.72, 2.28
    soft("c6ccd1", x, 2.80, z, 1.48, 0.29, 0.455, 0, 0.22, m=52)
    soft("f8f6f0", x, 2.69, z + 0.042, 1.47, 0.176, 0.35, 0, 0.26, m=56)
    soft("152635", x, 2.673, z - 0.15, 1.319, 0.104, 0.102, 0, 0.29)
    for i in range(-10, 11):
        box("62707a", x + i * 0.061, 2.621, z - 0.151, 0.006, 0.045, 0.081, ang=0.25)
    for h in [-0.14, -0.184]:
        soft("c8d0d5", x, 2.608, z + h, 1.287, 0.12, 0.009, 0, 0.19, 0.21)
    for i in range(5):
        box("879398", x, 2.73 + i * 0.033, z + 0.226, 1.29, 0.015, 0.005)
    # Recessed seven-segment thermostat behind smoked glass.
    x += 0.427
    soft("132636", x, 2.6, z + 0.037, 0.392, 0.024, 0.193, 0, 0.22)
    for cx, segments in [(x - 0.119, "bc"), (x + 0.004, "acdefg"), (x + 0.119, "abfg")]:
        d = 0.019 if segments == "abfg" else 0.034
        cz = z + (0.083 if d < 0.03 else 0.037)
        for label, u, v in zip(
            "abcdefg", [0, 1, 1, 0, -1, -1, 0], [2, 1, -1, -2, -1, 1, 0]
        ):
            if label in segments:
                w, h = (0.012, 1.7 * d) if u else (1.7 * d, 0.012)
                soft(
                    "acffff", cx + d * u, 2.585, cz + d * v, w, 0.006, h, 71, 0.48, m=12
                )
    for i in range(3):
        rod(
            "558299",
            (0.167 + i * 0.037, 2.597, z + 0.008),
            (0.202 + i * 0.037, 2.597, z + 0.067),
            0.009,
        )

    part("Spaten • Münchner Hell")
    metal = "cbd2d6"
    base = 0.802
    can_y = ty - 0.135
    glass_y = ty + 0.12

    def turn(c, y, profile, layer, label=False):
        radius, height = np.array(profile).T
        for side in [0, 1]:
            angle, r = np.meshgrid(np.linspace(-pi / 2, pi / 2, 57), radius)
            a = angle + side * pi
            zz = np.broadcast_to(height[:, None], r.shape)
            uv = (
                np.stack([0.5 + 0.5 * np.sin(angle), (zz - 0.014) / 0.263], axis=2)
                if label
                else None
            )
            grid(
                c,
                np.stack([r * np.cos(a), y + r * np.sin(a), base + zz], axis=2),
                layer,
                uv,
            )

    turn(
        "eadbca",
        can_y,
        [
            (0.043, 0.014),
            (0.050, 0.018),
            (0.053, 0.021),
            (0.054, 0.025),
            (0.054, 0.248),
            (0.0536, 0.253),
            (0.052, 0.257),
            (0.046, 0.269),
            (0.044, 0.274),
            (0.044, 0.277),
        ],
        65,
        True,
    )
    turn(
        metal,
        can_y,
        [
            (0.001, 0.007),
            (0.034, 0.007),
            (0.039, 0.001),
            (0.041, 0.001),
            (0.044, 0.005),
            (0.045, 0.012),
            (0.048, 0.016),
            (0.052, 0.019),
        ],
        66,
    )
    ring(metal, 0, can_y, base + 0.002, 0.040, 0.002, 66)
    ring(metal, 0, can_y, base + 0.279, 0.0433, 0.00265, 66, 80)
    cyl("a5adb4", 0, can_y, base + 0.275, 0.043, 0.003, 66, m=80)
    ring("7e8284", 0, can_y, base + 0.276, 0.037, 0.0011, 66)
    ring("e0e5e9", 0, can_y, base + 0.276, 0.035, 0.00085, 66)
    # Raised oval rim and recessed, already opened drinking aperture.
    for c, w, d, h, k in [
        (metal, 0.033, 0.027, 0.2767, 66),
        ("211810", 0.029, 0.023, 0.2774, 67),
    ]:
        soft(c, 0, can_y + 0.020, base + h, w, d, 0.0018, k, 0.74)
    soft("575757", 0, can_y + 0.011, base + 0.278, 0.022, 0.005, 0.0015, 66)
    for j in [-1, 1]:
        rod(
            metal,
            (j * 0.009, can_y - 0.019, base + 0.282),
            (j * 0.01, can_y + 0.003, base + 0.279),
            0.0025,
            66,
        )
    ring(metal, 0, can_y - 0.018, base + 0.282, 0.009, 0.0026, 66, 32)
    soft("d0cfc8", 0, can_y + 0.002, base + 0.28, 0.023, 0.014, 0.003, 66, 0.42)
    cyl("999c9d", 0, can_y, base + 0.282, 0.003, 0.003, 66)
    part("Пивной бокал • хрусталь")
    turn(
        "effaff",
        glass_y,
        [
            (0.0001, 0.004),
            (0.044, 0.002),
            (0.047, 0.0005),
            (0.05, 0.001),
            (0.052, 0.003),
            (0.052, 0.01),
            (0.05, 0.015),
            (0.048, 0.022),
            (0.048, 0.03),
            (0.05, 0.067),
            (0.064, 0.184),
            (0.0655, 0.209),
            (0.065, 0.232),
            (0.063, 0.255),
            (0.062, 0.257),
            (0.060, 0.257),
            (0.059, 0.255),
            (0.061, 0.232),
            (0.0615, 0.209),
            (0.06, 0.184),
            (0.046, 0.067),
            (0.044, 0.03),
            (0.042, 0.023),
            (0.039, 0.020),
            (0.0001, 0.020),
        ],
        68,
    )
    ring("f9fcff", 0, glass_y, base + 0.256, 0.061, 0.00165, 68, 96)
    ring("f9fcff", 0, glass_y, base + 0.006, 0.051, 0.001, 68, 96)
    # Both liquid surfaces share the same radius samples so that the web
    # renderer can incline the free surface as the glass approaches the lips.
    part("Светлое пиво и пена")
    turn(
        "eda321",
        glass_y,
        [
            (0, 0.02),
            (0.039, 0.02),
            (0.043, 0.024),
            (0.044, 0.03),
            (0.046, 0.067),
            (0.060, 0.184),
            (0.0615, 0.209),
            (0.061, 0.225),
            *[(r, 0.225) for r in np.linspace(0.06, 0, 24)],
        ],
        69,
    )
    turn(
        "fff1d2",
        glass_y,
        [
            (0.061, 0.225),
            (0.060, 0.242),
            (0.059, 0.247),
            *[(r, 0.246) for r in np.linspace(0.058, 0, 24)],
        ],
        70,
    )
