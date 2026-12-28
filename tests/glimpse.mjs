import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "fflate";
import { Group, Matrix4, Vector3 } from "three";
import {
  Glimpses,
  blocked,
  occlusion,
  scale,
  duration,
  speed,
  dashSpeed,
} from "../src/glimpse.js";
import { createRunner } from "../src/runner.js";
import { mazeWalkSpeed, seam } from "../src/backrooms.js";

const asset = (name) =>
  gunzipSync(readFileSync(new URL("../docs/" + name, import.meta.url)));
const bytes = asset("backrooms.bin");
const [nv, nq] = new Uint32Array(bytes.slice(0, 8).buffer);
const walls = new Float32Array(bytes.slice(8 + nv * 26 + nq * 6).buffer);

const hall = [
  [8.15, 1.3],
  [13.2, 1.3],
  [13.2, 26.1],
  [15.6, 26.1],
];

// Walk at normal speed and turn the camera at each junction.
function* walk(path, fps) {
  let yaw = Math.PI;
  const frames = Math.round(fps * 0.45);
  for (let i = 1; i < path.length; i++) {
    const [x, y] = path[i - 1],
      dx = path[i][0] - x,
      dy = path[i][1] - y;
    assert.equal(blocked(walls, x, y, ...path[i]), false);
    const next = Math.atan2(-dx, -dy);
    const turn = Math.atan2(Math.sin(next - yaw), Math.cos(next - yaw));
    for (let j = 1; j <= frames; j++) yield [x, y, yaw + (turn * j) / frames];
    yaw = next;
    const steps = Math.ceil((Math.hypot(dx, dy) * fps) / 2.12);
    for (let j = 1; j <= steps; j++)
      yield [x + (dx * j) / steps, y + (dy * j) / steps, yaw];
  }
}

for (const [fps, aspect, fov] of [
  [20, 0.48, 89],
  [60, 1.56, 65],
]) {
  test(
    "A distant dash behind a real wall, gone on approach at " + fps + " fps",
    () => {
      const g = new Glimpses(walls, () => 0.5);
      let frame = 0,
        first,
        corner;
      for (const [x, y, yaw] of walk(hall, fps)) {
        const now = frame++ / fps;
        const run = g.update(now, x, y, yaw, 0, fov, aspect);
        if (run && !corner) {
          first = now;
          corner = run;
          assert.ok(x === 13.2 && y === 1.3);
          assert.ok(Math.hypot(run.x - x, run.y - y) >= 13);
          const hidden = (distance) =>
            blocked(
              walls,
              x,
              y,
              run.x + run.dx * distance,
              run.y + run.dy * distance,
            );
          const [limit] = occlusion(run, x, y);
          assert.equal(hidden(run.start), false);
          assert.equal(hidden(run.start + 0.2), false);
          assert.equal(hidden(run.start + 0.3), true);
          assert.equal(hidden(limit), true);
          assert.ok((limit - run.start) / speed < 0.06);
          assert.ok(duration < 0.2);
        }
        if (corner) assert.equal(run, now - first < duration ? corner : null);
      }
      assert.ok(corner);
      assert.ok(Math.hypot(corner.x - 15.6, corner.y - 26.1) < 1);
    },
  );
}

test("When zoomed in, only distant corners qualify for a glimpse", () => {
  for (const fov of [31, 38]) {
    const g = new Glimpses(walls, () => 0.5);
    let frame = 0;
    for (const [x, y, yaw] of walk(hall, 60)) {
      const now = frame++ / 60;
      const run = g.update(now, x, y, yaw, 0, fov, 1.56);
      if (!run || now !== g.since) continue;
      const forward =
        -(run.x - x) * Math.sin(yaw) - (run.y - y) * Math.cos(yaw);
      const apparentHeight =
        (2.38 * scale) / (2 * forward * Math.tan((fov * Math.PI) / 360));
      assert.ok(apparentHeight < 0.13);
    }
    assert.equal(Boolean(g.last), fov === 38);
  }
});

