import { MathUtils, Vector2 } from "three";
import { seam } from "./backrooms.js";

const { abs, sin, cos, min, max, atan2, PI } = Math;
const { clamp, lerp, smoothstep } = MathUtils;

// Rooms use the same carpet in local coordinates. The four rooms on the
// far side of the main door have been turned around in the world.
export function rugCenter(room) {
  return new Vector2(room.position.x, room.position.y + cos(room.rotation.z) * 0.075);
}

// A 6 cm grid from the baked furniture. Build it on the first visit only.
// Sampling the subdivided vertices avoids raycasting millions of triangles
// every time the player rotates the camera on a phone.
const grids = new WeakMap();
const size = 108;
const cell = x => Math.floor(x / 0.06 + size / 2);
function furniture(room) {
  if (grids.has(room)) return grids.get(room);
  const height = new Float32Array(size * size);
  const p = room.geometry.attributes.position.array;
  for (let i = 0; i < p.length; i += 3) {
    const z = p[i + 2];
    if (z < 0.12 || z > 2.45) continue;
    const k = cell(p[i]) + size * cell(p[i + 1]);
    height[k] = max(height[k], z);
  }
  const sign = cos(room.rotation.z);
  function obstacle(x, y, z) {
    const u = (x - room.position.x) * sign;
    const v = (y - room.position.y) * sign;
    if (abs(u) > 2.91 || abs(v) > 2.81) return true;
    const k = cell(u) + size * cell(v);
    for (let i = k - size; i <= k + size; i += size)
      if (max(height[i-1], height[i], height[i+1]) > z - 0.055) return true;
    return false;
  }
  grids.set(room, obstacle);
  return obstacle;
}

// Sweep from the shoulders backwards. On the two lift floors use the same
// changing collision boundaries as the player, including the sliding doors.
function clearance(x, y, dx, dy, rise, room, trip, crossing) {
  const obstacle = trip ? null : furniture(room);
  const count = 32;
  let a = x, b = y;
  for (let i = 1; i <= count; i++) {
    const u = x + dx * i / count, v = y + dy * i / count;
    if (trip) {
      if (trip.ride) {
        if (abs(u - trip.x) > 0.75 || v < trip.y - 2.05 || v > trip.y - 0.41) break;
      } else {
        const [px, py] = trip.move(a, b, u - a, v - b, room.userData.walls);
        if (abs(px - u) + abs(py - v) > 0.001) break;
        if (!trip.upper && v > seam.y - 0.08 && abs(u - seam.x) < 1) break;
      }
    } else if (crossing) {
      // The room boundary runs through the middle of the open doorway.
      const { door } = crossing;
      const along = door.handleX === undefined ? u - door.x : v - door.y;
      const across = door.handleX === undefined ? v - door.y : u - door.x;
      if (abs(along) < 0.21 && abs(across) > 0.46) break;
      if (abs(along) >= 0.21 && abs(across) > 0.46 &&
          obstacle(u, v, 0.25 + rise * i / count)) break;
    } else if (obstacle(u, v, 0.25 + rise * i / count)) break;
    a = u;
    b = v;
    if (i === count) return 1;
  }
  return Math.hypot(a - x, b - y) / Math.hypot(dx, dy);
}

export function chaseCamera() {
  let reach = 1;
  return function follow(camera, pose, room, trip, crossing, dt) {
    const [x, y, , yaw, pitch] = pose;
    const portrait = 1 - smoothstep(camera.aspect, 0.52, 1.15);
    const radius = lerp(1.48, 1.25, portrait);
    const angle = clamp(0.35 - pitch, 0.05, 1.32);
    const distance = radius * cos(angle);
    const rise = radius * sin(angle);
    const dx = -distance * sin(yaw), dy = -distance * cos(yaw);
    const limit = clearance(x, y, dx, dy, rise, room, trip, crossing);
    // Retract at once to avoid clipping. Ease back out as the path clears.
    reach = !dt ? limit : min(limit, lerp(reach, limit, 1 - Math.exp(-7 * dt)));
    const height = lerp(max(1.03, rise), rise, reach);
    camera.position.set(x + reach * dx, y + reach * dy, 0.25 + height);
    // Frame the cat just below centre, leaving space for the path ahead.
    const look = atan2(height, distance * reach) - lerp(0.163, 0.124, portrait);
    camera.lookAt(
      camera.position.x + sin(yaw) * cos(look),
      camera.position.y + cos(yaw) * cos(look),
      camera.position.z - sin(look),
    );
    camera.fov = lerp(68, 91, portrait);
  };
}
