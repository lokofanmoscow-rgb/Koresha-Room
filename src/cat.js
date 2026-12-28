import * as T from "three";

const { sin, cos, atan2, hypot, min, max, PI } = Math;
const { clamp, smoothstep } = T.MathUtils;

// cat.py exports planar, delta-coded attributes in the Blender bind pose.
function unpack(bytes) {
  let offset = 0;
  function read(Type, count) {
    const end = offset + count * Type.BYTES_PER_ELEMENT;
    const values = new Type(bytes.slice(offset, end).buffer);
    offset = end;
    return values;
  }
  const header = JSON.parse(
    new TextDecoder().decode(read(Uint8Array, read(Uint32Array, 1)[0])),
  );
  const { vertices, faces, bones, samples } = header;
  const walk = read(Float32Array, bones * samples * 16);
  function decode(Type, n, size, scale, Out = Float32Array) {
    const result = new Out(n * size);
    for (let c = 0; c < size; c++) {
      const row = read(Type, n);
      for (let i = 0; i < n; i++) {
        if (i) row[i] += row[i - 1];
        result[size * i + c] = row[i] / scale;
      }
    }
    return result;
  }
  const geometry = new T.BufferGeometry();
  function attribute(Type, size, scale) {
    return new T.BufferAttribute(decode(Type, vertices, size, scale), size);
  }
  geometry.setAttribute("position", attribute(Int16Array, 3, 640));
  geometry.setAttribute("normal", attribute(Int8Array, 3, 127));
  geometry.setAttribute("tint", attribute(Uint8Array, 3, 255));
  geometry.setAttribute("binding", attribute(Uint8Array, 3, 1));
  geometry.setAttribute("weight", attribute(Uint8Array, 1, 255));
  geometry.setAttribute("shut", attribute(Int16Array, 3, 1200));
  geometry.setIndex(
    new T.BufferAttribute(
      decode(
        Int32Array,
        faces,
        3,
        1,
        vertices < 65536 ? Uint16Array : Uint32Array,
      ),
      1,
    ),
  );
  geometry.boundingSphere = new T.Sphere(new T.Vector3(0, 0, 23), 53);
  return { geometry, header, walk };
}

const vertexShader = `
  uniform mat4 pose[BONES];
  uniform vec2 blink;
  attribute vec3 tint, binding, shut;
  attribute float weight;
  varying vec3 color, P, N, rest;
  varying float kind;
  void main() {
    mat4 skin = (1.-weight)*pose[int(binding.y)] + weight*pose[int(binding.z)];
    vec4 p = skin * vec4(position + (position.x>0.?blink.y:blink.x) * shut, 1.);
    P = (modelMatrix * p).xyz;
    N = mat3(modelMatrix) * mat3(skin) * normal;
    rest = position;
    color = tint;
    kind = binding.x;
    gl_Position = projectionMatrix * modelViewMatrix * p;
  }
`;

