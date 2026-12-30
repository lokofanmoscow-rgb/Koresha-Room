import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "fflate";

// Inspect the packed meshes served by Pages, in Blender's local room axes.
function visit(name, inspect) {
  const path = new URL("../docs/" + name + ".bin", import.meta.url);
  const bytes = gunzipSync(readFileSync(path));
  const [count] = new Uint32Array(bytes.buffer, bytes.byteOffset, 1);
  const xyz = new Int16Array(bytes.buffer, bytes.byteOffset + 8, 3 * count);
  const colors = bytes.subarray(8 + 13 * count);
  const pos = new Int16Array(3);
  for (let i = 0; i < count; i++) {
    for (let j = 0; j < 3; j++) pos[j] += xyz[i + j * count];
    inspect(
      colors[i + 3 * count],
      (colors[i] << 16) | (colors[i + count] << 8) | colors[i + 2 * count],
      pos[0] / 9000,
      pos[1] / 9000,
      pos[2] / 9000,
    );
  }
}

test("Kaká and Vito occupy the outer seats under Rubin and Spartak", () => {
  const lowerEdges = new Map();
  const top = [0, 0], faces = [[], []];
  let left = Infinity,
    right = -Infinity;
  let shirt = false, trousers = false, suit = false, tie = false;
  const seats = new Set();
  let texturedNeck = false;
  visit("damir", (layer, tint, x, y, z) => {
    if (layer === 28 || layer === 29)
      lowerEdges.set(layer, Math.min(z, lowerEdges.get(layer) ?? Infinity));
    if (layer === 5) {
      assert.ok(tint !== 0x8c422d && tint !== 0xdec79e, "unexpected throw pillow");
      if (tint === 0x325762 && z > 0.51)
        seats.add(Math.round((x + 0.31) / 0.771));
    }
    if (layer < 111 || layer === 117 || layer > 123) return;
    const person = layer >= 118 ? 1 : 0;
    top[person] = Math.max(top[person], z);
    if (layer === 111 || layer === 118) faces[person].push(x);
    // Texture 118 must continue below the jaw, down to the shirt collar.
    if (layer === 118 && z > 1.2 && z < 1.22 && y > -2.1) texturedNeck = true;
    if (layer === 120 && tint === 0x22232e && z > 1) suit = true;
    if (layer === 121 && z > 1) tie = true;
    if (layer !== 112) return;
    if (z < 0.55 && tint === 0x1c1d22) trousers = true;
    if (z > 1 && z < 1.15 && tint === 0xfcfbf7) {
      shirt = true;
      left = Math.min(left, x);
      right = Math.max(right, x);
    }
  });
  assert.ok(shirt && trousers && suit && tie && texturedNeck);
  assert.deepEqual(seats, new Set([-1, 0, 1]));
  assert.ok(right - left > 0.45 && right - left < 0.55);
  for (const [person, center] of [0.461, -1.081].entries()) {
    const xs = faces[person];
    assert.ok(xs.length > 0);
    assert.ok(Math.abs((Math.min(...xs) + Math.max(...xs)) / 2 - center) < 0.01);
    assert.ok(top[person] > 1.4 && top[person] < 1.53);
    assert.ok(lowerEdges.get(28 + person) - top[person] > 0.1);
  }
});

test("Madara wears two gloves, red plates and white leg wraps", () => {
  const skin = new Set(),
    gloves = new Set(),
    wraps = new Set();
  let armor = false;
  visit("valera", (layer, tint, x, y, z) => {
    if (y >= 0) return;
    if (layer === 100 && tint === 0x26262a && y < -1.6) {
      if (z > 0.45 && z < 0.55) gloves.add("lower");
      if (z > 0.8 && z < 0.93) gloves.add("raised");
    }
    if (layer === 101 && tint === 0xa83d42) armor = true;
    if (layer === 102 && tint === 0xefbd98) {
      if (z > 1.15) skin.add("face");
      if (z < 0.12) skin.add("feet");
      if (z > 0.63 && z < 1.05) skin.add("arms");
    }
    if (layer === 100 && tint === 0xeeeeed && z < 0.85)
      wraps.add(z < 0.45 ? "lower" : "raised");
  });
  assert.ok(armor);
  assert.deepEqual(gloves, new Set(["lower", "raised"]));
  assert.deepEqual(skin, new Set(["feet", "arms", "face"]));
  assert.deepEqual(wraps, new Set(["lower", "raised"]));
});

