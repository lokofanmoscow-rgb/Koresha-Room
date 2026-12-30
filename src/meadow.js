import * as T from "three";
import { gunzipSync } from "fflate";

const { abs, sin, cos, hypot, min, floor } = Math;
const { clamp, smoothstep } = T.MathUtils;
export const threshold = 153.85;
const groundZ = 6.299;
const doorAngle = -Math.PI * 0.51;
const doorHalfWidth = 0.765;

// metre grid sampled from the Blender terrain, with a 5 m border
export function fieldMap(heights, bounds) {
  const boxes = bounds.map(([x, y, w, h, angle]) => [x, y, w, h, cos(angle), sin(angle)]);
  function ground(x, y) {
    const u = clamp(x + 240, 0, 479.99),
      v = clamp(y + 200, 0, 479.99);
    const i = floor(u) + 481 * floor(v),
      a = u - floor(u),
      b = v - floor(v);
    const row = (k) => heights[k] * (1 - a) + heights[k + 1] * a;
    return (row(i) * (1 - b) + row(i + 481) * b) / 1000;
  }
  function free(x, y, open) {
    if (hypot(x, y - 40) > 234) return false;
    if (y > threshold - 1.8 && y < threshold + 0.23 && abs(x) < 1.4) {
      // The hinged door sweeps into the hallway. Stop at the actual leaf,
      // including the narrow strip between the open door and the wall.
      const angle = doorAngle * open,
        dx = x + doorHalfWidth,
        dy = y - threshold;
      const along = dx * cos(angle) + dy * sin(angle);
      if (
        along > -0.19 &&
        along < 2 * doorHalfWidth + 0.19 &&
        abs(dy * cos(angle) - dx * sin(angle)) < 0.2
      )
        return false;
    }
    if (y > threshold - 0.28 && y < 154.4 && abs(x) < 1.36 && (open < 0.93 || abs(x) > 0.63))
      return false;
    for (const [cx, cy, w, h, c, s] of boxes) {
      const dx = x - cx,
        dy = y - cy;
      if (abs(dx * c + dy * s) < w + 0.19 && abs(dy * c - dx * s) < h + 0.19) return false;
    }
    return true;
  }
  function move(x, y, dx, dy, open) {
    // Split the fastest downhill step at thin stretches of picket fence.
    const n = Math.ceil(hypot(dx, dy) / 0.115);
    for (let i = 0; i < n; i++) {
      if (free(x + dx / n, y, open)) x += dx / n;
      if (free(x, y + dy / n, open)) y += dy / n;
    }
    return [x, y];
  }
  return { ground, free, move };
}

export function fieldSpeed(y) {
  return 2.55 + 2.95 * smoothstep(y, 8, 21) * (1 - smoothstep(y, 131, 146));
}

export function unpackMeadow(compressed) {
  const data = gunzipSync(compressed);
  let cursor = 0;
  function read(Type, n) {
    const end = cursor + n * Type.BYTES_PER_ELEMENT;
    const values = new Type(data.buffer.slice(data.byteOffset + cursor, data.byteOffset + end));
    cursor = end;
    return values;
  }
  const meta = JSON.parse(new TextDecoder().decode(read(Uint8Array, read(Uint32Array, 1)[0])));
  const map = fieldMap(read(Int16Array, 481 * 481), meta.boxes);
  function delta(n) {
    const a = read(Int32Array, n);
    for (let i = 1; i < n; i++) a[i] += a[i - 1];
    return a;
  }
  for (const part of meta.parts) {
    const { n, count } = part;
    const pos = delta(3 * n),
      rgb = read(Uint8Array, 3 * n);
    const p = new Float32Array(3 * n),
      c = new Uint8Array(3 * n);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 3; j++) {
        p[3 * i + j] = pos[j * n + i] / 2000;
        c[3 * i + j] = rgb[j * n + i];
      }
    part.geometry = new T.BufferGeometry();
    part.geometry.setAttribute("position", new T.BufferAttribute(p, 3));
    part.geometry.setAttribute("tint", new T.BufferAttribute(c, 3, true));
    part.geometry.setIndex(new T.BufferAttribute(new Uint32Array(delta(count).buffer), 1));
  }
  return { map, parts: meta.parts };
}

