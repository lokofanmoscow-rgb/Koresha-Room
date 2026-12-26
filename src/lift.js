import * as T from "three";
import { Journey } from "./journey.js";

// The atlas keeps all lintel numbers in one instanced draw, including on
// phones. Generate it only when somebody actually visits this floor.
function signs(first, count) {
  const page = document.createElement("canvas");
  page.width = 4 * 400;
  page.height = Math.ceil(count / 4) * 100;
  const g = page.getContext("2d");
  g.fillStyle = "white";
  g.fillRect(0, 0, page.width, page.height);
  g.fillStyle = "#1d1521";
  g.textAlign = "center";
  g.font = "78px Arial, sans-serif";
  for (let i = 0; i < count; i++) {
    const text = (first - i).toLocaleString("en-US");
    g.fillText(text, 200 + 400 * (i % 4), 76 + 100 * Math.floor(i / 4), 370);
  }
  return new T.CanvasTexture(page);
}

function indicator() {
  const face = document.createElement("canvas");
  face.width = 384;
  face.height = 128;
  const g = face.getContext("2d"),
    texture = new T.CanvasTexture(face);
  let previous;
  function show(trip) {
    const riding = trip.ride;
    const floor = riding
      ? Math.round(T.MathUtils.clamp((trip.time - 1.23) / 3, 0, 1) * 37)
      : 0;
    const value = riding
      ? riding.down
        ? 37 - floor
        : floor
      : trip.upper
        ? 37
        : 0;
    const text =
      (riding?.down ? "▼" : riding || trip.calling ? "▲" : "•") +
      "  " +
      String(value).padStart(2, "0");
    if (previous === text) return;
    previous = text;
    g.fillStyle = "#130f0e";
    g.fillRect(0, 0, 384, 128);
    g.shadowBlur = 15;
    g.fillStyle = g.shadowColor = "#ff9d42";
    g.textAlign = "center";
    g.font = "bold 97px monospace";
    g.fillText(text, 192, 99);
    texture.needsUpdate = true;
  }
  return { show, texture };
}

const vertexShader = `
 attribute vec4 finish;
 varying vec3 P,N,C,Q;
 varying vec2 U;
 varying float kind,id;
 uniform float firstVisible;
 void main(){
   vec4 p=vec4(position,1.);
   vec3 n=normal;
   id=0.;
   #ifdef USE_INSTANCING
     p=instanceMatrix*p;
     n=mat3(instanceMatrix)*n;
     id=firstVisible+float(gl_InstanceID);
   #endif
   P=(modelMatrix*p).xyz;
   Q=position;
   U=uv;
   N=n;
   kind=finish.a;
   C=finish.rgb/255.;
   gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`;

