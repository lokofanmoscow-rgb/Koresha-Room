import * as T from "three";
import { seam, flume } from "./backrooms.js";

const { sin, cos, atan2, hypot, PI } = Math;
const { lerp, smoothstep } = T.MathUtils;
export const mouth = new T.Vector3(seam.x + flume.offset, seam.y - flume.depth, flume.height);
const outlet = new T.Vector3(0, -0.7, 3.05);
const vertexShader = `
  varying vec3 P,N;
  varying vec2 st;
  void main() {
    st=uv;
    N=mat3(modelMatrix)*normal;
    vec4 world=modelMatrix*vec4(position,1.);
    P=world.xyz;
    gl_Position=projectionMatrix*viewMatrix*world;
  }`;

const fragmentShader = `
  varying vec3 P,N;
  varying vec2 st;
  void main(){
    vec3 n=normalize(N);
    vec3 eye=cameraPosition-P;
    vec3 v=normalize(eye);
    vec3 r=reflect(-v,n);
    float fres=pow(1.-min(1.,abs(dot(n,v))),3.);
    vec3 light=normalize(vec3(.68,-.46,.74));
    #ifdef RIM
      float key=.5+.5*dot(n,light);
      vec3 col=mix(vec3(.105,.18,.38),vec3(.39,.55,.93),key);
      col+=.4*pow(max(0.,dot(r,light)),16.)+.13*fres;
      col*=.82+.18*smoothstep(0.,.26,st.y);
    #else
      float s=st.x*21.;
      float phase=s*1.93;
      float overhead=.5-.5*n.z;
      // Light filtering through alternating translucent fibreglass sections.
      float skylight=.5+.32*cos(phase)+.18*sin(phase*1.7);
      float windowLight=pow(max(0.,cos(phase+.7)),4.);
      float intensity=.24+.70*skylight+.16*windowLight;
      vec3 tint=mix(vec3(.25,.48,.84),vec3(.89,.94,1.),.5+.5*cos(s*.86));
      vec3 col=tint*intensity*(.77+.28*overhead);
      col*=.67+.33*smoothstep(.0,.047,st.x);
      float joint=abs(fract(s+.5)-.5);
      float size=min(.2,fwidth(s));
      col*=.72+.28*smoothstep(.002,.012+size,joint);
      col+=.13*exp(-abs(joint-.021)*135.);
      // A broken strip of reflected light on each shoulder of the flume.
      float strip=r.z+.22*sin(phase+.8*n.x)+.13;
      col+=vec3(.82,.93,1.)*(.31*exp(-strip*strip*87.)+.23*fres)*(.26+intensity);
      col+=vec3(.8,.93,1.)*.22*smoothstep(.9,1.,st.x);
      col=mix(col,vec3(.76,.88,1.),smoothstep(3.,15.,length(eye))*.47);
    #endif
    gl_FragColor=vec4(col,1.);
  }`;

export function createSlide() {
  const root = new T.Group();
  const path = new T.CatmullRomCurve3(
    [
      [0, 0, 0],
      [0, 1.1, 0],
      [0.86, 3.35, -0.94],
      [4.1, 5.3, -2.8],
      [5.65, 8.48, -4.05],
      [3.8, 12, -5.7],
      [-2.4, 14.6, -9.6],
      [-4.6, 18.3, -11.2],
      [-2.5, 21.5, -12.9],
      [1.12, 24.3, -15.6],
      [1.55, 27.2, -17],
      [0.27, 30.2, -17.85],
      [0, 32, -18],
      [0, 34, -18],
    ].map((p) => new T.Vector3(...p)),
  );
  path.arcLengthDivisions = 600;
  const length = path.getLength();
  const wall = new T.Mesh(
    new T.TubeGeometry(path, 320, 0.82, 64),
    new T.ShaderMaterial({ vertexShader, fragmentShader, side: T.BackSide }),
  );
  root.add(wall);
  // A rounded moulded flange with a recessed lip, flush with the wallpaper.
  const profile = [
    [1.04, 0.023],
    [1.04, -0.024],
    [1.03, -0.076],
    [1.005, -0.098],
    [0.916, -0.113],
    [0.88, -0.108],
    [0.849, -0.088],
    [0.823, -0.059],
    [0.808, -0.026],
    [0.805, 0.022],
    [0.81, 0.044],
    [0.846, 0.066],
  ];
  const rim = new T.Mesh(
    new T.LatheGeometry(
      profile.map((p) => new T.Vector2(...p)),
      128,
    ),
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      side: T.DoubleSide,
      defines: { RIM: 1 },
    }),
  );
  root.add(rim);
  function reset() {
    root.position.copy(mouth);
    root.rotation.z = PI;
  }
  reset();
  const fieldOrigin = outlet.clone().sub(path.getPoint(1));
  function sample(u, portrait, steady) {
    const p = path.getPointAt(u);
    const t = path.getTangentAt(u);
    const next = path.getTangentAt(Math.min(1, u + 0.028));
    const turn = next.x * t.y - next.y * t.x;
    const wave = steady ? 0 : sin(PI * u);
    const sway = wave * (0.094 * sin(29 * u) - turn * 0.42);
    p.x += t.y * sway;
    p.y -= t.x * sway;
    p.z -= 0.091 * wave;
    t.lerp(next, 0.42);
    // The north exit of the maze and the garden path face opposite ways.
    // Transform camera and shell together inside the blind bend.
    p.applyQuaternion(root.quaternion).add(root.position);
    t.applyQuaternion(root.quaternion);
    const yaw = atan2(t.x, t.y),
      pitch = atan2(t.z, hypot(t.x, t.y));
    return {
      pose: [p.x, p.y, p.z, yaw, pitch - 0.27 * smoothstep(u, 0.945, 1), portrait ? 96 : 81],
      bank: wave * (0.042 * sin(29 * u) - turn * 0.73),
    };
  }
  return {
    root,
    sample,
    length,
    moveToField() {
      root.position.copy(fieldOrigin);
      root.rotation.z = 0;
    },
    reset,
  };
}

// A horizontal launch at the end of the last straight, then a short rebound.
export function flightPose(seconds, portrait) {
  const t = Math.min(0.61, seconds);
  const bounce = smoothstep(seconds, 0.61, 1.18);
  const y = outlet.y + (t * (2.34 - outlet.y)) / 0.61;
  const z = outlet.z - 4.905 * t * t;
  const pitch = -0.27 - 0.22 * (t / 0.61) + 0.3 * bounce;
  return [
    0,
    y,
    lerp(z, 1.62, bounce),
    0,
    pitch,
    lerp(portrait ? 96 : 81, portrait ? 90 : 68, bounce),
  ];
}

export function fallingPose(seconds, portrait) {
  const t = Math.min(0.64, seconds);
  const settle = smoothstep(seconds, 0.64, 1.04);
  const height = 3.115 - 4.905 * t * t;
  return [
    0.18,
    0.61,
    lerp(height, 1.46, settle),
    PI,
    lerp(-1.32 + (0.67 * t) / 0.64, -0.83, settle),
    portrait ? 88 : 65,
  ];
}
