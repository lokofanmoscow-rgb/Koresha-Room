import * as T from "three";
import { seam, eastWindow } from "./backrooms.js";

// Match red_window.py. The only possible sightline to the meshes outside
// passes through this aperture, even with the camera against the wall.
export const aperture = new T.Vector3(
  seam.x - eastWindow.x,
  seam.y - eastWindow.y,
  eastWindow.z,
);
export const exterior = [105, 106, 107, 108, 109, 110, 111];
export const streetShader = `
varying vec3 C, P;
varying vec2 U;
uniform sampler2D pic;
float noiseAt(vec2 v) {
  vec3 p=fract(v.xyx*.1031); p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
void main() {
  vec3 rgb=C;
  float opacity=1.;
  float d=distance(P,cameraPosition);
  #if K==109
    // Low reflection from a smoked pane and very fine surface dust.
    vec3 r=normalize(cameraPosition-P);
    float edge=pow(1.-abs(r.x),4.);
    float dust=texture2D(pic,P.yz*2.).r-.706;
    // Only the reflection is analytic. Parallax of the street is supplied
    // by the meshes behind this pane. Reflect a fluorescent ceiling bay.
    vec2 ceiling=P.xy+r.xy*vec2(1.,-1.)*((3.12-P.z)/max(.001,-r.z));
    vec2 delta=abs(ceiling-vec2(-18.74,-51.75))-vec2(.3,.60);
    float panel=step(r.z,0.)*(1.-smoothstep(-.05,.08,max(delta.x,delta.y)));
    opacity=clamp(.028+.22*edge+.18*dust+.09*panel,.01,.33);
    rgb=mix(vec3(.63,.35,.21),vec3(1.,.87,.69),panel);
  #elif K==111
    float speck=texture2D(pic,vec2(P.y+P.x,P.z)*1.17).r;
    rgb*=1.+.23*(speck-.706);
  #elif K==110
    float foliage=texture2D(pic,U).r;
    if(foliage<.34)discard;
    rgb=rgb*(.45+.70*foliage)+vec3(.049,.003,.008);
  #elif K==108
    float star=length(U-.5);
    if(star>.5)discard;
    rgb=rgb*(1.-smoothstep(.06,.48,star));
  #elif K==107
    // Recessed strip lights, with softer shadows just below the ceiling.
    float lit=smoothstep(.35,.68,C.g);
    float edge=min(U.x,1.-U.x);
    float ceiling=exp(-abs(U.y-.84)*32.);
    rgb*=1.-.065*lit*(1.-smoothstep(.0,.08,edge));
    rgb+=lit*ceiling*vec3(.11,.12,.145);
  #elif K==106
    float grit=texture2D(pic,P.yx*.37).r;
    float mottling=texture2D(pic,P.yx*.09).r;
    rgb*=1.+1.45*(grit-.706)+1.55*(mottling-.706);
    rgb.r+=.032*pow(1.-abs(normalize(cameraPosition-P).z),2.);
  #elif K==105
    // Red aerial perspective under the tree canopy.
    float f=smoothstep(3.,16.,d)*(1.-smoothstep(4.,11.,P.z));
    rgb+=f*vec3(.058,.002,.006);
  #endif
  rgb+=.014*(noiseAt(gl_FragCoord.xy)-.5);
  gl_FragColor=vec4(rgb,opacity);
}`;

// Keep the antialiased scene on the main framebuffer. Two small screen
// passes diffuse only the brightest reds and warm window lights. The
// derived texture contains no scenery and is rebuilt on every camera move.
export function makeGlow() {
  let frame;
  const lights = new T.WebGLRenderTarget(1, 1, {
    depthBuffer: false,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  const eye = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  function pass(body, add = false) {
    return new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      transparent: add,
      blending: add ? T.AdditiveBlending : T.NoBlending,
      uniforms: { source: { value: lights.texture }, strength: { value: 1 } },
      vertexShader: `varying vec2 st;
        void main(){st=uv; gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `uniform sampler2D source;
        uniform float strength;
        varying vec2 st;
        void main(){${body}}`,
    });
  }
  const extract = pass(`
    vec3 c=texture2D(source,st).rgb;
    float red=smoothstep(.15,.43,c.r-c.g)*smoothstep(.43,.98,c.r);
    float lamp=smoothstep(.83,.985,c.r)*smoothstep(.54,.84,c.g);
    gl_FragColor=vec4(c*(red*.62+lamp*.58),1.);
  `);
  const merge = pass(
    `
    vec3 core=textureLod(source,st,1.3).rgb;
    vec3 glow=textureLod(source,st,3.2).rgb;
    vec3 haze=textureLod(source,st,4.7).rgb;
    vec3 bleed=core*.33+glow*vec3(.54,.44,.43)+haze*vec3(.47,.31,.28);
    gl_FragColor=vec4(bleed*strength,1.);
  `,
    true,
  );
  const plane = new T.Mesh(new T.PlaneGeometry(2, 2), extract);
  plane.frustumCulled = false;
  return function glow(renderer, distance, facing) {
    const { width: w, height: h } = renderer.domElement;
    if (!frame || frame.image.width !== w || frame.image.height !== h) {
      frame?.dispose();
      frame = new T.FramebufferTexture(w, h);
      frame.minFilter = frame.magFilter = T.LinearFilter;
      extract.uniforms.source.value = frame;
      lights.setSize(Math.ceil(w / 2), Math.ceil(h / 2));
    }
    renderer.copyFramebufferToTexture(frame);
    plane.material = extract;
    renderer.setRenderTarget(lights);
    renderer.render(plane, eye);
    renderer.setRenderTarget(null);
    plane.material = merge;
    merge.uniforms.strength.value =
      facing * (1 - T.MathUtils.smoothstep(distance, 1.25, 4.5));
    renderer.autoClear = false;
    renderer.render(plane, eye);
    renderer.autoClear = true;
  };
}