const fragmentShader = `
 uniform sampler2D signs,screenMap,wood,pile;
 uniform vec2 origin;
 uniform float rows,start,pitch,called,upper,lastDoor;
 varying vec3 P,N,C,Q;
 varying vec2 U;
 varying float kind,id;
 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 void main(){
   vec3 p=vec3(P.xy-origin,P.z);
   vec3 n=normalize(N), eye=cameraPosition-P;
   float dist=length(eye);
   // In the white space only the exit wall and the interior behind the
   // opening are visible. Keep the 34 m corridor haze INSIDE the corridor.
   float beyond=cameraPosition.y-origin.y-lastDoor;
   float inside=lastDoor-p.y;
   float hallDistance=dist;
   if(upper>.5 && beyond>0. && inside>.066){
     float portion=inside/(inside+beyond);
     vec2 sill=p.xz+eye.xz*portion;
     if(abs(sill.x)>.55 || sill.y<0. || sill.y>2.21) discard;
     hallDistance=dist*portion;
   }
   if(kind>8.5){
     float contact=length(vec2(max(0.,abs(p.x)-1.54),inside));
     float leaf=length(vec2(p.x+.555,max(0.,-inside-1.0)));
     float ao=.21*exp(-contact*6.)+.10*exp(-contact*1.6)+.13*exp(-leaf*6.);
     gl_FragColor=vec4(1.-ao*vec3(.92,.97,.81),1.);
     return;
   }
   vec3 v=eye/dist;
   vec3 r=reflect(-v,n);
   float rim=pow(1.-clamp(abs(dot(v,n)),0.,1.),3.);
   float grain=hash(gl_FragCoord.xy)-.5;
   vec3 col=C;
   float wall=abs(p.x);
   float frost=0.;
   float nearWall=max(0.,min(p.z,2.86-p.z));
   float bay=p.y<start ? start-p.y : abs(mod(p.y-start+.5*pitch,pitch)-.5*pitch);
   if(kind>6.5 && kind<7.5){
      // Interpolation can put a multiple of four just below its atlas row.
      float label=floor(id+.5);
      vec2 at=vec2((mod(label,4.)+U.x)*.25,1.-(floor(label*.25)+1.-U.y)/rows);
      col=vec3(.968,.957,.973)*texture2D(signs,at).rgb;
   }
   if(kind>5.5 && kind<6.5){
      float tuft=texture2D(pile,p.xy/2.4).r;
      float detail=texture2D(pile,p.xy/.83).r;
      col*=1.+.62*(tuft-.706)+.28*(detail-.706);
   }
   if(kind>7.5){
      vec2 tex=vec2(p.x+p.y,p.z*.39);
      col*=.52+.48*texture2D(wood,tex).rgb/vec3(.62,.35,.175);
      col+=.045*rim;
      col*=1.-.26*exp(-abs(p.z-.87)*18.);
   }
   if(upper>.5 && p.y<-.205) frost=smoothstep(19.,34.,hallDistance);
   if(p.y<-.205){
     // Light from the opal ceiling, contact along the skirting and rails.
     float sideGap=max(.0,min(1.-wall,min(p.y+2.3,-.25-p.y)));
     float lum=.73+.24*smoothstep(.03,2.28,p.z)+.105*n.z;
     lum*=1.-.19*exp(-max(.0,p.z)*11.);
     if(n.z>.7) lum*=1.-.25*exp(-sideGap*12.);
     col*=lum*vec3(1.,.948,.851);
   }else if(upper<.5){
     col*=vec3(.76,.675,.47)*(.85+.12*n.z+.12*p.z/2.4);
   }else{
     float lamp=1.-cos(6.2831853*bay/pitch);
     float light=.916+.023*lamp+.042*n.z+.044*smoothstep(.0,1.9,p.z);
     float side=max(0.,1.55-wall);
     if(abs(n.z)<.75){
       light*=1.-.176*exp(-nearWall*4.)-.118*exp(-nearWall*39.);
       light*=1.-.094*exp(-side*6.)*abs(n.y);
       if(wall>.61 && p.z<2.27) light*=1.-.16*exp(-abs(wall-.61)*29.);
       if(p.z>2.26 && wall<.625) light*=1.-.12*exp(-(p.z-2.26)*32.);
       if(abs(n.x)>.7) light*=.924-.103*exp(-bay*4.);
       #ifdef LEAF
         float knob=length(Q.xz-vec2(.944,1.004));
         light*=1.-.27*exp(-knob*15.);
         light*=1.-.12*exp(-Q.x*6.);
       #endif
     }else if(n.z>.75){
       float jamb=max(.0,.56-wall);
       light*=1.-.36*exp(-length(vec2(bay,jamb))*6.)-.26*exp(-side*6.);
       light*=1.-.12*exp(-abs(p.x+.50)*19.)*smoothstep(start-.055,start+.02,p.y);
     }
     col*=light*vec3(.991,.987,1.);
     if(inside<0.) hallDistance=0.;
     frost=.4*smoothstep(8.,34.,hallDistance)+.60*smoothstep(19.,34.,hallDistance);
   }
   if(kind>.5 && kind<2.5){
     // Satin steel has long vertical reflections, polished chrome picks
     // up the floor, lintel and a pair of white softboxes.
     float steel=1.-step(1.5,kind);
     float stripe=r.x+.09*r.z;
     float sky=smoothstep(-.19,.25,r.z);
     float shine=pow(abs(sin(stripe*4.4+.5)),12.)+.32*pow(abs(sin(stripe*13.8)),5.);
     float glint=pow(max(0.,dot(r,normalize(vec3(-.25,-.73,.65)))),23.);
     float brush=hash(vec2(floor(p.z*1700.),floor((p.x+p.y)*1.8)))-.5;
     vec3 metal=col*(.46+.47*sky+.34*shine+.082*brush)+vec3(.18,.17,.13)*rim+glint*.25;
     vec3 chrome=vec3(.16,.135,.12)+.61*sky+.33*shine+.26*rim+glint*.58;
     chrome*=.73+.27*C;
     chrome+=.26*pow(max(0.,-r.z),7.);
     col=mix(chrome,metal,steel);
   }else if(kind>2.5 && kind<3.5) col=C-.017*rim;
   else if(kind>3.5 && kind<4.5) col=mix(vec3(.99,.74,.34),vec3(.54,1.,.83),called);
   else if(kind>4.5 && kind<5.5) col=texture2D(screenMap,U).rgb+.06*rim;
   col+=grain*(kind<.5?.024:.013);
   if(upper<.5) col=mix(col,vec3(.67,.60,.34),1.-exp(-.004*max(0.,dist-5.)));
   gl_FragColor=vec4(mix(col,vec3(1.),frost),1.);
 }`;

function geometry({ p, n, c, uv, i }) {
  const g = new T.BufferGeometry();
  g.setIndex(i);
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.scale(0.0001, 0.0001, 0.0001);
  g.setAttribute("normal", new T.Int8BufferAttribute(n, 3, true));
  g.setAttribute("finish", new T.Uint8BufferAttribute(c, 4));
  g.setAttribute("uv", new T.Uint8BufferAttribute(uv, 2, true));
  return g;
}