// The baked room uses display-encoded colours. Match its warm ceiling light,
// soft light from the window and darker bounce near the carpet.
const fragmentShader = `
  varying vec3 color, P, N, rest;
  varying float kind;
  float grain(vec3 p) {
    p=fract(p*vec3(.1031,.103,.0973));
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z)-.5;
  }
  void main() {
    vec3 n=normalize(N);
    if (!gl_FrontFacing) n=-n;
    vec3 v=normalize(cameraPosition-P);
    vec3 l=normalize(vec3(-.72,-.29,.89));
    float front=clamp(dot(n,v),0.,1.);
    float edge=pow(1.-front,3.);
    float sun=dot(n,l);
    float diffuse=.825+.16*sun+.093*n.z+.086*front;
    diffuse*=1.-.092*smoothstep(1.05,2.,P.x)+.055*smoothstep(.72,2.,-P.x);
    float ambient=.73+.27*smoothstep(-.01,.102,P.z);
    vec3 col=color*vec3(1.,.959,.924)*diffuse*ambient;
    vec3 refl=reflect(-v,n);
    if(kind<.5 || abs(kind-4.)<.5) {
      // Soft pile with a fine, object-anchored weave on the bib.
      float nap=grain(floor(rest*vec3(11.,11.,7.)));
      float tufts=grain(floor(rest*vec3(3.2,3.2,1.3)));
      float fuzz=.065*nap+.041*tufts;
      if(kind>3.5) fuzz=.044*nap+.013*sin(30.*rest.x)*sin(30.*rest.z);
      col*=(1.+fuzz*(1.-smoothstep(.85,1.9,distance(P,cameraPosition))));
      col+=vec3(1.,.81,.59)*(.035+.23*edge)*max(.0,sun+.17);
      col*=1.-edge*.23;
      if(kind>3.5) col*=1.-.19*smoothstep(16.,21.,rest.z);
      if(kind<.5) {
        float under=(1.-smoothstep(-21.,-9.,rest.y))*(1.-smoothstep(17.,23.,rest.z));
        col*=1.-.20*under;
      }
    } else if (abs(kind-2.)<.5) {
      float sheen=pow(max(0.,dot(refl,normalize(vec3(-.55,-.33,.79)))),15.);
      col=color*(.94+.08*sun)+vec3(.8,.79,1.)*(.25*sheen+.09*edge);
    } else if (abs(kind-3.)<.5) {
      col=color;
    } else if(kind>4.5) {
      col+=.24*pow(max(0.,dot(refl,l)),18.);
    }
    #ifdef GIANT
      float fog=smoothstep(63.,166.,distance(cameraPosition,P));
      col=mix(col*vec3(1.045,1.076,1.116)+.025,vec3(1.),fog);
    #endif
    gl_FragColor=vec4(col,1.);
  }
`;

