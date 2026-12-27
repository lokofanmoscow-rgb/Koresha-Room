import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "fflate";
import { Journey } from "../src/journey.js";
import { createLift } from "../src/lift.js";
import { createCat } from "../src/cat.js";
import { eastWindow, seam } from "../src/backrooms.js";
const asset = (name) =>
  gunzipSync(readFileSync(new URL("../docs/" + name, import.meta.url)));
const level = JSON.parse(new TextDecoder().decode(asset("lift.bin")));

function arrive(fps) {
  const trip = new Journey(level);
  let pose = [trip.x, trip.y + 1.23, 1.52, Math.PI, 0, 66];
  function step(direction = 0) {
    const wasUpper = trip.upper;
    const dy = (direction * trip.speed(pose[1])) / fps;
    [pose[0], pose[1]] = trip.move(...pose.slice(0, 2), 0, dy, []);
    pose = trip.tick(1 / fps, pose) ?? pose;
    if (wasUpper !== trip.upper) assert.equal(trip.open, 0);
    return pose[1] - trip.y;
  }
  for (let i = 0; i < fps; i++) assert.ok(step(-1) > 0.19);
  trip.call();
  for (let i = 0; i < fps * 2; i++) step();
  assert.equal(trip.open, 1);
  assert.equal(trip.sound, "maze");
  for (let i = 0; i < fps; i++) step(-1);
  assert.ok(trip.ride);
  for (let i = 0; i < fps * 6; i++) step();
  assert.equal(trip.upper, true);
  assert.equal(trip.open, 1);
  assert.equal(trip.sound, "car");
  assert.ok(Math.abs(Math.cos(pose[3]) - 1) < 1e-5);
  for (let i = 0; i < fps; i++) {
    const y = step(1);
    assert.equal(trip.sound, y > 0.08 ? "goodbye" : "car");
  }
  assert.equal(trip.swing(1), 0);
  assert.ok(trip.swing(0) > 0);
  return { step, trip };
}

for (const fps of [20, 30, 60]) {
  test("Doors, threshold audio and white exit at " + fps + " fps", () => {
    const { trip, step } = arrive(fps);
    assert.ok(trip.end > 170);
    for (let i = 0; i < fps * 55; i++) {
      const y = step(1);
      if (y < trip.end) assert.equal(trip.outside, false);
      if (trip.outside) break;
    }
    assert.ok(trip.outside);
    // Walk beyond the draw distance of the interior, then come back.
    for (let i = 0; i < fps * 10; i++) step(1);
    assert.ok(step() > trip.end + 50);
    const encounter = trip.encounter;
    assert.ok(encounter >= 10);
    for (let i = 0; i < fps * 11 && trip.outside; i++) step(-1);
    assert.ok(!trip.outside);
    for (let i = 0; i < fps / 4; i++) step(-1);
    assert.ok(step() < trip.end);
    assert.equal(trip.swing(level.count - 1), 1);
    assert.equal(trip.sound, "goodbye");
    // A second visit must not replay the approach or close the doors.
    for (let i = 0; i < fps; i++) step(1);
    assert.ok(trip.outside && trip.encounter > encounter);
    assert.equal(trip.wave, 9);
    for (let i = 0; i < fps * 55 && !trip.ride; i++) step(-1);
    assert.ok(trip.ride?.down);
    assert.equal(trip.encounter, 0);
    for (let i = 0; i < fps * 6; i++) step();
    assert.equal(trip.sound, "maze");
    assert.ok(!trip.upper && !trip.outside);
    trip.reset();
    assert.ok(trip.callable);
  });
}

test("The last doorway allows off-centre reentry and blocks the wall and open leaf", () => {
  const trip = new Journey(level);
  trip.upper = trip.exited = true;
  trip.open = 1;
  trip.wave = 9;
  const end = trip.y + trip.end;
  const walk = (x, y, dx, dy) => trip.move(trip.x + x, end + y, dx, dy, []);
  for (const offset of [-2, 2]) {
    const [x, y] = walk(offset, 0.28, 0, -0.1);
    assert.ok(y > end + 0.2 && Math.abs(x - trip.x - offset) < 1e-6);
  }
  assert.ok(walk(-0.95, 0.7, 0.2, 0)[0] <= trip.x - 0.88);
  for (const offset of [-0.9, 0.9]) {
    let x = trip.x + offset,
      y = end + 4;
    for (let i = 0; i < 50; i++) [x, y] = trip.move(x, y, 0, -0.1, []);
    assert.ok(y < end - 0.9 && Math.abs(x - trip.x) < 0.276);
  }
  // Walking sideways away from the door is unrestricted.
  assert.ok(walk(100, 50, 0.3, 0)[0] > trip.x + 100);
});

