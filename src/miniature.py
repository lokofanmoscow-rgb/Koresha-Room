"""Small-scale lofts and sweeps, authored in a local coordinate system."""

from math import cos, sin, tau

import numpy as np


def unit(v):
    return v / np.maximum(1e-10, np.linalg.norm(v, axis=-1, keepdims=True))


def arc(x, y, r, a=0, b=tau, segments=48):
    return [(x + r * cos(t), y + r * sin(t)) for t in np.linspace(a, b, segments + 1)]


def curve(points, samples=5):
    """Catmull-Rom interpolation through measured landmarks."""
    p = np.asarray([points[0], *points, points[-1]], dtype=float)
    a, b, c, d = p[:-3], p[1:-2], p[2:-1], p[3:]
    t = np.arange(samples)[:, None, None] / samples
    v = b + 0.5 * t * (
        (c - a) + t * ((2 * a - 5 * b + 4 * c - d) + t * (3 * (b - c) + d - a))
    )
    return np.vstack([v.transpose(1, 0, 2).reshape(-1, p.shape[1]), p[-1]])


class Model:
    def __init__(self, grid, center, angle, scale):
        self.grid = grid
        c, s = cos(angle), sin(angle)
        self.axes = (
            np.array([[c, s, 0], [-s, c, 0], [0, 0, 1]])
            * np.broadcast_to(scale, (3,))[:, None]
        )
        self.center = center

    def patch(self, material, points, normals=None):
        k, colour = material
        p = np.asarray(points) @ self.axes + self.center
        if normals is not None:
            normals = np.broadcast_to(normals, p.shape) @ self.axes
        self.grid(colour, p, k, n=normals)

    def wire(self, mat, points, radius, sides=7, closed=False):
        """Sweep a round profile along a 3D seam."""
        p = np.array(points, dtype=float)
        if closed:
            p = np.vstack([p, p[0]])
        tangent = unit(np.gradient(p, axis=0))
        if closed:
            tangent[0] = tangent[-1] = unit(p[1] - p[-2])
        axis = np.eye(3)[np.argmin(np.max(np.abs(tangent), axis=0))]
        a = unit(np.cross(tangent, axis))
        b = np.cross(tangent, a)
        u = np.linspace(0, tau, sides + 1)[None, :, None]
        n = a[:, None] * np.cos(u) + b[:, None] * np.sin(u)
        self.patch(mat, p[:, None] + n * np.asarray(radius).reshape(-1, 1, 1), n)

    def oval(self, mat, center, size, power=1, sides=16, rows=8):
        u, v = np.meshgrid(
            np.linspace(0, tau, sides + 1), np.linspace(-tau / 4, tau / 4, rows + 1)
        )
        p = np.stack([np.cos(u) * np.cos(v), np.sin(u) * np.cos(v), np.sin(v)], axis=2)

        def exp(n):
            return np.sign(p) * np.abs(p) ** n

        self.patch(mat, center + exp(power) * size, exp(2 - power) / size)


def power(x, p):
    return np.sign(x) * np.abs(x) ** p


def loft(m, mat, rows, sides=22, samples=3, e=1, fold=0):
    """Horizontal cross-sections, including asymmetric and gathered fabric."""
    x, y, z, w, d = curve(rows, samples).T[:, :, None]
    a = np.linspace(0, tau, sides + 1)[None, :]
    r = 1 + fold * (np.cos(6 * a + 0.13 * z) + 0.47 * np.sin(9 * a - 0.13 * z))
    p = np.stack(
        [x + w * r * power(np.cos(a), e), y + d * r * power(np.sin(a), e), z + 0 * a],
        axis=-1,
    )
    m.patch(mat, p)
    return p


def sweep(m, mat, rows, sides=14, samples=3, fold=0, axis=None):
    """Transport a soft oval section along a limb or a piece of cloth."""
    data = curve(rows, samples)
    path = data[:, :3]
    t = unit(np.gradient(path, axis=0))
    if axis is None:
        axis = np.eye(3)[np.argmin(np.max(np.abs(t), axis=0))]
    b = unit(np.cross(t, axis))
    a = np.cross(b, t)
    theta = np.linspace(0, tau, sides + 1)[None, :, None]
    u = np.linspace(0, 1, len(path))[:, None, None]
    r = 1 + fold * (np.sin(5 * theta + 3 * u) + 0.48 * np.sin(9 * theta - 4 * u))
    surface = path[:, None] + r * (
        np.cos(theta) * a[:, None] * data[:, None, 3:4]
        + np.sin(theta) * b[:, None] * data[:, None, -1:]
    )
    m.patch(mat, surface)
    return surface


def line(m, mat, points, r=0.15, n=6, samples=3):
    p = curve(points, samples)
    if isinstance(r, tuple):
        r = np.interp(np.linspace(0, 1, len(p)), np.linspace(0, 1, len(r)), r)
    m.wire(mat, p, r, sides=n)
