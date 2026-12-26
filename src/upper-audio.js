// Five extra milliseconds of silence protect the 177 s loop point against
// resampling roundoff. Wrap on the audio thread, independently of WebGL.
export function upperAudio(ctx, url, failed) {
  const end = 177;
  let source,
    buffer,
    loading,
    generation = 0,
    desired = false,
    offset = 0,
    start = 0;
  const gain = ctx.createGain();
  gain.gain.value = 0.33;
  gain.connect(ctx.destination);
  function prepare() {
    if (buffer || loading) return;
    const id = generation;
    loading = fetch(url)
      .then((response) => {
        if (!response.ok) throw Error("Missing audio");
        return response.arrayBuffer();
      })
      .then((data) => ctx.decodeAudioData(data))
      .then((decoded) => {
        if (id !== generation) return;
        loading = null;
        buffer = decoded;
        if (desired) play();
      })
      .catch(() => {
        if (id !== generation) return;
        loading = null;
        if (desired) failed();
      });
  }
  function play() {
    desired = true;
    if (source) return;
    if (!buffer) return prepare();
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.loopStart = 0;
    source.loopEnd = end;
    source.connect(gain);
    start = ctx.currentTime - offset;
    source.start(0, offset);
  }
  function stop(leaving) {
    desired = false;
    if (source) {
      offset = (ctx.currentTime - start) % end;
      source.stop();
      source.disconnect();
      source = null;
    }
    if (leaving) offset = 0;
  }
  function release() {
    stop(true);
    // Drop the decoded stereo track when leaving the labyrinth, including
    // any decode that may still be in flight on a slow connection.
    generation++;
    loading = buffer = null;
  }
  return { prepare, play, stop, release };
}

// Synthesize the sliding motor, traction hum and a single strike on the
// arrival bell. These are sound effects, separate from both soundtracks.
export function liftEffects(ctx) {
  const output = ctx.createGain();
  output.connect(ctx.destination);
  let sources = [];
  function stop() {
    for (const node of sources) node.stop();
    sources = [];
  }
  function tone(t, duration, freq, end, volume, attack) {
    const source = ctx.createOscillator(),
      gain = ctx.createGain();
    t += ctx.currentTime;
    source.frequency.setValueAtTime(freq, t);
    source.frequency.exponentialRampToValueAtTime(end, t + duration * 0.75);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.00001, t + duration);
    source.connect(gain).connect(output);
    source.start(t);
    source.stop(t + duration);
    sources.push(source);
  }
  function slide(t) {
    tone(t, 1.35, 107, 186, 0.034, 0.53);
    tone(t + 0.02, 1.28, 204, 290, 0.014, 0.38);
    tone(t + 1.05, 0.27, 130, 62, 0.05, 0.009);
  }
  function call() {
    stop();
    tone(0, 0.15, 820, 460, 0.029, 0.006);
    slide(0.48);
  }
  function ride() {
    stop();
    slide(0);
    tone(1.13, 3.44, 49, 82, 0.087, 1.64);
    tone(1.32, 3.04, 99, 166, 0.025, 1.42);
    tone(4.05, 1.26, 902, 901, 0.048, 0.009);
    tone(4.05, 0.86, 2129, 2126, 0.018, 0.006);
    slide(4.32);
  }
  return { call, ride, stop };
}
