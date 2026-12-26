import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "fflate";
import { Journey } from "../src/journey.js";
import { createCat } from "../src/cat.js";
import { seam } from "../src/backrooms.js";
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
      if (y < trip.end) assert.equal(trip.white, 0);
      if (trip.white) break;
    }
    assert.ok(trip.white);
    assert.equal(trip.swing(level.count - 1), 1);
    assert.equal(trip.sound, "goodbye");
    // Crossing the old taped-wall coordinates on this floor must be harmless.
    assert.ok(trip.y + trip.end > seam.y);
    trip.reset();
    assert.equal(trip.sound, "maze");
    assert.equal(trip.white, 0);
    assert.ok(trip.callable);
  });
}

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

test("The giant shares the exact Blender mesh and loops smoothly around a moving observer", () => {
  const cat = createCat(asset("cat.bin"));
  const giant = cat.makeGiant();
  assert.equal(cat.mesh.geometry, giant.mesh.geometry);
  assert.equal(giant.mesh.scale.x / cat.mesh.scale.x, 100);
  let last;
  for (let n = 0; n < 60 * 90; n++) {
    const x = 8 * Math.sin(n / 251),
      y = 100 + n * 0.05;
    giant.giantStep(1 / 60, x, y, n / 60, 0, level.orbit);
    const p = giant.mesh.position;
    if (n === 0) assert.ok(p.y - y > 180);
    if (n >= 540) assert.ok(Math.abs(Math.hypot(p.x - x, p.y - y) - 78) < 0.01);
    if (last) assert.ok(last.distanceTo(p) < 0.44);
    last = p.clone();
  }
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
