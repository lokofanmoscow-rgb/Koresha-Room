// Plan short, sideways runs behind real partitions. All coordinates here
// are in the same XY space as the Blender floor plan and its colliders.
const { abs, min, max, hypot, cos, sin, tan, PI } = Math;
const gap = 0.6;
const reveal = 0.25;
export const scale = 0.76;
export const speed = 8.25 * scale;
export const duration = 0.18;

// Segment vs. the plan rectangles, including the pile of furniture.
export function blocked(walls, x, y, u, v) {
  const dx = u - x || 1e-10,
    dy = v - y || 1e-10;
  for (let i = 0; i < walls.length; i += 4) {
    const a = (walls[i] - x) / dx,
      b = (walls[i + 2] - x) / dx;
    const c = (walls[i + 1] - y) / dy,
      d = (walls[i + 3] - y) / dy;
    if (max(0, min(a, b), min(c, d)) <= min(1, max(a, b), max(c, d)))
      return true;
  }
  return false;
}

function corners(walls) {
  const runs = [];
  const foreground = [];
  for (let i = 0; i < walls.length; i += 4) {
    // The pile by the entrance only affects line of sight.
    if (walls[i] > -4.5 && walls[i + 2] < 4.5 && walls[i + 3] < 10) continue;
    // Columns (0.72 or 1.2 m square) still block sight, but only a
    // continuous partition at least five ceiling tiles long can hide a run.
    const width = walls[i + 2] - walls[i],
      length = walls[i + 3] - walls[i + 1];
    if (max(width, length) < 3 - 1e-5) {
      // Allow for player movement and some visible space between the
      // silhouette and any column that might line up with the far wall.
      const pad = 0.75;
      foreground.push(
        walls[i] - pad,
        walls[i + 1] - pad,
        walls[i + 2] + pad,
        walls[i + 3] + pad,
      );
      continue;
    }
    // f points down the hall past the end of the wall. d points
    // across the hall into the side passage behind it.
    for (const [fx, fy] of [
      [0, 1],
      [0, -1],
      [1, 0],
      [-1, 0],
    ]) {
      for (const side of [-1, 1]) {
        const dx = fy * side,
          dy = -fx * side;
        const x = walls[i + (fx > dx ? 2 : 0)] + gap * fx;
        const y = walls[i + (fy > dy ? 3 : 1)] + gap * fy;
        // Allow for trailing fingers and the spread of a running stride.
        const x1 = x + min(-2.87 * dx, 0.78 * dx) - 0.45;
        const x2 = x + max(-2.87 * dx, 0.78 * dx) + 0.45;
        const y1 = y + min(-2.87 * dy, 0.78 * dy) - 0.45;
        const y2 = y + max(-2.87 * dy, 0.78 * dy) + 0.45;
        if (x1 < -24 || x2 > 24 || y1 < 0 || y2 > 52.8) continue;
        let free = true;
        for (let j = 0; j < walls.length; j += 4) {
          if (
            x2 > walls[j] &&
            y2 > walls[j + 1] &&
            x1 < walls[j + 2] &&
            y1 < walls[j + 3]
          ) {
            free = false;
            break;
          }
        }
        if (free) runs.push({ x, y, dx, dy, fx, fy, side });
      }
    }
  }
  return { runs, foreground };
}

// Horizontal screen position in half-widths at the player's eye level.
function screen(eye, x, y) {
  const u = x - eye.x,
    v = y - eye.y;
  const forward = u * eye.fx + v * eye.fy;
  return forward <= 0
    ? Infinity
    : (u * eye.fy - v * eye.fx) / (forward * eye.width);
}

// Intersection of the sightline grazing the corner with the runner's path.
function cornerEdge(depth, across) {
  return (gap * across) / (depth - gap);
}

// Trim just beyond the wall's edge as the player continues moving.
export function occlusion(run, x, y) {
  const u = run.x - x,
    v = run.y - y;
  const edge = cornerEdge(u * run.fx + v * run.fy, u * run.dx + v * run.dy);
  return [edge + 0.045, (edge / gap) * run.side];
}

