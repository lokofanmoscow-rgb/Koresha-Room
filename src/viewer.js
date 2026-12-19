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
const galleries = [
  [],
  ["city", "zenit", "naruto"],
  ["rubin", "spartak", "rice"],
  ["zenit", "titan", "naruto-event"],
];
const viewsOutside = ["landscape", "valera", "damir", "titan-yard"];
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
  "valera.jpg",
  "damir.jpg",
  "bag.png",
  "titan-yard.jpg",
  ...new Set(galleries.flat().map((name) => name + ".jpg")),
];
const vertexShader = `
 attribute vec3 tint, light;
 varying vec3 P,N,C,L;
 varying vec2 U;
 void main(){
  P=(modelMatrix * vec4(position,1.)).xyz;
  N=mat3(modelMatrix)*normal;
  C=tint;
  L=light*(255./128.);
  U=uv;
  #if K==22 || K==37
    U=vec2(position.x+position.y,position.z);
  #endif
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;
const fragmentShader = `
 varying vec3 P,N,C,L;
 varying vec2 U;
 uniform sampler2D pic,wood;
 float hash(vec2 p){return fract(sin(dot(mod(p,100.),vec2(12.9898,78.233)))*43758.545);}
 #if K==33 || K==41 || K==42
 float noise2(vec2 xy){
   vec2 i=floor(xy),f=fract(xy);
   f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
              mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
 }
 #endif
 void main(){
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  vec3 col=C;
  float speck=hash(floor(gl_FragCoord.xy))-.5;
  float grain=.027;
  #if (K >= 10 && K <= 21) || (K >= 28 && K <= 30) || K==39
    col=texture2D(pic,U).rgb;
  #endif
  #if K==39
    // Fine paper fibres, fixed to the printed panels.
    vec2 paper=U*vec2(2048.,1120.);
    col*=.97+.045*hash(floor(paper))+.015*hash(floor(paper*vec2(.16,.76)));
  #endif
  #if K==11
    gl_FragColor=vec4(col*1.04+vec3(.025,.018,.009),1.);return;
  #endif
  #if K==1 || K==6 || K==22 || K==25 || K==36 || K==37
   vec2 st=abs(n.z)>.66?P.xy:vec2(P.x+P.y,P.z);
   #if K==22 || K==37
    st=U;
   #endif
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
   #if K==25
    col*=.88+.12*texture2D(wood,st*2.).rgb/vec3(.615,.35,.177);
   #else
    col*=texture2D(wood,st).rgb/vec3(.615,.35,.177);
   #endif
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
  #if K==2 || K==3 || K==23 || K==38
   float skyline=.46+.52*smoothstep(-.2,.17,r.z)+.4*pow(1.-abs(r.z),7.);
   light*=skyline+.19;
   highlight=vec3(.46,.395,.27)*(windowGlow+.29*fres+.32*pow(max(0.,dot(r,normalize(vec3(.4,.1,.8)))),24.));
  #endif
  #if K==24
   vec3 key=normalize(vec3(.35,.68,.66));
   float spec=pow(max(0.,dot(r,key)),26.)+.55*pow(max(0.,dot(r,normalize(vec3(.85,.12,.43)))),16.);
   highlight=(.33*spec+.10*fres)*light;
   grain=.012;
  #endif
  #if K==31
    // Broad window reflection in the satin finish of the black rubber.
    float softbox=pow(max(0.,dot(r,normalize(vec3(.4,.45,.82)))),9.);
    highlight=light*(.146*softbox+.067*fres+.07*smoothstep(.72,.99,r.x));
    grain=.014;
  #endif
  #if K==32
    float gloss=pow(max(0.,dot(r,normalize(vec3(.48,.6,.74)))),36.);
    highlight=light*(.075*gloss+.032*fres);
    grain=.009;
  #endif
  #if K==33
   // Baked patches and small pores vary across the folded crust.
   vec3 q=P-vec3(0.,-11.68,.818);
   vec3 w=n*n;
   float spots=noise2(q.xy*61.)*w.z+noise2(q.yz*61.)*w.x+noise2(q.xz*61.)*w.y;
   float toast=spots*.54+noise2(q.xz*169.)*.23+noise2(q.xy*388.)*.23;
   col=mix(col*vec3(.77,.51,.34),col*vec3(1.16,1.18,1.29),smoothstep(.13,.84,toast));
   col*=.90+.17*noise2((q.xy+.4*q.z)*900.);
   highlight=vec3(1.,.84,.48)*(.16+.27*toast)*pow(max(0.,dot(r,normalize(vec3(.58,.14,.81)))),18.);
   grain=.049;
  #endif
  #if K==40
    // Milky latex, with a window reflection and the point lights overhead.
    float softbox=pow(max(0.,dot(r,normalize(vec3(.92,.0,.22)))),10.);
    float spot=pow(max(0.,dot(r,normalize(vec3(-.6,.7,.41)))),80.);
    light=light*.65+vec3(.29,.30,.325);
    highlight=vec3(.3*softbox+.29*spot+.12*fres);
    grain=.009;
  #endif
  #if K==41 || K==42
    vec3 q=P-vec3(0.,-17.77,.818);
    vec2 st=q.xy+q.z*vec2(.73,.97);
    float gloss=pow(max(0.,dot(r,normalize(vec3(.49,.24,.84)))),15.);
    float pores=.6*noise2(st*425.)+.4*noise2(st*922.);
    #if K==41
      col*=.94+.08*pores+.06*noise2(st*141.);
      highlight=vec3(.98,.91,.72)*(.14*gloss+.07*fres);
      grain=.018;
    #else
      // Uneven browning, tiny dark air pockets and a light sheen of oil.
      float toast=.65*noise2(st*111.)+.35*noise2(st*58.);
      float crumb=noise2(st*308.);
      col*=mix(vec3(.58,.42,.34),vec3(1.17,1.25,1.31),smoothstep(.2,.8,toast));
      col*=(.73+.43*pores)*(.39+.61*smoothstep(.18,.37,crumb));
      highlight=vec3(1.,.79,.61)*(.12*gloss+.27*smoothstep(.73,.92,pores));
      grain=.033;
    #endif
  #endif
  #if K==34 || K==35
   highlight=vec3(1.,.94,.83)*(.13*fres+.18*smoothstep(.72,.99,r.x)+.20*pow(max(0.,r.z),36.));
   grain=.007;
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
const rooms = [];
const titles = ["Комната корешей", "Комната Валеры", "Комната Дамира", "Комната Славы"];
const portal = $("#portal");
// Each connecting door is rendered once, from either side. Its pivot uses
// the local coordinates from the Blender scene that owns the door mesh.
const doors = [
  {
    x: -1.54,
    y: -2.95,
    handleX: -1.16,
    local: [-2.15, -2.95],
    direction: -1,
    approach: [8, 11],
    arrive: [9, 12],
  },
  {
    x: -2.21,
    y: -8.85,
    handleX: -2.58,
    local: [1.6, 2.95],
    direction: 1,
    approach: [14, 16],
    arrive: [15, 17],
  },
  {
    x: -2.21,
    y: -14.75,
    handleX: -2.58,
    local: [1.6, 2.95],
    direction: 1,
    approach: [25, 27],
    arrive: [26, 28],
  },
];
const cabinet = {
  local: [0.976, 2.337],
  open: false,
  tween: null,
  handle: new T.Vector3(-0.322, -14.05, 0.912),
};
let active = 0,
  crossing = null,
  nearby = null,
  focusBay = 0,
  focusLevel = 0;
function decode(bytes, textures, index) {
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
  // Only positions need expansion. Leave normals, UVs, colors and baked
  // lighting as normalized integers in both CPU and GPU memory.
  function attribute(name, type, stride, delta = false) {
    const packed = name !== "position";
    const data = packed ? new type(stride * nv) : new Float32Array(stride * nv);
    for (let c = 0; c < stride; c++) {
      const a = read(type, nv);
      for (let i = 0; i < nv; i++) {
        if (delta && i) a[i] += a[i - 1];
        data[i * stride + c] = packed ? a[i] : a[i] / 9000;
      }
    }
    geometry.setAttribute(name, new T.BufferAttribute(data, stride, packed));
  }
  attribute("position", Int16Array, 3, true);
  attribute("normal", Int8Array, 3, true);
  attribute("uv", Uint16Array, 2, true);
  attribute("tint", Uint8Array, 3);
  const layer = read(Uint8Array, nv);
  attribute("light", Uint8Array, 3);
  const a = read(Int32Array, nq),
    stride = read(Uint16Array, nq),
    triangles = new Uint32Array(6 * nq);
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
            pic: {
              value:
                k === 39
                  ? textures[maps.indexOf("bag.png")]
                  : k >= 28 && k <= 30
                    ? textures[maps.indexOf(galleries[index][k - 28] + ".jpg")]
                    : k <= 21
                      ? textures[k - 10] || null
                      : null,
            },
            wood: { value: textures[9] },
          },
        }),
      );
      prev = k;
    }
    geometry.groups.at(-1).count += 6;
    triangles.set([j, j + 1, m + 1, j, m + 1, m], i * 6);
  }
  geometry.setIndex(new T.BufferAttribute(triangles, 1));
  const mesh = new T.Mesh(geometry, materials);
  mesh.rotation.z = index ? PI : 0;
  mesh.position.y = -5.9 * index;
  scene.add(mesh);
  // A room may have both a connecting door and an independent cupboard.
  // Submeshes share all vertex/index buffers with the stationary geometry.
  function attachLeaf(moving, layers) {
    const door = new T.BufferGeometry();
    for (const [name, attr] of Object.entries(geometry.attributes))
      door.setAttribute(name, attr);
    door.setIndex(geometry.index);
    geometry.groups = geometry.groups.filter(
      ({ start, count, materialIndex: i }) => {
        if (!layers.includes(materials[i].defines.K)) return true;
        door.addGroup(start, count, i);
        return false;
      },
    );
    const leaf = new T.Mesh(door, materials);
    const pivot = new T.Group();
    pivot.position.set(...moving.local, 0);
    leaf.position.copy(pivot.position).negate();
    pivot.position.applyEuler(mesh.rotation).add(mesh.position);
    pivot.rotation.z = mesh.rotation.z;
    pivot.add(leaf);
    moving.pivot = pivot;
    moving.rest = mesh.rotation.z;
    scene.add(pivot);
  }
  if (doors[index]) attachLeaf(doors[index], [22, 23]);
  if (index === 2) attachLeaf(cabinet, [37, 38]);
  return mesh;
}
const position = () => [x, y, z, yaw, pitch, fov];
function setPose(a) {
  [x, y, z, yaw, pitch, fov] = a;
  dirty = true;
}
const tableY = () => -5.9 * active - 0.07;
function pose(i) {
  const ratio = innerWidth / innerHeight;
  const thin = ratio < 0.86;
  const fit = (h, w) =>
    clamp((360 / PI) * Math.atan(max(h, w / ratio)), 30, 115);
  // 0–4 are menu views. Views 8–12 face the entrance, collection,
  // selected shelf, return door and main room after the return trip.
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
    [-1.54, -1.57, 1.49, PI, -0.18, thin ? 88 : 67],
    thin
      ? [0.288, -4.41, 1.55, PI + 0.18, -0.223, fit(0.79, 0.57)]
      : [-1.34, -4.15, 1.48, PI - 0.302, -0.189, fit(0.544, 0.852)],
    [
      -0.55 - focusBay,
      -7.46,
      focusLevel + 0.152,
      PI,
      -0.184,
      clamp((360 / PI) * Math.atan(max(0.57, 0.735 / ratio)), 59, 127),
    ],
    [-1.54, -4.33, 1.49, 0, -0.18, thin ? 88 : 67],
    [-1.51, -1.47, 1.48, 0.52, -0.08, thin ? 89 : 68],
    // Gallery wall, available by direct link.
    [1.32, -5.9, 1.78, -PI / 2, -0.062, fit(0.432, 0.593)],
    // 14–17: threshold and arrival in each direction between Valera and Damir.
    [-2.18, -7.53, 1.43, PI, -0.188, thin ? 86 : 67],
    thin
      ? [0.15, -10.16, 1.48, PI + 0.094, -0.223, fit(0.78, 0.483)]
      : [-1.22, -9.98, 1.48, PI - 0.358, -0.179, fit(0.54, 0.91)],
    [-2.18, -10.17, 1.43, 0, -0.188, thin ? 86 : 67],
    [-1.86, -7.61, 1.49, 0.62, -0.155, fit(0.59, 0.514)],
    // Cupboard, plate, posters and window in Damir's room.
    [-0.62, -13.02, 1.2, PI, -0.222, fit(0.79, 0.445)],
    [0, -11.411, 1.235, PI, -0.99, fit(0.48, 0.508)],
    [-1.2, -11.8, 1.78, -PI / 2, -0.012, fit(0.61, 0.44)],
    [1.08, -12.375, 1.73, PI / 2, 0.055, fit(0.56, 0.81)],
    // Table from the window corner and a closer look at the order sticker.
    [-1.6, -10.768, 1.46, 2.174, -0.126, fit(0.52, 0.483)],
    [-0.88, -11.71, 1.27, 2.089, -0.282, fit(0.39, 0.319)],
    // Both club posters on the entrance wall, including narrow phones.
    [0.33, -10.89, 1.78, 0, -0.032, clamp((360 / PI) * Math.atan(0.89 / ratio), 62, 135)],
    // 25–28: travel between Damir and Slava in both directions.
    [-2.18, -13.43, 1.43, PI, -0.188, thin ? 86 : 67],
    thin
      ? [-1.19, -16.18, 1.49, PI - 0.57, -0.156, fit(0.82, 0.545)]
      : [-1.34, -15.97, 1.47, PI - 0.49, -0.104, fit(0.58, 1.04)],
    [-2.18, -16.07, 1.43, 0, -0.188, thin ? 86 : 67],
    [-1.86, -13.51, 1.49, 0.62, -0.155, fit(0.59, 0.514)],
    // Slava's table, record player, prints, window, and individual dishes.
    [0, -17.14, 1.41, PI, -0.787, fit(0.48, 0.62)],
    [0.26, -16.31, 1.42, 0, -0.393, fit(0.69, 0.94)],
    [-0.55, -17.70, 1.79, -PI / 2, -0.012, clamp((360 / PI) * Math.atan(0.89 / ratio), 48, 132)],
    [1.08, -18.275, 1.73, PI / 2, 0.055, fit(0.56, 0.81)],
    [0.235, -17.345, 1.234, PI, -0.81, fit(0.5, 0.427)],
    [-0.235, -17.345, 1.25, PI, -0.764, fit(0.5, 0.415)],
  ];
  return poses[i];
}
function go(i, instant = false) {
  if (crossing) return;
  const dest = pose(i);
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
function showRooms(indices) {
  rooms.forEach((mesh, i) => (mesh.visible = indices.includes(i)));
  doors.forEach(
    ({ pivot }, i) =>
      (pivot.visible = indices.includes(i) || indices.includes(i + 1)),
  );
  cabinet.pivot.visible = indices.includes(2);
}
function switchRoom(index) {
  active = index;
  showRooms([index]);
  document.body.classList.toggle("valera", index === 1);
  document.body.classList.toggle("damir", index === 2);
  document.body.classList.toggle("slava", index === 3);
  vinyl.select(index === 3 ? "buryatia.mp3" : null);
  $("nav").hidden = index !== 0;
  $("h1 span").textContent = titles[index];
  canvas.setAttribute(
    "aria-label",
    titles[index] + ". Потяните, чтобы осмотреться.",
  );
}
function handleFor(door) {
  return new T.Vector3(
    door.handleX,
    door.y + (doors[active] === door ? 0.155 : -0.155),
    1.15,
  );
}
function nearCabinet() {
  return active === 2 && inReach(cabinet.handle) && y > -13.99;
}
function positionPortal() {
  nearby = null;
  portal.hidden = true;
  if (crossing || anim) return;
  let handle, caption;
  if (nearCabinet() && !cabinet.tween) {
    nearby = cabinet;
    handle = cabinet.open ? target.set(-0.62, -14.12, 1.565) : cabinet.handle;
    caption = cabinet.open ? "Закрыть шкаф" : "Открыть шкаф";
  } else {
    for (const door of [doors[active], doors[active - 1]]) {
      if (!door) continue;
      handle = handleFor(door);
      if (!inReach(handle)) continue;
      nearby = door;
      caption = titles[active + (door === doors[active] ? 1 : -1)];
      break;
    }
  }
  if (!nearby) return;
  const p = target.copy(handle).project(camera);
  const sx = (innerWidth * (1 + p.x)) / 2,
    sy = (innerHeight * (1 - p.y)) / 2;
  if (
    p.z <= 0 ||
    p.z >= 1 ||
    sx < 0 ||
    sx > innerWidth ||
    sy < 60 ||
    sy > innerHeight
  )
    return;
  portal.hidden = false;
  portal.lastElementChild.textContent = caption;
  const left = clamp(
    sx - portal.offsetWidth / 2,
    8,
    innerWidth - portal.offsetWidth - 8,
  );
  const top = clamp(sy - 68, 66, innerHeight - (active ? 78 : 134));
  portal.style.transform = `translate(${left}px,${top}px)`;
  portal.style.setProperty("--hx", sx - left + "px");
  portal.style.setProperty("--hy", sy - top + "px");
}
function toggleCabinet() {
  if (cabinet.tween || crossing) return;
  if (!nearCabinet()) return go(18);
  if (!cabinet.open && (Math.abs(x + 0.62) > 0.27 || y < -13.13)) go(18);
  cabinet.open = !cabinet.open;
  cabinet.tween = {
    start: performance.now(),
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 680,
  };
  dirty = true;
}
function updateCabinet(t) {
  const { start, duration } = cabinet.tween;
  const progress = duration ? clamp((t - start) / duration, 0, 1) : 1;
  const eased = progress * progress * (3 - 2 * progress);
  cabinet.pivot.rotation.z =
    cabinet.rest + 1.94 * (cabinet.open ? eased : 1 - eased);
  if (progress === 1) cabinet.tween = null;
  dirty = true;
}
function useDoor(door) {
  if (crossing || !door) return;
  if (door === cabinet) return toggleCabinet();
  const entering = door === doors[active];
  const approach = door.approach[entering ? 0 : 1];
  if (!inReach(handleFor(door))) return go(approach);
  keys.clear();
  touchX = touchY = 0;
  drag = null;
  manual();
  crossing = {
    start: performance.now(),
    from: position(),
    entering,
    door,
    approach,
    to: active + (entering ? 1 : -1),
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2250,
  };
  showRooms([active, crossing.to]);
  $("nav").hidden = true;
  document.body.classList.add("crossing");
}
portal.onclick = () => useDoor(nearby);
function interpolate(from, to, t) {
  const f = t * t * (3 - 2 * t);
  return to.map((v, i) => {
    const d = v - from[i];
    return from[i] + f * (i === 3 ? Math.atan2(sin(d), cos(d)) : d);
  });
}
function traverse(now) {
  const { start, duration, from, entering, door, to } = crossing;
  const t = duration ? clamp((now - start) / duration, 0, 1) : 1;
  const approach = pose(crossing.approach);
  const dest = door.arrive[entering ? 0 : 1];
  const through = [
    door.x,
    // Move past the end of the open leaf before turning toward the table.
    door.y + (entering ? -1.32 : 0.7),
    1.49,
    entering ? PI : 0,
    -0.06,
    approach[5],
  ];
  if (t < 0.18) setPose(interpolate(from, approach, t / 0.18));
  else if (t < 0.68)
    setPose(interpolate(approach, through, clamp((t - 0.33) / 0.35, 0, 1)));
  else setPose(interpolate(through, pose(dest), (t - 0.68) / 0.32));
  const swing = clamp(
    min(
      (t - 0.18) / (entering ? 0.26 : 0.19),
      (1 - t) / (entering ? 0.2 : 0.24),
    ),
    0,
    1,
  );
  door.pivot.rotation.z =
    door.rest + door.direction * 1.63 * swing * swing * (3 - 2 * swing);
  if (t === 1) {
    crossing = null;
    document.body.classList.remove("crossing");
    switchRoom(to);
    go(dest, true);
  }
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
  if (active) {
    x = clamp(x + speed * (right * cos(yaw) + front * sin(yaw)), -2.61, 2.5);
    const origin = -active * 5.9;
    let back = x > 1.82 ? -1.86 : x < -1.68 || x > 0.61 ? -2.47 : -1.89;
    if (active === 2) {
      back = x > 1.82 ? -1.86 : x < -0.09 && x > -1.46 ? -1.56 : -2.47;
      // Leave space for the swinging door on the right of the cabinet.
      if ((cabinet.open || cabinet.tween) && x < -0.83 && x > -1.49)
        back = -1.42;
    }
    if (active === 3) back = x > 1.82 ? -1.86 : -2.47;
    const player = active === 3 && x > -0.9 && x < 1.45;
    y = clamp(
      y + speed * (front * cos(yaw) - right * sin(yaw)),
      origin + back,
      origin + (x > 1.82 ? 1.74 : player ? 1.97 : 2.35),
    );
    const dist = hypot(x, y - tableY());
    if (dist < 0.94) {
      x *= 0.94 / max(dist, 0.0001);
      y = tableY() + (dist ? ((y - tableY()) * 0.94) / dist : 0.94);
    }
    z += (1.46 - z) * dt * 4;
    return;
  }
  x = clamp(x + speed * (right * cos(yaw) + front * sin(yaw)), -2.5, 2.32);
  y = clamp(
    y + speed * (front * cos(yaw) - right * sin(yaw)),
    x < -0.76 ? -2.35 : x < 0.68 ? -2.59 : -2.06,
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
const anthemDisc = new T.Vector3(0.2516, -15.1166, 0.792);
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
function positionVinyl(disc) {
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
  dirty = false;
  positionPortal();
  if (active === 3 && !crossing && portal.hidden) {
    read.hidden = pin.hidden = true;
    positionVinyl(anthemDisc);
    return;
  }
  if (active || crossing || !portal.hidden) {
    read.hidden = pin.hidden = $("#vinyl").hidden = true;
    near = false;
    return;
  }
  positionVinyl(disc);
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
}
function frame(t) {
  const dt = clamp((t - lastTime) / 1000, 0, 0.05);
  lastTime = t;
  if (!modal.open && !reader.open) {
    if (cabinet.tween) updateCabinet(t);
    if (crossing) traverse(t);
    else if (anim) {
      const { from, dest, duration } = anim;
      const f = clamp((t - anim.t) / duration, 0, 1);
      const next = interpolate(from, dest, f);
      if (active === 1) {
        // Keep the camera above the tabletop on the way to and from the lowest shelf.
        const clearance = clamp(
          (1.29 - hypot(next[0], next[1] - tableY())) / 0.55,
          0,
          1,
        );
        next[2] = max(next[2], 0.54 + 0.71 * clearance);
      }
      setPose(next);
      if (f === 1) anim = null;
    }
    if (!crossing) walk(dt);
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
      valera: "Вид из окна Валеры",
      damir: "Вид из окна Дамира",
      "titan-yard": "Вид из окна Славы • Двор у Титана",
      "naruto-event": "Наруто • Афиша по мотивам 全忍集結 4",
      titan: "Атака титанов • Финальный сезон",
      rubin: "Рубин Казань",
      spartak: "Спартак Москва",
      rice: "Арсенал • IT’S NOT DONE. — Деклан Райс. Arsenal FC, 2026 Premier League Champions",
      city: "Манчестер Сити",
      zenit: "Зенит",
      naruto: "Наруто Узумаки",
      poster: "Афиша Макса Коржа в Стамбуле",
      referee: "Портрет футбольного судьи",
    }[type];
    if (type === "rice") img.classList.add("black-frame");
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
// Table miniatures are scenery. Keep wheel zoom for the other exhibits.
const miniatures = new T.Box3(
  new T.Vector3(-0.51, -5.97 - 0.26, 0.8),
  new T.Vector3(0.51, -5.97 + 0.11, 1.1),
);
function pointsAtMiniatures(a, b) {
  ray.setFromCamera(
    { x: (2 * a) / innerWidth - 1, y: 1 - (2 * b) / innerHeight },
    camera,
  );
  // Don't select the turtle shelf through small gaps between the miniatures.
  return active === 1 && ray.ray.intersectsBox(miniatures);
}
function pick(a, b) {
  if (crossing || pointsAtMiniatures(a, b)) return;
  const hit = ray.intersectObjects(
    scene.children.filter((m) => m.visible),
    true,
  )[0];
  if (!hit) return;
  const k = hit.object.material[hit.face.materialIndex].defines.K;
  if (k === 22 || k === 23)
    return useDoor(doors.find((d) => d.pivot === hit.object.parent));
  if (active) {
    if (k >= 28 && k <= 30) return show(galleries[active][k - 28]);
    if (k === 11) return show(viewsOutside[active]);
    if (k === 10) return show("person", active - 1);
    if (active === 3) {
      if (hit.point.distanceTo(anthemDisc) < 0.24 ||
          (hit.point.y > -15.42 && Math.abs(hit.point.x - 0.3) < 0.91 && hit.point.z > 0.12 && hit.point.z < 1.12))
        return inReach(anthemDisc) ? vinyl.toggle() : go(30);
      if (k === 19) return go(view === 29 ? 26 : 29);
      if (k === 34 || k === 41 || k === 42 || k === 43 ||
          (k === 2 && hit.point.distanceTo(new T.Vector3(-0.235,-17.735,.84)) < .2)) {
        const dish = hit.point.x > 0 ? 33 : 34;
        return go(view === dish ? 29 : dish);
      }
      return;
    }
    if (active === 2) {
      if (
        (k >= 36 && k <= 38) ||
        k === 12 ||
        (Math.abs(hit.point.x + 0.62) < 0.405 &&
          hit.point.y < -14.04 &&
          hit.point.z < 1.6)
      )
        return toggleCabinet();
      if (k === 39) return go(view === 23 ? 22 : 23);
      if (k === 19 || (k >= 33 && k <= 35)) return go(view === 19 ? 15 : 19);
      return;
    }
    if (
      k === 24 ||
      k === 25 ||
      (k === 4 && hit.point.y < -8 && Math.abs(hit.point.x + 0.55) < 0.91)
    ) {
      if (view === 10) return go(9);
      focusBay = hit.point.x < -0.55 ? 0.435 : -0.435;
      focusLevel = [0.41, 1.077, 1.777, 2.37][
        clamp(Math.floor((hit.point.z - 0.11) / 0.7), 0, 3)
      ];
      return go(10);
    }
    return;
  }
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
  if (drag || !room || crossing) return;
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
  if (crossing || (e.deltaY < 0 && pointsAtMiniatures(e.clientX, e.clientY)))
    return;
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
  if (
    crossing ||
    modal.open ||
    reader.open ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey
  )
    return;
  if (e.code === "KeyE" && !e.repeat) {
    if (!portal.hidden) return useDoor(nearby);
    if (!$("#vinyl").hidden) return vinyl.toggle();
    if (active) return;
    if (!read.hidden) return takeBook();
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
vinyl.onchange = () => {
  updateAmbient();
  dirty = true;
};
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
async function geometryBytes(path) {
  const response = await fetch(path);
  if (!response.ok) throw Error("Missing geometry");
  const buffer = await response.arrayBuffer();
  $("#wait progress").value++;
  return new Uint8Array(buffer);
}
async function start() {
  renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false });
  const loader = new T.TextureLoader();
  const done = () => $("#wait progress").value++;
  const [, data, extra, third, fourth, ...textures] = await Promise.all([
    prepareBook((name) => "art/" + name).then(done),
    geometryBytes("room.bin?v=13"),
    geometryBytes("valera.bin?v=13"),
    geometryBytes("damir.bin?v=16"),
    geometryBytes("slava.bin?v=19"),
    ...maps.map(async (name) => {
      const t = await loader.loadAsync("art/" + name);
      if (name === "wood.jpg") t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = min(4, renderer.capabilities.getMaxAnisotropy());
      done();
      return t;
    }),
  ]);
  [data, extra, third, fourth].forEach((bytes, index) => {
    const local = textures.slice();
    local[1] = textures[maps.indexOf(viewsOutside[index] + ".jpg")];
    rooms.push(decode(gunzipSync(bytes), local, index));
  });
  room = rooms[0];
  const routes = {
    referee: [0, 5],
    book: [0, 6],
    vinyl: [0, 7],
    door: [0, 8],
    valera: [1, 9],
    posters: [1, 13],
    "damir-door": [1, 14],
    damir: [2, 15],
    cupboard: [2, 18],
    echpochmak: [2, 19],
    "damir-posters": [2, 20],
    "damir-window": [2, 21],
    "damir-table": [2, 22],
    "damir-clubs": [2, 24],
    "slava-door": [2, 25],
    slava: [3, 26],
    "slava-return": [3, 27],
    "slava-table": [3, 29],
    "slava-vinyl": [3, 30],
    "slava-posters": [3, 31],
    "slava-window": [3, 32],
    buuzy: [3, 33],
    croutons: [3, 34],
  };
  const requested = url.searchParams.get("view");
  const [index, initial] = Object.hasOwn(routes, requested)
    ? routes[requested]
    : [0, 0];
  switchRoom(index);
  view = initial;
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
