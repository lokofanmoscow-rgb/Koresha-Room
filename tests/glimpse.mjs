import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "fflate";
import { Group } from "three";
import {
  Glimpses,
  blocked,
  occlusion,
  scale,
  duration,
  speed,
} from "../src/glimpse.js";
import { createRunner } from "../src/runner.js";
import { seam } from "../src/backrooms.js";

const asset = (name) =>
  gunzipSync(readFileSync(new URL("../docs/" + name, import.meta.url)));
const bytes = asset("backrooms.bin");
const [nv, nq] = new Uint32Array(bytes.slice(0, 8).buffer);
const walls = new Float32Array(bytes.slice(8 + nv * 26 + nq * 6).buffer);

// Walk the east hall, look right towards the red window, then follow the figure.
function* east(fps) {
  const steps = fps * 7.5;
  for (let i = 0; i <= steps; i++)
    yield [13.2, 10.4 + (15.7 * i) / steps, -Math.PI];
  const turn = Math.round(fps * 0.45);
  for (let i = 1; i <= turn; i++)
    yield [13.2, 26.1, -Math.PI + (Math.PI * 0.5 * i) / turn];
  for (let i = 1; i <= fps * 4.5; i++)
    yield [13.2 + (2 * i) / fps, 26.1, -Math.PI / 2];
  for (let i = 1; i <= fps; i++) yield [22.2, 26.1 - (2 * i) / fps, 0];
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
      for (const [x, y, yaw] of east(fps)) {
        const now = frame++ / fps;
        const run = g.update(now, x, y, yaw, 0, fov, aspect);
        if (run && !corner) {
          first = now;
          corner = run;
          assert.ok(now > 7.5 && now <= 8);
          assert.ok(Math.hypot(run.x - x, run.y - y) > 8.7);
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
          // The head and shoulders are already around the corner on frame one.
          assert.equal(hidden(run.start + 0.2 * scale), true);
          assert.equal(hidden(limit), true);
          assert.ok((limit - run.start) / speed < 0.03);
          assert.ok(duration < 0.2);
        }
        if (corner) assert.equal(run, now - first < duration ? corner : null);
      }
      assert.ok(corner);
      assert.ok(Math.hypot(corner.x - 22.2, corner.y - 24.1) < 1);
    },
  );
}

test("When zoomed in, only distant corners qualify for a glimpse", () => {
  const g = new Glimpses(walls, () => 0.5);
  let frame = 0;
  for (const [x, y, yaw] of east(60)) {
    const now = frame++ / 60;
    const run = g.update(now, x, y, yaw, 0, 31, 1.56);
    if (!run || now !== g.since) continue;
    const forward = -(run.x - x) * Math.sin(yaw) - (run.y - y) * Math.cos(yaw);
    const apparentHeight =
      (2.38 * scale) / (2 * forward * Math.tan((31 * Math.PI) / 360));
    assert.ok(apparentHeight < 0.19);
  }
  assert.ok(g.last);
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
    [-12, 33],
    [-12, 43],
    [-22, 43],
    [-22, 51.25],
    [-8, 51.25],
    [-8, 40],
    [-15, 40],
    [-15, 33],
  ];
  let t = 0,
    yaw = Math.PI;
  const sightings = [];
  function step(x, y, angle) {
    const prev = g.run;
    const run = g.update(t, x, y, angle, 0, 65, 1.56);
    if (run && !prev) sightings.push({ t, ...run });
    t += 1 / 60;
  }
  for (let i = 1; i < path.length; i++) {
    const [x, y] = path[i - 1],
      dx = path[i][0] - x,
      dy = path[i][1] - y;
    const next = Math.atan2(-dx, -dy);
    const turn = Math.atan2(Math.sin(next - yaw), Math.cos(next - yaw));
    for (let j = 1; j <= 27; j++) step(x, y, yaw + (turn * j) / 27);
    yaw = next;
    const n = Math.ceil((Math.hypot(dx, dy) * 60) / 2.12);
    for (let j = 1; j <= n; j++) step(x + (dx * j) / n, y + (dy * j) / n, yaw);
  }
  const [a, b] = sightings;
  assert.ok(a && b);
  assert.ok(b.t - a.t >= 18);
  assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= 5);
});

test("The packed runner animates, hides with its shadow and resets on leaving", () => {
  const maze = new Group();
  maze.userData.walls = walls;
  const runner = createRunner(asset("runner.bin"), maze);
  assert.ok(scale < 0.8);
  assert.deepEqual(runner.mesh.scale.toArray(), [scale, scale, scale]);
  let frame = 0,
    firstPose;
  for (const [x, y, yaw] of east(20)) {
    runner.update(
      frame++ / 20,
      [seam.x - x, seam.y - y, 1.52, yaw, 0, 89],
      0.48,
    );
    if (!runner.mesh.visible) continue;
    const pose = runner.mesh.material.uniforms.pose.value;
    assert.ok(pose.every(Number.isFinite));
    if (!firstPose) firstPose = pose.slice();
    else assert.notDeepEqual(pose, firstPose);
  }
  assert.ok(firstPose);
  assert.equal(runner.mesh.visible, false);
  runner.reset();
  for (const [x, y, yaw] of east(20)) {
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
