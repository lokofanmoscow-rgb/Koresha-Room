import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "fflate";
import { bowl, createCat } from "../src/cat.js";

const model = gunzipSync(
  readFileSync(new URL("../docs/cat.bin", import.meta.url)),
);

for (const fps of [10, 30, 60]) {
  test(`Myavs only eats at the bowl and can be fed again at ${fps} fps`, () => {
    const cat = createCat(model, true);
    const step = () => cat.update(1 / fps, null, true);
    function eat() {
      const bites = [];
      for (let f = 0; f < fps * 130 && cat.food.value > 0; f++) {
        const before = cat.food.value;
        step();
        if (before === cat.food.value) continue;
        assert.ok(cat.food.value < before);
        assert.ok(cat.mesh.position.distanceTo(bowl) < 0.37);
        bites.push(f / fps);
        if (cat.food.value > 0) cat.refill(); // A partial bowl cannot be topped up.
      }
      assert.equal(cat.food.value, 0);
      assert.equal(bites.length, 8);
      assert.ok(bites[4] - bites[3] > 10, "two separate visits");
    }
    eat();
    cat.refill(); // The last bite has just disappeared, the head is still down.
    for (let i = 0; i < 2 * fps; i++) step();
    assert.equal(cat.food.value, 1);
    eat();
    for (let i = 0; i < 65 * fps; i++) step();
    assert.equal(cat.food.value, 0);
  });
}
