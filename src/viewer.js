import {
  createMonitor,
  scanTime,
  duration as signalDuration,
} from "./terminal.js";
import { createStandings } from "./standings.js";
import { createLift } from "./lift.js";
import { createMeadow, fieldSpeed, threshold, dog, dogPose } from "./meadow.js";
import { createSlide, mouth, flightPose, fallingPose } from "./slide.js";
import { createRunner } from "./runner.js";
import { loopAudio, liftEffects } from "./upper-audio.js";
import { mazeSound, mazeShader, seam, eastWindow } from "./backrooms.js";
import * as T from "three";
import { aperture, exterior, streetShader, makeGlow } from "./red-window.js";
import { makeDrink, home, liquidVertex, drinkFragment } from "./drink.js";
import { createPhone, heldPose } from "./phone.js";
import { chaseCamera, rugCenter } from "./chase.js";
import { createCat, bowl } from "./cat.js";
import { miniatureFragment } from "./miniature.js";
import { winterFragment, fairyLights } from "./winter.js";
import { gunzipSync } from "fflate";
import { trackMessage, vinyl } from "./vinyl.js";
import { openBook, prepareBook } from "./book.js";
const $ = (s) => document.querySelector(s);
const canvas = $("#scene"),
  pin = $("#pin"),
  modal = $("#modal"),
  photo = $("#photo"),
  stick = $("#stick");
const roomNav = $("nav");
const roomButtons = [...roomNav.querySelectorAll("button")];
let navTop;
const { sin, cos, min, max, PI, hypot } = Math;
const clamp = (v, l, h) => max(l, min(h, v));
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(60, 1, 0.025, 20);
camera.up.set(0, 0, 1);
const catView = 56;
let renderer,
  cat,
  lift,
  runner,
  catElapsed = 0,
  room,
  anim,
  near = false,
  view = 0,
  dirty = true,
  lastTime = 0;
let x, y, z, yaw, pitch, fov;
const galleries = [
  [],
  ["city", "zenit"],
  ["rubin", "spartak", "rice"],
  ["zenit", "titan", "naruto-event"],
  ["loko", "noize", "travel"],
  [],
  ["kuroko", "zenit"],
];
const viewsOutside = [
  "landscape",
  "valera",
  "damir",
  "titan-yard",
  "stadium",
  null,
  "petersburg",
];
const art = (name) =>
  name === "landscape.jpg"
    ? "art/landscape.jpg?v=30"
    : name === "damir.jpg"
      ? "art/damir.jpg?v=22"
      : name === "loko.jpg"
        ? "art/loko.jpg?v=21"
        : name === "standings-epl.jpg"
          ? "art/standings-epl.jpg?v=62"
          : "art/" + name;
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
  "stadium.jpg",
  "brews.jpg",
  "jersey.png",
  "flock.webp",
  "pile.webp",
  "baffle.webp",
  "petersburg.jpg",
  "kirill.jpg",
  "spaten.png",
  "spe.png",
  "sprig.png",
  "only.png",
  "myavs.png",
  "note.png",
  "expectation.jpg",
  "twig.png",
  "kaka.jpg",
  "scaletta.jpg",
  ...new Set(galleries.flat().map((name) => name + ".jpg")),
];
const vertexShader = `
 uniform vec3 drink;
 uniform float food;
 attribute vec3 tint, light;
 varying vec3 P,N,C,L;
 varying vec2 U;
 void main(){
  vec3 vertex=position;
  U=uv;
  ${liquidVertex}
  #if K==78
    if(uv.x>food) vertex.z=-.1;
  #endif
  #ifdef USE_INSTANCING
    vertex=(instanceMatrix*vec4(vertex,1.)).xyz;
  #endif
  P=(modelMatrix * vec4(vertex,1.)).xyz;
  N=mat3(modelMatrix)*normal;
  #ifdef USE_INSTANCING
    N=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
  #endif
  C=tint;
  L=light*(255./128.);
  #if K==22 || K==37 || K==62 || K==93 || K==95
    U=vec2(position.x+position.y,position.z);
  #endif
  gl_Position=projectionMatrix*modelViewMatrix*vec4(vertex,1.);
 }`;
const fragmentShader = `
 varying vec3 P,N,C,L;
 varying vec2 U;
 uniform sampler2D pic,wood;
 uniform vec3 drink;
 uniform vec2 contact;
 float hash(vec2 p){return fract(sin(dot(mod(p,100.),vec2(12.9898,78.233)))*43758.545);}
 #if K==33 || K==41 || K==42 || K==47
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
  #if (K >= 10 && K <= 21) || (K >= 27 && K <= 30) || K==39 || K==44 || K==45 || K==64 || K==65 || K==72 || K==92
    col=texture2D(pic,U).rgb;
  #endif
  #if K==39
    // Fine paper fibres, fixed to the printed panels.
    vec2 paper=U*vec2(2048.,1120.);
    col*=.97+.045*hash(floor(paper))+.015*hash(floor(paper*vec2(.16,.76)));
  #endif
  #if K==49 || K==50
    // Filter the knit at a distance so the ribs do not flash while walking.
    vec2 weave=U*vec2(27.,78.);
    #if K==49
      col=texture2D(pic,U).rgb;
    #else
      weave=U*vec2(12.,38.);
    #endif
    float fine=1.-smoothstep(.15,.55,fwidth(weave.x));
    float rib=.5+.5*cos(6.283185*weave.x);
    float thread=cos(weave.x*37.6991);
    float perforation=cos(weave.y*18.85)*cos(weave.x*31.416);
    col*=.975+.033*rib+.034*fine*(thread*rib+perforation*(1.-rib));
    grain=.035;
  #endif
  #if K==51
    // Creases where the painter's tape bends around the dado rail.
    col*=.78+.22*abs(n.y)+.04*sin(23.*P.z+9.*P.x);
  #endif
  #if K==117
    // Recessed LCD with an oblique reflection from the window opposite the desk.
    vec3 lcd=texture2D(pic,U).rgb;
    vec2 inset=min(U,1.-U)*vec2(1.778,1.);
    float edge=smoothstep(.0,.018,min(inset.x,inset.y));
    vec3 reflected=reflect(-v,n);
    float sheen=smoothstep(.23,.82,reflected.y+.48*reflected.z);
    lcd*=.84+.145*edge;
    lcd+=vec3(.008,.010,.012)+vec3(.062,.074,.082)*sheen+speck*.009;
    gl_FragColor=vec4(lcd,1.);return;
  #endif
  #if K==48
    gl_FragColor=vec4(texture2D(pic,U).rgb,1.);return;
  #endif
  #if K==11
    gl_FragColor=vec4(col*1.04+vec3(.025,.018,.009),1.);return;
  #endif
  #if K==1 || K==6 || K==22 || K==25 || K==36 || K==37 || K==62 || K==93 || K==95
   vec2 st=abs(n.z)>.66?P.xy:vec2(P.x+P.y,P.z);
   #if K==22 || K==37 || K==62 || K==93 || K==95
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
  #if K==2 || K==3 || K==23 || K==38 || K==63 || K==94 || K==96
   float skyline=.46+.52*smoothstep(-.2,.17,r.z)+.4*pow(1.-abs(r.z),7.);
   light*=skyline+.19;
   highlight=vec3(.46,.395,.27)*(windowGlow+.29*fres+.32*pow(max(0.,dot(r,normalize(vec3(.4,.1,.8)))),24.));
  #endif
  #if K==24
   vec3 key=normalize(vec3(.68,-.35,.66));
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
  #if K==44 || K==45 || K==46
   // Reflections of the two long edges of the window and of the lamp.
   float strip=pow(max(0.,dot(r.xy,vec2(.932,.362))),43.);
   float rim=pow(max(0.,dot(r.xy,vec2(-.82,.572))),80.);
   float top=pow(max(r.z,0.),22.);
   float shine=strip+.57*rim+.25*top;
   grain=.012;
   #if K==46
    col+=vec3(.18,.044,.002)*fres;
    highlight=vec3(.32,.44,.53)*shine+vec3(.13,.12,.1)*fres+.075*windowGlow;
    float glint=max(0.,dot(r.xy/max(length(r.xy),.0001),vec2(.8,.6)));
    highlight+=vec3(.17,.21,.23)*pow(glint,125.)*(1.-smoothstep(.30,.87,abs(r.z)));
   #elif K==45
    highlight=vec3(.16,.18,.21)*shine+.125*fres+.12*top;
    col*=.91+.14*abs(r.x);
   #else
    highlight=vec3(.14,.11,.08)*shine+.052*fres;
   #endif
  #endif
  #if K==47
   vec2 st=U*vec2(2.,1.);
   vec2 cell=st*54.,id=floor(cell);
   vec2 offset=.18+.64*vec2(hash(id),hash(id+17.1));
   float dots=(1.-smoothstep(.049,.15,length(fract(cell)-offset)))*smoothstep(.43,.64,hash(id+31.7));
   float variation=noise2(st*18.)+.3*noise2(st*vec2(73.,8.));
   col=mix(vec3(.32,.58,.046),vec3(.79,.88,.18),.76*variation);
   col*=.91+.055*noise2(st*150.);
   col=mix(col,vec3(.93,.88,.49),.65*dots);
   float spark=pow(max(0.,dot(r,normalize(vec3(.52,.46,.86)))),27.);
   highlight=vec3(1.,.98,.83)*(.35*spark+.11*fres+.097*windowGlow)*(.83+.3*dots);
   grain=.02;
  #endif
  #if K==12
   highlight=vec3(.15)*pow(max(0.,dot(r.xy,normalize(vec2(-.82,-.6)))),12.);
  #endif
  #ifdef SHELF_WOOD
    // Each arch casts a small contact shadow on the oak below the lenses.
    if(abs(P.z-.145)<.001 && P.x>2.63 && n.z>.9 && abs(P.y+1.23)<.818){
      float a=abs(mod(P.y+1.23,.162)-.081);
      vec2 d=vec2(P.x-2.656,a-.039)/vec2(.016,.039);
      float tray=exp(-dot(d,d));
      vec2 e=vec2(P.x-2.775,a-.058)/vec2(.021,.012);
      col*=1.-.56*tray-.37*exp(-dot(e,e));
    }
  #endif
  #if K==1 || K==5 || K==6 || K==19
   highlight=vec3(.95,.86,.75)*(.115*fres+.115*windowGlow)*light;
  #endif
  #if K==13
   col=mix(col*1.38,vec3(.96,.865,.71),.15);
  #endif
  ${drinkFragment}
  #if K==73
    // Filter the linen weave before the yarn becomes smaller than a pixel.
    vec2 weave=(P.xy + P.z*vec2(.73,.88))*570.;
    float fade=1.-smoothstep(.2,.8,max(fwidth(weave.x),fwidth(weave.y)));
    col*=1.+.045*fade*(sin(6.283*weave.x)+cos(6.283*weave.y));
    highlight=vec3(.055,.049,.043)*fres;
    grain=.041;
  #endif
  #ifdef KIRILL_TABLE
    // The oak mesh dips 2–3 mm into each stroke. Darken the bottom of
    // the groove, light the freshly exposed wood on the cut faces.
    float depth=max(0.,(.802-P.z)*1000.);
    float edge=smoothstep(.04,.44,depth)*(1.-smoothstep(.54,1.37,depth));
    float cut=smoothstep(.35,1.82,depth);
    col=mix(col,vec3(.98,.71,.40),edge*(.52+.45*dot(n,normalize(vec3(-.6,.6,.44)))));
    col*=1.-.78*cut;
    highlight*=1.-cut;
    vec2 d=P.xy-vec2(-6.1,-13.925);
    vec2 offset=d-vec2(.058,.50);
    vec2 car=abs(mat2(-.792,-.61,.61,-.792)*offset);
    vec2 wheel=car-vec2(.1,.057);
    float underbody=length(max(car-vec2(.123,.023),0.));
    col*=(1.-.53*exp(-820.*underbody*underbody))*(1.-.55*exp(-6000.*dot(wheel,wheel)));
    vec2 distanceToFeet=vec2(length(d+vec2(0.,.065)),length(d-vec2(0.,.19)));
    col*=1.-dot(contact,.44*exp(-190.*distanceToFeet*distanceToFeet)
                        +.36*(1.-smoothstep(.043,.061,distanceToFeet)));
  #endif
  #if K>=100 && K<=104
    // Neutral shading keeps the wraps white and the lacquer red.
    float occlusion=clamp(dot(L,vec3(.39,.43,.18)),0.,1.15);
    float diffuse=dot(n,normalize(vec3(-.52,P.y < -5.9 ? .72 : -.72,.59)));
    float band=smoothstep(.04,.115,diffuse);
    float edge=pow(1.-clamp(abs(dot(n,v)),0.,1.),3.);
    grain=.011;
    light=vec3((.47+.35*occlusion+.17*band+.11*max(0.,diffuse)));
    #if K==100
      highlight=vec3(.051*edge+.022*smoothstep(.64,.73,diffuse))*occlusion;
    #elif K==101
      float glint=pow(max(0.,dot(r,normalize(vec3(-.64,-.26,.84)))),12.);
      highlight=vec3(.075*edge+.065*glint+.06*windowGlow)*occlusion;
    #elif K==102
      light=vec3(.66+.19*occlusion+.13*band+.071*max(0.,diffuse));
    #elif K==103
      highlight=vec3(.035*edge+.023*smoothstep(.55,.74,diffuse))*occlusion;
    #elif K==104
      light=vec3(.88);
    #endif
  #endif
  #if K>=111 && K<=116
    // Seated portrait. Leave the fine facial features in the albedo map
    // and let broad, soft light describe the shape of the head and shirt.
    float softKey=max(0.,dot(n,normalize(vec3(.48,-.77,.57))));
    float fill=clamp(dot(L,vec3(.39,.43,.18)),0.,1.16);
    grain=.009;
    #if K==111
      col=texture2D(pic,U).rgb;
      light=vec3(.69+.19*fill+.15*softKey);
    #elif K==116
      col=mix(col,texture2D(pic,U).rgb,.89);
      light=vec3(.69+.19*fill+.15*softKey);
    #elif K==112
      light=.43*L+vec3(.29+.29*softKey+.045*fres);
    #elif K==113
      float glint=pow(max(0.,dot(r,normalize(vec3(-.36,-.5,.81)))),18.);
      highlight=vec3(.086*fres+.18*glint+.097*windowGlow)*fill;
    #elif K==114
      light=.21*L+vec3(.51+.29*softKey);
    #else
      highlight=vec3(1.,.8,.66)*(.05*fres+.064*pow(softKey,5.))*fill;
    #endif
  #endif
  #if K>=118 && K<=123
    // Warm room bounce and soft window light on the right-hand seat.
    float key=max(0.,dot(n,normalize(vec3(.57,-.72,.59))));
    float fill=clamp(dot(L,vec3(.39,.43,.18)),0.,1.16);
    grain=.009;
    #if K==118
      col=texture2D(pic,U).rgb;
      light=vec3(.58+.26*fill+.24*key);
    #elif K==119
      col=texture2D(pic,U).rgb;
      light=vec3(.65+.2*fill+.13*key);
      highlight=vec3(.046,.044,.042)*(.63*fres+pow(key,5.));
    #elif K==120
      // Only resolve the diagonal weave where the camera is close enough.
      float thread=dot(P,vec3(551.,327.,630.));
      float detail=1.-smoothstep(.15,.55,fwidth(thread));
      col*=1.+.037*detail*cos(thread*6.283);
      light=.44*L+vec3(.31+.39*key+.1*fres);
    #elif K==121
      float silk=pow(max(0.,dot(r,normalize(vec3(.57,-.52,.74)))),8.);
      highlight=vec3(.044,.045,.065)*(.28+silk+.3*fres)*fill;
    #elif K==122
      float gloss=pow(max(0.,dot(r,normalize(vec3(-.26,-.53,.81)))),24.);
      highlight=vec3(.068*fres+.18*gloss+.07*windowGlow)*fill;
    #else
      light=.26*L+vec3(.55+.27*key);
    #endif
  #endif
  ${miniatureFragment}
  ${winterFragment}
  vec3 rgb=col*light+highlight+grain*speck;
  rgb=mix(rgb,1.-.15*exp(-max(rgb-.85,0.)/.15),step(.85,rgb));
  gl_FragColor=vec4(rgb,1.);
 }`;
