import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { gunzipSync } from "fflate";
import { moveInMaze, seam } from "../src/backrooms.js";
import { createMeadow, fieldSpeed, threshold } from "../src/meadow.js";
import { createSlide, mouth, flightPose, fallingPose } from "../src/slide.js";

const asset = (name) => readFileSync(new URL("../docs/" + name, import.meta.url));
const field = createMeadow(asset("meadow.bin"));

test("the slide is reachable along the taped wall and cannot be walked through", () => {
  const maze = gunzipSync(asset("backrooms.bin"));
  const [nv, nq] = new Uint32Array(maze.slice(0, 8).buffer);
  const walls = new Float32Array(maze.slice(8 + nv * 26 + nq * 6).buffer);
  let x = seam.x,
    y = seam.y - 0.43;
  for (let i = 0; i < 50; i++) [x, y] = moveInMaze(x, y, (mouth.x - seam.x) / 50, 0, walls);
  assert.ok(Math.abs(x - mouth.x) < 0.01 && Math.abs(y - mouth.y) < 1);
  for (let i = 0; i < 12; i++) [x, y] = moveInMaze(x, y, 0, 0.1, walls);
  assert.ok(y < mouth.y);
});

test("the ride moves continuously from the flume to the garden and can be repeated", () => {
  const slide = createSlide();
  for (const portrait of [false, true]) {
    const start = slide.sample(0, portrait, false).pose;
    assert.deepEqual(start.slice(0, 3), mouth.toArray());
    slide.moveToField();
    let prev = slide.sample(0, portrait, false).pose;
    for (let i = 1; i <= 200; i++) {
      const { pose, bank } = slide.sample(i / 200, portrait, false);
      assert.ok(Math.abs(bank) < 0.4);
      assert.ok(Math.hypot(...pose.slice(0, 3).map((v, k) => v - prev[k])) < 0.4);
      prev = pose;
    }
    const launch = flightPose(0, portrait);
    assert.ok(launch.every((value, i) => Math.abs(prev[i] - value) < 0.001));
    assert.deepEqual(flightPose(1.18, portrait).slice(0, 3), [0, 2.34, 1.62]);
    slide.reset();
  }
});

test("there is no door frame or collision behind the garden landing", () => {
  const [, y] = field.move(0.84, 0, 0, -3.1, 0);
  assert.ok(y < -3);
  field.root.traverse((mesh) => {
    if (!mesh.isMesh || mesh.material.defines.GRASS) return;
    const p = mesh.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      if (
        p.getZ(i) > 0.7 &&
        Math.abs(p.getX(i) - 0.84) < 0.73 &&
        Math.abs(p.getY(i) + 2.12) < 0.36
      )
        assert.fail("garden door geometry still present");
    }
  });
});

test("terrain and fences come from the supplied model, even on long steps", () => {
  assert.equal(field.ground(0, 2.34), 0);
  assert.ok(field.ground(0, 54) < -1);
  assert.equal(field.ground(0, 153), 6.299);
  for (const sign of [-1, 1]) {
    const [x] = field.move(0, 90, sign * 4, 0, 1);
    assert.ok(sign * x > 1 && sign * x < 1.5);
  }
  assert.equal(field.free(0, threshold, 0), false);
  assert.equal(field.free(0, threshold, 1), true);
});

for (const fps of [20, 60]) {
  test("walk from landing to the opening door at " + fps + " fps", () => {
    field.reset();
    let y = 2.34;
    assert.equal(field.open, 0);
    for (let i = 0; i < 45 * fps && y < threshold - 0.18; i++) {
      const [, next] = field.move(0, y, 0, fieldSpeed(y) / fps, field.open);
      assert.ok(next > y, "blocked at " + y);
      y = next;
      field.update(1 / fps, 0, y);
      if (y < 141) assert.equal(field.open, 0);
      if (y > 149) assert.equal(field.open, 1);
    }
    assert.ok(y >= threshold - 0.18);
    field.reset();
    assert.equal(field.open, 0);
  });
}

test("land on the floor facing the centre of the knife", () => {
  const [x, y, z, yaw, pitch] = fallingPose(1.1, false);
  assert.ok(fallingPose(0, false)[2] > 3);
  assert.ok(fallingPose(0.64, false)[2] < z);
  assert.ok(Math.hypot(x, y + 0.48) > 0.9);
  assert.ok(Math.abs(x - 0.18) < 0.01 && Math.cos(yaw) < -0.99);
  assert.ok(Math.abs(z + (y - 0.022) * Math.tan(pitch) - 0.802) < 0.025);
});
