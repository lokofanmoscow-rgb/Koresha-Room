// Both meshes face the same way. The yellow side begins at the far wall of
// the fifth room, and is only drawn when the player's eyes have crossed it.
export const seam = { x: 1.36, y: -26.55, half: 0.53 };
// On the outer wall at the far end of the colonnade, between two rows.
export const flume = { offset: 15.3, depth: 52.8, height: 1.28 };
export const mazeWalkSpeed = 2.12;
// Keep the lens just in front of the flush window. Blend back to normal
// clearance past the jambs so strafing can never catch the player there.
export const eastWindow = {
  x: 24,
  y: 26.1,
  z: 1.52,
  half: 0.62,
  clearance: 0.06,
};
export function moveInMaze(x, y, dx, dy, walls) {
  // Resolve each axis independently to slide around pilasters and furniture.
  // Max walk step is 0.11 m. All solid walls are at least 0.6 m thick.
  let u = seam.x - x,
    v = seam.y - y;
  const radius = 0.2;
  const eastLimit = (b) => {
    const past = Math.abs(b - eastWindow.y) - eastWindow.half;
    return (
      eastWindow.x -
      radius +
      (radius - eastWindow.clearance) *
        (1 - Math.min(1, Math.max(0, past / 0.3)))
    );
  };
  const free = (a, b) => {
    if (
      // The packed walls now include the west and south perimeters,
      // with six recessed thresholds. Keep the tape passable.
      a < -30.6 + radius ||
      b < -6.6 + radius ||
      a > eastLimit(b) ||
      b > 52.8 - radius ||
      (b < radius && Math.abs(a) < 1 && Math.abs(a) > seam.half)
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
  const forward = Math.min(eastLimit(v), u - dx);
  if (free(forward, v)) u = forward;
  const along = Math.min(eastLimit(v - dy), u);
  if (free(along, v - dy)) {
    u = along;
    v -= dy;
  }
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
   float grain=.011;
   #if K==63
     // Clear glass facing wallpaper. The ceiling light reflection slides
     // independently of the shadow the frame casts on the paper behind.
     vec3 r=reflect(-v,n);
     float reach=5.*C.r/max(.01,dot(r,n));
     vec2 hit=reach*vec2(dot(r.xy,vec2(n.y,-n.x)),r.z);
     vec2 gap=abs(hit-(U-.5)*10.);
     float d=max(gap.x,gap.y);
     float gleam=1.-smoothstep(.14,.24,d);
     float bloom=exp(-2.8*d);
     float dust=texture2D(pic,vec2(local.x+local.y,local.z)*1.3).r;
     vec3 shine=mix(vec3(.25,.28,.22),vec3(1.,.88,.59),gleam+.34*bloom);
     gl_FragColor=vec4(shine,.16+.46*gleam+.19*bloom+.18*fres+.12*(dust-.7));
     return;
   #endif
   #if K==52
     if(abs(local.y-${flume.depth})<.003){
       vec2 q=vec2(local.x+${flume.offset},local.z-${flume.height});
       if(length(q)<.87) discard;
       // The flange casts a narrow shadow on the original wallpaper.
       col*=1.-.53*exp(-16.*max(0.,length(q+vec2(.035,.037))-1.02));
     }
     vec2 st=vec2(local.x+local.y,local.z);
     vec2 uv=st/1.59;
     float paper=texture2D(pic,uv).r;
     // Keep the 53 cm seams aligned. Vary the fine fibres and the
     // underlying wall colour on different, much larger length scales.
     float fleck=texture2D(pic,uv*2.83+vec2(.31,.47)).r;
     float wash=texture2D(pic,uv*vec2(.157,.29)).r;
     float strip=hash(vec2(floor(st.x/.53),dot(n.xy,vec2(11.,33.))));
     col*=1.+.87*(paper-.706)+.33*(fleck-.706)+.44*(wash-.706)+.010*(strip-.5);
     // At arm's length the paper relief catches raking light. Blend
     // away the fine directional response below a pixel of coverage.
     float detail=1.-smoothstep(.00045,.0018,length(fwidth(uv)));
     if(detail>0.){
       float edge=texture2D(pic,uv+vec2(.00024,.00049)).r-paper;
       col+=vec3(.77,.74,.53)*edge*detail;
     }
     col*=1.-.095*exp(-115.*local.z);
     extra=L*fres*vec3(.039,.042,.032);
   #elif K==53
     vec2 st=local.xy;
     float tuft=texture2D(pic,st/2.4).r;
     float fine=texture2D(pic,mat2(.83,-.55,.55,.83)*st/.94).r;
     float worn=texture2D(pic,st/13.37).r;
     col*=1.+.58*(tuft-.706)+.28*(fine-.706)+.24*(worn-.706);
     extra=vec3(.046,.044,.035)*L*fres;
   #elif K==54
     vec2 tiles=local.xy/1.2;
     float mineral=texture2D(pic,tiles).r;
     col*=1.+1.12*(mineral-.706);
     col*=.988+.024*hash(floor(tiles*2.));
   #elif K==55
     // Warm opal acrylic, subtly brighter above each fluorescent tube.
     vec2 uv=U-.5;
     float rim=smoothstep(.454,.50,max(abs(uv.x),abs(uv.y)));
     float tubes=cos(uv.x*18.85);
     float prism=cos(uv.x*810.)*cos(uv.y*1620.);
     float nearField=1.-smoothstep(.001,.005,fwidth(uv.x)+fwidth(uv.y));
     col=vec3(.948,.936,.801)+vec3(1.,1.,1.24)*(.009*tubes-.035*rim-.03*fres+.014*nearField*prism);
     if(local.x < -24. || local.y < 0.) col*=vec3(1.05,.91,.69);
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
   float haze=1.-exp(-.004*max(0.,dist-5.));
   rgb=mix(rgb,vec3(.67,.60,.34),haze);
   rgb+=grain*(hash(gl_FragCoord.xy)-.5);
   gl_FragColor=vec4(rgb,1.);
 }`;
