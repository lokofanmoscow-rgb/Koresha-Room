// Analytic reflections keep the small chrome details moving with the camera
// without rendering a cube map for every room.
export const miniatureFragment = `
  #if K>=81 && K<=89
    float rim=1.-clamp(abs(dot(n,v)),0.,1.);
    float sky=smoothstep(-.08,.64,r.z);
    float bands=.5+.5*cos(r.z*13.+r.y*2.);
    float edgeLight=pow(max(0.,dot(r,normalize(vec3(.58,.42,.71)))),42.);
    float softbox=pow(max(0.,dot(r,normalize(vec3(-.72,.24,.68)))),11.);
    float panel=(1.-smoothstep(.19,.205,abs(r.z-.38)))*
                 (1.-smoothstep(.28,.306,abs(r.y-.11)))*step(r.x,0.);
    float lamp=pow(max(0.,r.z),39.);
    grain=.014;
    #if K<=83
      // Brass inlay and satin nickel with gently brushed highlights.
      float hairline=hash(floor(vec2(P.x*560.,(P.y-.45*P.x)*22500.)));
      float gleam=.47+.12*sky+.13*bands+.42*edgeLight+.19*lamp+.34*softbox+.21*rim;
      #if K==83
        gleam=.77+.14*bands+.21*n.z+.19*lamp+.12*n.y;
      #endif
      #if K==82
        gleam=.75+.058*bands+.13*lamp+.16*softbox+.075*edgeLight;
      #endif
      light=(vec3(.69)+.31*L)*gleam;
      light*=1.+.046*(hairline-.5);
      highlight=col*(.25*panel+.04*rim);
    #elif K==84 || K==85 || K==89
      float strip=exp(-pow(abs(r.z-.24-.08*r.x)*13.,2.));
      float side=pow(abs(r.x),7.)*smoothstep(.04,.25,r.z);
      float clearcoat=.046+.57*pow(rim,3.);
      vec3 reflection=mix(vec3(.20,.13,.09),vec3(.45,.54,.67),sky)
                     +vec3(.42,.43,.46)*(strip+.67*bands+.53*side)
                     +vec3(.94,.94,1.)*(panel+softbox+3.*edgeLight)
                     +vec3(1.,.88,.75)*lamp;
      #if K==85
        float opacity=.53+.37*pow(rim,2.);
        vec3 tint=vec3(.058,.096,.116)+reflection*(.074+.15*rim);
        gl_FragColor=vec4(tint,opacity);
        return;
      #endif
      light=.44+.56*L;
      highlight=reflection*clearcoat+vec3(.058,.071,.089)*(strip+.42*side+.51*sky);
      #if K==84
        float horizon=exp(-pow(abs(r.z-.051)*19.,2.));
        float wall=smoothstep(.15,.55,r.z)*(1.-smoothstep(.68,.75,r.z));
        highlight+=vec3(.75,.85,1.)*(.105*horizon+.067*wall);
      #endif
      grain=.007;
    #elif K==86
      light=(.65+L*.35)*(.29+.29*sky+.38*bands+.36*rim+.37*lamp);
      highlight=vec3(.42)*(.45*softbox+panel+edgeLight);
    #else
      light=.4+.6*L;
      highlight=vec3(.018*sky+.027*rim+.025*softbox);
    #endif
  #endif
  #if K==90 || K==91
    vec2 p=mat2(-.977,-.213,.213,-.977)*(P.xy-vec2(.18,.022));
    float rim=1.-clamp(abs(dot(n,v)),0.,1.);
    float strip=exp(-pow(abs(r.x+.32*r.y-.14)*4.8,2.));
    float bar=smoothstep(.32,.43,r.x+.4*r.y)-smoothstep(.51,.68,r.x+.4*r.y);
    float lamp=pow(max(0.,dot(r,normalize(vec3(-.72,.23,.69)))),28.);
    #if K==90
      float hair=hash(floor(p*vec2(34.,17500.)))-.5;
      float gleam=.46+.24*abs(r.z)+.31*strip+.34*bar-.15*sin(9.*r.x+2.*r.y);
      // Diffuse and bright window reflections crossing the ground bevel.
      float windowAxis=r.x-.24*r.y;
      float pane=exp(-pow(abs(windowAxis-.20)*12.,2.));
      float shade=exp(-pow(abs(windowAxis+.025)*7.,2.));
      gleam+=.16*rim+.49*lamp+.064*hair+.165*pane-.21*shade;
      light=(.79+.21*L)*gleam;
      highlight=vec3(.07,.08,.105)*max(0.,r.z);
    #else
      float w=p.y+.003*sin(p.x*45.)+.001*sin(p.x*172.+p.y*90.);
      col*=texture2D(wood,vec2(p.x*2.7,w*5.)).rgb/vec3(.595,.33,.182);
      col*=.92+.094*cos(2350.*w+.75*sin(344.*p.x));
      light=.53+.47*L;
      highlight=vec3(1.,.86,.68)*(.11*strip+.18*bar+.42*lamp+.15*rim);
    #endif
    grain=.014;
  #endif
  #if K==92
    light=.72+.33*L;
    grain=.037;
  #endif
  #if K>=97 && K<=99
    float rim=1.-clamp(abs(dot(n,v)),0.,1.);
    float shine=pow(max(0.,dot(r,normalize(vec3(-.68,.17,.72)))),21.);
    float silk=exp(-pow(abs(r.z-.38+.28*r.y)*9.,2.));
    float band=smoothstep(.45,.48,r.y)-smoothstep(.55,.61,r.y);
    float lit=1.-.33*smoothstep(2.69,2.79,P.x);
    #if K==98
      vec3 tint=vec3(1.,.57,.82)+vec3(.12,.31,.25)*(silk+.62*band);
      gl_FragColor=vec4(tint*lit,.50+.24*rim+.13*silk);
      return;
    #elif K==97
      // Darker, saturated edges where the light passes through more acetate.
      float through=smoothstep(.35,1.,abs(dot(n,v)));
      float gleam=exp(-pow(abs(r.z-.14+.28*r.y)*16.,2.));
      light=vec3((.68+.31*through+.075*n.z)*lit);
      col.gb*=vec2(.31,.67)+vec2(.88,.34)*through;
      highlight=vec3(1.,.82,.93)*(.24*silk+.19*band+.5*shine+.17*gleam+.105*rim);
    #else
      light=vec3(.54+.28*abs(n.z)+.7*silk+.58*shine);
    #endif
    grain=.01;
  #endif
`;