test("A second ride is armed only by stepping out, then coming back", () => {
  const { step, trip } = arrive(30);
  for (let i = 0; i < 30; i++) step(-1);
  assert.ok(trip.ride.down);
  for (let i = 0; i < 230; i++) step();
  assert.ok(!trip.upper && !trip.ride);
  assert.equal(trip.sound, "maze");
  assert.equal(trip.wave, 0);
  assert.equal(trip.open, 1);
});

test("The giant uses the same Blender mesh and walks relative to the last door", () => {
  const cat = createCat(asset("cat.bin"));
  const giant = cat.makeGiant();
  assert.equal(cat.mesh.geometry, giant.mesh.geometry);
  assert.equal(giant.mesh.scale.x / cat.mesh.scale.x, 100);
  const trip = new Journey(level);
  const end = trip.y + trip.end;
  const { keys, repeat, fps } = level.orbit;
  const [cx, cy] = keys[repeat];
  let last;
  for (let n = 0; n < 60 * 90; n++) {
    trip.encounter = n / 60;
    giant.giantStep(1 / 60, trip.x, end, trip, level.orbit);
    const p = giant.mesh.position;
    if (n === 0) assert.ok(p.y - end > 180);
    assert.ok(p.y >= end + 48.9);
    if (trip.encounter * fps >= repeat)
      assert.ok(
        Math.abs(Math.hypot(p.x - trip.x - cx, p.y - end - cy - 37) - 37) <
          0.01,
      );
    if (last) assert.ok(last.distanceTo(p) < 0.44);
    last = p.clone();
  }
  const far = giant.pawDistance(trip.x, end);
  giant.giantStep(0, last.x, last.y, trip, level.orbit);
  assert.ok(giant.mesh.position.equals(last));
  assert.ok(giant.pawDistance(last.x, last.y) < far);
});

test("The exit stays visible from afar and the giant yields at close range", (t) => {
  // The headless test only needs the lift indicator and number atlas to
  // accept drawing commands. The meshes and animation are the live ones.
  const context = { fillRect() {}, fillText() {} };
  globalThis.document = {
    createElement: () => ({ getContext: () => context }),
  };
  t.after(() => {
    delete globalThis.document;
  });
  const giant = createCat(asset("cat.bin")).makeGiant();
  const lift = createLift(level, giant);
  const { trip } = lift;
  trip.upper = trip.exited = trip.outside = true;
  trip.open = 1;
  trip.wave = 9;
  trip.encounter = 1.5;
  const end = trip.y + trip.end;
  const x = trip.x;
  lift.update(0, x, end + 500);
  assert.ok(lift.car.visible);
  for (const name of ["jamb", "leaf"]) {
    const mesh = lift.car.getObjectByName(name);
    assert.ok(mesh.visible && mesh.count > 0);
    assert.equal(
      mesh.material.uniforms.firstVisible.value + mesh.count,
      level.count,
    );
  }
  let y = end + 0.4;
  function walk(dir) {
    const dt = 0.05;
    [, y] = lift.move(x, y, 0, dir * dt * trip.speed(y), []);
    trip.tick(dt, [x, y], false, lift.pace(x, y));
    lift.update(dt, x, y);
  }
  for (let i = 0; i < 205; i++) walk(1);
  assert.ok(y > end + 30);
  assert.ok(giant.pawDistance(x, y) >= 6.7 && giant.pawDistance(x, y) < 8);
  assert.equal(lift.pace(x, y), 0);
  for (let i = 0; i < 205 && trip.outside; i++) walk(-1);
  assert.ok(!trip.outside && trip.encounter > 0 && lift.car.visible);
  assert.equal(lift.pace(x, y), 1);
});

