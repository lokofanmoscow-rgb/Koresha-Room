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

test("Kaká sits between the club posters with clearance below both frames", () => {
  const lowerEdges = new Map();
  let top = 0,
    left = Infinity,
    right = -Infinity;
  let shirt = false,
    trousers = false,
    face = false;
  visit("damir", (layer, tint, x, y, z) => {
    if (layer === 28 || layer === 29)
      lowerEdges.set(layer, Math.min(z, lowerEdges.get(layer) ?? Infinity));
    if (layer < 111 || layer > 116) return;
    top = Math.max(top, z);
    if (layer === 111 && Math.abs(x + 0.31) < 0.01 && y < -1.96) face = true;
    if (layer !== 112) return;
    if (z < 0.55 && tint === 0x1c1d22) trousers = true;
    if (z > 1 && z < 1.15 && tint === 0xfcfbf7) {
      shirt = true;
      left = Math.min(left, x);
      right = Math.max(right, x);
    }
  });
  assert.ok(face && shirt && trousers);
  assert.ok(right - left > 0.45 && right - left < 0.55);
  assert.ok(top > 1.4 && top < 1.53);
  for (const layer of [28, 29]) assert.ok(lowerEdges.get(layer) - top > 0.1);
});

test("Madara has red plates and bare skin while both leg wraps stay white", () => {
  const skin = new Set(),
    wraps = new Set();
  let armor = false;
  visit("valera", (layer, tint, x, y, z) => {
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
  assert.deepEqual(skin, new Set(["feet", "arms", "face"]));
  assert.deepEqual(wraps, new Set(["lower", "raised"]));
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
