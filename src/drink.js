import * as T from "three";

// Coordinates of the opening in Damir's side wall, shared by both rooms.
export const home = new T.Vector3(-6.1, -13.925, 0);
const canBase = [0, -0.065, 0.802],
  glassBase = [0, 0.19, 0.802];
const place = (p) => new T.Vector3(...p).add(home);
const canAt = place(canBase),
  glassAt = place(glassBase);
const smooth = (t, a, b) => T.MathUtils.smoothstep(t, a, b);

export const liquidVertex = `
  #if K==69 || K==70
    // Intersect the tilted, tapered inner wall with a level liquid surface.
    float unit = clamp((position.z-.822)/.205,0.,1.);
    float height = position.z - .802;
    float radius = mix(.044,.061,clamp((height-.03)/.16,0.,1.));
    vec2 column = (position.xy - vec2(0.,.19))/radius;
    float surface = drink.x * .205;
    float slope = tan(min(1.54, drink.y));
    if (drink.y>0.) {
      // As soon as the beer reaches the lip, the lip sets its maximum level.
      float center=min(.205,.225-.061*slope);
      float side=slope*clamp(column.x,-1.,1.);
      float lower=(center+.044*side)/max(.1,1.-.092*side);
      surface=clamp(min(lower,center+.061*side),0.,.225);
      surface*=1.-smoothstep(1.43,1.57,drink.y);
    }
    float fill = unit * surface;
    #if K==70
      fill += clamp(height-.225,0.,.022) * smoothstep(0.,.021,surface);
    #endif
    vertex.z = .822 + fill;
    vertex.xy = vec2(0.,.19)+column*mix(.044,.061,clamp((fill-.010)/.16,0.,1.));
    U = vec2(atan(column.x,column.y+.00001),fill);
  #endif`;

export const drinkFragment = `
  #if K==65 || K==66 || K==68
    float stripe = pow(max(0.,dot(r.xy,vec2(.45,-.893))),20.)
                 + .67*pow(max(0.,dot(r.xy,vec2(-.66,.75))),57.);
    float lamp = pow(max(dot(r,normalize(vec3(.4,.1,.8))),0.),14.);
    #if K==68
      float edge = smoothstep(.5,.98,1.-abs(dot(n,v)));
      float gleam = stripe + .46*windowGlow + .78*lamp;
      vec3 glass = mix(vec3(.60,.78,.85),vec3(1.,.98,.89),clamp(gleam+fres,0.,1.));
      gl_FragColor=vec4(glass,clamp(.055+.51*gleam+.69*edge+.34*abs(n.z),0.,.93));
      return;
    #elif K==65
      light = vec3(.81+.22*max(0.,n.x)+.05*n.z);
      highlight = vec3(.16*stripe+.086*windowGlow+.11*lamp+.12*fres);
    #else
      light = vec3(.54+.5*smoothstep(-.2,.25,r.z));
      highlight = vec3(.46*stripe+.27*windowGlow+.42*lamp+.15*fres);
    #endif
  #endif
  #if K==69 || K==70
    if(drink.x<.002 || drink.y>=1.57) discard;
    vec2 st=U*vec2(4.,62.);
    #if K==69
      float glow = smoothstep(.005,.15,U.y);
      col = mix(vec3(.87,.34,.025),vec3(1.,.76,.11),glow*.55+.41*fres);
      st.y -= drink.z*2.7;
      vec2 offsets = vec2(hash(floor(st)),hash(floor(st)+32.));
      float bubble = length(fract(st)-(.15+.7*offsets));
      col += vec3(.26,.32,.27)*(1.-smoothstep(.028,.089,bubble))*step(.58,offsets.y);
      light=vec3(.92+.08*abs(n.x));
    #else
      col = vec3(1.,.952,.829);
      light=vec3(.87+.09*n.z+.06*abs(n.x)+.062*speck);
    #endif
  #endif
  #if K==71
    gl_FragColor=vec4(.63,1.,1.,1.);return;
  #endif`;

// One reusable curved jet. Only its rings move during a pour.
function makeStream() {
  const mesh = new T.Mesh(
    new T.CylinderGeometry(0.008, 0.006, 1, 14, 30, true),
    new T.ShaderMaterial({
      vertexShader: `varying vec2 U; void main(){U=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 U; void main(){
        float shine=pow(abs(cos(U.x*6.283+1.1)),12.);
        gl_FragColor=vec4(1.,.58+.32*shine,.045+.57*shine,1.);}`,
    }),
  );
  mesh.frustumCulled = false;
  mesh.raycast = () => {};
  mesh.visible = false;
  const { position, uv } = mesh.geometry.attributes;
  function pour(mouth, height, time) {
    const first = smooth(time, 7.99, 8.19),
      last = smooth(time, 5.45, 5.65);
    mesh.visible = last > first;
    if (!mesh.visible) return;
    for (let i = 0; i < position.count; i++) {
      const t = first + (1 - uv.getY(i)) * (last - first);
      const a = uv.getX(i) * 2 * Math.PI;
      const r =
        (0.0086 - 0.003 * t) * (1 + 0.072 * Math.sin(29 * t - time * 26));
      const y = mouth.y + (glassAt.y - mouth.y) * t;
      position.setXYZ(
        i,
        mouth.x + r * Math.sin(a),
        y + r * Math.cos(a),
        mouth.z + (height - mouth.z) * t * (0.33 + 0.67 * t),
      );
    }
    position.needsUpdate = true;
  }
  return { mesh, pour };
}

export function makeDrink() {
  const can = { local: canBase },
    glass = { local: glassBase };
  const jet = makeStream();
  // x: liquid fraction, y: glass inclination, z: time for bubbles.
  const state = new T.Vector3(1, 0, 0);
  const contact = new T.Vector2(1, 1);
  const mouth = new T.Vector3(),
    offset = new T.Vector3();
  function update(t) {
    const lift = smooth(t, 0.66, 1.62) - smooth(t, 3.54, 4.36);
    const empty = smooth(t, 1.63, 3.45);
    const refill = smooth(t, 5.65, 8.19);
    const angle = 1.61 * empty * (1 - smooth(t, 3.47, 4.23));
    state.set(1 - empty + refill, angle, t);
    glass.pivot.rotation.y = angle;
    // Keep the lip near the viewer as the foot rises.
    offset.set(0.061, 0, 0.257).applyEuler(glass.pivot.rotation);
    glass.pivot.position.copy(glassAt);
    mouth.set(0.465, 0.078, 1.147).add(home).sub(offset);
    glass.pivot.position.lerp(mouth, lift);
    // The can stays stationary until the empty glass has landed.
    const raise = smooth(t, 4.8, 5.44) - smooth(t, 8.24, 9.13);
    const tilt = 1.91 * (smooth(t, 4.98, 5.62) - smooth(t, 7.95, 8.68));
    can.pivot.rotation.x = -tilt;
    offset.set(0, 0.02, 0.278).applyEuler(can.pivot.rotation);
    mouth.set(0, 0.15, 1.15).add(home);
    can.pivot.position.copy(canAt).lerp(mouth.sub(offset), raise);
    mouth.copy(can.pivot.position).add(offset);
    jet.pour(mouth, 0.822 + 0.221 * refill, t);
    contact.set(1 - raise, 1 - lift);
  }
  return {
    can,
    glass,
    jet: jet.mesh,
    state,
    contact,
    update,
    handle: glassAt.clone().add(new T.Vector3(0, 0, 0.24)),
  };
}