const rooms = [];
const titles = [
  "Комната корешей",
  "Комната Валеры",
  "Комната Дамира",
  "Комната Славы",
  "Комната Сергея",
  "Закулисье",
  "Комната Кирилла",
  "Ты дома",
];
// Shared landing views for direct links and the room buttons.
const roomRoutes = {
  friends: [0, 0],
  valera: [1, 9],
  damir: [2, 15],
  slava: [3, 26],
  sergey: [4, 36],
  kirill: [6, 57],
};
const portal = $("#portal");
const monitor = createMonitor();
const standings = createStandings(
  art,
  () => {
    dirty = true;
  },
  () => stand(performance.now()),
);
const screenCenter = new T.Vector3(0.28, -21.039, 1.203);
const footballCenter = new T.Vector3(2.661, 0.75, 1.203);
let seated = null,
  footballScreen;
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
  {
    x: -2.21,
    y: -20.65,
    handleX: -2.58,
    local: [1.6, 2.95],
    direction: 1,
    approach: [35, 37],
    arrive: [36, 38],
  },
];
// Kirill branches off Damir, so passages explicitly name both rooms.
doors.forEach((door, i) => {
  door.from = i;
  door.to = i + 1;
});
const sideDoor = {
  from: 2,
  to: 6,
  x: -3.05,
  y: -13.35,
  local: [3.05, 2.16],
  direction: 1,
  approach: [58, 59],
  arrive: [57, 60],
};
const passages = [...doors, sideDoor];
const drink = makeDrink();
let drinking = null;
const bed = new T.Vector3();
let resting = null;
const shelves = {
  leaves: [-1, 1].map((side) => ({
    side,
    local: [2.562, -1.23 + side * 0.81],
  })),
  open: false,
  tween: null,
  handle: new T.Vector3(2.54, -1.23, 0.493),
  top: new T.Vector3(2.54, -1.23, 0.758),
};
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
const turtleShelfY = -5.9 + 0.9;
// Outer seat centres, in world space after rotating Damir’s room.
const kakaX = 0.31 - 1.042 * 0.74, vitoX = 0.31 + 1.042 * 0.74;
function decode(bytes, textures, index) {
  const maze = index === 5;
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
        data[i * stride + c] = packed ? a[i] : a[i] / (maze ? 2000 : 9000);
      }
    }
    geometry.setAttribute(name, new T.BufferAttribute(data, stride, packed));
  }
  attribute("position", maze ? Int32Array : Int16Array, 3, true);
  attribute("normal", Int8Array, 3, true);
  attribute("uv", Uint16Array, 2, true);
  attribute("tint", Uint8Array, 3);
  const layer = read(Uint8Array, nv);
  attribute("light", Uint8Array, 3);
  const a = read(Int32Array, nq),
    stride = read(Uint16Array, nq),
    triangles = new Uint32Array(6 * nq);
  const byName = (name) => textures[maps.indexOf(name)];
  const labels = {
    27: "expectation.jpg",
    39: "bag.png",
    44: "brews.jpg",
    45: "brews.jpg",
    49: "jersey.png",
    64: "kirill.jpg",
    65: "spaten.png",
    72: "spe.png",
    75: "sprig.png",
    76: "only.png",
    77: "myavs.png",
    92: "note.png",
    111: "kaka.jpg",
    116: "kaka.jpg",
    118: "scaletta.jpg",
    119: "scaletta.jpg",
  };
  function imageFor(k) {
    if (maze && k === 110) return byName("twig.png");
    if (maze)
      return byName(
        k === 52 ? "flock.webp" : k === 54 ? "baffle.webp" : "pile.webp",
      );
    if (k === 48) return monitor.texture;
    if (k === 117) return standings.texture;
    if (k >= 28 && k <= 30) return byName(galleries[index][k - 28] + ".jpg");
    if (k >= 10 && k <= 21) return textures[k - 10];
    return labels[k] ? byName(labels[k]) : null;
  }
  const materials = [];
  let prev = -1;
  for (let i = 0; i < nq; i++) {
    if (i) a[i] += a[i - 1];
    const j = a[i],
      m = j + stride[i],
      k = layer[j];
    if (k !== prev) {
      geometry.addGroup(i * 6, 0, materials.length);
      const glass =
        k === 68 || k === 85 || k === 98 || (maze && (k === 63 || k === 109));
      materials.push(
        new T.ShaderMaterial({
          vertexShader,
          fragmentShader: maze
            ? exterior.includes(k)
              ? streetShader
              : mazeShader
            : fragmentShader,
          defines:
            index === 6 && k === 19
              ? { K: k, KIRILL_TABLE: 1 }
              : index === 0 && k === 1
                ? { K: k, SHELF_WOOD: 1 }
                : { K: k },
          transparent: glass,
          depthWrite: !glass,
          side: maze && k >= 52 && k <= 55 ? T.FrontSide : T.DoubleSide,
          uniforms: {
            food: cat.food,
            drink: { value: drink.state },
            contact: { value: drink.contact },
            pic: { value: imageFor(k) },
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
  mesh.rotation.z = index && index !== 6 ? PI : 0;
  if (index === 6) mesh.position.copy(home);
  else if (maze) {
    mesh.position.set(seam.x, seam.y, 0);
    mesh.userData.walls = read(Float32Array, (bytes.byteLength - cursor) / 4);
  } else mesh.position.y = -5.9 * index;
  scene.add(mesh);
  if (index === 0) fairyLights(mesh, layer);
  // A room may have both a connecting door and an independent cupboard.
  // Submeshes share all vertex/index buffers with the stationary geometry.
  function extract(layers) {
    const subset = new T.BufferGeometry();
    for (const [name, attr] of Object.entries(geometry.attributes))
      subset.setAttribute(name, attr);
    subset.setIndex(geometry.index);
    geometry.groups = geometry.groups.filter(
      ({ start, count, materialIndex: i }) => {
        if (!layers.includes(materials[i].defines.K)) return true;
        subset.addGroup(start, count, i);
        return false;
      },
    );
    return subset;
  }
  function attachLeaf(moving, layers) {
    const leaf = new T.Mesh(extract(layers), materials);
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
  if (index === 0) {
    // Pick exactly the triangles displaying the football monitor's texture.
    footballScreen = new T.Mesh(extract([117]), materials);
    mesh.add(footballScreen);
    attachLeaf(shelves.leaves[0], [93, 94]);
    attachLeaf(shelves.leaves[1], [95, 96]);
    const transforms = read(Float32Array, (bytes.byteLength - cursor) / 4);
    const pairs = new T.InstancedMesh(
      extract([97, 98, 99]),
      materials,
      transforms.length / 4,
    );
    const transform = new T.Matrix4();
    for (let i = 0; i < transforms.length; i += 4) {
      transform.makeRotationZ(transforms[i + 3]);
      transform.setPosition(
        transforms[i],
        transforms[i + 1],
        transforms[i + 2],
      );
      pairs.setMatrixAt(i / 4, transform);
    }
    // Culling based on the cabinet, not the shared room-wide position buffer.
    pairs.boundingSphere = new T.Sphere(
      new T.Vector3(2.79, -1.23, 0.444),
      0.89,
    );
    pairs.raycast = () => {}; // Pick the whole shelf behind the frames.
    pairs.visible = false;
    shelves.pairs = pairs;
    mesh.add(pairs);
  }
  if (maze) {
    const night = new T.Mesh(extract(exterior), materials);
    const opening = new T.Vector3(eastWindow.x, eastWindow.y, eastWindow.z);
    night.geometry.boundingSphere = new T.Sphere(opening, 1.01);
    night.raycast = () => {};
    mesh.add(night);
  }
  if (doors[index]) attachLeaf(doors[index], [22, 23]);
  if (index === 2) {
    attachLeaf(cabinet, [37, 38]);
    attachLeaf(sideDoor, [62, 63]);
  }
  if (index === 6) {
    attachLeaf(drink.can, [65, 66, 67]);
    attachLeaf(drink.glass, [68, 69, 70]);
    scene.add(drink.jet);
  }
  return mesh;
}
const powerPhone = $("#powerPhone");
const leavePhone = $("#leavePhone");
const chase = chaseCamera();
let phone, held, playing;
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// The desk has two independent actions. Keep the power button next to the
// glass, away from the monitor's seat prompt and the movement stick.
function positionPower() {
  powerPhone.hidden = true;
  if (
    active || playing || held || crossing || seated || anim ||
    view === catView || !inReach(phone.center)
  ) return;
  const p = target.copy(phone.center).project(camera);
  if (p.z <= 0 || p.z >= 1 || Math.abs(p.x) > 1 || Math.abs(p.y) > 1) return;
  powerPhone.hidden = false;
  const w = powerPhone.offsetWidth, h = powerPhone.offsetHeight;
  const px = (1 + p.x) * innerWidth / 2, py = (1 - p.y) * innerHeight / 2;
  const left = clamp(px - w / 2, 8, innerWidth - w - 8);
  let top = py - h - 38;
  if (!portal.hidden) {
    const r = portal.getBoundingClientRect();
    if (left + w > r.left && left < r.right && top < r.bottom && top + h > r.top)
      top = r.bottom + 5;
  }
  powerPhone.style.transform = "translate(" + left + "px," +
    clamp(top, 68, navTop - h - 10) + "px)";
}

function pickUp() {
  if (playing || held || active || crossing || seated) return;
  if (!inReach(phone.center)) return go(100);
  resetControls();
  held = { from: position(), view, start: performance.now(), phase: "raise" };
  manual();
  document.body.classList.add("handset");
  powerPhone.hidden = portal.hidden = true;
  leavePhone.hidden = false;
  leavePhone.lastElementChild.textContent = "Отложить";
}

function launch() {
  if (held?.phase !== "ready") return;
  held.phase = "zoom";
  held.start = performance.now();
  canvas.style.cursor = "";
}

function phoneFrame(t) {
  const { phase, start, from } = held;
  if (phase === "ready") return;
  const zoom = phase === "zoom";
  const progress = reduced() ? 1 : clamp((t - start) / (zoom ? 520 : 690), 0, 1);
  const ease = progress * progress * (3 - 2 * progress);
  phone.place(zoom ? 1 : ease, zoom ? ease : 0, camera.aspect);
  if (!zoom) {
    setPose(interpolate(from, heldPose, ease));
    if (progress === 1) {
      phone.power(true);
      held.phase = "ready";
      canvas.setAttribute("aria-label", "Запустить игру Мявс. Нажмите на значок или Enter.");
    }
  } else {
    dirty = true;
    if (progress < 1) return;
    playing = held;
    held = null;
    phone.power(false);
    phone.place(0, 0, camera.aspect);
    document.body.classList.replace("handset", "playing");
    leavePhone.lastElementChild.textContent = "Выйти из игры";
    switchRoom(0);
    go(0, true);
    if (!reduced()) canvas.animate([{ opacity: 0.1 }, { opacity: 1 }], { duration: 250 });
  }
}

function leaveGame() {
  if (!held && !playing) return;
  if (travel) finishTravel();
  const origin = held || playing;
  resetControls();
  if (crossing) {
    crossing.door.pivot.rotation.z = crossing.door.rest;
    crossing = null;
  }
  if (resting) leaveBed();
  if (drinking) finishDrink();
  held = playing = anim = null;
  canvas.style.cursor = "";
  document.body.classList.remove("handset", "playing", "crossing");
  leavePhone.hidden = true;
  phone.power(false);
  phone.place(0, 0, camera.aspect);
  switchRoom(0);
  view = origin.view;
  setPose(view < 0 ? origin.from : pose(view));
  cat.update(0, null, false);
  catElapsed = 0;
}
powerPhone.onclick = pickUp;
leavePhone.onclick = leaveGame;

const position = () => [x, y, z, yaw, pitch, fov];
function setPose(a) {
  [x, y, z, yaw, pitch, fov] = a;
  dirty = true;
}
const tableY = () => -5.9 * active - 0.07;
function pose(i) {
  const ratio = innerWidth / innerHeight;
  if (i === catView) return cat.followPose(ratio);
  if (i === 110 || i === 111) return dogPose(i === 111, ratio);
  if (i === 107) return [mouth.x, mouth.y + 1.77, 1.5, PI, -.12, clamp(118 - ratio * 24, 76, 111)];
  if (i === 108) return flightPose(1.18, ratio < 1);
  if (i === 109) return [0,143,field.ground(0,143)+1.62,0,-.045,ratio < .86 ? 90 : 64];
  const thin = ratio < 0.86;
  const fit = (h, w) =>
    clamp((360 / PI) * Math.atan(max(h, w / ratio)), 30, 115);
  // 0–4 are views of the shared room. Views 8–12 face the entrance, collection,
  // selected shelf, return door and main room after the return trip.
  const trip = lift.trip;
  const poses = [
    thin
      ? [0.48, -2.61, 1.35, -0.084, -0.132, clamp(44.6 / ratio, 70, 103)]
      : [0.51, -2.46, 1.4, -0.19, -0.128, clamp(99 / ratio, 59, 81)],
    thin
      ? [0.005, -1.64, 1.53, 0.014, -0.74, clamp(40 / ratio, 67, 92)]
      : [0.09, -1.52, 1.32, -0.13, -0.565, 57],
    [0, thin ? -2.52 : -0.14, 1.66, 0, 0.045, fit(0.46, thin ? 0.5 : 0.91)],
    [
      -1.22,
      0.575,
      1.62,
      -PI / 2,
      0.095,
      thin ? 89 : clamp(108 / ratio, 62, 81),
    ],
    [1.26, -1.42, 1.45, PI, -0.42, thin ? 79 : 60],
    // The referee and the shared computer, including the chair.
    [-0.08, 0.75, 1.56, PI / 2, -0.06, fit(0.68, 0.47)],
    [1.39, -1.36, 1.45, PI / 2, 0, thin ? 82 : 62],
    [0.52, 0.41, 1.65, PI, -0.07, thin ? clamp(46 / ratio, 76, 110) : 50],
    [-1.54, -1.57, 1.49, PI, -0.18, thin ? 88 : 67],
    thin
      ? [0.19, -4.64, 1.49, PI - 0.064, -0.204, fit(0.79, 0.54)]
      : [-1.34, -4.15, 1.48, PI - 0.302, -0.189, fit(0.544, 0.852)],
    [
      -1.66,
      turtleShelfY + focusBay,
      focusLevel + 0.152,
      -PI / 2,
      -0.184,
      clamp((360 / PI) * Math.atan(max(0.57, 0.735 / ratio)), 59, 127),
    ],
    [-1.54, -4.33, 1.49, 0, -0.18, thin ? 88 : 67],
    [-1.51, -1.47, 1.48, 0.52, -0.08, thin ? 89 : 68],
    // Gallery wall, available by direct link.
    [1.35, -5.9, 1.58, -PI / 2, -0.1, fit(0.481, 0.547)],
    // 14–17: threshold and arrival in each direction between Valera and Damir.
    [-2.18, -7.53, 1.43, PI, -0.188, thin ? 86 : 67],
    thin
      ? [0.15, -10.59, 1.48, PI + 0.094, -0.223, fit(0.82, 0.53)]
      : [-1.32, -10.14, 1.48, PI - 0.358, -0.179, fit(0.54, 0.91)],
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
    // Both club posters, raised above the sofa on the entrance wall.
    [0.31, -11.875, 1.56, 0, -0.219, fit(0.94, 0.711)],
    // 25–28: travel between Damir and Slava in both directions.
    [-2.18, -13.43, 1.43, PI, -0.188, thin ? 86 : 67],
    thin
      ? [-1.19, -16.18, 1.49, PI - 0.57, -0.156, fit(0.82, 0.545)]
      : [-1.34, -15.97, 1.47, PI - 0.49, -0.104, fit(0.58, 1.04)],
    [-2.18, -16.07, 1.43, 0, -0.188, thin ? 86 : 67],
    [-1.86, -13.51, 1.49, 0.62, -0.155, fit(0.59, 0.514)],
    // Slava's table, record player, prints, window, and individual dishes.
    [0, -17.14, 1.41, PI, -0.823, fit(0.49, 0.62)],
    [0.26, -16.31, 1.42, 0, -0.393, fit(0.69, 0.94)],
    [
      -0.55,
      -17.7,
      1.79,
      -PI / 2,
      -0.012,
      clamp((360 / PI) * Math.atan(0.89 / ratio), 48, 132),
    ],
    [1.08, -18.275, 1.73, PI / 2, 0.055, fit(0.56, 0.81)],
    [0.235, -17.345, 1.234, PI, -0.81, fit(0.5, 0.427)],
    [-0.235, -17.345, 1.25, PI, -0.764, fit(0.5, 0.415)],
    // 35–38: last door, arrival, return door and arrival back in Slava’s room.
    [-2.18, -19.33, 1.43, PI, -0.188, thin ? 86 : 67],
    thin
      ? [-1.12, -21.99, 1.47, PI - 0.52, -0.168, fit(0.82, 0.55)]
      : [-1.33, -21.9, 1.47, PI - 0.54, -0.137, fit(0.6, 1.04)],
    [-2.18, -21.97, 1.43, 0, -0.188, thin ? 86 : 67],
    [-1.86, -19.41, 1.49, 0.62, -0.155, fit(0.59, 0.514)],
    // 39–43: still life, posters, window, workstation and seated view.
    [0, -22.94, 1.186, PI, -0.27, fit(0.41, 0.414)],
    [
      -0.96,
      -23.6,
      1.79,
      -PI / 2,
      -0.016,
      clamp((360 / PI) * Math.atan(max(0.46, 0.79 / ratio)), 44, 136),
    ],
    [1.08, -24.175, 1.73, PI / 2, 0.055, fit(0.56, 0.81)],
    [0.28, -22.35, 1.47, 0, -0.26, fit(0.62, 0.85)],
    [
      0.28,
      -21.79,
      1.203,
      0,
      0,
      clamp((360 / PI) * Math.atan(max(0.345, 0.565 / ratio)), 30, 144),
    ],
    // 44–46: apple, Paulaner and Guinness. 47: Sergey's portrait.
    [-0.006, -23.18, 1.048, PI, -0.56, fit(0.38, 0.343)],
    [-0.175, -23.15, 1.075, PI, -0.12, fit(0.51, 0.26)],
    [0.168, -23.26, 0.993, PI, -0.155, fit(0.455, 0.29)],
    [0, -25.23, 1.66, PI, 0.03, fit(0.85, 0.438)],
    // Map and vinyl, the draped jersey, then the portrait wall.
    [
      -1.575,
      -24.91,
      1.43,
      PI,
      -0.12,
      clamp((360 / PI) * Math.atan(max(0.99, 0.83 / ratio)), 55, 134),
    ],
    [-0.803, -22.47, 1.293, PI - 0.59, -0.73, fit(0.425, 0.512)],
    [
      -1.135,
      -24.06,
      1.45,
      PI,
      -0.077,
      clamp((360 / PI) * Math.atan(max(0.715, 0.76 / ratio)), 55, 134),
    ],
    // 51–55: hidden crossing, landing, tape, long hall and side passage.
    [seam.x, thin ? -23.21 : -23.84, 1.49, PI, -0.106, thin ? 89 : 63],
    [seam.x, seam.y - 0.43, 1.52, PI, -0.047, thin ? 89 : 65],
    [seam.x, seam.y - 2.65, 1.5, 0, -0.108, thin ? 88 : 63],
    [seam.x - 13.2, seam.y - 10.4, 1.52, PI, 0, thin ? 90 : 63],
    [seam.x - 11.04, seam.y - 26.94, 1.52, PI + 0.055, 0, thin ? 90 : 63],
    null, // 56 follows the cat.
    // 57–63: Kirill, both sides of the doorway, return, table, poster and AC.
    [
      home.x + 2.46,
      home.y - 2.05,
      1.49,
      thin ? -0.745 : -0.68,
      -0.155,
      thin ? fit(0.85, 0.574) : fit(0.57, 0.98),
    ],
    [-1.69, -13.35, 1.49, -PI / 2, -0.18, thin ? fit(1.0, 0.53) : 76],
    [-4.41, -13.35, 1.49, PI / 2, -0.18, thin ? fit(1.0, 0.53) : 76],
    [-1.56, -13.34, 1.48, 0.8, -0.17, thin ? 87 : 65],
    [home.x + 0.69, home.y + 0.172, 1.32, -PI / 2, -0.58, fit(0.45, 0.61)],
    [home.x - 0.72, home.y - 1.16, 1.71, PI, 0.03, fit(0.565, 0.376)],
    [home.x + 0.1, home.y + 0.23, 1.73, 0, 0.063, fit(0.46, 0.61)],
    [2.06, 1.46, 1.78, 0, 0.062, fit(0.93, 0.45)],
    // 65–69: bedside, pillow, carving, poster pair and Zenit.
    [home.x + 1.36, home.y - 0.22, 1.48, 0.04, -0.236, fit(0.71, 0.827)],
    [home.x + 2.1, home.y + 1.89, 0.946, -1.84, 0.112, thin ? 85 : 65],
    [home.x + 0.54, home.y + 0.07, 1.27, -PI / 2, -0.913, fit(0.3, 0.435)],
    [home.x, home.y - 0.92, 1.69, PI, 0.027, fit(0.565, 0.82)],
    [home.x + 0.7, home.y - 1.2, 1.72, PI, 0.025, fit(0.485, 0.451)],
    // 70–72: the fir, ornaments, and a floor-level view of Myavs's bowl.
    [-1.22, -0.41, 1.43, -2.58, -0.135, fit(0.93, 0.47)],
    [-1.36, -1.23, 1.31, -2.319, -0.043, fit(0.46, 0.395)],
    [-1.845, 1.26, 0.6, -0.368, -0.412, fit(0.401, 0.385)],
    // 73–75: both ends of the Accord, then the souvenir on Slava's table.
    [home.x + 0.708, home.y + 0.574, 0.966, -1.705, -0.181, fit(0.215, 0.322)],
    [
      home.x - 0.228,
      home.y + 1.123,
      1.04,
      PI - 0.387,
      -0.293,
      fit(0.23, 0.306),
    ],
    [0, -17.451, 1.06, PI, -1.307, fit(0.477, 0.304)],
    // The drinking animation keeps the rim centred as the glass rises.
    [home.x + 0.69, home.y + 0.068, 1.32, -PI / 2, -0.55, fit(0.425, 0.44)],
    // Knife, lower cupboard, open display, one pair at eye level.
    [0.18, 0.31, 1.19, PI, -1.026, fit(0.397, 0.5)],
    [1.35, -1.23, 1.27, PI / 2, -0.595, fit(0.56, 0.64)],
    [1.29, -1.23, 0.605, PI / 2, -0.123, fit(0.406, 0.74)],
    [2.31, -1.252, 0.53, PI / 2 + 0.16, -0.18, fit(0.3, 0.309)],
    // Valera's entrance wall, including the print above the centre cushion.
    [
      0.67,
      -5.66,
      1.52,
      0,
      -0.195,
      max(fit(1.05, 0.48), clamp(91 + 6500 / innerHeight, 97, 109)),
    ],
    [trip.x - 0.33, trip.y + 1.26, 1.52, PI + 0.072, -0.081, thin ? 104 : 96],
    [trip.x, trip.y - 1.37, 1.52, 0, -0.038, thin ? 90 : 65],
    [trip.x, trip.y + trip.end + 0.4, 1.52, 0, 0.235, thin ? 90 : 65],
    // Centre cushion, then a close view of the ink work on the face.
    [
      0.81,
      -5.44,
      1.025,
      -0.088,
      -0.218,
      max(fit(0.78, 0.537), clamp(65 + 8200 / innerHeight, 74, 90)),
    ],
    [0.74, -4.595, 1.332, -0.128, -0.136, fit(0.537, 0.43)],
    // From the passage, then against the large pane looking down.
    [
      aperture.x + (thin ? 1 : 0.86),
      aperture.y,
      aperture.z,
      -PI / 2,
      0,
      fit(1.02, 0.755),
    ],
    [
      aperture.x + eastWindow.clearance,
      aperture.y + 0.215,
      aperture.z,
      -PI / 2,
      -0.415,
      thin ? 106 : 87,
    ],
    // Sightline along the road, just to the right of the mullion.
    [
      aperture.x + eastWindow.clearance,
      aperture.y - 0.045,
      aperture.z,
      thin ? -0.365 : -0.54,
      -0.245,
      thin ? 68 : 49,
    ],
    // Inside the six recessed doorways.
    [seam.x + 13.45, seam.y + 1.45, 1.48, 0.49, -0.13, thin ? 99 : 71],
    [seam.x - 18.45, seam.y + 1.45, 1.48, -0.58, -0.085, thin ? 96 : 72],
    [seam.x + 25.45, seam.y - 7.45, 1.48, PI / 2 - 0.38, -0.105, thin ? 96 : 68],
    [seam.x + 25.45, seam.y - 15.35, 1.48, PI / 2 + 0.39, -0.17, thin ? 96 : 64],
    [seam.x + 25.45, seam.y - 28.45, 1.48, PI / 2 - 0.69, -0.118, thin ? 97 : 70],
    [seam.x + 25.45, seam.y - 41.65, 1.48, PI / 2 + 0.43, -0.15, thin ? 99 : 71],
    // 96–97: seated portrait, then head and collar.
    [kakaX - 0.18, -11.98, 1.22, 0.109, -0.246, fit(0.602, 0.375)],
    [kakaX, -10.54, 1.354, 0, -0.072, fit(0.325, 0.213)],
    // 98–99: the shared computer and the seated view.
    [1.3, 0.75, 1.47, PI / 2, -0.26, fit(0.62, 0.85)],
    [
      1.88,
      footballCenter.y,
      footballCenter.z,
      PI / 2,
      0,
      clamp((360 / PI) * Math.atan(max(0.505, 0.592 / ratio)), 30, 144),
    ],
    // 100: standing by the left side of the keyboard.
    [1.56, 1.37, 1.49, PI / 2, -0.65, fit(0.62, 0.56)],
    // Opposite sofa, close-up of the forehead protector, then the whole sofa.
    [0.87, -6.36, 1.025, PI - 0.074, -0.218, max(fit(0.78, 0.537), 75)],
    [0.93, -7.17, 1.35, PI - 0.073, -0.06, fit(0.466, 0.36)],
    [0.99, -4.88, 1.58, PI, -0.142, fit(0.635, 0.62)],
    // Both bays and the figures above the top shelf.
    [0.5, turtleShelfY, 1.39, -PI / 2, -0.054, fit(0.667, 0.446)],
    // 105–106: Vito, then the portrait looking back along his eyeline.
    [vitoX - 0.16, -11.98, 1.22, 0.059, -0.246, fit(0.602, 0.375)],
    [vitoX - 0.145, -10.54, 1.351, 0.167, -0.054, fit(0.319, 0.213)],
  ];
  // Use the aisle beside the sofa for all screen sizes when travelling on paws.
  if (playing && i === 0) return [-1.31, 0.6, 1.46, -3.08, -0.18, 70];
  if (playing && i === 9) return [-1.34, -4.15, 1.48, PI - 0.302, -0.189, 70];
  if (playing && i === 15) return [-1.52, -10.36, 1.48, PI - 0.29, -0.18, 70];
  if (playing && i === 57) return [home.x + 1.72, home.y - 0.65, 1.46, -1.35, -0.18, 70];
  return poses[i];
}
function go(i, instant = false) {
  if (crossing || seated || held) return;
  const next = pose(i);
  if (playing) {
    if (instant) {
      playing.inspect = null;
      playing.snap = true;
    } else {
      // Inspect a small item with the existing close-up camera. Moving
      // resumes at the paws, even if the close-up was above a tabletop.
      playing.inspect ??= position();
    }
  }
  moveCamera(i, next, instant);
}
function moveCamera(i, dest, instant = false) {
  view = i;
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
const slide = createSlide();
const flash = $("#doorLight");
let field, fieldPromise, waiting, travel, standingUp;

function loadField() {
  // Start loading once inside the maze. A network failure must not block
  // the rest of the game or prevent another attempt at the slide.
  fieldPromise ??= Promise.all([
    fetch("meadow.bin?v=60"),
    new T.TextureLoader().loadAsync(art("sable.jpg")).catch(() => null),
  ])
    .then(async ([response, sableMap]) => {
      if (!response.ok) throw Error("Не удалось загрузить поле");
      field = createMeadow(new Uint8Array(await response.arrayBuffer()), sableMap);
      rooms[7].add(field.root);
      return field;
    })
    .catch(error => {
      fieldPromise = null;
      throw error;
    });
  return fieldPromise;
}

function nearSlide() {
  return active === 5 && !lift.trip.upper && !lift.trip.ride &&
    hypot(x - mouth.x, y - mouth.y) < 1.83;
}

async function climb() {
  if (!nearSlide() || waiting === "load" || travel) return;
  if (mazeEnabled) meadowMusic?.prepare();
  if (!field) {
    waiting = "load";
    dirty = true;
    try {
      await loadField();
    } catch {
      waiting = "retry";
      dirty = true;
      return;
    }
    const resume = waiting === "load" && nearSlide() && nearby === slide && !modal.open;
    waiting = null;
    if (!resume) return;
  }
  resetControls();
  manual();
  runner.reset();
  travel = { phase: "enter", time: 0, from: position(), bank: 0, steady: reduced() };
  if (playing) {
    // Match the actual third-person view before moving into the flume.
    const d = camera.getWorldDirection(new T.Vector3());
    travel.from = [...camera.position.toArray(), Math.atan2(d.x, d.y), Math.asin(d.z), camera.fov];
    cat.mesh.visible = false;
  }
  document.body.classList.add("sliding");
}

function finishTravel() {
  travel = null;
  flash.style.opacity = 0;
  document.body.classList.remove("sliding");
  if (playing) {
    cat.mesh.visible = true;
    playing.snap = true;
  }
  dirty = true;
}

function throughLight() {
  resetControls();
  manual();
  document.body.classList.add("sliding");
  flash.style.opacity = 1;
  travel = { phase: "fall", time: 0, bank: 0 };
  switchRoom(0);
  if (playing) cat.mesh.visible = false;
  setPose(fallingPose(0, innerWidth < innerHeight));
}

function travelFrame(dt) {
  const portrait = innerWidth < innerHeight;
  travel.time += dt;
  const t = travel.time;
  if (travel.phase === "enter") {
    const next = slide.sample(0, portrait, travel.steady).pose;
    setPose(interpolate(travel.from, next, min(1, t / .63)));
    if (t >= .63) {
      travel.phase = "slide";
      travel.time = 0;
    }
  } else if (travel.phase === "slide") {
    // Acceleration down the first incline, then cruise to the outlet.
    const u = min(1, (11*t - 7.6*(1-Math.exp(-t))) / slide.length);
    if (active === 5 && u > .034) {
      // Both ends use the same physical tube. Move its origin together with
      // the camera while the player is surrounded by opaque walls.
      slide.moveToField();
      switchRoom(7);
      if (playing) cat.mesh.visible = false;
    }
    if (active === 7) rooms[7].visible = u > .63;
    const sample = slide.sample(u, portrait, travel.steady);
    travel.bank = sample.bank;
    setPose(sample.pose);
    if (u === 1) {
      travel.phase = "flight";
      travel.time = 0;
      syncSound();
    }
  } else if (travel.phase === "flight") {
    setPose(flightPose(t, portrait));
    if (t >= 1.18) finishTravel();
  } else {
    setPose(fallingPose(t, portrait));
    flash.style.opacity = 1 - T.MathUtils.smoothstep(t, .045, .34);
    if (t >= 1.04) finishTravel();
  }
}

function showRooms(indices) {
  cat.mesh.visible = !!playing || indices.includes(0);
  rooms.forEach((mesh, i) => (mesh.visible = indices.includes(i)));
  passages.forEach(({ pivot, from, to }) => {
    pivot.visible = indices.includes(from) || indices.includes(to);
  });
  drink.glass.pivot.visible = drink.can.pivot.visible = indices.includes(6);
  cabinet.pivot.visible = indices.includes(2);
  for (const leaf of shelves.leaves) leaf.pivot.visible = indices.includes(0);
}
const whiteBackground = new T.Color(0xffffff);
function showFloor() {
  const upper = active === 5 && lift.trip.upper;
  rooms[5].visible = active === 5 && !upper;
  scene.background = upper ? whiteBackground : null;
  // The sky is 200 m beyond the window, the opposite corridor up to 55 m away.
  camera.far = upper ? 360 : active === 5 ? 270 : active === 7 ? 1200 : 20;
  document.body.classList.toggle("upper", upper);
  document.body.classList.toggle("white", lift.trip.outside);
}
function switchRoom(index) {
  if ((active === 5 || active === 7) && index !== 7) meadowMusic?.release();
  if (active === 5) {
    runner.reset();
    lift.hide();
    upperMusic?.release();
    effects?.stop();
    mazeAudio?.stop(true);
  }
  active = index;
  if (index !== 7 && !travel) flash.style.opacity = 0;
  waiting = null;
  showRooms([index]);
  document.body.classList.toggle("meadow", index === 7);
  if (index === 7) field.reset();
  if (index === 5) {
    slide.reset();
    loadField().catch(() => {}); // Retry on interaction if preloading fails.
    renderer.compile(runner.mesh, camera, scene);
    lift.update(0, x, y);
  }
  showFloor();
  document.body.classList.toggle("backrooms", index === 5);
  $("#returnToTape").hidden = index !== 5;
  const label = index === 5 ? "Музыка Закулисья и гул ламп" : "Музыка";
  sound.setAttribute("aria-label", label);
  sound.title = label;
  document.body.classList.toggle("valera", index === 1);
  document.body.classList.toggle("damir", index === 2);
  document.body.classList.toggle("slava", index === 3);
  document.body.classList.toggle("sergey", index === 4);
  vinyl.select(
    index === 3 ? "buryatia.mp3" : index === 4 ? "svetlaya-polosa.mp3" : null,
    index === 4 ? "Noize MC · Светлая полоса" : "Гимн Республики Бурятия",
    index === 4 ? "Светлая полоса" : "Включить гимн Бурятии",
  );
  syncSound();
  for (const button of roomButtons) {
    const [roomIndex] = roomRoutes[button.dataset.room];
    button.setAttribute("aria-current", roomIndex === index);
  }
  $("h1 span").textContent = titles[index];
  canvas.setAttribute(
    "aria-label",
    titles[index] + ". Потяните, чтобы осмотреться.",
  );
}
function handleFor(door) {
  if (door === sideDoor)
    return new T.Vector3(
      door.x + (active === 2 ? 0.155 : -0.155),
      door.y + 0.466,
      1.15,
    );
  return new T.Vector3(
    door.handleX,
    door.y + (active === door.from ? 0.155 : -0.155),
    1.15,
  );
}
function nearCabinet() {
  return active === 2 && inReach(cabinet.handle) && y > -13.99;
}
// Use the nearest part of the mattress so both the foot and side work.
function nearBed() {
  const dx = x - home.x,
    dy = y - home.y;
  // Anchor the button farther onto the quilt so it stays in sight up close.
  bed.set(home.x + clamp(dx, 1, 2.23), home.y + 2.13, 0.72);
  return (
    !anim &&
    hypot(dx - clamp(dx, 0.25, 2.58), dy - clamp(dy, 1.44, 2.79)) <= 1.69
  );
}
function toggleBed() {
  if (resting) {
    if (resting.rising) return;
    resetControls();
    resting.rising = true;
    const { fromView, from } = resting;
    moveCamera(fromView, fromView < 0 ? from : pose(fromView));
    return;
  }
  if (!nearBed()) return go(65);
  resetControls();
  resting = { fromView: view, from: position(), rising: false };
  document.body.classList.add("resting");
  go(66);
}
function leaveBed() {
  resting = null;
  document.body.classList.remove("resting");
  resetControls();
}
function positionPortal() {
  nearby = null;
  portal.hidden = true;
  if (travel || crossing || seated || drinking || anim || held || lift.trip.ride) return;
  const canFeed = active === 0 && cat.food.value === 0 && inReach(bowl);
  if (view === catView && !canFeed) return;
  if (resting) {
    nearby = bed;
    portal.lastElementChild.textContent = "Встать";
    portal.hidden = false;
    const top = navTop - portal.offsetHeight - 16;
    portal.style.transform = `translate(${(innerWidth - portal.offsetWidth) / 2}px,${top}px)`;
    return;
  }
  let handle, caption;
  // At the corner in Damir's room two handles can be in reach. Use the
  // visible action closest to the sightline, including the cabinet.
  let score = Infinity;
  function candidate(action, point, text) {
    const p = point.clone().project(camera);
    if (p.z <= 0 || p.z >= 1 || Math.abs(p.x) > 1 || Math.abs(p.y) > 1) return;
    const distance = hypot(p.x, p.y);
    if (distance >= score) return;
    score = distance;
    nearby = action;
    handle = point;
    caption = text;
  }
  if (nearSlide()) {
    const text = waiting === "load" ? "Загрузка…" : waiting === "retry" ? "Повторить" : "залезть";
    const p = mouth.clone().project(camera);
    const facing = (mouth.x-x)*sin(yaw)+(mouth.y-y)*cos(yaw);
    if (p.z > 0 && p.z < 1 && facing > 0 && (Math.abs(p.x)<1.45 || Math.abs(mouth.x-x)<.78)) {
      p.set(clamp(p.x,-.74,.74),clamp(p.y,-.47,.5),.5).unproject(camera);
      candidate(slide, p, text);
    }
  } else waiting = null;
  if (active === 5 && lift.trip.callable && inReach(lift.button)) {
    candidate(lift, lift.button, "Вызвать");
    // Seen straight on, the switch can be just past the right edge of
    // a narrow phone. Keep its prompt within reach at the edge of view.
    if (!nearby && cos(yaw) < -0.5) {
      const p = lift.button.clone().project(camera);
      p.set(clamp(p.x, -0.74, 0.74), clamp(p.y, -0.47, 0.5), 0.5).unproject(
        camera,
      );
      candidate(lift, p, "Вызвать");
    }
  }
  if (canFeed) candidate(bowl, bowl, "Насыпать корм");
  if (active === 6 && nearBed()) candidate(bed, bed, "Лечь");
  if (active === 6 && view !== 73 && view !== 74 && inReach(drink.handle))
    candidate(drink, drink.handle, "Выпить");
  if (!playing && active === 0 && inReach(footballCenter))
    candidate(standings, footballCenter, "Сесть");
  if (!playing && active === 4 && inReach(screenCenter))
    candidate(monitor, screenCenter, "Сесть");
  if (
    !active &&
    !shelves.tween &&
    inReach(shelves.handle) &&
    (pitch < -0.26 || z < 1)
  )
    candidate(
      shelves,
      shelves.open && z < 1 ? shelves.top : shelves.handle,
      shelves.open ? "Закрыть" : "Открыть",
    );
  if (nearCabinet() && !cabinet.tween)
    candidate(
      cabinet,
      cabinet.open ? target.set(-0.62, -14.12, 1.565) : cabinet.handle,
      cabinet.open ? "Закрыть шкаф" : "Открыть шкаф",
    );
  for (const door of passages) {
    if (active !== door.from && active !== door.to) continue;
    const point = handleFor(door);
    if (playing && !playing.inspect) point.z = 0.67;
    if (inReach(point))
      candidate(
        door,
        point,
        titles[active === door.from ? door.to : door.from],
      );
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
  // Keep the entire fantasy wordmark clear while the chair is empty.
  const atDesk = nearby === standings;
  portal.classList.toggle("by-desk", atDesk);
  const top = clamp(
    atDesk ? sy + 0.12 * innerHeight : sy - 68,
    66,
    navTop - portal.offsetHeight - 12,
  );
  portal.style.transform = `translate(${left}px,${top}px)`;
  portal.style.setProperty("--hx", sx - left + "px");
  portal.style.setProperty("--hy", sy - top + "px");
}
function toggleCabinet() {
  if (cabinet.tween || crossing) return;
  if (!nearCabinet()) return go(18);
  if (!cabinet.open && (Math.abs(x + 0.62) > 0.27 || y < -13.13)) go(18);
  swing(cabinet);
}
function toggleShelves() {
  if (shelves.tween || crossing || active) return;
  if (!inReach(shelves.handle)) return go(shelves.open ? 79 : 78);
  go(shelves.open ? 78 : 79);
  swing(shelves);
}
function swing(unit) {
  unit.open = !unit.open;
  unit.tween = {
    start: performance.now(),
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 680,
  };
  dirty = true;
}
function positionShelves(amount) {
  for (const leaf of shelves.leaves)
    leaf.pivot.rotation.z = -leaf.side * 1.57 * amount;
  shelves.pairs.visible = amount > 0;
}
function updateCabinet(unit, t) {
  const { start, duration } = unit.tween;
  const progress = duration ? clamp((t - start) / duration, 0, 1) : 1;
  const eased = progress * progress * (3 - 2 * progress);
  const amount = unit.open ? eased : 1 - eased;
  if (unit === shelves) positionShelves(amount);
  else unit.pivot.rotation.z = unit.rest + 1.94 * amount;
  if (progress === 1) unit.tween = null;
  dirty = true;
}
function useDoor(door) {
  if (travel || crossing || seated || drinking || held || !door) return;
  if (door === slide) return climb();
  if (door === lift) {
    if (active === 5 && lift.trip.callable && inReach(lift.button)) {
      lift.trip.call();
      if (mazeEnabled) {
        upperMusic?.prepare();
        effects?.call();
      }
      dirty = true;
    }
    return;
  }
  if (door === bowl) {
    if (active === 0 && inReach(bowl)) cat.refill();
    return;
  }
  if (door === bed) return toggleBed();
  if (door === drink) return startDrink();
  if (door === monitor || door === standings) return sit();
  if (door === cabinet) return toggleCabinet();
  if (door === shelves) return toggleShelves();
  const entering = door.from === active;
  const approach = door.approach[entering ? 0 : 1];
  if (playing?.inspect) manual();
  if (!inReach(handleFor(door))) return go(approach, !!playing);
  resetControls();
  manual();
  crossing = {
    start: performance.now(),
    from: position(),
    entering,
    door,
    approach,
    nextRoom: rooms[entering ? door.to : door.from],
    to: entering ? door.to : door.from,
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2250,
  };
  showRooms([active, crossing.to]);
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
  const through =
    door === sideDoor
      ? [
          door.x + (entering ? -1.32 : 0.78),
          door.y,
          1.49,
          entering ? -PI / 2 : PI / 2,
          -0.06,
          approach[5],
        ]
      : [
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
  if (playing?.inspect && !resting && !drinking) {
    setPose(playing.inspect);
    playing.inspect = null;
    playing.snap = true;
  }
  anim = null;
  view = -1;
  dirty = true;
}
function resetControls() {
  keys.clear();
  touchX = touchY = 0;
  stick.lastElementChild.style.transform = "";
  drag = null;
  tapped = false;
}
for (const button of roomButtons) {
  const [index, landing] = roomRoutes[button.dataset.room];
  button.onclick = () => {
    if (!room || travel || active === 7 || held || crossing || seated || modal.open || reader.open) return;
    resetControls();
    if (resting) leaveBed();
    if (drinking) finishDrink();
    if (active !== index) switchRoom(index);
    go(landing, true);
  };
}
function resize() {
  navTop = roomNav.offsetTop;
  let aspect = innerWidth / innerHeight;
  camera.aspect = aspect;
  renderer.setPixelRatio(
    min(devicePixelRatio, 2, Math.sqrt(2450000 / (innerWidth * innerHeight))),
  );
  renderer.setSize(innerWidth, innerHeight, false);
  if (held?.phase === "ready") phone.place(1, 0, aspect);
  if (!playing && view >= 0 && !(resting && anim)) go(view, true);
  if (seated && seated.fromView >= 0) seated.from = pose(seated.fromView);
  if (seated && seated.signal !== null && seated.stand === null)
    setPose(pose(seated.seat));
  dirty = true;
}
const keys = new Set();
let touchX = 0,
  touchY = 0;
function slip(to) {
  switchRoom(to);
  y = seam.y + (to === 5 ? -0.28 : 0.28);
  fov = clamp(
    fov,
    innerWidth < innerHeight ? 80 : 60,
    innerWidth < innerHeight ? 98 : 78,
  );
  const previousPitch = pitch;
  pitch = clamp(pitch, -0.25, 0.25);
  if (drag) drag.pitch += pitch - previousPitch;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    $(".shade").animate(
      [{ backgroundColor: "#201705bb" }, { backgroundColor: "transparent" }],
      { duration: 245, easing: "ease-out" },
    );
}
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
  const speed =
    (dt * (active === 5 ? lift.trip.speed(y) : active === 7 ? fieldSpeed(y) : 1.65)) /
    max(1, hypot(right, front));
  const dx = speed * (right * cos(yaw) + front * sin(yaw));
  const dy = speed * (front * cos(yaw) - right * sin(yaw));
  if (active === 7) {
    // The first step after a close-up restores both eye level and the walking lens.
    const height = z - field.ground(x, y);
    if (!playing && height < 1.61 && !standingUp)
      standingUp = { height, fov, time: reduced() ? .4 : 0 };
    [x, y] = field.move(x, y, dx, dy, field.open);
    z = field.ground(x, y) + 1.62;
    if (Math.abs(x) < .66 && y >= threshold - .18 && field.open > .93) throughLight();
    return;
  }
  if (active === 5) {
    [x, y] = lift.move(x, y, dx, dy, rooms[5].userData.walls);
    if (
      !lift.trip.upper &&
      Math.abs(x - seam.x) <= seam.half &&
      y >= seam.y - 0.095
    ) slip(4);
    z += (1.52 - z) * dt * 4;
    return;
  }
  if (active === 6) {
    let px = clamp(x + dx - home.x, -2.46, 2.6);
    let py = clamp(
      y + dy - home.y,
      px < -1.78 ? -1.64 : -2.47,
      px < -1.78 ? 1.69 : 2.41,
    );
    // Slide along the bed without stepping onto the duvet or headboard.
    if (px > 0.025 && py > 1.25) {
      if (x - home.x <= 0.025) px = 0.025;
      else py = 1.25;
    }
    const distance = hypot(px, py - 0.07);
    const factor = max(1, 0.94 / max(0.001, distance));
    x = home.x + factor * px;
    y = home.y + 0.07 + factor * (py - 0.07);
    z += (1.46 - z) * dt * 4;
    return;
  }
  if (active) {
    const oldX = x;
    x = clamp(x + dx, -2.61, 2.5);
    const origin = -active * 5.9;
    let back = x > 1.82 ? -1.86 : x < -1.68 || x > 0.61 ? -2.47 : -1.89;
    if (active === 1) back = -2.47;
    if (active === 2) {
      back = x > 1.82 ? -1.86 : x < -0.09 && x > -1.46 ? -1.56 : -2.47;
      // Leave space for the swinging door on the right of the cabinet.
      if ((cabinet.open || cabinet.tween) && x < -0.83 && x > -1.49)
        back = -1.42;
    }
    if (active === 3) back = x > 1.82 ? -1.86 : -2.47;
    if (active === 4) back = x > 1.82 ? -1.86 : x < -0.52 ? -2.02 : -2.47;
    if (active === 4) {
      if (y < origin - 2.47)
        x = clamp(x, seam.x - seam.half, seam.x + seam.half);
      if (Math.abs(x - seam.x) <= seam.half) back = -2.95;
    }
    const player = active === 3 && x > -0.9 && x < 1.45;
    y = clamp(
      y + dy,
      origin + back,
      origin + (x > 1.82 ? 1.74 : player ? 1.97 : 2.35),
    );
    if (active === 1) {
      // Keep the aisle at each end of the display case accessible.
      if (x < -2.06 && Math.abs(y - turtleShelfY) < 1.1) {
        if (oldX >= -2.06) x = -2.06;
        else y = turtleShelfY + Math.sign(y - turtleShelfY) * 1.1;
      }
      // Slide around each sofa and the one foot resting on the floor.
      for (const [cx, side] of [[0.67, 1], [0.99, -1]]) {
        for (const [center, half, front] of [
          [cx, 1.46, 1.66],
          [cx - side * 0.23, 0.28, 1.36],
        ]) {
          if (Math.abs(x - center) < half && side * (y - origin) > front) {
            if (Math.abs(oldX - center) >= half)
              x = center + Math.sign(oldX - center) * half;
            else y = origin + side * front;
          }
        }
      }
    }
    if (active === 2) {
      // Keep the passage to Valera and the space between the shoes open.
      for (const [center, halfWidth, front] of [
        [0.31, 1.52, 1.66],
        [kakaX, 0.47, 1.25],
        [vitoX, 0.47, 1.22],
      ]) {
        if (Math.abs(x - center) < halfWidth && y > origin + front) {
          if (Math.abs(oldX - center) >= halfWidth)
            x = center + Math.sign(oldX - center) * halfWidth;
          else y = origin + front;
        }
      }
    }
    if (active === 4) {
      if (y <= seam.y + 0.095) return slip(5);
      if (
        ctx &&
        mazeEnabled &&
        dy < 0 &&
        y < seam.y + 1.8 &&
        Math.abs(x - seam.x) < 1
      )
        labyrinthAudio().prepare();
      // Slide alongside the desk and chair instead of walking through them.
      for (const [halfWidth, front] of [
        [1.21, -21.77],
        [0.44, -22.32],
      ]) {
        if (Math.abs(x - 0.28) < halfWidth && y > front) {
          if (Math.abs(oldX - 0.28) >= halfWidth)
            x = 0.28 + Math.sign(oldX - 0.28) * halfWidth;
          else y = front;
        }
      }
    }
    const dist = hypot(x, y - tableY());
    if (dist < 0.94) {
      x *= 0.94 / max(dist, 0.0001);
      y = tableY() + (dist ? ((y - tableY()) * 0.94) / dist : 0.94);
    }
    z += (1.46 - z) * dt * 4;
    return;
  }
  const oldX = x,
    oldY = y;
  x = clamp(x + dx, -2.5, 2.32);
  y = clamp(y + dy, x < -0.76 ? -2.35 : x < 0.68 ? -2.59 : -2.06, 1.68);
  // Slide along the east-wall desk and the back of its chair.
  for (const [halfWidth, front] of [[1.24, 1.93], [0.48, 1.3]]) {
    if (x > front && Math.abs(y - footballCenter.y) < halfWidth) {
      if (Math.abs(oldY - footballCenter.y) >= halfWidth)
        y = footballCenter.y + Math.sign(oldY - footballCenter.y) * halfWidth;
      else x = front;
    }
  }
  if ((shelves.open || shelves.tween) && x > 1.62) {
    for (const leaf of shelves.leaves) {
      const centre = leaf.local[1];
      if (Math.abs(y - centre) < 0.16) {
        if (oldX <= 1.62) x = 1.62;
        else y = centre + (oldY < centre ? -0.16 : 0.16);
      }
    }
  }
  // Leave the doorway clear and slide around the widest boughs.
  const treeDistance = hypot(x + 2.244, y + 2.05);
  if (treeDistance < 0.714) {
    x = -2.244 + ((x + 2.244) * 0.714) / treeDistance;
    y = -2.05 + ((y + 2.05) * 0.714) / treeDistance;
  }
  const dist = hypot(x, y + 0.48);
  if (dist < 0.9) {
    x *= 0.9 / dist;
    y = ((y + 0.48) * 0.9) / dist - 0.48;
  }
  z += (1.46 - z) * dt * 4;
}
const target = new T.Vector3();
// Keep the control below the actual disc, also reachable on small screens.
const disc = new T.Vector3(1.2884, -2.5834, 0.792);
const noizeDisc = new T.Vector3(-1.5282, -26.1834, 0.792);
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
  const y = min(top + 26, navTop - read.offsetHeight - 16);
  read.style.transform = `translate(${u}px,${y}px)`;
}
function takeBook(page = 0) {
  if (!inReach(book) || reader.open) return;
  keys.clear();
  touchX = touchY = 0;
  const cover = room.material.find((m) => m.defines.K === 9);
  cover.visible = false;
  renderer.render(scene, camera);
  openBook(() => {
    cover.visible = true;
    dirty = true;
  }, page);
}
read.onclick = () => takeBook();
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
  const maxTop = navTop - button.offsetHeight - 12;
  const w = top + 32 <= maxTop ? top + 32 : min(top - 66, maxTop);
  button.style.transform = "translate(" + u + "px," + w + "px)";
  vinyl.prepare();
}
let glow;
function draw() {
  slide.root.visible = (active === 5 && !lift.trip.upper) ||
    travel?.phase === "slide" || (travel?.phase === "flight" && y < .25);
  if (playing && !playing.inspect && !drinking && !travel) {
    chase(camera, position(), rooms[active], active === 5 ? lift.trip : null, crossing, playing.dt, active === 7 ? field : null);
  } else {
    camera.position.set(x, y, z);
    camera.lookAt(
      x + sin(yaw) * cos(pitch),
      y + cos(yaw) * cos(pitch),
      z + sin(pitch),
    );
    camera.fov = fov;
    if (travel?.bank) camera.rotateZ(travel.bank);
  }
  if (active === 5 && lift.trip.outside) {
    // Retain a line of sight to the doorway even after a very long walk.
    camera.far = Math.max(
      360,
      Math.hypot(x - lift.trip.x, y - lift.trip.y - lift.trip.end) + 55,
    );
  }
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
  if (rooms[5].visible) {
    const distance = camera.position.distanceTo(aperture);
    // Skip the extra pass when looking away from the aperture.
    if (distance < 4.5 && sin(yaw) < 0.45) {
      glow ??= makeGlow();
      glow(renderer, distance, 1 - T.MathUtils.smoothstep(sin(yaw), 0, 0.45));
    }
  }
  if (
    seated?.computer === monitor &&
    seated.signal !== null &&
    seated.stand === null
  ) {
    // Sergey's timed video uses a square-on canvas over its stationary screen.
    const corner = target.copy(screenCenter);
    corner.x -= 0.405;
    corner.z += 0.455625 / 2;
    corner.project(camera);
    monitor.panel.style.width = -corner.x * innerWidth + "px";
    monitor.panel.style.height = corner.y * innerHeight + "px";
    if (!monitor.panel.isConnected) document.body.append(monitor.panel);
  }
  dirty = false;
  positionPortal();
  positionPower();
  if ((active === 3 || active === 4) && !crossing && !seated && portal.hidden) {
    read.hidden = pin.hidden = true;
    positionVinyl(active === 4 ? noizeDisc : anthemDisc);
    return;
  }
  if (travel || active || crossing || held || seated || view === catView || !portal.hidden) {
    read.hidden = pin.hidden = $("#vinyl").hidden = true;
    near = false;
    return;
  }
  positionVinyl(disc);
  positionBook();
  near = hypot(x - 0.182, y + 0.834) < 1.17;
  if (!near || anim || view >= 2 || !read.hidden || !$("#vinyl").hidden) {
    pin.hidden = true;
    return;
  }
  const p = target.set(0.182, -0.834, 0.831).project(camera);
  const u = (innerWidth * (1 + p.x)) / 2,
    w = (innerHeight * (1 - p.y)) / 2;
  const valid = u > 16 && u < innerWidth - 16 && w > 76 && w < innerHeight - 65;
  const fallback = u > 0 && u < innerWidth && w >= innerHeight - 65;
  pin.hidden = p.z >= 1 || p.z <= 0 || (!valid && !fallback);
  if (!pin.hidden) {
    const px = clamp(u, 25, innerWidth - pin.offsetWidth);
    const py = min(w - pin.offsetHeight / 2, navTop - pin.offsetHeight - 12);
    pin.style.transform = `translate(${px - 12}px,${py}px)`;
  }
}
function startDrink() {
  if (drinking || active !== 6 || !inReach(drink.handle)) return;
  resetControls();
  drinking = { start: performance.now(), from: position(), fromView: view };
  manual();
  document.body.classList.add("drinking");
}
function finishDrink() {
  drink.update(0);
  view = drinking.fromView;
  setPose(view >= 0 ? pose(view) : drinking.from);
  drinking = null;
  document.body.classList.remove("drinking");
  resetControls();
}
function drinkFrame(now) {
  const t = max(0, (now - drinking.start) / 1000);
  if (t >= 9.86) return finishDrink();
  const close = pose(76);
  const pour =
    T.MathUtils.smoothstep(t, 4.36, 5.11) -
    T.MathUtils.smoothstep(t, 8.35, 9.12);
  close[0] += 0.074 * pour;
  close[1] -= 0.028 * pour;
  close[4] += 0.086 * pour;
  close[5] += 7 * pour;
  const zoom =
    T.MathUtils.smoothstep(t, 0, 0.65) - T.MathUtils.smoothstep(t, 9.17, 9.86);
  setPose(interpolate(drinking.from, close, zoom));
  drink.update(t);
}
function sit() {
  if (playing || held || (active !== 4 && active !== 0) || seated || crossing) return;
  const football = active === 0;
  const center = football ? footballCenter : screenCenter;
  if (!inReach(center)) return go(football ? 98 : 42);
  resetControls();
  const fromView = view;
  manual();
  document.body.classList.add("seated");
  $("#vinyl").hidden = true;
  portal.hidden = true;
  seated = {
    computer: football ? standings : monitor,
    seat: football ? 99 : 43,
    fromView,
    from: position(),
    start: performance.now(),
    move: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 780,
    signal: null,
    last: -100,
    stand: null,
  };
}
function stand(t) {
  seated.computer.panel.remove();
  seated.computer.draw();
  canvas.style.cursor = "";
  seated.stand = t;
  seated.exitFrom = position();
  canvas.setAttribute(
    "aria-label",
    titles[active] + ". Потяните, чтобы осмотреться.",
  );
}
function computerFrame(t) {
  const s = seated;
  if (s.stand !== null) {
    const f = s.move ? clamp((t - s.stand) / s.move, 0, 1) : 1;
    setPose(interpolate(s.exitFrom, s.from, f));
    if (f === 1) {
      view = s.fromView;
      seated = null;
      document.body.classList.remove("seated");
    }
    return;
  }
  if (t - s.start < s.move) {
    const f = clamp((t - s.start) / s.move, 0, 1);
    const next = interpolate(s.from, pose(s.seat), f);
    // Keep eyes above the chair back until the seat is reached.
    next[2] = max(next[2], 1.22 + 0.12 * Math.sin(PI * f) - 0.017 * f);
    setPose(next);
    return;
  }
  if (s.signal === null) {
    setPose(pose(s.seat));
    s.signal = t;
    if (s.computer === standings) {
      standings.draw(false);
      document.body.append(standings.panel);
      canvas.style.cursor = "default";
    }
  }
  if (s.computer === standings) return;
  const elapsed = t - s.signal;
  if (elapsed >= signalDuration) return stand(t);
  // Keep the 100% frame visible even when the previous frame took longer
  // than the hold at the end of the scan.
  if (s.last < scanTime && elapsed >= scanTime) s.signal = t - scanTime;
  const time = t - s.signal;
  if (time - s.last < 1000 / 60 - 1 && time !== scanTime && !dirty) return;
  s.last = time;
  monitor.draw(time);
  const description = monitor.description(time);
  if (canvas.getAttribute("aria-label") !== description)
    canvas.setAttribute("aria-label", description);
}
function liftFrame(dt) {
  const trip = lift.trip;
  const soundBefore = trip.sound,
    wasUpper = trip.upper,
    wasOutside = trip.outside,
    moving = !!trip.ride;
  const changing =
    trip.calling || moving || (trip.upper && trip.exited && trip.wave < 9);
  const ride = trip.tick(
    dt,
    position(),
    innerWidth < innerHeight,
    lift.pace(x, y),
  );
  if (ride) {
    if (!moving) {
      runner.reset();
      if (mazeEnabled && !trip.ride.down) upperMusic?.prepare();
      resetControls();
      manual();
      if (mazeEnabled) effects?.ride();
    }
    setPose(ride);
  }
  if (trip.encounter && y > trip.y + trip.end - 35) {
    // Gently lift the view as the silhouette resolves, leaving the player
    // free to look around as the giant circles.
    if (
      !drag &&
      pitch < 0.22 &&
      trip.outside &&
      trip.encounter < 3.6 &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      pitch += Math.min(0.22 - pitch, 0.092 * dt);
    dirty = true;
  }
  if (wasUpper !== trip.upper || wasOutside !== trip.outside) showFloor();
  if (soundBefore !== trip.sound) syncSound();
  if (changing || dirty) {
    lift.update(dt, x, y);
    dirty = true;
  }
}
function frame(t) {
  const elapsed = clamp((t - lastTime) / 1000, 0, 0.1);
  const dt = min(elapsed, 0.05);
  lastTime = t;
  if (!modal.open && !reader.open) {
    if (active === 0 && !playing && !held && !crossing) {
      // Cap idle redraws to 30 fps, and leave the room GPU-idle off camera.
      catElapsed += elapsed;
      if (catElapsed >= 1 / 30 - 0.001 || anim || dirty) {
        const tracking = view === catView;
        if (cat.update(catElapsed, camera, tracking)) dirty = true;
        catElapsed = 0;
        if (tracking) {
          if (anim) anim.dest = pose(catView);
          else setPose(pose(catView));
        }
      }
    }
    if (cabinet.tween) updateCabinet(cabinet, t);
    if (shelves.tween) updateCabinet(shelves, t);
    if (travel) travelFrame(elapsed);
    else if (held) phoneFrame(t);
    else if (drinking) drinkFrame(t);
    else if (seated) computerFrame(t);
    else if (crossing) traverse(t);
    else if (anim) {
      const { from, dest, duration } = anim;
      const f = clamp((t - anim.t) / duration, 0, 1);
      const next = interpolate(from, dest, f);
      if (active === 0 && min(from[2], dest[2]) < 0.8) {
        const clearance = clamp(
          (1.26 - hypot(next[0], next[1] + 0.48)) / 0.41,
          0,
          1,
        );
        next[2] = max(next[2], 0.48 + 0.63 * clearance);
      }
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
      if (f === 1) {
        anim = null;
        if (resting?.rising) {
          leaveBed();
          if (playing?.inspect) manual();
        }
      }
    }
    if (!travel && !held && !crossing && !seated && !drinking && !resting && !lift.trip.ride)
      walk(dt);
    if (standingUp) {
      if (active !== 7 || travel || view !== -1) standingUp = null;
      else {
        standingUp.time += elapsed;
        const t = T.MathUtils.smoothstep(standingUp.time, 0, .4);
        z = field.ground(x, y) + T.MathUtils.lerp(standingUp.height, 1.62, t);
        fov = T.MathUtils.lerp(standingUp.fov, innerWidth < innerHeight ? 90 : 68, t);
        if (t === 1) standingUp = null;
      }
    }
    if (active === 7 && rooms[7].visible) {
      field.update(elapsed, x, y);
      if (!travel) flash.style.opacity = Math.abs(x) < .8 && field.open > .93
        ? T.MathUtils.smoothstep(y, threshold - .95, threshold - .17) : 0;
      dirty = true;
    }
    if (active === 5 && !travel) {
      liftFrame(elapsed);
      if (
        !lift.trip.upper &&
        !lift.trip.ride &&
        (dirty || runner.mesh.visible)
      ) {
        if (runner.update(t / 1000, position(), camera.aspect)) dirty = true;
      }
    }
    if (playing && !travel) {
      catElapsed += elapsed;
      if (dirty || catElapsed >= 1 / 30 - 0.001) {
        const [px, py, , heading] = playing.inspect ?? drinking?.from ?? position();
        playing.dt = playing.snap ? 0 : catElapsed;
        cat.drive(playing.dt, px, py, heading, rooms[active].userData.rug, !!lift.trip.ride);
        if (active === 7) cat.mesh.position.z = field.ground(px, py);
        playing.snap = false;
        catElapsed = 0;
        dirty = true;
      }
    }
    if (dirty) draw();
  }
  requestAnimationFrame(frame);
}
// Use the very same UV-mapped Blender panel in the zoom dialog. A flat
// orthographic pass leaves the original portrait and navigation icon intact.
let kirillPreview;
function portraitView() {
  if (kirillPreview) return kirillPreview;
  const slot = room.material.findIndex((m) => m.defines.K === 64);
  const map = room.material[slot].uniforms.pic.value;
  const material = new T.MeshBasicMaterial({ map, side: T.DoubleSide });
  const print = new T.Mesh(room.geometry, []);
  print.material[slot] = material;
  // Readback begins at the bottom of the framebuffer.
  const eye = new T.OrthographicCamera(-0.2235, 0.2235, -0.67, 0.67, 0.01, 1);
  eye.up.set(0, 0, 1);
  eye.position.set(2.06, 2.4, 1.69);
  eye.lookAt(2.06, 2.839, 1.69);
  const height = Math.min(
    map.image.height,
    renderer.capabilities.maxTextureSize,
  );
  const width = Math.round(height / 3);
  const buffer = new T.WebGLRenderTarget(width, height, { depthBuffer: false });
  const result = document.createElement("canvas");
  result.width = width;
  result.height = height;
  const data = new Uint8Array(width * height * 4);
  try {
    renderer.setRenderTarget(buffer);
    renderer.render(print, eye);
    renderer.readRenderTargetPixels(buffer, 0, 0, width, height, data);
  } finally {
    renderer.setRenderTarget(null);
    material.dispose();
    buffer.dispose();
  }
  result
    .getContext("2d")
    .putImageData(
      new ImageData(new Uint8ClampedArray(data.buffer), width, height),
      0,
      0,
    );
  kirillPreview = result.toDataURL("image/jpeg", 0.98);
  return kirillPreview;
}

function show(type, id) {
  keys.clear();
  if (active === 5 && runner.mesh.visible) {
    runner.reset();
    draw();
  }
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
    img.src = type === "kirill" ? portraitView() : art(type + ".jpg");
    img.alt = {
      receipt: "Чек из паба Моллис",
      travel: "Карта путешествий Сергея",
      kirill: "Портрет Кирилла",
      kuroko: "Баскетбол Куроко",
      loko: "Локомотив Москва",
      noize: "Noize MC • Светлая полоса",
      "naruto-event": "Наруто • Афиша по мотивам 全忍集結 4",
      titan: "Атака титанов • Финальный сезон",
      rubin: "Рубин Казань",
      spartak: "Спартак Москва",
      rice: "Арсенал • IT’S NOT DONE. — Деклан Райс. Arsenal FC, 2026 Premier League Champions",
      city: "Манчестер Сити",
      expectation: "После окончания СВО • ожидание и реальность",
      zenit: "Зенит",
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
$("#returnToTape").onclick = () => {
  if (active !== 5) return;
  modal.close();
  keys.clear();
  touchX = touchY = 0;
  if (lift.trip.upper || lift.trip.ride) switchRoom(5);
  runner.reset();
  go(53, true);
};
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
function aimRay(a, b) {
  ray.setFromCamera(
    { x: (2 * a) / innerWidth - 1, y: 1 - (2 * b) / innerHeight },
    camera,
  );
}
function monitorUV(event) {
  aimRay(event.clientX, event.clientY);
  return ray.intersectObject(footballScreen, false)[0]?.uv;
}
function pick(a, b) {
  if (travel || resting || seated || drinking || crossing) return;
  aimRay(a, b);
  if (active === 7) {
    if (!playing && !anim && hypot(x - dog.x, y - dog.y) < 5.3 &&
        ray.intersectObject(field.pet.getObjectByName("dog_coat")).length)
      go(view === 110 ? 111 : 110);
    return;
  }
  if (active === 5) {
    if (nearSlide() && ray.ray.distanceToPoint(mouth) < .85) return climb();
    if (ray.ray.distanceToPoint(lift.button) < 0.12) useDoor(lift);
    return;
  }
  const hit = ray.intersectObjects(
    scene.children.filter((m) => m.visible),
    true,
  )[0];
  if (!hit) return;
  if (hit.object === cat.mesh) {
    if (!playing) go(view === catView ? 0 : catView);
    return;
  }
  if (hit.object.parent === phone.group ||
      (!active && hit.point.distanceTo(phone.center) < 0.115)) return pickUp();
  const k = hit.object.material[hit.face.materialIndex].defines.K;
  if (k === 11) return; // Window scenery stays behind the glass in every room.
  if (k === 64) return show("kirill");
  if (k === 62 || k === 63) return useDoor(sideDoor);
  if (k === 22 || k === 23)
    return useDoor(doors.find((d) => d.pivot === hit.object.parent));
  if (active) {
    if (active === 1 && k >= 100 && k <= 104) {
      if (hit.point.y < -5.9)
        return go(view === 101 ? 102 : view === 102 ? 103 : 101);
      return go(view === 85 ? 86 : view === 86 ? 81 : 85);
    }
    if (active === 2 && k >= 118 && k <= 123)
      return go(view === 105 ? 106 : view === 106 ? 24 : 105);
    if (active === 2 && k >= 111 && k <= 116)
      return go(view === 96 ? 97 : view === 97 ? 24 : 96);
    if (k === 27) return show("expectation");
    if (k >= 28 && k <= 30) return show(galleries[active][k - 28]);
    if (k === 10) return show("person", active - 1);
    if (active === 6) {
      if (k >= 84 && k <= 89)
        return go(view === 73 ? 74 : view === 74 ? 61 : 73);
      const local = hit.point.clone().sub(home);
      if (
        k === 73 ||
        (local.x > 0.21 &&
          local.x < 2.71 &&
          local.y > 1.39 &&
          local.y < 2.83 &&
          local.z > 0.035 &&
          local.z < 1.38)
      )
        return toggleBed();
      if (
        k === 19 &&
        inReach(drink.handle) &&
        local.x > 0.11 &&
        local.x < 0.245 &&
        Math.abs(local.y - 0.07) < 0.256
      )
        return go(view === 67 ? 61 : 67);
      if (k >= 68 && k <= 70)
        return inReach(drink.handle) ? startDrink() : go(61);
      // Include the raised wooden lip and brass trim in the table hit area.
      const tableEdge =
        local.z > 0.65 &&
        local.z < 0.81 &&
        hypot(local.x, local.y - 0.07) < 0.79;
      if (k === 19 || tableEdge || (k >= 65 && k <= 67))
        return go(view === 61 ? 57 : 61);
      if (
        hit.point.y > home.y + 2.42 &&
        hit.point.z > 2 &&
        hit.point.x > home.x - 0.1
      )
        return go(view === 63 ? 57 : 63);
      return;
    }
    if (active === 4) {
      const p = hit.point;
      if (k === 49 || k === 50) return go(view === 49 ? 36 : 49);
      if (
        p.y < -25.86 &&
        Math.abs(p.x + 1.575) < 0.9 &&
        p.z > 0.04 &&
        p.z < 1.1
      )
        return inReach(noizeDisc) ? vinyl.toggle() : go(48);
      if (
        k === 48 ||
        (p.y > -22.27 && p.x > -0.82 && p.x < 1.37 && p.z > 0.05 && p.z < 1.55)
      )
        return sit();
      if (k === 19) return go(view === 39 ? 36 : 39);
      if (
        p.z > 0.802 &&
        p.z < 1.25 &&
        Math.abs(p.x) < 0.28 &&
        Math.abs(p.y - tableY()) < 0.24
      ) {
        const close = p.x < -0.099 ? 45 : p.x > 0.099 ? 46 : 44;
        return go(view === close ? 39 : close);
      }
      return;
    }
    if (active === 3) {
      if (
        hit.point.distanceTo(anthemDisc) < 0.24 ||
        (hit.point.y > -15.42 &&
          Math.abs(hit.point.x - 0.3) < 0.91 &&
          hit.point.z > 0.12 &&
          hit.point.z < 1.12)
      )
        return inReach(anthemDisc) ? vinyl.toggle() : go(30);
      // Include the hole and a small touch margin around the rounded ends.
      const dx = hit.point.x,
        dy = hit.point.y + 17.533;
      const along = Math.abs(dy * 0.911 - dx * 0.412);
      if (
        (k >= 81 && k <= 83) ||
        (k === 19 &&
          hypot(dx * 0.911 + dy * 0.412, max(0, along - 0.054)) < 0.055)
      )
        return go(view === 75 ? 29 : 75);
      if (k === 19) return go(view === 29 ? 26 : 29);
      if (
        k === 34 ||
        k === 41 ||
        k === 42 ||
        k === 43 ||
        (k === 2 &&
          hit.point.distanceTo(new T.Vector3(-0.235, -17.735, 0.84)) < 0.2)
      ) {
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
      (k === 4 && hit.point.x < -2.2 && Math.abs(hit.point.y - turtleShelfY) < 0.91)
    ) {
      if (view === 10) return go(9);
      focusBay = hit.point.y < turtleShelfY ? -0.435 : 0.435;
      focusLevel = [0.41, 1.077, 1.777, 2.37][
        clamp(Math.floor((hit.point.z - 0.11) / 0.7), 0, 3)
      ];
      return go(10);
    }
    return;
  }
  const { x: px, y: py, z: pz } = hit.point;
  if (
    k === 117 ||
    (pz > 0.04 && pz < 1.48 && px < 2.98 &&
      ((px > 2.1 && Math.abs(py - footballCenter.y) < 1.07) ||
        (px > 1.42 && Math.abs(py - footballCenter.y) < 0.34)))
  )
    return sit();
  if (
    k === 77 ||
    k === 78 ||
    (hit.point.z < 0.12 &&
      Math.abs(hit.point.x - bowl.x) < 0.31 &&
      Math.abs(hit.point.y - bowl.y) < 0.24)
  ) {
    if (cat.food.value === 0 && inReach(bowl)) return useDoor(bowl);
    return go(view === 72 ? 0 : 72);
  }
  if (
    k === 75 ||
    k === 76 ||
    k === 79 ||
    k === 80 ||
    hypot(hit.point.x + 2.244, hit.point.y + 2.05) < 0.32
  )
    return go(view === 71 ? 70 : view === 70 || k === 76 ? 71 : 70);
  if (k >= 90 && k <= 92) return go(view === 77 ? 1 : 77);
  if (k >= 93 && k <= 96) return toggleShelves();
  if (
    shelves.open &&
    !shelves.tween &&
    hit.point.x > 2.62 &&
    Math.abs(hit.point.y + 1.23) < 0.82 &&
    hit.point.z > 0.14 &&
    hit.point.z < 0.75
  )
    return go(view === 80 || !inReach(shelves.handle) ? 79 : 80);
  if (k === 21) return show("referee");
  if (k === 20) return show("poster");
  if (k === 9) return inReach(book) ? takeBook() : go(6);
  if (hit.point.distanceTo(disc) < 0.24)
    return inReach(disc) ? vinyl.toggle() : go(4);
  if (k === 13) return receipt();
  if (k === 10) return show("person", Math.floor(hit.uv.x * 4));
  if (k === 19 || k === 12) go(1);
}
let drag = null,
  tapped = false;
canvas.onpointerdown = (e) => {
  if (
    travel ||
    (resting && anim) ||
    held ||
    seated ||
    drinking ||
    drag ||
    !room ||
    crossing ||
    lift.trip.ride
  )
    return;
  canvas.setPointerCapture(e.pointerId);
  drag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    yaw: playing?.inspect?.[3] ?? yaw,
    pitch: playing?.inspect?.[4] ?? pitch,
    moved: false,
  };
};
canvas.onpointermove = (e) => {
  if (held) {
    canvas.style.cursor = pointsAtGame(e) ? "pointer" : "default";
    return;
  }
  if (standings.panel.isConnected && e.pointerType === "mouse") {
    canvas.style.cursor = standings.hover(monitorUV(e)) ? "pointer" : "default";
    return;
  }
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (hypot(dx, dy) > 5) drag.moved = true;
  if (drag.moved) {
    manual();
    const direction = follow === "camera" ? 1 : -1;
    const speed = (direction * 2.7) / max(540, innerHeight);
    yaw = drag.yaw + dx * speed;
    pitch = playing && !resting
      ? clamp(drag.pitch - dy * speed, -0.97, 0.65)
      : clamp(drag.pitch - dy * speed, -1.41, 1.36);
  }
};
canvas.onpointerup = (e) => {
  if (drag?.id !== e.pointerId) return;
  tapped = !drag.moved;
  drag = null;
};
function pointsAtGame(e) {
  if (held?.phase !== "ready") return false;
  aimRay(e.clientX, e.clientY);
  const uv = ray.intersectObject(phone.screen, false)[0]?.uv;
  return !!uv && Math.abs(uv.x - 0.5) <= 0.29 && Math.abs(uv.y - 0.5) <= 0.25;
}
canvas.onclick = (e) => {
  if (held) {
    if (pointsAtGame(e)) launch();
    return;
  }
  if (standings.panel.isConnected) return standings.click(monitorUV(e));
  if (tapped) pick(e.clientX, e.clientY);
  tapped = false;
};
canvas.onpointercancel = () => (drag = null);
canvas.onwheel = (e) => {
  if (
    travel ||
    playing ||
    (resting && anim) ||
    held ||
    seated ||
    drinking ||
    crossing
  )
    return;
  manual();
  fov = clamp(fov + e.deltaY * 0.03, 31, 96);
};
function joystick(e) {
  if (travel || held || resting || seated || drinking || !stick.hasPointerCapture(e.pointerId))
    return;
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
  if (travel || held || resting || seated || drinking) return;
  stick.setPointerCapture(e.pointerId);
  joystick(e);
};
stick.onpointermove = joystick;
stick.onlostpointercapture = () => {
  touchX = touchY = 0;
  stick.lastElementChild.style.transform = "";
};
window.addEventListener("keydown", (e) => {
  if (held) {
    if (!e.repeat && e.code === "Escape") leaveGame();
    else if (!e.repeat && (e.code === "KeyE" || e.code === "Enter")) {
      e.preventDefault();
      launch();
    }
    return;
  }
  if (playing && !resting && !drinking && e.code === "Escape" && !e.repeat && !modal.open && !reader.open) {
    if (playing.inspect) return manual();
    return leaveGame();
  }
  if (travel) return;
  if (resting) {
    if (!modal.open && !e.repeat && (e.code === "Escape" || e.code === "KeyE"))
      toggleBed();
    return;
  }
  if (drinking) {
    if (e.code === "Escape") finishDrink();
    return;
  }
  if (seated) {
    if (e.code === "Escape" && !e.repeat && !modal.open && seated.stand === null) {
      if (seated.computer === standings && standings.backToMenu()) return;
      stand(performance.now());
    }
    return;
  }
  if (
    crossing ||
    modal.open ||
    reader.open ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey
  )
    return;
  if (e.code === "Escape" && view === 111) return go(110);
  if (e.code === "Escape" && view === catView) return go(0);
  if (e.code === "Escape" && (view === 85 || view === 86))
    return go(view === 86 ? 85 : 81);
  if (e.code === "Escape" && (view === 101 || view === 102))
    return go(view === 102 ? 101 : 103);
  if (e.code === "Escape" && (view === 96 || view === 97))
    return go(view === 97 ? 96 : 24);
  if (e.code === "Escape" && (view === 105 || view === 106))
    return go(view === 106 ? 105 : 24);
  if (e.code === "Escape" && view === 77) return go(1);
  if (e.code === "Escape" && view === 80) return go(79);
  if (e.code === "KeyE" && !e.repeat) {
    if (!powerPhone.hidden && (portal.hidden ||
        target.copy(phone.center).project(camera).lengthSq() <
        target.copy(footballCenter).project(camera).lengthSq())) return pickUp();
    if (!portal.hidden) return useDoor(nearby);
    if (!$("#vinyl").hidden) return vinyl.toggle();
    if (active) return;
    if (!read.hidden) return takeBook();
    if (!playing || near) receipt();
  }
  keys.add(e.code);
});
window.addEventListener("keyup", (e) => keys.delete(e.code));
window.onblur = () => {
  keys.clear();
  drag = null;
  touchX = touchY = 0;
};
// The two sides of the taped wall have independent speaker settings.
// Each page load starts with sound enabled, without persisting an old mute.
let ctx, ambient, mazeAudio, upperMusic, meadowMusic, effects, timer;
let roomEnabled = true;
let mazeEnabled = true;
const beyondTape = () => active === 5 || active === 7;
let bar = 0;
const sound = $("#sound");
$("#vinyl").onclick = vinyl.toggle;
function updateAmbient() {
  if (!ambient) return;
  const audible = roomEnabled && !beyondTape() && !vinyl.playing;
  ambient.gain.setTargetAtTime(audible ? 1 : 0, ctx.currentTime, 0.055);
  if (!audible || ctx.state !== "running") {
    clearInterval(timer);
    timer = null;
  } else if (!timer) {
    chords();
    timer = setInterval(chords, 2800);
  }
}
function musicFailed() {
  mazeEnabled = false;
  syncSound();
  trackMessage("Не удалось загрузить музыку. Нажмите на динамик ещё раз.");
}
function setupAudio() {
  try {
    // Give the audio thread more headroom while WebGL is drawing the maze.
    ctx = new AudioContext({ latencyHint: "playback" });
    ambient = ctx.createGain();
    ambient.gain.value = 0;
    ambient.connect(ctx.destination);
    ctx.onstatechange = updateAmbient;
    effects = liftEffects(ctx);
    upperMusic = loopAudio(ctx, "goodbye.mp3", musicFailed, 177);
    meadowMusic = loopAudio(ctx, "comfort-chain.mp3", musicFailed);
  } catch {
    // Audio may be disabled or unavailable. The rooms remain usable.
    sound.hidden = true;
  }
}
function labyrinthAudio() {
  if (!mazeAudio) {
    mazeAudio = mazeSound(
      ctx,
      // The originals measure -9.6 and -12.4 LUFS respectively.
      [
        { src: "handprint.mp3?v=25", trimDb: -2.8 },
        { src: "people-in-san-jose.mp3?v=25", trimDb: 0 },
      ],
      musicFailed,
    );
  }
  return mazeAudio;
}
function syncSound() {
  const enabled = beyondTape() ? mazeEnabled : roomEnabled;
  sound.setAttribute("aria-pressed", enabled);
  if (!ctx) return;
  if (enabled && ctx.state !== "running") ctx.resume();
  updateAmbient();
  if (active === 7) {
    // The garden is loaded behind the bend, before the rider leaves the tube.
    if (enabled && travel?.phase !== "slide") meadowMusic.play();
    else meadowMusic.stop(false);
  } else if (active === 5) {
    const channel = lift.trip.sound;
    if (!enabled) effects?.stop();
    if (enabled && channel === "maze") labyrinthAudio().start();
    else mazeAudio?.stop(channel !== "maze");
    if (enabled && channel === "goodbye") upperMusic.play();
    else upperMusic.stop(channel !== "goodbye");
  }
}
// Some mobile browsers only unlock audio during a trusted interaction.
function unlockAudio(event) {
  if (!ctx || sound.contains(event.target)) return;
  if ((beyondTape() ? mazeEnabled : roomEnabled) && ctx.state !== "running")
    ctx.resume();
  if (active === 5) mazeAudio?.gesture();
}
for (const type of ["pointerdown", "pointerup", "touchend", "keydown", "click"])
  window.addEventListener(type, unlockAudio, { passive: true });

vinyl.onchange = () => {
  updateAmbient();
  dirty = true;
};
function chords() {
  if (active === 5) return;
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
sound.onclick = () => {
  if (beyondTape()) {
    mazeEnabled = !mazeEnabled;
    trackMessage("");
  } else roomEnabled = !roomEnabled;
  syncSound();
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
  const [
    ,
    data,
    extra,
    third,
    fourth,
    fifth,
    maze,
    sixth,
    kitten,
    liftData,
    runnerData,
    ...textures
  ] = await Promise.all([
    prepareBook(art).then(done),
    geometryBytes("room.bin?v=51"),
    geometryBytes("valera.bin?v=57"),
    geometryBytes("damir.bin?v=58"),
    geometryBytes("slava.bin?v=35"),
    geometryBytes("sergey.bin?v=23"),
    geometryBytes("backrooms.bin?v=48"),
    geometryBytes("kirill.bin?v=35"),
    geometryBytes("cat.bin?v=38"),
    geometryBytes("lift.bin?v=39"),
    geometryBytes("runner.bin?v=44"),
    ...maps.map(async (name) => {
      const path = art(name);
      const t = await loader.loadAsync(
        path.endsWith(".webp") ? path + "?v=29" : path,
      );
      if (name === "wood.jpg" || name.endsWith(".webp"))
        t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = min(4, renderer.capabilities.getMaxAnisotropy());
      done();
      return t;
    }),
  ]);
  const requested = url.searchParams.get("view");
  cat = createCat(gunzipSync(kitten), requested === "bowl");
  [data, extra, third, fourth, fifth, maze, sixth].forEach((bytes, index) => {
    const local = textures.slice();
    if (index !== 5)
      local[1] = textures[maps.indexOf(viewsOutside[index] + ".jpg")];
    rooms.push(decode(gunzipSync(bytes), local, index));
  });
  room = rooms[0];
  rooms.forEach((mesh, i) => {
    if (i !== 5) mesh.userData.rug = rugCenter(mesh);
  });
  phone = createPhone(renderer, cat.mesh);
  room.add(phone.group);
  runner = createRunner(gunzipSync(runnerData), rooms[5]);
  lift = createLift(
    JSON.parse(new TextDecoder().decode(gunzipSync(liftData))),
    cat.makeGiant(),
    textures[9],
    textures[maps.indexOf("pile.webp")],
  );
  rooms.push(new T.Group());
  scene.add(cat.mesh, lift.car, lift.giant, rooms[7], slide.root);
  const routes = {
    ...roomRoutes,
    cat: [0, catView],
    tree: [0, 70],
    ornaments: [0, 71],
    bowl: [0, 72],
    knife: [0, 77],
    shelves: [0, 78],
    glasses: [0, 79],
    portraits: [0, 2],
    "kirill-portrait": [0, 64],
    window: [0, 3],
    "kirill-door": [2, 58],
    "kirill-return": [6, 59],
    "kirill-table": [6, 61],
    accord: [6, 73],
    "accord-rear": [6, 74],
    opener: [3, 75],
    "kirill-poster": [6, 62],
    "kirill-ac": [6, 63],
    "kirill-bed": [6, 65],
    "kirill-carving": [6, 67],
    "kirill-posters": [6, 68],
    "kirill-zenit": [6, 69],
    referee: [0, 5],
    phone: [0, 100],
    "football-pc": [0, 98],
    standings: [0, 98],
    book: [0, 6],
    vinyl: [0, 7],
    door: [0, 8],
    posters: [1, 13],
    "valera-meme": [1, 81],
    "damir-door": [1, 14],
    cupboard: [2, 18],
    echpochmak: [2, 19],
    "damir-posters": [2, 20],
    "damir-window": [2, 21],
    "damir-table": [2, 22],
    "damir-clubs": [2, 24],
    kaka: [2, 96],
    "kaka-face": [2, 97],
    scaletta: [2, 105],
    "scaletta-face": [2, 106],
    "slava-door": [2, 25],
    "slava-return": [3, 27],
    "slava-table": [3, 29],
    "slava-vinyl": [3, 30],
    "slava-posters": [3, 31],
    "slava-window": [3, 32],
    buuzy: [3, 33],
    croutons: [3, 34],
    "sergey-door": [3, 35],
    "sergey-return": [4, 37],
    "sergey-table": [4, 39],
    "sergey-posters": [4, 40],
    "sergey-window": [4, 41],
    "sergey-pc": [4, 42],
    apple: [4, 44],
    paulaner: [4, 45],
    guinness: [4, 46],
    "sergey-portrait": [4, 47],
    "sergey-vinyl": [4, 48],
    jersey: [4, 49],
    "sergey-map": [4, 50],
    "sergey-wall": [4, 51],
    backrooms: [5, 52],
    pipe: [5, 107],
    meadow: [7, 108],
    house: [7, 109],
    dog: [7, 110],
    "dog-face": [7, 111],
    "backrooms-return": [5, 53],
    "backrooms-hall": [5, 54],
    "backrooms-side": [5, 55],
    "backrooms-lift": [5, 82],
    "backrooms-window": [5, 87],
    "backrooms-city": [5, 88],
    "backrooms-bend": [5, 89],
    "echo-friends": [5, 90],
    "echo-valera": [5, 91],
    "echo-damir": [5, 92],
    "echo-slava": [5, 93],
    "echo-sergey": [5, 94],
    "echo-kirill": [5, 95],
    numbered: [5, 83],
    white: [5, 84],
    madara: [1, 85],
    "madara-face": [1, 86],
    hashirama: [1, 101],
    "hashirama-face": [1, 102],
    "hashirama-sofa": [1, 103],
    turtles: [1, 104],
  };
  const [index, initial] = Object.hasOwn(routes, requested)
    ? routes[requested]
    : roomRoutes.friends;
  setupAudio();
  if (index === 7) await loadField();
  if (initial === 83 || initial === 84) {
    lift.trip.upper = true;
    lift.trip.open = 1;
    lift.trip.exited = initial === 84;
    if (initial === 84) {
      lift.trip.wave = 9;
      lift.trip.outside = true;
      lift.trip.encounter = 1.5;
    }
    upperMusic?.prepare();
    setPose(pose(initial));
  }
  switchRoom(index);
  if (initial === 79) {
    shelves.open = true;
    positionShelves(1);
  }
  view = initial;
  resize();
  camera.position.set(x, y, z);
  if (initial === catView) cat.update(0, camera, true);
  if (index === 7) field.update(0, x, y);
  window.addEventListener("resize", resize);
  draw();
  $("#wait").remove();
  if (requested === "standings") sit();
  if (requested === "book" && url.searchParams.has("page"))
    takeBook(Number(url.searchParams.get("page")));
  requestAnimationFrame(frame);
}
start().catch((e) => {
  console.error(e);
  $("#wait").textContent =
    "Не удалось открыть комнату. Проверьте соединение и поддержку WebGL 2.";
});
