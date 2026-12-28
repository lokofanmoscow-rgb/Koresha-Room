import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "fflate";
import { PerspectiveCamera, Vector3 } from "three";
import { createCat } from "../src/cat.js";
import { chaseCamera, rugCenter } from "../src/chase.js";
import { Journey } from "../src/journey.js";

const model = gunzipSync(readFileSync(new URL("../docs/cat.bin", import.meta.url)));
const { PI, abs } = Math;

function room(x, y, angle, vertices = []) {
  return {
    position: new Vector3(x, y, 0),
    rotation: { z: angle },
    geometry: { attributes: { position: { array: vertices } } },
  };
}

test("controlling Myavs pauses a meal and restores the same pet at the bowl", () => {
  const cat = createCat(model, true);
  const pet = cat.mesh;
  for (let i = 0; i < 900 && cat.food.value === 1; i++)
    cat.update(1 / 30, null, false);
  assert.equal(cat.food.value, 7 / 8);
  const atBowl = pet.position.clone();
  const carpet = rugCenter(room(0, -5.9, PI));
  cat.drive(0, 0, -5.9, 0, carpet);
  for (let i = 0; i < 150; i++)
    cat.drive(1 / 30, i / 100, -5.9, 0, carpet);
  assert.equal(pet.position.z, 0.016);
  assert.ok(abs(pet.rotation.z - PI / 2) < 0.001);
  assert.equal(cat.food.value, 7 / 8);
  cat.drive(0, 2, -60, PI);
  assert.equal(pet.position.z, 0);
  assert.equal(pet.rotation.z, 0);
  cat.update(0, null, false);
  assert.equal(pet, cat.mesh);
  assert.ok(atBowl.distanceTo(pet.position) < 0.0001);
  for (let i = 0; i < 150; i++) cat.update(1 / 30, null, false);
  assert.equal(cat.food.value, 0.5);
});

test("orbiting does not turn the idle cat, but a lift ride faces the doors", () => {
  const cat = createCat(model);
  const giant = cat.makeGiant();
  const start = giant.mesh.position.clone();
  cat.drive(0, -12, -80, PI);
  cat.drive(1 / 30, -12, -80, 0);
  assert.equal(cat.mesh.rotation.z, 0);
  for (let i = 0; i < 60; i++) cat.drive(1 / 30, -12, -80, 0, null, true);
  assert.ok(abs(cat.mesh.rotation.z - PI) < 0.001);
  assert.deepEqual(giant.mesh.position, start);
});

function camera(aspect) {
  const cam = new PerspectiveCamera(65, aspect, 0.025, 360);
  cam.up.set(0, 0, 1);
  return cam;
}

for (const aspect of [390 / 812, 16 / 9]) {
  test("the orbit keeps the cat in frame at aspect " + aspect, () => {
    const cam = camera(aspect);
    const follow = chaseCamera();
    const scene = room(0, 0, 0, [0, -0.74, 0.94]);
    for (const pitch of [-0.97, -0.16, 0.65]) {
      for (let i = 0; i < 16; i++) {
        const yaw = i * PI / 8;
        follow(cam, [0, 0, 1.46, yaw, pitch], scene, null, null, 0);
        cam.updateProjectionMatrix();
        cam.updateMatrixWorld();
        assert.ok(cam.position.z > 0.075);
        for (const z of [0, 0.55]) {
          const p = new Vector3(0, 0, z).project(cam);
          assert.ok(abs(p.x) < 0.001 && abs(p.y) < 0.8 && abs(p.z) < 1);
        }
      }
    }
    follow(cam, [0, 0, 1.46, 0, -0.18], scene, null, null, 0);
    assert.ok(cam.position.y > -0.74);
    follow(cam, [0, -2.53, 1.46, 0, -0.18], scene, null, null, 0);
    assert.ok(cam.position.y > -2.82);
  });
}

test("the camera passes an open leaf and stays inside once it closes", () => {
  const follow = chaseCamera(), cam = camera(1.5);
  const first = room(0, 0, 0), second = room(0, -5.9, PI);
  const door = { x: 0, y: -2.95, handleX: 0.3, rest: 0, pivot: { rotation: { z: 1.63 } } };
  const crossing = { door, nextRoom: second, entering: true };
  const pose = [0, -3.64, 1.46, PI, -0.18];
  follow(cam, pose, first, null, crossing, 0);
  assert.ok(cam.position.y > door.y);
  door.pivot.rotation.z = 0;
  follow(cam, pose, first, null, crossing, 0.05);
  assert.ok(cam.position.y < door.y);
});

test("the lift and numbered passage constrain the chase camera", () => {
  const trip = new Journey({ x: 13.2, depth: 52.8, pitch: 1.68, count: 112, start: 3.25 });
  const scene = { userData: { walls: [] } };
  const follow = chaseCamera(), cam = camera(0.48);
  trip.ride = {};
  follow(cam, [trip.x, trip.y - 1.37, 1.52, 0, 0], scene, trip, null, 0);
  assert.ok(cam.position.y >= trip.y - 2.05);
  trip.ride = null;
  trip.upper = true;
  trip.wave = 9;
  follow(cam, [trip.x, trip.y + 10, 1.52, PI / 2, 0], scene, trip, null, 0);
  assert.ok(cam.position.x >= trip.x - 0.276);
});
