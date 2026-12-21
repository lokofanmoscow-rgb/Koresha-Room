// Both meshes face the same way. The yellow side begins at the far wall of
// the fifth room, and is only drawn when the player's eyes have crossed it.
export const seam = { x: 1.36, y: -26.55, half: 0.53 };
export function moveInMaze(x, y, dx, dy, walls) {
  // Resolve each axis independently to slide around pilasters and furniture.
  // Max walk step is 0.11 m. All solid walls are at least 0.6 m thick.
  let u = seam.x - x,
    v = seam.y - y;
  const radius = 0.2;
  const free = (a, b) => {
    if (
      Math.abs(a) > 24 - radius ||
      b > 52.8 - radius ||
      (b < radius && Math.abs(a) > seam.half)
    )
      return false;
    for (let i = 0; i < walls.length; i += 4) {
      if (
        a > walls[i] - radius &&
        a < walls[i + 2] + radius &&
        b > walls[i + 1] - radius &&
        b < walls[i + 3] + radius
      )
        return false;
    }
    return true;
  };
  if (free(u - dx, v)) u -= dx;
  if (free(u, v - dy)) v -= dy;
  return [seam.x - u, seam.y - v];
}

// A mains hum and a slow beat between two slightly detuned ballasts.
function ballasts(ctx) {
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.connect(ctx.destination);
  for (const [hz, level] of [
    [60, 0.022],
    [120, 0.033],
    [120.38, 0.009],
  ]) {
    const node = ctx.createOscillator(),
      amp = ctx.createGain();
    node.frequency.value = hz;
    amp.gain.value = level;
    node.connect(amp).connect(gain);
    node.start();
  }
  return gain;
}

// Reuse one streaming element for both tracks. Keeping the two masters in
// decoded AudioBuffers would take about 190 MB on a phone.
export function mazeSound(ctx, tracks, failed) {
  const hum = ballasts(ctx);
  const score = new Audio();
  score.preload = "auto";
  // Soften the top octave without cutting the body of the score.
  const treble = ctx.createBiquadFilter();
  treble.type = "highshelf";
  treble.frequency.value = 6500;
  treble.gain.value = -3;
  const mix = ctx.createGain();
  mix.gain.value = 0;
  ctx.createMediaElementSource(score)
    .connect(treble)
    .connect(mix)
    .connect(ctx.destination);

  let index = -1;
  let playing = false;
  let pauseTimer;
  let waitingForTap = false;
  let attempt = 0;

  function select(next) {
    index = next;
    mix.gain.setValueAtTime(0, ctx.currentTime);
    score.src = tracks[index].src;
  }
  async function play() {
    const id = ++attempt;
    waitingForTap = false;
    try {
      // Start the fade once playback has actually begun, even on slow loads.
      await score.play();
      if (id !== attempt || !playing) return;
      const level = 0.34 * 10 ** (tracks[index].trimDb / 20);
      mix.gain.setTargetAtTime(level, ctx.currentTime, 0.16);
    } catch (error) {
      if (id !== attempt || !playing) return;
      if (error.name === "NotAllowedError") waitingForTap = true;
      else failed();
    }
  }
  score.onended = () => {
    if (!playing) return;
    select(1 - index);
    play();
  };
  function gesture() {
    if (playing && waitingForTap) play();
  }
  // Start loading a single track on approach, without delaying the page.
  function prepare() {
    if (index < 0 && !pauseTimer) select(Math.random() < 0.5 ? 0 : 1);
  }
  function start() {
    clearTimeout(pauseTimer);
    pauseTimer = null;
    prepare();
    if (score.error) select(index);
    else if (score.ended) select(1 - index);
    playing = true;
    hum.gain.setTargetAtTime(0.08, ctx.currentTime, 0.1);
    play();
  }
  function stop(leaving) {
    ++attempt;
    playing = false;
    clearTimeout(pauseTimer);
    hum.gain.setTargetAtTime(0, ctx.currentTime, 0.06);
    mix.gain.setTargetAtTime(0, ctx.currentTime, leaving ? 0.12 : 0.01);
    if (leaving) index = -1;
    pauseTimer = setTimeout(() => {
      score.pause();
      pauseTimer = null;
    }, leaving ? 800 : 55);
  }
  return { prepare, start, stop, gesture };
}