export class Glimpses {
  constructor(walls, random = Math.random) {
    this.walls = walls;
    const { runs, foreground } = corners(walls);
    this.runs = runs;
    this.foreground = foreground;
    this.random = random;
    this.reset();
  }

  reset() {
    this.run = this.last = null;
    this.previous = null;
    this.recent = [];
    this.ready = 0;
    this.remaining = 3 + this.random() * 2;
  }

  // Called on actual motion, or until a fleeting sighting has ended.
  update(now, x, y, yaw, pitch, fov, aspect) {
    const old = this.previous;
    const step = old ? hypot(old.x - x, old.y - y) : 0;
    if (step > 1)
      this.reset(); // Jump back to the tape.
    else this.remaining -= step;
    if (this.run && now - this.since >= duration) this.run = null;
    const height = tan((fov * PI) / 360);
    const eye = {
      now,
      x,
      y,
      fx: -sin(yaw),
      fy: -cos(yaw),
      width: height * aspect,
    };
    this.previous = eye;
    while (this.recent.length && now - this.recent[0].now > 1.35)
      this.recent.shift();
    const before = this.recent[0];
    if (!before || now - this.recent.at(-1).now >= 0.065) this.recent.push(eye);
    if (this.run || !before || now < this.ready || this.remaining > 0)
      return this.run;
    if (
      abs(pitch) + 0.13 > (fov * PI) / 360 ||
      hypot(x - before.x, y - before.y) < 0.44
    )
      return null;

    const turning = eye.fx * before.fx + eye.fy * before.fy < 0.94;
    let best = -Infinity;
    for (const run of this.runs) {
      const { dx, dy, fx, fy } = run;
      const u = run.x - x,
        v = run.y - y;
      const depth = u * fx + v * fy,
        across = u * dx + v * dy;
      if (depth < 13 || depth > 28 || across < 0.95 || across > depth * 0.64)
        continue;
      if (this.last && hypot(run.x - this.last.x, run.y - this.last.y) < 5)
        continue;
      // Start half a silhouette short of the sightline, even at an angle.
      const start = cornerEdge(depth, across) - reveal;
      const sx = run.x + dx * start,
        sy = run.y + dy * start;
      const mx = sx - dx * 0.5,
        my = sy - dy * 0.5;
      const ex = sx + dx * (reveal - 0.01),
        ey = sy + dy * (reveal - 0.01);
      // Reject close-ups, including when zoomed into a far corridor.
      const forward = (sx - x) * eye.fx + (sy - y) * eye.fy;
      if (forward * height < 7.3) continue;
      const at = screen(eye, sx, sy);
      if (abs(at) > 0.84 || abs(screen(eye, mx, my)) > 0.91) continue;
      const revealed = blocked(this.walls, before.x, before.y, sx, sy);
      if (!revealed && (!turning || abs(screen(before, sx, sy)) < 0.88))
        continue;
      // Reject overlaps in projection, even if a narrow gap technically
      // leaves a clear sightline to the figure behind a column.
      if (
        blocked(this.foreground, x, y, ex, ey) ||
        blocked(this.foreground, x, y, mx, my) ||
        blocked(this.walls, x, y, sx, sy) ||
        blocked(this.walls, x, y, mx, my) ||
        blocked(this.walls, x, y, ex, ey)
      )
        continue;
      const score =
        (revealed ? 0.6 : 0) -
        abs(at) * 0.55 -
        abs(depth - 18) * 0.04 +
        this.random() * 0.42;
      if (score > best) {
        this.run = { ...run, start };
        best = score;
      }
    }
    if (this.run) {
      this.last = this.run;
      this.since = now;
      this.ready = now + 13 + this.random() * 10;
      this.remaining = 10 + this.random() * 7;
    }
    return this.run;
  }
}