function contactShadow(paws, giant, rug) {
  const mat = new T.ShaderMaterial({
    defines: { GIANT: giant },
    transparent: true,
    depthWrite: false,
    uniforms: { paws: { value: paws }, rugCenter: { value: rug } },
    vertexShader: `
      varying vec2 local;
      varying vec3 world;
      void main(){
        local=position.xy;
        vec4 p=modelMatrix*vec4(position,1.);
        p.z=position.z*.016+.001;
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: `
      varying vec2 local;
      varying vec3 world;
      uniform vec3 paws[4];
      uniform vec2 rugCenter;
      float blot(vec2 xy,vec2 size){vec2 q=xy/size;return exp(-dot(q,q));}
      void main(){
        #ifdef GIANT
        if(world.z>.01) discard;
        #else
        bool rug=all(lessThan(abs(world.xy-rugCenter),vec2(1.93,1.68)));
        if(rug!=(world.z>.01)) discard;
        #endif
        float a=.44*blot(local,vec2(12.,22.))+.26*blot(local+vec2(0.,17.),vec2(17.,16.));
        for(int i=0;i<4;i++){
          vec2 offset=local-paws[i].xy+vec2(0.,1.5);
          float press=1.-smoothstep(4.,8.,paws[i].z);
          a+=.29*blot(offset,vec2(6.7,8.))+.62*press*blot(offset,vec2(4.,5.3));
        }
        #ifdef GIANT
          float mist=smoothstep(63.,154.,distance(cameraPosition,world));
          gl_FragColor=vec4(.36,.34,.40,min(.55,a*.55)*(1.-mist));
        #else
          gl_FragColor=vec4(.054,.022,.018,min(.88,a));
        #endif
      }`,
  });
  // Two receivers in one draw. Clip at the carpet boundary so the
  // shadow doesn't rise onto the toes when the cat steps onto the wood.
  const surfaces = new T.BufferGeometry();
  surfaces.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [0, 1].flatMap((h) => [-49, -58, h, 49, -58, h, 49, 58, h, -49, 58, h]),
      3,
    ),
  );
  surfaces.setIndex([0, 1, 2, 2, 3, 0, 4, 5, 6, 6, 7, 4]);
  const shadow = new T.Mesh(surfaces, mat);
  shadow.raycast = () => {};
  return shadow;
}

const rugHeight = (x, y, rug) =>
  0.016 *
  smoothstep(
    min(1.93 - Math.abs(x - rug.x), 1.68 - Math.abs(y - rug.y)),
    -0.045,
    0.045,
  );

// The bowl sits below Valera. Stop one head-and-neck length short of
// the rim, then ease the shoulders and head towards its centre.
export const bowl = new T.Vector3(-2.165, 2.36, 0.1);
const stop = new T.Vector3(-2.365, 2.09, 0);
const biteCount = 8,
  bitesPerVisit = 4;
const bitePeriod = 1.06,
  mealDuration = bitePeriod * bitesPerVisit + 1.78;

function feedingRoute(route) {
  const waypoints = route.map(([x, y]) => new T.Vector3(x, y, 0));
  waypoints.splice(
    7,
    0,
    new T.Vector3(-2.19, 1.11, 0),
    new T.Vector3(-2.49, 1.71, 0),
    stop,
    new T.Vector3(-2.086, 1.75, 0),
    new T.Vector3(-1.62, 1.34, 0),
  );
  const path = new T.CatmullRomCurve3(waypoints, true);
  const samples = 64;
  path.arcLengthDivisions = waypoints.length * samples;
  const lengths = path.getLengths();
  return {
    path,
    length: path.getLength(),
    stopAt: lengths[waypoints.indexOf(stop) * samples],
  };
}

export function createCat(bytes, startNearBowl = false) {
  const model = unpack(bytes);
  const cat = makePet(model, startNearBowl, false);
  cat.makeGiant = () => makePet(model, false, true);
  return cat;
}

// Share the bind mesh and the Blender animation, but keep the skeleton,
// clock and position independent from the cat going to its food bowl.
function makePet({ geometry, header, walk }, startNearBowl, giant) {
  // Use Blender's waypoints with arc-length sampling, so a change of
  // direction doesn't affect the stride.
  const { path, length, stopAt } = feedingRoute(header.route);
  const food = { value: 1 };
  let meal = -1,
    remaining = biteCount,
    taken = 0,
    refillTime = -1;
  function refill() {
    if (food.value > 0 || refillTime >= 0) return;
    remaining = biteCount;
    refillTime = 0;
  }
  const pose = Array.from({ length: header.bones }, () => new T.Matrix4());
  const paws = header.paws.map(() => new T.Vector3());
  const blink = { value: new T.Vector2() };
  const mat = new T.ShaderMaterial({
    side: T.DoubleSide,
    defines: { BONES: pose.length, GIANT: giant },
    uniforms: { pose: { value: pose }, blink },
    vertexShader,
    fragmentShader,
  });
  const mesh = new T.Mesh(geometry, mat);
  mesh.name = "Мявс";
  mesh.scale.setScalar(giant ? 1 : 0.01);
  const rug = new T.Vector2(0, 0.075);
  mesh.add(contactShadow(paws, giant, rug));

  let distance = startNearBowl ? stopAt - 1.72 : 0,
    clock = 0,
    gaze = 0,
    lift = 0,
    watching = 0,
    nextBlink = 3.35,
    pause = startNearBowl ? 8 : 1.52;
  const forward = new T.Vector3(),
    ahead = new T.Vector3(),
    target = new T.Vector3();
  const angles = new T.Euler(0, 0, 0, "ZYX");
  const pivot = new T.Vector3(),
    rotation = new T.Matrix4(),
    translation = new T.Matrix4();
  const cameraPoint = new T.Vector3();
  const bounds = new T.Sphere(new T.Vector3(), 0.52);
  const frustum = new T.Frustum(),
    vp = new T.Matrix4();
  let visible = false,
    lowered = 0;

  function rotateAround(point, x, y, z) {
    rotation.makeRotationFromEuler(angles.set(x, y, z));
    rotation.setPosition(point);
    return rotation.multiply(
      translation.makeTranslation(-point.x, -point.y, -point.z),
    );
  }
  function followPose(aspect) {
    // Run the camera on the same clear path. Look at the shoulders, so the
    // head bob in the animation doesn't shake the camera.
    path.getPointAt(((distance + 1.02) % length) / length, cameraPoint);
    // Ease to the open side of the sofa rather than circling the head
    // through the armrest at the tight turn in the corner.
    const delta = distance - stopAt;
    const watch = 1 - smoothstep(Math.abs(delta), 0.91, 2.38);
    const lead =
      0.84 * smoothstep(delta, 0, 0.94) + 0.41 * smoothstep(-delta, 0.35, 1.16);
    cameraPoint.x += (-1.79 + lead - cameraPoint.x) * watch;
    cameraPoint.y += (1.31 - lead * 0.29 - cameraPoint.y) * watch;
    // Maintain framing as the approaching and departing paths converge.
    const gap = cameraPoint.distanceTo(target);
    if (gap < 0.79) cameraPoint.lerp(target, 1 - 0.79 / max(0.001, gap));
    cameraPoint.y = min(cameraPoint.y, 1.66);
    const dx = target.x - cameraPoint.x,
      dy = target.y - cameraPoint.y;
    const fov = clamp(
      (360 / PI) * Math.atan(max(0.412, 0.335 / aspect)),
      44,
      102,
    );
    return [
      cameraPoint.x,
      cameraPoint.y,
      0.48,
      atan2(dx, dy),
      atan2(-0.234 - 0.045 * lowered, hypot(dx, dy)),
      fov,
    ];
  }

  function fillBowl(dt) {
    if (refillTime >= 0) {
      refillTime += dt;
      food.value = smoothstep(refillTime, 0, 0.68);
      if (food.value === 1) refillTime = -1;
    }
  }

  function update(dt, camera, tracking) {
    clock += dt;
    const previousFood = food.value;
    fillBowl(dt);
    rug.set(0, 0.075);
    let pace = 0,
      crouch = 0,
      dip = 0,
      turn = 0;
    if (meal < 0) {
      pause -= dt;
      if (pause < -1.85) pause = 6.5 + 2.25 * sin(clock * 0.47);
      pace = smoothstep(Math.abs(pause + 0.92), 0.56, 1.28);
      const gap = stopAt - distance;
      if (remaining && refillTime < 0 && gap > 0)
        pace *= Math.sqrt(min(1, gap / 0.16));
      const step = pace * (0.373 + 0.048 * sin(clock * 1.35)) * dt;
      if (remaining && refillTime < 0 && gap > 0 && gap <= step) {
        distance = stopAt;
        meal = 0;
        taken = 0;
        pace = 0;
      } else distance = (distance + step) % length;
    }
    if (meal >= 0) {
      meal += dt;
      const edge = min(meal, mealDuration - meal);
      turn = smoothstep(edge, 0, 0.7);
      crouch = smoothstep(edge, 0.23, 1.03);
      const cycle = (meal - 0.89) / bitePeriod;
      dip = crouch * (0.5 - 0.5 * cos(2 * PI * cycle));
      const eaten = clamp(Math.floor(cycle + 0.43), 0, bitesPerVisit);
      if (eaten > taken) {
        remaining -= eaten - taken;
        taken = eaten;
        food.value = remaining / biteCount;
      }
      if (meal >= mealDuration) {
        meal = -1;
        pause = -1.35;
      }
    }
    const pos = mesh.position;
    path.getPointAt(distance / length, pos);
    path.getTangentAt(distance / length, forward);
    pos.z = rugHeight(pos.x, pos.y, rug);
    let angle = atan2(forward.x, -forward.y);
    if (turn) {
      const offset = atan2(bowl.x - stop.x, stop.y - bowl.y) - angle;
      angle += turn * atan2(sin(offset), cos(offset));
      forward.set(sin(angle), -cos(angle), 0);
    }
    mesh.rotation.z = angle;
    lowered = crouch;
    target.copy(pos).addScaledVector(forward, 0.119 + 0.093 * crouch);
    bounds.center.copy(pos).z += 0.23;
    const wasVisible = visible;
    visible =
      tracking ||
      !camera ||
      frustum
        .setFromProjectionMatrix(
          vp.multiplyMatrices(
            camera.projectionMatrix,
            camera.matrixWorldInverse,
          ),
        )
        .intersectsSphere(bounds);

    if (!visible) return wasVisible || previousFood !== food.value;
    path.getPointAt(((distance + 0.41) % length) / length, ahead);
    return animate(dt, camera?.position, tracking, pace, crouch, dip);
  }

  // The route, including an unfinished meal, is paused while this same mesh
  // is under player control. Derive strides from motion after collisions.
  let travel = 0, gait = 0;
  function drive(dt, x, y, yaw, carpet, riding = false) {
    clock += dt;
    fillBowl(dt);
    if (carpet) rug.copy(carpet);
    else rug.set(1e6, 1e6);
    const pos = mesh.position;
    const dx = x - pos.x, dy = y - pos.y;
    const stride = hypot(dx, dy);
    if (!dt || stride > 0.65) {
      mesh.rotation.z = PI - yaw;
      travel = gait = 0;
    } else {
      if (riding || stride > 0.0001) {
        // Turn towards the opening doors together with the lift camera.
        const turn = (riding ? PI - yaw : atan2(dx, -dy)) - mesh.rotation.z;
        mesh.rotation.z += atan2(sin(turn), cos(turn)) * (1 - Math.exp(-19 * dt));
      }
      // Cap the gait in the fast numbered passage and the open white space.
      travel += min(stride, dt * 0.73);
      gait += (min(1, stride / (dt * 0.55)) - gait) * (1 - Math.exp(-18 * dt));
    }
    pos.set(x, y, rugHeight(x, y, rug));
    forward.set(sin(mesh.rotation.z), -cos(mesh.rotation.z), 0);
    target.copy(pos).addScaledVector(forward, 0.119);
    ahead.copy(pos).addScaledVector(forward, 0.41);
    ahead.z += 0.36;
    animate(dt, ahead, false, gait, 0, 0, travel);
  }

  function giantStep(dt, x, y, trip, { keys, repeat, fps }) {
    // All samples are relative to the final door. Only the eyes and head
    // follow the player, so approaching the cat actually closes the gap.
    const end = keys.length - 1,
      span = end - repeat;
    const frame = trip.encounter * fps;
    const laps = max(0, Math.floor((frame - repeat) / span));
    const at = frame - laps * span;
    const i = Math.floor(at),
      f = at - i;
    const value = (k) => keys[i][k] + (keys[i + 1][k] - keys[i][k]) * f;
    mesh.position.set(trip.x + value(0), trip.y + trip.end + value(1), 0);
    const angle = (mesh.rotation.z = value(2));
    clock += dt * 0.67;
    distance = (value(3) + laps * (keys[end][3] - keys[repeat][3])) * 0.01;
    const pos = mesh.position;
    forward.set(sin(angle), -cos(angle), 0);
    ahead.copy(pos).addScaledVector(forward, 24);
    target.copy(pos).addScaledVector(forward, 13);
    cameraPoint.set(x, y, 1.52);
    return animate(dt, cameraPoint, false, 1, 0, 0);
  }

  function animate(dt, cam, tracking, pace, crouch, dip, stride = distance) {
    const pos = mesh.position,
      angle = mesh.rotation.z;
    // Sample the armature only while it can be seen. Rest when the cat
    // slows down, with the head still tipped up towards the observer.
    const phase = (((stride * 100) / header.stride) % 1) * header.samples;
    const a = Math.floor(phase),
      b = (a + 1) % header.samples;
    const step = pose.length * 16,
      frac = phase - a;
    if (clock > nextBlink + 0.125)
      nextBlink = clock + 3.46 + 0.76 * sin(clock * 2.52);
    watching = tracking ? watching + dt : 0;
    const shut = 1 - smoothstep(Math.abs(clock - nextBlink), 0.012, 0.118);
    const wink = 1 - smoothstep(Math.abs(watching - 1.55), 0.124, 0.258);
    blink.value.set(max(shut, dip * 0.85), max(shut, wink, dip * 0.85));
    for (let i = 0; i < pose.length; i++) {
      const e = pose[i].elements;
      for (let j = 0; j < 16; j++) {
        const k = i * 16 + j;
        const value =
          walk[a * step + k] * (1 - frac) + walk[b * step + k] * frac;
        e[j] = pace * value + (1 - pace) * (j % 5 === 0 ? 1 : 0);
      }
    }

    // Follow the viewer with a small head turn. Ease in and out at the
    // edge of the cat's field of vision rather than snapping at +/- pi.

    const dx = cam ? cam.x - target.x : -0.7,
      dy = cam ? cam.y - target.y : -2.95;
    const d = hypot(dx, dy);
    const facing = (dx * forward.x + dy * forward.y) / max(0.001, d);
    const look = giant
      ? 1
      : smoothstep(facing, -0.2, 0.72) * (1 - smoothstep(d, 3.8, 5.6));
    const yaw = atan2(dx, -dy) - angle;
    const bend = atan2(ahead.x - pos.x, pos.y - ahead.y) - angle;
    const damp = dt ? 1 - Math.exp(-dt * 5) : 1;
    gaze +=
      (look * clamp(sin(yaw) * 0.76, -0.54, 0.54) +
        sin(bend) * 0.45 +
        0.06 * sin(clock * 2.07) -
        gaze) *
      damp;
    lift +=
      ((giant
        ? -clamp(atan2(32, d), 0, 0.53)
        : tracking
          ? 0.034
          : 0.063 +
            look * clamp(atan2((cam?.z ?? 1.4) - 0.33, d) * 0.78, 0, 0.49)) -
        lift) *
      damp;
    pivot.fromArray(header.head).applyMatrix4(pose[1]);
    const tilt =
      0.047 * sin(clock * 1.91) + 0.13 * (1 - pace) * cos(clock * 2.75);
    rotateAround(
      pivot,
      (1 - crouch) * (-0.22 * (1 - pace) - lift + 0.025 * sin(clock * 2.44)) +
        crouch * 0.79 +
        dip * 0.16,
      tilt * (1 - crouch),
      gaze * (1 - crouch) + 0.065 * crouch * sin(clock * 4.6),
    );
    if (crouch > 0) {
      // Pitch the spine from the hips, flex the forelegs and leave all
      // four paws planted. The bib follows the breastbone.
      rotation.elements[13] -= 10.6 * crouch + 1.5 * dip;
      rotation.elements[14] -= 9.4 * crouch + 3.45 * dip;
    }
    pose[1].premultiply(rotation);
    for (const i of header.ears) pose[i].premultiply(rotation);
    header.ears.forEach((i, j) => {
      const side = j ? 1 : -1;
      const twitch = Math.pow(0.5 + 0.5 * cos(clock * 2.73 + j * 1.5), 36);
      pivot.set(10 * side, -21.2, 43.2).applyMatrix4(pose[i]);
      pose[i].premultiply(rotateAround(pivot, 0, side * twitch * 0.11, 0));
    });
    if (crouch > 0) {
      const bend = 0.216 * crouch + 0.041 * dip;
      pose[0].premultiply(rotateAround(pivot.set(0, 13, 18), bend, 0, 0));
      for (const [paw, , py] of header.paws) {
        if (py > 0) continue;
        const folding = 1 - 2 * bend;
        translation.makeScale(1, 1, folding);
        translation.elements[14] = 3.8 * (1 - folding);
        pose[paw - 1].premultiply(translation);
        pose[paw - 2].premultiply(translation);
      }
    }
    pivot.set(0, 17, 17);
    for (let i = header.tail; i < pose.length; i++) {
      const t = (i - header.tail) / (pose.length - header.tail);
      pose[i].premultiply(
        rotateAround(pivot, 0, 0, t * 0.32 * sin(clock * 2.44 - 0.86 * t)),
      );
    }
    header.paws.forEach(([i, x, y, z], j) => {
      const foot = paws[j].set(x, y, z).applyMatrix4(pose[i]);
      if (giant) return;
      const h = rugHeight(
        pos.x + 0.01 * (cos(angle) * foot.x - sin(angle) * foot.y),
        pos.y + 0.01 * (sin(angle) * foot.x + cos(angle) * foot.y),
        rug,
      );
      pose[i].elements[14] += 100 * (h - pos.z);
    });
    return true;
  }
  // Use the animated feet in the same local coordinates as their shadows.
  function pawDistance(x, y) {
    const dx = x - mesh.position.x,
      dy = y - mesh.position.y;
    const c = cos(mesh.rotation.z),
      s = sin(mesh.rotation.z);
    const u = c * dx + s * dy,
      v = c * dy - s * dx + 1.25;
    let nearest = Infinity;
    for (const foot of paws)
      nearest = min(nearest, hypot(u - foot.x, v - foot.y));
    return nearest;
  }
  if (giant) return { mesh, giantStep, pawDistance };
  update(0, null, false);
  return { mesh, update, drive, followPose, food, refill };
}
