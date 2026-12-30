import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { gunzipSync } from "fflate";
import { moveInMaze, seam } from "../src/backrooms.js";
import { createMeadow, fieldSpeed, threshold, dog, dogPose } from "../src/meadow.js";
import { createSlide, mouth, flightPose, fallingPose } from "../src/slide.js";

const asset = (name) => readFileSync(new URL("../docs/" + name, import.meta.url));
const field = createMeadow(asset("meadow.bin"));

test("walk from the tape to the far side of the columns and stop at the slide", () => {
  const maze = gunzipSync(asset("backrooms.bin"));
  const [nv, nq] = new Uint32Array(maze.slice(0, 8).buffer);
  const walls = new Float32Array(maze.slice(8 + nv * 26 + nq * 6).buffer);
  assert.ok(mouth.distanceTo({ x: seam.x, y: seam.y, z: 1.28 }) > 50);
  let x = seam.x,
    y = seam.y - 0.43;
  // Test actual collisions along the route, including the pile and columns.
  for (const [u, v] of [
    [3.3, 0.43],
    [3.3, 26.1],
    [9, 26.1],
    [9, 51],
    [15.3, 51],
    [15.3, 52.4],
  ]) {
    const dx = seam.x + u - x,
      dy = seam.y - v - y;
    const steps = Math.ceil(Math.hypot(dx, dy) / 0.095);
    for (let i = 0; i < steps; i++) [x, y] = moveInMaze(x, y, dx / steps, dy / steps, walls);
    assert.ok(
      Math.hypot(x - seam.x - u, y - seam.y + v) < 0.01,
      "blocked at " + [x - seam.x, seam.y - y],
    );
  }
  assert.ok(Math.abs(x - mouth.x) < 0.01 && y > mouth.y && y - mouth.y < 1);
  for (let i = 0; i < 12; i++) [x, y] = moveInMaze(x, y, 0, -0.1, walls);
  assert.ok(y > mouth.y);
  const slide = createSlide();
  assert.ok(slide.sample(0.01, false, true).pose[1] < mouth.y);
  slide.moveToField();
  slide.reset();
  assert.ok(slide.sample(0.01, false, true).pose[1] < mouth.y);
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

test("the face texture is registered to the eyes and muzzle and fades into the coat", () => {
  const img = asset("art/sable.jpg");
  assert.equal(img.readUInt16BE(0), 0xffd8);
  for (const layer of ["coat", "eyes", "nose", "detail"]) {
    const { position, coatUV } = field.pet.getObjectByName("dog_" + layer).geometry.attributes;
    assert.equal(coatUV.count, position.count);
    assert.ok(coatUV.normalized);
    let min = 1,
      max = 0;
    for (let i = 0; i < coatUV.count; i++) {
      const weight = coatUV.getZ(i);
      if (weight > 0) {
        assert.ok(coatUV.getX(i) > 0 && coatUV.getX(i) < 1);
        assert.ok(coatUV.getY(i) > 0 && coatUV.getY(i) < 1);
      }
      min = Math.min(min, weight);
      max = Math.max(max, weight);
    }
    assert.ok(max > 0.5);
    if (layer === "coat") assert.equal(min, 0);
  }
  assert.equal(field.pet.getObjectByName("dog_fur").geometry.attributes.coatUV, undefined);
});

test("the dog rests between the chair and the puddle facing the landing", () => {
  const { pet } = field;
  const { x, y, z } = pet.position;
  assert.equal(z, field.ground(x, y));
  assert.equal(field.free(x, y, 0), false);
  assert.ok(y > -3.424 && y < 0 && x > -3.275 && x < 0);
  const a = pet.rotation.z;
  assert.ok(Math.abs(Math.atan2(-x, y - 2.34) - a) < 1e-5);
  for (const layer of ["coat", "fur", "nose", "eyes", "detail"]) {
    const mesh = pet.getObjectByName("dog_" + layer);
    mesh.geometry.computeBoundingBox();
    assert.ok(mesh.geometry.boundingBox.min.z >= -0.001);
    assert.ok(mesh.geometry.boundingBox.max.z < 0.7);
  }
  for (const close of [false, true])
    for (const aspect of [0.48, 1.52]) {
      const [u, v, h, yaw, pitch, fov] = dogPose(close, aspect);
      assert.ok(field.free(u, v, 0));
      assert.ok(h > 0 && pitch < 0 && fov > 25 && fov < 94);
      assert.ok(Math.abs(yaw + a) < 1e-5);
    }
  field.update(0.03, dog.x, dog.y + 1);
  assert.ok(pet.visible && pet.getObjectByName("dog_fur").visible);
  field.update(0.03, 0, 9);
  assert.equal(pet.getObjectByName("dog_fur").visible, false);
  field.update(0.03, 0, 50);
  assert.equal(pet.visible, false);
});
