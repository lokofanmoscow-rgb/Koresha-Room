(()=>{var v0=0,Nf=1,x0=2;var Vd=1,y0=2,Oi=3,wi=0,un=1,Ie=2,Mi=0,Us=1,xr=2,Ff=3,zf=4,_0=5,Vr=100,M0=101,b0=102,w0=103,S0=104,T0=200,A0=201,E0=202,C0=203,Jc=204,jc=205,R0=206,P0=207,I0=208,L0=209,D0=210,U0=211,N0=212,F0=213,z0=214,Qc=0,th=1,eh=2,Os=3,nh=4,ih=5,rh=6,sh=7,Hd=0,O0=1,B0=2,gr=0,k0=1,V0=2,H0=3,G0=4,W0=5,X0=6,q0=7;var Gd=300,Bs=301,ks=302,oh=303,ah=304,bl=306,Xr=1e3,Wr=1001,lh=1002,hn=1003,Y0=1004;var la=1005;var on=1006,yc=1007;var ii=1008;var Vi=1009,Wd=1010,Xd=1011,bo=1012,xu=1013,qr=1014,_i=1015,Fo=1016,yu=1017,_u=1018,Vs=1020,qd=35902,Yd=1021,Kd=1022,ri=1023,Zd=1024,$d=1025,Ns=1026,Hs=1027,zo=1028,Mu=1029,Jd=1030,bu=1031;var wu=1033,Fa=33776,za=33777,Oa=33778,Ba=33779,ch=35840,hh=35841,uh=35842,fh=35843,dh=36196,ph=37492,mh=37496,gh=37808,vh=37809,xh=37810,yh=37811,_h=37812,Mh=37813,bh=37814,wh=37815,Sh=37816,Th=37817,Ah=37818,Eh=37819,Ch=37820,Rh=37821,ka=36492,Ph=36494,Ih=36495,jd=36283,Lh=36284,Dh=36285,Uh=36286;var Ha=2300,Nh=2301,_c=2302,Of=2400,Bf=2401,kf=2402;var K0=3200,Z0=3201;var $0=0,J0=1,mr="",Xn="srgb",br="srgb-linear",Su="display-p3",wl="display-p3-linear",Ga="linear",Ce="srgb",Wa="rec709",Xa="p3";var vs=7680;var Vf=519,j0=512,Q0=513,tg=514,Qd=515,eg=516,ng=517,ig=518,rg=519,Fh=35044,tp=35048;var Hf="300 es",ki=2e3,qa=2001,yr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,vo=Math.PI/180,wo=180/Math.PI;function bi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function Je(n,t,e){return Math.max(t,Math.min(e,n))}function Tu(n,t){return(n%t+t)%t}function sg(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function og(n,t,e){return n!==t?(e-n)/(t-n):0}function xo(n,t,e){return(1-e)*n+e*t}function ag(n,t,e,i){return xo(n,t,1-Math.exp(-e*i))}function lg(n,t=1){return t-Math.abs(Tu(n,t*2)-t)}function cg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function hg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ug(n,t){return n+Math.floor(Math.random()*(t-n+1))}function fg(n,t){return n+Math.random()*(t-n)}function dg(n){return n*(.5-Math.random())}function pg(n){n!==void 0&&(Gf=n);let t=Gf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mg(n){return n*vo}function gg(n){return n*wo}function vg(n){return(n&n-1)===0&&n!==0}function xg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _g(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),u=o((t+i)/2),h=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ni(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _e={DEG2RAD:vo,RAD2DEG:wo,generateUUID:bi,clamp:Je,euclideanModulo:Tu,mapLinear:sg,inverseLerp:og,lerp:xo,damp:ag,pingpong:lg,smoothstep:cg,smootherstep:hg,randInt:ug,randFloat:fg,randFloatSpread:dg,seededRandom:pg,degToRad:mg,radToDeg:gg,isPowerOfTwo:vg,ceilPowerOfTwo:xg,floorPowerOfTwo:yg,setQuaternionFromProperEuler:_g,normalize:ye,denormalize:ni},ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=r[0],p=r[3],m=r[6],M=r[1],v=r[4],b=r[7],R=r[2],T=r[5],A=r[8];return s[0]=o*x+a*M+l*R,s[3]=o*p+a*v+l*T,s[6]=o*m+a*b+l*A,s[1]=c*x+u*M+h*R,s[4]=c*p+u*v+h*T,s[7]=c*m+u*b+h*A,s[2]=f*x+d*M+g*R,s[5]=f*p+d*v+g*T,s[8]=f*m+d*b+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=e*h+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(r*c-u*i)*x,t[2]=(a*i-r*o)*x,t[3]=f*x,t[4]=(u*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Mc.makeScale(t,e)),this}rotate(t){return this.premultiply(Mc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new jt;function ep(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mg(){let n=So("canvas");return n.style.display="block",n}var Wf={};function Va(n){n in Wf||(Wf[n]=!0,console.warn(n))}function bg(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function wg(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sg(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Xf=new jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qf=new jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),lo={[br]:{transfer:Ga,primaries:Wa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Xn]:{transfer:Ce,primaries:Wa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[wl]:{transfer:Ga,primaries:Xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(qf),fromReference:n=>n.applyMatrix3(Xf)},[Su]:{transfer:Ce,primaries:Xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(qf),fromReference:n=>n.applyMatrix3(Xf).convertLinearToSRGB()}},Tg=new Set([br,wl]),me={enabled:!0,_workingColorSpace:br,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Tg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=lo[t].toReference,r=lo[e].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return lo[n].primaries},getTransfer:function(n){return n===mr?Ga:lo[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(lo[t].luminanceCoefficients)}};function Fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xs,zh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=So("canvas")),xs.width=t.width,xs.height=t.height;let i=xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=So("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fs(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fs(e[i]/255)*255):e[i]=Fs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ag=0,Ya=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wc(r[o].image)):s.push(wc(r[o]))}else s=wc(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Eg=0,fn=class n extends yr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wr,r=Wr,s=on,o=ii,a=ri,l=Vi,c=n.DEFAULT_ANISOTROPY,u=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=bi(),this.name="",this.source=new Ya(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case Wr:t.x=t.x<0?0:1;break;case lh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case Wr:t.y=t.y<0?0:1;break;case lh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Gd;fn.DEFAULT_ANISOTROPY=1;var Be=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(d+1)/2,R=(m+1)/2,T=(u+f)/4,A=(h+x)/4,I=(g+p)/4;return v>b&&v>R?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=T/i,s=A/i):b>R?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=T/r,s=I/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=A/s,r=I/s),this.set(i,r,s,e),this}let M=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oh=class extends yr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new fn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ya(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Oh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ka=class extends fn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bh=class extends fn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let R=Math.sqrt(v),T=Math.atan2(R,m*M);p=Math.sin(p*T)/R,a=Math.sin(a*T)/R}let b=a*M;if(l=l*p+f*b,c=c*p+d*b,u=u*p+g*b,h=h*p+x*b,p===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-a*d,t[e+2]=c*g+u*d+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*e-s*r),h=2*(s*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new P,Yf=new si,Hi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(s,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),ha.subVectors(this.max,co),ys.subVectors(t.a,co),_s.subVectors(t.b,co),Ms.subVectors(t.c,co),cr.subVectors(_s,ys),hr.subVectors(Ms,_s),Ur.subVectors(ys,Ms);let e=[0,-cr.z,cr.y,0,-hr.z,hr.y,0,-Ur.z,Ur.y,cr.z,0,-cr.x,hr.z,0,-hr.x,Ur.z,0,-Ur.x,-cr.y,cr.x,0,-hr.y,hr.x,0,-Ur.y,Ur.x,0];return!Tc(e,ys,_s,Ms,ha)||(e=[1,0,0,0,1,0,0,0,1],!Tc(e,ys,_s,Ms,ha))?!1:(ua.crossVectors(cr,hr),e=[ua.x,ua.y,ua.z],Tc(e,ys,_s,Ms,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Di=[new P,new P,new P,new P,new P,new P,new P,new P],Qn=new P,ca=new Hi,ys=new P,_s=new P,Ms=new P,cr=new P,hr=new P,Ur=new P,co=new P,ha=new P,ua=new P,Nr=new P;function Tc(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Nr.fromArray(n,s);let a=r.x*Math.abs(Nr.x)+r.y*Math.abs(Nr.y)+r.z*Math.abs(Nr.z),l=t.dot(Nr),c=e.dot(Nr),u=i.dot(Nr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Cg=new Hi,ho=new P,Ac=new P,An=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Cg.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(ho,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(Ac)),this.expandByPoint(ho.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new P,Ec=new P,fa=new P,ur=new P,Cc=new P,da=new P,Rc=new P,To=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Ec.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),ur.copy(this.origin).sub(Ec);let s=t.distanceTo(e)*.5,o=-this.direction.dot(fa),a=ur.dot(this.direction),l=-ur.dot(fa),c=ur.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ec).addScaledVector(fa,f),d}intersectSphere(t,e){Ui.subVectors(t.center,this.origin);let i=Ui.dot(this.direction),r=Ui.dot(Ui)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,i,r,s){Cc.subVectors(e,t),da.subVectors(i,t),Rc.crossVectors(Cc,da);let o=this.direction.dot(Rc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ur.subVectors(this.origin,t);let l=a*this.direction.dot(da.crossVectors(ur,da));if(l<0)return null;let c=a*this.direction.dot(Cc.cross(ur));if(c<0||l+c>o)return null;let u=-a*ur.dot(Rc);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class n{constructor(t,e,i,r,s,o,a,l,c,u,h,f,d,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,u,h,f,d,g,x,p)}set(t,e,i,r,s,o,a,l,c,u,h,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/bs.setFromMatrixColumn(t,0).length(),s=1/bs.setFromMatrixColumn(t,1).length(),o=1/bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rg,t,Pg)}lookAt(t,e,i){let r=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),fr.crossVectors(i,Dn),fr.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),fr.crossVectors(i,Dn)),fr.normalize(),pa.crossVectors(Dn,fr),r[0]=fr.x,r[4]=pa.x,r[8]=Dn.x,r[1]=fr.y,r[5]=pa.y,r[9]=Dn.y,r[2]=fr.z,r[6]=pa.z,r[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],M=i[3],v=i[7],b=i[11],R=i[15],T=r[0],A=r[4],I=r[8],z=r[12],y=r[1],w=r[5],k=r[9],F=r[13],V=r[2],K=r[6],D=r[10],X=r[14],B=r[3],j=r[7],ht=r[11],lt=r[15];return s[0]=o*T+a*y+l*V+c*B,s[4]=o*A+a*w+l*K+c*j,s[8]=o*I+a*k+l*D+c*ht,s[12]=o*z+a*F+l*X+c*lt,s[1]=u*T+h*y+f*V+d*B,s[5]=u*A+h*w+f*K+d*j,s[9]=u*I+h*k+f*D+d*ht,s[13]=u*z+h*F+f*X+d*lt,s[2]=g*T+x*y+p*V+m*B,s[6]=g*A+x*w+p*K+m*j,s[10]=g*I+x*k+p*D+m*ht,s[14]=g*z+x*F+p*X+m*lt,s[3]=M*T+v*y+b*V+R*B,s[7]=M*A+v*w+b*K+R*j,s[11]=M*I+v*k+b*D+R*ht,s[15]=M*z+v*F+b*X+R*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+s*l*h-r*c*h-s*a*f+i*c*f+r*a*d-i*l*d)+x*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+p*(+e*c*h-e*a*d-s*o*h+i*o*d+s*a*u-i*c*u)+m*(-r*a*u-e*l*h+e*a*f+r*o*h-i*o*f+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],M=h*p*c-x*f*c+x*l*d-a*p*d-h*l*m+a*f*m,v=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,b=u*x*c-g*h*c+g*a*d-o*x*d-u*a*m+o*h*m,R=g*h*l-u*x*l-g*a*f+o*x*f+u*a*p-o*h*p,T=e*M+i*v+r*b+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=M*A,t[1]=(x*f*s-h*p*s-x*r*d+i*p*d+h*r*m-i*f*m)*A,t[2]=(a*p*s-x*l*s+x*r*c-i*p*c-a*r*m+i*l*m)*A,t[3]=(h*l*s-a*f*s-h*r*c+i*f*c+a*r*d-i*l*d)*A,t[4]=v*A,t[5]=(u*p*s-g*f*s+g*r*d-e*p*d-u*r*m+e*f*m)*A,t[6]=(g*l*s-o*p*s-g*r*c+e*p*c+o*r*m-e*l*m)*A,t[7]=(o*f*s-u*l*s+u*r*c-e*f*c-o*r*d+e*l*d)*A,t[8]=b*A,t[9]=(g*h*s-u*x*s-g*i*d+e*x*d+u*i*m-e*h*m)*A,t[10]=(o*x*s-g*a*s+g*i*c-e*x*c-o*i*m+e*a*m)*A,t[11]=(u*a*s-o*h*s-u*i*c+e*h*c+o*i*d-e*a*d)*A,t[12]=R*A,t[13]=(u*x*r-g*h*r+g*i*f-e*x*f-u*i*p+e*h*p)*A,t[14]=(g*a*r-o*x*r-g*i*l+e*x*l+o*i*p-e*a*p)*A,t[15]=(o*h*r-u*a*r+u*i*l-e*h*l-o*i*f+e*a*f)*A,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,x=o*u,p=o*h,m=a*h,M=l*c,v=l*u,b=l*h,R=i.x,T=i.y,A=i.z;return r[0]=(1-(x+m))*R,r[1]=(d+b)*R,r[2]=(g-v)*R,r[3]=0,r[4]=(d-b)*T,r[5]=(1-(f+m))*T,r[6]=(p+M)*T,r[7]=0,r[8]=(g+v)*A,r[9]=(p-M)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=bs.set(r[0],r[1],r[2]).length(),o=bs.set(r[4],r[5],r[6]).length(),a=bs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],ti.copy(this);let c=1/s,u=1/o,h=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,e.setFromRotationMatrix(ti),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=ki){let l=this.elements,c=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),f=(i+r)/(i-r),d,g;if(a===ki)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===qa)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=ki){let l=this.elements,c=1/(e-t),u=1/(i-r),h=1/(o-s),f=(e+t)*c,d=(i+r)*u,g,x;if(a===ki)g=(o+s)*h,x=-2*h;else if(a===qa)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},bs=new P,ti=new se,Rg=new P(0,0,0),Pg=new P(1,1,1),fr=new P,pa=new P,Dn=new P,Kf=new se,Zf=new si,En=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ig=0,$f=new P,ws=new si,Ni=new se,ma=new P,uo=new P,Lg=new P,Dg=new si,Jf=new P(1,0,0),jf=new P(0,1,0),Qf=new P(0,0,1),td={type:"added"},Ug={type:"removed"},Ss={type:"childadded",child:null},Pc={type:"childremoved",child:null},qn=class n extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new En,i=new si,r=new P(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new se},normalMatrix:{value:new jt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(Jf,t)}rotateY(t){return this.rotateOnAxis(jf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,e){return $f.copy(t).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jf,t)}translateY(t){return this.translateOnAxis(jf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(uo,ma,this.up):Ni.lookAt(ma,uo,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(r.matrixWorld),ws.setFromRotationMatrix(Ni),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ug),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,Lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,Dg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};qn.DEFAULT_UP=new P(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new P,Fi=new P,Ic=new P,zi=new P,Ts=new P,As=new P,ed=new P,Lc=new P,Dc=new P,Uc=new P,Nc=new Be,Fc=new Be,zc=new Be,Hr=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),ei.subVectors(t,e),r.cross(ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){ei.subVectors(r,e),Fi.subVectors(i,e),Ic.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Fi),l=ei.dot(Ic),c=Fi.dot(Fi),u=Fi.dot(Ic),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return Nc.setScalar(0),Fc.setScalar(0),zc.setScalar(0),Nc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,i),zc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Nc,s.x),o.addScaledVector(Fc,s.y),o.addScaledVector(zc,s.z),o}static isFrontFacing(t,e,i,r){return ei.subVectors(i,e),Fi.subVectors(t,e),ei.cross(Fi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ei.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Ts.subVectors(r,i),As.subVectors(s,i),Lc.subVectors(t,i);let l=Ts.dot(Lc),c=As.dot(Lc);if(l<=0&&c<=0)return e.copy(i);Dc.subVectors(t,r);let u=Ts.dot(Dc),h=As.dot(Dc);if(u>=0&&h<=u)return e.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Ts,o);Uc.subVectors(t,s);let d=Ts.dot(Uc),g=As.dot(Uc);if(g>=0&&d<=g)return e.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(As,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return ed.subVectors(s,r),a=(h-u)/(h-u+(d-g)),e.copy(r).addScaledVector(ed,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(Ts,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Oc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var oe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=me.workingColorSpace){if(t=Tu(t,1),e=Je(e,0,1),i=Je(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Oc(o,s,t+1/3),this.g=Oc(o,s,t),this.b=Oc(o,s,t-1/3)}return me.toWorkingColorSpace(this,r),this}setStyle(t,e=Xn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let i=np[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}copyLinearToSRGB(t){return this.r=bc(t.r),this.g=bc(t.g),this.b=bc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return me.fromWorkingColorSpace(cn.copy(this),t),Math.round(Je(cn.r*255,0,255))*65536+Math.round(Je(cn.g*255,0,255))*256+Math.round(Je(cn.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(cn.copy(this),e);let i=cn.r,r=cn.g,s=cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Xn){me.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,i=cn.g,r=cn.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(dr),this.setHSL(dr.h+t,dr.s+e,dr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(dr),t.getHSL(ga);let i=xo(dr.h,ga.h,e),r=xo(dr.s,ga.s,e),s=xo(dr.l,ga.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new oe;oe.NAMES=np;var Ng=0,Yr=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Us,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=jc,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jc&&(i.blendSrc=this.blendSrc),this.blendDst!==jc&&(i.blendDst=this.blendDst),this.blendEquation!==Vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_r=class extends Yr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new P,va=new ct,ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fh,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),r=ye(r,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fh&&(t.usage=this.usage),t}},Za=class extends ge{constructor(t,e,i){super(new Int8Array(t),e,i)}},Eo=class extends ge{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var $a=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ja=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Fg=0,Wn=new se,Bc=new qn,Es=new P,Un=new Hi,fo=new Hi,$e=new P,be=class n extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ep(t)?Ja:$a)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,i){return Wn.makeTranslation(t,e,i),this.applyMatrix4(Wn),this}scale(t,e,i){return Wn.makeScale(t,e,i),this.applyMatrix4(Wn),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ce(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Un.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];fo.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Un.min,fo.min),Un.expandByPoint($e),$e.addVectors(Un.max,fo.max),Un.expandByPoint($e)):(Un.expandByPoint(fo.min),Un.expandByPoint(fo.max))}Un.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)$e.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared($e));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$e.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),$e.add(Es)),r=Math.max(r,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new P,l[I]=new P;let c=new P,u=new P,h=new P,f=new ct,d=new ct,g=new ct,x=new P,p=new P;function m(I,z,y){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,z),h.fromBufferAttribute(i,y),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,z),g.fromBufferAttribute(s,y),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(w),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(w),a[I].add(x),a[z].add(x),a[y].add(x),l[I].add(p),l[z].add(p),l[y].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,z=M.length;I<z;++I){let y=M[I],w=y.start,k=y.count;for(let F=w,V=w+k;F<V;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new P,b=new P,R=new P,T=new P;function A(I){R.fromBufferAttribute(r,I),T.copy(R);let z=a[I];v.copy(z),v.sub(R.multiplyScalar(R.dot(z))).normalize(),b.crossVectors(T,z);let w=b.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,w)}for(let I=0,z=M.length;I<z;++I){let y=M[I],w=y.start,k=y.count;for(let F=w,V=w+k;F<V;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new P,s=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new ge(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nd=new se,Fr=new To,xa=new An,id=new P,ya=new P,_a=new P,Ma=new P,kc=new P,ba=new P,rd=new P,wa=new P,Qt=class extends qn{constructor(t=new be,e=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){ba.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(kc.fromBufferAttribute(h,t),o?ba.addScaledVector(kc,u):ba.addScaledVector(kc.sub(e),u))}e.add(ba)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),Fr.copy(t.ray).recast(t.near),!(xa.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(xa,id)===null||Fr.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(nd),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=M,R=v;b<R;b+=3){let T=a.getX(b),A=a.getX(b+1),I=a.getX(b+2);r=Sa(this,m,t,i,c,u,h,T,A,I),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=a.getX(p),v=a.getX(p+1),b=a.getX(p+2);r=Sa(this,o,t,i,c,u,h,M,v,b),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=M,R=v;b<R;b+=3){let T=b,A=b+1,I=b+2;r=Sa(this,m,t,i,c,u,h,T,A,I),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=p,v=p+1,b=p+2;r=Sa(this,o,t,i,c,u,h,M,v,b),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}};function zg(n,t,e,i,r,s,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===wi,a),l===null)return null;wa.copy(a),wa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:n}}function Sa(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,ya),n.getVertexPosition(l,_a),n.getVertexPosition(c,Ma);let u=zg(n,t,e,i,ya,_a,Ma,rd);if(u){let h=new P;Hr.getBarycoord(rd,ya,_a,Ma,h),r&&(u.uv=Hr.getInterpolatedAttribute(r,a,l,c,h,new ct)),s&&(u.uv1=Hr.getInterpolatedAttribute(s,a,l,c,h,new ct)),o&&(u.normal=Hr.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Hr.getNormal(ya,_a,Ma,f.normal),u.face=f,u.barycoord=h}return u}var Kr=class n extends be{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(h,2));function g(x,p,m,M,v,b,R,T,A,I,z){let y=b/A,w=R/I,k=b/2,F=R/2,V=T/2,K=A+1,D=I+1,X=0,B=0,j=new P;for(let ht=0;ht<D;ht++){let lt=ht*w-F;for(let Lt=0;Lt<K;Lt++){let qt=Lt*y-k;j[x]=qt*M,j[p]=lt*v,j[m]=V,c.push(j.x,j.y,j.z),j[x]=0,j[p]=0,j[m]=T>0?1:-1,u.push(j.x,j.y,j.z),h.push(Lt/A),h.push(1-ht/I),X+=1}}for(let ht=0;ht<I;ht++)for(let lt=0;lt<A;lt++){let Lt=f+lt+K*ht,qt=f+lt+K*(ht+1),Z=f+(lt+1)+K*(ht+1),nt=f+(lt+1)+K*ht;l.push(Lt,qt,nt),l.push(qt,Z,nt),B+=6}a.addGroup(d,B,z),d+=B,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function xn(n){let t={};for(let e=0;e<n.length;e++){let i=Gs(n[e]);for(let r in i)t[r]=i[r]}return t}function Og(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ip(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Bg={clone:Gs,merge:xn},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,le=class extends Yr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ja=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pr=new P,sd=new ct,od=new ct,yn=class extends ja{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pr.x,pr.y).multiplyScalar(-t/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pr.x,pr.y).multiplyScalar(-t/pr.z)}getViewSize(t,e){return this.getViewBounds(t,sd,od),e.subVectors(od,sd)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cs=-90,Rs=1,kh=class extends qn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yn(Cs,Rs,t,e);r.layers=this.layers,this.add(r);let s=new yn(Cs,Rs,t,e);s.layers=this.layers,this.add(s);let o=new yn(Cs,Rs,t,e);o.layers=this.layers,this.add(o);let a=new yn(Cs,Rs,t,e);a.layers=this.layers,this.add(a);let l=new yn(Cs,Rs,t,e);l.layers=this.layers,this.add(l);let c=new yn(Cs,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qa=class extends fn{constructor(t,e,i,r,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Bs,super(t,e,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vh=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Qa(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Kr(5,5,5),s=new le({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Mi});s.uniforms.tEquirect.value=e;let o=new Qt(r,s),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=on),new kh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Vc=new P,Hg=new P,Gg=new jt,Bi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Vc.subVectors(i,e).cross(Hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Vc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Gg.getNormalMatrix(t),r=this.coplanarPoint(Vc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zr=new An,Ta=new P,Ws=class{constructor(t=new Bi,e=new Bi,i=new Bi,r=new Bi,s=new Bi,o=new Bi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki){let i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],x=r[10],p=r[11],m=r[12],M=r[13],v=r[14],b=r[15];if(i[0].setComponents(l-s,f-c,p-d,b-m).normalize(),i[1].setComponents(l+s,f+c,p+d,b+m).normalize(),i[2].setComponents(l+o,f+u,p+g,b+M).normalize(),i[3].setComponents(l-o,f-u,p-g,b-M).normalize(),i[4].setComponents(l-a,f-h,p-x,b-v).normalize(),e===ki)i[5].setComponents(l+a,f+h,p+x,b+v).normalize();else if(e===qa)i[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(t){return zr.center.set(0,0,0),zr.radius=.7071067811865476,zr.applyMatrix4(t.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Ta.x=r.normal.x>0?t.max.x:t.min.x,Ta.y=r.normal.y>0?t.max.y:t.min.y,Ta.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rp(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Wg(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var oi=class n extends be{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=t/a,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let M=m*f-o;for(let v=0;v<c;v++){let b=v*h-s;g.push(b,-M,0),x.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let v=M+c*m,b=M+c*(m+1),R=M+1+c*(m+1),T=M+1+c*m;d.push(v,b,T),d.push(b,R,T)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ev=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",bv=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ix=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,s1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,c1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,u1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,m1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,y1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,b1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,w1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:Xg,alphahash_pars_fragment:qg,alphamap_fragment:Yg,alphamap_pars_fragment:Kg,alphatest_fragment:Zg,alphatest_pars_fragment:$g,aomap_fragment:Jg,aomap_pars_fragment:jg,batching_pars_vertex:Qg,batching_vertex:tv,begin_vertex:ev,beginnormal_vertex:nv,bsdfs:iv,iridescence_fragment:rv,bumpmap_pars_fragment:sv,clipping_planes_fragment:ov,clipping_planes_pars_fragment:av,clipping_planes_pars_vertex:lv,clipping_planes_vertex:cv,color_fragment:hv,color_pars_fragment:uv,color_pars_vertex:fv,color_vertex:dv,common:pv,cube_uv_reflection_fragment:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:vv,displacementmap_vertex:xv,emissivemap_fragment:yv,emissivemap_pars_fragment:_v,colorspace_fragment:Mv,colorspace_pars_fragment:bv,envmap_fragment:wv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:Tv,envmap_pars_vertex:Av,envmap_physical_pars_fragment:zv,envmap_vertex:Ev,fog_vertex:Cv,fog_pars_vertex:Rv,fog_fragment:Pv,fog_pars_fragment:Iv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Dv,lights_lambert_fragment:Uv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Fv,lights_toon_fragment:Ov,lights_toon_pars_fragment:Bv,lights_phong_fragment:kv,lights_phong_pars_fragment:Vv,lights_physical_fragment:Hv,lights_physical_pars_fragment:Gv,lights_fragment_begin:Wv,lights_fragment_maps:Xv,lights_fragment_end:qv,logdepthbuf_fragment:Yv,logdepthbuf_pars_fragment:Kv,logdepthbuf_pars_vertex:Zv,logdepthbuf_vertex:$v,map_fragment:Jv,map_pars_fragment:jv,map_particle_fragment:Qv,map_particle_pars_fragment:tx,metalnessmap_fragment:ex,metalnessmap_pars_fragment:nx,morphinstance_vertex:ix,morphcolor_vertex:rx,morphnormal_vertex:sx,morphtarget_pars_vertex:ox,morphtarget_vertex:ax,normal_fragment_begin:lx,normal_fragment_maps:cx,normal_pars_fragment:hx,normal_pars_vertex:ux,normal_vertex:fx,normalmap_pars_fragment:dx,clearcoat_normal_fragment_begin:px,clearcoat_normal_fragment_maps:mx,clearcoat_pars_fragment:gx,iridescence_pars_fragment:vx,opaque_fragment:xx,packing:yx,premultiplied_alpha_fragment:_x,project_vertex:Mx,dithering_fragment:bx,dithering_pars_fragment:wx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Ex,shadowmap_vertex:Cx,shadowmask_pars_fragment:Rx,skinbase_vertex:Px,skinning_pars_vertex:Ix,skinning_vertex:Lx,skinnormal_vertex:Dx,specularmap_fragment:Ux,specularmap_pars_fragment:Nx,tonemapping_fragment:Fx,tonemapping_pars_fragment:zx,transmission_fragment:Ox,transmission_pars_fragment:Bx,uv_pars_fragment:kx,uv_pars_vertex:Vx,uv_vertex:Hx,worldpos_vertex:Gx,background_vert:Wx,background_frag:Xx,backgroundCube_vert:qx,backgroundCube_frag:Yx,cube_vert:Kx,cube_frag:Zx,depth_vert:$x,depth_frag:Jx,distanceRGBA_vert:jx,distanceRGBA_frag:Qx,equirect_vert:t1,equirect_frag:e1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:r1,meshbasic_frag:s1,meshlambert_vert:o1,meshlambert_frag:a1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:f1,meshphong_frag:d1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:v1,points_vert:x1,points_frag:y1,shadow_vert:_1,shadow_frag:M1,sprite_vert:b1,sprite_frag:w1},yt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},yi={basic:{uniforms:xn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:xn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:xn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:xn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:xn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:xn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:xn([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:xn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:xn([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:xn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:xn([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:xn([yt.common,yt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:xn([yt.lights,yt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};yi.physical={uniforms:xn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Aa={r:0,b:0,g:0},Or=new En,S1=new se;function T1(n,t,e,i,r,s,o){let a=new oe(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1,b=g(M);b===null?m(a,l):b&&b.isColor&&(m(b,1),v=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===bl)?(u===void 0&&(u=new Qt(new Kr(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:Gs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Or.copy(v.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(Or)),u.material.toneMapped=me.getTransfer(b.colorSpace)!==Ce,(h!==b||f!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Qt(new oi(2,2),new le({name:"BackgroundMaterial",uniforms:Gs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=me.getTransfer(b.colorSpace)!==Ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,v){M.getRGB(Aa,ip(n)),i.buffers.color.setClear(Aa.r,Aa.g,Aa.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:p}}function A1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(y,w,k,F,V){let K=!1,D=h(F,k,w);s!==D&&(s=D,c(s.object)),K=d(y,F,k,V),K&&g(y,F,k,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,b(y,w,k,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,w,k){let F=k.wireframe===!0,V=i[y.id];V===void 0&&(V={},i[y.id]=V);let K=V[w.id];K===void 0&&(K={},V[w.id]=K);let D=K[F];return D===void 0&&(D=f(l()),K[F]=D),D}function f(y){let w=[],k=[],F=[];for(let V=0;V<e;V++)w[V]=0,k[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:k,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,w,k,F){let V=s.attributes,K=w.attributes,D=0,X=k.getAttributes();for(let B in X)if(X[B].location>=0){let ht=V[B],lt=K[B];if(lt===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),ht===void 0||ht.attribute!==lt||lt&&ht.data!==lt.data)return!0;D++}return s.attributesNum!==D||s.index!==F}function g(y,w,k,F){let V={},K=w.attributes,D=0,X=k.getAttributes();for(let B in X)if(X[B].location>=0){let ht=K[B];ht===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));let lt={};lt.attribute=ht,ht&&ht.data&&(lt.data=ht.data),V[B]=lt,D++}s.attributes=V,s.attributesNum=D,s.index=F}function x(){let y=s.newAttributes;for(let w=0,k=y.length;w<k;w++)y[w]=0}function p(y){m(y,0)}function m(y,w){let k=s.newAttributes,F=s.enabledAttributes,V=s.attributeDivisors;k[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),V[y]!==w&&(n.vertexAttribDivisor(y,w),V[y]=w)}function M(){let y=s.newAttributes,w=s.enabledAttributes;for(let k=0,F=w.length;k<F;k++)w[k]!==y[k]&&(n.disableVertexAttribArray(k),w[k]=0)}function v(y,w,k,F,V,K,D){D===!0?n.vertexAttribIPointer(y,w,k,V,K):n.vertexAttribPointer(y,w,k,F,V,K)}function b(y,w,k,F){x();let V=F.attributes,K=k.getAttributes(),D=w.defaultAttributeValues;for(let X in K){let B=K[X];if(B.location>=0){let j=V[X];if(j===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){let ht=j.normalized,lt=j.itemSize,Lt=t.get(j);if(Lt===void 0)continue;let qt=Lt.buffer,Z=Lt.type,nt=Lt.bytesPerElement,St=Z===n.INT||Z===n.UNSIGNED_INT||j.gpuType===xu;if(j.isInterleavedBufferAttribute){let gt=j.data,zt=gt.stride,Dt=j.offset;if(gt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<B.locationSize;Ht++)m(B.location+Ht,gt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ht=0;Ht<B.locationSize;Ht++)p(B.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let Ht=0;Ht<B.locationSize;Ht++)v(B.location+Ht,lt/B.locationSize,Z,ht,zt*nt,(Dt+lt/B.locationSize*Ht)*nt,St)}else{if(j.isInstancedBufferAttribute){for(let gt=0;gt<B.locationSize;gt++)m(B.location+gt,j.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let gt=0;gt<B.locationSize;gt++)p(B.location+gt);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let gt=0;gt<B.locationSize;gt++)v(B.location+gt,lt/B.locationSize,Z,ht,lt*nt,lt/B.locationSize*gt*nt,St)}}else if(D!==void 0){let ht=D[X];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(B.location,ht);break;case 3:n.vertexAttrib3fv(B.location,ht);break;case 4:n.vertexAttrib4fv(B.location,ht);break;default:n.vertexAttrib1fv(B.location,ht)}}}}M()}function R(){I();for(let y in i){let w=i[y];for(let k in w){let F=w[k];for(let V in F)u(F[V].object),delete F[V];delete w[k]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;let w=i[y.id];for(let k in w){let F=w[k];for(let V in F)u(F[V].object),delete F[V];delete w[k]}delete i[y.id]}function A(y){for(let w in i){let k=i[w];if(k[y.id]===void 0)continue;let F=k[y.id];for(let V in F)u(F[V].object),delete F[V];delete k[y.id]}}function I(){z(),o=!0,s!==r&&(s=r,c(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:z,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function E1(n,t,e){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];for(let x=0;x<f.length;x++)e.update(g,i,f[x])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function C1(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==ri&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Vi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_i&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:R,maxSamples:T}}function R1(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Bi,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let M=s?0:i,v=M*4,b=m.clippingState||null;l.value=b,b=u(g,f,v,d);for(let R=0;R!==v;++R)b[R]=e[R];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,b=d;v!==x;++v,b+=4)o.copy(h[v]).applyMatrix4(M,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function P1(n){let t=new WeakMap;function e(o,a){return a===oh?o.mapping=Bs:a===ah&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===oh||a===ah)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vh(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Gi=class extends ja{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ls=4,ad=[.125,.215,.35,.446,.526,.582],Gr=20,Hc=new Gi,ld=new oe,Gc=null,Wc=0,Xc=0,qc=!1,kr=(1+Math.sqrt(5))/2,Ps=1/kr,cd=[new P(-kr,Ps,0),new P(kr,Ps,0),new P(-Ps,0,kr),new P(Ps,0,kr),new P(0,kr,-Ps),new P(0,kr,Ps),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],tl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gc,Wc,Xc),this._renderer.xr.enabled=qc,t.scissorTest=!1,Ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:Fo,format:ri,colorSpace:br,depthBuffer:!1},r=hd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I1(s)),this._blurMaterial=L1(s,t,e)}return r}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Hc)}_sceneToCubeUV(t,e,i,r){let a=new yn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(ld),u.toneMapping=gr,u.autoClear=!1;let d=new _r({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new Qt(new Kr,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(ld),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;Ea(r,M*v,m>2?v:0,v,v),u.setRenderTarget(r),x&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Bs||t.mapping===ks;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ud());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Ea(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Hc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=cd[(r-s-1)%cd.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Qt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Gr-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Gr;p>Gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gr}`);let m=[],M=0;for(let A=0;A<Gr;++A){let I=A/x,z=Math.exp(-I*I/2);m.push(z),A===0?M+=z:A<p&&(M+=2*z)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let b=this._sizeLods[r],R=3*b*(r>v-Ls?r-v+Ls:0),T=4*(this._cubeSize-b);Ea(e,R,T,3*b,2*b),l.setRenderTarget(e),l.render(h,Hc)}};function I1(n){let t=[],e=[],i=[],r=n,s=n-Ls+1+ad.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Ls?l=ad[o-n+Ls-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*d),v=new Float32Array(p*g*d),b=new Float32Array(m*g*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,I=T>2?0:-1,z=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];M.set(z,x*g*T),v.set(f,p*g*T);let y=[T,T,T,T,T,T];b.set(y,m*g*T)}let R=new be;R.setAttribute("position",new ge(M,x)),R.setAttribute("uv",new ge(v,p)),R.setAttribute("faceIndex",new ge(b,m)),t.push(R),r>Ls&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function hd(n,t,e){let i=new Nn(n,t,e);return i.texture.mapping=bl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ea(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function L1(n,t,e){let i=new Float32Array(Gr),r=new P(0,1,0);return new le({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ud(){return new le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function fd(){return new le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Au(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function D1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===oh||l===ah,u=l===Bs||l===ks;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new tl(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new tl(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function U1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Va("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function N1(n,t,e,i){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],n.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let v=0,b=M.length;v<b;v+=3){let R=M[v+0],T=M[v+1],A=M[v+2];f.push(R,T,T,A,A,R)}}else if(g!==void 0){let M=g.array;x=g.version;for(let v=0,b=M.length/3-1;v<b;v+=3){let R=v+0,T=v+1,A=v+2;f.push(R,T,T,A,A,R)}}else return;let p=new(ep(f)?Ja:$a)(f,1);p.version=x;let m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function F1(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,i,1)}function h(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let m=0;for(let M=0;M<g;M++)m+=d[M];for(let M=0;M<x.length;M++)e.update(m,i,x[M])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function z1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function O1(n,t,e){let i=new WeakMap,r=new Be;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let z=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let b=a.attributes.position.count*v,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*R*4*h),A=new Ka(T,b,R,h);A.type=_i,A.needsUpdate=!0;let I=v*4;for(let y=0;y<h;y++){let w=p[y],k=m[y],F=M[y],V=b*R*4*y;for(let K=0;K<w.count;K++){let D=K*I;d===!0&&(r.fromBufferAttribute(w,K),T[V+D+0]=r.x,T[V+D+1]=r.y,T[V+D+2]=r.z,T[V+D+3]=0),g===!0&&(r.fromBufferAttribute(k,K),T[V+D+4]=r.x,T[V+D+5]=r.y,T[V+D+6]=r.z,T[V+D+7]=0),x===!0&&(r.fromBufferAttribute(F,K),T[V+D+8]=r.x,T[V+D+9]=r.y,T[V+D+10]=r.z,T[V+D+11]=F.itemSize===4?r.w:1)}}f={count:h,texture:A,size:new ct(b,R)},i.set(a,f),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function B1(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var el=class extends fn{constructor(t,e,i,r,s,o,a,l,c,u=Ns){if(u!==Ns&&u!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ns&&(i=qr),i===void 0&&u===Hs&&(i=Vs),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sp=new fn,dd=new el(1,1),op=new Ka,ap=new Bh,lp=new Qa,pd=[],md=[],gd=new Float32Array(16),vd=new Float32Array(9),xd=new Float32Array(4);function Ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=pd[r];if(s===void 0&&(s=new Float32Array(r),pd[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sl(n,t){let e=md[t];e===void 0&&(e=new Int32Array(t),md[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function k1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function V1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function H1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function G1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function W1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;xd.set(i),n.uniformMatrix2fv(this.addr,!1,xd),Ye(e,i)}}function X1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;vd.set(i),n.uniformMatrix3fv(this.addr,!1,vd),Ye(e,i)}}function q1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;gd.set(i),n.uniformMatrix4fv(this.addr,!1,gd),Ye(e,i)}}function Y1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function J1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function ey(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(dd.compareFunction=Qd,s=dd):s=sp,e.setTexture2D(t||s,r)}function ny(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||ap,r)}function iy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||lp,r)}function ry(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||op,r)}function sy(n){switch(n){case 5126:return k1;case 35664:return V1;case 35665:return H1;case 35666:return G1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return K1;case 35668:case 35672:return Z1;case 35669:case 35673:return $1;case 5125:return J1;case 36294:return j1;case 36295:return Q1;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return ry}}function oy(n,t){n.uniform1fv(this.addr,t)}function ay(n,t){let e=Ks(t,this.size,2);n.uniform2fv(this.addr,e)}function ly(n,t){let e=Ks(t,this.size,3);n.uniform3fv(this.addr,e)}function cy(n,t){let e=Ks(t,this.size,4);n.uniform4fv(this.addr,e)}function hy(n,t){let e=Ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function uy(n,t){let e=Ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fy(n,t){let e=Ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function dy(n,t){n.uniform1iv(this.addr,t)}function py(n,t){n.uniform2iv(this.addr,t)}function my(n,t){n.uniform3iv(this.addr,t)}function gy(n,t){n.uniform4iv(this.addr,t)}function vy(n,t){n.uniform1uiv(this.addr,t)}function xy(n,t){n.uniform2uiv(this.addr,t)}function yy(n,t){n.uniform3uiv(this.addr,t)}function _y(n,t){n.uniform4uiv(this.addr,t)}function My(n,t,e){let i=this.cache,r=t.length,s=Sl(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||sp,s[o])}function by(n,t,e){let i=this.cache,r=t.length,s=Sl(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||ap,s[o])}function wy(n,t,e){let i=this.cache,r=t.length,s=Sl(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||lp,s[o])}function Sy(n,t,e){let i=this.cache,r=t.length,s=Sl(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||op,s[o])}function Ty(n){switch(n){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return vy;case 36294:return xy;case 36295:return yy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Sy}}var Hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=sy(e.type)}},Gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ty(e.type)}},Wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function yd(n,t){n.seq.push(t),n.map[t.id]=t}function Ay(n,t,e){let i=n.name,r=i.length;for(Yc.lastIndex=0;;){let s=Yc.exec(i),o=Yc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){yd(e,c===void 0?new Hh(a,n,t):new Gh(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Wh(a),yd(e,h)),e=h}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Ay(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function _d(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ey=37297,Cy=0;function Ry(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Py(n){let t=me.getPrimaries(me.workingColorSpace),e=me.getPrimaries(n),i;switch(t===e?i="":t===Xa&&e===Wa?i="LinearDisplayP3ToLinearSRGB":t===Wa&&e===Xa&&(i="LinearSRGBToLinearDisplayP3"),n){case br:case wl:return[i,"LinearTransferOETF"];case Xn:case Su:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Md(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Ry(n.getShaderSource(t),o)}else return r}function Iy(n,t){let e=Py(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ly(n,t){let e;switch(t){case k0:e="Linear";break;case V0:e="Reinhard";break;case H0:e="Cineon";break;case G0:e="ACESFilmic";break;case X0:e="AgX";break;case q0:e="Neutral";break;case W0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ca=new P;function Dy(){me.getLuminanceCoefficients(Ca);let n=Ca.x.toFixed(4),t=Ca.y.toFixed(4),e=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function Ny(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function go(n){return n!==""}function bd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(n){return n.replace(zy,By)}var Oy=new Map;function By(n,t){let e=Jt[t];if(e===void 0){let i=Oy.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xh(e)}var ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(n){return n.replace(ky,Vy)}function Vy(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Td(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Hy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===y0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function Gy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case ks:t="ENVMAP_TYPE_CUBE";break;case bl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function Xy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hd:t="ENVMAP_BLENDING_MULTIPLY";break;case O0:t="ENVMAP_BLENDING_MIX";break;case B0:t="ENVMAP_BLENDING_ADD";break}return t}function qy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Yy(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Hy(e),c=Gy(e),u=Wy(e),h=Xy(e),f=qy(e),d=Uy(e),g=Ny(s),x=r.createProgram(),p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(go).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(go).join(`
`),m.length>0&&(m+=`
`)):(p=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),m=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gr?"#define TONE_MAPPING":"",e.toneMapping!==gr?Jt.tonemapping_pars_fragment:"",e.toneMapping!==gr?Ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Iy("linearToOutputTexel",e.outputColorSpace),Dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),o=Xh(o),o=bd(o,e),o=wd(o,e),a=Xh(a),a=bd(a,e),a=wd(a,e),o=Sd(o),a=Sd(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=M+p+o,b=M+m+a,R=_d(r,r.VERTEX_SHADER,v),T=_d(r,r.FRAGMENT_SHADER,b);r.attachShader(x,R),r.attachShader(x,T),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(w){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(x).trim(),F=r.getShaderInfoLog(R).trim(),V=r.getShaderInfoLog(T).trim(),K=!0,D=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,R,T);else{let X=Md(r,R,"vertex"),B=Md(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+X+`
`+B)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||V==="")&&(D=!1);D&&(w.diagnostics={runnable:K,programLog:k,vertexShader:{log:F,prefix:p},fragmentShader:{log:V,prefix:m}})}r.deleteShader(R),r.deleteShader(T),I=new zs(r,x),z=Fy(r,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let z;this.getAttributes=function(){return z===void 0&&A(this),z};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,Ey)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}var Ky=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yh(t),e.set(t,i)),i}},Yh=class{constructor(t){this.id=Ky++,this.code=t,this.usedTimes=0}};function Zy(n,t,e,i,r,s,o){let a=new Ao,l=new qh,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,d=r.vertexTextures,g=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,w,k,F,V){let K=F.fog,D=V.geometry,X=y.isMeshStandardMaterial?F.environment:null,B=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),j=B&&B.mapping===bl?B.image.height:null,ht=x[y.type];y.precision!==null&&(g=r.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));let lt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Lt=lt!==void 0?lt.length:0,qt=0;D.morphAttributes.position!==void 0&&(qt=1),D.morphAttributes.normal!==void 0&&(qt=2),D.morphAttributes.color!==void 0&&(qt=3);let Z,nt,St,gt;if(ht){let Tn=yi[ht];Z=Tn.vertexShader,nt=Tn.fragmentShader}else Z=y.vertexShader,nt=y.fragmentShader,l.update(y),St=l.getVertexShaderID(y),gt=l.getFragmentShaderID(y);let zt=n.getRenderTarget(),Dt=V.isInstancedMesh===!0,Ht=V.isBatchedMesh===!0,Kt=!!y.map,Q=!!y.matcap,C=!!B,tt=!!y.aoMap,it=!!y.lightMap,et=!!y.bumpMap,rt=!!y.normalMap,ut=!!y.displacementMap,ot=!!y.emissiveMap,E=!!y.metalnessMap,_=!!y.roughnessMap,U=y.anisotropy>0,q=y.clearcoat>0,J=y.dispersion>0,Y=y.iridescence>0,bt=y.sheen>0,pt=y.transmission>0,_t=U&&!!y.anisotropyMap,te=q&&!!y.clearcoatMap,st=q&&!!y.clearcoatNormalMap,Mt=q&&!!y.clearcoatRoughnessMap,kt=Y&&!!y.iridescenceMap,Gt=Y&&!!y.iridescenceThicknessMap,Et=bt&&!!y.sheenColorMap,re=bt&&!!y.sheenRoughnessMap,Yt=!!y.specularMap,ve=!!y.specularColorMap,L=!!y.specularIntensityMap,ft=pt&&!!y.transmissionMap,W=pt&&!!y.thicknessMap,$=!!y.gradientMap,vt=!!y.alphaMap,wt=y.alphaTest>0,ee=!!y.alphaHash,Ue=!!y.extensions,Sn=gr;y.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(Sn=n.toneMapping);let he={shaderID:ht,shaderType:y.type,shaderName:y.name,vertexShader:Z,fragmentShader:nt,defines:y.defines,customVertexShaderID:St,customFragmentShaderID:gt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Ht,batchingColor:Ht&&V._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&V.instanceColor!==null,instancingMorph:Dt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:br,alphaToCoverage:!!y.alphaToCoverage,map:Kt,matcap:Q,envMap:C,envMapMode:C&&B.mapping,envMapCubeUVHeight:j,aoMap:tt,lightMap:it,bumpMap:et,normalMap:rt,displacementMap:d&&ut,emissiveMap:ot,normalMapObjectSpace:rt&&y.normalMapType===J0,normalMapTangentSpace:rt&&y.normalMapType===$0,metalnessMap:E,roughnessMap:_,anisotropy:U,anisotropyMap:_t,clearcoat:q,clearcoatMap:te,clearcoatNormalMap:st,clearcoatRoughnessMap:Mt,dispersion:J,iridescence:Y,iridescenceMap:kt,iridescenceThicknessMap:Gt,sheen:bt,sheenColorMap:Et,sheenRoughnessMap:re,specularMap:Yt,specularColorMap:ve,specularIntensityMap:L,transmission:pt,transmissionMap:ft,thicknessMap:W,gradientMap:$,opaque:y.transparent===!1&&y.blending===Us&&y.alphaToCoverage===!1,alphaMap:vt,alphaTest:wt,alphaHash:ee,combine:y.combine,mapUv:Kt&&p(y.map.channel),aoMapUv:tt&&p(y.aoMap.channel),lightMapUv:it&&p(y.lightMap.channel),bumpMapUv:et&&p(y.bumpMap.channel),normalMapUv:rt&&p(y.normalMap.channel),displacementMapUv:ut&&p(y.displacementMap.channel),emissiveMapUv:ot&&p(y.emissiveMap.channel),metalnessMapUv:E&&p(y.metalnessMap.channel),roughnessMapUv:_&&p(y.roughnessMap.channel),anisotropyMapUv:_t&&p(y.anisotropyMap.channel),clearcoatMapUv:te&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:st&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(y.sheenRoughnessMap.channel),specularMapUv:Yt&&p(y.specularMap.channel),specularColorMapUv:ve&&p(y.specularColorMap.channel),specularIntensityMapUv:L&&p(y.specularIntensityMap.channel),transmissionMapUv:ft&&p(y.transmissionMap.channel),thicknessMapUv:W&&p(y.thicknessMap.channel),alphaMapUv:vt&&p(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(rt||U),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!D.attributes.uv&&(Kt||vt),fog:!!K,useFog:y.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:V.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:qt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Sn,decodeVideoTexture:Kt&&y.map.isVideoTexture===!0&&me.getTransfer(y.map.colorSpace)===Ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ie,flipSided:y.side===un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ue&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&y.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function M(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let k in y.defines)w.push(k),w.push(y.defines[k]);return y.isRawShaderMaterial===!1&&(v(w,y),b(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function v(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function b(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),y.push(a.mask)}function R(y){let w=x[y.type],k;if(w){let F=yi[w];k=Bg.clone(F.uniforms)}else k=y.uniforms;return k}function T(y,w){let k;for(let F=0,V=u.length;F<V;F++){let K=u[F];if(K.cacheKey===w){k=K,++k.usedTimes;break}}return k===void 0&&(k=new Yy(n,w,y,s),u.push(k)),k}function A(y){if(--y.usedTimes===0){let w=u.indexOf(y);u[w]=u[u.length-1],u.pop(),y.destroy()}}function I(y){l.remove(y)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:R,acquireProgram:T,releaseProgram:A,releaseShaderCache:I,programs:u,dispose:z}}function $y(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Jy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ad(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ed(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(h,f,d,g,x,p){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),t++,m}function a(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?i.push(m):d.transparent===!0?r.push(m):e.push(m)}function l(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?i.unshift(m):d.transparent===!0?r.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||Jy),i.length>1&&i.sort(f||Ad),r.length>1&&r.sort(f||Ad)}function u(){for(let h=t,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function jy(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new Ed,n.set(i,[o])):r>=s.length?(o=new Ed,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Qy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new oe};break;case"SpotLight":e={position:new P,direction:new P,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function t_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var e_=0;function n_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function i_(n){let t=new Qy,e=t_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let r=new P,s=new se,o=new se;function a(c){let u=0,h=0,f=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,M=0,v=0,b=0,R=0,T=0,A=0;c.sort(n_);for(let z=0,y=c.length;z<y;z++){let w=c[z],k=w.color,F=w.intensity,V=w.distance,K=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=k.r*F,h+=k.g*F,f+=k.b*F;else if(w.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(w.sh.coefficients[D],F);A++}else if(w.isDirectionalLight){let D=t.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let X=w.shadow,B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=w.shadow.matrix,M++}i.directional[d]=D,d++}else if(w.isSpotLight){let D=t.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(k).multiplyScalar(F),D.distance=V,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,i.spot[x]=D;let X=w.shadow;if(w.map&&(i.spotLightMap[R]=w.map,R++,X.updateMatrices(w),w.castShadow&&T++),i.spotLightMatrix[x]=X.matrix,w.castShadow){let B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=K,b++}x++}else if(w.isRectAreaLight){let D=t.get(w);D.color.copy(k).multiplyScalar(F),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),i.rectArea[p]=D,p++}else if(w.isPointLight){let D=t.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){let X=w.shadow,B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=w.shadow.matrix,v++}i.point[g]=D,g++}else if(w.isHemisphereLight){let D=t.get(w);D.skyColor.copy(w.color).multiplyScalar(F),D.groundColor.copy(w.groundColor).multiplyScalar(F),i.hemi[m]=D,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==M||I.numPointShadows!==v||I.numSpotShadows!==b||I.numSpotMaps!==R||I.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=M,I.numPointShadows=v,I.numSpotShadows=b,I.numSpotMaps=R,I.numLightProbes=A,i.version=e_++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let v=c[m];if(v.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),h++}else if(v.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Cd(n){let t=new i_(n),e=[],i=[];function r(u){c.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function r_(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Cd(n),t.set(r,[a])):s>=o.length?(a=new Cd(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Kh=class extends Yr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zh=class extends Yr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function a_(n,t,e){let i=new Ws,r=new ct,s=new ct,o=new Be,a=new Kh({depthPacking:Z0}),l=new Zh,c={},u=e.maxTextureSize,h={[wi]:un,[un]:wi,[Ie]:Ie},f=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:s_,fragmentShader:o_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vd;let m=this.type;this.render=function(T,A,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let z=n.getRenderTarget(),y=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Mi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=m!==Oi&&this.type===Oi,V=m===Oi&&this.type!==Oi;for(let K=0,D=T.length;K<D;K++){let X=T[K],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let j=B.getFrameExtents();if(r.multiply(j),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,B.mapSize.y=s.y)),B.map===null||F===!0||V===!0){let lt=this.type!==Oi?{minFilter:hn,magFilter:hn}:{};B.map!==null&&B.map.dispose(),B.map=new Nn(r.x,r.y,lt),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let ht=B.getViewportCount();for(let lt=0;lt<ht;lt++){let Lt=B.getViewport(lt);o.set(s.x*Lt.x,s.y*Lt.y,s.x*Lt.z,s.y*Lt.w),k.viewport(o),B.updateMatrices(X,lt),i=B.getFrustum(),b(A,I,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Oi&&M(B,I),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(z,y,w)};function M(T,A){let I=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Nn(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,I,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,I,d,x,null)}function v(T,A,I,z){let y=null,w=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)y=w;else if(y=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=y.uuid,F=A.uuid,V=c[k];V===void 0&&(V={},c[k]=V);let K=V[F];K===void 0&&(K=y.clone(),V[F]=K,A.addEventListener("dispose",R)),y=K}if(y.visible=A.visible,y.wireframe=A.wireframe,z===Oi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=n.properties.get(y);k.light=I}return y}function b(T,A,I,z,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Oi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let F=t.update(T),V=T.material;if(Array.isArray(V)){let K=F.groups;for(let D=0,X=K.length;D<X;D++){let B=K[D],j=V[B.materialIndex];if(j&&j.visible){let ht=v(T,j,z,y);T.onBeforeShadow(n,T,A,I,F,ht,B),n.renderBufferDirect(I,null,F,ht,T,B),T.onAfterShadow(n,T,A,I,F,ht,B)}}}else if(V.visible){let K=v(T,V,z,y);T.onBeforeShadow(n,T,A,I,F,K,null),n.renderBufferDirect(I,null,F,K,T,null),T.onAfterShadow(n,T,A,I,F,K,null)}}let k=T.children;for(let F=0,V=k.length;F<V;F++)b(k[F],A,I,z,y)}function R(T){T.target.removeEventListener("dispose",R);for(let I in c){let z=c[I],y=T.target.uuid;y in z&&(z[y].dispose(),delete z[y])}}}var l_={[Qc]:th,[eh]:rh,[nh]:sh,[Os]:ih,[th]:Qc,[rh]:eh,[sh]:nh,[ih]:Os};function c_(n){function t(){let L=!1,ft=new Be,W=null,$=new Be(0,0,0,0);return{setMask:function(vt){W!==vt&&!L&&(n.colorMask(vt,vt,vt,vt),W=vt)},setLocked:function(vt){L=vt},setClear:function(vt,wt,ee,Ue,Sn){Sn===!0&&(vt*=Ue,wt*=Ue,ee*=Ue),ft.set(vt,wt,ee,Ue),$.equals(ft)===!1&&(n.clearColor(vt,wt,ee,Ue),$.copy(ft))},reset:function(){L=!1,W=null,$.set(-1,0,0,0)}}}function e(){let L=!1,ft=!1,W=null,$=null,vt=null;return{setReversed:function(wt){ft=wt},setTest:function(wt){wt?St(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(wt){W!==wt&&!L&&(n.depthMask(wt),W=wt)},setFunc:function(wt){if(ft&&(wt=l_[wt]),$!==wt){switch(wt){case Qc:n.depthFunc(n.NEVER);break;case th:n.depthFunc(n.ALWAYS);break;case eh:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case nh:n.depthFunc(n.EQUAL);break;case ih:n.depthFunc(n.GEQUAL);break;case rh:n.depthFunc(n.GREATER);break;case sh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=wt}},setLocked:function(wt){L=wt},setClear:function(wt){vt!==wt&&(n.clearDepth(wt),vt=wt)},reset:function(){L=!1,W=null,$=null,vt=null}}}function i(){let L=!1,ft=null,W=null,$=null,vt=null,wt=null,ee=null,Ue=null,Sn=null;return{setTest:function(he){L||(he?St(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(he){ft!==he&&!L&&(n.stencilMask(he),ft=he)},setFunc:function(he,Tn,Li){(W!==he||$!==Tn||vt!==Li)&&(n.stencilFunc(he,Tn,Li),W=he,$=Tn,vt=Li)},setOp:function(he,Tn,Li){(wt!==he||ee!==Tn||Ue!==Li)&&(n.stencilOp(he,Tn,Li),wt=he,ee=Tn,Ue=Li)},setLocked:function(he){L=he},setClear:function(he){Sn!==he&&(n.clearStencil(he),Sn=he)},reset:function(){L=!1,ft=null,W=null,$=null,vt=null,wt=null,ee=null,Ue=null,Sn=null}}}let r=new t,s=new e,o=new i,a=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,f=[],d=null,g=!1,x=null,p=null,m=null,M=null,v=null,b=null,R=null,T=new oe(0,0,0),A=0,I=!1,z=null,y=null,w=null,k=null,F=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,D=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(X)[1]),K=D>=1):X.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),K=D>=2);let B=null,j={},ht=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),Lt=new Be().fromArray(ht),qt=new Be().fromArray(lt);function Z(L,ft,W,$){let vt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(L,wt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<W;ee++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(ft+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return wt}let nt={};nt[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),St(n.DEPTH_TEST),s.setFunc(Os),it(!1),et(Nf),St(n.CULL_FACE),C(Mi);function St(L){c[L]!==!0&&(n.enable(L),c[L]=!0)}function gt(L){c[L]!==!1&&(n.disable(L),c[L]=!1)}function zt(L,ft){return u[L]!==ft?(n.bindFramebuffer(L,ft),u[L]=ft,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ft),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Dt(L,ft){let W=f,$=!1;if(L){W=h.get(ft),W===void 0&&(W=[],h.set(ft,W));let vt=L.textures;if(W.length!==vt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,ee=vt.length;wt<ee;wt++)W[wt]=n.COLOR_ATTACHMENT0+wt;W.length=vt.length,$=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,$=!0);$&&n.drawBuffers(W)}function Ht(L){return d!==L?(n.useProgram(L),d=L,!0):!1}let Kt={[Vr]:n.FUNC_ADD,[M0]:n.FUNC_SUBTRACT,[b0]:n.FUNC_REVERSE_SUBTRACT};Kt[w0]=n.MIN,Kt[S0]=n.MAX;let Q={[T0]:n.ZERO,[A0]:n.ONE,[E0]:n.SRC_COLOR,[Jc]:n.SRC_ALPHA,[D0]:n.SRC_ALPHA_SATURATE,[I0]:n.DST_COLOR,[R0]:n.DST_ALPHA,[C0]:n.ONE_MINUS_SRC_COLOR,[jc]:n.ONE_MINUS_SRC_ALPHA,[L0]:n.ONE_MINUS_DST_COLOR,[P0]:n.ONE_MINUS_DST_ALPHA,[U0]:n.CONSTANT_COLOR,[N0]:n.ONE_MINUS_CONSTANT_COLOR,[F0]:n.CONSTANT_ALPHA,[z0]:n.ONE_MINUS_CONSTANT_ALPHA};function C(L,ft,W,$,vt,wt,ee,Ue,Sn,he){if(L===Mi){g===!0&&(gt(n.BLEND),g=!1);return}if(g===!1&&(St(n.BLEND),g=!0),L!==_0){if(L!==x||he!==I){if((p!==Vr||v!==Vr)&&(n.blendEquation(n.FUNC_ADD),p=Vr,v=Vr),he)switch(L){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xr:n.blendFunc(n.ONE,n.ONE);break;case Ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}m=null,M=null,b=null,R=null,T.set(0,0,0),A=0,x=L,I=he}return}vt=vt||ft,wt=wt||W,ee=ee||$,(ft!==p||vt!==v)&&(n.blendEquationSeparate(Kt[ft],Kt[vt]),p=ft,v=vt),(W!==m||$!==M||wt!==b||ee!==R)&&(n.blendFuncSeparate(Q[W],Q[$],Q[wt],Q[ee]),m=W,M=$,b=wt,R=ee),(Ue.equals(T)===!1||Sn!==A)&&(n.blendColor(Ue.r,Ue.g,Ue.b,Sn),T.copy(Ue),A=Sn),x=L,I=!1}function tt(L,ft){L.side===Ie?gt(n.CULL_FACE):St(n.CULL_FACE);let W=L.side===un;ft&&(W=!W),it(W),L.blending===Us&&L.transparent===!1?C(Mi):C(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),r.setMask(L.colorWrite);let $=L.stencilWrite;o.setTest($),$&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ut(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(L){z!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),z=L)}function et(L){L!==v0?(St(n.CULL_FACE),L!==y&&(L===Nf?n.cullFace(n.BACK):L===x0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),y=L}function rt(L){L!==w&&(K&&n.lineWidth(L),w=L)}function ut(L,ft,W){L?(St(n.POLYGON_OFFSET_FILL),(k!==ft||F!==W)&&(n.polygonOffset(ft,W),k=ft,F=W)):gt(n.POLYGON_OFFSET_FILL)}function ot(L){L?St(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function E(L){L===void 0&&(L=n.TEXTURE0+V-1),B!==L&&(n.activeTexture(L),B=L)}function _(L,ft,W){W===void 0&&(B===null?W=n.TEXTURE0+V-1:W=B);let $=j[W];$===void 0&&($={type:void 0,texture:void 0},j[W]=$),($.type!==L||$.texture!==ft)&&(B!==W&&(n.activeTexture(W),B=W),n.bindTexture(L,ft||nt[L]),$.type=L,$.texture=ft)}function U(){let L=j[B];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Gt(L){Lt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Lt.copy(L))}function Et(L){qt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),qt.copy(L))}function re(L,ft){let W=l.get(ft);W===void 0&&(W=new WeakMap,l.set(ft,W));let $=W.get(L);$===void 0&&($=n.getUniformBlockIndex(ft,L.name),W.set(L,$))}function Yt(L,ft){let $=l.get(ft).get(L);a.get(ft)!==$&&(n.uniformBlockBinding(ft,$,L.__bindingPointIndex),a.set(ft,$))}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},B=null,j={},u={},h=new WeakMap,f=[],d=null,g=!1,x=null,p=null,m=null,M=null,v=null,b=null,R=null,T=new oe(0,0,0),A=0,I=!1,z=null,y=null,w=null,k=null,F=null,Lt.set(0,0,n.canvas.width,n.canvas.height),qt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:St,disable:gt,bindFramebuffer:zt,drawBuffers:Dt,useProgram:Ht,setBlending:C,setMaterial:tt,setFlipSided:it,setCullFace:et,setLineWidth:rt,setPolygonOffset:ut,setScissorTest:ot,activeTexture:E,bindTexture:_,unbindTexture:U,compressedTexImage2D:q,compressedTexImage3D:J,texImage2D:Mt,texImage3D:kt,updateUBOMapping:re,uniformBlockBinding:Yt,texStorage2D:te,texStorage3D:st,texSubImage2D:Y,texSubImage3D:bt,compressedTexSubImage2D:pt,compressedTexSubImage3D:_t,scissor:Gt,viewport:Et,reset:ve}}function Rd(n,t,e,i){let r=h_(i);switch(e){case Yd:return n*t;case Zd:return n*t;case $d:return n*t*2;case zo:return n*t/r.components*r.byteLength;case Mu:return n*t/r.components*r.byteLength;case Jd:return n*t*2/r.components*r.byteLength;case bu:return n*t*2/r.components*r.byteLength;case Kd:return n*t*3/r.components*r.byteLength;case ri:return n*t*4/r.components*r.byteLength;case wu:return n*t*4/r.components*r.byteLength;case Fa:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:case fh:return Math.max(n,16)*Math.max(t,8)/4;case ch:case uh:return Math.max(n,8)*Math.max(t,8)/2;case dh:case ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case bh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Th:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ka:case Ph:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*16;case jd:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Dh:case Uh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h_(n){switch(n){case Vi:case Wd:return{byteLength:1,components:1};case bo:case Xd:case Fo:return{byteLength:2,components:1};case yu:case _u:return{byteLength:2,components:4};case qr:case xu:case _i:return{byteLength:4,components:1};case qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function u_(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return d?new OffscreenCanvas(E,_):So("canvas")}function x(E,_,U){let q=1,J=ot(E);if((J.width>U||J.height>U)&&(q=U/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(q*J.width),bt=Math.floor(q*J.height);h===void 0&&(h=g(Y,bt));let pt=_?g(Y,bt):h;return pt.width=Y,pt.height=bt,pt.getContext("2d").drawImage(E,0,0,Y,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+bt+")."),pt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function p(E){return E.generateMipmaps&&E.minFilter!==hn&&E.minFilter!==on}function m(E){n.generateMipmap(E)}function M(E,_,U,q,J=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=_;if(_===n.RED&&(U===n.FLOAT&&(Y=n.R32F),U===n.HALF_FLOAT&&(Y=n.R16F),U===n.UNSIGNED_BYTE&&(Y=n.R8)),_===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.R8UI),U===n.UNSIGNED_SHORT&&(Y=n.R16UI),U===n.UNSIGNED_INT&&(Y=n.R32UI),U===n.BYTE&&(Y=n.R8I),U===n.SHORT&&(Y=n.R16I),U===n.INT&&(Y=n.R32I)),_===n.RG&&(U===n.FLOAT&&(Y=n.RG32F),U===n.HALF_FLOAT&&(Y=n.RG16F),U===n.UNSIGNED_BYTE&&(Y=n.RG8)),_===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RG8UI),U===n.UNSIGNED_SHORT&&(Y=n.RG16UI),U===n.UNSIGNED_INT&&(Y=n.RG32UI),U===n.BYTE&&(Y=n.RG8I),U===n.SHORT&&(Y=n.RG16I),U===n.INT&&(Y=n.RG32I)),_===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),U===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),U===n.UNSIGNED_INT&&(Y=n.RGB32UI),U===n.BYTE&&(Y=n.RGB8I),U===n.SHORT&&(Y=n.RGB16I),U===n.INT&&(Y=n.RGB32I)),_===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),U===n.UNSIGNED_INT&&(Y=n.RGBA32UI),U===n.BYTE&&(Y=n.RGBA8I),U===n.SHORT&&(Y=n.RGBA16I),U===n.INT&&(Y=n.RGBA32I)),_===n.RGB&&U===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),_===n.RGBA){let bt=J?Ga:me.getTransfer(q);U===n.FLOAT&&(Y=n.RGBA32F),U===n.HALF_FLOAT&&(Y=n.RGBA16F),U===n.UNSIGNED_BYTE&&(Y=bt===Ce?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(E,_){let U;return E?_===null||_===qr||_===Vs?U=n.DEPTH24_STENCIL8:_===_i?U=n.DEPTH32F_STENCIL8:_===bo&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===qr||_===Vs?U=n.DEPTH_COMPONENT24:_===_i?U=n.DEPTH_COMPONENT32F:_===bo&&(U=n.DEPTH_COMPONENT16),U}function b(E,_){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==hn&&E.minFilter!==on?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function R(E){let _=E.target;_.removeEventListener("dispose",R),A(_),_.isVideoTexture&&u.delete(_)}function T(E){let _=E.target;_.removeEventListener("dispose",T),z(_)}function A(E){let _=i.get(E);if(_.__webglInit===void 0)return;let U=E.source,q=f.get(U);if(q){let J=q[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&I(E),Object.keys(q).length===0&&f.delete(U)}i.remove(E)}function I(E){let _=i.get(E);n.deleteTexture(_.__webglTexture);let U=E.source,q=f.get(U);delete q[_.__cacheKey],o.memory.textures--}function z(E){let _=i.get(E);if(E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let J=0;J<_.__webglFramebuffer[q].length;J++)n.deleteFramebuffer(_.__webglFramebuffer[q][J]);else n.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)n.deleteFramebuffer(_.__webglFramebuffer[q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let U=E.textures;for(let q=0,J=U.length;q<J;q++){let Y=i.get(U[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(U[q])}i.remove(E)}let y=0;function w(){y=0}function k(){let E=y;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),y+=1,E}function F(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function V(E,_){let U=i.get(E);if(E.isVideoTexture&&rt(E),E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){let q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{qt(U,E,_);return}}e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+_)}function K(E,_){let U=i.get(E);if(E.version>0&&U.__version!==E.version){qt(U,E,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+_)}function D(E,_){let U=i.get(E);if(E.version>0&&U.__version!==E.version){qt(U,E,_);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+_)}function X(E,_){let U=i.get(E);if(E.version>0&&U.__version!==E.version){Z(U,E,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+_)}let B={[Xr]:n.REPEAT,[Wr]:n.CLAMP_TO_EDGE,[lh]:n.MIRRORED_REPEAT},j={[hn]:n.NEAREST,[Y0]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[yc]:n.LINEAR_MIPMAP_NEAREST,[ii]:n.LINEAR_MIPMAP_LINEAR},ht={[j0]:n.NEVER,[rg]:n.ALWAYS,[Q0]:n.LESS,[Qd]:n.LEQUAL,[tg]:n.EQUAL,[ig]:n.GEQUAL,[eg]:n.GREATER,[ng]:n.NOTEQUAL};function lt(E,_){if(_.type===_i&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===on||_.magFilter===yc||_.magFilter===la||_.magFilter===ii||_.minFilter===on||_.minFilter===yc||_.minFilter===la||_.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,B[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,B[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,B[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,j[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,j[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ht[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===hn||_.minFilter!==la&&_.minFilter!==ii||_.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Lt(E,_){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",R));let q=_.source,J=f.get(q);J===void 0&&(J={},f.set(q,J));let Y=F(_);if(Y!==E.__cacheKey){J[Y]===void 0&&(J[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),J[Y].usedTimes++;let bt=J[E.__cacheKey];bt!==void 0&&(J[E.__cacheKey].usedTimes--,bt.usedTimes===0&&I(_)),E.__cacheKey=Y,E.__webglTexture=J[Y].texture}return U}function qt(E,_,U){let q=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=n.TEXTURE_3D);let J=Lt(E,_),Y=_.source;e.bindTexture(q,E.__webglTexture,n.TEXTURE0+U);let bt=i.get(Y);if(Y.version!==bt.__version||J===!0){e.activeTexture(n.TEXTURE0+U);let pt=me.getPrimaries(me.workingColorSpace),_t=_.colorSpace===mr?null:me.getPrimaries(_.colorSpace),te=_.colorSpace===mr||pt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let st=x(_.image,!1,r.maxTextureSize);st=ut(_,st);let Mt=s.convert(_.format,_.colorSpace),kt=s.convert(_.type),Gt=M(_.internalFormat,Mt,kt,_.colorSpace,_.isVideoTexture);lt(q,_);let Et,re=_.mipmaps,Yt=_.isVideoTexture!==!0,ve=bt.__version===void 0||J===!0,L=Y.dataReady,ft=b(_,st);if(_.isDepthTexture)Gt=v(_.format===Hs,_.type),ve&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,Gt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Gt,st.width,st.height,0,Mt,kt,null));else if(_.isDataTexture)if(re.length>0){Yt&&ve&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,re[0].width,re[0].height);for(let W=0,$=re.length;W<$;W++)Et=re[W],Yt?L&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,Et.width,Et.height,Mt,kt,Et.data):e.texImage2D(n.TEXTURE_2D,W,Gt,Et.width,Et.height,0,Mt,kt,Et.data);_.generateMipmaps=!1}else Yt?(ve&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,st.width,st.height),L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,Mt,kt,st.data)):e.texImage2D(n.TEXTURE_2D,0,Gt,st.width,st.height,0,Mt,kt,st.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Yt&&ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Gt,re[0].width,re[0].height,st.depth);for(let W=0,$=re.length;W<$;W++)if(Et=re[W],_.format!==ri)if(Mt!==null)if(Yt){if(L)if(_.layerUpdates.size>0){let vt=Rd(Et.width,Et.height,_.format,_.type);for(let wt of _.layerUpdates){let ee=Et.data.subarray(wt*vt/Et.data.BYTES_PER_ELEMENT,(wt+1)*vt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,wt,Et.width,Et.height,1,Mt,ee,0,0)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,Et.width,Et.height,st.depth,Mt,Et.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Gt,Et.width,Et.height,st.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?L&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,Et.width,Et.height,st.depth,Mt,kt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,Gt,Et.width,Et.height,st.depth,0,Mt,kt,Et.data)}else{Yt&&ve&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,re[0].width,re[0].height);for(let W=0,$=re.length;W<$;W++)Et=re[W],_.format!==ri?Mt!==null?Yt?L&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,Et.width,Et.height,Mt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,W,Gt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?L&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,Et.width,Et.height,Mt,kt,Et.data):e.texImage2D(n.TEXTURE_2D,W,Gt,Et.width,Et.height,0,Mt,kt,Et.data)}else if(_.isDataArrayTexture)if(Yt){if(ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Gt,st.width,st.height,st.depth),L)if(_.layerUpdates.size>0){let W=Rd(st.width,st.height,_.format,_.type);for(let $ of _.layerUpdates){let vt=st.data.subarray($*W/st.data.BYTES_PER_ELEMENT,($+1)*W/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,st.width,st.height,1,Mt,kt,vt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,kt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,st.width,st.height,st.depth,0,Mt,kt,st.data);else if(_.isData3DTexture)Yt?(ve&&e.texStorage3D(n.TEXTURE_3D,ft,Gt,st.width,st.height,st.depth),L&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,kt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,st.width,st.height,st.depth,0,Mt,kt,st.data);else if(_.isFramebufferTexture){if(ve)if(Yt)e.texStorage2D(n.TEXTURE_2D,ft,Gt,st.width,st.height);else{let W=st.width,$=st.height;for(let vt=0;vt<ft;vt++)e.texImage2D(n.TEXTURE_2D,vt,Gt,W,$,0,Mt,kt,null),W>>=1,$>>=1}}else if(re.length>0){if(Yt&&ve){let W=ot(re[0]);e.texStorage2D(n.TEXTURE_2D,ft,Gt,W.width,W.height)}for(let W=0,$=re.length;W<$;W++)Et=re[W],Yt?L&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,Mt,kt,Et):e.texImage2D(n.TEXTURE_2D,W,Gt,Mt,kt,Et);_.generateMipmaps=!1}else if(Yt){if(ve){let W=ot(st);e.texStorage2D(n.TEXTURE_2D,ft,Gt,W.width,W.height)}L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,kt,st)}else e.texImage2D(n.TEXTURE_2D,0,Gt,Mt,kt,st);p(_)&&m(q),bt.__version=Y.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Z(E,_,U){if(_.image.length!==6)return;let q=Lt(E,_),J=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+U);let Y=i.get(J);if(J.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+U);let bt=me.getPrimaries(me.workingColorSpace),pt=_.colorSpace===mr?null:me.getPrimaries(_.colorSpace),_t=_.colorSpace===mr||bt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let te=_.isCompressedTexture||_.image[0].isCompressedTexture,st=_.image[0]&&_.image[0].isDataTexture,Mt=[];for(let $=0;$<6;$++)!te&&!st?Mt[$]=x(_.image[$],!0,r.maxCubemapSize):Mt[$]=st?_.image[$].image:_.image[$],Mt[$]=ut(_,Mt[$]);let kt=Mt[0],Gt=s.convert(_.format,_.colorSpace),Et=s.convert(_.type),re=M(_.internalFormat,Gt,Et,_.colorSpace),Yt=_.isVideoTexture!==!0,ve=Y.__version===void 0||q===!0,L=J.dataReady,ft=b(_,kt);lt(n.TEXTURE_CUBE_MAP,_);let W;if(te){Yt&&ve&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,re,kt.width,kt.height);for(let $=0;$<6;$++){W=Mt[$].mipmaps;for(let vt=0;vt<W.length;vt++){let wt=W[vt];_.format!==ri?Gt!==null?Yt?L&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,vt,0,0,wt.width,wt.height,Gt,wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,vt,re,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,vt,0,0,wt.width,wt.height,Gt,Et,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,vt,re,wt.width,wt.height,0,Gt,Et,wt.data)}}}else{if(W=_.mipmaps,Yt&&ve){W.length>0&&ft++;let $=ot(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,re,$.width,$.height)}for(let $=0;$<6;$++)if(st){Yt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Mt[$].width,Mt[$].height,Gt,Et,Mt[$].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,re,Mt[$].width,Mt[$].height,0,Gt,Et,Mt[$].data);for(let vt=0;vt<W.length;vt++){let ee=W[vt].image[$].image;Yt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,vt+1,0,0,ee.width,ee.height,Gt,Et,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,vt+1,re,ee.width,ee.height,0,Gt,Et,ee.data)}}else{Yt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Gt,Et,Mt[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,re,Gt,Et,Mt[$]);for(let vt=0;vt<W.length;vt++){let wt=W[vt];Yt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,vt+1,0,0,Gt,Et,wt.image[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,vt+1,re,Gt,Et,wt.image[$])}}}p(_)&&m(n.TEXTURE_CUBE_MAP),Y.__version=J.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function nt(E,_,U,q,J,Y){let bt=s.convert(U.format,U.colorSpace),pt=s.convert(U.type),_t=M(U.internalFormat,bt,pt,U.colorSpace);if(!i.get(_).__hasExternalTextures){let st=Math.max(1,_.width>>Y),Mt=Math.max(1,_.height>>Y);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,_t,st,Mt,_.depth,0,bt,pt,null):e.texImage2D(J,Y,_t,st,Mt,0,bt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),et(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,J,i.get(U).__webglTexture,0,it(_)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,J,i.get(U).__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(E,_,U){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){let q=_.depthTexture,J=q&&q.isDepthTexture?q.type:null,Y=v(_.stencilBuffer,J),bt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=it(_);et(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,Y,_.width,_.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Y,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Y,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,E)}else{let q=_.textures;for(let J=0;J<q.length;J++){let Y=q[J],bt=s.convert(Y.format,Y.colorSpace),pt=s.convert(Y.type),_t=M(Y.internalFormat,bt,pt,Y.colorSpace),te=it(_);U&&et(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,_t,_.width,_.height):et(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,_t,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,_t,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);let q=i.get(_.depthTexture).__webglTexture,J=it(_);if(_.depthTexture.format===Ns)et(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0);else if(_.depthTexture.format===Hs)et(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function zt(E){let _=i.get(E),U=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let q=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=q}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");gt(_.__webglFramebuffer,E)}else if(U){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=n.createRenderbuffer(),St(_.__webglDepthbuffer[q],E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),St(_.__webglDepthbuffer,E,!1);else{let q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,J)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(E,_,U){let q=i.get(E);_!==void 0&&nt(q.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&zt(E)}function Ht(E){let _=E.texture,U=i.get(E),q=i.get(_);E.addEventListener("dispose",T);let J=E.textures,Y=E.isWebGLCubeRenderTarget===!0,bt=J.length>1;if(bt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=_.version,o.memory.textures++),Y){U.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[pt]=[];for(let _t=0;_t<_.mipmaps.length;_t++)U.__webglFramebuffer[pt][_t]=n.createFramebuffer()}else U.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let pt=0;pt<_.mipmaps.length;pt++)U.__webglFramebuffer[pt]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(bt)for(let pt=0,_t=J.length;pt<_t;pt++){let te=i.get(J[pt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&et(E)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let pt=0;pt<J.length;pt++){let _t=J[pt];U.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[pt]);let te=s.convert(_t.format,_t.colorSpace),st=s.convert(_t.type),Mt=M(_t.internalFormat,te,st,_t.colorSpace,E.isXRRenderTarget===!0),kt=it(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Mt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,U.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),St(U.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),lt(n.TEXTURE_CUBE_MAP,_);for(let pt=0;pt<6;pt++)if(_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)nt(U.__webglFramebuffer[pt][_t],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else nt(U.__webglFramebuffer[pt],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);p(_)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let pt=0,_t=J.length;pt<_t;pt++){let te=J[pt],st=i.get(te);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),lt(n.TEXTURE_2D,te),nt(U.__webglFramebuffer,E,te,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),p(te)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,q.__webglTexture),lt(pt,_),_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)nt(U.__webglFramebuffer[_t],E,_,n.COLOR_ATTACHMENT0,pt,_t);else nt(U.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,pt,0);p(_)&&m(pt),e.unbindTexture()}E.depthBuffer&&zt(E)}function Kt(E){let _=E.textures;for(let U=0,q=_.length;U<q;U++){let J=_[U];if(p(J)){let Y=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,bt=i.get(J).__webglTexture;e.bindTexture(Y,bt),m(Y),e.unbindTexture()}}}let Q=[],C=[];function tt(E){if(E.samples>0){if(et(E)===!1){let _=E.textures,U=E.width,q=E.height,J=n.COLOR_BUFFER_BIT,Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(E),pt=_.length>1;if(pt)for(let _t=0;_t<_.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<_.length;_t++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let te=i.get(_[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,U,q,0,0,U,q,J,n.NEAREST),l===!0&&(Q.length=0,C.length=0,Q.push(n.COLOR_ATTACHMENT0+_t),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Q.push(Y),C.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let _t=0;_t<_.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let te=i.get(_[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function it(E){return Math.min(r.maxSamples,E.samples)}function et(E){let _=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function rt(E){let _=o.render.frame;u.get(E)!==_&&(u.set(E,_),E.update())}function ut(E,_){let U=E.colorSpace,q=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==br&&U!==mr&&(me.getTransfer(U)===Ce?(q!==ri||J!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),_}function ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=w,this.setTexture2D=V,this.setTexture2DArray=K,this.setTexture3D=D,this.setTextureCube=X,this.rebindTextures=Dt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=et}function f_(n,t){function e(i,r=mr){let s,o=me.getTransfer(r);if(i===Vi)return n.UNSIGNED_BYTE;if(i===yu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_u)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wd)return n.BYTE;if(i===Xd)return n.SHORT;if(i===bo)return n.UNSIGNED_SHORT;if(i===xu)return n.INT;if(i===qr)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===Fo)return n.HALF_FLOAT;if(i===Yd)return n.ALPHA;if(i===Kd)return n.RGB;if(i===ri)return n.RGBA;if(i===Zd)return n.LUMINANCE;if(i===$d)return n.LUMINANCE_ALPHA;if(i===Ns)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===zo)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===Jd)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===wu)return n.RGBA_INTEGER;if(i===Fa||i===za||i===Oa||i===Ba)if(o===Ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ch||i===hh||i===uh||i===fh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ch)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dh||i===ph||i===mh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===dh||i===ph)return o===Ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===mh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gh||i===vh||i===xh||i===yh||i===_h||i===Mh||i===bh||i===wh||i===Sh||i===Th||i===Ah||i===Eh||i===Ch||i===Rh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_h)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Th)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ah)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ch)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===Ph||i===Ih)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ka)return o===Ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ih)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jd||i===Lh||i===Dh||i===Uh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ka)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $h=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Xe=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},d_={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let r=new fn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new le({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends yr{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=new Jh,p=e.getContextAttributes(),m=null,M=null,v=[],b=[],R=new ct,T=null,A=new yn;A.layers.enable(1),A.viewport=new Be;let I=new yn;I.layers.enable(2),I.viewport=new Be;let z=[A,I],y=new $h;y.layers.enable(1),y.layers.enable(2);let w=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=v[Z];return nt===void 0&&(nt=new yo,v[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=v[Z];return nt===void 0&&(nt=new yo,v[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=v[Z];return nt===void 0&&(nt=new yo,v[Z]=nt),nt.getHandSpace()};function F(Z){let nt=b.indexOf(Z.inputSource);if(nt===-1)return;let St=v[nt];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||o),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",K);for(let Z=0;Z<v.length;Z++){let nt=b[Z];nt!==null&&(b[Z]=null,v[Z].disconnect(nt))}w=null,k=null,x.reset(),t.setRenderTarget(m),d=null,f=null,h=null,r=null,M=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",V),r.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),r.renderState.layers===void 0){let nt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,nt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Nn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let nt=null,St=null,gt=null;p.depth&&(gt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=p.stencil?Hs:Ns,St=p.stencil?Vs:qr);let zt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(zt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Nn(f.textureWidth,f.textureHeight,{format:ri,type:Vi,depthTexture:new el(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),qt.setContext(r),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(Z){for(let nt=0;nt<Z.removed.length;nt++){let St=Z.removed[nt],gt=b.indexOf(St);gt>=0&&(b[gt]=null,v[gt].disconnect(St))}for(let nt=0;nt<Z.added.length;nt++){let St=Z.added[nt],gt=b.indexOf(St);if(gt===-1){for(let Dt=0;Dt<v.length;Dt++)if(Dt>=b.length){b.push(St),gt=Dt;break}else if(b[Dt]===null){b[Dt]=St,gt=Dt;break}if(gt===-1)break}let zt=v[gt];zt&&zt.connect(St)}}let D=new P,X=new P;function B(Z,nt,St){D.setFromMatrixPosition(nt.matrixWorld),X.setFromMatrixPosition(St.matrixWorld);let gt=D.distanceTo(X),zt=nt.projectionMatrix.elements,Dt=St.projectionMatrix.elements,Ht=zt[14]/(zt[10]-1),Kt=zt[14]/(zt[10]+1),Q=(zt[9]+1)/zt[5],C=(zt[9]-1)/zt[5],tt=(zt[8]-1)/zt[0],it=(Dt[8]+1)/Dt[0],et=Ht*tt,rt=Ht*it,ut=gt/(-tt+it),ot=ut*-tt;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ot),Z.translateZ(ut),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),zt[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let E=Ht+ut,_=Kt+ut,U=et-ot,q=rt+(gt-ot),J=Q*Kt/_*E,Y=C*Kt/_*E;Z.projectionMatrix.makePerspective(U,q,J,Y,E,_),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function j(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let nt=Z.near,St=Z.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(St=x.depthFar)),y.near=I.near=A.near=nt,y.far=I.far=A.far=St,(w!==y.near||k!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,k=y.far);let gt=Z.parent,zt=y.cameras;j(y,gt);for(let Dt=0;Dt<zt.length;Dt++)j(zt[Dt],gt);zt.length===2?B(y,A,I):y.projectionMatrix.copy(A.projectionMatrix),ht(Z,y,gt)};function ht(Z,nt,St){St===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let lt=null;function Lt(Z,nt){if(u=nt.getViewerPose(c||o),g=nt,u!==null){let St=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let gt=!1;St.length!==y.cameras.length&&(y.cameras.length=0,gt=!0);for(let Dt=0;Dt<St.length;Dt++){let Ht=St[Dt],Kt=null;if(d!==null)Kt=d.getViewport(Ht);else{let C=h.getViewSubImage(f,Ht);Kt=C.viewport,Dt===0&&(t.setRenderTargetTextures(M,C.colorTexture,f.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(M))}let Q=z[Dt];Q===void 0&&(Q=new yn,Q.layers.enable(Dt),Q.viewport=new Be,z[Dt]=Q),Q.matrix.fromArray(Ht.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ht.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Dt===0&&(y.matrix.copy(Q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),gt===!0&&y.cameras.push(Q)}let zt=r.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Dt=h.getDepthInformation(St[0]);Dt&&Dt.isValid&&Dt.texture&&x.init(t,Dt,r.renderState)}}for(let St=0;St<v.length;St++){let gt=b[St],zt=v[St];gt!==null&&zt!==void 0&&zt.update(gt,nt,c||o)}lt&&lt(Z,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}let qt=new rp;qt.setAnimationLoop(Lt),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}},Br=new En,g_=new se;function v_(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ip(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,M,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,b)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),v=M.envMap,b=M.envMapRotation;v&&(p.envMap.value=v,Br.copy(b),Br.x*=-1,Br.y*=-1,Br.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),p.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(Br)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function x_(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let b=v.program;i.uniformBlockBinding(M,b)}function c(M,v){let b=r[M.id];b===void 0&&(g(M),b=u(M),r[M.id]=b,M.addEventListener("dispose",p));let R=v.program;i.updateUBOMapping(M,R);let T=t.render.frame;s[M.id]!==T&&(f(M),s[M.id]=T)}function u(M){let v=h();M.__bindingPointIndex=v;let b=n.createBuffer(),R=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=r[M.id],b=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,A=b.length;T<A;T++){let I=Array.isArray(b[T])?b[T]:[b[T]];for(let z=0,y=I.length;z<y;z++){let w=I[z];if(d(w,T,z,R)===!0){let k=w.__offset,F=Array.isArray(w.value)?w.value:[w.value],V=0;for(let K=0;K<F.length;K++){let D=F[K],X=x(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,k+V,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,V),V+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,v,b,R){let T=M.value,A=v+"_"+b;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let I=R[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(M){let v=M.uniforms,b=0,R=16;for(let A=0,I=v.length;A<I;A++){let z=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,w=z.length;y<w;y++){let k=z[y],F=Array.isArray(k.value)?k.value:[k.value];for(let V=0,K=F.length;V<K;V++){let D=F[V],X=x(D),B=b%R,j=B%X.boundary,ht=B+j;b+=j,ht!==0&&R-ht<X.storage&&(b+=R-ht),k.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=X.storage}}}let T=b%R;return T>0&&(b+=R-T),M.__size=b,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){let v=M.target;v.removeEventListener("dispose",p);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function m(){for(let M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var nl=class{constructor(t={}){let{canvas:e=Mg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xn,this.toneMapping=gr,this.toneMappingExposure=1;let v=this,b=!1,R=0,T=0,A=null,I=-1,z=null,y=new Be,w=new Be,k=null,F=new oe(0),V=0,K=e.width,D=e.height,X=1,B=null,j=null,ht=new Be(0,0,K,D),lt=new Be(0,0,K,D),Lt=!1,qt=new Ws,Z=!1,nt=!1,St=new se,gt=new se,zt=new P,Dt=new Be,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Q(){return A===null?X:1}let C=i;function tt(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),C===null){let N="webgl2";if(C=tt(N,S),C===null)throw tt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let it,et,rt,ut,ot,E,_,U,q,J,Y,bt,pt,_t,te,st,Mt,kt,Gt,Et,re,Yt,ve,L;function ft(){it=new U1(C),it.init(),Yt=new f_(C,it),et=new C1(C,it,t,Yt),rt=new c_(C),et.reverseDepthBuffer&&rt.buffers.depth.setReversed(!0),ut=new z1(C),ot=new $y,E=new u_(C,it,rt,ot,et,Yt,ut),_=new P1(v),U=new D1(v),q=new Wg(C),ve=new A1(C,q),J=new N1(C,q,ut,ve),Y=new B1(C,J,q,ut),Gt=new O1(C,et,E),st=new R1(ot),bt=new Zy(v,_,U,it,et,ve,st),pt=new v_(v,ot),_t=new jy,te=new r_(it),kt=new T1(v,_,U,rt,Y,f,l),Mt=new a_(v,Y,et),L=new x_(C,ut,et,rt),Et=new E1(C,it,ut),re=new F1(C,it,ut),ut.programs=bt.programs,v.capabilities=et,v.extensions=it,v.properties=ot,v.renderLists=_t,v.shadowMap=Mt,v.state=rt,v.info=ut}ft();let W=new jh(v,C);this.xr=W,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=it.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=it.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(K,D,!1))},this.getSize=function(S){return S.set(K,D)},this.setSize=function(S,N,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=S,D=N,e.width=Math.floor(S*X),e.height=Math.floor(N*X),H===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(K*X,D*X).floor()},this.setDrawingBufferSize=function(S,N,H){K=S,D=N,X=H,e.width=Math.floor(S*H),e.height=Math.floor(N*H),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(y)},this.getViewport=function(S){return S.copy(ht)},this.setViewport=function(S,N,H,G){S.isVector4?ht.set(S.x,S.y,S.z,S.w):ht.set(S,N,H,G),rt.viewport(y.copy(ht).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(lt)},this.setScissor=function(S,N,H,G){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,N,H,G),rt.scissor(w.copy(lt).multiplyScalar(X).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(S){rt.setScissorTest(Lt=S)},this.setOpaqueSort=function(S){B=S},this.setTransparentSort=function(S){j=S},this.getClearColor=function(S){return S.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(S=!0,N=!0,H=!0){let G=0;if(S){let O=!1;if(A!==null){let mt=A.texture.format;O=mt===wu||mt===bu||mt===Mu}if(O){let mt=A.texture.type,Tt=mt===Vi||mt===qr||mt===bo||mt===Vs||mt===yu||mt===_u,Rt=kt.getClearColor(),Pt=kt.getClearAlpha(),Wt=Rt.r,Xt=Rt.g,Ut=Rt.b;Tt?(d[0]=Wt,d[1]=Xt,d[2]=Ut,d[3]=Pt,C.clearBufferuiv(C.COLOR,0,d)):(g[0]=Wt,g[1]=Xt,g[2]=Ut,g[3]=Pt,C.clearBufferiv(C.COLOR,0,g))}else G|=C.COLOR_BUFFER_BIT}N&&(G|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),_t.dispose(),te.dispose(),ot.dispose(),_.dispose(),U.dispose(),Y.dispose(),ve.dispose(),L.dispose(),bt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ef),W.removeEventListener("sessionend",Cf),Dr.stop()};function $(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let S=ut.autoReset,N=Mt.enabled,H=Mt.autoUpdate,G=Mt.needsUpdate,O=Mt.type;ft(),ut.autoReset=S,Mt.enabled=N,Mt.autoUpdate=H,Mt.needsUpdate=G,Mt.type=O}function wt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ee(S){let N=S.target;N.removeEventListener("dispose",ee),Ue(N)}function Ue(S){Sn(S),ot.remove(S)}function Sn(S){let N=ot.get(S).programs;N!==void 0&&(N.forEach(function(H){bt.releaseProgram(H)}),S.isShaderMaterial&&bt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,H,G,O,mt){N===null&&(N=Ht);let Tt=O.isMesh&&O.matrixWorld.determinant()<0,Rt=d0(S,N,H,G,O);rt.setMaterial(G,Tt);let Pt=H.index,Wt=1;if(G.wireframe===!0){if(Pt=J.getWireframeAttribute(H),Pt===void 0)return;Wt=2}let Xt=H.drawRange,Ut=H.attributes.position,xe=Xt.start*Wt,Ee=(Xt.start+Xt.count)*Wt;mt!==null&&(xe=Math.max(xe,mt.start*Wt),Ee=Math.min(Ee,(mt.start+mt.count)*Wt)),Pt!==null?(xe=Math.max(xe,0),Ee=Math.min(Ee,Pt.count)):Ut!=null&&(xe=Math.max(xe,0),Ee=Math.min(Ee,Ut.count));let Ne=Ee-xe;if(Ne<0||Ne===1/0)return;ve.setup(O,G,Rt,H,Pt);let In,de=Et;if(Pt!==null&&(In=q.get(Pt),de=re,de.setIndex(In)),O.isMesh)G.wireframe===!0?(rt.setLineWidth(G.wireframeLinewidth*Q()),de.setMode(C.LINES)):de.setMode(C.TRIANGLES);else if(O.isLine){let Nt=G.linewidth;Nt===void 0&&(Nt=1),rt.setLineWidth(Nt*Q()),O.isLineSegments?de.setMode(C.LINES):O.isLineLoop?de.setMode(C.LINE_LOOP):de.setMode(C.LINE_STRIP)}else O.isPoints?de.setMode(C.POINTS):O.isSprite&&de.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)de.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))de.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Nt=O._multiDrawStarts,sn=O._multiDrawCounts,pe=O._multiDrawCount,jn=Pt?q.get(Pt).bytesPerElement:1,gs=ot.get(G).currentProgram.getUniforms();for(let Ln=0;Ln<pe;Ln++)gs.setValue(C,"_gl_DrawID",Ln),de.render(Nt[Ln]/jn,sn[Ln])}else if(O.isInstancedMesh)de.renderInstances(xe,Ne,O.count);else if(H.isInstancedBufferGeometry){let Nt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,sn=Math.min(H.instanceCount,Nt);de.renderInstances(xe,Ne,sn)}else de.render(xe,Ne)};function he(S,N,H){S.transparent===!0&&S.side===Ie&&S.forceSinglePass===!1?(S.side=un,S.needsUpdate=!0,aa(S,N,H),S.side=wi,S.needsUpdate=!0,aa(S,N,H),S.side=Ie):aa(S,N,H)}this.compile=function(S,N,H=null){H===null&&(H=S),p=te.get(H),p.init(N),M.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==H&&S.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let G=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let mt=O.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){let Rt=mt[Tt];he(Rt,H,O),G.add(Rt)}else he(mt,H,O),G.add(mt)}),M.pop(),p=null,G},this.compileAsync=function(S,N,H=null){let G=this.compile(S,N,H);return new Promise(O=>{function mt(){if(G.forEach(function(Tt){ot.get(Tt).currentProgram.isReady()&&G.delete(Tt)}),G.size===0){O(S);return}setTimeout(mt,10)}it.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Tn=null;function Li(S){Tn&&Tn(S)}function Ef(){Dr.stop()}function Cf(){Dr.start()}let Dr=new rp;Dr.setAnimationLoop(Li),typeof self<"u"&&Dr.setContext(self),this.setAnimationLoop=function(S){Tn=S,W.setAnimationLoop(S),S===null?Dr.stop():Dr.start()},W.addEventListener("sessionstart",Ef),W.addEventListener("sessionend",Cf),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,N,A),p=te.get(S,M.length),p.init(N),M.push(p),gt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),qt.setFromProjectionMatrix(gt),nt=this.localClippingEnabled,Z=st.init(this.clippingPlanes,nt),x=_t.get(S,m.length),x.init(),m.push(x),W.enabled===!0&&W.isPresenting===!0){let mt=v.xr.getDepthSensingMesh();mt!==null&&mc(mt,N,-1/0,v.sortObjects)}mc(S,N,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(B,j),Kt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Kt&&kt.addToRenderList(x,S),this.info.render.frame++,Z===!0&&st.beginShadows();let H=p.state.shadowsArray;Mt.render(H,S,N),Z===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=x.opaque,O=x.transmissive;if(p.setupLights(),N.isArrayCamera){let mt=N.cameras;if(O.length>0)for(let Tt=0,Rt=mt.length;Tt<Rt;Tt++){let Pt=mt[Tt];Pf(G,O,S,Pt)}Kt&&kt.render(S);for(let Tt=0,Rt=mt.length;Tt<Rt;Tt++){let Pt=mt[Tt];Rf(x,S,Pt,Pt.viewport)}}else O.length>0&&Pf(G,O,S,N),Kt&&kt.render(S),Rf(x,S,N);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(v,S,N),ve.resetDefaultState(),I=-1,z=null,M.pop(),M.length>0?(p=M[M.length-1],Z===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function mc(S,N,H,G){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||qt.intersectsSprite(S)){G&&Dt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(gt);let Tt=Y.update(S),Rt=S.material;Rt.visible&&x.push(S,Tt,Rt,H,Dt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||qt.intersectsObject(S))){let Tt=Y.update(S),Rt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Dt.copy(S.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Dt.copy(Tt.boundingSphere.center)),Dt.applyMatrix4(S.matrixWorld).applyMatrix4(gt)),Array.isArray(Rt)){let Pt=Tt.groups;for(let Wt=0,Xt=Pt.length;Wt<Xt;Wt++){let Ut=Pt[Wt],xe=Rt[Ut.materialIndex];xe&&xe.visible&&x.push(S,Tt,xe,H,Dt.z,Ut)}}else Rt.visible&&x.push(S,Tt,Rt,H,Dt.z,null)}}let mt=S.children;for(let Tt=0,Rt=mt.length;Tt<Rt;Tt++)mc(mt[Tt],N,H,G)}function Rf(S,N,H,G){let O=S.opaque,mt=S.transmissive,Tt=S.transparent;p.setupLightsView(H),Z===!0&&st.setGlobalState(v.clippingPlanes,H),G&&rt.viewport(y.copy(G)),O.length>0&&oa(O,N,H),mt.length>0&&oa(mt,N,H),Tt.length>0&&oa(Tt,N,H),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Pf(S,N,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Nn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Fo:Vi,minFilter:ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let mt=p.state.transmissionRenderTarget[G.id],Tt=G.viewport||y;mt.setSize(Tt.z,Tt.w);let Rt=v.getRenderTarget();v.setRenderTarget(mt),v.getClearColor(F),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),Kt&&kt.render(H);let Pt=v.toneMapping;v.toneMapping=gr;let Wt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Z===!0&&st.setGlobalState(v.clippingPlanes,G),oa(S,H,G),E.updateMultisampleRenderTarget(mt),E.updateRenderTargetMipmap(mt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ut=0,xe=N.length;Ut<xe;Ut++){let Ee=N[Ut],Ne=Ee.object,In=Ee.geometry,de=Ee.material,Nt=Ee.group;if(de.side===Ie&&Ne.layers.test(G.layers)){let sn=de.side;de.side=un,de.needsUpdate=!0,If(Ne,H,G,In,de,Nt),de.side=sn,de.needsUpdate=!0,Xt=!0}}Xt===!0&&(E.updateMultisampleRenderTarget(mt),E.updateRenderTargetMipmap(mt))}v.setRenderTarget(Rt),v.setClearColor(F,V),Wt!==void 0&&(G.viewport=Wt),v.toneMapping=Pt}function oa(S,N,H){let G=N.isScene===!0?N.overrideMaterial:null;for(let O=0,mt=S.length;O<mt;O++){let Tt=S[O],Rt=Tt.object,Pt=Tt.geometry,Wt=G===null?Tt.material:G,Xt=Tt.group;Rt.layers.test(H.layers)&&If(Rt,N,H,Pt,Wt,Xt)}}function If(S,N,H,G,O,mt){S.onBeforeRender(v,N,H,G,O,mt),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(v,N,H,G,S,mt),O.transparent===!0&&O.side===Ie&&O.forceSinglePass===!1?(O.side=un,O.needsUpdate=!0,v.renderBufferDirect(H,N,G,O,S,mt),O.side=wi,O.needsUpdate=!0,v.renderBufferDirect(H,N,G,O,S,mt),O.side=Ie):v.renderBufferDirect(H,N,G,O,S,mt),S.onAfterRender(v,N,H,G,O,mt)}function aa(S,N,H){N.isScene!==!0&&(N=Ht);let G=ot.get(S),O=p.state.lights,mt=p.state.shadowsArray,Tt=O.state.version,Rt=bt.getParameters(S,O.state,mt,N,H),Pt=bt.getProgramCacheKey(Rt),Wt=G.programs;G.environment=S.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(S.isMeshStandardMaterial?U:_).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Wt===void 0&&(S.addEventListener("dispose",ee),Wt=new Map,G.programs=Wt);let Xt=Wt.get(Pt);if(Xt!==void 0){if(G.currentProgram===Xt&&G.lightsStateVersion===Tt)return Df(S,Rt),Xt}else Rt.uniforms=bt.getUniforms(S),S.onBeforeCompile(Rt,v),Xt=bt.acquireProgram(Rt,Pt),Wt.set(Pt,Xt),G.uniforms=Rt.uniforms;let Ut=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ut.clippingPlanes=st.uniform),Df(S,Rt),G.needsLights=m0(S),G.lightsStateVersion=Tt,G.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Xt,G.uniformsList=null,Xt}function Lf(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=zs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Df(S,N){let H=ot.get(S);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function d0(S,N,H,G,O){N.isScene!==!0&&(N=Ht),E.resetTextureUnits();let mt=N.fog,Tt=G.isMeshStandardMaterial?N.environment:null,Rt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:br,Pt=(G.isMeshStandardMaterial?U:_).get(G.envMap||Tt),Wt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Xt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ut=!!H.morphAttributes.position,xe=!!H.morphAttributes.normal,Ee=!!H.morphAttributes.color,Ne=gr;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=v.toneMapping);let In=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,de=In!==void 0?In.length:0,Nt=ot.get(G),sn=p.state.lights;if(Z===!0&&(nt===!0||S!==z)){let Gn=S===z&&G.id===I;st.setState(G,S,Gn)}let pe=!1;G.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==sn.state.version||Nt.outputColorSpace!==Rt||O.isBatchedMesh&&Nt.batching===!1||!O.isBatchedMesh&&Nt.batching===!0||O.isBatchedMesh&&Nt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Nt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Nt.instancing===!1||!O.isInstancedMesh&&Nt.instancing===!0||O.isSkinnedMesh&&Nt.skinning===!1||!O.isSkinnedMesh&&Nt.skinning===!0||O.isInstancedMesh&&Nt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Nt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Nt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Nt.instancingMorph===!1&&O.morphTexture!==null||Nt.envMap!==Pt||G.fog===!0&&Nt.fog!==mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==st.numPlanes||Nt.numIntersection!==st.numIntersection)||Nt.vertexAlphas!==Wt||Nt.vertexTangents!==Xt||Nt.morphTargets!==Ut||Nt.morphNormals!==xe||Nt.morphColors!==Ee||Nt.toneMapping!==Ne||Nt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Nt.__version=G.version);let jn=Nt.currentProgram;pe===!0&&(jn=aa(G,N,O));let gs=!1,Ln=!1,gc=!1,Oe=jn.getUniforms(),lr=Nt.uniforms;if(rt.useProgram(jn.program)&&(gs=!0,Ln=!0,gc=!0),G.id!==I&&(I=G.id,Ln=!0),gs||z!==S){et.reverseDepthBuffer?(St.copy(S.projectionMatrix),wg(St),Sg(St),Oe.setValue(C,"projectionMatrix",St)):Oe.setValue(C,"projectionMatrix",S.projectionMatrix),Oe.setValue(C,"viewMatrix",S.matrixWorldInverse);let Gn=Oe.map.cameraPosition;Gn!==void 0&&Gn.setValue(C,zt.setFromMatrixPosition(S.matrixWorld)),et.logarithmicDepthBuffer&&Oe.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Oe.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),z!==S&&(z=S,Ln=!0,gc=!0)}if(O.isSkinnedMesh){Oe.setOptional(C,O,"bindMatrix"),Oe.setOptional(C,O,"bindMatrixInverse");let Gn=O.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Oe.setValue(C,"boneTexture",Gn.boneTexture,E))}O.isBatchedMesh&&(Oe.setOptional(C,O,"batchingTexture"),Oe.setValue(C,"batchingTexture",O._matricesTexture,E),Oe.setOptional(C,O,"batchingIdTexture"),Oe.setValue(C,"batchingIdTexture",O._indirectTexture,E),Oe.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&Oe.setValue(C,"batchingColorTexture",O._colorsTexture,E));let vc=H.morphAttributes;if((vc.position!==void 0||vc.normal!==void 0||vc.color!==void 0)&&Gt.update(O,H,jn),(Ln||Nt.receiveShadow!==O.receiveShadow)&&(Nt.receiveShadow=O.receiveShadow,Oe.setValue(C,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(lr.envMap.value=Pt,lr.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(lr.envMapIntensity.value=N.environmentIntensity),Ln&&(Oe.setValue(C,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&p0(lr,gc),mt&&G.fog===!0&&pt.refreshFogUniforms(lr,mt),pt.refreshMaterialUniforms(lr,G,X,D,p.state.transmissionRenderTarget[S.id]),zs.upload(C,Lf(Nt),lr,E)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(zs.upload(C,Lf(Nt),lr,E),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Oe.setValue(C,"center",O.center),Oe.setValue(C,"modelViewMatrix",O.modelViewMatrix),Oe.setValue(C,"normalMatrix",O.normalMatrix),Oe.setValue(C,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Gn=G.uniformsGroups;for(let xc=0,g0=Gn.length;xc<g0;xc++){let Uf=Gn[xc];L.update(Uf,jn),L.bind(Uf,jn)}}return jn}function p0(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function m0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,N,H){ot.get(S.texture).__webglTexture=N,ot.get(S.depthTexture).__webglTexture=H;let G=ot.get(S);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let H=ot.get(S);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,H=0){A=S,R=N,T=H;let G=!0,O=null,mt=!1,Tt=!1;if(S){let Pt=ot.get(S);if(Pt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(Pt.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Pt.__hasExternalTextures)E.rebindTextures(S,ot.get(S.texture).__webglTexture,ot.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ut=S.depthTexture;if(Pt.__boundDepthTexture!==Ut){if(Ut!==null&&ot.has(Ut)&&(S.width!==Ut.image.width||S.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let Wt=S.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Tt=!0);let Xt=ot.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xt[N])?O=Xt[N][H]:O=Xt[N],mt=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?O=ot.get(S).__webglMultisampledFramebuffer:Array.isArray(Xt)?O=Xt[H]:O=Xt,y.copy(S.viewport),w.copy(S.scissor),k=S.scissorTest}else y.copy(ht).multiplyScalar(X).floor(),w.copy(lt).multiplyScalar(X).floor(),k=Lt;if(rt.bindFramebuffer(C.FRAMEBUFFER,O)&&G&&rt.drawBuffers(S,O),rt.viewport(y),rt.scissor(w),rt.setScissorTest(k),mt){let Pt=ot.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pt.__webglTexture,H)}else if(Tt){let Pt=ot.get(S.texture),Wt=N||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pt.__webglTexture,H||0,Wt)}I=-1},this.readRenderTargetPixels=function(S,N,H,G,O,mt,Tt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(Rt=Rt[Tt]),Rt){rt.bindFramebuffer(C.FRAMEBUFFER,Rt);try{let Pt=S.texture,Wt=Pt.format,Xt=Pt.type;if(!et.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-G&&H>=0&&H<=S.height-O&&C.readPixels(N,H,G,O,Yt.convert(Wt),Yt.convert(Xt),mt)}finally{let Pt=A!==null?ot.get(A).__webglFramebuffer:null;rt.bindFramebuffer(C.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(S,N,H,G,O,mt,Tt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(Rt=Rt[Tt]),Rt){let Pt=S.texture,Wt=Pt.format,Xt=Pt.type;if(!et.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-G&&H>=0&&H<=S.height-O){rt.bindFramebuffer(C.FRAMEBUFFER,Rt);let Ut=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.bufferData(C.PIXEL_PACK_BUFFER,mt.byteLength,C.STREAM_READ),C.readPixels(N,H,G,O,Yt.convert(Wt),Yt.convert(Xt),0);let xe=A!==null?ot.get(A).__webglFramebuffer:null;rt.bindFramebuffer(C.FRAMEBUFFER,xe);let Ee=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await bg(C,Ee,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,mt),C.deleteBuffer(Ut),C.deleteSync(Ee),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,H=0){S.isTexture!==!0&&(Va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let G=Math.pow(2,-H),O=Math.floor(S.image.width*G),mt=Math.floor(S.image.height*G),Tt=N!==null?N.x:0,Rt=N!==null?N.y:0;E.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,Tt,Rt,O,mt),rt.unbindTexture()},this.copyTextureToTexture=function(S,N,H=null,G=null,O=0){S.isTexture!==!0&&(Va("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1],N=arguments[2],O=arguments[3]||0,H=null);let mt,Tt,Rt,Pt,Wt,Xt;H!==null?(mt=H.max.x-H.min.x,Tt=H.max.y-H.min.y,Rt=H.min.x,Pt=H.min.y):(mt=S.image.width,Tt=S.image.height,Rt=0,Pt=0),G!==null?(Wt=G.x,Xt=G.y):(Wt=0,Xt=0);let Ut=Yt.convert(N.format),xe=Yt.convert(N.type);E.setTexture2D(N,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let Ee=C.getParameter(C.UNPACK_ROW_LENGTH),Ne=C.getParameter(C.UNPACK_IMAGE_HEIGHT),In=C.getParameter(C.UNPACK_SKIP_PIXELS),de=C.getParameter(C.UNPACK_SKIP_ROWS),Nt=C.getParameter(C.UNPACK_SKIP_IMAGES),sn=S.isCompressedTexture?S.mipmaps[O]:S.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,sn.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,sn.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Rt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Pt),S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,O,Wt,Xt,mt,Tt,Ut,xe,sn.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,O,Wt,Xt,sn.width,sn.height,Ut,sn.data):C.texSubImage2D(C.TEXTURE_2D,O,Wt,Xt,mt,Tt,Ut,xe,sn),C.pixelStorei(C.UNPACK_ROW_LENGTH,Ee),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ne),C.pixelStorei(C.UNPACK_SKIP_PIXELS,In),C.pixelStorei(C.UNPACK_SKIP_ROWS,de),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Nt),O===0&&N.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),rt.unbindTexture()},this.copyTextureToTexture3D=function(S,N,H=null,G=null,O=0){S.isTexture!==!0&&(Va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,S=arguments[2],N=arguments[3],O=arguments[4]||0);let mt,Tt,Rt,Pt,Wt,Xt,Ut,xe,Ee,Ne=S.isCompressedTexture?S.mipmaps[O]:S.image;H!==null?(mt=H.max.x-H.min.x,Tt=H.max.y-H.min.y,Rt=H.max.z-H.min.z,Pt=H.min.x,Wt=H.min.y,Xt=H.min.z):(mt=Ne.width,Tt=Ne.height,Rt=Ne.depth,Pt=0,Wt=0,Xt=0),G!==null?(Ut=G.x,xe=G.y,Ee=G.z):(Ut=0,xe=0,Ee=0);let In=Yt.convert(N.format),de=Yt.convert(N.type),Nt;if(N.isData3DTexture)E.setTexture3D(N,0),Nt=C.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)E.setTexture2DArray(N,0),Nt=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let sn=C.getParameter(C.UNPACK_ROW_LENGTH),pe=C.getParameter(C.UNPACK_IMAGE_HEIGHT),jn=C.getParameter(C.UNPACK_SKIP_PIXELS),gs=C.getParameter(C.UNPACK_SKIP_ROWS),Ln=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ne.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ne.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xt),S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Nt,O,Ut,xe,Ee,mt,Tt,Rt,In,de,Ne.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Nt,O,Ut,xe,Ee,mt,Tt,Rt,In,Ne.data):C.texSubImage3D(Nt,O,Ut,xe,Ee,mt,Tt,Rt,In,de,Ne),C.pixelStorei(C.UNPACK_ROW_LENGTH,sn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pe),C.pixelStorei(C.UNPACK_SKIP_PIXELS,jn),C.pixelStorei(C.UNPACK_SKIP_ROWS,gs),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ln),O===0&&N.generateMipmaps&&C.generateMipmap(Nt),rt.unbindTexture()},this.initRenderTarget=function(S){ot.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),rt.unbindTexture()},this.resetState=function(){R=0,T=0,A=null,rt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Su?"display-p3":"srgb",e.unpackColorSpace=me.workingColorSpace===wl?"display-p3":"srgb"}};var il=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},rl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fh,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new P,Co=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),r=ye(r,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ro=class extends fn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=hn,u=hn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sl=class extends ge{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new se,Pd=new se,Ra=[],Id=new Hi,y_=new se,po=new Qt,mo=new An,Xs=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,y_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),Id.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),mo.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),t.ray.intersectsSphere(mo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Is),Pd.multiplyMatrices(i,Is),po.matrixWorld=Pd,po.raycast(t,Ra);for(let o=0,a=Ra.length;o<a;o++){let l=Ra[o];l.instanceId=s,l.object=this,e.push(l)}Ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ro(new Float32Array(r*this.count),r,this.count,zo,_i));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qh=class extends Yr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ld=new se,tu=new To,Pa=new An,Ia=new P,ol=class extends qn{constructor(t=new be,e=new Qh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(r),Pa.radius+=s,t.ray.intersectsSphere(Pa)===!1)return;Ld.copy(r).invert(),tu.copy(t.ray).applyMatrix4(Ld);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);Ia.fromBufferAttribute(h,p),Dd(Ia,p,l,r,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ia.fromBufferAttribute(h,g),Dd(Ia,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Dd(n,t,e,i,r,s,o){let a=tu.distanceSqToPoint(n);if(a<e){let l=new P;tu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var al=class extends fn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=hn,this.minFilter=hn,this.generateMipmaps=!1,this.needsUpdate=!0}};var ai=class extends fn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new ct:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,r=[],s=[],o=[],a=new P,l=new se;for(let d=0;d<=t;d++){let g=d/t;r[d]=this.getTangentAt(g,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Je(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Po=class extends Yn{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},eu=class extends Po{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eu(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var La=new P,Kc=new Eu,Zc=new Eu,$c=new Eu,Zr=class extends Yn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new P){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(La.subVectors(r[0],r[1]).add(r[0]),c=La);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(La.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=La),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Kc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,p),Zc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,p),$c.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Zc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),$c.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Kc.calc(l),Zc.calc(l),$c.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new P().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ud(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function __(n,t){let e=1-n;return e*e*t}function M_(n,t){return 2*(1-n)*n*t}function b_(n,t){return n*n*t}function _o(n,t,e,i){return __(n,t)+M_(n,e)+b_(n,i)}function w_(n,t){let e=1-n;return e*e*e*t}function S_(n,t){let e=1-n;return 3*e*e*n*t}function T_(n,t){return 3*(1-n)*n*n*t}function A_(n,t){return n*n*n*t}function Mo(n,t,e,i,r){return w_(n,t)+S_(n,e)+T_(n,i)+A_(n,r)}var ll=class extends Yn{constructor(t=new ct,e=new ct,i=new ct,r=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new ct){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Mo(t,r.x,s.x,o.x,a.x),Mo(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nu=class extends Yn{constructor(t=new P,e=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new P){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Mo(t,r.x,s.x,o.x,a.x),Mo(t,r.y,s.y,o.y,a.y),Mo(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends Yn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},iu=class extends Yn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Yn{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(_o(t,r.x,s.x,o.x),_o(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Yn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(_o(t,r.x,s.x,o.x),_o(t,r.y,s.y,o.y),_o(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Ud(a,l.x,c.x,u.x,h.x),Ud(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new ct().fromArray(r))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:eu,CatmullRomCurve3:Zr,CubicBezierCurve:ll,CubicBezierCurve3:nu,EllipseCurve:Po,LineCurve:cl,LineCurve3:iu,QuadraticBezierCurve:hl,QuadraticBezierCurve3:ul,SplineCurve:fl}),ru=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new dl[r.type]().fromJSON(r))}return this}},pl=class extends ru{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new cl(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new hl(this.currentPoint.clone(),new ct(t,e),new ct(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new ll(this.currentPoint.clone(),new ct(t,e),new ct(i,r),new ct(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new fl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new Po(t,e,i,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ml=class n extends be{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Je(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,h=new P,f=new ct,d=new P,g=new P,x=new P,p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=e;M++){let v=i+M*u*r,b=Math.sin(v),R=Math.cos(v);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*b,h.y=t[T].y,h.z=t[T].x*R,o.push(h.x,h.y,h.z),f.x=M/e,f.y=T/(t.length-1),a.push(f.x,f.y);let A=l[3*T+0]*b,I=l[3*T+1],z=l[3*T+0]*R;c.push(A,I,z)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let b=v+M*t.length,R=b,T=b+t.length,A=b+t.length+1,I=b+1;s.push(R,T,I),s.push(A,I,T)}this.setIndex(s),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var gl=class n extends be{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new P,u=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=i+h/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vl=class n extends be{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,x=[],p=i/2,m=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function M(){let b=new P,R=new P,T=0,A=(e-t)/i;for(let I=0;I<=s;I++){let z=[],y=I/s,w=y*(e-t)+t;for(let k=0;k<=r;k++){let F=k/r,V=F*l+a,K=Math.sin(V),D=Math.cos(V);R.x=w*K,R.y=-y*i+p,R.z=w*D,h.push(R.x,R.y,R.z),b.set(K,A,D).normalize(),f.push(b.x,b.y,b.z),d.push(F,1-y),z.push(g++)}x.push(z)}for(let I=0;I<r;I++)for(let z=0;z<s;z++){let y=x[z][I],w=x[z+1][I],k=x[z+1][I+1],F=x[z][I+1];t>0&&(u.push(y,w,F),T+=3),e>0&&(u.push(w,k,F),T+=3)}c.addGroup(m,T,0),m+=T}function v(b){let R=g,T=new ct,A=new P,I=0,z=b===!0?t:e,y=b===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;let w=g;for(let k=0;k<=r;k++){let V=k/r*l+a,K=Math.cos(V),D=Math.sin(V);A.x=z*D,A.y=p*y,A.z=z*K,h.push(A.x,A.y,A.z),f.push(0,y,0),T.x=K*.5+.5,T.y=D*.5*y+.5,d.push(T.x,T.y),g++}for(let k=0;k<r;k++){let F=R+k,V=w+k;b===!0?u.push(V,V+1,F):u.push(V+1,V,F),I+=3}c.addGroup(m,I,b===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qs=class extends pl{constructor(t){super(t),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new pl().fromJSON(r))}return this}},E_={triangulate:function(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=cp(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,h,f,d;if(i&&(s=L_(n,t,s,e)),n.length>80*e){a=c=n[0],l=u=n[1];for(let g=e;g<r;g+=e)h=n[g],f=n[g+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return Io(s,o,e,a,l,d,0),o}};function cp(n,t,e,i,r){let s,o;if(r===G_(n,t,e,i)>0)for(s=t;s<e;s+=i)o=Nd(s,n[s],n[s+1],o);else for(s=e-i;s>=t;s-=i)o=Nd(s,n[s],n[s+1],o);return o&&Tl(o,o.next)&&(Do(o),o=o.next),o}function $r(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Tl(e,e.next)||Le(e.prev,e,e.next)===0)){if(Do(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Io(n,t,e,i,r,s,o){if(!n)return;!o&&s&&z_(n,i,r,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?R_(n,i,r,s):C_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Do(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=P_($r(n),t,e),Io(n,t,e,i,r,s,2)):o===2&&I_(n,t,e,i,r,s):Io($r(n),t,e,i,r,s,1);break}}}function C_(n){let t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=r<s?r<o?r:o:s<o?s:o,h=a<l?a<c?a:c:l<c?l:c,f=r>s?r>o?r:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Ds(r,a,s,l,o,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function R_(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Le(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,x=a>l?a>c?a:c:l>c?l:c,p=u>h?u>f?u:f:h>f?h:f,m=su(d,g,t,e,i),M=su(x,p,t,e,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=m&&b&&b.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==r&&v!==o&&Ds(a,u,l,h,c,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=d&&b.x<=x&&b.y>=g&&b.y<=p&&b!==r&&b!==o&&Ds(a,u,l,h,c,f,b.x,b.y)&&Le(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==r&&v!==o&&Ds(a,u,l,h,c,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=M;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=p&&b!==r&&b!==o&&Ds(a,u,l,h,c,f,b.x,b.y)&&Le(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function P_(n,t,e){let i=n;do{let r=i.prev,s=i.next.next;!Tl(r,s)&&hp(r,i,i.next,s)&&Lo(r,s)&&Lo(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),Do(i),Do(i.next),i=n=s),i=i.next}while(i!==n);return $r(i)}function I_(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k_(o,a)){let l=up(o,a);o=$r(o,o.next),l=$r(l,l.next),Io(o,t,e,i,r,s,0),Io(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function L_(n,t,e,i){let r=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=cp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(B_(c));for(r.sort(D_),s=0;s<r.length;s++)e=U_(r[s],e);return e}function D_(n,t){return n.x-t.x}function U_(n,t){let e=N_(n,t);if(!e)return t;let i=up(e,n);return $r(i,i.next),$r(e,e.next)}function N_(n,t){let e=t,i=-1/0,r,s=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,r=e.x<e.next.x?e:e.next,f===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,c=r.y,u=1/0,h;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&Ds(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(s-e.x),Lo(e,n)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&F_(r,e)))&&(r=e,u=h)),e=e.next;while(e!==a);return r}function F_(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function z_(n,t,e,i){let r=n;do r.z===0&&(r.z=su(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,O_(r)}function O_(n){let t,e,i,r,s,o,a,l,c=1;do{for(e=n,n=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,c*=2}while(o>1);return n}function su(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function B_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ds(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function k_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!V_(n,t)&&(Lo(n,t)&&Lo(t,n)&&H_(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||Tl(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Tl(n,t){return n.x===t.x&&n.y===t.y}function hp(n,t,e,i){let r=Ua(Le(n,t,e)),s=Ua(Le(n,t,i)),o=Ua(Le(e,i,n)),a=Ua(Le(e,i,t));return!!(r!==s&&o!==a||r===0&&Da(n,e,t)||s===0&&Da(n,i,t)||o===0&&Da(e,n,i)||a===0&&Da(e,t,i))}function Da(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ua(n){return n>0?1:n<0?-1:0}function V_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Lo(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function H_(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function up(n,t){let e=new ou(n.i,n.x,n.y),i=new ou(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Nd(n,t,e,i){let r=new ou(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Do(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ou(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function G_(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var vr=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Fd(t),zd(i,t);let o=t.length;e.forEach(Fd);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,zd(i,e[l]);let a=E_.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Fd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function zd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var xl=class n extends be{constructor(t=new qs([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(r,3)),this.setAttribute("uv",new ce(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:W_,v,b=!1,R,T,A,I;m&&(v=m.getSpacedPoints(u),b=!0,f=!1,R=m.computeFrenetFrames(u,!1),T=new P,A=new P,I=new P),f||(p=0,d=0,g=0,x=0);let z=a.extractPoints(c),y=z.shape,w=z.holes;if(!vr.isClockWise(y)){y=y.reverse();for(let Q=0,C=w.length;Q<C;Q++){let tt=w[Q];vr.isClockWise(tt)&&(w[Q]=tt.reverse())}}let F=vr.triangulateShape(y,w),V=y;for(let Q=0,C=w.length;Q<C;Q++){let tt=w[Q];y=y.concat(tt)}function K(Q,C,tt){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(C,tt)}let D=y.length,X=F.length;function B(Q,C,tt){let it,et,rt,ut=Q.x-C.x,ot=Q.y-C.y,E=tt.x-Q.x,_=tt.y-Q.y,U=ut*ut+ot*ot,q=ut*_-ot*E;if(Math.abs(q)>Number.EPSILON){let J=Math.sqrt(U),Y=Math.sqrt(E*E+_*_),bt=C.x-ot/J,pt=C.y+ut/J,_t=tt.x-_/Y,te=tt.y+E/Y,st=((_t-bt)*_-(te-pt)*E)/(ut*_-ot*E);it=bt+ut*st-Q.x,et=pt+ot*st-Q.y;let Mt=it*it+et*et;if(Mt<=2)return new ct(it,et);rt=Math.sqrt(Mt/2)}else{let J=!1;ut>Number.EPSILON?E>Number.EPSILON&&(J=!0):ut<-Number.EPSILON?E<-Number.EPSILON&&(J=!0):Math.sign(ot)===Math.sign(_)&&(J=!0),J?(it=-ot,et=ut,rt=Math.sqrt(U)):(it=ut,et=ot,rt=Math.sqrt(U/2))}return new ct(it/rt,et/rt)}let j=[];for(let Q=0,C=V.length,tt=C-1,it=Q+1;Q<C;Q++,tt++,it++)tt===C&&(tt=0),it===C&&(it=0),j[Q]=B(V[Q],V[tt],V[it]);let ht=[],lt,Lt=j.concat();for(let Q=0,C=w.length;Q<C;Q++){let tt=w[Q];lt=[];for(let it=0,et=tt.length,rt=et-1,ut=it+1;it<et;it++,rt++,ut++)rt===et&&(rt=0),ut===et&&(ut=0),lt[it]=B(tt[it],tt[rt],tt[ut]);ht.push(lt),Lt=Lt.concat(lt)}for(let Q=0;Q<p;Q++){let C=Q/p,tt=d*Math.cos(C*Math.PI/2),it=g*Math.sin(C*Math.PI/2)+x;for(let et=0,rt=V.length;et<rt;et++){let ut=K(V[et],j[et],it);gt(ut.x,ut.y,-tt)}for(let et=0,rt=w.length;et<rt;et++){let ut=w[et];lt=ht[et];for(let ot=0,E=ut.length;ot<E;ot++){let _=K(ut[ot],lt[ot],it);gt(_.x,_.y,-tt)}}}let qt=g+x;for(let Q=0;Q<D;Q++){let C=f?K(y[Q],Lt[Q],qt):y[Q];b?(A.copy(R.normals[0]).multiplyScalar(C.x),T.copy(R.binormals[0]).multiplyScalar(C.y),I.copy(v[0]).add(A).add(T),gt(I.x,I.y,I.z)):gt(C.x,C.y,0)}for(let Q=1;Q<=u;Q++)for(let C=0;C<D;C++){let tt=f?K(y[C],Lt[C],qt):y[C];b?(A.copy(R.normals[Q]).multiplyScalar(tt.x),T.copy(R.binormals[Q]).multiplyScalar(tt.y),I.copy(v[Q]).add(A).add(T),gt(I.x,I.y,I.z)):gt(tt.x,tt.y,h/u*Q)}for(let Q=p-1;Q>=0;Q--){let C=Q/p,tt=d*Math.cos(C*Math.PI/2),it=g*Math.sin(C*Math.PI/2)+x;for(let et=0,rt=V.length;et<rt;et++){let ut=K(V[et],j[et],it);gt(ut.x,ut.y,h+tt)}for(let et=0,rt=w.length;et<rt;et++){let ut=w[et];lt=ht[et];for(let ot=0,E=ut.length;ot<E;ot++){let _=K(ut[ot],lt[ot],it);b?gt(_.x,_.y+v[u-1].y,v[u-1].x+tt):gt(_.x,_.y,h+tt)}}}Z(),nt();function Z(){let Q=r.length/3;if(f){let C=0,tt=D*C;for(let it=0;it<X;it++){let et=F[it];zt(et[2]+tt,et[1]+tt,et[0]+tt)}C=u+p*2,tt=D*C;for(let it=0;it<X;it++){let et=F[it];zt(et[0]+tt,et[1]+tt,et[2]+tt)}}else{for(let C=0;C<X;C++){let tt=F[C];zt(tt[2],tt[1],tt[0])}for(let C=0;C<X;C++){let tt=F[C];zt(tt[0]+D*u,tt[1]+D*u,tt[2]+D*u)}}i.addGroup(Q,r.length/3-Q,0)}function nt(){let Q=r.length/3,C=0;St(V,C),C+=V.length;for(let tt=0,it=w.length;tt<it;tt++){let et=w[tt];St(et,C),C+=et.length}i.addGroup(Q,r.length/3-Q,1)}function St(Q,C){let tt=Q.length;for(;--tt>=0;){let it=tt,et=tt-1;et<0&&(et=Q.length-1);for(let rt=0,ut=u+p*2;rt<ut;rt++){let ot=D*rt,E=D*(rt+1),_=C+it+ot,U=C+et+ot,q=C+et+E,J=C+it+E;Dt(_,U,q,J)}}}function gt(Q,C,tt){l.push(Q),l.push(C),l.push(tt)}function zt(Q,C,tt){Ht(Q),Ht(C),Ht(tt);let it=r.length/3,et=M.generateTopUV(i,r,it-3,it-2,it-1);Kt(et[0]),Kt(et[1]),Kt(et[2])}function Dt(Q,C,tt,it){Ht(Q),Ht(C),Ht(it),Ht(C),Ht(tt),Ht(it);let et=r.length/3,rt=M.generateSideWallUV(i,r,et-6,et-3,et-2,et-1);Kt(rt[0]),Kt(rt[1]),Kt(rt[3]),Kt(rt[1]),Kt(rt[2]),Kt(rt[3])}function Ht(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function Kt(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return X_(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new dl[r.type]().fromJSON(r)),new n(i,t.options)}},W_={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new ct(s,o),new ct(a,l),new ct(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],x=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-h),new ct(f,1-g),new ct(x,1-m)]:[new ct(a,1-l),new ct(u,1-h),new ct(d,1-g),new ct(p,1-m)]}};function X_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Mr=class n extends be{constructor(t=new qs([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(s,3)),this.setAttribute("uv",new ce(o,2));function c(u){let h=r.length/3,f=u.extractPoints(e),d=f.shape,g=f.holes;vr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];vr.isClockWise(M)===!0&&(g[p]=M.reverse())}let x=vr.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];d=d.concat(M)}for(let p=0,m=d.length;p<m;p++){let M=d[p];r.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=x.length;p<m;p++){let M=x[p],v=M[0]+h,b=M[1]+h,R=M[2]+h;i.push(v,b,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return q_(e,t)}static fromJSON(t,e){let i=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=e[t.shapes[r]];i.push(o)}return new n(i,t.curveSegments)}};function q_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}var yl=class n extends be{constructor(t=new ul(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new ct,u=new P,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function x(){for(let v=0;v<e;v++)p(v);p(s===!1?e:0),M(),m()}function p(v){u=t.getPointAt(v/e,u);let b=o.normals[v],R=o.binormals[v];for(let T=0;T<=r;T++){let A=T/r*Math.PI*2,I=Math.sin(A),z=-Math.cos(A);l.x=z*b.x+I*R.x,l.y=z*b.y+I*R.y,l.z=z*b.z+I*R.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let b=1;b<=r;b++){let R=(r+1)*(v-1)+(b-1),T=(r+1)*v+(b-1),A=(r+1)*v+b,I=(r+1)*(v-1)+b;g.push(R,T,I),g.push(T,A,I)}}function M(){for(let v=0;v<=e;v++)for(let b=0;b<=r;b++)c.x=v/e,c.y=b/r,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new dl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Na(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Y_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},au=class extends Ys{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Of,endingEnd:Of}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bf:s=t,a=2*e-i;break;case kf:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bf:o=t,l=2*i-e;break;case kf:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(r-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*p+(1.5+d)*x+.5*g,b=d*p-d*x;for(let R=0;R!==a;++R)s[R]=m*o[u+R]+M*o[c+R]+v*o[l+R]+b*o[h+R];return s}},lu=class extends Ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(r-e),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},cu=class extends Ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},li=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Na(e,this.TimeBufferType),this.values=Na(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Na(t.times,Array),values:Na(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new au(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ha:e=this.InterpolantFactoryMethodDiscrete;break;case Nh:e=this.InterpolantFactoryMethodLinear;break;case _c:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return Nh;case this.InterpolantFactoryMethodSmooth:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Y_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===_c,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Nh;var Jr=class extends li{constructor(t,e,i){super(t,e,i)}};Jr.prototype.ValueTypeName="bool";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=Ha;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class extends li{};hu.prototype.ValueTypeName="color";var uu=class extends li{};uu.prototype.ValueTypeName="number";var fu=class extends Ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)si.slerpFlat(s,0,o,c-a,o,c,l);return s}},_l=class extends li{InterpolantFactoryMethodLinear(t){return new fu(this.times,this.values,this.getValueSize(),t)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends li{constructor(t,e,i){super(t,e,i)}};jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Ha;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends li{};du.prototype.ValueTypeName="vector";var Od={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},pu=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},K_=new pu,Uo=class{constructor(t){this.manager=t!==void 0?t:K_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var mu=class extends Uo{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Od.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;let a=So("img");function l(){u(),Od.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(h){u(),r&&r(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}};var No=class extends Uo{constructor(t){super(t)}load(t,e,i,r){let s=new fn,o=new mu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}};var Cu="\\[\\]\\.:\\/",Z_=new RegExp("["+Cu+"]","g"),Ru="[^"+Cu+"]",$_="[^"+Cu.replace("\\.","")+"]",J_=/((?:WC+[\/:])*)/.source.replace("WC",Ru),j_=/(WCOD+)?/.source.replace("WCOD",$_),Q_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),tM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),eM=new RegExp("^"+J_+j_+Q_+tM+"$"),nM=["material","materials","bones","map"],gu=class{constructor(t,e,i){let r=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z_,"")}static parseTrackName(t){let e=eM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);nM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=gu;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fb=new Float32Array(1);var Bd=new se,Ml=class{constructor(t,e,i=0,r=1/0){this.ray=new To(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bd),this}intersectObject(t,e=!0,i=[]){return vu(t,this,i,e),i.sort(kd),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)vu(t[r],this,i,e);return i.sort(kd),i}};function kd(n,t){return n.distance-t.distance}function vu(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)vu(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var iM="\u0418\u0434\u0451\u0442 \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0441\u0438\u0433\u043D\u0430\u043B\u0430 \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430 \u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0446\u0435\u0432",fp="\u0421\u0418\u0413\u041D\u0410\u041B \u041F\u041E\u041B\u0423\u0427\u0415\u041D",Pu=["\u041C\u0430\u043A\u0440\u043E\u043D:","\u0414\u0430, \u042D\u043D\u0434\u0438, \u0438\u043C\u0435\u043D\u043D\u043E \u043C\u044B \u0434\u043E\u043B\u0436\u043D\u044B","\u0440\u0435\u0448\u0430\u0442\u044C, \u043A\u0443\u0434\u0430 \u0432\u0435\u0434\u0451\u0442 \u044D\u0442\u043E\u0442 \u043F\u0443\u0442\u044C,","\u0430 \u043D\u0435 \u0440\u0443\u0441\u0441\u043A\u0438\u0435. \u041C\u044B \u2014 \u0415\u0432\u0440\u043E\u043F\u0430.","\u0420\u0443\u0441\u0441\u043A\u0438\u0435 \u0432\u0441\u0435\u0433\u0434\u0430 \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F","\u0430\u0437\u0438\u0430\u0442\u0430\u043C\u0438, \u043A\u0430\u043A\u0438\u043C\u0438 \u043E\u043D\u0438 \u0431\u044B\u043B\u0438","\u0435\u0449\u0451 \u0441\u043E \u0432\u0440\u0435\u043C\u0451\u043D \u0418\u0432\u0430\u043D\u0430 \u0413\u0440\u043E\u0437\u043D\u043E\u0433\u043E."],ts=7e3,Iu=ts+350,Al=Iu+1650,pp=15400,mp=Al+pp,Qr="#8ffad1",dp="#fff4d8";function gp(){let n=document.createElement("canvas");n.width=1152,n.height=648,n.id="monitor",n.setAttribute("aria-hidden","true");let t=n.getContext("2d",{alpha:!1}),e=new ai(n);e.generateMipmaps=!1,e.minFilter=on;let i=t.createRadialGradient(576,305,10,576,305,660);i.addColorStop(0,"#123a35"),i.addColorStop(1,"#040f12");let r=t.createLinearGradient(0,0,0,648);r.addColorStop(0,"#040d10"),r.addColorStop(.14,"#040d1000"),r.addColorStop(.86,"#040d1000"),r.addColorStop(1,"#040d10");function s(c,u,h,f=dp){t.font=h,t.fillStyle=f,t.textAlign="center",t.fillText(c,576,u,1050)}function o(c,u,h){t.lineWidth=3,t.strokeStyle=Qr,t.beginPath();for(let f=68;f<=1084;f+=2){let d=(f-576)/508,g=Math.exp(-5*d*d),x=Math.sin(55*d+h)*Math.cos(15*d-h*.43);t.lineTo(f,c+u*g*(x+.23*Math.sin(135*d+h)))}t.stroke()}function a(c=-1){let u=c>=Al;if(t.fillStyle=u?"#040d10":i,t.fillRect(0,0,1152,648),!u){t.fillStyle="#83e3c210";for(let h=0;h<1152;h+=36)t.fillRect(h,0,1,648);for(let h=0;h<648;h+=36)t.fillRect(0,h,1152,1);t.fillStyle=Qr;for(let h of[32,1120])for(let f of[32,616])t.fillRect(h,f,h<576?38:-38,3),t.fillRect(h,f,3,f<324?38:-38);s("\u041A\u0410\u041D\u0410\u041B   05     /     \u0418\u0413\u0420\u041E\u0412\u0410\u042F \u0421\u0426\u0415\u041D\u0410",77,"bold 26px monospace",Qr)}if(c<0)o(283,125,1),s("\u041E\u0416\u0418\u0414\u0410\u041D\u0418\u0415 \u0421\u0418\u0413\u041D\u0410\u041B\u0410",494,"bold 62px sans-serif");else if(c<Iu){let h=Math.min(1,c/ts);o(160,43,c*.005),s("\u0418\u0434\u0451\u0442 \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0441\u0438\u0433\u043D\u0430\u043B\u0430",275,"bold 64px sans-serif"),s("\u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430 \u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0446\u0435\u0432",351,"bold 64px sans-serif"),t.fillStyle="#335753",t.fillRect(108,410,936,22),t.fillStyle=Qr,t.fillRect(108,410,936*h,22),s(Math.floor(h*100)+"%",550,"bold 82px monospace",Qr)}else if(!u)o(240,98,3),s(fp,442,"bold 91px sans-serif",Qr);else{let h=714-(c-Al)/pp*(820+(Pu.length-1)*89);Pu.forEach((f,d)=>s(f,h+d*89,d?"60px Georgia, serif":"bold 60px Georgia, serif",d?dp:Qr)),t.fillStyle=r,t.fillRect(0,0,1152,648)}e.needsUpdate=!0}a();function l(c){return c<Iu?iM:c<Al?fp:"\u0418\u0433\u0440\u043E\u0432\u0430\u044F \u0441\u0446\u0435\u043D\u0430. "+Pu.join(" ")}return{texture:e,draw:a,description:l,panel:n}}var xp=[{key:"ucl",title:"\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u041B\u0427",scores:"6-\u0439 \u0442\u0443\u0440. \u0421\u0435\u0440\u0433\u0435\u0439 368, \u0421\u043B\u0430\u0432\u0430 365, \u0414\u0430\u043C\u0438\u0440 358.",color:"#59cdff",shade:"#103abe",badge:[.105,.174]},{key:"epl",title:"\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0410\u041F\u041B",scores:"17-\u0439 \u0442\u0443\u0440. \u0421\u0435\u0440\u0433\u0435\u0439 1077, \u0421\u043B\u0430\u0432\u0430 1060, \u0414\u0430\u043C\u0438\u0440 988.",color:"#d395ff",shade:"#590db3",badge:[.161,.268]},{key:"rpl",title:"\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0420\u041F\u041B",scores:"17-\u0439 \u0442\u0443\u0440. \u0421\u0435\u0440\u0433\u0435\u0439 959, \u0414\u0430\u043C\u0438\u0440 930, \u0421\u043B\u0430\u0432\u0430 912.",color:"#ffbc70",shade:"#a81b2f",badge:[.114,.202]}];function rM(n){n.fillStyle="#161616",n.fillRect(0,0,1600,900),n.save(),n.translate(800,450),n.scale(1.48,1.48),n.translate(-408,-50),n.strokeStyle="#00c78b",n.lineWidth=22;let t="M109 51C109 -18 4 -18 4 51C4 120 109 120 109 51M109 -1V103";for(let[e,i]of[[0,"M31 103V0Q31 -43 73 -43H88M0 10H81"],[100,t],[251,"M0 -1V103M0 50C0 -17 94 -16 94 43V103"],[367,"M29 -35V64Q29 93 60 93H82M0 10H80"],[467,t],[609,"M88 30C86 -10 3 -9 3 23C3 62 89 37 89 76C89 112 4 112 0 73"],[719,"M0 -1L46 95M97 -1L43 115Q32 140 7 140H-3"]])n.save(),n.translate(e,0),n.stroke(new Path2D(i)),n.restore();n.restore()}function sM(n){n.save(),n.scale(1600/1024,900/576);let t=n.createRadialGradient(512,248,32,512,288,640);t.addColorStop(0,"#184b99"),t.addColorStop(1,"#020918"),n.fillStyle=t,n.fillRect(0,0,1024,576),n.fillStyle="#84baff0a";for(let e=56;e<968;e+=152)n.fillRect(e,32,76,512);n.lineWidth=3,n.strokeStyle="#7abfff66",n.strokeRect(56,32,912,512),n.beginPath(),n.moveTo(512,32),n.lineTo(512,544),n.stroke(),n.beginPath(),n.arc(512,288,86,0,2*Math.PI),n.stroke();for(let e of[56,968]){let i=Math.sign(512-e);n.strokeRect(e,138,i*126,300),n.strokeRect(e,223,i*48,130),n.fillStyle="#a9dbff88",n.fillRect(e+i*90-3,285,6,6)}n.restore()}var Lu=210,Du=1180,wr=218,oM=34,Uu=n=>450-wr/2+(n-1)*(wr+oM);function vp(n){if(!n)return-1;let t=1600*n.x,e=900*(1-n.y);return t<Lu||t>Lu+Du?-1:xp.findIndex((i,r)=>e>=Uu(r)&&e<=Uu(r)+wr)}function aM(n,t,e,i){let{title:r,color:s,shade:o,badge:a,image:l}=t;n.save(),n.translate(Lu,Uu(e));let c=n.createLinearGradient(0,0,Du,wr);if(c.addColorStop(0,"#050e24"),c.addColorStop(1,o),n.fillStyle=c,n.strokeStyle=i?"#fff":s,n.lineWidth=i?9:4,n.shadowColor=i?s:"#0009",n.shadowBlur=i?31:16,n.beginPath(),n.roundRect(0,0,Du,wr,28),n.fill(),n.stroke(),n.shadowBlur=0,l.naturalWidth){let u=l.naturalWidth*a[1];n.save(),n.beginPath(),n.arc(128,wr/2,87,0,Math.PI*2),n.clip(),n.drawImage(l,(l.naturalWidth-u)/2,l.naturalHeight*a[0]-u/2,u,u,41,wr/2-87,174,174),n.restore()}n.fillStyle="#fff",n.font="bold 84px system-ui, sans-serif",n.textAlign="left",n.fillText(r,292,wr/2+29),n.strokeStyle=s,n.lineCap=n.lineJoin="round",n.lineWidth=12,n.stroke(new Path2D("M1068 76l33 33-33 33")),n.restore()}function lM(n,{image:t,shade:e,color:i}){let r=n.createRadialGradient(800,450,160,800,450,910);if(r.addColorStop(0,e),r.addColorStop(1,"#020719"),n.fillStyle=r,n.fillRect(0,0,1600,900),t.complete&&t.naturalWidth){let s=900*t.naturalWidth/t.naturalHeight;n.drawImage(t,(1600-s)/2,0,s,900)}else n.fillStyle="#fff",n.font="600 58px system-ui, sans-serif",n.textAlign="center",n.fillText(t.complete?"\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430":"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026",800,470);n.strokeStyle=i,n.lineWidth=12,n.lineCap=n.lineJoin="round",n.stroke(new Path2D("M143 393l-57 57 57 57M86 450h130"))}function yp(n,t,e){let i=document.createElement("canvas");i.width=1600,i.height=900;let r=i.getContext("2d",{alpha:!1}),s=new ai(i),o=document.createElement("section");o.id="standings",o.setAttribute("aria-label","\u0422\u0443\u0440\u043D\u0438\u0440\u043D\u044B\u0435 \u0442\u0430\u0431\u043B\u0438\u0446\u044B");let a=document.createElement("div");a.className="screen-controls";let l=document.createElement("button"),c=xp.map(R=>({...R,image:new Image})),u=-1,h=-1;function f(){r.save(),u===-1?(sM(r),c.forEach((R,T)=>aM(r,R,T,T===h))):lM(r,c[u]),r.restore(),s.needsUpdate=!0,t()}function d(R){h!==R&&(h=R,u===-1&&f())}function g(R){u=R,h=-1;let{title:T,scores:A}=c[R];l.setAttribute("aria-label",T+". "+A+" \u041A \u0432\u044B\u0431\u043E\u0440\u0443 \u043B\u0438\u0433\u0438"),a.replaceChildren(l),l.focus({preventScroll:!0}),f()}let x=c.map(({title:R},T)=>{let A=document.createElement("button");return A.textContent=R,A.onfocus=()=>d(T),A.onblur=()=>d(-1),A.onclick=()=>g(T),A});function p(){return u===-1?!1:(h=u,u=-1,a.replaceChildren(...x),f(),x[h].focus({preventScroll:!0}),!0)}l.onclick=p;let m=document.createElement("button");m.id="leaveStandings",m.textContent="\u0412\u0441\u0442\u0430\u0442\u044C",m.onclick=e,o.append(a,m);function M(R=!0){if(u=h=-1,R){r.save(),rM(r),r.restore(),s.needsUpdate=!0;return}a.replaceChildren(...x);for(let{key:T,image:A}of c)A.src&&!(A.complete&&!A.naturalWidth)||(A.onload=A.onerror=()=>{o.isConnected&&f()},A.src=n("standings-"+T+".jpg"));f()}function v(R){return u!==-1?!!R:(d(vp(R)),h!==-1)}function b(R){if(!R||p())return;let T=vp(R);T!==-1&&g(T)}return M(),{texture:s,panel:o,draw:M,hover:v,click:b,backToMenu:p}}var It={x:1.36,y:-26.55,half:.53},es={offset:15.3,depth:52.8,height:1.28},El=2.12,Cn={x:24,y:26.1,z:1.52,half:.62,clearance:.06};function _p(n,t,e,i,r){let s=It.x-n,o=It.y-t,a=.2,l=f=>{let d=Math.abs(f-Cn.y)-Cn.half;return Cn.x-a+(a-Cn.clearance)*(1-Math.min(1,Math.max(0,d/.3)))},c=(f,d)=>{if(f<-30.6+a||d<-6.6+a||f>l(d)||d>52.8-a||d<a&&Math.abs(f)<1&&Math.abs(f)>It.half)return!1;for(let g=0;g<r.length;g+=4)if(f>r[g]-a&&f<r[g+2]+a&&d>r[g+1]-a&&d<r[g+3]+a)return!1;return!0},u=Math.min(l(o),s-e);c(u,o)&&(s=u);let h=Math.min(l(o-i),s);return c(h,o-i)&&(s=h,o-=i),[It.x-s,It.y-o]}function cM(n){let t=n.createGain();t.gain.value=0,t.connect(n.destination);for(let[e,i]of[[60,.022],[120,.033],[120.38,.009]]){let r=n.createOscillator(),s=n.createGain();r.frequency.value=e,s.gain.value=i,r.connect(s).connect(t),r.start()}return t}function Mp(n,t,e){let i=cM(n),r=new Audio;r.preload="auto";let s=n.createBiquadFilter();s.type="highshelf",s.frequency.value=6500,s.gain.value=-3;let o=n.createGain();o.gain.value=0,n.createMediaElementSource(r).connect(s).connect(o).connect(n.destination);let a=-1,l=!1,c,u=!1,h=0;function f(M){a=M,o.gain.setValueAtTime(0,n.currentTime),r.src=t[a].src}async function d(){let M=++h;u=!1;try{if(await r.play(),M!==h||!l)return;let v=.34*10**(t[a].trimDb/20);o.gain.setTargetAtTime(v,n.currentTime,.16)}catch(v){if(M!==h||!l)return;v.name==="NotAllowedError"?u=!0:e()}}r.onended=()=>{l&&(f(1-a),d())};function g(){l&&u&&d()}function x(){a<0&&!c&&f(Math.random()<.5?0:1)}function p(){clearTimeout(c),c=null,x(),r.error?f(a):r.ended&&f(1-a),l=!0,i.gain.setTargetAtTime(.08,n.currentTime,.1),d()}function m(M){++h,l=!1,clearTimeout(c),i.gain.setTargetAtTime(0,n.currentTime,.06),o.gain.setTargetAtTime(0,n.currentTime,M?.12:.01),M&&(a=-1),c=setTimeout(()=>{r.pause(),c=null},M?800:55)}return{prepare:x,start:p,stop:m,gesture:g}}var bp=`
 varying vec3 P,N,C,L;
 varying vec2 U;
 uniform sampler2D pic,wood;
 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 void main(){
   vec3 local=vec3(${It.x}-P.x,${It.y}-P.y,P.z);
   vec3 n=normalize(N), eye=cameraPosition-P;
   float dist=length(eye);
   vec3 v=eye/dist;
   float fres=pow(max(0.,1.-abs(dot(n,v))),3.);
   vec3 col=C;
   vec3 extra=vec3(0.);
   float grain=.011;
   #if K==63
     // Clear glass facing wallpaper. The ceiling light reflection slides
     // independently of the shadow the frame casts on the paper behind.
     vec3 r=reflect(-v,n);
     float reach=5.*C.r/max(.01,dot(r,n));
     vec2 hit=reach*vec2(dot(r.xy,vec2(n.y,-n.x)),r.z);
     vec2 gap=abs(hit-(U-.5)*10.);
     float d=max(gap.x,gap.y);
     float gleam=1.-smoothstep(.14,.24,d);
     float bloom=exp(-2.8*d);
     float dust=texture2D(pic,vec2(local.x+local.y,local.z)*1.3).r;
     vec3 shine=mix(vec3(.25,.28,.22),vec3(1.,.88,.59),gleam+.34*bloom);
     gl_FragColor=vec4(shine,.16+.46*gleam+.19*bloom+.18*fres+.12*(dust-.7));
     return;
   #endif
   #if K==52
     if(abs(local.y-${es.depth})<.003){
       vec2 q=vec2(local.x+${es.offset},local.z-${es.height});
       if(length(q)<.87) discard;
       // The flange casts a narrow shadow on the original wallpaper.
       col*=1.-.53*exp(-16.*max(0.,length(q+vec2(.035,.037))-1.02));
     }
     vec2 st=vec2(local.x+local.y,local.z);
     vec2 uv=st/1.59;
     float paper=texture2D(pic,uv).r;
     // Keep the 53 cm seams aligned. Vary the fine fibres and the
     // underlying wall colour on different, much larger length scales.
     float fleck=texture2D(pic,uv*2.83+vec2(.31,.47)).r;
     float wash=texture2D(pic,uv*vec2(.157,.29)).r;
     float strip=hash(vec2(floor(st.x/.53),dot(n.xy,vec2(11.,33.))));
     col*=1.+.87*(paper-.706)+.33*(fleck-.706)+.44*(wash-.706)+.010*(strip-.5);
     // At arm's length the paper relief catches raking light. Blend
     // away the fine directional response below a pixel of coverage.
     float detail=1.-smoothstep(.00045,.0018,length(fwidth(uv)));
     if(detail>0.){
       float edge=texture2D(pic,uv+vec2(.00024,.00049)).r-paper;
       col+=vec3(.77,.74,.53)*edge*detail;
     }
     col*=1.-.095*exp(-115.*local.z);
     extra=L*fres*vec3(.039,.042,.032);
   #elif K==53
     vec2 st=local.xy;
     float tuft=texture2D(pic,st/2.4).r;
     float fine=texture2D(pic,mat2(.83,-.55,.55,.83)*st/.94).r;
     float worn=texture2D(pic,st/13.37).r;
     col*=1.+.58*(tuft-.706)+.28*(fine-.706)+.24*(worn-.706);
     extra=vec3(.046,.044,.035)*L*fres;
   #elif K==54
     vec2 tiles=local.xy/1.2;
     float mineral=texture2D(pic,tiles).r;
     col*=1.+1.12*(mineral-.706);
     col*=.988+.024*hash(floor(tiles*2.));
   #elif K==55
     // Warm opal acrylic, subtly brighter above each fluorescent tube.
     vec2 uv=U-.5;
     float rim=smoothstep(.454,.50,max(abs(uv.x),abs(uv.y)));
     float tubes=cos(uv.x*18.85);
     float prism=cos(uv.x*810.)*cos(uv.y*1620.);
     float nearField=1.-smoothstep(.001,.005,fwidth(uv.x)+fwidth(uv.y));
     col=vec3(.948,.936,.801)+vec3(1.,1.,1.24)*(.009*tubes-.035*rim-.03*fres+.014*nearField*prism);
     if(local.x < -24. || local.y < 0.) col*=vec3(1.05,.91,.69);
     grain=.008;
   #elif K==56
     vec2 st=abs(n.z)>.65?local.xy:vec2(local.x+local.y,local.z);
     col*=.47+.53*texture2D(wood,st*.83).rgb/vec3(.615,.35,.177);
     extra=L*(.055*fres+.08*pow(max(0.,reflect(-v,n).z),18.));
   #elif K==57 || K==60
     vec2 st=vec2(local.x-.63*local.y,local.z+.77*local.y);
     float nap=texture2D(pic,st*.93).r;
     col*=.64+.53*nap;
     #if K==60
       vec2 weave=vec2(st.x+st.y,st.x-st.y)*49.;
       float pat=cos(weave.x)*cos(weave.y)*(1.-smoothstep(.85,3.,fwidth(weave.x)));
       col*=.98+.23*pat;
     #endif
     extra=L*(.11*fres);
     grain=.044;
   #elif K==59 || K==61
     vec3 r=reflect(-v,n);
     float light=pow(max(0.,r.z),4.);
     extra=vec3(.94,.88,.71)*L*(.09+.36*fres+.42*light);
     #if K==61
       extra*=.47;
       // Soft image of the ceiling strips in the CRT's smoked glass.
       vec2 lit=abs(fract(r.xy*vec2(1.9,1.3)+.5)-.5);
       extra+=vec3(.11,.105,.08)*smoothstep(.07,.22,r.z)*(1.-smoothstep(.08,.14,max(lit.x,lit.y*.48)));
     #endif
   #else
     extra=L*.033*fres;
   #endif
   vec3 rgb=col*L+extra;
   #if K!=55
     // Roll off bright spots while keeping the diffusers white.
     rgb=mix(rgb,1.-.17*exp(-max(rgb-.83,0.)/.17),step(.83,rgb));
   #endif
   float haze=1.-exp(-.004*max(0.,dist-5.));
   rgb=mix(rgb,vec3(.67,.60,.34),haze);
   rgb+=grain*(hash(gl_FragCoord.xy)-.5);
   gl_FragColor=vec4(rgb,1.);
 }`;var{min:Cl,max:Bo,abs:Oo,atan2:hM,cos:wp,sin:Nu,PI:Sp}=Math,Zs=(n,t,e)=>Cl(e,Bo(n,t));function Sr(n){return n=Zs(n,0,1),n*n*(3-2*n)}var Rl=class{constructor({x:t,depth:e,pitch:i,start:r,count:s}){this.x=It.x-t,this.y=It.y-e,this.start=r,this.pitch=i,this.end=r+(s-1)*i,this.reset()}reset(){this.upper=!1,this.open=0,this.calling=!1,this.exited=!1,this.ride=null,this.wave=0,this.outside=!1,this.encounter=0}get callable(){return!this.upper&&!this.calling&&!this.ride&&!this.open}get sound(){return this.ride?"car":this.upper?this.exited?"goodbye":"car":"maze"}call(){this.callable&&(this.calling=!0,this.time=0)}swing(t){return Sr((this.wave-(t?.85+.058*(t-1):.15))/(t?.42:.69))}speed(t){if(!this.upper)return El;let e=t-this.y;return e>this.end?2.12+4.38*Sr((e-this.end)/5):2.12+2.6*Sr((e-this.start)/7)*Sr((this.end-e)/7)}move(t,e,i,r,s){if(this.ride)return[t,e];let o=t-this.x,a=e-this.y;if(this.upper&&a>this.end+.12){let u=a-this.end,h=o+i,f=u+r;return r<0&&u<3&&u>1.24&&Oo(o)<1.12&&(h-=Zs(h,-1,1)*Cl(1,-r*1.35)),f<1.24&&h>-.88&&h<-.276&&(o<=-.88?h=-.88:o>=-.276?h=-.276:f=1.24),(h<-.276||h>.355)&&(f=Bo(.28,f)),[this.x+h,this.y+this.end+f]}if(!this.upper&&(this.open<1||a>=.2&&(a+r>=.2||Oo(o+i)>.5)))return _p(t,e,i,r,s);let l=o+i,c=a+r;if(a<.2||c<.2){let u=a<-.55?.68:a<.2?.5:1.32;l=Zs(l,-u,u),Oo(l)>.5&&c>-.55&&a<-.55&&(c=-.55),Oo(l)>.5&&a>=.2&&(c=Bo(.2,c)),c=Bo(-2.01,c)}else if(this.upper&&(a<this.start-.3&&(l=Zs(l,-1.33,1.33)),c>=this.start-.3)){Oo(l)>.355&&a<this.start-.3?c=this.start-.301:l=Zs(l,-.276,.355);let u=Bo(0,Math.ceil((a-this.start+.25)/this.pitch)),h=this.start+u*this.pitch;h<=this.end&&this.swing(u)<.95&&(c=Cl(c,h-.26))}return[this.x+l,this.y+c]}tick(t,e,i=!1,r=1){let s=e[1]-this.y;if(this.calling&&(this.time+=t,this.open=Sr((this.time-.48)/1.22),this.open===1&&(this.calling=!1)),!this.ride&&this.open===1&&(s>.08&&(this.exited=!0),s<-.8&&this.exited&&(this.ride={from:e,down:this.upper},this.exited=!1,this.encounter=0,this.time=0)),this.ride){let{from:o,down:a}=this.ride,l=this.time+=t;this.open=1-Sr(l/1.23)+Sr((l-4.32)/1.18),l>=2.8&&(this.upper=!a),this.wave=0;let c=Sr(l/1.33),u=hM(-Nu(o[3]),wp(o[3])),h=Nu(Sp*Zs((l-1.23)/3,0,1)),f=(a?-1:1)*h*(.049*wp((l-1.23)*Sp/3)+.0025*Nu(29*l));return l>=5.5&&(this.ride=null),[o[0]+(this.x-o[0])*c,o[1]+(this.y-1.37-o[1])*c,o[2]+(1.52-o[2])*c+f,o[3]+u*c,o[4]+(-.038-o[4])*c+.136*h,o[5]+((i?90:68)-o[5])*c]}return this.upper&&this.exited&&(this.wave=Cl(9,this.wave+t),this.outside=s>this.end+.12,(this.outside||this.encounter>0)&&(this.encounter+=t*r)),null}};function uM(n,t){let e=document.createElement("canvas");e.width=4*400,e.height=Math.ceil(t/4)*100;let i=e.getContext("2d");i.fillStyle="white",i.fillRect(0,0,e.width,e.height),i.fillStyle="#1d1521",i.textAlign="center",i.font="78px Arial, sans-serif";for(let r=0;r<t;r++){let s=(n-r).toLocaleString("en-US");i.fillText(s,200+400*(r%4),76+100*Math.floor(r/4),370)}return new ai(e)}function fM(){let n=document.createElement("canvas");n.width=384,n.height=128;let t=n.getContext("2d"),e=new ai(n),i;function r(s){let o=s.ride,a=o?Math.round(_e.clamp((s.time-1.23)/3,0,1)*37):0,l=o?o.down?37-a:a:s.upper?37:0,c=(o?.down?"\u25BC":o||s.calling?"\u25B2":"\u2022")+"  "+String(l).padStart(2,"0");i!==c&&(i=c,t.fillStyle="#130f0e",t.fillRect(0,0,384,128),t.shadowBlur=15,t.fillStyle=t.shadowColor="#ff9d42",t.textAlign="center",t.font="bold 97px monospace",t.fillText(c,192,99),e.needsUpdate=!0)}return{show:r,texture:e}}var dM=`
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
 }`,pM=`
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
 }`;function mM({p:n,n:t,c:e,uv:i,i:r}){let s=new be;return s.setIndex(r),s.setAttribute("position",new ce(n,3)),s.scale(1e-4,1e-4,1e-4),s.setAttribute("normal",new Za(t,3,!0)),s.setAttribute("finish",new Eo(e,4)),s.setAttribute("uv",new Eo(i,2,!0)),s}function Tp(n,t,e,i){let r=new Rl(n),{start:s,pitch:o,count:a,parts:l}=n,c=new Xe;c.position.set(r.x,r.y,0);let u=new P(r.x-.992,r.y+.067,1.2),h=fM(),f={screenMap:{value:h.texture},wood:{value:e},pile:{value:i},signs:{value:null},rows:{value:Math.ceil(a/4)},firstVisible:{value:0},origin:{value:new ct(r.x,r.y)},start:{value:s},pitch:{value:o},called:{value:0},upper:{value:0},lastDoor:{value:r.end}},d=X=>new le({vertexShader:dM,fragmentShader:pM,uniforms:f,side:Ie,defines:{LEAF:X}}),g=d(!1),x={},p=Math.ceil(35/o)+1;for(let[X,B]of Object.entries(l)){let j=mM(B),ht=["gallery","leaf","jamb"].includes(X),lt=ht?new Xs(j,X==="leaf"?d(!0):g,p*2+1):new Qt(j,g);ht&&(lt.frustumCulled=!1,lt.instanceMatrix.setUsage(tp)),lt.name=X,x[X]=lt,c.add(lt)}let{gallery:m,jamb:M,leaf:v,lobby:b,call:R,left:T,right:A,threshold:I}=x;I.position.y=r.end;let z=new se,y=-1,w=-1;function k(X){f.signs.value||(f.signs.value=uM(n.first,a));let B=Math.min(a-1,Math.round((X-s)/o));if(y===B&&w===r.wave)return;let j=Math.max(0,B-p),ht=Math.min(a,B+p+1);f.firstVisible.value=j,M.count=v.count=ht-j,m.count=Math.min(ht,a-1)-j;for(let lt=j;lt<ht;lt++){let Lt=s+lt*o;B!==y&&(z.makeTranslation(0,Lt,0),M.setMatrixAt(lt-j,z),m.setMatrixAt(lt-j,z)),z.makeRotationZ(r.swing(lt)*Math.PI/2),z.setPosition(-.53,Lt-.034,0),v.setMatrixAt(lt-j,z)}v.instanceMatrix.needsUpdate=!0,B!==y&&(m.instanceMatrix.needsUpdate=M.instanceMatrix.needsUpdate=!0),y=B,w=r.wave}function F(X,B){if(!r.outside||!t.mesh.visible)return 1;let j=t.mesh.position;return(.24+.76*_e.smoothstep(Math.hypot(j.x-X,j.y-B),22,55))*_e.smoothstep(t.pawDistance(X,B),8,13)}function V(X,B,j,ht,lt){if(r.outside&&t.mesh.visible){let Lt=Math.min(6.7,t.pawDistance(X,B));t.pawDistance(X+j,B)<Lt&&(j=0),t.pawDistance(X+j,B+ht)<Lt&&(ht=0)}return r.move(X,B,j,ht,lt)}function K(X,B,j){c.visible=!0,t.mesh.visible=r.encounter>0&&j>r.y+r.end-35,t.mesh.visible&&t.giantStep(X,B,j,r,n.orbit),T.position.x=-.674*r.open,A.position.x=.674*r.open,h.show(r),R.visible=!r.upper,f.called.value=r.callable?0:1,f.upper.value=+r.upper,I.visible=r.upper,m.visible=M.visible=v.visible=b.visible=r.upper,r.upper&&k(j-r.y)}function D(){r.reset(),c.visible=t.mesh.visible=!1}return D(),{trip:r,button:u,car:c,giant:t.mesh,update:K,hide:D,pace:F,move:V}}var Fn=Uint8Array,$s=Uint16Array,gM=Int32Array,Ap=new Fn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ep=new Fn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vM=new Fn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Cp=function(n,t){for(var e=new $s(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var r=new gM(e[30]),i=1;i<30;++i)for(var s=e[i];s<e[i+1];++s)r[s]=s-e[i]<<5|i;return{b:e,r}},Rp=Cp(Ap,2),Pp=Rp.b,xM=Rp.r;Pp[28]=258,xM[258]=28;var Ip=Cp(Ep,0),yM=Ip.b,qb=Ip.r,Ou=new $s(32768);for(ue=0;ue<32768;++ue)Wi=(ue&43690)>>1|(ue&21845)<<1,Wi=(Wi&52428)>>2|(Wi&13107)<<2,Wi=(Wi&61680)>>4|(Wi&3855)<<4,Ou[ue]=((Wi&65280)>>8|(Wi&255)<<8)>>1;var Wi,ue,ko=(function(n,t,e){for(var i=n.length,r=0,s=new $s(t);r<i;++r)n[r]&&++s[n[r]-1];var o=new $s(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new $s(1<<t);var l=15-t;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=t-n[r],h=o[n[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Ou[h]>>l]=c}else for(a=new $s(i),r=0;r<i;++r)n[r]&&(a[r]=Ou[o[n[r]-1]++]>>15-n[r]);return a}),Vo=new Fn(288);for(ue=0;ue<144;++ue)Vo[ue]=8;var ue;for(ue=144;ue<256;++ue)Vo[ue]=9;var ue;for(ue=256;ue<280;++ue)Vo[ue]=7;var ue;for(ue=280;ue<288;++ue)Vo[ue]=8;var ue,Lp=new Fn(32);for(ue=0;ue<32;++ue)Lp[ue]=5;var ue;var _M=ko(Vo,9,1);var MM=ko(Lp,5,1),Fu=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},ci=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},zu=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},bM=function(n){return(n+7)/8|0},wM=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Fn(n.subarray(t,e))};var SM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],hi=function(n,t,e){var i=new Error(t||SM[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,hi),!e)throw i;return i},TM=function(n,t,e,i){var r=n.length,s=i?i.length:0,o=r*8,a=!e,l=t.i,c=a||l!=2,u=t.f||0,h=t.p||0,f=t.b||0,d=t.l,g=t.d,x=t.m,p=t.n;if(!r||u&&!d)return a?new Fn(0):e.subarray(0,t.b||0);a&&(e=new Fn(r*3));var m=function(Kt){var Q=e.length;if(Kt>Q){var C=new Fn(Math.max(Q*2,Kt));C.set(e),e=C}};do{if(!d){u=ci(n,h,1);var M=ci(n,h+1,3);if(h+=3,M)if(M==1)d=_M,g=MM,x=9,p=5;else if(M==2){var T=ci(n,h,31)+257,A=ci(n,h+10,15)+4,I=T+ci(n,h+5,31)+1;h+=14;for(var z=new Fn(I),y=new Fn(19),w=0;w<A;++w)y[vM[w]]=ci(n,h+w*3,7);h+=A*3;for(var k=Fu(y),F=(1<<k)-1,V=ko(y,k,1),w=0;w<I;){var K=V[ci(n,h,F)];h+=K&15;var v=K>>4;if(v<16)z[w++]=v;else{var D=0,X=0;for(v==16?(X=3+ci(n,h,3),h+=2,D=z[w-1]):v==17?(X=3+ci(n,h,7),h+=3):v==18&&(X=11+ci(n,h,127),h+=7);X--;)z[w++]=D}}var B=z.subarray(0,T),j=z.subarray(T);x=Fu(B),p=Fu(j),d=ko(B,x,1),g=ko(j,p,1)}else hi(1);else{var v=bM(h)+4,b=n[v-4]|n[v-3]<<8,R=v+b;if(R>r){l&&hi(0);break}c&&m(f+b),e.set(n.subarray(v,Math.min(R,v+e.length-f)),f),t.b=f+=b,t.p=h=R*8,t.f=u;continue}if(h>o){l&&hi(0);break}}c&&m(f+131072);for(var ht=(1<<x)-1,lt=(1<<p)-1,Lt=h;;Lt=h){var D=d[zu(n,h)&ht],qt=D>>4;if(h+=D&15,h>o){l&&hi(0);break}if(D||hi(2),qt<256)e[f++]=qt;else if(qt==256){Lt=h,d=null;break}else{var Z=qt-254;if(qt>264){var w=qt-257,nt=Ap[w];Z=ci(n,h,(1<<nt)-1)+Pp[w],h+=nt}var St=g[zu(n,h)&lt],gt=St>>4;St||hi(3),h+=St&15;var j=yM[gt];if(gt>3){var nt=Ep[gt];j+=zu(n,h)&(1<<nt)-1,h+=nt}if(h>o){l&&hi(0);break}c&&m(f+131072);var zt=f+Z;if(f<j){var Dt=s-j,Ht=Math.min(j,zt);for(Dt+f<0&&hi(3);f<Ht;++f)e[f]=i[Dt+f]}for(;f<zt;++f)e[f]=e[f-j]}}t.l=d,t.p=Lt,t.b=f,t.f=u,d&&(u=1,t.m=x,t.d=g,t.n=p)}while(!u&&(c||f<e.length));return f!=e.length&&a?wM(e,0,f):e.subarray(0,f)};var AM=new Fn(0);var EM=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&hi(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},CM=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function ns(n,t){var e=EM(n),i=n.length-e-8,r=CM(n);return(i<0||r>i*1032)&&hi(6,"invalid gzip data"),TM(n.subarray(e,-8),{i:2},t&&t.out||new Fn(r),t&&t.dictionary)}var RM=typeof TextDecoder<"u"&&new TextDecoder,PM=0;try{RM.decode(AM,{stream:!0}),PM=1}catch{}var{abs:is,sin:Js,cos:js,hypot:Ll,min:IM,floor:Pl}=Math,{clamp:Dp,smoothstep:Bu}=_e,zn=153.85,Il=6.299,Se={x:-2.41,y:-1.79};Se.angle=Math.atan2(-Se.x,Se.y-2.34);function Up(n,t){let e=n?1.25:2.28,i=n?.653:1,r=n?.415:.285,s=2*Math.atan((n?.248:t<.9?.448:.507)/((e-.18)*Math.min(t,1)))*180/Math.PI;return[Se.x+e*Js(Se.angle),Se.y-e*js(Se.angle),i,-Se.angle,Math.atan2(r-i,n?e-.21:e),Math.min(93,s)]}var Np=-Math.PI*.51,ku=.765;function LM(n,t){let e=t.map(([o,a,l,c,u])=>[o,a,l,c,js(u),Js(u)]);e.push([Se.x-.14*Js(Se.angle),Se.y+.14*js(Se.angle),.36,.51,js(Se.angle),Js(Se.angle)]);function i(o,a){let l=Dp(o+240,0,479.99),c=Dp(a+200,0,479.99),u=Pl(l)+481*Pl(c),h=l-Pl(l),f=c-Pl(c),d=g=>n[g]*(1-h)+n[g+1]*h;return(d(u)*(1-f)+d(u+481)*f)/1e3}function r(o,a,l){if(Ll(o,a-40)>234)return!1;if(a>zn-1.8&&a<zn+.23&&is(o)<1.4){let c=Np*l,u=o+ku,h=a-zn,f=u*js(c)+h*Js(c);if(f>-.19&&f<2*ku+.19&&is(h*js(c)-u*Js(c))<.2)return!1}if(a>zn-.28&&a<154.4&&is(o)<1.36&&(l<.93||is(o)>.63))return!1;for(let[c,u,h,f,d,g]of e){let x=o-c,p=a-u;if(is(x*d+p*g)<h+.19&&is(p*d-x*g)<f+.19)return!1}return!0}function s(o,a,l,c,u){let h=Math.ceil(Ll(l,c)/.115);for(let f=0;f<h;f++)r(o+l/h,a,u)&&(o+=l/h),r(o,a+c/h,u)&&(a+=c/h);return[o,a]}return{ground:i,free:r,move:s}}function Fp(n){return 2.55+2.95*Bu(n,8,21)*(1-Bu(n,131,146))}function DM(n){let t=ns(n),e=0;function i(a,l){let c=e+l*a.BYTES_PER_ELEMENT,u=new a(t.buffer.slice(t.byteOffset+e,t.byteOffset+c));return e=c,u}let r=JSON.parse(new TextDecoder().decode(i(Uint8Array,i(Uint32Array,1)[0]))),s=LM(i(Int16Array,481*481),r.boxes);function o(a){let l=i(Int32Array,a);for(let c=1;c<a;c++)l[c]+=l[c-1];return l}for(let a of r.parts){let{n:l,count:c}=a,u=o(3*l),h=i(Uint8Array,3*l),f=new Float32Array(3*l),d=new Uint8Array(3*l);for(let g=0;g<l;g++)for(let x=0;x<3;x++)f[3*g+x]=u[x*l+g]/a.precision,d[3*g+x]=h[x*l+g];a.geometry=new be,a.geometry.setAttribute("position",new ge(f,3)),a.geometry.setAttribute("tint",new ge(d,3,!0)),a.geometry.setIndex(new ge(new Uint32Array(o(c).buffer),1)),a.mapped&&a.geometry.setAttribute("coatUV",new ge(i(Uint16Array,l*3),3,!0))}return{map:s,parts:r.parts}}var zp=`
  float bed(vec2 p) {
    vec2 d=p-vec2(${Se.x},${Se.y});
    const float a=${Se.angle};
    vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*d;
    return length((q-vec2(.045,.115))/vec2(.57,.823));
  }`,UM=`
  ${zp}
  #ifdef DOG
    varying vec3 localPos, worldNormal;
  #endif
  #ifdef PAINTED
    attribute vec3 coatUV;
    varying vec3 vPaint;
  #endif
  attribute vec3 tint;
  varying vec3 P,C;
  uniform float seconds;
  uniform vec3 feet;
  void main() {
    P=(modelMatrix*vec4(position,1.)).xyz;
    C=tint;
    #ifdef PAINTED
      vPaint=coatUV;
    #endif
    #ifdef DOG
      // Slow ribcage expansion at rest. The paws stay planted.
      float breath=.5+.5*sin(seconds*1.72);
      float chest=smoothstep(.08,.31,position.z)*(1.-smoothstep(.19,.62,position.y));
      P.z+=.004*breath*chest;
      P.xy+=.009*breath*chest*mat3(modelMatrix)[0].xy*position.x;
      localPos=position;
      worldNormal=mat3(modelMatrix)*normal;
    #endif
    #ifdef GRASS
      float tip=clamp((tint.g-.16)*2.1,0.,1.);
      float breeze=sin(1.7*P.x+P.y*.79+seconds*1.52)+.53*sin(P.y*2.7-seconds*2.33);
      P.x+=.028*tip*breeze;
      vec2 away=P.xy-feet.xy;
      float crush=1.-smoothstep(.07,.49,length(away));
      P.xy+=away*crush*.72;
      P.z-=.19*tip*crush;
      C*=1.-crush*.27;
      float radius=bed(P.xy);
      if(radius<1.6){
        P.z*=.022+.978*smoothstep(.92,1.58,radius);
        C*=.36+.64*smoothstep(.70,1.33,radius);
      }
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }`,NM=`
  ${zp}
  #ifdef DOG
    varying vec3 localPos,worldNormal;
    uniform sampler2D fibres;
  #endif
  varying vec3 P,C;
  #ifdef PAINTED
    uniform sampler2D sableMap;
    varying vec3 vPaint;
  #endif
  uniform float opened;
  uniform vec3 feet;
  void main(){
    vec3 col=C;
    #ifdef PAINTED
      col=mix(col,texture2D(sableMap,vPaint.xy).rgb,vPaint.z);
    #endif
    #if defined(LAND) || defined(POOL)
      col*=.36+.64*smoothstep(.59,1.26,bed(P.xy));
    #endif
    #ifdef DOG
      #if defined(DOG_COAT) || defined(DOG_FUR)
        // Fine guard hairs under the geometric tufts. The two projections
        // run down the sides of the chest and back along the haunches.
        vec3 p=localPos;
        vec2 face=vec2(p.x+.24*p.y,p.z+.63*p.y);
        float slant=sin(p.x*11.)*.26;
        vec2 stroke=vec2(face.x-face.y*slant,face.y*.24);
        vec2 flank=vec2(p.x+p.z*.6,p.y*.19);
        vec2 uv=mix(stroke,flank,smoothstep(-.16,.19,p.y));
        float hair=texture2D(fibres,uv*3.1).r-.5;
        float fleck=texture2D(fibres,vec2(p.x-p.z*.31,p.y+p.z*.31)*1.44).r-.5;
        col*=1.+.39*hair+.18*fleck;
        col*=.72+.28*smoothstep(.002,.063,P.z);
      #endif
      #if defined(DOG_EYES) || defined(DOG_NOSE)
        vec3 v=normalize(cameraPosition-P);
        vec3 n=normalize(worldNormal);
        vec3 r=reflect(-v,n);
        float top=smoothstep(.22,.73,r.z);
        float spot=pow(max(0.,dot(r,normalize(vec3(.8,.32,.54)))),44.);
        #ifdef DOG_EYES
          col*=.72;
          col+=vec3(.017,.021,.028)*top+.15*spot;
        #else
          float pores=texture2D(fibres,localPos.xz*4.6).r;
          col+=vec3(.065,.067,.08)*(top+.92*spot)*pores;
        #endif
      #endif
    #endif
    #ifdef HALL
      // Warm spill from the far door along the inner walls and floor.
      vec3 q=P-vec3(0.,${zn},7.50);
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
  }`;function Op(n,t=null){let{map:e,parts:i}=DM(n),r=new Xe,s=new Xe;s.position.set(-ku,zn,Il),r.add(s);let o=new Xe;o.name="\u0421\u043E\u0431\u0430\u043A\u0430 \u0443 \u0448\u0435\u0437\u043B\u043E\u043D\u0433\u0430",o.position.set(Se.x,Se.y,e.ground(Se.x,Se.y)),o.rotation.z=Se.angle,r.add(o);let a=new Uint8Array(256*256),l=501;for(let b=0;b<a.length;b++)l=Math.imul(l,1664525)+1013904223>>>0,a[b]=l>>>24;let c=new Ro(a,256,256,zo);c.generateMipmaps=!0,c.minFilter=ii,c.magFilter=on,c.wrapS=c.wrapT=Xr,c.needsUpdate=!0;let u={fibres:{value:c},sableMap:{value:t},seconds:{value:0},opened:{value:0},feet:{value:new P}},h={},f=[],d=[];for(let{kind:b,geometry:R,transforms:T,center:A,axis:I,rate:z,mapped:y}of i){let V=function(K){let D=new Qt(R,F);K&&D.applyMatrix4(new se().set(...K)),k?(D.name=b,o.add(D)):b==="door"?(R.translate(-s.position.x,-zn,-Il),s.add(D)):(b==="rotor"&&(D.position.fromArray(A),R.translate(...A.map(X=>-X)),d.push({mesh:D,axis:new P(...I),rate:z})),r.add(D)),w==="grass"&&(R.boundingSphere||R.computeBoundingSphere(),D.updateMatrix(),f.push([D,R.boundingSphere.clone().applyMatrix4(D.matrix)]))},w=b==="path"?"grass":b,k=b.startsWith("dog_");(b==="dog_nose"||b==="dog_eyes")&&R.computeVertexNormals();let F=h[w]??(h[w]=new le({uniforms:u,vertexShader:UM,fragmentShader:NM,side:Ie,defines:{...y&&t?{PAINTED:1}:{},...k?{DOG:1}:{},[w==="door"?"LEAF":w.toUpperCase()]:1}}));T?T.forEach(V):V()}let g=new Qt(new oi(1.53,2.42),new le({uniforms:u,side:Ie,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float opened;varying vec2 v;
      void main(){
        float core=1.-length(v-.5);
        gl_FragColor=vec4(mix(vec3(.042),vec3(.91,.935,.906)+core*.14,opened),1.);
      }`}));g.rotation.x=Math.PI/2,g.position.set(0,zn+.073,Il+1.215),r.add(g);let x=new Qt(new oi(3.55,3.8),new le({uniforms:u,transparent:!0,depthWrite:!1,blending:xr,vertexShader:g.material.vertexShader,fragmentShader:`varying vec2 v;uniform float opened;
      void main(){
        vec2 d=max(abs(v-.5)*vec2(3.55,3.8)-vec2(.73,1.17),0.);
        float a=length(d);
        gl_FragColor=vec4(1.,.915,.723,opened*(.42*exp(-6.*a)+.15*exp(-2.*a)));
      }`}));x.rotation.x=Math.PI/2,x.position.set(0,zn-.25,Il+1.215),r.add(x);let p=0,m=0,M=o.getObjectByName("dog_fur"),v={root:r,pet:o,...e,get open(){return u.opened.value},reset(){m=0,u.opened.value=0,s.rotation.z=0},update(b,R,T){let A=Ll(Se.x-R,Se.y-T);o.visible=A<28,M.visible=A<6,p+=b,u.seconds.value=p,u.feet.value.set(R,T,e.ground(R,T));for(let[I,{center:z,radius:y}]of f)I.visible=Ll(z.x-R,z.y-T)<y+20;for(let I of d)I.mesh.quaternion.setFromAxisAngle(I.axis,p*I.rate);is(R)<1.62&&T>=141&&T<154.4&&(m=IM(1,m+b/1.26)),u.opened.value=Bu(m,0,1),s.rotation.z=v.open*Np}};return v}var{sin:Vu,cos:Jb,atan2:Bp,hypot:FM,PI:Hu}=Math,{lerp:Ul,smoothstep:Gu}=_e,ui=new P(It.x+es.offset,It.y-es.depth,es.height),Dl=new P(0,-.7,3.05),kp=`
  varying vec3 P,N;
  varying vec2 st;
  void main() {
    st=uv;
    N=mat3(modelMatrix)*normal;
    vec4 world=modelMatrix*vec4(position,1.);
    P=world.xyz;
    gl_Position=projectionMatrix*viewMatrix*world;
  }`,Vp=`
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
  }`;function Hp(){let n=new Xe,t=new Zr([[0,0,0],[0,1.1,0],[.86,3.35,-.94],[4.1,5.3,-2.8],[5.65,8.48,-4.05],[3.8,12,-5.7],[-2.4,14.6,-9.6],[-4.6,18.3,-11.2],[-2.5,21.5,-12.9],[1.12,24.3,-15.6],[1.55,27.2,-17],[.27,30.2,-17.85],[0,32,-18],[0,34,-18]].map(c=>new P(...c)));t.arcLengthDivisions=600;let e=t.getLength(),i=new Qt(new yl(t,320,.82,64),new le({vertexShader:kp,fragmentShader:Vp,side:un}));n.add(i);let r=[[1.04,.023],[1.04,-.024],[1.03,-.076],[1.005,-.098],[.916,-.113],[.88,-.108],[.849,-.088],[.823,-.059],[.808,-.026],[.805,.022],[.81,.044],[.846,.066]],s=new Qt(new ml(r.map(c=>new ct(...c)),128),new le({vertexShader:kp,fragmentShader:Vp,side:Ie,defines:{RIM:1}}));n.add(s);function o(){n.position.copy(ui),n.rotation.z=Hu}o();let a=Dl.clone().sub(t.getPoint(1));function l(c,u,h){let f=t.getPointAt(c),d=t.getTangentAt(c),g=t.getTangentAt(Math.min(1,c+.028)),x=g.x*d.y-g.y*d.x,p=h?0:Vu(Hu*c),m=p*(.094*Vu(29*c)-x*.42);f.x+=d.y*m,f.y-=d.x*m,f.z-=.091*p,d.lerp(g,.42),f.applyQuaternion(n.quaternion).add(n.position),d.applyQuaternion(n.quaternion);let M=Bp(d.x,d.y),v=Bp(d.z,FM(d.x,d.y));return{pose:[f.x,f.y,f.z,M,v-.27*Gu(c,.945,1),u?96:81],bank:p*(.042*Vu(29*c)-x*.73)}}return{root:n,sample:l,length:e,moveToField(){n.position.copy(a),n.rotation.z=0},reset:o}}function Wu(n,t){let e=Math.min(.61,n),i=Gu(n,.61,1.18),r=Dl.y+e*(2.34-Dl.y)/.61,s=Dl.z-4.905*e*e,o=-.27-.22*(e/.61)+.3*i;return[0,r,Ul(s,1.62,i),0,o,Ul(t?96:81,t?90:68,i)]}function Xu(n,t){let e=Math.min(.64,n),i=Gu(n,.64,1.04),r=3.115-4.905*e*e;return[.18,.61,Ul(r,1.46,i),Hu,Ul(-1.32+.67*e/.64,-.83,i),t?88:65]}var{abs:Tr,min:Ho,max:rs,hypot:Nl,cos:Wp,sin:Zu,tan:zM,PI:Gp}=Math,Ar=.6,qu=.25,kl=.76,$u=8.25*kl,OM=.18;function Xi(n,t,e,i,r,s=0){let o=i-t||1e-10,a=r-e||1e-10;for(let l=0;l<n.length;l+=4){let c=(n[l]-s-t)/o,u=(n[l+2]+s-t)/o,h=(n[l+1]-s-e)/a,f=(n[l+3]+s-e)/a;if(rs(0,Ho(c,u),Ho(h,f))<=Ho(1,rs(c,u),rs(h,f)))return!0}return!1}function BM(n){let t=[],e=[];for(let i=0;i<n.length;i+=4){if(n[i]>-4.5&&n[i+2]<4.5&&n[i+3]<10)continue;let r=n[i+2]-n[i],s=n[i+3]-n[i+1];if(rs(r,s)<3-1e-5){e.push(n[i]-.75,n[i+1]-.75,n[i+2]+.75,n[i+3]+.75);continue}for(let[o,a]of[[0,1],[0,-1],[1,0],[-1,0]])for(let l of[-1,1]){let c=a*l,u=-o*l,h=n[i+(o>c?2:0)]+Ar*o,f=n[i+(a>u?3:1)]+Ar*a,d=h+Ho(-2.87*c,.78*c)-.45,g=h+rs(-2.87*c,.78*c)+.45,x=f+Ho(-2.87*u,.78*u)-.45,p=f+rs(-2.87*u,.78*u)+.45;if(d<-24||g>24||x<0||p>52.8)continue;let m=!0;for(let M=0;M<n.length;M+=4)if(g>n[M]&&p>n[M+1]&&d<n[M+2]&&x<n[M+3]){m=!1;break}m&&t.push({x:h,y:f,dx:c,dy:u,fx:o,fy:a,side:l,along:c?r:s,back:c?s:r})}}return{runs:t,foreground:e}}function Ol(n,t,e){let i=t-n.x,r=e-n.y,s=i*n.fx+r*n.fy;return s<=0?1/0:(i*n.fy-r*n.fx)/(s*n.width)}function Ju(n,t){return Ar*t/(n-Ar)}function Xp(n,t,e){let i=n.x-t,r=n.y-e,s=Ju(i*n.fx+r*n.fy,i*n.dx+r*n.dy);return[s+.045,s/Ar*n.side]}var Yu=16,Qs=-2.5,qp=.32,Fl=qp*El,kM=.72,Ku=1.16,zl=.34;function VM(n,t,e,i,r,s,o,a){if(o<1.7||o>4||a<.25||a>3.2)return null;let l=kM+.06+(Ar+zl)*(a+Fl)/(o-Ar-Fl);if(l>Qs+Yu*qp||l+Ku>n.along&&(a<Fl||o+Fl>Ar+n.back))return null;let{x:c,y:u,dx:h,dy:f,fx:d,fy:g}=n,x=Ju(o,a),p=Ol(i,c+h*x,u+f*x)*s;if(p<-.75||p>.9)return null;let m=Qs+.74;for(let b of[-zl,zl]){let R=c+h*m+d*b-i.x,T=u+f*m+g*b-i.y,A=(R*i.fx+T*i.fy)*Wp(r)+rs(-1.52*Zu(r),.3*Zu(r));if((R*i.fy-T*i.fx)*s<=A*i.width)return null}let M=c+h*(l+Ku),v=u+f*(l+Ku);if(Tr(M)>24||v<0||v>52.8||Xi(t,c,u,M,v,zl))return null;for(let b of[Qs,Qs/2,x-.04]){let R=c+h*b,T=u+f*b;if(Xi(t,i.x,i.y,R,T)||Xi(e,i.x,i.y,R,T))return null}return{...n,start:Qs,speed:Yu,duration:(l-Qs)/Yu}}var Bl=class{constructor(t,e=Math.random){this.walls=t;let{runs:i,foreground:r}=BM(t);this.runs=i,this.foreground=r,this.random=e,this.reset()}reset(){this.run=this.last=null,this.previous=null,this.recent=[],this.ready=0,this.nearWait=0,this.remaining=3+this.random()*2}update(t,e,i,r,s,o,a){let l=this.previous,c=l?Nl(l.x-e,l.y-i):0;c>1?this.reset():(this.remaining-=c,this.nearWait-=c),this.run&&t-this.since>=this.run.duration&&(this.run=null);let u=zM(o*Gp/360),h={now:t,x:e,y:i,fx:-Zu(r),fy:-Wp(r),width:u*a};for(this.previous=h;this.recent.length&&t-this.recent[0].now>1.35;)this.recent.shift();let f=this.recent[0];if((!f||t-this.recent.at(-1).now>=.065)&&this.recent.push(h),this.run||!f||t<this.ready||this.remaining>0)return this.run;if(Tr(s)+.13>o*Gp/360||Nl(e-f.x,i-f.y)<.44)return null;let d=h.fx*f.fx+h.fy*f.fy,g=d<.94,x=d<-.26&&o>=54&&Tr(s)<.38,p=Math.sign(l.fy*h.fx-l.fx*h.fy),m=-1/0;for(let M of this.runs){let{dx:v,dy:b,fx:R,fy:T}=M,A=M.x-e,I=M.y-i,z=A*R+I*T,y=A*v+I*b;if(z<13){if(!x||!p||this.nearWait>0||this.last&&Nl(M.x-this.last.x,M.y-this.last.y)<5)continue;let Lt=VM(M,this.walls,this.foreground,h,s,p,z,y);if(!Lt)continue;if(this.nearWait=3,this.random()<.28){this.run=Lt;break}continue}if(z>28||y<.95||y>z*.64||this.last&&Nl(M.x-this.last.x,M.y-this.last.y)<5)continue;let w=Ju(z,y)-qu,k=M.x+v*w,F=M.y+b*w,V=k-v*.5,K=F-b*.5,D=k+v*(qu-.01),X=F+b*(qu-.01);if(((k-e)*h.fx+(F-i)*h.fy)*u<7.3)continue;let j=Ol(h,k,F);if(Tr(j)>.84||Tr(Ol(h,V,K))>.91)continue;let ht=Xi(this.walls,f.x,f.y,k,F);if(!ht&&(!g||Tr(Ol(f,k,F))<.88)||Xi(this.foreground,e,i,D,X)||Xi(this.foreground,e,i,V,K)||Xi(this.walls,e,i,k,F)||Xi(this.walls,e,i,V,K)||Xi(this.walls,e,i,D,X))continue;let lt=(ht?.6:0)-Tr(j)*.55-Tr(z-18)*.04+this.random()*.42;lt>m&&(this.run={...M,start:w,speed:$u,duration:OM},m=lt)}return this.run&&(this.last=this.run,this.since=t,this.ready=t+13+this.random()*10,this.remaining=10+this.random()*7),this.run}};var Yp=`
  uniform vec2 edge;
  varying vec3 local;
  void clipCorner(){
    if (local.x > edge.x + local.y * edge.y) discard;
  }
`;function Kp(n,t,e=Math.random){let{buffer:i,byteOffset:r}=n,[s,o,a,l]=new Uint32Array(i,r,4),c=16*a,u=new Float32Array(i,r+16,(l+1)*c),h=u.byteOffset+u.byteLength,f=new Int16Array(i,h,s*3),d=new rl(new Uint8Array(i,h+s*6,s*2),2),g=new be;g.setAttribute("position",new ge(f,3)),g.setAttribute("linkID",new Co(d,1,0)),g.setAttribute("tone",new Co(d,1,1,!0)),g.setIndex(new ge(new Uint16Array(i,h+s*8,o*3),1));let x=new Float32Array(c),p={pose:{value:x},edge:{value:new ct}},m=new le({uniforms:p,side:Ie,vertexShader:`
      uniform mat4 pose[${a}];
      attribute float linkID, tone;
      varying vec3 local;
      varying float glint;
      void main(){
        glint=tone;
        local=(pose[int(linkID)]*vec4(position*.0001,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
      }
    `,fragmentShader:`
      ${Yp}
      varying float glint;
      void main(){
        vec3 n=normalize(cross(dFdx(local),dFdy(local)));
        clipCorner();
        float light=.015+.028*glint+.14*glint*pow(max(0., n.z),3.);
        gl_FragColor=vec4(vec3(1.,.79,.58)*light,1.);
      }
    `}),M=new le({uniforms:{edge:p.edge},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 local;
      void main(){
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      ${Yp}
      void main(){
        clipCorner();
        float r=length(local.xy*vec2(2.,3.1));
        gl_FragColor=vec4(.04,.023,.01,.25*(1.-smoothstep(.0,1.,r)));
      }
    `}),v=new Qt(g,m);v.scale.setScalar(kl),v.frustumCulled=!1,v.raycast=()=>{};let b=new Qt(new oi(1,.66),M);b.position.z=.006,b.raycast=()=>{},v.add(b),v.visible=!1,t.add(v);let R=new Bl(t.userData.walls,e);function T(){v.visible=!1,R.reset()}function A(I,[z,y,,w,k,F],V){let K=It.x-z,D=It.y-y,X=R.update(I,K,D,w,k,F,V);if(!X){let nt=v.visible;return v.visible=!1,nt}let B=I-R.since,j=X.start+B*X.speed;v.visible=!0,v.position.set(X.x+j*X.dx,X.y+j*X.dy,0),v.rotation.z=Math.atan2(X.dy,X.dx);let[ht,lt]=Xp(X,K,D);p.edge.value.set((ht-j)/kl,lt);let Lt=(5+B*60*(X.speed/$u))%l,qt=Math.floor(Lt)*c,Z=Lt%1;for(let nt=0;nt<c;nt++)x[nt]=u[qt+nt]*(1-Z)+u[qt+c+nt]*Z;return!0}return{mesh:v,update:A,reset:T}}function Zp(n,t,e){let r,s,o,a=0,l=!1,c=0,u=0,h=n.createGain();h.gain.value=.33,h.connect(n.destination);function f(){if(s||o)return;let p=a;o=fetch(t).then(m=>{if(!m.ok)throw Error("Missing audio");return m.arrayBuffer()}).then(m=>n.decodeAudioData(m)).then(m=>{p===a&&(o=null,s=m,l&&d())}).catch(()=>{p===a&&(o=null,l&&e())})}function d(){if(l=!0,!r){if(!s)return f();r=n.createBufferSource(),r.buffer=s,r.loop=!0,r.loopStart=0,r.loopEnd=177,r.connect(h),u=n.currentTime-c,r.start(0,c)}}function g(p){l=!1,r&&(c=(n.currentTime-u)%177,r.stop(),r.disconnect(),r=null),p&&(c=0)}function x(){g(!0),a++,o=s=null}return{prepare:f,play:d,stop:g,release:x}}function $p(n){let t=n.createGain();t.connect(n.destination);let e=[];function i(){for(let l of e)l.stop();e=[]}function r(l,c,u,h,f,d){let g=n.createOscillator(),x=n.createGain();l+=n.currentTime,g.frequency.setValueAtTime(u,l),g.frequency.exponentialRampToValueAtTime(h,l+c*.75),x.gain.setValueAtTime(0,l),x.gain.linearRampToValueAtTime(f,l+d),x.gain.exponentialRampToValueAtTime(1e-5,l+c),g.connect(x).connect(t),g.start(l),g.stop(l+c),e.push(g)}function s(l){r(l,1.35,107,186,.034,.53),r(l+.02,1.28,204,290,.014,.38),r(l+1.05,.27,130,62,.05,.009)}function o(){i(),r(0,.15,820,460,.029,.006),s(.48)}function a(){i(),s(0),r(1.13,3.44,49,82,.087,1.64),r(1.32,3.04,99,166,.025,1.42),r(4.05,1.26,902,901,.048,.009),r(4.05,.86,2129,2126,.018,.006),s(4.32)}return{call:o,ride:a,stop:i}}var fi=new P(It.x-Cn.x,It.y-Cn.y,Cn.z),ju=[105,106,107,108,109,110,111],Jp=`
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
}`;function jp(){let n,t=new Nn(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:ii}),e=new Gi(-1,1,1,-1,0,1);function i(a,l=!1){return new le({depthTest:!1,depthWrite:!1,transparent:l,blending:l?xr:Mi,uniforms:{source:{value:t.texture},strength:{value:1}},vertexShader:`varying vec2 st;
        void main(){st=uv; gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D source;
        uniform float strength;
        varying vec2 st;
        void main(){${a}}`})}let r=i(`
    vec3 c=texture2D(source,st).rgb;
    float red=smoothstep(.15,.43,c.r-c.g)*smoothstep(.43,.98,c.r);
    float lamp=smoothstep(.83,.985,c.r)*smoothstep(.54,.84,c.g);
    gl_FragColor=vec4(c*(red*.62+lamp*.58),1.);
  `),s=i(`
    vec3 core=textureLod(source,st,1.3).rgb;
    vec3 glow=textureLod(source,st,3.2).rgb;
    vec3 haze=textureLod(source,st,4.7).rgb;
    vec3 bleed=core*.33+glow*vec3(.54,.44,.43)+haze*vec3(.47,.31,.28);
    gl_FragColor=vec4(bleed*strength,1.);
  `,!0),o=new Qt(new oi(2,2),r);return o.frustumCulled=!1,function(l,c,u){let{width:h,height:f}=l.domElement;(!n||n.image.width!==h||n.image.height!==f)&&(n?.dispose(),n=new al(h,f),n.minFilter=n.magFilter=on,r.uniforms.source.value=n,t.setSize(Math.ceil(h/2),Math.ceil(f/2))),l.copyFramebufferToTexture(n),o.material=r,l.setRenderTarget(t),l.render(o,e),l.setRenderTarget(null),o.material=s,s.uniforms.strength.value=u*(1-_e.smoothstep(c,1.25,4.5)),l.autoClear=!1,l.render(o,e),l.autoClear=!0}}var Zt=new P(-6.1,-13.925,0),Qp=[0,-.065,.802],tm=[0,.19,.802],em=n=>new P(...n).add(Zt),HM=em(Qp),Qu=em(tm),di=(n,t,e)=>_e.smoothstep(n,t,e),nm=`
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
  #endif`,im=`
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
  #endif`;function GM(){let n=new Qt(new vl(.008,.006,1,14,30,!0),new le({vertexShader:`varying vec2 U; void main(){U=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 U; void main(){
        float shine=pow(abs(cos(U.x*6.283+1.1)),12.);
        gl_FragColor=vec4(1.,.58+.32*shine,.045+.57*shine,1.);}`}));n.frustumCulled=!1,n.raycast=()=>{},n.visible=!1;let{position:t,uv:e}=n.geometry.attributes;function i(r,s,o){let a=di(o,7.99,8.19),l=di(o,5.45,5.65);if(n.visible=l>a,!!n.visible){for(let c=0;c<t.count;c++){let u=a+(1-e.getY(c))*(l-a),h=e.getX(c)*2*Math.PI,f=(.0086-.003*u)*(1+.072*Math.sin(29*u-o*26)),d=r.y+(Qu.y-r.y)*u;t.setXYZ(c,r.x+f*Math.sin(h),d+f*Math.cos(h),r.z+(s-r.z)*u*(.33+.67*u))}t.needsUpdate=!0}}return{mesh:n,pour:i}}function rm(){let n={local:Qp},t={local:tm},e=GM(),i=new P(1,0,0),r=new ct(1,1),s=new P,o=new P;function a(l){let c=di(l,.66,1.62)-di(l,3.54,4.36),u=di(l,1.63,3.45),h=di(l,5.65,8.19),f=1.61*u*(1-di(l,3.47,4.23));i.set(1-u+h,f,l),t.pivot.rotation.y=f,o.set(.061,0,.257).applyEuler(t.pivot.rotation),t.pivot.position.copy(Qu),s.set(.465,.078,1.147).add(Zt).sub(o),t.pivot.position.lerp(s,c);let d=di(l,4.8,5.44)-di(l,8.24,9.13),g=1.91*(di(l,4.98,5.62)-di(l,7.95,8.68));n.pivot.rotation.x=-g,o.set(0,.02,.278).applyEuler(n.pivot.rotation),s.set(0,.15,1.15).add(Zt),n.pivot.position.copy(HM).lerp(s.sub(o),d),s.copy(n.pivot.position).add(o),e.pour(s,.822+.221*h,l),r.set(1-d,1-c)}return{can:n,glass:t,jet:e.mesh,state:i,contact:r,update:a,handle:Qu.clone().add(new P(0,0,.24))}}var sm=new P(2.32,1.362,.787),WM=new si().setFromEuler(new En(0,0,-Math.PI/2+.09)),Vl=.29,XM=new si().setFromEuler(new En(Math.PI/2-Vl,0,-Math.PI/2,"ZYX")),Hl=[1.52,1.21,1.37,Math.PI/2,-Vl,52],qM=new P().fromArray(Hl),YM=new P(Math.cos(Vl),0,-Math.sin(Vl));function Go(n,t,e){let i=new qs,r=n/2-e,s=t/2-e;return i.absarc(r,s,e,0,Math.PI/2),i.absarc(-r,s,e,Math.PI/2,Math.PI),i.absarc(-r,-s,e,Math.PI,1.5*Math.PI),i.absarc(r,-s,e,1.5*Math.PI,2*Math.PI),i.closePath()}function KM(n,t){let e=document.createElement("canvas");e.width=e.height=256;let i=new Gi(-.232,.232,.232,-.232,.01,3);i.up.set(0,0,1),i.position.copy(t.localToWorld(new P(0,-110,53))),i.lookAt(t.localToWorld(new P(0,-20,33)));let r=n.getClearColor(new oe);return n.setClearColor(6771358),n.render(t,i),e.getContext("2d").drawImage(n.domElement,0,0,256,256),n.setClearColor(r),e}function ZM(n,t){let e=n.createLinearGradient(0,0,0,1100);e.addColorStop(0,"#09122e"),e.addColorStop(.52,"#293059"),e.addColorStop(.75,"#855b88"),e.addColorStop(.9,"#ff9866"),n.fillStyle=e,n.fillRect(0,0,540,1100),n.fillStyle="#fff4d9";for(let r=1;r<114;r++){let s=r%4===0?2.4:1.4;n.fillRect(r*139%540,69+r*r*31%760,s,s)}n.beginPath(),n.arc(405,193,46,0,2*Math.PI),n.fill();for(let r=0;r<2;r++)for(let s=0;s<14;s++){let o=s*47-14*r,a=832+r*84+(s+2*r)*67%117;n.fillStyle=r?"#0e142b":"#403455",n.fillRect(o,a,49,300),n.fillRect(o+16,a-10,23,12);for(let l=0;l<20;l++)n.fillStyle=(s*3+l*7)%11<3?"#ffce89":"#ffffff15",n.fillRect(o+10+l%2*17,a+14+(l>>1)*20,8,11)}function i(r,s,o,a,l,c){n.fillStyle=c,n.beginPath(),n.roundRect(r,s,o,a,l),n.fill()}n.fillStyle="white",n.font="600 21px system-ui",n.fillText(new Date().toTimeString().slice(0,5),46,43);for(let r=0;r<4;r++)i(408+r*8,37-r*4,5,6+r*4,2,"white");i(452,25,34,18,5,"white"),i(487,30,3,8,1,"white"),i(182,1069,176,7,4,"#fff"),n.save(),n.shadowColor="#08062499",n.shadowBlur=32,n.shadowOffsetY=12,i(161,331,218,218,56,"#ffdfad"),n.restore(),i(165,335,210,210,52,"#67529e"),n.save(),n.clip(),n.drawImage(t,165,335,210,210),n.restore(),n.textAlign="center",n.fillStyle="#fffaf1",n.font="bold 62px system-ui",n.fillText("\u041C\u044F\u0432\u0441",270,628),i(151,674,238,79,40,"#ffdb9c"),n.fillStyle="#312141",n.font="bold 36px system-ui",n.fillText("\u0418\u0433\u0440\u0430\u0442\u044C",286,726),n.fill(new Path2D("M194 698 L218 713 L194 728Z"))}function om(n,t){let e=new Xe,i=KM(n,t),r=document.createElement("canvas");r.width=540,r.height=1100;let s=r.getContext("2d"),o=new ai(r);o.colorSpace=Xn;function a(m){if(m)ZM(s,i);else{let M=s.createLinearGradient(0,0,540,900);for(let[v,b]of[[0,"#38383c"],[.35,"#161821"],[.36,"#101016"],[1,"#04040a"]])M.addColorStop(v,b);s.fillStyle=M,s.fillRect(0,0,540,1100)}o.needsUpdate=!0}function l(m,M,v,b){let R=new Qt(m,new _r({color:M,...b}));return R.position.z=v,e.add(R),R}let c=Go(.098,.19,.014);l(new xl(c,{depth:.008,bevelThickness:.0016,bevelSize:.0016,bevelSegments:3}),9993058,.002),l(new Mr(c),15981226,.0118),l(new Mr(Go(.096,.188,.013)),592140,.012);for(let m of[-1,1])l(new Kr(.002,m>0?.025:.041,.004),13942171,.006).position.set(m*.051,m>0?.018:.032,.006);let u=new Mr(Go(.088,.18,.011)),h=u.getAttribute("uv");for(let m=0;m<h.count;m++)h.setXY(m,h.getX(m)/.088+.5,h.getY(m)/.18+.5);let f=l(u,16777215,.0122,{map:o});l(new Mr(Go(.028,.007,.003)),394761,.0125).position.y=.084,l(new gl(.0016,20),2368822,.0128).position.set(.009,.084,.0128);let d=l(new Mr(Go(.111,.203,.019)),1641223,2e-4,{transparent:!0,opacity:.49,depthWrite:!1});d.raycast=()=>{},d.position.y=-.002;let g=sm.clone().add(f.position),x=new P;function p(m,M,v){let R=_e.lerp(Math.max(.124,.061/v),Math.min(.084,.041/v),M)/Math.tan(Hl[5]*Math.PI/360)+f.position.z;x.copy(qM).addScaledVector(YM,R),e.position.lerpVectors(sm,x,m),e.position.z+=.19*Math.sin(m*Math.PI),e.quaternion.slerpQuaternions(WM,XM,m),d.visible=m===0}return p(0,0,1),a(!1),{group:e,screen:f,center:g,power:a,place:p}}var{abs:qi,sin:Gl,cos:ss,min:$M,max:Xl,atan2:JM}=Math,{clamp:jM,lerp:Wo,smoothstep:am}=_e;function cm(n){return new ct(n.position.x,n.position.y+ss(n.rotation.z)*.075)}var tf=new WeakMap,Er=108,Wl=n=>Math.floor(n/.06+Er/2);function lm(n){if(tf.has(n))return tf.get(n);let t=new Float32Array(Er*Er),e=n.geometry.attributes.position.array;for(let s=0;s<e.length;s+=3){let o=e[s+2];if(o<.12||o>2.45)continue;let a=Wl(e[s])+Er*Wl(e[s+1]);t[a]=Xl(t[a],o)}let i=ss(n.rotation.z);function r(s,o,a){let l=(s-n.position.x)*i,c=(o-n.position.y)*i;if(qi(l)>2.91||qi(c)>2.81)return!0;let u=Wl(l)+Er*Wl(c);for(let h=u-Er;h<=u+Er;h+=Er)if(Xl(t[h-1],t[h],t[h+1])>a-.055)return!0;return!1}return tf.set(n,r),r}function QM(n,t,e,i,r,s,o,a,l){let c=o||l?null:lm(s),u=a&&lm(a.nextRoom),h=32,f=n,d=t;for(let g=1;g<=h;g++){let x=n+e*g/h,p=t+i*g/h;if(l){if(!l.free(x,p,l.open))break}else if(o)if(o.ride){if(qi(x-o.x)>.75||p<o.y-2.05||p>o.y-.41)break}else{let[m,M]=o.move(f,d,x-f,p-d,s.userData.walls);if(qi(m-x)+qi(M-p)>.001||!o.upper&&p>It.y-.08&&qi(x-It.x)<1)break}else if(a){let{door:m,entering:M}=a,v=m.handleX===void 0,b=v?x-m.x:p-m.y,R=v?p-m.y:x-m.x;if(qi(b)<.3){if(qi(R)>.46||qi(m.pivot.rotation.z-m.rest)<1.05)break}else if((b<0===M?u:c)(x,p,.25+r*g/h))break}else if(c(x,p,.25+r*g/h))break;if(f=x,d=p,g===h)return 1}return Math.hypot(f-n,d-t)/Math.hypot(e,i)}function hm(){let n=1;return function(e,i,r,s,o,a,l){let[c,u,,h,f]=i,d=1-am(e.aspect,.52,1.15),g=Wo(1.48,1.25,d),x=jM(.35-f,-.1,1.32),p=g*ss(x),m=g*Gl(x),M=-p*Gl(h),v=-p*ss(h),b=QM(c,u,M,v,m,r,s,o,l);n=a?$M(b,Wo(n,b,1-Math.exp(-7*a))):b;let R=Wo(Xl(1.03,m),m,n);e.position.set(c+n*M,u+n*v,.25+R),l&&(e.position.z=Xl(l.ground(c,u)+e.position.z,l.ground(e.position.x,e.position.y)+.28));let T=am(f,.32,.65)*n,A=JM(R,p*n)-Wo(.163,.124,d)-.15*T;e.lookAt(e.position.x+Gl(h)*ss(A),e.position.y+ss(h)*ss(A),e.position.z-Gl(A)),e.fov=Wo(68,91,d)}}var{sin:je,cos:pi,atan2:mi,hypot:ql,min:os,max:to,PI:Yl}=Math,{clamp:Xo,smoothstep:Kn}=_e;function tb(n){let t=0;function e(f,d){let g=t+d*f.BYTES_PER_ELEMENT,x=new f(n.slice(t,g).buffer);return t=g,x}let i=JSON.parse(new TextDecoder().decode(e(Uint8Array,e(Uint32Array,1)[0]))),{vertices:r,faces:s,bones:o,samples:a}=i,l=e(Float32Array,o*a*16);function c(f,d,g,x,p=Float32Array){let m=new p(d*g);for(let M=0;M<g;M++){let v=e(f,d);for(let b=0;b<d;b++)b&&(v[b]+=v[b-1]),m[g*b+M]=v[b]/x}return m}let u=new be;function h(f,d,g){return new ge(c(f,r,d,g),d)}return u.setAttribute("position",h(Int16Array,3,640)),u.setAttribute("normal",h(Int8Array,3,127)),u.setAttribute("tint",h(Uint8Array,3,255)),u.setAttribute("binding",h(Uint8Array,3,1)),u.setAttribute("weight",h(Uint8Array,1,255)),u.setAttribute("shut",h(Int16Array,3,1200)),u.setIndex(new ge(c(Int32Array,s,3,1,r<65536?Uint16Array:Uint32Array),1)),u.boundingSphere=new An(new P(0,0,23),53),{geometry:u,header:i,walk:l}}var eb=`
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
`,nb=`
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
`;function ib(n,t,e){let i=new le({defines:{GIANT:t},transparent:!0,depthWrite:!1,uniforms:{paws:{value:n},rugCenter:{value:e}},vertexShader:`
      varying vec2 local;
      varying vec3 world;
      void main(){
        local=position.xy;
        vec4 p=modelMatrix*vec4(position,1.);
        p.z=position.z*.016+.001;
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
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
      }`}),r=new be;r.setAttribute("position",new ce([0,1].flatMap(o=>[-49,-58,o,49,-58,o,49,58,o,-49,58,o]),3)),r.setIndex([0,1,2,2,3,0,4,5,6,6,7,4]);let s=new Qt(r,i);return s.raycast=()=>{},s}var ef=(n,t,e)=>.016*Kn(os(1.93-Math.abs(n-e.x),1.68-Math.abs(t-e.y)),-.045,.045),Zn=new P(-2.165,2.36,.1),Kl=new P(-2.365,2.09,0),nf=8,dm=4,pm=1.06,um=pm*dm+1.78;function rb(n){let t=n.map(([s,o])=>new P(s,o,0));t.splice(7,0,new P(-2.19,1.11,0),new P(-2.49,1.71,0),Kl,new P(-2.086,1.75,0),new P(-1.62,1.34,0));let e=new Zr(t,!0),i=64;e.arcLengthDivisions=t.length*i;let r=e.getLengths();return{path:e,length:e.getLength(),stopAt:r[t.indexOf(Kl)*i]}}function mm(n,t=!1){let e=tb(n),i=fm(e,t,!1);return i.makeGiant=()=>fm(e,!1,!0),i}function fm({geometry:n,header:t,walk:e},i,r){let{path:s,length:o,stopAt:a}=rb(t.route),l={value:1},c=-1,u=nf,h=0,f=-1;function d(){l.value>0||f>=0||(u=nf,f=0)}let g=Array.from({length:t.bones},()=>new se),x=t.paws.map(()=>new P),p={value:new ct},m=new le({side:Ie,defines:{BONES:g.length,GIANT:r},uniforms:{pose:{value:g},blink:p},vertexShader:eb,fragmentShader:nb}),M=new Qt(n,m);M.name="\u041C\u044F\u0432\u0441",M.scale.setScalar(r?1:.01);let v=new ct(0,.075);M.add(ib(x,r,v));let b=i?a-1.72:0,R=0,T=0,A=0,I=0,z=3.35,y=i?8:1.52,w=new P,k=new P,F=new P,V=new En(0,0,0,"ZYX"),K=new P,D=new se,X=new se,B=new P,j=new An(new P,.52),ht=new Ws,lt=new se,Lt=!1,qt=0;function Z(tt,it,et,rt){return D.makeRotationFromEuler(V.set(it,et,rt)),D.setPosition(tt),D.multiply(X.makeTranslation(-tt.x,-tt.y,-tt.z))}function nt(tt){s.getPointAt((b+1.02)%o/o,B);let it=b-a,et=1-Kn(Math.abs(it),.91,2.38),rt=.84*Kn(it,0,.94)+.41*Kn(-it,.35,1.16);B.x+=(-1.79+rt-B.x)*et,B.y+=(1.31-rt*.29-B.y)*et;let ut=B.distanceTo(F);ut<.79&&B.lerp(F,1-.79/to(.001,ut)),B.y=os(B.y,1.66);let ot=F.x-B.x,E=F.y-B.y,_=Xo(360/Yl*Math.atan(to(.412,.335/tt)),44,102);return[B.x,B.y,.48,mi(ot,E),mi(-.234-.045*qt,ql(ot,E)),_]}function St(tt){f>=0&&(f+=tt,l.value=Kn(f,0,.68),l.value===1&&(f=-1))}function gt(tt,it,et){R+=tt;let rt=l.value;St(tt),v.set(0,.075);let ut=0,ot=0,E=0,_=0;if(c<0){y-=tt,y<-1.85&&(y=6.5+2.25*je(R*.47)),ut=Kn(Math.abs(y+.92),.56,1.28);let Y=a-b;u&&f<0&&Y>0&&(ut*=Math.sqrt(os(1,Y/.16)));let bt=ut*(.373+.048*je(R*1.35))*tt;u&&f<0&&Y>0&&Y<=bt?(b=a,c=0,h=0,ut=0):b=(b+bt)%o}if(c>=0){c+=tt;let Y=os(c,um-c);_=Kn(Y,0,.7),ot=Kn(Y,.23,1.03);let bt=(c-.89)/pm;E=ot*(.5-.5*pi(2*Yl*bt));let pt=Xo(Math.floor(bt+.43),0,dm);pt>h&&(u-=pt-h,h=pt,l.value=u/nf),c>=um&&(c=-1,y=-1.35)}let U=M.position;s.getPointAt(b/o,U),s.getTangentAt(b/o,w),U.z=ef(U.x,U.y,v);let q=mi(w.x,-w.y);if(_){let Y=mi(Zn.x-Kl.x,Kl.y-Zn.y)-q;q+=_*mi(je(Y),pi(Y)),w.set(je(q),-pi(q),0)}M.rotation.z=q,qt=ot,F.copy(U).addScaledVector(w,.119+.093*ot),j.center.copy(U).z+=.23;let J=Lt;return Lt=et||!it||ht.setFromProjectionMatrix(lt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse)).intersectsSphere(j),Lt?(s.getPointAt((b+.41)%o/o,k),Q(tt,it?.position,et,ut,ot,E)):J||rt!==l.value}let zt=0,Dt=0;function Ht(tt,it,et,rt,ut,ot=!1){R+=tt,St(tt),ut?v.copy(ut):v.set(1e6,1e6);let E=M.position,_=it-E.x,U=et-E.y,q=ql(_,U);if(!tt||q>.65)M.rotation.z=Yl-rt,zt=Dt=0;else{if(ot||q>1e-4){let J=(ot?Yl-rt:mi(_,-U))-M.rotation.z;M.rotation.z+=mi(je(J),pi(J))*(1-Math.exp(-19*tt))}zt+=os(q,tt*.73),Dt+=(os(1,q/(tt*.55))-Dt)*(1-Math.exp(-18*tt))}E.set(it,et,ef(it,et,v)),w.set(je(M.rotation.z),-pi(M.rotation.z),0),F.copy(E).addScaledVector(w,.119),k.copy(E).addScaledVector(w,.41),k.z+=.36,Q(tt,k,!1,Dt,0,0,zt)}function Kt(tt,it,et,rt,{keys:ut,repeat:ot,fps:E}){let _=ut.length-1,U=_-ot,q=rt.encounter*E,J=to(0,Math.floor((q-ot)/U)),Y=q-J*U,bt=Math.floor(Y),pt=Y-bt,_t=Mt=>ut[bt][Mt]+(ut[bt+1][Mt]-ut[bt][Mt])*pt;M.position.set(rt.x+_t(0),rt.y+rt.end+_t(1),0);let te=M.rotation.z=_t(2);R+=tt*.67,b=(_t(3)+J*(ut[_][3]-ut[ot][3]))*.01;let st=M.position;return w.set(je(te),-pi(te),0),k.copy(st).addScaledVector(w,24),F.copy(st).addScaledVector(w,13),B.set(it,et,1.52),Q(tt,B,!1,1,0,0)}function Q(tt,it,et,rt,ut,ot,E=b){let _=M.position,U=M.rotation.z,q=E*100/t.stride%1*t.samples,J=Math.floor(q),Y=(J+1)%t.samples,bt=g.length*16,pt=q-J;R>z+.125&&(z=R+3.46+.76*je(R*2.52)),I=et?I+tt:0;let _t=1-Kn(Math.abs(R-z),.012,.118),te=1-Kn(Math.abs(I-1.55),.124,.258);p.value.set(to(_t,ot*.85),to(_t,te,ot*.85));for(let ft=0;ft<g.length;ft++){let W=g[ft].elements;for(let $=0;$<16;$++){let vt=ft*16+$,wt=e[J*bt+vt]*(1-pt)+e[Y*bt+vt]*pt;W[$]=rt*wt+(1-rt)*($%5===0?1:0)}}let st=it?it.x-F.x:-.7,Mt=it?it.y-F.y:-2.95,kt=ql(st,Mt),Gt=(st*w.x+Mt*w.y)/to(.001,kt),Et=r?1:Kn(Gt,-.2,.72)*(1-Kn(kt,3.8,5.6)),re=mi(st,-Mt)-U,Yt=mi(k.x-_.x,_.y-k.y)-U,ve=tt?1-Math.exp(-tt*5):1;T+=(Et*Xo(je(re)*.76,-.54,.54)+je(Yt)*.45+.06*je(R*2.07)-T)*ve,A+=((r?-Xo(mi(32,kt),0,.53):et?.034:.063+Et*Xo(mi((it?.z??1.4)-.33,kt)*.78,0,.49))-A)*ve,K.fromArray(t.head).applyMatrix4(g[1]);let L=.047*je(R*1.91)+.13*(1-rt)*pi(R*2.75);Z(K,(1-ut)*(-.22*(1-rt)-A+.025*je(R*2.44))+ut*.79+ot*.16,L*(1-ut),T*(1-ut)+.065*ut*je(R*4.6)),ut>0&&(D.elements[13]-=10.6*ut+1.5*ot,D.elements[14]-=9.4*ut+3.45*ot),g[1].premultiply(D);for(let ft of t.ears)g[ft].premultiply(D);if(t.ears.forEach((ft,W)=>{let $=W?1:-1,vt=Math.pow(.5+.5*pi(R*2.73+W*1.5),36);K.set(10*$,-21.2,43.2).applyMatrix4(g[ft]),g[ft].premultiply(Z(K,0,$*vt*.11,0))}),ut>0){let ft=.216*ut+.041*ot;g[0].premultiply(Z(K.set(0,13,18),ft,0,0));for(let[W,,$]of t.paws){if($>0)continue;let vt=1-2*ft;X.makeScale(1,1,vt),X.elements[14]=3.8*(1-vt),g[W-1].premultiply(X),g[W-2].premultiply(X)}}K.set(0,17,17);for(let ft=t.tail;ft<g.length;ft++){let W=(ft-t.tail)/(g.length-t.tail);g[ft].premultiply(Z(K,0,0,W*.32*je(R*2.44-.86*W)))}return t.paws.forEach(([ft,W,$,vt],wt)=>{let ee=x[wt].set(W,$,vt).applyMatrix4(g[ft]);if(r)return;let Ue=ef(_.x+.01*(pi(U)*ee.x-je(U)*ee.y),_.y+.01*(je(U)*ee.x+pi(U)*ee.y),v);g[ft].elements[14]+=100*(Ue-_.z)}),!0}function C(tt,it){let et=tt-M.position.x,rt=it-M.position.y,ut=pi(M.rotation.z),ot=je(M.rotation.z),E=ut*et+ot*rt,_=ut*rt-ot*et+1.25,U=1/0;for(let q of x)U=os(U,ql(E-q.x,_-q.y));return U}return r?{mesh:M,giantStep:Kt,pawDistance:C}:(gt(0,null,!1),{mesh:M,update:gt,drive:Ht,followPose:nt,food:l,refill:d})}var gm=`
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
`;var vm=`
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
  #endif`;function xm(n,t){let{position:e,uv:i}=n.geometry.attributes,r=[];for(let l=0;l<t.length;l++)t[l]===79&&!i.getX(l)&&!i.getY(l)&&r.push(e.getX(l),e.getY(l),e.getZ(l)+.0165);let s=new be;s.setAttribute("position",new ce(r,3));let o=new le({uniforms:{height:{value:1}},transparent:!0,blending:xr,depthWrite:!1,vertexShader:`
    uniform float height;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      p.xyz-=.018*normalize(p.xyz);
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(.074*height*projectionMatrix[1][1]/max(.1,-p.z),1.,174.);
    }`,fragmentShader:`
    void main(){
      vec2 v=gl_PointCoord-.5;
      float radius=dot(v,v);
      gl_FragColor=vec4(1.,.51,.13,.43*exp(-radius*29.)+.47*exp(-radius*125.));
    }`}),a=new ol(s,o);a.raycast=()=>{},a.onBeforeRender=l=>{o.uniforms.height.value=l.domElement.height},n.add(a)}var Cr=document.querySelector("#vinyl"),Zl=document.querySelector("#track"),rf=Zl.querySelector("a"),wm=encodeURIComponent("\u041C\u0430\u043A\u0441 \u041A\u043E\u0440\u0436 \u0416\u0438\u0442\u044C \u0432 \u043A\u0430\u0439\u0444"),ym="https://itunes.apple.com/search?term="+wm+"&entity=song&limit=20&callback=receive&country=",sb="https://api.deezer.com/search?q="+wm+"&output=jsonp&callback=receive",_m=n=>String(n).toLowerCase().replace(/[^a-zа-яё]/g,"");function ob(n){for(let t of n?.results||n?.data||[]){let e=_m(t.trackName||t.title),i=_m(t.artistName||t.artist?.name);if(!["\u043C\u0430\u043A\u0441\u043A\u043E\u0440\u0436","maxkorzh","makskorzh"].includes(i)||!["\u0436\u0438\u0442\u044C\u0432\u043A\u0430\u0439\u0444","zhitvkayf","zhitvkaif"].includes(e))continue;let r=t.previewUrl||t.preview,s=t.trackViewUrl||t.link;if(/^https:\/\/[\w.-]+\.(mzstatic\.com|apple\.com|dzcdn\.net|deezer\.com)\//i.test(r)&&/^https:\/\/[\w.-]+\.(apple|deezer)\.com\//i.test(s))return{audio:r,page:s,provider:t.previewUrl?"iTunes":"Deezer"}}return null}function ab(n){return new Promise((t,e)=>{let i=document.createElement("iframe");i.hidden=!0,i.setAttribute("sandbox","allow-scripts");function r(a){clearTimeout(s),window.removeEventListener("message",o),i.remove(),a?t(a):e(new Error("Preview unavailable"))}let s=setTimeout(()=>r(null),6500);function o(a){a.source===i.contentWindow&&r(ob(a.data))}window.addEventListener("message",o),i.srcdoc='<script>function receive(data){parent.postMessage(data,"*")}<\/script><script src="'+n+'" onerror="receive(null)"><\/script>',document.body.append(i)})}var as=null,$l,sf=0,_n,Mm,bm="\u0424\u0440\u0430\u0433\u043C\u0435\u043D\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C.";function Sm(){if(!(as||$l&&Date.now()<sf)){sf=Date.now()+18e4,$l=[];for(let n of[ym+"kz",sb,ym+"us"]){let t={};t.ready=ab(n).then(e=>t.track=e,()=>null),$l.push(t)}}}function ls(n,t){clearTimeout(Mm),Zl.hidden=!n,Zl.querySelector("span").textContent=n,rf.hidden=!t,t?(rf.textContent=t.provider+" \u2197",rf.href=t.page):n&&(Mm=setTimeout(()=>Zl.hidden=!0,5e3))}function Yi(n=""){let t=_n;_n=null,clearTimeout(t?.timeout),t?.audio?.pause(),Cr.textContent="\u25B6\uFE0E "+(as?.action??"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0435\u0441\u043D\u044E"),Cr.setAttribute("aria-pressed","false"),Qe.playing=!1,Qe.onchange(),ls(n)}function lb(n,t,e){n!==(as?.source??null)&&(as=n?{source:n,title:t,action:e}:null,Yi())}async function cb(){let n=new Audio(as.source),t={audio:n};_n=t,Cr.textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026";let e=()=>{t===_n&&Yi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.")};n.onerror=e,n.onended=n.onpause=()=>{t===_n&&Yi()},n.onplaying=()=>{if(t!==_n)return n.pause();Cr.textContent="\u25A0 \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C",Cr.setAttribute("aria-pressed","true"),ls(as.title),Qe.playing=!0,Qe.onchange()};try{await n.play()}catch{e()}}async function hb(){return _n?Yi():as?cb():(Sm(),_n={sources:$l,tried:new Set},Cr.textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026",Tm(_n))}async function Tm(n){let t=s=>s&&!n.tried.has(s.audio),e=n.sources.map(s=>s.track).find(t);if(e||(e=await Promise.any(n.sources.map(async s=>{let o=await s.ready;if(!t(o))throw new Error("No other preview");return o})).catch(()=>null)),_n!==n)return;if(!e)return sf=0,Yi(bm);n.tried.add(e.audio);let i=new Audio(e.audio);n.audio=i;function r(){n!==_n||n.audio!==i||(clearTimeout(n.timeout),n.audio=null,i.pause(),Qe.playing?Yi(bm):Tm(n))}n.timeout=setTimeout(r,7500),i.onerror=r,i.onended=i.onpause=()=>{_n===n&&n.audio===i&&Yi()},i.onplaying=()=>{if(_n!==n||n.audio!==i)return i.pause();Qe.playing||(clearTimeout(n.timeout),n.timeout=setTimeout(()=>{_n===n&&n.audio===i&&Yi()},3e4),Cr.textContent="\u25A0 \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C",Cr.setAttribute("aria-pressed","true"),ls("\u041C\u0430\u043A\u0441 \u041A\u043E\u0440\u0436 \xB7 \u0416\u0438\u0442\u044C \u0432 \u043A\u0430\u0439\u0444 \xB7 \u0424\u0440\u0430\u0433\u043C\u0435\u043D\u0442 \u043E\u0442",e),Qe.playing=!0,Qe.onchange())};try{await i.play()}catch(s){if(n!==_n)return;s.name==="NotAllowedError"?Yi("\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u0437\u0432\u0443\u043A\u0430"):r()}}var Qe={select:lb,prepare:Sm,toggle:hb,playing:!1,onchange:()=>{}};var an=document.querySelector("#reader"),no=an.querySelector(".volume"),Am=an.querySelector(".previous"),Em=an.querySelector(".next"),ub=an.querySelector("output"),qo=matchMedia("(prefers-reduced-motion: reduce)"),fb=`<svg class="playing-card" viewBox="0 0 180 260" role="img" aria-label="\u0421\u0435\u043C\u0451\u0440\u043A\u0430 \u0431\u0443\u0431\u0435\u043D">
  <rect x="1" y="1" width="178" height="258" rx="11" fill="#fffffa" stroke="#c3b39b"/>
  <g fill="#cf1728">
    <g id="corner"><text x="10" y="31" font-family="Georgia,serif" font-size="32">7</text><path d="M18 36l7 10-7 10-7-10z"/></g>
    <use href="#corner" transform="rotate(180 90 130)"/>
    ${[[53,49],[127,49],[90,90],[53,130],[127,130],[53,211],[127,211]].map(([n,t])=>`<path transform="translate(${n} ${t})" d="M0 -23 L16 0 0 23 -16 0Z"/>`).join("")}
  </g>
</svg>`,Jl=['<div class="emboss"><span>\u2662</span><strong>\u041B\u0415\u0422\u041E\u041F\u0418\u0421\u042C<br>\u041A\u041E\u0420\u0415\u0428\u0415\u0419</strong><small>\u25C6</small></div>','<div class="print selfie"><img data-file="album.jpg" alt="\u0427\u0435\u0442\u0432\u0435\u0440\u043E \u0434\u0440\u0443\u0437\u0435\u0439 \u043D\u0430 \u043D\u043E\u0447\u043D\u043E\u0439 \u0443\u043B\u0438\u0446\u0435"></div>','<strong class="name">MEHMET<br>YILMAZ</strong>','<div class="print toast"><img data-file="album.jpg" alt="\u0420\u0436\u0430\u043D\u044B\u0435 \u0433\u0440\u0435\u043D\u043A\u0438"></div>','<div class="print stamp"><img data-file="stamp.jpg" alt="\u041A\u0440\u0430\u0441\u043D\u043E-\u0441\u0438\u043D\u0438\u0439 \u043F\u043B\u0430\u043A\u0430\u0442"></div>','<div class="print logo"><img data-file="album.jpg" alt="\u041C.\u0412\u0438\u0434\u0435\u043E"><span>\u041A\u043E\u043D\u0442\u043E\u0440\u0430 \u043F\u0438\u0434\u043E\u0440\u0430\u0441\u043E\u0432</span></div>','<div class="print kitten"><img data-file="album.jpg" alt="\u0420\u044B\u0436\u0438\u0439 \u043A\u043E\u0442\u0451\u043D\u043E\u043A"></div>',fb,'<strong class="quantum">\u041A\u0412\u0410\u041D\u0422\u041E\u0412\u041E\u0415<br>\u0411\u0415\u0421\u0421\u041C\u0415\u0420\u0422\u0418\u0415</strong>','<div class="print snow"><img data-file="pub.jpg" alt="\u0421\u043E\u0431\u0430\u043A\u0430 \u0432 \u0441\u043D\u0435\u0433\u0443"></div>','<div class="print balloon"><img data-file="pub.jpg" alt="\u0414\u0440\u0443\u0433 \u0441 \u0431\u0435\u043B\u044B\u043C \u0432\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u043C \u0448\u0430\u0440\u043E\u043C"></div>','<figure class="tactics"><div class="print hand"><img data-file="pub.jpg" alt="\u0420\u0443\u043A\u0430 \u0443 \u043A\u0440\u0430\u044F \u0441\u0442\u043E\u043B\u0430"></div><figcaption>\u0422\u0410\u041A\u0422\u0418\u041A\u0410 \u041F\u0420\u0418\u0413\u041E\u0416\u0418\u041D\u0410</figcaption></figure>','<figure class="park"><div class="print"><img data-file="pines.jpg" alt="\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0430\u043B\u043B\u0435\u044F \u0441 \u0432\u044B\u0441\u043E\u043A\u0438\u043C\u0438 \u043F\u0438\u043D\u0438\u044F\u043C\u0438"></div><figcaption>\u042D\u0442\u043E \u0447\u0442\u043E \u044F \u0432\u0438\u0436\u0443 \u043F\u043E\u0441\u043B\u0435 \u043A\u0435\u043A\u0441\u043E\u0432</figcaption></figure>','<div class="print chat first"><img data-file="group.webp" alt="\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0412\u0430\u043B\u0435\u0440\u0438\u044F \u041E\u0440\u043B\u043E\u0432\u0430"></div>','<div class="print chat second"><img data-file="group.webp" alt="\u041F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0430 \u0412\u0430\u043B\u0435\u0440\u0438\u044F \u0438 \u0412\u044F\u0447\u0435\u0441\u043B\u0430\u0432\u0430"></div>','<div class="print chat notice"><img data-file="group.webp" alt="\u0412\u0430\u043B\u0435\u0440\u0438\u0439 \u041E\u0440\u043B\u043E\u0432 \u043F\u043E\u043A\u0438\u043D\u0443\u043B(\u0430) \u0433\u0440\u0443\u043F\u043F\u0443"></div>'],cs=Jl.map((n,t)=>{let e=document.createElement("div");return e.className="leaf",e.dataset.page=t,e.innerHTML=n+(t?`<small class="folio">${t}</small>`:""),e});async function Cm(n){await Promise.all(cs.map(async t=>{let e=t.querySelector("img");e&&(e.decoding="sync",e.draggable=!1,e.src=n(e.dataset.file),await e.decode())}))}var hs=[[0],[1]];for(let n=2;n<Jl.length;n+=2)hs.push(n+1<Jl.length?[n,n+1]:[n]);var jl=no.querySelector(".binding"),Yo=document.createElement("div");Yo.className="lining left";Yo.setAttribute("aria-hidden","true");Yo.append(document.querySelector("h1 .mark").cloneNode(!0));var Rm=Yo.cloneNode(!0);Rm.className="lining right";cs.forEach((n,t)=>n.classList.add(t&&t%2===0?"left":"right"));var On,Ai,Ti,Pm;function of(n){let[t,e]=hs[n];return n?e?[cs[t],cs[e]]:t===1?[Yo,cs[t]]:[cs[t],Rm]:[null,cs[0]]}function Ql(n){On=n;let t=hs[n];no.dataset.layout=n?"open":"cover",jl.style.transform="",jl.replaceChildren(...of(n).filter(Boolean)),Am.disabled=!n,Em.setAttribute("aria-label",n===hs.length-1?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430 \u043F\u043E\u043B\u043A\u0443":"\u0414\u0430\u043B\u0435\u0435"),ub.textContent=n?t.join(" \u2013 ")+" / "+(Jl.length-1):"\u041E\u0431\u043B\u043E\u0436\u043A\u0430"}function Im(n,t,e){return qo.matches||!no.animate?Promise.resolve():no.animate([{transform:n},{transform:t}],{duration:e,easing:"ease-in-out"}).finished}function Lm(){let n=document.querySelector("#read").getBoundingClientRect();return`translate(${n.left+n.width/2-innerWidth/2}px,${n.top-innerHeight/2}px) rotateY(76deg) scale(.12)`}function af(n){let t=Math.min(On,n),e=Math.max(On,n),[i,r]=of(t),[s,o]=of(e),a=document.createElement("div");a.className="sheet",a.append(r,s);let l=document.createElement("div");l.className="page-shadow",jl.replaceChildren(...[i,o,l,a].filter(Boolean));let c=t===0;return u=>{let h=n>On?u:1-u,f=Math.sin(h*Math.PI),d=c?0:f;c&&(jl.style.transform=`translateX(${-25*(1-h)}%)`),a.style.transform=`rotateY(${-180*h}deg) skewY(${-2*d}deg)`,a.style.setProperty("--bow",4*d+"%"),a.style.setProperty("--shade",f),l.style.opacity=c&&h>.5?0:f*.55;let g=Math.cos(h*Math.PI)*(1+.55*f);l.style.transform=`scaleX(${Math.max(-1,Math.min(1,g))})`}}function Dm(n,t,e,i){return qo.matches||t===e?Promise.resolve():new Promise(r=>{let s=performance.now();function o(a){let l=Math.max(0,Math.min(1,(a-s)/i));n(t+(e-t)*l*l*(3-2*l)),l<1?requestAnimationFrame(o):r()}requestAnimationFrame(o)})}async function eo(n,t){if(Ai||Ti||On+n<0)return;if(On+n===hs.length)return lf();Ai=!0;let e=On+n;if(!qo.matches){let i=t?.progress??0,r=t?.render??af(e);r(i),await Dm(r,i,n?1:0,n?420-i*260:170)}Ql(e),Ai=!1}async function lf(){if(!Ai){if(tc(),Ai=!0,On&&!qo.matches){let n=af(0);n(0),await Dm(n,0,1,420),Ql(0)}await Im("none",Lm(),285),an.close(),Pm(),Ai=!1}}async function Um(n,t=0){an.open||Ai||(Pm=n,Ai=!0,Ql(Math.max(0,hs.findIndex(e=>e.includes(t)))),an.showModal(),await Im(Lm(),"none",300),Ai=!1)}Am.onclick=()=>eo(-1);Em.onclick=()=>eo(1);an.querySelector(".put-back").onclick=lf;an.oncancel=n=>{n.preventDefault(),lf()};an.onkeydown=n=>{(n.key==="ArrowRight"||n.key==="ArrowLeft")&&(n.preventDefault(),eo(n.key==="ArrowRight"?1:-1))};function tc(){Ti&&(clearTimeout(Ti.timer),Ti.zoom?.classList.remove("magnified"),Ti.render&&Ql(On),Ti=null)}an.oncontextmenu=n=>n.preventDefault();an.onpointerdown=n=>{if(Ai||!n.isPrimary||n.button!==0||n.target.closest("button"))return;let t=n.target.closest(".leaf"),e={id:n.pointerId,x:n.clientX,y:n.clientY,width:no.clientWidth/2};Ti=e,an.setPointerCapture(n.pointerId),!(!t||!On)&&(e.timer=setTimeout(()=>{let i=Math.min(1.95,(innerWidth-24)/t.offsetWidth,(innerHeight-36)/t.offsetHeight);if(i<=1.05)return;e.zoom=t;let r=t.getBoundingClientRect();t.style.setProperty("--shift",(innerHeight-r.height)/2-r.top+"px"),t.style.setProperty("--scale",i),t.classList.add("magnified")},350))};an.onpointermove=n=>{let t=Ti;if(t?.id!==n.pointerId||t.zoom)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(Math.hypot(e,i)>8&&clearTimeout(t.timer),!qo.matches){if(!t.render){if(Math.abs(e)<10||Math.abs(e)<Math.abs(i)||(t.step=e<0?1:-1,!hs[On+t.step]))return;t.render=af(On+t.step)}t.progress=Math.max(0,Math.min(1,-e*t.step/(1.45*t.width))),t.render(t.progress)}};an.onpointercancel=tc;an.onlostpointercapture=tc;an.onpointerup=n=>{let t=Ti;if(t?.id!==n.pointerId)return;if(t.zoom)return tc();clearTimeout(t.timer),Ti=null;let e=n.clientX-t.x,i=n.clientY-t.y,r=Math.abs(e)>30&&Math.abs(e)>Math.abs(i);if(t.render)return eo(r&&e*t.step<0?t.step:0,t);if(r)return eo(e<0?1:-1);if(Math.hypot(e,i)<10){let s=no.getBoundingClientRect();n.clientY>=s.top&&n.clientY<=s.bottom&&eo(On&&n.clientX<innerWidth/2?-1:1)}};var ae=n=>document.querySelector(n),We=ae("#scene"),Ci=ae("#pin"),Bn=ae("#modal"),io=ae("#photo"),er=ae("#stick"),Vm=ae("nav"),Hm=[...Vm.querySelectorAll("button")],ps,{sin:Qi,cos:nr,min:xi,max:Fe,PI:dt,hypot:en}=Math,Ot=(n,t,e)=>Fe(t,xi(e,n)),ir=new il,ne=new yn(60,1,.025,20);ne.up.set(0,0,1);var Jn=56,Rn,Ge,Vt,Pi,Ki=0,Pr,He,Ko=!1,At=0,Ae=!0,Nm=0,xt,Ct,tn,rn,bn,sr,vf=[[],["city","zenit"],["rubin","spartak","rice"],["zenit","titan","naruto-event"],["loko","noize","travel"],[],["kuroko","zenit"]],db=["landscape","valera","damir","titan-yard","stadium",null,"petersburg"],Jo=n=>n==="landscape.jpg"?"art/landscape.jpg?v=30":n==="damir.jpg"?"art/damir.jpg?v=22":n==="loko.jpg"?"art/loko.jpg?v=21":"art/"+n,rc=["friends.jpg","landscape.jpg","can.jpg","receipt.jpg","mn.png","ta.png","bu.png","mow.png","rug.png","wood.jpg","poster.jpg","referee.jpg","valera.jpg","damir.jpg","bag.png","titan-yard.jpg","stadium.jpg","brews.jpg","jersey.png","flock.webp","pile.webp","baffle.webp","petersburg.jpg","kirill.jpg","spaten.png","spe.png","sprig.png","only.png","myavs.png","note.png","expectation.jpg","twig.png","kaka.jpg","scaletta.jpg",...new Set(vf.flat().map(n=>n+".jpg"))],pb=`
 uniform vec3 drink;
 uniform float food;
 attribute vec3 tint, light;
 varying vec3 P,N,C,L;
 varying vec2 U;
 void main(){
  vec3 vertex=position;
  U=uv;
  ${nm}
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
 }`,mb=`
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
  ${im}
  #if K==73
    // Filter the linen weave before the yarn becomes smaller than a pixel.
    vec2 weave=(P.xy + P.z*vec2(.73,.88))*570.;
    float fade=1.-smoothstep(.2,.8,max(fwidth(weave.x),fwidth(weave.y)));
    col*=1.+.045*fade*(sin(6.283*weave.x)+cos(6.283*weave.y));
    highlight=vec3(.055,.049,.043)*fres;
    grain=.041;
  #endif
  #ifdef KIRILL_TABLE
    // The oak mesh dips 2\u20133 mm into each stroke. Darken the bottom of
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
  ${gm}
  ${vm}
  vec3 rgb=col*light+highlight+grain*speck;
  rgb=mix(rgb,1.-.15*exp(-max(rgb-.85,0.)/.15),step(.85,rgb));
  gl_FragColor=vec4(rgb,1.);
 }`,dn=[],sc=["\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043A\u043E\u0440\u0435\u0448\u0435\u0439","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0412\u0430\u043B\u0435\u0440\u044B","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0414\u0430\u043C\u0438\u0440\u0430","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0421\u043B\u0430\u0432\u044B","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0421\u0435\u0440\u0433\u0435\u044F","\u0417\u0430\u043A\u0443\u043B\u0438\u0441\u044C\u0435","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u041A\u0438\u0440\u0438\u043B\u043B\u0430","\u0422\u044B \u0434\u043E\u043C\u0430"],oc={friends:[0,0],valera:[1,9],damir:[2,15],slava:[3,26],sergey:[4,36],kirill:[6,57]},Pe=ae("#portal"),vi=gp(),wn=yp(Jo,()=>{Ae=!0},()=>wf(performance.now())),ac=new P(.28,-21.039,1.203),$n=new P(2.661,.75,1.203),ie=null,hf,jo=[{x:-1.54,y:-2.95,handleX:-1.16,local:[-2.15,-2.95],direction:-1,approach:[8,11],arrive:[9,12]},{x:-2.21,y:-8.85,handleX:-2.58,local:[1.6,2.95],direction:1,approach:[14,16],arrive:[15,17]},{x:-2.21,y:-14.75,handleX:-2.58,local:[1.6,2.95],direction:1,approach:[25,27],arrive:[26,28]},{x:-2.21,y:-20.65,handleX:-2.58,local:[1.6,2.95],direction:1,approach:[35,37],arrive:[36,38]}];jo.forEach((n,t)=>{n.from=t,n.to=t+1});var na={from:2,to:6,x:-3.05,y:-13.35,local:[3.05,2.16],direction:1,approach:[58,59],arrive:[57,60]},Gm=[...jo,na],pn=rm(),De=null,Zo=new P,ke=null,Me={leaves:[-1,1].map(n=>({side:n,local:[2.562,-1.23+n*.81]})),open:!1,tween:null,handle:new P(2.54,-1.23,.493),top:new P(2.54,-1.23,.758)},mn={local:[.976,2.337],open:!1,tween:null,handle:new P(-.322,-14.05,.912)},at=0,we=null,Ji=null,Wm=0,Xm=0,fs=-5.9+.9,uf=.31-1.042*.74,ff=.31+1.042*.74;function gb(n,t,e){let i=e===5,r=0;function s(T,A){let I=new T(n.buffer.slice(r,r+T.BYTES_PER_ELEMENT*A));return r+=I.byteLength,I}let[o,a]=s(Uint32Array,2),l=new be;function c(T,A,I,z=!1){let y=T!=="position",w=y?new A(I*o):new Float32Array(I*o);for(let k=0;k<I;k++){let F=s(A,o);for(let V=0;V<o;V++)z&&V&&(F[V]+=F[V-1]),w[V*I+k]=y?F[V]:F[V]/(i?2e3:9e3)}l.setAttribute(T,new ge(w,I,y))}c("position",i?Int32Array:Int16Array,3,!0),c("normal",Int8Array,3,!0),c("uv",Uint16Array,2,!0),c("tint",Uint8Array,3);let u=s(Uint8Array,o);c("light",Uint8Array,3);let h=s(Int32Array,a),f=s(Uint16Array,a),d=new Uint32Array(6*a),g=T=>t[rc.indexOf(T)],x={27:"expectation.jpg",39:"bag.png",44:"brews.jpg",45:"brews.jpg",49:"jersey.png",64:"kirill.jpg",65:"spaten.png",72:"spe.png",75:"sprig.png",76:"only.png",77:"myavs.png",92:"note.png",111:"kaka.jpg",116:"kaka.jpg",118:"scaletta.jpg",119:"scaletta.jpg"};function p(T){return i&&T===110?g("twig.png"):i?g(T===52?"flock.webp":T===54?"baffle.webp":"pile.webp"):T===48?vi.texture:T===117?wn.texture:T>=28&&T<=30?g(vf[e][T-28]+".jpg"):T>=10&&T<=21?t[T-10]:x[T]?g(x[T]):null}let m=[],M=-1;for(let T=0;T<a;T++){T&&(h[T]+=h[T-1]);let A=h[T],I=A+f[T],z=u[A];if(z!==M){l.addGroup(T*6,0,m.length);let y=z===68||z===85||z===98||i&&(z===63||z===109);m.push(new le({vertexShader:pb,fragmentShader:i?ju.includes(z)?Jp:bp:mb,defines:e===6&&z===19?{K:z,KIRILL_TABLE:1}:e===0&&z===1?{K:z,SHELF_WOOD:1}:{K:z},transparent:y,depthWrite:!y,side:i&&z>=52&&z<=55?wi:Ie,uniforms:{food:Ge.food,drink:{value:pn.state},contact:{value:pn.contact},pic:{value:p(z)},wood:{value:t[9]}}})),M=z}l.groups.at(-1).count+=6,d.set([A,A+1,I+1,A,I+1,I],T*6)}l.setIndex(new ge(d,1));let v=new Qt(l,m);v.rotation.z=e&&e!==6?dt:0,e===6?v.position.copy(Zt):i?(v.position.set(It.x,It.y,0),v.userData.walls=s(Float32Array,(n.byteLength-r)/4)):v.position.y=-5.9*e,ir.add(v),e===0&&xm(v,u);function b(T){let A=new be;for(let[I,z]of Object.entries(l.attributes))A.setAttribute(I,z);return A.setIndex(l.index),l.groups=l.groups.filter(({start:I,count:z,materialIndex:y})=>T.includes(m[y].defines.K)?(A.addGroup(I,z,y),!1):!0),A}function R(T,A){let I=new Qt(b(A),m),z=new Xe;z.position.set(...T.local,0),I.position.copy(z.position).negate(),z.position.applyEuler(v.rotation).add(v.position),z.rotation.z=v.rotation.z,z.add(I),T.pivot=z,T.rest=v.rotation.z,ir.add(z)}if(e===0){hf=new Qt(b([117]),m),v.add(hf),R(Me.leaves[0],[93,94]),R(Me.leaves[1],[95,96]);let T=s(Float32Array,(n.byteLength-r)/4),A=new Xs(b([97,98,99]),m,T.length/4),I=new se;for(let z=0;z<T.length;z+=4)I.makeRotationZ(T[z+3]),I.setPosition(T[z],T[z+1],T[z+2]),A.setMatrixAt(z/4,I);A.boundingSphere=new An(new P(2.79,-1.23,.444),.89),A.raycast=()=>{},A.visible=!1,Me.pairs=A,v.add(A)}if(i){let T=new Qt(b(ju),m),A=new P(Cn.x,Cn.y,Cn.z);T.geometry.boundingSphere=new An(A,1.01),T.raycast=()=>{},v.add(T)}return jo[e]&&R(jo[e],[22,23]),e===2&&(R(mn,[37,38]),R(na,[62,63])),e===6&&(R(pn.can,[65,66,67]),R(pn.glass,[68,69,70]),ir.add(pn.jet)),v}var Rr=ae("#powerPhone"),Qo=ae("#leavePhone"),vb=hm(),gn,fe,Ft,lc=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function xb(){if(Rr.hidden=!0,at||Ft||fe||we||ie||He||At===Jn||!Te(gn.center))return;let n=or.copy(gn.center).project(ne);if(n.z<=0||n.z>=1||Math.abs(n.x)>1||Math.abs(n.y)>1)return;Rr.hidden=!1;let t=Rr.offsetWidth,e=Rr.offsetHeight,i=(1+n.x)*innerWidth/2,r=(1-n.y)*innerHeight/2,s=Ot(i-t/2,8,innerWidth-t-8),o=r-e-38;if(!Pe.hidden){let a=Pe.getBoundingClientRect();s+t>a.left&&s<a.right&&o<a.bottom&&o+e>a.top&&(o=a.bottom+5)}Rr.style.transform="translate("+s+"px,"+Ot(o,68,ps-e-10)+"px)"}function xf(){if(!(Ft||fe||at||we||ie)){if(!Te(gn.center))return Bt(100);Hn(),fe={from:kn(),view:At,start:performance.now(),phase:"raise"},Vn(),document.body.classList.add("handset"),Rr.hidden=Pe.hidden=!0,Qo.hidden=!1,Qo.lastElementChild.textContent="\u041E\u0442\u043B\u043E\u0436\u0438\u0442\u044C"}}function qm(){fe?.phase==="ready"&&(fe.phase="zoom",fe.start=performance.now(),We.style.cursor="")}function yb(n){let{phase:t,start:e,from:i}=fe;if(t==="ready")return;let r=t==="zoom",s=lc()?1:Ot((n-e)/(r?520:690),0,1),o=s*s*(3-2*s);if(gn.place(r?1:o,r?o:0,ne.aspect),!r)ze(rr(i,Hl,o)),s===1&&(gn.power(!0),fe.phase="ready",We.setAttribute("aria-label","\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0438\u0433\u0440\u0443 \u041C\u044F\u0432\u0441. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0437\u043D\u0430\u0447\u043E\u043A \u0438\u043B\u0438 Enter."));else{if(Ae=!0,s<1)return;Ft=fe,fe=null,gn.power(!1),gn.place(0,0,ne.aspect),document.body.classList.replace("handset","playing"),Qo.lastElementChild.textContent="\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0438\u0433\u0440\u044B",ar(0),Bt(0,!0),lc()||We.animate([{opacity:.1},{opacity:1}],{duration:250})}}function df(){if(!fe&&!Ft)return;$t&&pf();let n=fe||Ft;Hn(),we&&(we.door.pivot.rotation.z=we.door.rest,we=null),ke&&Mf(),De&&pc(),fe=Ft=He=null,We.style.cursor="",document.body.classList.remove("handset","playing","crossing"),Qo.hidden=!0,gn.power(!1),gn.place(0,0,ne.aspect),ar(0),At=n.view,ze(At<0?n.from:Pn(At)),Ge.update(0,null,!1),Ki=0}Rr.onclick=xf;Qo.onclick=df;var kn=()=>[xt,Ct,tn,rn,bn,sr];function ze(n){[xt,Ct,tn,rn,bn,sr]=n,Ae=!0}var $o=()=>-5.9*at-.07;function Pn(n){let t=innerWidth/innerHeight;if(n===Jn)return Ge.followPose(t);if(n===110||n===111)return Up(n===111,t);if(n===107)return[ui.x,ui.y+1.77,1.5,dt,-.12,Ot(118-t*24,76,111)];if(n===108)return Wu(1.18,t<1);if(n===109)return[0,143,nn.ground(0,143)+1.62,0,-.045,t<.86?90:64];let e=t<.86,i=(o,a)=>Ot(360/dt*Math.atan(Fe(o,a/t)),30,115),r=Vt.trip,s=[e?[.48,-2.61,1.35,-.084,-.132,Ot(44.6/t,70,103)]:[.51,-2.46,1.4,-.19,-.128,Ot(99/t,59,81)],e?[.005,-1.64,1.53,.014,-.74,Ot(40/t,67,92)]:[.09,-1.52,1.32,-.13,-.565,57],[0,e?-2.52:-.14,1.66,0,.045,i(.46,e?.5:.91)],[-1.22,.575,1.62,-dt/2,.095,e?89:Ot(108/t,62,81)],[1.26,-1.42,1.45,dt,-.42,e?79:60],[-.08,.75,1.56,dt/2,-.06,i(.68,.47)],[1.39,-1.36,1.45,dt/2,0,e?82:62],[.52,.41,1.65,dt,-.07,e?Ot(46/t,76,110):50],[-1.54,-1.57,1.49,dt,-.18,e?88:67],e?[.19,-4.64,1.49,dt-.064,-.204,i(.79,.54)]:[-1.34,-4.15,1.48,dt-.302,-.189,i(.544,.852)],[-1.66,fs+Wm,Xm+.152,-dt/2,-.184,Ot(360/dt*Math.atan(Fe(.57,.735/t)),59,127)],[-1.54,-4.33,1.49,0,-.18,e?88:67],[-1.51,-1.47,1.48,.52,-.08,e?89:68],[1.35,-5.9,1.58,-dt/2,-.1,i(.481,.547)],[-2.18,-7.53,1.43,dt,-.188,e?86:67],e?[.15,-10.59,1.48,dt+.094,-.223,i(.82,.53)]:[-1.32,-10.14,1.48,dt-.358,-.179,i(.54,.91)],[-2.18,-10.17,1.43,0,-.188,e?86:67],[-1.86,-7.61,1.49,.62,-.155,i(.59,.514)],[-.62,-13.02,1.2,dt,-.222,i(.79,.445)],[0,-11.411,1.235,dt,-.99,i(.48,.508)],[-1.2,-11.8,1.78,-dt/2,-.012,i(.61,.44)],[1.08,-12.375,1.73,dt/2,.055,i(.56,.81)],[-1.6,-10.768,1.46,2.174,-.126,i(.52,.483)],[-.88,-11.71,1.27,2.089,-.282,i(.39,.319)],[.31,-11.875,1.56,0,-.219,i(.94,.711)],[-2.18,-13.43,1.43,dt,-.188,e?86:67],e?[-1.19,-16.18,1.49,dt-.57,-.156,i(.82,.545)]:[-1.34,-15.97,1.47,dt-.49,-.104,i(.58,1.04)],[-2.18,-16.07,1.43,0,-.188,e?86:67],[-1.86,-13.51,1.49,.62,-.155,i(.59,.514)],[0,-17.14,1.41,dt,-.823,i(.49,.62)],[.26,-16.31,1.42,0,-.393,i(.69,.94)],[-.55,-17.7,1.79,-dt/2,-.012,Ot(360/dt*Math.atan(.89/t),48,132)],[1.08,-18.275,1.73,dt/2,.055,i(.56,.81)],[.235,-17.345,1.234,dt,-.81,i(.5,.427)],[-.235,-17.345,1.25,dt,-.764,i(.5,.415)],[-2.18,-19.33,1.43,dt,-.188,e?86:67],e?[-1.12,-21.99,1.47,dt-.52,-.168,i(.82,.55)]:[-1.33,-21.9,1.47,dt-.54,-.137,i(.6,1.04)],[-2.18,-21.97,1.43,0,-.188,e?86:67],[-1.86,-19.41,1.49,.62,-.155,i(.59,.514)],[0,-22.94,1.186,dt,-.27,i(.41,.414)],[-.96,-23.6,1.79,-dt/2,-.016,Ot(360/dt*Math.atan(Fe(.46,.79/t)),44,136)],[1.08,-24.175,1.73,dt/2,.055,i(.56,.81)],[.28,-22.35,1.47,0,-.26,i(.62,.85)],[.28,-21.79,1.203,0,0,Ot(360/dt*Math.atan(Fe(.345,.565/t)),30,144)],[-.006,-23.18,1.048,dt,-.56,i(.38,.343)],[-.175,-23.15,1.075,dt,-.12,i(.51,.26)],[.168,-23.26,.993,dt,-.155,i(.455,.29)],[0,-25.23,1.66,dt,.03,i(.85,.438)],[-1.575,-24.91,1.43,dt,-.12,Ot(360/dt*Math.atan(Fe(.99,.83/t)),55,134)],[-.803,-22.47,1.293,dt-.59,-.73,i(.425,.512)],[-1.135,-24.06,1.45,dt,-.077,Ot(360/dt*Math.atan(Fe(.715,.76/t)),55,134)],[It.x,e?-23.21:-23.84,1.49,dt,-.106,e?89:63],[It.x,It.y-.43,1.52,dt,-.047,e?89:65],[It.x,It.y-2.65,1.5,0,-.108,e?88:63],[It.x-13.2,It.y-10.4,1.52,dt,0,e?90:63],[It.x-11.04,It.y-26.94,1.52,dt+.055,0,e?90:63],null,[Zt.x+2.46,Zt.y-2.05,1.49,e?-.745:-.68,-.155,e?i(.85,.574):i(.57,.98)],[-1.69,-13.35,1.49,-dt/2,-.18,e?i(1,.53):76],[-4.41,-13.35,1.49,dt/2,-.18,e?i(1,.53):76],[-1.56,-13.34,1.48,.8,-.17,e?87:65],[Zt.x+.69,Zt.y+.172,1.32,-dt/2,-.58,i(.45,.61)],[Zt.x-.72,Zt.y-1.16,1.71,dt,.03,i(.565,.376)],[Zt.x+.1,Zt.y+.23,1.73,0,.063,i(.46,.61)],[2.06,1.46,1.78,0,.062,i(.93,.45)],[Zt.x+1.36,Zt.y-.22,1.48,.04,-.236,i(.71,.827)],[Zt.x+2.1,Zt.y+1.89,.946,-1.84,.112,e?85:65],[Zt.x+.54,Zt.y+.07,1.27,-dt/2,-.913,i(.3,.435)],[Zt.x,Zt.y-.92,1.69,dt,.027,i(.565,.82)],[Zt.x+.7,Zt.y-1.2,1.72,dt,.025,i(.485,.451)],[-1.22,-.41,1.43,-2.58,-.135,i(.93,.47)],[-1.36,-1.23,1.31,-2.319,-.043,i(.46,.395)],[-1.845,1.26,.6,-.368,-.412,i(.401,.385)],[Zt.x+.708,Zt.y+.574,.966,-1.705,-.181,i(.215,.322)],[Zt.x-.228,Zt.y+1.123,1.04,dt-.387,-.293,i(.23,.306)],[0,-17.451,1.06,dt,-1.307,i(.477,.304)],[Zt.x+.69,Zt.y+.068,1.32,-dt/2,-.55,i(.425,.44)],[.18,.31,1.19,dt,-1.026,i(.397,.5)],[1.35,-1.23,1.27,dt/2,-.595,i(.56,.64)],[1.29,-1.23,.605,dt/2,-.123,i(.406,.74)],[2.31,-1.252,.53,dt/2+.16,-.18,i(.3,.309)],[.67,-5.66,1.52,0,-.195,Fe(i(1.05,.48),Ot(91+6500/innerHeight,97,109))],[r.x-.33,r.y+1.26,1.52,dt+.072,-.081,e?104:96],[r.x,r.y-1.37,1.52,0,-.038,e?90:65],[r.x,r.y+r.end+.4,1.52,0,.235,e?90:65],[.81,-5.44,1.025,-.088,-.218,Fe(i(.78,.537),Ot(65+8200/innerHeight,74,90))],[.74,-4.595,1.332,-.128,-.136,i(.537,.43)],[fi.x+(e?1:.86),fi.y,fi.z,-dt/2,0,i(1.02,.755)],[fi.x+Cn.clearance,fi.y+.215,fi.z,-dt/2,-.415,e?106:87],[fi.x+Cn.clearance,fi.y-.045,fi.z,e?-.365:-.54,-.245,e?68:49],[It.x+13.45,It.y+1.45,1.48,.49,-.13,e?99:71],[It.x-18.45,It.y+1.45,1.48,-.58,-.085,e?96:72],[It.x+25.45,It.y-7.45,1.48,dt/2-.38,-.105,e?96:68],[It.x+25.45,It.y-15.35,1.48,dt/2+.39,-.17,e?96:64],[It.x+25.45,It.y-28.45,1.48,dt/2-.69,-.118,e?97:70],[It.x+25.45,It.y-41.65,1.48,dt/2+.43,-.15,e?99:71],[uf-.18,-11.98,1.22,.109,-.246,i(.602,.375)],[uf,-10.54,1.354,0,-.072,i(.325,.213)],[1.3,.75,1.47,dt/2,-.26,i(.62,.85)],[1.88,$n.y,$n.z,dt/2,0,Ot(360/dt*Math.atan(Fe(.505,.592/t)),30,144)],[1.56,1.37,1.49,dt/2,-.65,i(.62,.56)],[.87,-6.36,1.025,dt-.074,-.218,Fe(i(.78,.537),75)],[.93,-7.17,1.35,dt-.073,-.06,i(.466,.36)],[.99,-4.88,1.58,dt,-.142,i(.635,.62)],[.5,fs,1.39,-dt/2,-.054,i(.667,.446)],[ff-.16,-11.98,1.22,.059,-.246,i(.602,.375)],[ff-.145,-10.54,1.351,.167,-.054,i(.319,.213)]];return Ft&&n===0?[-1.31,.6,1.46,-3.08,-.18,70]:Ft&&n===9?[-1.34,-4.15,1.48,dt-.302,-.189,70]:Ft&&n===15?[-1.52,-10.36,1.48,dt-.29,-.18,70]:Ft&&n===57?[Zt.x+1.72,Zt.y-.65,1.46,-1.35,-.18,70]:s[n]}function Bt(n,t=!1){if(we||ie||fe)return;let e=Pn(n);Ft&&(t?(Ft.inspect=null,Ft.snap=!0):Ft.inspect??(Ft.inspect=kn())),Ym(n,e,t)}function Ym(n,t,e=!1){if(At=n,e){ze(t),He=null;return}t[3]=rn+Math.atan2(Qi(t[3]-rn),nr(t[3]-rn)),He={from:kn(),dest:t,t:performance.now(),duration:matchMedia("(prefers-reduced-motion: reduce)").matches?1:880}}var Ri=Hp(),ia=ae("#doorLight"),nn,ec,ji,$t,Zi;function yf(){return ec??(ec=Promise.all([fetch("meadow.bin?v=60"),new No().loadAsync(Jo("sable.jpg")).catch(()=>null)]).then(async([n,t])=>{if(!n.ok)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u043E\u043B\u0435");return nn=Op(new Uint8Array(await n.arrayBuffer()),t),dn[7].add(nn.root),nn}).catch(n=>{throw ec=null,n})),ec}function cc(){return at===5&&!Vt.trip.upper&&!Vt.trip.ride&&en(xt-ui.x,Ct-ui.y)<1.83}async function Km(){if(!(!cc()||ji==="load"||$t)){if(!nn){ji="load",Ae=!0;try{await yf()}catch{ji="retry",Ae=!0;return}let n=ji==="load"&&cc()&&Ji===Ri&&!Bn.open;if(ji=null,!n)return}if(Hn(),Vn(),Pi.reset(),$t={phase:"enter",time:0,from:kn(),bank:0,steady:lc()},Ft){let n=ne.getWorldDirection(new P);$t.from=[...ne.position.toArray(),Math.atan2(n.x,n.y),Math.asin(n.z),ne.fov],Ge.mesh.visible=!1}document.body.classList.add("sliding")}}function pf(){$t=null,ia.style.opacity=0,document.body.classList.remove("sliding"),Ft&&(Ge.mesh.visible=!0,Ft.snap=!0),Ae=!0}function _b(){Hn(),Vn(),document.body.classList.add("sliding"),ia.style.opacity=1,$t={phase:"fall",time:0,bank:0},ar(0),Ft&&(Ge.mesh.visible=!1),ze(Xu(0,innerWidth<innerHeight))}function Mb(n){let t=innerWidth<innerHeight;$t.time+=n;let e=$t.time;if($t.phase==="enter"){let i=Ri.sample(0,t,$t.steady).pose;ze(rr($t.from,i,xi(1,e/.63))),e>=.63&&($t.phase="slide",$t.time=0)}else if($t.phase==="slide"){let i=xi(1,(11*e-7.6*(1-Math.exp(-e)))/Ri.length);at===5&&i>.034&&(Ri.moveToField(),ar(7),Ft&&(Ge.mesh.visible=!1)),at===7&&(dn[7].visible=i>.63);let r=Ri.sample(i,t,$t.steady);$t.bank=r.bank,ze(r.pose),i===1&&($t.phase="flight",$t.time=0)}else $t.phase==="flight"?(ze(Wu(e,t)),e>=1.18&&pf()):(ze(Xu(e,t)),ia.style.opacity=1-_e.smoothstep(e,.045,.34),e>=1.04&&pf())}function Zm(n){Ge.mesh.visible=!!Ft||n.includes(0),dn.forEach((t,e)=>t.visible=n.includes(e)),Gm.forEach(({pivot:t,from:e,to:i})=>{t.visible=n.includes(e)||n.includes(i)}),pn.glass.pivot.visible=pn.can.pivot.visible=n.includes(6),mn.pivot.visible=n.includes(2);for(let t of Me.leaves)t.pivot.visible=n.includes(0)}var bb=new oe(16777215);function $m(){let n=at===5&&Vt.trip.upper;dn[5].visible=at===5&&!n,ir.background=n?bb:null,ne.far=n?360:at===5?270:at===7?1200:20,document.body.classList.toggle("upper",n),document.body.classList.toggle("white",Vt.trip.outside)}function ar(n){at===5&&(Pi.reset(),Vt.hide(),ms?.release(),ra?.stop(),oo?.stop(!0)),at=n,n!==7&&!$t&&(ia.style.opacity=0),ji=null,Zm([n]),document.body.classList.toggle("meadow",n===7),n===7&&nn.reset(),n===5&&(Ri.reset(),yf().catch(()=>{}),Rn.compile(Pi.mesh,ne,ir),Vt.update(0,xt,Ct)),$m(),document.body.classList.toggle("backrooms",n===5),ae("#returnToTape").hidden=n!==5;let t=n===5?"\u041C\u0443\u0437\u044B\u043A\u0430 \u0417\u0430\u043A\u0443\u043B\u0438\u0441\u044C\u044F \u0438 \u0433\u0443\u043B \u043B\u0430\u043C\u043F":"\u041C\u0443\u0437\u044B\u043A\u0430";ao.setAttribute("aria-label",t),ao.title=t,document.body.classList.toggle("valera",n===1),document.body.classList.toggle("damir",n===2),document.body.classList.toggle("slava",n===3),document.body.classList.toggle("sergey",n===4),Qe.select(n===3?"buryatia.mp3":n===4?"svetlaya-polosa.mp3":null,n===4?"Noize MC \xB7 \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430":"\u0413\u0438\u043C\u043D \u0420\u0435\u0441\u043F\u0443\u0431\u043B\u0438\u043A\u0438 \u0411\u0443\u0440\u044F\u0442\u0438\u044F",n===4?"\u0421\u0432\u0435\u0442\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0433\u0438\u043C\u043D \u0411\u0443\u0440\u044F\u0442\u0438\u0438"),sa();for(let e of Hm){let[i]=oc[e.dataset.room];e.setAttribute("aria-current",i===n)}ae("h1 span").textContent=sc[n],We.setAttribute("aria-label",sc[n]+". \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F.")}function Jm(n){return n===na?new P(n.x+(at===2?.155:-.155),n.y+.466,1.15):new P(n.handleX,n.y+(at===n.from?.155:-.155),1.15)}function jm(){return at===2&&Te(mn.handle)&&Ct>-13.99}function Qm(){let n=xt-Zt.x,t=Ct-Zt.y;return Zo.set(Zt.x+Ot(n,1,2.23),Zt.y+2.13,.72),!He&&en(n-Ot(n,.25,2.58),t-Ot(t,1.44,2.79))<=1.69}function _f(){if(ke){if(ke.rising)return;Hn(),ke.rising=!0;let{fromView:n,from:t}=ke;Ym(n,n<0?t:Pn(n));return}if(!Qm())return Bt(65);Hn(),ke={fromView:At,from:kn(),rising:!1},document.body.classList.add("resting"),Bt(66)}function Mf(){ke=null,document.body.classList.remove("resting"),Hn()}function wb(){if(Ji=null,Pe.hidden=!0,$t||we||ie||De||He||fe||Vt.trip.ride)return;let n=at===0&&Ge.food.value===0&&Te(Zn);if(At===Jn&&!n)return;if(ke){Ji=Zo,Pe.lastElementChild.textContent="\u0412\u0441\u0442\u0430\u0442\u044C",Pe.hidden=!1;let h=ps-Pe.offsetHeight-16;Pe.style.transform=`translate(${(innerWidth-Pe.offsetWidth)/2}px,${h}px)`;return}let t,e,i=1/0;function r(h,f,d){let g=f.clone().project(ne);if(g.z<=0||g.z>=1||Math.abs(g.x)>1||Math.abs(g.y)>1)return;let x=en(g.x,g.y);x>=i||(i=x,Ji=h,t=f,e=d)}if(cc()){let h=ji==="load"?"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026":ji==="retry"?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C":"\u0437\u0430\u043B\u0435\u0437\u0442\u044C",f=ui.clone().project(ne),d=(ui.x-xt)*Qi(rn)+(ui.y-Ct)*nr(rn);f.z>0&&f.z<1&&d>0&&(Math.abs(f.x)<1.45||Math.abs(ui.x-xt)<.78)&&(f.set(Ot(f.x,-.74,.74),Ot(f.y,-.47,.5),.5).unproject(ne),r(Ri,f,h))}else ji=null;if(at===5&&Vt.trip.callable&&Te(Vt.button)&&(r(Vt,Vt.button,"\u0412\u044B\u0437\u0432\u0430\u0442\u044C"),!Ji&&nr(rn)<-.5)){let h=Vt.button.clone().project(ne);h.set(Ot(h.x,-.74,.74),Ot(h.y,-.47,.5),.5).unproject(ne),r(Vt,h,"\u0412\u044B\u0437\u0432\u0430\u0442\u044C")}n&&r(Zn,Zn,"\u041D\u0430\u0441\u044B\u043F\u0430\u0442\u044C \u043A\u043E\u0440\u043C"),at===6&&Qm()&&r(Zo,Zo,"\u041B\u0435\u0447\u044C"),at===6&&At!==73&&At!==74&&Te(pn.handle)&&r(pn,pn.handle,"\u0412\u044B\u043F\u0438\u0442\u044C"),!Ft&&at===0&&Te($n)&&r(wn,$n,"\u0421\u0435\u0441\u0442\u044C"),!Ft&&at===4&&Te(ac)&&r(vi,ac,"\u0421\u0435\u0441\u0442\u044C"),!at&&!Me.tween&&Te(Me.handle)&&(bn<-.26||tn<1)&&r(Me,Me.open&&tn<1?Me.top:Me.handle,Me.open?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C"),jm()&&!mn.tween&&r(mn,mn.open?or.set(-.62,-14.12,1.565):mn.handle,mn.open?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0448\u043A\u0430\u0444":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0448\u043A\u0430\u0444");for(let h of Gm){if(at!==h.from&&at!==h.to)continue;let f=Jm(h);Ft&&!Ft.inspect&&(f.z=.67),Te(f)&&r(h,f,sc[at===h.from?h.to:h.from])}if(!Ji)return;let s=or.copy(t).project(ne),o=innerWidth*(1+s.x)/2,a=innerHeight*(1-s.y)/2;if(s.z<=0||s.z>=1||o<0||o>innerWidth||a<60||a>innerHeight)return;Pe.hidden=!1,Pe.lastElementChild.textContent=e;let l=Ot(o-Pe.offsetWidth/2,8,innerWidth-Pe.offsetWidth-8),c=Ji===wn;Pe.classList.toggle("by-desk",c);let u=Ot(c?a+.12*innerHeight:a-68,66,ps-Pe.offsetHeight-12);Pe.style.transform=`translate(${l}px,${u}px)`,Pe.style.setProperty("--hx",o-l+"px"),Pe.style.setProperty("--hy",a-u+"px")}function t0(){if(!(mn.tween||we)){if(!jm())return Bt(18);!mn.open&&(Math.abs(xt+.62)>.27||Ct<-13.13)&&Bt(18),n0(mn)}}function e0(){if(!(Me.tween||we||at)){if(!Te(Me.handle))return Bt(Me.open?79:78);Bt(Me.open?78:79),n0(Me)}}function n0(n){n.open=!n.open,n.tween={start:performance.now(),duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:680},Ae=!0}function i0(n){for(let t of Me.leaves)t.pivot.rotation.z=-t.side*1.57*n;Me.pairs.visible=n>0}function Fm(n,t){let{start:e,duration:i}=n.tween,r=i?Ot((t-e)/i,0,1):1,s=r*r*(3-2*r),o=n.open?s:1-s;n===Me?i0(o):n.pivot.rotation.z=n.rest+1.94*o,r===1&&(n.tween=null),Ae=!0}function ro(n){if($t||we||ie||De||fe||!n)return;if(n===Ri)return Km();if(n===Vt){at===5&&Vt.trip.callable&&Te(Vt.button)&&(Vt.trip.call(),Ii&&(ms?.prepare(),ra?.call()),Ae=!0);return}if(n===Zn){at===0&&Te(Zn)&&Ge.refill();return}if(n===Zo)return _f();if(n===pn)return s0();if(n===vi||n===wn)return uc();if(n===mn)return t0();if(n===Me)return e0();let t=n.from===at,e=n.approach[t?0:1];if(Ft?.inspect&&Vn(),!Te(Jm(n)))return Bt(e,!!Ft);Hn(),Vn(),we={start:performance.now(),from:kn(),entering:t,door:n,approach:e,nextRoom:dn[t?n.to:n.from],to:t?n.to:n.from,duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:2250},Zm([at,we.to]),document.body.classList.add("crossing")}Pe.onclick=()=>ro(Ji);function rr(n,t,e){let i=e*e*(3-2*e);return t.map((r,s)=>{let o=r-n[s];return n[s]+i*(s===3?Math.atan2(Qi(o),nr(o)):o)})}function Sb(n){let{start:t,duration:e,from:i,entering:r,door:s,to:o}=we,a=e?Ot((n-t)/e,0,1):1,l=Pn(we.approach),c=s.arrive[r?0:1],u=s===na?[s.x+(r?-1.32:.78),s.y,1.49,r?-dt/2:dt/2,-.06,l[5]]:[s.x,s.y+(r?-1.32:.7),1.49,r?dt:0,-.06,l[5]];a<.18?ze(rr(i,l,a/.18)):a<.68?ze(rr(l,u,Ot((a-.33)/.35,0,1))):ze(rr(u,Pn(c),(a-.68)/.32));let h=Ot(xi((a-.18)/(r?.26:.19),(1-a)/(r?.2:.24)),0,1);s.pivot.rotation.z=s.rest+s.direction*1.63*h*h*(3-2*h),a===1&&(we=null,document.body.classList.remove("crossing"),ar(o),Bt(c,!0))}function Vn(){Ft?.inspect&&!ke&&!De&&(ze(Ft.inspect),Ft.inspect=null,Ft.snap=!0),He=null,At=-1,Ae=!0}function Hn(){Mn.clear(),Ir=Lr=0,er.lastElementChild.style.transform="",Ke=null,fc=!1}for(let n of Hm){let[t,e]=oc[n.dataset.room];n.onclick=()=>{!Pr||$t||at===7||fe||we||ie||Bn.open||ta.open||(Hn(),ke&&Mf(),De&&pc(),at!==t&&ar(t),Bt(e,!0))}}function zm(){ps=Vm.offsetTop;let n=innerWidth/innerHeight;ne.aspect=n,Rn.setPixelRatio(xi(devicePixelRatio,2,Math.sqrt(245e4/(innerWidth*innerHeight)))),Rn.setSize(innerWidth,innerHeight,!1),fe?.phase==="ready"&&gn.place(1,0,n),!Ft&&At>=0&&!(ke&&He)&&Bt(At,!0),ie&&ie.fromView>=0&&(ie.from=Pn(ie.fromView)),ie&&ie.signal!==null&&ie.stand===null&&ze(Pn(ie.seat)),Ae=!0}var Mn=new Set,Ir=0,Lr=0;function Om(n){ar(n),Ct=It.y+(n===5?-.28:.28),sr=Ot(sr,innerWidth<innerHeight?80:60,innerWidth<innerHeight?98:78);let t=bn;bn=Ot(bn,-.25,.25),Ke&&(Ke.pitch+=bn-t),matchMedia("(prefers-reduced-motion: reduce)").matches||ae(".shade").animate([{backgroundColor:"#201705bb"},{backgroundColor:"transparent"}],{duration:245,easing:"ease-out"})}function Tb(n){let t=Ir+ +(Mn.has("KeyD")||Mn.has("ArrowRight"))-+(Mn.has("KeyA")||Mn.has("ArrowLeft")),e=-Lr+ +(Mn.has("KeyW")||Mn.has("ArrowUp"))-+(Mn.has("KeyS")||Mn.has("ArrowDown"));if(!t&&!e)return;Vn();let i=n*(at===5?Vt.trip.speed(Ct):at===7?Fp(Ct):1.65)/Fe(1,en(t,e)),r=i*(t*nr(rn)+e*Qi(rn)),s=i*(e*nr(rn)-t*Qi(rn));if(at===7){let u=tn-nn.ground(xt,Ct);!Ft&&u<1.61&&!Zi&&(Zi={height:u,fov:sr,time:lc()?.4:0}),[xt,Ct]=nn.move(xt,Ct,r,s,nn.open),tn=nn.ground(xt,Ct)+1.62,Math.abs(xt)<.66&&Ct>=zn-.18&&nn.open>.93&&_b();return}if(at===5){[xt,Ct]=Vt.move(xt,Ct,r,s,dn[5].userData.walls),!Vt.trip.upper&&Math.abs(xt-It.x)<=It.half&&Ct>=It.y-.095&&Om(4),tn+=(1.52-tn)*n*4;return}if(at===6){let u=Ot(xt+r-Zt.x,-2.46,2.6),h=Ot(Ct+s-Zt.y,u<-1.78?-1.64:-2.47,u<-1.78?1.69:2.41);u>.025&&h>1.25&&(xt-Zt.x<=.025?u=.025:h=1.25);let f=en(u,h-.07),d=Fe(1,.94/Fe(.001,f));xt=Zt.x+d*u,Ct=Zt.y+.07+d*(h-.07),tn+=(1.46-tn)*n*4;return}if(at){let u=xt;xt=Ot(xt+r,-2.61,2.5);let h=-at*5.9,f=xt>1.82?-1.86:xt<-1.68||xt>.61?-2.47:-1.89;at===1&&(f=-2.47),at===2&&(f=xt>1.82?-1.86:xt<-.09&&xt>-1.46?-1.56:-2.47,(mn.open||mn.tween)&&xt<-.83&&xt>-1.49&&(f=-1.42)),at===3&&(f=xt>1.82?-1.86:-2.47),at===4&&(f=xt>1.82?-1.86:xt<-.52?-2.02:-2.47),at===4&&(Ct<h-2.47&&(xt=Ot(xt,It.x-It.half,It.x+It.half)),Math.abs(xt-It.x)<=It.half&&(f=-2.95));let d=at===3&&xt>-.9&&xt<1.45;if(Ct=Ot(Ct+s,h+f,h+(xt>1.82?1.74:d?1.97:2.35)),at===1){xt<-2.06&&Math.abs(Ct-fs)<1.1&&(u>=-2.06?xt=-2.06:Ct=fs+Math.sign(Ct-fs)*1.1);for(let[x,p]of[[.67,1],[.99,-1]])for(let[m,M,v]of[[x,1.46,1.66],[x-p*.23,.28,1.36]])Math.abs(xt-m)<M&&p*(Ct-h)>v&&(Math.abs(u-m)>=M?xt=m+Math.sign(u-m)*M:Ct=h+p*v)}if(at===2)for(let[x,p,m]of[[.31,1.52,1.66],[uf,.47,1.25],[ff,.47,1.22]])Math.abs(xt-x)<p&&Ct>h+m&&(Math.abs(u-x)>=p?xt=x+Math.sign(u-x)*p:Ct=h+m);if(at===4){if(Ct<=It.y+.095)return Om(5);Ze&&Ii&&s<0&&Ct<It.y+1.8&&Math.abs(xt-It.x)<1&&f0().prepare();for(let[x,p]of[[1.21,-21.77],[.44,-22.32]])Math.abs(xt-.28)<x&&Ct>p&&(Math.abs(u-.28)>=x?xt=.28+Math.sign(u-.28)*x:Ct=p)}let g=en(xt,Ct-$o());g<.94&&(xt*=.94/Fe(g,1e-4),Ct=$o()+(g?(Ct-$o())*.94/g:.94)),tn+=(1.46-tn)*n*4;return}let o=xt,a=Ct;xt=Ot(xt+r,-2.5,2.32),Ct=Ot(Ct+s,xt<-.76?-2.35:xt<.68?-2.59:-2.06,1.68);for(let[u,h]of[[1.24,1.93],[.48,1.3]])xt>h&&Math.abs(Ct-$n.y)<u&&(Math.abs(a-$n.y)>=u?Ct=$n.y+Math.sign(a-$n.y)*u:xt=h);if((Me.open||Me.tween)&&xt>1.62)for(let u of Me.leaves){let h=u.local[1];Math.abs(Ct-h)<.16&&(o<=1.62?xt=1.62:Ct=h+(a<h?-.16:.16))}let l=en(xt+2.244,Ct+2.05);l<.714&&(xt=-2.244+(xt+2.244)*.714/l,Ct=-2.05+(Ct+2.05)*.714/l);let c=en(xt,Ct+.48);c<.9&&(xt*=.9/c,Ct=(Ct+.48)*.9/c-.48),tn+=(1.46-tn)*n*4}var or=new P,mf=new P(1.2884,-2.5834,.792),r0=new P(-1.5282,-26.1834,.792),gf=new P(.2516,-15.1166,.792),hc=new P(2.485,-1.36,1.443),ta=ae("#reader"),gi=ae("#read"),Te=n=>!He&&en(xt-n.x,Ct-n.y)<=1.38;function Ab(){let n=or.copy(hc).project(ne),t=innerWidth*(1+n.x)/2,e=innerHeight*(1-n.y)/2;if(gi.hidden=!Te(hc)||n.z<=0||n.z>=1||t<0||t>innerWidth||e<60||e>innerHeight-65,gi.hidden)return;let i=Ot(t-gi.offsetWidth/2,8,innerWidth-gi.offsetWidth-8),r=xi(e+26,ps-gi.offsetHeight-16);gi.style.transform=`translate(${i}px,${r}px)`}function dc(n=0){if(!Te(hc)||ta.open)return;Mn.clear(),Ir=Lr=0;let t=Pr.material.find(e=>e.defines.K===9);t.visible=!1,Rn.render(ir,ne),Um(()=>{t.visible=!0,Ae=!0},n)}gi.onclick=()=>dc();function Bm(n){let t=or.copy(n).project(ne),e=innerWidth*(1+t.x)/2,i=innerHeight*(1-t.y)/2,r=ae("#vinyl");if(r.hidden=!Te(n)||t.z>=1||t.z<=0||e<0||e>innerWidth||i<65||i>innerHeight-55,r.hidden)return;let s=Ot(e-r.offsetWidth/2,8,innerWidth-r.offsetWidth-8),o=ps-r.offsetHeight-12,a=i+32<=o?i+32:xi(i-66,o);r.style.transform="translate("+s+"px,"+a+"px)",Qe.prepare()}var cf;function bf(){if(Ri.root.visible=at===5&&!Vt.trip.upper||$t?.phase==="slide"||$t?.phase==="flight"&&Ct<.25,Ft&&!Ft.inspect&&!De&&!$t?vb(ne,kn(),dn[at],at===5?Vt.trip:null,we,Ft.dt,at===7?nn:null):(ne.position.set(xt,Ct,tn),ne.lookAt(xt+Qi(rn)*nr(bn),Ct+nr(rn)*nr(bn),tn+Qi(bn)),ne.fov=sr,$t?.bank&&ne.rotateZ($t.bank)),at===5&&Vt.trip.outside&&(ne.far=Math.max(360,Math.hypot(xt-Vt.trip.x,Ct-Vt.trip.y-Vt.trip.end)+55)),ne.updateProjectionMatrix(),Rn.render(ir,ne),dn[5].visible){let s=ne.position.distanceTo(fi);s<4.5&&Qi(rn)<.45&&(cf??(cf=jp()),cf(Rn,s,1-_e.smoothstep(Qi(rn),0,.45)))}if(ie?.computer===vi&&ie.signal!==null&&ie.stand===null){let s=or.copy(ac);s.x-=.405,s.z+=.455625/2,s.project(ne),vi.panel.style.width=-s.x*innerWidth+"px",vi.panel.style.height=s.y*innerHeight+"px",vi.panel.isConnected||document.body.append(vi.panel)}if(Ae=!1,wb(),xb(),(at===3||at===4)&&!we&&!ie&&Pe.hidden){gi.hidden=Ci.hidden=!0,Bm(at===4?r0:gf);return}if($t||at||we||fe||ie||At===Jn||!Pe.hidden){gi.hidden=Ci.hidden=ae("#vinyl").hidden=!0,Ko=!1;return}if(Bm(mf),Ab(),Ko=en(xt-.182,Ct+.834)<1.17,!Ko||He||At>=2||!gi.hidden||!ae("#vinyl").hidden){Ci.hidden=!0;return}let n=or.set(.182,-.834,.831).project(ne),t=innerWidth*(1+n.x)/2,e=innerHeight*(1-n.y)/2,i=t>16&&t<innerWidth-16&&e>76&&e<innerHeight-65,r=t>0&&t<innerWidth&&e>=innerHeight-65;if(Ci.hidden=n.z>=1||n.z<=0||!i&&!r,!Ci.hidden){let s=Ot(t,25,innerWidth-Ci.offsetWidth),o=xi(e-Ci.offsetHeight/2,ps-Ci.offsetHeight-12);Ci.style.transform=`translate(${s-12}px,${o}px)`}}function s0(){De||at!==6||!Te(pn.handle)||(Hn(),De={start:performance.now(),from:kn(),fromView:At},Vn(),document.body.classList.add("drinking"))}function pc(){pn.update(0),At=De.fromView,ze(At>=0?Pn(At):De.from),De=null,document.body.classList.remove("drinking"),Hn()}function Eb(n){let t=Fe(0,(n-De.start)/1e3);if(t>=9.86)return pc();let e=Pn(76),i=_e.smoothstep(t,4.36,5.11)-_e.smoothstep(t,8.35,9.12);e[0]+=.074*i,e[1]-=.028*i,e[4]+=.086*i,e[5]+=7*i;let r=_e.smoothstep(t,0,.65)-_e.smoothstep(t,9.17,9.86);ze(rr(De.from,e,r)),pn.update(t)}function uc(){if(Ft||fe||at!==4&&at!==0||ie||we)return;let n=at===0;if(!Te(n?$n:ac))return Bt(n?98:42);Hn();let e=At;Vn(),document.body.classList.add("seated"),ae("#vinyl").hidden=!0,Pe.hidden=!0,ie={computer:n?wn:vi,seat:n?99:43,fromView:e,from:kn(),start:performance.now(),move:matchMedia("(prefers-reduced-motion: reduce)").matches?0:780,signal:null,last:-100,stand:null}}function wf(n){ie.computer.panel.remove(),ie.computer.draw(),We.style.cursor="",ie.stand=n,ie.exitFrom=kn(),We.setAttribute("aria-label",sc[at]+". \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F.")}function Cb(n){let t=ie;if(t.stand!==null){let s=t.move?Ot((n-t.stand)/t.move,0,1):1;ze(rr(t.exitFrom,t.from,s)),s===1&&(At=t.fromView,ie=null,document.body.classList.remove("seated"));return}if(n-t.start<t.move){let s=Ot((n-t.start)/t.move,0,1),o=rr(t.from,Pn(t.seat),s);o[2]=Fe(o[2],1.22+.12*Math.sin(dt*s)-.017*s),ze(o);return}if(t.signal===null&&(ze(Pn(t.seat)),t.signal=n,t.computer===wn&&(wn.draw(!1),document.body.append(wn.panel),We.style.cursor="default")),t.computer===wn)return;let e=n-t.signal;if(e>=mp)return wf(n);t.last<ts&&e>=ts&&(t.signal=n-ts);let i=n-t.signal;if(i-t.last<1e3/60-1&&i!==ts&&!Ae)return;t.last=i,vi.draw(i);let r=vi.description(i);We.getAttribute("aria-label")!==r&&We.setAttribute("aria-label",r)}function Rb(n){let t=Vt.trip,e=t.sound,i=t.upper,r=t.outside,s=!!t.ride,o=t.calling||s||t.upper&&t.exited&&t.wave<9,a=t.tick(n,kn(),innerWidth<innerHeight,Vt.pace(xt,Ct));a&&(s||(Pi.reset(),Ii&&!t.ride.down&&ms?.prepare(),Hn(),Vn(),Ii&&ra?.ride()),ze(a)),t.encounter&&Ct>t.y+t.end-35&&(!Ke&&bn<.22&&t.outside&&t.encounter<3.6&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(bn+=Math.min(.22-bn,.092*n)),Ae=!0),(i!==t.upper||r!==t.outside)&&$m(),e!==t.sound&&sa(),(o||Ae)&&(Vt.update(n,xt,Ct),Ae=!0)}function o0(n){let t=Ot((n-Nm)/1e3,0,.1),e=xi(t,.05);if(Nm=n,!Bn.open&&!ta.open){if(at===0&&!Ft&&!fe&&!we&&(Ki+=t,Ki>=1/30-.001||He||Ae)){let i=At===Jn;Ge.update(Ki,ne,i)&&(Ae=!0),Ki=0,i&&(He?He.dest=Pn(Jn):ze(Pn(Jn)))}if(mn.tween&&Fm(mn,n),Me.tween&&Fm(Me,n),$t)Mb(t);else if(fe)yb(n);else if(De)Eb(n);else if(ie)Cb(n);else if(we)Sb(n);else if(He){let{from:i,dest:r,duration:s}=He,o=Ot((n-He.t)/s,0,1),a=rr(i,r,o);if(at===0&&xi(i[2],r[2])<.8){let l=Ot((1.26-en(a[0],a[1]+.48))/.41,0,1);a[2]=Fe(a[2],.48+.63*l)}if(at===1){let l=Ot((1.29-en(a[0],a[1]-$o()))/.55,0,1);a[2]=Fe(a[2],.54+.71*l)}ze(a),o===1&&(He=null,ke?.rising&&(Mf(),Ft?.inspect&&Vn()))}if(!$t&&!fe&&!we&&!ie&&!De&&!ke&&!Vt.trip.ride&&Tb(e),Zi)if(at!==7||$t||At!==-1)Zi=null;else{Zi.time+=t;let i=_e.smoothstep(Zi.time,0,.4);tn=nn.ground(xt,Ct)+_e.lerp(Zi.height,1.62,i),sr=_e.lerp(Zi.fov,innerWidth<innerHeight?90:68,i),i===1&&(Zi=null)}if(at===7&&dn[7].visible&&(nn.update(t,xt,Ct),$t||(ia.style.opacity=Math.abs(xt)<.8&&nn.open>.93?_e.smoothstep(Ct,zn-.95,zn-.17):0),Ae=!0),at===5&&!$t&&(Rb(t),!Vt.trip.upper&&!Vt.trip.ride&&(Ae||Pi.mesh.visible)&&Pi.update(n/1e3,kn(),ne.aspect)&&(Ae=!0)),Ft&&!$t&&(Ki+=t,Ae||Ki>=1/30-.001)){let[i,r,,s]=Ft.inspect??De?.from??kn();Ft.dt=Ft.snap?0:Ki,Ge.drive(Ft.dt,i,r,s,dn[at].userData.rug,!!Vt.trip.ride),at===7&&(Ge.mesh.position.z=nn.ground(i,r)),Ft.snap=!1,Ki=0,Ae=!0}Ae&&bf()}requestAnimationFrame(o0)}var nc;function Pb(){if(nc)return nc;let n=Pr.material.findIndex(u=>u.defines.K===64),t=Pr.material[n].uniforms.pic.value,e=new _r({map:t,side:Ie}),i=new Qt(Pr.geometry,[]);i.material[n]=e;let r=new Gi(-.2235,.2235,-.67,.67,.01,1);r.up.set(0,0,1),r.position.set(2.06,2.4,1.69),r.lookAt(2.06,2.839,1.69);let s=Math.min(t.image.height,Rn.capabilities.maxTextureSize),o=Math.round(s/3),a=new Nn(o,s,{depthBuffer:!1}),l=document.createElement("canvas");l.width=o,l.height=s;let c=new Uint8Array(o*s*4);try{Rn.setRenderTarget(a),Rn.render(i,r),Rn.readRenderTargetPixels(a,0,0,o,s,c)}finally{Rn.setRenderTarget(null),e.dispose(),a.dispose()}return l.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(c.buffer),o,s),0,0),nc=l.toDataURL("image/jpeg",.98),nc}function $i(n,t){if(Mn.clear(),at===5&&Pi.mesh.visible&&(Pi.reset(),bf()),ae("#instructions").hidden=n!=="help",io.hidden=n==="help",io.replaceChildren(),n==="person"){let e=document.createElement("div");e.className="portrait",e.style.backgroundPosition=t*100/3+"% 50%",io.append(e)}else if(n!=="help"){let e=new Image;e.src=n==="kirill"?Pb():Jo(n+".jpg"),e.alt={receipt:"\u0427\u0435\u043A \u0438\u0437 \u043F\u0430\u0431\u0430 \u041C\u043E\u043B\u043B\u0438\u0441",travel:"\u041A\u0430\u0440\u0442\u0430 \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0438\u0439 \u0421\u0435\u0440\u0433\u0435\u044F",kirill:"\u041F\u043E\u0440\u0442\u0440\u0435\u0442 \u041A\u0438\u0440\u0438\u043B\u043B\u0430",kuroko:"\u0411\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B \u041A\u0443\u0440\u043E\u043A\u043E",loko:"\u041B\u043E\u043A\u043E\u043C\u043E\u0442\u0438\u0432 \u041C\u043E\u0441\u043A\u0432\u0430",noize:"Noize MC \u2022 \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430","naruto-event":"\u041D\u0430\u0440\u0443\u0442\u043E \u2022 \u0410\u0444\u0438\u0448\u0430 \u043F\u043E \u043C\u043E\u0442\u0438\u0432\u0430\u043C \u5168\u5FCD\u96C6\u7D50 4",titan:"\u0410\u0442\u0430\u043A\u0430 \u0442\u0438\u0442\u0430\u043D\u043E\u0432 \u2022 \u0424\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0437\u043E\u043D",rubin:"\u0420\u0443\u0431\u0438\u043D \u041A\u0430\u0437\u0430\u043D\u044C",spartak:"\u0421\u043F\u0430\u0440\u0442\u0430\u043A \u041C\u043E\u0441\u043A\u0432\u0430",rice:"\u0410\u0440\u0441\u0435\u043D\u0430\u043B \u2022 IT\u2019S NOT DONE. \u2014 \u0414\u0435\u043A\u043B\u0430\u043D \u0420\u0430\u0439\u0441. Arsenal FC, 2026 Premier League Champions",city:"\u041C\u0430\u043D\u0447\u0435\u0441\u0442\u0435\u0440 \u0421\u0438\u0442\u0438",expectation:"\u041F\u043E\u0441\u043B\u0435 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F \u0421\u0412\u041E \u2022 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u0438 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C",zenit:"\u0417\u0435\u043D\u0438\u0442",poster:"\u0410\u0444\u0438\u0448\u0430 \u041C\u0430\u043A\u0441\u0430 \u041A\u043E\u0440\u0436\u0430 \u0432 \u0421\u0442\u0430\u043C\u0431\u0443\u043B\u0435",referee:"\u041F\u043E\u0440\u0442\u0440\u0435\u0442 \u0444\u0443\u0442\u0431\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u0443\u0434\u044C\u0438"}[n],n==="rice"&&e.classList.add("black-frame"),e.style.cursor="zoom-in",e.onclick=i=>{i.stopPropagation(),e.classList.toggle("zoom")},io.append(e)}Bn.showModal(),io.scrollTo(0,0)}var Sf=()=>Ko?$i("receipt"):Bt(1);Ci.onclick=Sf;ae("#help").onclick=()=>$i("help");ae("#returnToTape").onclick=()=>{at===5&&(Bn.close(),Mn.clear(),Ir=Lr=0,(Vt.trip.upper||Vt.trip.ride)&&ar(5),Pi.reset(),Bt(53,!0))};var a0="koresha.follow",ds=new URL(location.href),tr=ds.searchParams.get("follow");if(tr!=="room"&&tr!=="camera")try{tr=localStorage.getItem(a0)}catch{}function l0(n){tr=n==="room"?"room":"camera",ae('#direction input[value="'+tr+'"]').checked=!0,ae("#example").textContent=tr==="camera"?"\u0412\u0435\u0434\u0451\u0442\u0435 \u0432\u043F\u0440\u0430\u0432\u043E \u2014 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0435\u0441\u044C \u043A \u043A\u043D\u0438\u0436\u043D\u044B\u043C \u043F\u043E\u043B\u043A\u0430\u043C.":"\u0412\u0435\u0434\u0451\u0442\u0435 \u0432\u043F\u0440\u0430\u0432\u043E \u2014 \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u044B \u0441\u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F \u0432\u043F\u0440\u0430\u0432\u043E, \u0432 \u043A\u0430\u0434\u0440\u0435 \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043E\u043A\u043D\u043E.";try{localStorage.setItem(a0,tr),ds.searchParams.has("follow")&&(ds.searchParams.delete("follow"),history.replaceState(null,"",ds))}catch{}}l0(tr);ae("#direction").onchange=n=>l0(n.target.value);ae("#close").onclick=()=>Bn.close();Bn.onclick=n=>{(n.target===Bn||n.target===io||n.target.className==="portrait")&&Bn.close()};document.fullscreenEnabled||(ae("#full").hidden=!0);ae("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();var us=new Ml;function Tf(n,t){us.setFromCamera({x:2*n/innerWidth-1,y:1-2*t/innerHeight},ne)}function c0(n){return Tf(n.clientX,n.clientY),us.intersectObject(hf,!1)[0]?.uv}function Ib(n,t){if($t||ke||ie||De||we)return;if(Tf(n,t),at===7){!Ft&&!He&&en(xt-Se.x,Ct-Se.y)<5.3&&us.intersectObject(nn.pet.getObjectByName("dog_coat")).length&&Bt(At===110?111:110);return}if(at===5){if(cc()&&us.ray.distanceToPoint(ui)<.85)return Km();us.ray.distanceToPoint(Vt.button)<.12&&ro(Vt);return}let e=us.intersectObjects(ir.children.filter(a=>a.visible),!0)[0];if(!e)return;if(e.object===Ge.mesh){Ft||Bt(At===Jn?0:Jn);return}if(e.object.parent===gn.group||!at&&e.point.distanceTo(gn.center)<.115)return xf();let i=e.object.material[e.face.materialIndex].defines.K;if(i===11)return;if(i===64)return $i("kirill");if(i===62||i===63)return ro(na);if(i===22||i===23)return ro(jo.find(a=>a.pivot===e.object.parent));if(at){if(at===1&&i>=100&&i<=104)return e.point.y<-5.9?Bt(At===101?102:At===102?103:101):Bt(At===85?86:At===86?81:85);if(at===2&&i>=118&&i<=123)return Bt(At===105?106:At===106?24:105);if(at===2&&i>=111&&i<=116)return Bt(At===96?97:At===97?24:96);if(i===27)return $i("expectation");if(i>=28&&i<=30)return $i(vf[at][i-28]);if(i===10)return $i("person",at-1);if(at===6){if(i>=84&&i<=89)return Bt(At===73?74:At===74?61:73);let a=e.point.clone().sub(Zt);if(i===73||a.x>.21&&a.x<2.71&&a.y>1.39&&a.y<2.83&&a.z>.035&&a.z<1.38)return _f();if(i===19&&Te(pn.handle)&&a.x>.11&&a.x<.245&&Math.abs(a.y-.07)<.256)return Bt(At===67?61:67);if(i>=68&&i<=70)return Te(pn.handle)?s0():Bt(61);let l=a.z>.65&&a.z<.81&&en(a.x,a.y-.07)<.79;return i===19||l||i>=65&&i<=67?Bt(At===61?57:61):e.point.y>Zt.y+2.42&&e.point.z>2&&e.point.x>Zt.x-.1?Bt(At===63?57:63):void 0}if(at===4){let a=e.point;if(i===49||i===50)return Bt(At===49?36:49);if(a.y<-25.86&&Math.abs(a.x+1.575)<.9&&a.z>.04&&a.z<1.1)return Te(r0)?Qe.toggle():Bt(48);if(i===48||a.y>-22.27&&a.x>-.82&&a.x<1.37&&a.z>.05&&a.z<1.55)return uc();if(i===19)return Bt(At===39?36:39);if(a.z>.802&&a.z<1.25&&Math.abs(a.x)<.28&&Math.abs(a.y-$o())<.24){let l=a.x<-.099?45:a.x>.099?46:44;return Bt(At===l?39:l)}return}if(at===3){if(e.point.distanceTo(gf)<.24||e.point.y>-15.42&&Math.abs(e.point.x-.3)<.91&&e.point.z>.12&&e.point.z<1.12)return Te(gf)?Qe.toggle():Bt(30);let a=e.point.x,l=e.point.y+17.533,c=Math.abs(l*.911-a*.412);if(i>=81&&i<=83||i===19&&en(a*.911+l*.412,Fe(0,c-.054))<.055)return Bt(At===75?29:75);if(i===19)return Bt(At===29?26:29);if(i===34||i===41||i===42||i===43||i===2&&e.point.distanceTo(new P(-.235,-17.735,.84))<.2){let u=e.point.x>0?33:34;return Bt(At===u?29:u)}return}return at===2?i>=36&&i<=38||i===12||Math.abs(e.point.x+.62)<.405&&e.point.y<-14.04&&e.point.z<1.6?t0():i===39?Bt(At===23?22:23):i===19||i>=33&&i<=35?Bt(At===19?15:19):void 0:i===24||i===25||i===4&&e.point.x<-2.2&&Math.abs(e.point.y-fs)<.91?At===10?Bt(9):(Wm=e.point.y<fs?-.435:.435,Xm=[.41,1.077,1.777,2.37][Ot(Math.floor((e.point.z-.11)/.7),0,3)],Bt(10)):void 0}let{x:r,y:s,z:o}=e.point;if(i===117||o>.04&&o<1.48&&r<2.98&&(r>2.1&&Math.abs(s-$n.y)<1.07||r>1.42&&Math.abs(s-$n.y)<.34))return uc();if(i===77||i===78||e.point.z<.12&&Math.abs(e.point.x-Zn.x)<.31&&Math.abs(e.point.y-Zn.y)<.24)return Ge.food.value===0&&Te(Zn)?ro(Zn):Bt(At===72?0:72);if(i===75||i===76||i===79||i===80||en(e.point.x+2.244,e.point.y+2.05)<.32)return Bt(At===71?70:At===70||i===76?71:70);if(i>=90&&i<=92)return Bt(At===77?1:77);if(i>=93&&i<=96)return e0();if(Me.open&&!Me.tween&&e.point.x>2.62&&Math.abs(e.point.y+1.23)<.82&&e.point.z>.14&&e.point.z<.75)return Bt(At===80||!Te(Me.handle)?79:80);if(i===21)return $i("referee");if(i===20)return $i("poster");if(i===9)return Te(hc)?dc():Bt(6);if(e.point.distanceTo(mf)<.24)return Te(mf)?Qe.toggle():Bt(4);if(i===13)return Sf();if(i===10)return $i("person",Math.floor(e.uv.x*4));(i===19||i===12)&&Bt(1)}var Ke=null,fc=!1;We.onpointerdown=n=>{$t||ke&&He||fe||ie||De||Ke||!Pr||we||Vt.trip.ride||(We.setPointerCapture(n.pointerId),Ke={id:n.pointerId,x:n.clientX,y:n.clientY,yaw:Ft?.inspect?.[3]??rn,pitch:Ft?.inspect?.[4]??bn,moved:!1})};We.onpointermove=n=>{if(fe){We.style.cursor=h0(n)?"pointer":"default";return}if(wn.panel.isConnected&&n.pointerType==="mouse"){We.style.cursor=wn.hover(c0(n))?"pointer":"default";return}if(Ke?.id!==n.pointerId)return;let t=n.clientX-Ke.x,e=n.clientY-Ke.y;if(en(t,e)>5&&(Ke.moved=!0),Ke.moved){Vn();let r=(tr==="camera"?1:-1)*2.7/Fe(540,innerHeight);rn=Ke.yaw+t*r,bn=Ft&&!ke?Ot(Ke.pitch-e*r,-.97,.65):Ot(Ke.pitch-e*r,-1.41,1.36)}};We.onpointerup=n=>{Ke?.id===n.pointerId&&(fc=!Ke.moved,Ke=null)};function h0(n){if(fe?.phase!=="ready")return!1;Tf(n.clientX,n.clientY);let t=us.intersectObject(gn.screen,!1)[0]?.uv;return!!t&&Math.abs(t.x-.5)<=.29&&Math.abs(t.y-.5)<=.25}We.onclick=n=>{if(fe){h0(n)&&qm();return}if(wn.panel.isConnected)return wn.click(c0(n));fc&&Ib(n.clientX,n.clientY),fc=!1};We.onpointercancel=()=>Ke=null;We.onwheel=n=>{$t||Ft||ke&&He||fe||ie||De||we||(Vn(),sr=Ot(sr+n.deltaY*.03,31,96))};function u0(n){if($t||fe||ke||ie||De||!er.hasPointerCapture(n.pointerId))return;let t=er.getBoundingClientRect(),e=t.width/2,i=n.clientX-t.left-e,r=n.clientY-t.top-e,s=Fe(.69*e,en(i,r));Ir=i/s,Lr=r/s,er.lastElementChild.style.transform="translate("+Ir*e*.55+"px,"+Lr*e*.55+"px)"}er.onpointerdown=n=>{$t||fe||ke||ie||De||(er.setPointerCapture(n.pointerId),u0(n))};er.onpointermove=u0;er.onlostpointercapture=()=>{Ir=Lr=0,er.lastElementChild.style.transform=""};window.addEventListener("keydown",n=>{if(fe){!n.repeat&&n.code==="Escape"?df():!n.repeat&&(n.code==="KeyE"||n.code==="Enter")&&(n.preventDefault(),qm());return}if(Ft&&!ke&&!De&&n.code==="Escape"&&!n.repeat&&!Bn.open&&!ta.open)return Ft.inspect?Vn():df();if(!$t){if(ke){!Bn.open&&!n.repeat&&(n.code==="Escape"||n.code==="KeyE")&&_f();return}if(De){n.code==="Escape"&&pc();return}if(ie){if(n.code==="Escape"&&!n.repeat&&!Bn.open&&ie.stand===null){if(ie.computer===wn&&wn.backToMenu())return;wf(performance.now())}return}if(!(we||Bn.open||ta.open||n.altKey||n.ctrlKey||n.metaKey)){if(n.code==="Escape"&&At===111)return Bt(110);if(n.code==="Escape"&&At===Jn)return Bt(0);if(n.code==="Escape"&&(At===85||At===86))return Bt(At===86?85:81);if(n.code==="Escape"&&(At===101||At===102))return Bt(At===102?101:103);if(n.code==="Escape"&&(At===96||At===97))return Bt(At===97?96:24);if(n.code==="Escape"&&(At===105||At===106))return Bt(At===106?105:24);if(n.code==="Escape"&&At===77)return Bt(1);if(n.code==="Escape"&&At===80)return Bt(79);if(n.code==="KeyE"&&!n.repeat){if(!Rr.hidden&&(Pe.hidden||or.copy(gn.center).project(ne).lengthSq()<or.copy($n).project(ne).lengthSq()))return xf();if(!Pe.hidden)return ro(Ji);if(!ae("#vinyl").hidden)return Qe.toggle();if(at)return;if(!gi.hidden)return dc();(!Ft||Ko)&&Sf()}Mn.add(n.code)}}});window.addEventListener("keyup",n=>Mn.delete(n.code));window.onblur=()=>{Mn.clear(),Ke=null,Ir=Lr=0};var Ze,so,oo,ms,ra,ic,ea=!0,Ii=!0,Lb=0,ao=ae("#sound");ae("#vinyl").onclick=Qe.toggle;function Af(){if(!so)return;let n=ea&&at!==5&&at!==7&&!Qe.playing;so.gain.setTargetAtTime(n?1:0,Ze.currentTime,.055),!n||Ze.state!=="running"?(clearInterval(ic),ic=null):ic||(km(),ic=setInterval(km,2800))}function Db(){try{Ze=new AudioContext({latencyHint:"playback"}),so=Ze.createGain(),so.gain.value=0,so.connect(Ze.destination),Ze.onstatechange=Af,ra=$p(Ze),ms=Zp(Ze,"goodbye.mp3",()=>{Ii=!1,sa(),ls("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0434\u0438\u043D\u0430\u043C\u0438\u043A \u0435\u0449\u0451 \u0440\u0430\u0437.")})}catch{ao.hidden=!0}}function f0(){return oo||(oo=Mp(Ze,[{src:"handprint.mp3?v=25",trimDb:-2.8},{src:"people-in-san-jose.mp3?v=25",trimDb:0}],()=>{Ii=!1,sa(),ls("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0434\u0438\u043D\u0430\u043C\u0438\u043A \u0435\u0449\u0451 \u0440\u0430\u0437.")})),oo}function sa(){let n=at===5,t=n?Ii:ea;if(ao.setAttribute("aria-pressed",t),!!Ze&&(t&&Ze.state!=="running"&&Ze.resume(),Af(),n)){let e=Vt.trip.sound;t||ra?.stop(),t&&e==="maze"?f0().start():oo?.stop(e!=="maze"),t&&e==="goodbye"?ms.play():ms.stop(e!=="goodbye")}}function Ub(n){!Ze||ao.contains(n.target)||((at===5?Ii:ea)&&Ze.state!=="running"&&Ze.resume(),at===5&&oo?.gesture())}for(let n of["pointerdown","pointerup","touchend","keydown","click"])window.addEventListener(n,Ub,{passive:!0});Qe.onchange=()=>{Af(),Ae=!0};function km(){if(at===5)return;[[43,55,58,62,65],[39,55,58,62,67],[46,53,57,62,65],[41,53,57,60,67]][Lb++%4].forEach((t,e)=>{let i=Ze.currentTime+.067*e,r=Ze.createOscillator(),s=Ze.createGain();r.frequency.value=440*2**((t-69)/12),s.gain.setValueAtTime(0,i),s.gain.linearRampToValueAtTime(.052,i+.08),s.gain.exponentialRampToValueAtTime(1e-4,i+4.4),r.connect(s).connect(so),r.start(i),r.stop(i+4.5)})}ao.onclick=()=>{at===5?(Ii=!Ii,ls("")):ea=!ea,sa()};async function Ei(n){let t=await fetch(n);if(!t.ok)throw Error("Missing geometry");let e=await t.arrayBuffer();return ae("#wait progress").value++,new Uint8Array(e)}async function Nb(){Rn=new nl({canvas:We,antialias:!0,alpha:!1});let n=new No,t=()=>ae("#wait progress").value++,[,e,i,r,s,o,a,l,c,u,h,...f]=await Promise.all([Cm(Jo).then(t),Ei("room.bin?v=51"),Ei("valera.bin?v=57"),Ei("damir.bin?v=58"),Ei("slava.bin?v=35"),Ei("sergey.bin?v=23"),Ei("backrooms.bin?v=48"),Ei("kirill.bin?v=35"),Ei("cat.bin?v=38"),Ei("lift.bin?v=39"),Ei("runner.bin?v=44"),...rc.map(async m=>{let M=Jo(m),v=await n.loadAsync(M.endsWith(".webp")?M+"?v=29":M);return(m==="wood.jpg"||m.endsWith(".webp"))&&(v.wrapS=v.wrapT=Xr),v.anisotropy=xi(4,Rn.capabilities.getMaxAnisotropy()),t(),v})]),d=ds.searchParams.get("view");Ge=mm(ns(c),d==="bowl"),[e,i,r,s,o,a,l].forEach((m,M)=>{let v=f.slice();M!==5&&(v[1]=f[rc.indexOf(db[M]+".jpg")]),dn.push(gb(ns(m),v,M))}),Pr=dn[0],dn.forEach((m,M)=>{M!==5&&(m.userData.rug=cm(m))}),gn=om(Rn,Ge.mesh),Pr.add(gn.group),Pi=Kp(ns(h),dn[5]),Vt=Tp(JSON.parse(new TextDecoder().decode(ns(u))),Ge.makeGiant(),f[9],f[rc.indexOf("pile.webp")]),dn.push(new Xe),ir.add(Ge.mesh,Vt.car,Vt.giant,dn[7],Ri.root);let g={...oc,cat:[0,Jn],tree:[0,70],ornaments:[0,71],bowl:[0,72],knife:[0,77],shelves:[0,78],glasses:[0,79],portraits:[0,2],"kirill-portrait":[0,64],window:[0,3],"kirill-door":[2,58],"kirill-return":[6,59],"kirill-table":[6,61],accord:[6,73],"accord-rear":[6,74],opener:[3,75],"kirill-poster":[6,62],"kirill-ac":[6,63],"kirill-bed":[6,65],"kirill-carving":[6,67],"kirill-posters":[6,68],"kirill-zenit":[6,69],referee:[0,5],phone:[0,100],"football-pc":[0,98],standings:[0,98],book:[0,6],vinyl:[0,7],door:[0,8],posters:[1,13],"valera-meme":[1,81],"damir-door":[1,14],cupboard:[2,18],echpochmak:[2,19],"damir-posters":[2,20],"damir-window":[2,21],"damir-table":[2,22],"damir-clubs":[2,24],kaka:[2,96],"kaka-face":[2,97],scaletta:[2,105],"scaletta-face":[2,106],"slava-door":[2,25],"slava-return":[3,27],"slava-table":[3,29],"slava-vinyl":[3,30],"slava-posters":[3,31],"slava-window":[3,32],buuzy:[3,33],croutons:[3,34],"sergey-door":[3,35],"sergey-return":[4,37],"sergey-table":[4,39],"sergey-posters":[4,40],"sergey-window":[4,41],"sergey-pc":[4,42],apple:[4,44],paulaner:[4,45],guinness:[4,46],"sergey-portrait":[4,47],"sergey-vinyl":[4,48],jersey:[4,49],"sergey-map":[4,50],"sergey-wall":[4,51],backrooms:[5,52],pipe:[5,107],meadow:[7,108],house:[7,109],dog:[7,110],"dog-face":[7,111],"backrooms-return":[5,53],"backrooms-hall":[5,54],"backrooms-side":[5,55],"backrooms-lift":[5,82],"backrooms-window":[5,87],"backrooms-city":[5,88],"backrooms-bend":[5,89],"echo-friends":[5,90],"echo-valera":[5,91],"echo-damir":[5,92],"echo-slava":[5,93],"echo-sergey":[5,94],"echo-kirill":[5,95],numbered:[5,83],white:[5,84],madara:[1,85],"madara-face":[1,86],hashirama:[1,101],"hashirama-face":[1,102],"hashirama-sofa":[1,103],turtles:[1,104]},[x,p]=Object.hasOwn(g,d)?g[d]:oc.friends;Db(),x===7&&await yf(),(p===83||p===84)&&(Vt.trip.upper=!0,Vt.trip.open=1,Vt.trip.exited=p===84,p===84&&(Vt.trip.wave=9,Vt.trip.outside=!0,Vt.trip.encounter=1.5),ms?.prepare(),ze(Pn(p))),ar(x),p===79&&(Me.open=!0,i0(1)),At=p,zm(),ne.position.set(xt,Ct,tn),p===Jn&&Ge.update(0,ne,!0),x===7&&nn.update(0,xt,Ct),window.addEventListener("resize",zm),bf(),ae("#wait").remove(),d==="standings"&&uc(),d==="book"&&ds.searchParams.has("page")&&dc(Number(ds.searchParams.get("page"))),requestAnimationFrame(o0)}Nb().catch(n=>{console.error(n),ae("#wait").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443 WebGL 2."});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
