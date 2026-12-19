import * as T from "three";
import { gunzipSync } from "fflate";
import { vinyl } from "./vinyl.js";
import { openBook, prepareBook } from "./book.js";
const $ = (s) => document.querySelector(s);
const canvas = $("#scene"),
  pin = $("#pin"),
  modal = $("#modal"),
  photo = $("#photo"),
  stick = $("#stick");
const nav = [...document.querySelectorAll("nav button")];
const { sin, cos, min, max, PI, hypot } = Math;
const clamp = (v, l, h) => max(l, min(h, v));
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(60, 1, 0.025, 20);
camera.up.set(0, 0, 1);
let renderer,
  room,
  anim,
  near = false,
  view = 0,
  dirty = true,
  lastTime = 0;
let x, y, z, yaw, pitch, fov;
const maps = [
  "friends.jpg",
  "landscape.jpg",
  "can.jpg",
  "receipt.jpg",
  "mn.png",
  "ta.png",
  "bu.png",
  "mow.png",
  "rug.png",
  "wood.jpg",
  "poster.jpg",
  "referee.jpg",
];
const vertexShader = `
 attribute vec3 tint, light;
 varying vec3 P,N,C,L;
 varying vec2 U;
 void main(){
  P=position;N=normal;C=tint;L=light;U=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;
const fragmentShader = `
 varying vec3 P,N,C,L;
 varying vec2 U;
 uniform sampler2D pic,wood;
 float hash(vec2 p){return fract(sin(dot(mod(p,100.),vec2(12.9898,78.233)))*43758.545);}
 void main(){
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  vec3 col=C;
  float speck=hash(floor(gl_FragCoord.xy))-.5;
  float grain=.027;
  #if K >= 10
    col=texture2D(pic,U).rgb;
  #endif
  #if K==11
    gl_FragColor=vec4(col*1.04+vec3(.025,.018,.009),1.);return;
  #endif
  #if K==1 || K==6
   vec2 st=abs(n.z)>.66?P.xy:vec2(P.x+P.y,P.z);
   #if K==6
    st=mat2(.866,-.5,.5,.866)*st;
    float row=floor(st.y*5.5);
    st.x+=hash(vec2(row,3.))*2.;
    vec2 pl=vec2(st.x*.68,st.y*5.5);
    vec2 e=min(fract(pl),1.-fract(pl))/max(fwidth(pl),vec2(.0001));
    float edge=min(e.x,e.y);
    col*=.88+.2*hash(floor(pl));
    col*=.54+.46*smoothstep(.0,.85,edge);
    st=vec2(pl.x,pl.y/6.+hash(floor(pl)));
   #endif
   col*=texture2D(wood,st).rgb/vec3(.615,.35,.177);
  #endif
  #if K==5 || K==18
    grain=.051;
  #endif
  #if K==4
    col*=.84+.24*abs(n.y);
  #endif
  vec3 light=L;
  vec3 r=reflect(-v,n);
  float windowGlow=smoothstep(.58,.98,-r.x)*smoothstep(-.17,.44,r.z);
  float fres=pow(1.-abs(dot(n,v)),3.);
  vec3 highlight=vec3(0.);
  #if K==2 || K==3
   float skyline=.46+.52*smoothstep(-.2,.17,r.z)+.4*pow(1.-abs(r.z),7.);
   light*=skyline+.19;
   highlight=vec3(.46,.395,.27)*(windowGlow+.29*fres+.32*pow(max(0.,dot(r,normalize(vec3(.4,.1,.8)))),24.));
  #endif
  #if K==12
   highlight=vec3(.15)*pow(max(0.,dot(r.xy,normalize(vec2(-.82,-.6)))),12.);
  #endif
  #if K==1 || K==5 || K==6 || K==19
   highlight=vec3(.95,.86,.75)*(.115*fres+.115*windowGlow)*light;
  #endif
  #if K==13
   col=mix(col*1.38,vec3(.96,.865,.71),.15);
  #endif
  vec3 rgb=col*light+highlight+grain*speck;
  rgb=mix(rgb,1.-.15*exp(-max(rgb-.85,0.)/.15),step(.85,rgb));
  gl_FragColor=vec4(rgb,1.);
 }`;
function decode(bytes, textures) {
  let cursor = 0;
  function read(type, n) {
    const a = new type(
      bytes.buffer.slice(cursor, cursor + type.BYTES_PER_ELEMENT * n),
    );
    cursor += a.byteLength;
    return a;
  }
  const [nv, nq] = read(Uint32Array, 2);
  const geometry = new T.BufferGeometry();
  function attribute(name, type, stride, scale, delta = false) {
    const data = new Float32Array(stride * nv);
    for (let c = 0; c < stride; c++) {
      const a = read(type, nv);
      for (let i = 0; i < nv; i++) {
        if (delta && i) a[i] += a[i - 1];
        data[i * stride + c] = a[i] / scale;
      }
    }
    geometry.setAttribute(name, new T.BufferAttribute(data, stride));
  }
  attribute("position", Int16Array, 3, 9000, true);
  attribute("normal", Int8Array, 3, 127, true);
  attribute("uv", Uint16Array, 2, 65535, true);
  attribute("tint", Uint8Array, 3, 255);
  const layer = read(Uint8Array, nv);
  attribute("light", Uint8Array, 3, 128);
  const a = read(Int32Array, nq),
    stride = read(Uint16Array, nq),
    index = new Uint32Array(6 * nq);
  const materials = [];
  let prev = -1;
  for (let i = 0; i < nq; i++) {
    if (i) a[i] += a[i - 1];
    const j = a[i],
      m = j + stride[i],
      k = layer[j];
    if (k !== prev) {
      geometry.addGroup(i * 6, 0, materials.length);
      materials.push(
        new T.ShaderMaterial({
          vertexShader,
          fragmentShader,
          defines: { K: k },
          side: T.DoubleSide,
          uniforms: {
            pic: { value: textures[k - 10] || null },
            wood: { value: textures[9] },
          },
        }),
      );
      prev = k;
    }
    geometry.groups.at(-1).count += 6;
    index.set([j, j + 1, m + 1, j, m + 1, m], i * 6);
  }
  geometry.setIndex(new T.BufferAttribute(index, 1));
  room = new T.Mesh(geometry, materials);
  scene.add(room);
}
const position = () => [x, y, z, yaw, pitch, fov];
function setPose(a) {
  [x, y, z, yaw, pitch, fov] = a;
  dirty = true;
}
function go(i, instant = false) {
  const ratio = innerWidth / innerHeight;
  const thin = ratio < 0.86;
  const poses = [
    thin
      ? [0.06, -2.61, 1.35, -0.015, -0.029, clamp(39.4 / ratio, 70, 94)]
      : [0.51, -2.46, 1.4, -0.215, -0.035, clamp(99 / ratio, 59, 81)],
    thin
      ? [0.005, -1.64, 1.53, 0.014, -0.74, clamp(40 / ratio, 67, 92)]
      : [0.09, -1.52, 1.32, -0.13, -0.565, 57],
    [
      0,
      thin ? -1.27 : 0.66,
      1.66,
      0,
      0.045,
      thin ? clamp(50 / ratio, 82, 112) : clamp(111 / ratio, 61, 97),
    ],
    [
      -1.22,
      0.575,
      1.62,
      -PI / 2,
      0.095,
      thin ? 89 : clamp(108 / ratio, 62, 81),
    ],
    [1.75, -1.42, 1.45, PI, -0.42, thin ? 79 : 60],
    // Direct link to the new wall, without an extra navigation button.
    [
      0.42,
      0.69,
      1.65,
      PI / 2,
      0.055,
      clamp((2 * Math.atan(0.465 / ratio) * 180) / PI, 51, 108),
    ],
    [1.39, -1.36, 1.45, PI / 2, 0, thin ? 82 : 62],
    [1.01, 0.41, 1.65, PI, -0.07, thin ? clamp(46 / ratio, 76, 110) : 50],
  ];
  const dest = poses[i];
  view = i;
  nav.forEach((b, j) => b.setAttribute("aria-current", i === j));
  if (instant) {
    setPose(dest);
    anim = null;
    return;
  }
  dest[3] = yaw + Math.atan2(sin(dest[3] - yaw), cos(dest[3] - yaw));
  anim = {
    from: position(),
    dest,
    t: performance.now(),
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 880,
  };
}
function manual() {
  anim = null;
  if (view !== -1) {
    view = -1;
    nav.forEach((b) => b.removeAttribute("aria-current"));
  }
  dirty = true;
}
nav.forEach((b, i) => (b.onclick = () => go(i)));
function resize() {
  let aspect = innerWidth / innerHeight;
  camera.aspect = aspect;
  renderer.setPixelRatio(
    min(devicePixelRatio, 2, Math.sqrt(2450000 / (innerWidth * innerHeight))),
  );
  renderer.setSize(innerWidth, innerHeight, false);
  if (view >= 0) go(view, true);
  dirty = true;
}
const keys = new Set();
let touchX = 0,
  touchY = 0;
function walk(dt) {
  let right =
    touchX +
    +(keys.has("KeyD") || keys.has("ArrowRight")) -
    +(keys.has("KeyA") || keys.has("ArrowLeft"));
  let front =
    -touchY +
    +(keys.has("KeyW") || keys.has("ArrowUp")) -
    +(keys.has("KeyS") || keys.has("ArrowDown"));
  if (!right && !front) return;
  manual();
  const speed = (dt * 1.65) / max(1, hypot(right, front));
  x = clamp(x + speed * (right * cos(yaw) + front * sin(yaw)), -2.5, 2.32);
  y = clamp(
    y + speed * (front * cos(yaw) - right * sin(yaw)),
    x < 0.68 ? -2.59 : -2.06,
    1.68,
  );
  const dist = hypot(x, y + 0.48);
  if (dist < 0.9) {
    x *= 0.9 / dist;
    y = ((y + 0.48) * 0.9) / dist - 0.48;
  }
  z += (1.46 - z) * dt * 4;
}
const target = new T.Vector3();
// Keep the control below the actual disc, also reachable on small screens.
const disc = new T.Vector3(1.7784, -2.5834, 0.792);
const book = new T.Vector3(2.485, -1.36, 1.443);
const reader = $("#reader");
const read = $("#read");
const inReach = (pt) => !anim && hypot(x - pt.x, y - pt.y) <= 1.38;
function positionBook() {
  const p = target.copy(book).project(camera);
  const left = (innerWidth * (1 + p.x)) / 2;
  const top = (innerHeight * (1 - p.y)) / 2;
  read.hidden =
    !inReach(book) ||
    p.z <= 0 ||
    p.z >= 1 ||
    left < 0 ||
    left > innerWidth ||
    top < 60 ||
    top > innerHeight - 65;
  if (read.hidden) return;
  const u = clamp(
    left - read.offsetWidth / 2,
    8,
    innerWidth - read.offsetWidth - 8,
  );
  read.style.transform =
    "translate(" + u + "px," + min(top + 26, innerHeight - 134) + "px)";
}
function takeBook() {
  if (!inReach(book) || reader.open) return;
  keys.clear();
  touchX = touchY = 0;
  const cover = room.material.find((m) => m.defines.K === 9);
  cover.visible = false;
  renderer.render(scene, camera);
  openBook(() => {
    cover.visible = true;
    dirty = true;
  });
}
read.onclick = takeBook;
function positionVinyl() {
  const p = target.copy(disc).project(camera);
  const left = (innerWidth * (1 + p.x)) / 2;
  const top = (innerHeight * (1 - p.y)) / 2;
  const button = $("#vinyl");
  button.hidden =
    !inReach(disc) ||
    p.z >= 1 ||
    p.z <= 0 ||
    left < 0 ||
    left > innerWidth ||
    top < 65 ||
    top > innerHeight - 55;
  if (button.hidden) return;
  const u = clamp(
    left - button.offsetWidth / 2,
    8,
    innerWidth - button.offsetWidth - 8,
  );
  const w = top + 32 > innerHeight - 125 ? top - 66 : top + 32;
  button.style.transform = "translate(" + u + "px," + w + "px)";
  vinyl.prepare();
}
function draw() {
  camera.position.set(x, y, z);
  camera.lookAt(
    x + sin(yaw) * cos(pitch),
    y + cos(yaw) * cos(pitch),
    z + sin(pitch),
  );
  camera.fov = fov;
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
  positionVinyl();
  positionBook();
  near = hypot(x - 0.182, y + 0.834) < 1.17;
  const p = target.set(0.182, -0.834, 0.831).project(camera);
  const u = (innerWidth * (1 + p.x)) / 2,
    w = (innerHeight * (1 - p.y)) / 2;
  const valid =
    p.z < 1 &&
    p.z > 0 &&
    u > 16 &&
    u < innerWidth - 16 &&
    w > 76 &&
    w < innerHeight - 65;
  const fallback =
    near &&
    p.z < 1 &&
    p.z > 0 &&
    u > 0 &&
    u < innerWidth &&
    w >= innerHeight - 65;
  pin.hidden =
    !!anim ||
    (!valid && !fallback) ||
    view >= 2 ||
    !read.hidden ||
    !$("#vinyl").hidden;
  if (!pin.hidden) {
    pin.lastElementChild.textContent = near ? "Открыть чек" : "К столу";
    const px = clamp(u, 25, innerWidth - pin.offsetWidth);
    pin.style.transform =
      "translate(" +
      (px - 12) +
      "px," +
      (min(w, innerHeight - 114) - pin.offsetHeight / 2) +
      "px)";
  }
  dirty = false;
}
function frame(t) {
  const dt = clamp((t - lastTime) / 1000, 0, 0.05);
  lastTime = t;
  if (!modal.open && !reader.open) {
    if (anim) {
      const { from, dest, duration } = anim;
      const f = clamp((t - anim.t) / duration, 0, 1);
      setPose(
        dest.map((p, j) => from[j] + (p - from[j]) * f * f * (3 - 2 * f)),
      );
      if (f === 1) anim = null;
    }
    walk(dt);
    if (dirty) draw();
  }
  requestAnimationFrame(frame);
}
function show(type, id) {
  keys.clear();
  $("#instructions").hidden = type !== "help";
  photo.hidden = type === "help";
  photo.replaceChildren();
  if (type === "person") {
    const pic = document.createElement("div");
    pic.className = "portrait";
    pic.style.backgroundPosition = (id * 100) / 3 + "% 50%";
    photo.append(pic);
  } else if (type !== "help") {
    const img = new Image();
    img.src = "art/" + type + ".jpg";
    img.alt = {
      receipt: "Чек из паба Моллис",
      landscape: "Вид из окна",
      poster: "Афиша Макса Коржа в Стамбуле",
      referee: "Портрет футбольного судьи",
    }[type];
    img.style.cursor = "zoom-in";
    img.onclick = (e) => {
      e.stopPropagation();
      img.classList.toggle("zoom");
    };
    photo.append(img);
  }
  modal.showModal();
  photo.scrollTo(0, 0);
}
const receipt = () => (near ? show("receipt") : go(1));
pin.onclick = receipt;
$("#help").onclick = () => show("help");
const modeKey = "koresha.follow";
const url = new URL(location.href);
let follow = url.searchParams.get("follow");
if (follow !== "room" && follow !== "camera") {
  try {
    follow = localStorage.getItem(modeKey);
  } catch {
    // Storage can be disabled in embedded browsers.
  }
}
function setFollow(mode) {
  follow = mode === "room" ? "room" : "camera";
  $('#direction input[value="' + follow + '"]').checked = true;
  $("#example").textContent =
    follow === "camera"
      ? "Ведёте вправо — поворачиваетесь к книжным полкам."
      : "Ведёте вправо — портреты сдвигаются вправо, в кадре появляется окно.";
  try {
    localStorage.setItem(modeKey, follow);
    if (url.searchParams.has("follow")) {
      url.searchParams.delete("follow");
      history.replaceState(null, "", url);
    }
  } catch {
    // Keep the choice in memory for this visit.
  }
}
setFollow(follow);
$("#direction").onchange = (e) => setFollow(e.target.value);
$("#close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (
    e.target === modal ||
    e.target === photo ||
    e.target.className === "portrait"
  )
    modal.close();
};
if (!document.fullscreenEnabled) $("#full").hidden = true;
$("#full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen();
const ray = new T.Raycaster();
function pick(a, b) {
  ray.setFromCamera(
    { x: (2 * a) / innerWidth - 1, y: 1 - (2 * b) / innerHeight },
    camera,
  );
  const hit = ray.intersectObject(room, false)[0];
  if (!hit) return;
  const k = room.material[hit.face.materialIndex].defines.K;
  if (k === 21) return show("referee");
  if (k === 20) return show("poster");
  if (k === 9) return inReach(book) ? takeBook() : go(6);
  if (hit.point.distanceTo(disc) < 0.24)
    return inReach(disc) ? vinyl.toggle() : go(4);
  if (k === 13) return receipt();
  if (k === 11) return show("landscape");
  if (k === 10) return show("person", Math.floor(hit.uv.x * 4));
  if (k === 19 || k === 12) go(1);
}
let drag = null,
  tapped = false;
canvas.onpointerdown = (e) => {
  if (drag || !room) return;
  canvas.setPointerCapture(e.pointerId);
  drag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    yaw,
    pitch,
    moved: false,
  };
};
canvas.onpointermove = (e) => {
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (hypot(dx, dy) > 5) drag.moved = true;
  if (drag.moved) {
    manual();
    const direction = follow === "camera" ? 1 : -1;
    const speed = (direction * 2.7) / max(540, innerHeight);
    yaw = drag.yaw + dx * speed;
    pitch = clamp(drag.pitch - dy * speed, -1.41, 1.36);
  }
};
canvas.onpointerup = (e) => {
  if (drag?.id !== e.pointerId) return;
  tapped = !drag.moved;
  drag = null;
};
canvas.onclick = (e) => {
  if (tapped) pick(e.clientX, e.clientY);
  tapped = false;
};
canvas.onpointercancel = () => (drag = null);
canvas.onwheel = (e) => {
  manual();
  fov = clamp(fov + e.deltaY * 0.03, 31, 96);
};
function joystick(e) {
  if (!stick.hasPointerCapture(e.pointerId)) return;
  const r = stick.getBoundingClientRect(),
    R = r.width / 2;
  const a = e.clientX - r.left - R,
    b = e.clientY - r.top - R,
    n = max(0.69 * R, hypot(a, b));
  touchX = a / n;
  touchY = b / n;
  stick.lastElementChild.style.transform =
    "translate(" + touchX * R * 0.55 + "px," + touchY * R * 0.55 + "px)";
}
stick.onpointerdown = (e) => {
  stick.setPointerCapture(e.pointerId);
  joystick(e);
};
stick.onpointermove = joystick;
stick.onlostpointercapture = () => {
  touchX = touchY = 0;
  stick.lastElementChild.style.transform = "";
};
window.addEventListener("keydown", (e) => {
  if (modal.open || reader.open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.code === "KeyE" && !e.repeat) {
    if (!read.hidden) return takeBook();
    if (!$("#vinyl").hidden) return vinyl.toggle();
    receipt();
  }
  keys.add(e.code);
});
window.addEventListener("keyup", (e) => keys.delete(e.code));
window.onblur = () => {
  keys.clear();
  drag = null;
  touchX = touchY = 0;
};
// Quiet Rhodes-like chords, synthesized locally after an explicit tap.
let ctx,
  ambient,
  timer,
  bar = 0;
$("#vinyl").onclick = vinyl.toggle;
function updateAmbient() {
  if (ambient)
    ambient.gain.setTargetAtTime(vinyl.playing ? 0 : 1, ctx.currentTime, 0.045);
}
vinyl.onchange = updateAmbient;
function chords() {
  const notes = [
    [43, 55, 58, 62, 65],
    [39, 55, 58, 62, 67],
    [46, 53, 57, 62, 65],
    [41, 53, 57, 60, 67],
  ][bar++ % 4];
  notes.forEach((m, i) => {
    const at = ctx.currentTime + 0.067 * i;
    const o = ctx.createOscillator(),
      g = ctx.createGain();
    o.frequency.value = 440 * 2 ** ((m - 69) / 12);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(0.052, at + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 4.4);
    o.connect(g).connect(ambient);
    o.start(at);
    o.stop(at + 4.5);
  });
}
$("#sound").onclick = async () => {
  if (!ctx) {
    ctx = new AudioContext();
    ambient = ctx.createGain();
    ambient.connect(ctx.destination);
  }
  if (timer) {
    clearInterval(timer);
    timer = null;
    await ctx.suspend();
  } else {
    ambient.gain.value = vinyl.playing ? 0 : 1;
    await ctx.resume();
    chords();
    timer = setInterval(chords, 2800);
  }
  $("#sound").setAttribute("aria-pressed", !!timer);
};
async function start() {
  renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false });
  const loader = new T.TextureLoader();
  const done = () => $("#wait progress").value++;
  const [, data, ...textures] = await Promise.all([
    prepareBook((name) => "art/" + name).then(done),
    fetch("room.bin?v=7").then((r) => {
      if (!r.ok) throw Error("Missing geometry");
      done();
      return r.arrayBuffer();
    }),
    ...maps.map(async (name) => {
      const t = await loader.loadAsync("art/" + name);
      if (name === "wood.jpg") t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = min(4, renderer.capabilities.getMaxAnisotropy());
      done();
      return t;
    }),
  ]);
  decode(gunzipSync(new Uint8Array(data)), textures);
  if (url.searchParams.get("view") === "vinyl") view = 7;
  if (url.searchParams.get("view") === "book") view = 6;
  if (url.searchParams.get("view") === "referee") view = 5;
  resize();
  window.addEventListener("resize", resize);
  draw();
  $("#wait").remove();
  requestAnimationFrame(frame);
}
start().catch((e) => {
  console.error(e);
  $("#wait").textContent =
    "Не удалось открыть комнату. Проверьте соединение и поддержку WebGL 2.";
});