test("Columns block sight but never offer hiding places", () => {
  for (const width of [0.72, 1.2]) {
    const pillar = [0, 20, width, 20 + width];
    assert.equal(new Glimpses(pillar).runs.length, 0);
    assert.ok(blocked(pillar, 0.3, 18, 0.3, 24));
  }
  // This route used to reveal both the columns themselves and a far
  // wall perfectly aligned with a nearer column in the north hall.
  const columns = [
    [-12, 33],
    [-12, 43],
    [-22, 43],
    [-22, 51.25],
    [-8, 51.25],
    [-8, 40],
    [-15, 40],
    [-15, 33],
  ];
  const window = [
    [13.2, 10.4],
    [13.2, 26.1],
    [18.7, 26.1],
  ];
  for (const path of [columns, window]) {
    const g = new Glimpses(walls, () => 0.5);
    let frame = 0;
    for (const [x, y, yaw] of walk(path, 60))
      assert.equal(g.update(frame++ / 60, x, y, yaw, 0, 89, 0.48), null);
  }
});

test("Standing still and spinning does not summon the runner, even after a walk", () => {
  const g = new Glimpses(walls, () => 0.5);
  for (let i = 0; i <= 150; i++)
    assert.equal(
      g.update(i / 20, 13.2, 10.4 + (15.7 * i) / 150, -Math.PI, 0, 89, 0.48),
      null,
    );
  for (let i = 0; i < 600; i++)
    assert.equal(
      g.update(10 + i / 20, 13.2, 26.1, -Math.PI + i * 0.12, 0, 89, 0.48),
      null,
    );
});

test("Later turns can reveal another corner after a quiet interval", () => {
  const g = new Glimpses(walls, () => 0.5);
  const path = [
    [9, 1.3],
    [13.2, 1.3],
    [13.2, 51.25],
    [9.6, 51.25],
    [13.2, 51.25],
    [13.2, 1.3],
  ];
  const sightings = [];
  let frame = 0;
  for (const [x, y, yaw] of walk(path, 60)) {
    const t = frame++ / 60;
    const run = g.update(t, x, y, yaw, 0, 65, 1.56);
    if (run && t === g.since) sightings.push({ t, ...run });
  }
  const [a, b] = sightings;
  assert.ok(a && b);
  assert.ok(b.t - a.t >= 18);
  assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= 5);
});

// Estimate the exposed fraction using the actual Blender pose, counting
// vertices on the player's side of the physical edge of the wall.
function exposedFraction(mesh) {
  const { position, linkID } = mesh.geometry.attributes;
  const { pose, edge } = mesh.material.uniforms;
  const transform = new Matrix4(),
    point = new Vector3();
  const limit = edge.value.x - 0.045 / scale;
  let visible = 0;
  for (let i = 0; i < position.count; i++) {
    transform.fromArray(pose.value, 16 * linkID.getX(i));
    point
      .fromBufferAttribute(position, i)
      .multiplyScalar(0.0001)
      .applyMatrix4(transform);
    if (point.x < limit + point.y * edge.value.y) visible++;
  }
  return visible / position.count;
}

// Walk north along the long corridor, then turn back towards the opening.
function* lookBack(fps, angle = Math.PI, stop = 37.75) {
  for (let i = -2 * fps; i <= fps; i++) {
    const t = i / fps;
    const yaw = Math.PI - angle * Math.min(1, Math.max(0, t * 2));
    yield [2 + t, 11.75, stop + Math.min(0, t * mazeWalkSpeed), yaw];
  }
}

