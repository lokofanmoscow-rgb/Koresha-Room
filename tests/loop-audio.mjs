import assert from "node:assert/strict";
import test from "node:test";
import { setImmediate } from "node:timers/promises";
import { loopAudio } from "../src/upper-audio.js";

function player(t, end) {
  const sources = [];
  const ctx = {
    currentTime: 0,
    createGain: () => ({ gain: {}, connect() {} }),
    decodeAudioData: async () => ({ duration: 184.375 }),
    createBufferSource() {
      const source = {
        connect() {},
        disconnect() {},
        start(at, offset) { this.offset = offset; },
        stop() { this.stopped = true; },
      };
      sources.push(source);
      return source;
    },
  };
  t.mock.method(globalThis, "fetch", async () => ({ ok: true, arrayBuffer() {} }));
  return { ctx, sources, music: loopAudio(ctx, "test.mp3", assert.fail, end) };
}

test("preloading the meadow stays silent, then loops the full recording until exit", async (t) => {
  const { ctx, sources, music } = player(t);
  music.prepare();
  await setImmediate();
  assert.equal(sources.length, 0);
  music.play();
  music.play();
  assert.equal(sources.length, 1);
  assert.equal(sources[0].loop, true);
  assert.equal(sources[0].loopStart, 0);
  assert.equal(sources[0].loopEnd, sources[0].buffer.duration);
  ctx.currentTime = 184.375 * 2 + 5;
  music.stop(false);
  assert.ok(sources[0].stopped);
  music.play();
  assert.equal(sources[1].offset, 5);
  music.release();
  assert.ok(sources[1].stopped);
  music.play();
  await setImmediate();
  assert.equal(sources[2].offset, 0);
});

test("leaving while decoding cannot start the track in the next room", async (t) => {
  const { music, sources } = player(t);
  music.play();
  music.release();
  await setImmediate();
  assert.equal(sources.length, 0);
});

test("the upper floor keeps its own 2:57 repeat point", async (t) => {
  const { ctx, music, sources } = player(t, 177);
  music.play();
  await setImmediate();
  assert.equal(sources[0].loopEnd, 177);
  ctx.currentTime = 180;
  music.stop(false);
  music.play();
  assert.equal(sources[1].offset, 3);
});