const vertexShader = `
  attribute vec3 tint;
  varying vec3 P,C;
  uniform float seconds;
  uniform vec3 feet;
  void main() {
    P=(modelMatrix*vec4(position,1.)).xyz;
    C=tint;
    #ifdef GRASS
      float tip=clamp((tint.g-.16)*2.1,0.,1.);
      float breeze=sin(1.7*P.x+P.y*.79+seconds*1.52)+.53*sin(P.y*2.7-seconds*2.33);
      P.x+=.028*tip*breeze;
      vec2 away=P.xy-feet.xy;
      float crush=1.-smoothstep(.07,.49,length(away));
      P.xy+=away*crush*.72;
      P.z-=.19*tip*crush;
      C*=1.-crush*.27;
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }`;
const fragmentShader = `
  varying vec3 P,C;
  uniform float opened;
  uniform vec3 feet;
  void main(){
    vec3 col=C;
    #ifdef HALL
      // Warm spill from the far door along the inner walls and floor.
      vec3 q=P-vec3(0.,${threshold},7.50);
      float depth=max(0.,-q.y);
      float shaft=1.-smoothstep(.76+depth*.14,.83+depth*.18,abs(q.x));
      float floorLight=exp(-depth*.31)*(.65+.4*shaft);
      float sideLight=exp(-depth*.68)*exp(-.67*q.z*q.z);
      sideLight+=.21*exp(-depth*.56)*exp(-1.6*q.x*q.x);
      float glow=mix(sideLight,floorLight,1.-smoothstep(6.31,6.45,P.z));
      col=col*.49+vec3(1.,.945,.764)*opened*glow;
    #endif
    #ifdef LEAF
      col+=opened*vec3(.11,.094,.075);
    #endif
    #ifdef GRASS
      float fade=smoothstep(12.,20.,distance(P.xy,cameraPosition.xy));
      if(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))<fade) discard;
    #endif
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    gl_FragColor=vec4(col+grain*.023,1.);
  }`;

export function createMeadow(bytes) {
  const { map, parts } = unpackMeadow(bytes);
  const root = new T.Group(),
    hinge = new T.Group();
  hinge.position.set(-doorHalfWidth, threshold, groundZ);
  root.add(hinge);
  const uniforms = {
    seconds: { value: 0 },
    opened: { value: 0 },
    feet: { value: new T.Vector3() },
  };
  const materials = {},
    grass = [],
    blades = [];
  for (const { kind, geometry, transforms, center, axis, rate } of parts) {
    const key = kind === "path" ? "grass" : kind;
    const material = (materials[key] ??= new T.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      side: T.DoubleSide,
      defines: { [key === "door" ? "LEAF" : key.toUpperCase()]: 1 },
    }));
    function add(matrix) {
      const mesh = new T.Mesh(geometry, material);
      if (matrix) mesh.applyMatrix4(new T.Matrix4().set(...matrix));
      if (kind === "door") {
        geometry.translate(-hinge.position.x, -threshold, -groundZ);
        hinge.add(mesh);
      } else {
        if (kind === "rotor") {
          mesh.position.fromArray(center);
          geometry.translate(...center.map((v) => -v));
          blades.push({ mesh, axis: new T.Vector3(...axis), rate });
        }
        root.add(mesh);
      }
      if (key === "grass") {
        if (!geometry.boundingSphere) geometry.computeBoundingSphere();
        mesh.updateMatrix();
        grass.push([mesh, geometry.boundingSphere.clone().applyMatrix4(mesh.matrix)]);
      }
    }
    if (transforms) transforms.forEach(add);
    else add();
  }
  const portal = new T.Mesh(
    new T.PlaneGeometry(1.53, 2.42),
    new T.ShaderMaterial({
      uniforms,
      side: T.DoubleSide,
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float opened;varying vec2 v;
      void main(){
        float core=1.-length(v-.5);
        gl_FragColor=vec4(mix(vec3(.042),vec3(.91,.935,.906)+core*.14,opened),1.);
      }`,
    }),
  );
  portal.rotation.x = Math.PI / 2;
  portal.position.set(0, threshold + 0.073, groundZ + 1.215);
  root.add(portal);
  const halo = new T.Mesh(
    new T.PlaneGeometry(3.55, 3.8),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: portal.material.vertexShader,
      fragmentShader: `varying vec2 v;uniform float opened;
      void main(){
        vec2 d=max(abs(v-.5)*vec2(3.55,3.8)-vec2(.73,1.17),0.);
        float a=length(d);
        gl_FragColor=vec4(1.,.915,.723,opened*(.42*exp(-6.*a)+.15*exp(-2.*a)));
      }`,
    }),
  );
  halo.rotation.x = Math.PI / 2;
  halo.position.set(0, threshold - 0.25, groundZ + 1.215);
  root.add(halo);
  let time = 0,
    opening = 0;
  const field = {
    root,
    ...map,
    get open() {
      return uniforms.opened.value;
    },
    reset() {
      opening = 0;
      uniforms.opened.value = 0;
      hinge.rotation.z = 0;
    },
    update(dt, x, y) {
      time += dt;
      uniforms.seconds.value = time;
      uniforms.feet.value.set(x, y, map.ground(x, y));
      for (const [mesh, { center, radius }] of grass)
        mesh.visible = hypot(center.x - x, center.y - y) < radius + 20;
      for (const blade of blades)
        blade.mesh.quaternion.setFromAxisAngle(blade.axis, time * blade.rate);
      if (abs(x) < 1.62 && y >= 141 && y < 154.4) opening = min(1, opening + dt / 1.26);
      uniforms.opened.value = smoothstep(opening, 0, 1);
      hinge.rotation.z = field.open * doorAngle;
    },
  };
  return field;
}
