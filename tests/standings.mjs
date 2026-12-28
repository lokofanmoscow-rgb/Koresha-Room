import test from "node:test";
import assert from "node:assert/strict";
import { leagueAt } from "../src/standings.js";

test("the three monitor rows follow the mesh UVs from top to bottom", () => {
  for (const x of [0.2, 0.5, 0.8]) {
    assert.equal(leagueAt({ x, y: 0.78 }), 0);
    assert.equal(leagueAt({ x, y: 0.5 }), 1);
    assert.equal(leagueAt({ x, y: 0.22 }), 2);
  }
});

test("the bezel, pitch margins and gaps do not activate any league", () => {
  assert.equal(leagueAt(undefined), -1);
  for (const x of [0, 0.1, 0.9, 1]) assert.equal(leagueAt({ x, y: 0.5 }), -1);
  for (const y of [0, 0.36, 0.64, 1]) assert.equal(leagueAt({ x: 0.5, y }), -1);
});