test("the two seated figures look at each other across Valera’s table", () => {
  // The line between the eyes is perpendicular to the line of sight.
  function eye() {
    return { x: 0, y: 0, z: 0, count: 0 };
  }
  const madara = [eye(), eye()], hashirama = [eye(), eye()];
  visit("valera", (layer, tint, x, y, z) => {
    if (layer !== 102 || (tint !== 0xfafafa && tint !== 0xfff4dd)) return;
    const pair = y < 0 ? madara : hashirama;
    const point = pair[x < (y < 0 ? -0.67 : -0.99) ? 0 : 1];
    point.x += x;
    point.y += y;
    point.z += z;
    point.count++;
  });
  for (const point of [...madara, ...hashirama]) {
    assert.ok(point.count);
    for (const key of ["x", "y", "z"]) point[key] /= point.count;
  }
  const dx = (madara[0].x + madara[1].x - hashirama[0].x - hashirama[1].x) / 2;
  const dy = (madara[0].y + madara[1].y - hashirama[0].y - hashirama[1].y) / 2;
  assert.ok(dy < -3.9 && Math.abs(madara[0].z - hashirama[0].z) < 0.005);
  for (const [left, right] of [madara, hashirama]) {
    const slope = (right.y - left.y) / (right.x - left.x);
    assert.ok(Math.abs(dx + dy * slope) < 0.02);
  }
});

test("Zenit is over Hashirama, clear of the portrait, and City and the display are centred together", () => {
  let sofaEdge = -Infinity, frameEdge = Infinity, hairTop = 0;
  let zenitBottom = Infinity, zenitLeft = Infinity, zenitRight = -Infinity;
  let shelfEnd = Infinity, shelfStart = -Infinity, cityEnd = -Infinity, cityStart = Infinity;
  const layers = new Set();
  visit("valera", (layer, tint, x, y, z) => {
    layers.add(layer);
    if (layer === 5 && tint === 0xa45127 && y > 1.8) sofaEdge = Math.max(sofaEdge, x);
    if (layer === 1 && tint === 0x925330 && x > 0 && y > 2.82 && z > 1 && z < 2.3)
      frameEdge = Math.min(frameEdge, x);
    if (layer === 103 && y > 1.5) hairTop = Math.max(hairTop, z);
    if (layer === 29) {
      assert.ok(y > 2.8);
      zenitLeft = Math.min(zenitLeft, x);
      zenitRight = Math.max(zenitRight, x);
      zenitBottom = Math.min(zenitBottom, z);
    }
    if (layer === 24 || layer === 25) {
      assert.ok(x > 2.27);
      shelfEnd = Math.min(shelfEnd, y);
      shelfStart = Math.max(shelfStart, y);
    }
    if (layer === 28) {
      assert.ok(x > 2.9);
      cityStart = Math.min(cityStart, y);
      cityEnd = Math.max(cityEnd, y);
    }
  });
  for (const k of [10, 24, 25, 27, 28, 29, 31]) assert.ok(layers.has(k));
  for (const k of [7, 30, 32]) assert.ok(!layers.has(k));
  assert.ok(frameEdge - sofaEdge > 0.2 && frameEdge - sofaEdge < 0.3);
  assert.ok(hairTop > 1.45 && zenitBottom - 0.058 > hairTop);
  assert.ok(Math.abs((zenitLeft + zenitRight) / 2 + 0.99) < 0.001);
  // City’s wooden frame extends 5.75 cm beyond the print.
  assert.ok(cityStart - 0.0575 > shelfStart);
  assert.ok(Math.abs(cityEnd + 0.0575 + shelfEnd) < 0.01);
});

test("only the City poster has a picture light in Valera’s room", () => {
  let cityLamp = false;
  visit("valera", (layer, tint, x, y, z) => {
    if (layer !== 4) return;
    if (x > 2.7 && Math.abs(y - 1.18) < 0.3 && z > 2.5) cityLamp = true;
    // The two higher frames above the sofas have no lamp on either wall.
    assert.ok(!(Math.abs(y) > 2.6 && x < 0 && z > 2.9));
  });
  assert.ok(cityLamp);
});

test("the shared computer faces into the room directly below the referee", () => {
  function bounds(room, screen) {
    const monitor = { min: Infinity, max: -Infinity, bottom: Infinity, top: -Infinity };
    const poster = { ...monitor };
    visit(room, (layer, tint, x, y, z) => {
      if (layer !== screen && layer !== 21) return;
      const item = layer === screen ? monitor : poster;
      const horizontal = room === "room" ? y : x;
      if (layer === 117) assert.ok(Math.abs(x - 2.661) < 0.001);
      item.min = Math.min(horizontal, item.min);
      item.max = Math.max(horizontal, item.max);
      item.bottom = Math.min(z, item.bottom);
      item.top = Math.max(z, item.top);
    });
    return { monitor, poster };
  }
  const { monitor, poster } = bounds("room", 117);
  const original = bounds("sergey", 48).monitor;
  assert.ok(Math.abs(monitor.min + monitor.max - poster.min - poster.max) < 0.001);
  assert.ok(monitor.top + 0.4 < poster.bottom);
  assert.ok(Math.abs(monitor.max - monitor.min - (original.max - original.min)) < 0.001);
  assert.equal(monitor.bottom, original.bottom);
  assert.equal(monitor.top, original.top);
});