test("The actual maze colliders leave a route from the tape to the lift", () => {
  const bytes = asset("backrooms.bin");
  const [nv, nq] = new Uint32Array(bytes.slice(0, 8).buffer);
  const walls = new Float32Array(bytes.slice(8 + nv * 26 + nq * 6).buffer);
  assert.ok(walls.length > 400);
  const trip = new Journey(level);
  let x = seam.x,
    y = seam.y - 0.43;
  // Pass to the right of the heap, weave between the two partition
  // ends, then follow the long uninterrupted line of ceiling panels.
  for (const [u, v] of [
    [0, 3.54],
    [8.65, 3.54],
    [8.65, 1.24],
    [level.x, 1.24],
    [level.x, level.depth - 0.9],
  ]) {
    const dx = seam.x - u - x,
      dy = seam.y - v - y;
    const steps = Math.ceil(Math.hypot(dx, dy) / 0.085);
    for (let i = 0; i < steps; i++)
      [x, y] = trip.move(x, y, dx / steps, dy / steps, walls);
    assert.ok(Math.hypot(seam.x - u - x, seam.y - v - y) < 1e-5);
  }
  assert.ok(Math.hypot(x - (trip.x - 0.992), y - (trip.y + 0.067)) < 1.38);
});

test("The east passage reaches the window but the glass is impassable", () => {
  const bytes = asset("backrooms.bin");
  const [nv, nq] = new Uint32Array(bytes.slice(0, 8).buffer);
  const walls = new Float32Array(bytes.slice(8 + nv * 26 + nq * 6).buffer);
  const trip = new Journey(level);
  let x = seam.x - level.x,
    y = seam.y - 1.24;
  for (let i = 0; i < 293; i++)
    [x, y] = trip.move(x, y, 0, -(26.1 - 1.24) / 293, walls);
  for (let i = 0; i < 172; i++) [x, y] = trip.move(x, y, -0.0825, 0, walls);
  assert.ok(Math.abs(y - (seam.y - 26.1)) < 0.001);
  assert.ok(Math.abs(x - (seam.x - 23.94)) < 0.0001);
  for (let i = 0; i < 12; i++) {
    [x, y] = trip.move(x, y, -0.06, 0.05, walls);
    assert.ok(x >= seam.x - 23.94 - 0.0001);
  }
  assert.ok(Math.abs(y - (seam.y - 25.5)) < 0.001);
  for (let i = 0; i < 8; i++) [x, y] = trip.move(x, y, 0, 0.05, walls);
  assert.ok(Math.abs(y - (seam.y - 25.1)) < 0.001);
  assert.ok(Math.abs(x - (seam.x - 23.8)) < 0.001);
});

function* exteriorQuads() {
  const bytes = asset("backrooms.bin");
  const [nv] = new Uint32Array(bytes.slice(0, 4).buffer);
  // Delta-coded positions in half millimetres, then normals, UVs and tint.
  const xyz = new Int32Array(bytes.buffer, bytes.byteOffset + 8, 3 * nv);
  const layers = bytes.subarray(8 + 22 * nv, 8 + 23 * nv);
  let x = 0,
    y = 0,
    z = 0,
    quad = [];
  for (let i = 0; i < nv; i++) {
    x += xyz[i];
    y += xyz[i + nv];
    z += xyz[i + 2 * nv];
    if (layers[i] < 105) continue;
    quad.push({ x: x / 2000, y: y / 2000, z: z / 2000 });
    if (quad.length === 4) {
      yield [layers[i], quad];
      quad = [];
    }
  }
}

test("The three panes overlook a separate street below the canopy", () => {
  let panes = 0,
    road = 0,
    crowns = -Infinity;
  for (const [layer, quad] of exteriorQuads()) {
    for (const { x, z } of quad) {
      if (layer === 109) {
        panes++;
        assert.ok(x >= 24 && x < 24.03);
        assert.ok(z > 0.9 && z < 2.14);
      }
      if (layer === 110) crowns = Math.max(crowns, z);
      if (layer === 106 && x > 24 && z === -10.48) road++;
    }
  }
  assert.equal(panes, 12);
  assert.ok(crowns < 1.52 && crowns > -10.48);
  assert.ok(road > 100);
});