export function createLift(data, giant, wood, pile) {
  const trip = new Journey(data);
  const { start, pitch, count, parts } = data;
  const car = new T.Group();
  car.position.set(trip.x, trip.y, 0);
  const button = new T.Vector3(trip.x - 0.992, trip.y + 0.067, 1.2);
  const display = indicator();
  const uniforms = {
    screenMap: { value: display.texture },
    wood: { value: wood },
    pile: { value: pile },
    signs: { value: null },
    rows: { value: Math.ceil(count / 4) },
    firstVisible: { value: 0 },
    origin: { value: new T.Vector2(trip.x, trip.y) },
    start: { value: start },
    pitch: { value: pitch },
    called: { value: 0 },
    upper: { value: 0 },
    lastDoor: { value: trip.end },
  };
  const makeMaterial = (leaf) =>
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      side: T.DoubleSide,
      defines: { LEAF: leaf },
    });
  const enamel = makeMaterial(false);
  const pieces = {};
  // Keep the active set bounded. Beyond 34 metres the doors are lost in
  // the white haze. Instances share one copy of each Blender mesh.
  const span = Math.ceil(35 / pitch) + 1;
  for (const [name, part] of Object.entries(parts)) {
    const g = geometry(part);
    const repeated = ["gallery", "leaf", "jamb"].includes(name);
    const mesh = repeated
      ? new T.InstancedMesh(
          g,
          name === "leaf" ? makeMaterial(true) : enamel,
          span * 2 + 1,
        )
      : new T.Mesh(g, enamel);
    if (repeated) {
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    }
    mesh.name = name;
    pieces[name] = mesh;
    car.add(mesh);
  }
  const { gallery, jamb, leaf, lobby, call, left, right, threshold } = pieces;
  threshold.position.y = trip.end;
  const axis = new T.Matrix4();
  let last = -1,
    previousWave = -1;
  function corridor(y) {
    if (!uniforms.signs.value) uniforms.signs.value = signs(data.first, count);
    // Pin the final span while outside, including the opening seen from
    // the white side. No negative instance counts beyond the last room.
    const center = Math.min(count - 1, Math.round((y - start) / pitch));
    if (last === center && previousWave === trip.wave) return;
    const from = Math.max(0, center - span),
      to = Math.min(count, center + span + 1);
    uniforms.firstVisible.value = from;
    jamb.count = leaf.count = to - from;
    gallery.count = Math.min(to, count - 1) - from;
    for (let i = from; i < to; i++) {
      const v = start + i * pitch;
      if (center !== last) {
        axis.makeTranslation(0, v, 0);
        jamb.setMatrixAt(i - from, axis);
        gallery.setMatrixAt(i - from, axis);
      }
      axis.makeRotationZ((trip.swing(i) * Math.PI) / 2);
      axis.setPosition(-0.53, v - 0.034, 0);
      leaf.setMatrixAt(i - from, axis);
    }
    leaf.instanceMatrix.needsUpdate = true;
    if (center !== last)
      gallery.instanceMatrix.needsUpdate =
        jamb.instanceMatrix.needsUpdate = true;
    last = center;
    previousWave = trip.wave;
  }
  function pace(x, y) {
    if (!trip.outside || !giant.mesh.visible) return 1;
    // Slow the gait at close range. The visitor can walk up to a paw
    // without the much larger animal continually outpacing them.
    const p = giant.mesh.position;
    const gait =
      0.24 +
      0.76 * T.MathUtils.smoothstep(Math.hypot(p.x - x, p.y - y), 22, 55);
    return gait * T.MathUtils.smoothstep(giant.pawDistance(x, y), 8, 13);
  }
  function move(x, y, dx, dy, walls) {
    if (trip.outside && giant.mesh.visible) {
      // The giant pauses near the visitor. Let them skirt each paw or
      // back away, without pushing the camera as the leg moves.
      const limit = Math.min(6.7, giant.pawDistance(x, y));
      if (giant.pawDistance(x + dx, y) < limit) dx = 0;
      if (giant.pawDistance(x + dx, y + dy) < limit) dy = 0;
    }
    return trip.move(x, y, dx, dy, walls);
  }
  function update(dt, x, y) {
    car.visible = true;
    giant.mesh.visible = trip.encounter > 0 && y > trip.y + trip.end - 35;
    if (giant.mesh.visible) giant.giantStep(dt, x, y, trip, data.orbit);
    left.position.x = -0.674 * trip.open;
    right.position.x = 0.674 * trip.open;
    display.show(trip);
    call.visible = !trip.upper;
    uniforms.called.value = trip.callable ? 0 : 1;
    uniforms.upper.value = +trip.upper;
    threshold.visible = trip.upper;
    gallery.visible = jamb.visible = leaf.visible = lobby.visible = trip.upper;
    if (trip.upper) corridor(y - trip.y);
  }
  function hide() {
    trip.reset();
    car.visible = giant.mesh.visible = false;
  }
  hide();
  return { trip, button, car, giant: giant.mesh, update, hide, pace, move };
}