for (const [fps, aspect, fov] of [
  [20, 0.48, 89],
  [60, 1.56, 65],
]) {
  test("A close pass clears the wall on approach at " + fps + " fps", () => {
    const maze = new Group();
    maze.userData.walls = walls;
    const runner = createRunner(asset("runner.bin"), maze, () => 0);
    const { mesh } = runner;
    const g = new Glimpses(walls, () => 0);
    let pass, first, lastExposure;
    let crossed = false;
    const startY = 37.75 - 2 * mazeWalkSpeed;
    assert.equal(blocked(walls, 11.75, startY, 11.75, 37.75, 0.2), false);
    for (const [now, x, stop, yaw] of lookBack(fps)) {
      const y = stop - (pass ? (now - first) * mazeWalkSpeed : 0);
      const run = g.update(now, x, y, yaw, 0, fov, aspect);
      runner.update(now, [seam.x - x, seam.y - y, 1.52, yaw, 0, fov], aspect);
      assert.equal(mesh.visible, Boolean(run));
      if (!run) continue;
      const { x: u, y: v } = mesh.position;
      const forward = -(u - x) * Math.sin(yaw) - (v - y) * Math.cos(yaw);
      const right = -(u - x) * Math.cos(yaw) + (v - y) * Math.sin(yaw);
      const onScreen =
        Math.abs(right) < forward * Math.tan((fov * Math.PI) / 360) * aspect;
      if (!pass) {
        pass = run;
        first = now;
        assert.equal(onScreen, false);
        assert.equal(run.speed, dashSpeed);
        assert.ok(run.speed > speed * 2 && run.duration <= 0.32);
      }
      assert.equal(run, pass);
      lastExposure = exposedFraction(mesh);
      if (onScreen && Math.hypot(u - x, v - y) < 2.5 && lastExposure > 0.9) {
        assert.equal(blocked(walls, x, y, u, v), false);
        crossed = true;
      }
    }
    assert.ok(crossed);
    assert.equal(lastExposure, 0);
    maze.traverseVisible((obj) => assert.ok(!obj.isMesh));

    // At despawn even the extremities must be behind a physical wall,
    // for any direction the player could have walked during the sprint.
    const end = pass.start + pass.duration * pass.speed;
    const travel = mazeWalkSpeed * pass.duration;
    for (let i = 0; i < 16; i++) {
      const x = 11.75 + travel * Math.cos((i * Math.PI) / 8);
      const y = 37.75 + travel * Math.sin((i * Math.PI) / 8);
      for (const s of [end - 0.72, end + 1.16]) {
        for (const d of [-0.34, 0.34]) {
          const u = pass.x + pass.dx * s + pass.fx * d;
          const v = pass.y + pass.dy * s + pass.fy * d;
          assert.ok(blocked(walls, x, y, u, v));
        }
      }
    }
  });
}

test("A close pass needs a full escape route and only rolls once per turn", () => {
  const wall = [10.2, 36, 10.8, 46.8];
  function attempt(plan, { angle, stop, fov = 65, random = () => 0, side = 1 } = {}) {
    const g = new Glimpses(plan, random);
    for (const [now, x, y, yaw] of lookBack(60, angle, stop))
      g.update(now, side * x, y, side * yaw, 0, fov, 1.56);
    return g.last;
  }
  assert.equal(attempt(wall).speed, dashSpeed);
  assert.equal(attempt([-10.8, 36, -10.2, 46.8], { side: -1 }).dx, 1);
  assert.equal(attempt(wall, { angle: Math.PI / 2 }), null);
  assert.equal(attempt(wall, { fov: 38 }), null);
  assert.equal(attempt([]), null);
  assert.equal(attempt([10.2, 36, 10.8, 36.72]), null); // pillar
  assert.equal(attempt([...wall, 8.6, 35, 9.3, 35.8]), null); // blocked exit
  assert.equal(attempt([10.2, 36, 10.8, 39], { stop: 38.75 }), null);
  let rolls = 0;
  const random = () => (++rolls === 2 ? 0.28 : 0);
  assert.equal(attempt(wall, { random }), null);
  assert.equal(rolls, 2); // initial walk distance and one failed chance
});

test("The packed runner animates, hides with its shadow and resets on leaving", () => {
  const maze = new Group();
  maze.userData.walls = walls;
  const runner = createRunner(asset("runner.bin"), maze);
  assert.ok(scale < 0.8);
  assert.deepEqual(runner.mesh.scale.toArray(), [scale, scale, scale]);
  const exposed = [];
  let frame = 0,
    firstPose;
  for (const [x, y, yaw] of walk(hall, 20)) {
    runner.update(
      frame++ / 20,
      [seam.x - x, seam.y - y, 1.52, yaw, 0, 89],
      0.48,
    );
    if (!runner.mesh.visible) continue;
    exposed.push(exposedFraction(runner.mesh));
    const pose = runner.mesh.material.uniforms.pose.value;
    assert.ok(pose.every(Number.isFinite));
    if (!firstPose) firstPose = pose.slice();
    else assert.notDeepEqual(pose, firstPose);
  }
  assert.ok(firstPose);
  assert.ok(exposed[0] > 0.4 && exposed[0] < 0.6);
  assert.ok(exposed[2] > 0.05); // Still visible at 100 ms.
  assert.ok(exposed[3] < 0.01); // Gone at 150 ms.
  assert.equal(runner.mesh.visible, false);
  runner.reset();
  for (const [x, y, yaw] of walk(hall, 20)) {
    runner.update(
      frame++ / 20,
      [seam.x - x, seam.y - y, 1.52, yaw, 0, 89],
      0.48,
    );
    if (runner.mesh.visible) break;
  }
  assert.equal(runner.mesh.visible, true);
  runner.reset();
  maze.traverseVisible((obj) => assert.ok(!obj.isMesh));
});