test("Buildings hide both ends of the road and cover the entire horizon", () => {
  const { x, y, z, half } = eastWindow;
  const angle = (p, edge) => Math.atan2(p.y - y - edge, p.x - x);
  const walls = [],
    road = [];
  for (const [layer, quad] of exteriorQuads()) {
    if (layer === 106 && quad.every((p) => p.z === -10.48)) road.push(...quad);
    const [a, b, c, d] = quad;
    // Only opaque facades running all the way from street level to above
    // the frame count. Intersect their angular spans at the two jambs to
    // obtain the directions blocked from *every* point of the opening.
    if (
      layer !== 105 ||
      Math.max(a.z, b.z) > -10.48 ||
      Math.min(c.z, d.z) < z + half
    )
      continue;
    const spans = [-half, half].map((s) =>
      [angle(a, s), angle(b, s)].sort((u, v) => u - v),
    );
    const lo = Math.max(spans[0][0], spans[1][0]);
    const hi = Math.min(spans[0][1], spans[1][1]);
    walls.push({
      lo,
      hi,
      extent: Math.max(Math.abs(a.y - y), Math.abs(b.y - y)),
    });
  }
  let covered = -Math.PI / 2;
  for (const { lo, hi } of walls.sort((a, b) => a.lo - b.lo)) {
    if (lo <= covered) covered = Math.max(covered, hi);
  }
  assert.ok(covered >= Math.PI / 2, "gap in the skyline");
  for (const side of [-1, 1]) {
    const distance = Math.max(...road.map((p) => side * (p.y - y)));
    const end = road.filter((p) => side * (p.y - y) === distance);
    const lo = Math.min(...end.map((p) => angle(p, half)));
    const hi = Math.max(...end.map((p) => angle(p, -half)));
    assert.ok(distance > 100 && end.length >= 2);
    assert.ok(
      walls.some(
        (wall) => wall.extent < distance && wall.lo < lo && wall.hi > hi,
      ),
      "road end visible beyond the bend",
    );
  }
});

test("All six echoes have a walkable threshold and a solid back wall", () => {
  const bytes = asset("backrooms.bin");
  const [nv, nq] = new Uint32Array(bytes.slice(0, 8).buffer);
  const walls = new Float32Array(bytes.slice(8 + nv * 26 + nq * 6).buffer);
  for (const [u, v, dx, dy] of [
    [-13.45, 0.6, 0, 0.08],
    [18.45, 0.6, 0, 0.08],
    [-23.4, 7.45, 0.08, 0],
    [-23.4, 15.35, 0.08, 0],
    [-23.4, 28.45, 0.08, 0],
    [-23.4, 41.65, 0.08, 0],
  ]) {
    const trip = new Journey(level);
    const start = [seam.x - u, seam.y - v];
    let [x, y] = start;
    const walk = (sign) => {
      [x, y] = trip.move(x, y, dx * sign, dy * sign, walls);
    };
    for (let i = 0; i < 36; i++) walk(1);
    assert.ok(Math.hypot(x - start[0], y - start[1]) > 2.85, [u, v].join());
    for (let i = 0; i < 36; i++) walk(-1);
    assert.ok(Math.hypot(x - start[0], y - start[1]) < 1e-5);
    for (let i = 0; i < 110; i++) walk(1);
    assert.ok(Math.hypot(x - start[0], y - start[1]) <= 7.01);
  }
});

test("Only the shared room echo still has the central table obstacle", () => {
  const bytes = asset("backrooms.bin");
  const [nv, nq] = new Uint32Array(bytes.slice(0, 8).buffer);
  const walls = new Float32Array(bytes.slice(8 + nv * 26 + nq * 6).buffer);
  // Cross in front of the former table positions, in each room's local X.
  // The shortened passage at Slava's and the bent bed must still be walkable.
  for (const [u, v, south, hasTable] of [
    [-15, -3.4, true, true],
    [20, -3.4, true, false],
    [-27.4, 6, false, false],
    [-27.4, 17, false, false],
    [-27.4, 27, false, false],
    [-27.4, 43, false, false],
  ]) {
    const trip = new Journey(level);
    const dx = south ? 0.05 : 0, dy = south ? 0 : -0.05;
    let x = seam.x - u - dx * 14, y = seam.y - v - dy * 14;
    const start = [x, y];
    for (let i = 0; i < 28; i++) [x, y] = trip.move(x, y, dx, dy, walls);
    const travelled = Math.hypot(x - start[0], y - start[1]);
    assert.ok(hasTable ? travelled < 0.7 : travelled > 1.39, [u, v].join());
  }
});
