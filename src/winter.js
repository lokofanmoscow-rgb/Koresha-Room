import * as T from "three";

// Apply the enamel artwork over the individual glass colours. The highlights
// reflect a window mullion, lamp and a small cluster of warm fairy lights.
export const winterFragment = `
  #if K==75
    vec4 leaf=texture2D(pic,U);
    if(leaf.a<.36) discard;
    col*=leaf.rgb;
    light=.67*light+vec3(.39,.405,.372);
    highlight+=vec3(.082,.106,.064)*max(n.z,0.)*fres;
  #elif K==76 || K==77
    vec4 enamel=texture2D(pic,U);
    float lamp=pow(max(0.,dot(r,normalize(vec3(.32,.54,.79)))),37.);
    float glint=pow(max(0.,dot(r,normalize(vec3(.63,-.44,.78)))),145.);
    #if K==76
      vec2 window=vec2(atan(r.y,-r.x),r.z);
      float panes=(1.-smoothstep(.41,.44,abs(window.x-.17)))*(1.-smoothstep(.38,.4,abs(window.y-.31)));
      panes*=smoothstep(.01,.033,abs(window.x-.18))*smoothstep(.008,.025,abs(window.y-.44));
      float sheen=.54+.48*smoothstep(-.2,.7,n.z)+.16*fres;
      light=(.49*light+vec3(.74,.725,.71))*sheen;
      highlight=vec3(1.,.84,.59)*(.45*lamp+.91*glint+.215*fres)
               + vec3(.73,.88,1.)*panes*.47;
      grain=.03;
    #else
      light=light*.60+vec3(.44,.44,.44);
      highlight=vec3(1.,.87,.66)*(.19*lamp+.39*glint+.11*fres);
    #endif
    light=mix(light,vec3(1.,.986,.953),enamel.a*.86);
    col=mix(col,enamel.rgb,enamel.a);
    highlight*=1.-.86*enamel.a;
  #elif K==78
    light=light*.48+vec3(.45,.43,.42)+max(n.z,0.)*.2;
    col*=.83+.24*U.y+.14*hash(floor(P.xy*970.));
    grain=.074;
  #elif K==79
    highlight=vec3(.68,.57,.42)*pow(abs(dot(n,v)),2.);
  #elif K==80
    light=vec3(.65+.48*abs(n.y)+.27*n.z);
    highlight=vec3(.64,.44,.18)*pow(max(0.,r.z),4.);
  #endif`;

// One billboard batch, rooted at the bottom pole of each Blender bulb.
export function fairyLights(mesh, layers) {
  const { position, uv } = mesh.geometry.attributes;
  const centers = [];
  for (let i = 0; i < layers.length; i++) {
    if (layers[i] === 79 && !uv.getX(i) && !uv.getY(i))
      centers.push(
        position.getX(i),
        position.getY(i),
        position.getZ(i) + 0.0165,
      );
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(centers, 3));
  const mat = new T.ShaderMaterial({
    uniforms: { height: { value: 1 } },
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    vertexShader: `
    uniform float height;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      p.xyz-=.018*normalize(p.xyz);
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(.074*height*projectionMatrix[1][1]/max(.1,-p.z),1.,174.);
    }`,
    fragmentShader: `
    void main(){
      vec2 v=gl_PointCoord-.5;
      float radius=dot(v,v);
      gl_FragColor=vec4(1.,.51,.13,.43*exp(-radius*29.)+.47*exp(-radius*125.));
    }`,
  });
  const lights = new T.Points(geo, mat);
  lights.raycast = () => {};
  lights.onBeforeRender = (renderer) => {
    mat.uniforms.height.value = renderer.domElement.height;
  };
  mesh.add(lights);
}