export const mazeShader = `
 varying vec3 P,N,C,L;
 varying vec2 U;
 uniform sampler2D pic,wood;
 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 void main(){
   vec3 local=vec3(${seam.x}-P.x,${seam.y}-P.y,P.z);
   vec3 n=normalize(N), eye=cameraPosition-P;
   float dist=length(eye);
   vec3 v=eye/dist;
   float fres=pow(max(0.,1.-abs(dot(n,v))),3.);
   vec3 col=C;
   vec3 extra=vec3(0.);
   float grain=.023;
   #if K==52
     vec2 st=vec2(local.x+local.y,local.z);
     float paper=texture2D(pic,st/1.06).r;
     col*=paper*(255./182.);
     // Vertical stains at the joins and a darker tide line at floor level.
     float m=texture2D(pic,st*vec2(.34,.074)).r;
     col*=1.-(.13+.22*m)*exp(-9.*max(local.z-.10,0.));
     col*=.962+.048*hash(vec2(floor(st.x/.53),0.))+.03*m;
   #elif K==53
     vec2 st=local.xy;
     float tuft=texture2D(pic,st/3.6).r;
     float fine=texture2D(pic,mat2(.83,-.55,.55,.83)*st/1.136).r;
     float worn=texture2D(pic,st/15.31).r;
     col*=.40+.56*tuft+.25*fine+.10*worn;
     extra=vec3(.11,.095,.07)*L*fres;
     grain=.042;
   #elif K==54
     vec2 tiles=local.xy/1.2;
     col*=(255./182.)*texture2D(pic,tiles).r;
     col*=.966+.071*hash(floor(tiles*2.));
   #elif K==55
     vec2 uv=U-.5;
     float edge=max(abs(uv.x),abs(uv.y));
     float tubes=.5+.5*cos(uv.x*18.85);
     float frame=smoothstep(.43,.50,edge);
     col=vec3(1.,1.,.945)+(.042-.106*frame)*vec3(1.,1.,1.02)+.047*tubes;
     grain=.008;
   #elif K==56
     vec2 st=abs(n.z)>.65?local.xy:vec2(local.x+local.y,local.z);
     col*=.47+.53*texture2D(wood,st*.83).rgb/vec3(.615,.35,.177);
     extra=L*(.055*fres+.08*pow(max(0.,reflect(-v,n).z),18.));
   #elif K==57 || K==60
     vec2 st=vec2(local.x-.63*local.y,local.z+.77*local.y);
     float nap=texture2D(pic,st*.93).r;
     col*=.64+.53*nap;
     #if K==60
       vec2 weave=vec2(st.x+st.y,st.x-st.y)*49.;
       float pat=cos(weave.x)*cos(weave.y)*(1.-smoothstep(.85,3.,fwidth(weave.x)));
       col*=.98+.23*pat;
     #endif
     extra=L*(.11*fres);
     grain=.044;
   #elif K==59 || K==61
     vec3 r=reflect(-v,n);
     float light=pow(max(0.,r.z),4.);
     extra=vec3(.94,.88,.71)*L*(.09+.36*fres+.42*light);
     #if K==61
       extra*=.47;
       // Soft image of the ceiling strips in the CRT's smoked glass.
       vec2 lit=abs(fract(r.xy*vec2(1.9,1.3)+.5)-.5);
       extra+=vec3(.11,.105,.08)*smoothstep(.07,.22,r.z)*(1.-smoothstep(.08,.14,max(lit.x,lit.y*.48)));
     #endif
   #else
     extra=L*.033*fres;
   #endif
   vec3 rgb=col*L+extra;
   #if K!=55
     // Roll off bright spots while keeping the diffusers white.
     rgb=mix(rgb,1.-.17*exp(-max(rgb-.83,0.)/.17),step(.83,rgb));
   #endif
   float haze=1.-exp(-.009*max(0.,dist-4.));
   rgb=mix(rgb,vec3(.53,.415,.205),haze);
   rgb+=grain*(hash(gl_FragCoord.xy)-.5);
   gl_FragColor=vec4(rgb,1.);
 }`;
