import { mazeWalkSpeed, moveInMaze, seam } from "./backrooms.js";

const { min, max, abs, atan2, cos, sin, PI } = Math;
const clamp = (x, a, b) => min(b, max(x, a));
function ease(t) {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
}

// Use one local coordinate system on both landings. The seam of the car
// doors is y=0, the far end of the car is negative and the hall is positive.
export class Journey {
  constructor({ x, depth, pitch, start, count }) {
    this.x = seam.x - x;
    this.y = seam.y - depth;
    this.start = start;
    this.pitch = pitch;
    this.end = start + (count - 1) * pitch;
    this.reset();
  }
  reset() {
    this.upper = false;
    this.open = 0;
    this.calling = false;
    this.exited = false;
    this.ride = null;
    this.wave = 0;
    this.outside = false;
    this.encounter = 0;
  }
  get callable() {
    return !this.upper && !this.calling && !this.ride && !this.open;
  }
  get sound() {
    if (this.ride) return "car";
    if (this.upper) return this.exited ? "goodbye" : "car";
    return "maze";
  }
  call() {
    if (!this.callable) return;
    this.calling = true;
    this.time = 0;
  }
  // The door at the head of the line opens first, then a short pause and
  // a travelling wave. Matching the collision to the hinge keeps fingers
  // on the joystick from passing through a closed door.
  swing(index) {
    return ease(
      (this.wave - (index ? 0.85 + 0.058 * (index - 1) : 0.15)) /
        (index ? 0.42 : 0.69),
    );
  }
  speed(y) {
    if (!this.upper) return mazeWalkSpeed;
    const v = y - this.y;
    // Slow down near the sill for precise entry with a touch joystick.
    if (v > this.end) return 2.12 + 4.38 * ease((v - this.end) / 5);
    return 2.12 + 2.6 * ease((v - this.start) / 7) * ease((this.end - v) / 7);
  }
  move(x, y, dx, dy, walls) {
    if (this.ride) return [x, y];
    const u = x - this.x,
      v = y - this.y;
    if (this.upper && v > this.end + 0.12) {
      // The last leaf opens into the white space, on the left as seen
      // from the lift. The knob must also be clear on the way back in.
      const distance = v - this.end;
      let a = u + dx,
        b = distance + dy;
      if (dy < 0 && distance < 3 && distance > 1.24 && abs(u) < 1.12)
        a -= clamp(a, -1, 1) * min(1, -dy * 1.35);
      if (b < 1.24 && a > -0.88 && a < -0.276) {
        if (u <= -0.88) a = -0.88;
        else if (u >= -0.276) a = -0.276;
        else b = 1.24;
      }
      if (a < -0.276 || a > 0.355) b = max(0.28, b);
      return [this.x + a, this.y + this.end + b];
    }
    if (
      !this.upper &&
      (this.open < 1 || (v >= 0.2 && (v + dy >= 0.2 || abs(u + dx) > 0.5)))
    ) {
      return moveInMaze(x, y, dx, dy, walls);
    }
    let a = u + dx,
      b = v + dy;
    if (v < 0.2 || b < 0.2) {
      // Stay clear of the return panels around the mouth of the car.
      const width = v < -0.55 ? 0.68 : v < 0.2 ? 0.5 : 1.32;
      a = clamp(a, -width, width);
      if (abs(a) > 0.5 && b > -0.55 && v < -0.55) b = -0.55;
      if (abs(a) > 0.5 && v >= 0.2) b = max(0.2, b);
      b = max(-2.01, b);
    } else if (this.upper) {
      if (v < this.start - 0.3) a = clamp(a, -1.33, 1.33);
      if (b >= this.start - 0.3) {
        // The open door and its knob occupy the left of each small room.
        // Slide along the line of open doors, preserving a lateral margin.
        if (abs(a) > 0.355 && v < this.start - 0.3) b = this.start - 0.301;
        else a = clamp(a, -0.276, 0.355);
        const i = max(0, Math.ceil((v - this.start + 0.25) / this.pitch));
        const gate = this.start + i * this.pitch;
        if (gate <= this.end && this.swing(i) < 0.95) b = min(b, gate - 0.26);
      }
    }
    return [this.x + a, this.y + b];
  }
  // Only take over the view after both feet are in the car. Switch
  // scenery while the two leaves are fully closed.
  tick(dt, pose, portrait = false, pace = 1) {
    const v = pose[1] - this.y;
    if (this.calling) {
      this.time += dt;
      this.open = ease((this.time - 0.48) / 1.22);
      if (this.open === 1) this.calling = false;
    }
    if (!this.ride && this.open === 1) {
      if (v > 0.08) this.exited = true;
      if (v < -0.8 && this.exited) {
        this.ride = { from: pose, down: this.upper };
        this.exited = false;
        this.encounter = 0;
        this.time = 0;
      }
    }
    if (this.ride) {
      const { from, down } = this.ride;
      const t = (this.time += dt);
      this.open = 1 - ease(t / 1.23) + ease((t - 4.32) / 1.18);
      if (t >= 2.8) this.upper = !down;
      this.wave = 0;
      const q = ease(t / 1.33);
      const turn = atan2(-sin(from[3]), cos(from[3]));
      const motion = sin(PI * clamp((t - 1.23) / 3, 0, 1));
      const bob =
        (down ? -1 : 1) *
        motion *
        (0.049 * cos(((t - 1.23) * PI) / 3) + 0.0025 * sin(29 * t));
      if (t >= 5.5) this.ride = null;
      return [
        from[0] + (this.x - from[0]) * q,
        from[1] + (this.y - 1.37 - from[1]) * q,
        from[2] + (1.52 - from[2]) * q + bob,
        from[3] + turn * q,
        from[4] + (-0.038 - from[4]) * q + 0.136 * motion,
        from[5] + ((portrait ? 90 : 68) - from[5]) * q,
      ];
    }
    if (this.upper && this.exited) {
      this.wave = min(9, this.wave + dt);
      // Crossing the last sill in either direction never resets the
      // doors, the soundtrack or the giant's walk. Only the lift does.
      this.outside = v > this.end + 0.12;
      if (this.outside || this.encounter > 0) this.encounter += dt * pace;
    }
    return null;
  }
}
