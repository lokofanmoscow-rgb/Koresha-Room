(()=>{var Sd=0,gh=1,wd=2;var _u=1,Td=2,oi=3,Kn=0,ln=1,We=2,Ci=0,Nr=1,Io=2,vh=3,xh=4,Ad=5,Yi=100,Ed=101,Cd=102,Rd=103,Pd=104,Id=200,Ld=201,Ud=202,Dd=203,ul=204,fl=205,Nd=206,Fd=207,Od=208,zd=209,Bd=210,kd=211,Vd=212,Hd=213,Gd=214,dl=0,pl=1,ml=2,Br=3,gl=4,vl=5,xl=6,_l=7,yu=0,Wd=1,Xd=2,Ri=0,qd=1,Yd=2,Kd=3,Zd=4,$d=5,Jd=6,jd=7;var Mu=300,kr=301,Vr=302,yl=303,Ml=304,na=306,Ms=1e3,$i=1001,bl=1002,an=1003,Qd=1004;var js=1005;var mn=1006,Ua=1007;var Ji=1008;var ci=1009,bu=1010,Su=1011,bs=1012,Ec=1013,ji=1014,qn=1015,Is=1016,Cc=1017,Rc=1018,Hr=1020,wu=35902,Tu=1021,Au=1022,Ln=1023,Eu=1024,Cu=1025,Fr=1026,Gr=1027,Pc=1028,Ic=1029,Ru=1030,Lc=1031;var Uc=1033,To=33776,Ao=33777,Eo=33778,Co=33779,Sl=35840,wl=35841,Tl=35842,Al=35843,El=36196,Cl=37492,Rl=37496,Pl=37808,Il=37809,Ll=37810,Ul=37811,Dl=37812,Nl=37813,Fl=37814,Ol=37815,zl=37816,Bl=37817,kl=37818,Vl=37819,Hl=37820,Gl=37821,Ro=36492,Wl=36494,Xl=36495,Pu=36283,ql=36284,Yl=36285,Kl=36286;var Lo=2300,Zl=2301,Da=2302,_h=2400,yh=2401,Mh=2402;var tp=3200,ep=3201;var np=0,ip=1,Ei="",Wn="srgb",Li="srgb-linear",Dc="display-p3",ia="display-p3-linear",Uo="linear",de="srgb",Do="rec709",No="p3";var xr=7680;var bh=519,rp=512,sp=513,op=514,Iu=515,ap=516,lp=517,cp=518,hp=519,Sh=35044,Lu=35048;var wh="300 es",li=2e3,Fo=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,xs=Math.PI/180,Ss=180/Math.PI;function Zr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function Nc(i,t){return(i%t+t)%t}function up(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function fp(i,t,e){return i!==t?(e-i)/(t-i):0}function _s(i,t,e){return(1-e)*i+e*t}function dp(i,t,e,n){return _s(i,t,1-Math.exp(-e*n))}function pp(i,t=1){return t-Math.abs(Nc(i,t*2)-t)}function mp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xp(i,t){return i+Math.random()*(t-i)}function _p(i){return i*(.5-Math.random())}function yp(i){i!==void 0&&(Th=i);let t=Th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mp(i){return i*xs}function bp(i){return i*Ss}function Sp(i){return(i&i-1)===0&&i!==0}function wp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ap(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ur(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vn={DEG2RAD:xs,RAD2DEG:Ss,generateUUID:Zr,clamp:ze,euclideanModulo:Nc,mapLinear:up,inverseLerp:fp,lerp:_s,damp:dp,pingpong:pp,smoothstep:mp,smootherstep:gp,randInt:vp,randFloat:xp,randFloatSpread:_p,seededRandom:yp,degToRad:Mp,radToDeg:bp,isPowerOfTwo:Sp,ceilPowerOfTwo:wp,floorPowerOfTwo:Tp,setQuaternionFromProperEuler:Ap,normalize:$e,denormalize:Ur},$t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=r[0],m=r[3],p=r[6],w=r[1],b=r[4],T=r[7],D=r[2],A=r[5],E=r[8];return s[0]=o*_+a*w+l*D,s[3]=o*m+a*b+l*A,s[6]=o*p+a*T+l*E,s[1]=c*_+h*w+u*D,s[4]=c*m+h*b+u*A,s[7]=c*p+h*T+u*E,s[2]=f*_+d*w+g*D,s[5]=f*m+d*b+g*A,s[8]=f*p+d*T+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(r*c-h*n)*_,t[2]=(a*n-r*o)*_,t[3]=f*_,t[4]=(h*e-r*l)*_,t[5]=(r*s-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Na.makeScale(t,e)),this}rotate(t){return this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Na=new Kt;function Uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ep(){let i=ws("canvas");return i.style.display="block",i}var Ah={};function Po(i){i in Ah||(Ah[i]=!0,console.warn(i))}function Cp(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Rp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Eh=new Kt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ch=new Kt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),hs={[Li]:{transfer:Uo,primaries:Do,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Wn]:{transfer:de,primaries:Do,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ia]:{transfer:Uo,primaries:No,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Ch),fromReference:i=>i.applyMatrix3(Eh)},[Dc]:{transfer:de,primaries:No,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ch),fromReference:i=>i.applyMatrix3(Eh).convertLinearToSRGB()}},Ip=new Set([Li,ia]),le={enabled:!0,_workingColorSpace:Li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ip.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=hs[t].toReference,r=hs[e].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return hs[i].primaries},getTransfer:function(i){return i===Ei?Uo:hs[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(hs[t].luminanceCoefficients)}};function Or(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,$l=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_r===void 0&&(_r=ws("canvas")),_r.width=t.width,_r.height=t.height;let n=_r.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_r}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Or(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Or(e[n]/255)*255):e[n]=Or(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,Oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Zr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Oa(r[o].image)):s.push(Oa(r[o]))}else s=Oa(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Up=0,Qe=class i extends Pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$i,r=$i,s=mn,o=Ji,a=Ln,l=ci,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Zr(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Mu;Qe.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,T=(d+1)/2,D=(p+1)/2,A=(h+f)/4,E=(u+_)/4,I=(g+m)/4;return b>T&&b>D?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=A/n,s=E/n):T>D?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=A/r,s=I/r):D<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),n=E/s,r=I/s),this.set(n,r,s,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Pi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Qe(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Jl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zo=class extends Qe{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends Qe{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let D=Math.sqrt(b),A=Math.atan2(D,p*w);m=Math.sin(m*A)/D,a=Math.sin(a*A)/D}let T=a*w;if(l=l*m+f*T,c=c*m+d*T,h=h*m+g*T,u=u*m+_*T,m===1-a){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return za.copy(this).projectOnVector(t),this.sub(za)}reflect(t){return this.sub(za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},za=new R,Rh=new Ii,Dn=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(s,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),to.subVectors(this.max,us),yr.subVectors(t.a,us),Mr.subVectors(t.b,us),br.subVectors(t.c,us),Mi.subVectors(Mr,yr),bi.subVectors(br,Mr),ki.subVectors(yr,br);let e=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-ki.z,ki.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,ki.z,0,-ki.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-ki.y,ki.x,0];return!Ba(e,yr,Mr,br,to)||(e=[1,0,0,0,1,0,0,0,1],!Ba(e,yr,Mr,br,to))?!1:(eo.crossVectors(Mi,bi),e=[eo.x,eo.y,eo.z],Ba(e,yr,Mr,br,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ei=[new R,new R,new R,new R,new R,new R,new R,new R],Rn=new R,Qs=new Dn,yr=new R,Mr=new R,br=new R,Mi=new R,bi=new R,ki=new R,us=new R,to=new R,eo=new R,Vi=new R;function Ba(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Vi.fromArray(i,s);let a=r.x*Math.abs(Vi.x)+r.y*Math.abs(Vi.y)+r.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Dp=new Dn,fs=new R,ka=new R,gn=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);let e=fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(fs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(ka)),this.expandByPoint(fs.copy(t.center).sub(ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new R,Va=new R,no=new R,Si=new R,Ha=new R,io=new R,Ga=new R,Ts=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Va.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(Va);let s=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=Si.dot(this.direction),l=-Si.dot(no),c=Si.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Va).addScaledVector(no,f),d}intersectSphere(t,e){ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,r,s){Ha.subVectors(e,t),io.subVectors(n,t),Ga.crossVectors(Ha,io);let o=this.direction.dot(Ga),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);let l=a*this.direction.dot(io.crossVectors(Si,io));if(l<0)return null;let c=a*this.direction.dot(Ha.cross(Si));if(c<0||l+c>o)return null;let h=-a*Si.dot(Ga);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class i{constructor(t,e,n,r,s,o,a,l,c,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,n,r,s,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Sr.setFromMatrixColumn(t,0).length(),s=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Fp)}lookAt(t,e,n){let r=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),wi.crossVectors(n,dn),wi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),wi.crossVectors(n,dn)),wi.normalize(),ro.crossVectors(dn,wi),r[0]=wi.x,r[4]=ro.x,r[8]=dn.x,r[1]=wi.y,r[5]=ro.y,r[9]=dn.y,r[2]=wi.z,r[6]=ro.z,r[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],b=n[7],T=n[11],D=n[15],A=r[0],E=r[4],I=r[8],F=r[12],v=r[1],y=r[5],O=r[9],B=r[13],k=r[2],Z=r[6],z=r[10],X=r[14],V=r[3],j=r[7],nt=r[11],it=r[15];return s[0]=o*A+a*v+l*k+c*V,s[4]=o*E+a*y+l*Z+c*j,s[8]=o*I+a*O+l*z+c*nt,s[12]=o*F+a*B+l*X+c*it,s[1]=h*A+u*v+f*k+d*V,s[5]=h*E+u*y+f*Z+d*j,s[9]=h*I+u*O+f*z+d*nt,s[13]=h*F+u*B+f*X+d*it,s[2]=g*A+_*v+m*k+p*V,s[6]=g*E+_*y+m*Z+p*j,s[10]=g*I+_*O+m*z+p*nt,s[14]=g*F+_*B+m*X+p*it,s[3]=w*A+b*v+T*k+D*V,s[7]=w*E+b*y+T*Z+D*j,s[11]=w*I+b*O+T*z+D*nt,s[15]=w*F+b*B+T*X+D*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*d-n*l*d)+_*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-r*a*h-e*l*u+e*a*f+r*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,b=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,T=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,D=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,A=e*w+n*b+r*T+s*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=w*E,t[1]=(_*f*s-u*m*s-_*r*d+n*m*d+u*r*p-n*f*p)*E,t[2]=(a*m*s-_*l*s+_*r*c-n*m*c-a*r*p+n*l*p)*E,t[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*d-n*l*d)*E,t[4]=b*E,t[5]=(h*m*s-g*f*s+g*r*d-e*m*d-h*r*p+e*f*p)*E,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*E,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*d+e*l*d)*E,t[8]=T*E,t[9]=(g*u*s-h*_*s-g*n*d+e*_*d+h*n*p-e*u*p)*E,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*E,t[12]=D*E,t[13]=(h*_*r-g*u*r+g*n*f-e*_*f-h*n*m+e*u*m)*E,t[14]=(g*a*r-o*_*r-g*n*l+e*_*l+o*n*m-e*a*m)*E,t[15]=(o*u*r-h*a*r+h*n*l-e*u*l-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,_=o*h,m=o*u,p=a*u,w=l*c,b=l*h,T=l*u,D=n.x,A=n.y,E=n.z;return r[0]=(1-(_+p))*D,r[1]=(d+T)*D,r[2]=(g-b)*D,r[3]=0,r[4]=(d-T)*A,r[5]=(1-(f+p))*A,r[6]=(m+w)*A,r[7]=0,r[8]=(g+b)*E,r[9]=(m-w)*E,r[10]=(1-(f+_))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Sr.set(r[0],r[1],r[2]).length(),o=Sr.set(r[4],r[5],r[6]).length(),a=Sr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Pn.copy(this);let c=1/s,h=1/o,u=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=li){let l=this.elements,c=2*s/(e-t),h=2*s/(n-r),u=(e+t)/(e-t),f=(n+r)/(n-r),d,g;if(a===li)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Fo)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=li){let l=this.elements,c=1/(e-t),h=1/(n-r),u=1/(o-s),f=(e+t)*c,d=(n+r)*h,g,_;if(a===li)g=(o+s)*u,_=-2*u;else if(a===Fo)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Sr=new R,Pn=new jt,Np=new R(0,0,0),Fp=new R(1,1,1),wi=new R,ro=new R,dn=new R,Ph=new jt,Ih=new Ii,Nn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,Lh=new R,wr=new Ii,ii=new jt,so=new R,ds=new R,zp=new R,Bp=new Ii,Uh=new R(1,0,0),Dh=new R(0,1,0),Nh=new R(0,0,1),Fh={type:"added"},kp={type:"removed"},Tr={type:"childadded",child:null},Wa={type:"childremoved",child:null},Sn=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new Nn,n=new Ii,r=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new jt},normalMatrix:{value:new Kt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Uh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,e){return Lh.copy(t).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(ds,so,this.up):ii.lookAt(so,ds,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(ii),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kp),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Sn.DEFAULT_UP=new R(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new R,ri=new R,Xa=new R,si=new R,Ar=new R,Er=new R,Oh=new R,qa=new R,Ya=new R,Ka=new R,Za=new ye,$a=new ye,Ja=new ye,Ki=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),In.subVectors(t,e),r.cross(In);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){In.subVectors(r,e),ri.subVectors(n,e),Xa.subVectors(t,e);let o=In.dot(In),a=In.dot(ri),l=In.dot(Xa),c=ri.dot(ri),h=ri.dot(Xa),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Za.setScalar(0),$a.setScalar(0),Ja.setScalar(0),Za.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,n),Ja.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Za,s.x),o.addScaledVector($a,s.y),o.addScaledVector(Ja,s.z),o}static isFrontFacing(t,e,n,r){return In.subVectors(n,e),ri.subVectors(t,e),In.cross(ri).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),In.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Ar.subVectors(r,n),Er.subVectors(s,n),qa.subVectors(t,n);let l=Ar.dot(qa),c=Er.dot(qa);if(l<=0&&c<=0)return e.copy(n);Ya.subVectors(t,r);let h=Ar.dot(Ya),u=Er.dot(Ya);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ar,o);Ka.subVectors(t,s);let d=Ar.dot(Ka),g=Er.dot(Ka);if(g>=0&&d<=g)return e.copy(s);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Er,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Oh.subVectors(s,r),a=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(Oh,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Ar,o).addScaledVector(Er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},oo={h:0,s:0,l:0};function ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=le.workingColorSpace){if(t=Nc(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ja(o,s,t+1/3),this.g=ja(o,s,t),this.b=ja(o,s,t-1/3)}return le.toWorkingColorSpace(this,r),this}setStyle(t,e=Wn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){let n=Du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}copyLinearToSRGB(t){return this.r=Fa(t.r),this.g=Fa(t.g),this.b=Fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return le.fromWorkingColorSpace(Ge.copy(this),t),Math.round(ze(Ge.r*255,0,255))*65536+Math.round(ze(Ge.g*255,0,255))*256+Math.round(ze(Ge.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,r=Ge.g,s=Ge.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Wn){le.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,r=Ge.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(oo);let n=_s(Ti.h,oo.h,e),r=_s(Ti.s,oo.s,e),s=_s(Ti.l,oo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new te;te.NAMES=Du;var Vp=0,Qi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=Nr,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=fl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Nr&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ul&&(n.blendSrc=this.blendSrc),this.blendDst!==fl&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Wr=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new R,ao=new $t,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ur(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),r=$e(r,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sh&&(t.usage=this.usage),t}},Bo=class extends Me{constructor(t,e,n){super(new Int8Array(t),e,n)}},Es=class extends Me{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var ko=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vo=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hp=0,bn=new jt,Qa=new Sn,Cr=new R,pn=new Dn,ps=new Dn,Le=new R,Ee=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uu(t)?Vo:ko)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=[];for(let n=0,r=t.length;n<r;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(pn.min,ps.min),pn.expandByPoint(Le),Le.addVectors(pn.max,ps.max),pn.expandByPoint(Le)):(pn.expandByPoint(ps.min),pn.expandByPoint(ps.max))}pn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Le.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Le));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(t,c),Le.add(Cr)),r=Math.max(r,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new R,l[I]=new R;let c=new R,h=new R,u=new R,f=new $t,d=new $t,g=new $t,_=new R,m=new R;function p(I,F,v){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,v),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,F),g.fromBufferAttribute(s,v),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let y=1/(d.x*g.y-g.x*d.y);isFinite(y)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(y),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(y),a[I].add(_),a[F].add(_),a[v].add(_),l[I].add(m),l[F].add(m),l[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,F=w.length;I<F;++I){let v=w[I],y=v.start,O=v.count;for(let B=y,k=y+O;B<k;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new R,T=new R,D=new R,A=new R;function E(I){D.fromBufferAttribute(r,I),A.copy(D);let F=a[I];b.copy(F),b.sub(D.multiplyScalar(D.dot(F))).normalize(),T.crossVectors(A,F);let y=T.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,y)}for(let I=0,F=w.length;I<F;++I){let v=w[I],y=v.start,O=v.count;for(let B=y,k=y+O;B<k;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Me(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zh=new jt,Hi=new Ts,lo=new gn,Bh=new R,co=new R,ho=new R,uo=new R,tl=new R,fo=new R,kh=new R,po=new R,me=class extends Sn{constructor(t=new Ee,e=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(tl.fromBufferAttribute(u,t),o?fo.addScaledVector(tl,h):fo.addScaledVector(tl.sub(e),h))}e.add(fo)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),Hi.copy(t.ray).recast(t.near),!(lo.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(lo,Bh)===null||Hi.origin.distanceToSquared(Bh)>(t.far-t.near)**2))&&(zh.copy(s).invert(),Hi.copy(t.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let T=w,D=b;T<D;T+=3){let A=a.getX(T),E=a.getX(T+1),I=a.getX(T+2);r=mo(this,p,t,n,c,h,u,A,E,I),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let w=a.getX(m),b=a.getX(m+1),T=a.getX(m+2);r=mo(this,o,t,n,c,h,u,w,b,T),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let T=w,D=b;T<D;T+=3){let A=T,E=T+1,I=T+2;r=mo(this,p,t,n,c,h,u,A,E,I),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let w=m,b=m+1,T=m+2;r=mo(this,o,t,n,c,h,u,w,b,T),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Gp(i,t,e,n,r,s,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===Kn,a),l===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,co),i.getVertexPosition(l,ho),i.getVertexPosition(c,uo);let h=Gp(i,t,e,n,co,ho,uo,kh);if(h){let u=new R;Ki.getBarycoord(kh,co,ho,uo,u),r&&(h.uv=Ki.getInterpolatedAttribute(r,a,l,c,u,new $t)),s&&(h.uv1=Ki.getInterpolatedAttribute(s,a,l,c,u,new $t)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new R,materialIndex:0};Ki.getNormal(co,ho,uo,f.normal),h.face=f,h.barycoord=u}return h}var Cs=class i extends Ee{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2));function g(_,m,p,w,b,T,D,A,E,I,F){let v=T/E,y=D/I,O=T/2,B=D/2,k=A/2,Z=E+1,z=I+1,X=0,V=0,j=new R;for(let nt=0;nt<z;nt++){let it=nt*y-B;for(let Vt=0;Vt<Z;Vt++){let Gt=Vt*v-O;j[_]=Gt*w,j[m]=it*b,j[p]=k,c.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[p]=A>0?1:-1,h.push(j.x,j.y,j.z),u.push(Vt/E),u.push(1-nt/I),X+=1}}for(let nt=0;nt<I;nt++)for(let it=0;it<E;it++){let Vt=f+it+Z*nt,Gt=f+it+Z*(nt+1),Y=f+(it+1)+Z*(nt+1),Q=f+(it+1)+Z*nt;l.push(Vt,Gt,Q),l.push(Gt,Y,Q),V+=6}a.addGroup(d,V,F),d+=V,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=Xr(i[e]);for(let r in n)t[r]=n[r]}return t}function Wp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Xp={clone:Xr,merge:Je},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=Wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ho=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new R,Vh=new $t,Hh=new $t,je=class extends Ho{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Vh,Hh),e.subVectors(Hh,Vh)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rr=-90,Pr=1,Ql=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new je(Rr,Pr,t,e);r.layers=this.layers,this.add(r);let s=new je(Rr,Pr,t,e);s.layers=this.layers,this.add(s);let o=new je(Rr,Pr,t,e);o.layers=this.layers,this.add(o);let a=new je(Rr,Pr,t,e);a.layers=this.layers,this.add(a);let l=new je(Rr,Pr,t,e);l.layers=this.layers,this.add(l);let c=new je(Rr,Pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Go=class extends Qe{constructor(t,e,n,r,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:kr,super(t,e,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tc=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Go(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cs(5,5,5),s=new be({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ci});s.uniforms.tEquirect.value=e;let o=new me(r,s),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=mn),new Ql(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},el=new R,Kp=new R,Zp=new Kt,ai=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=el.subVectors(n,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(el),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zp.getNormalMatrix(t),r=this.coplanarPoint(el).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new gn,go=new R,qr=class{constructor(t=new ai,e=new ai,n=new ai,r=new ai,s=new ai,o=new ai){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li){let n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],d=r[8],g=r[9],_=r[10],m=r[11],p=r[12],w=r[13],b=r[14],T=r[15];if(n[0].setComponents(l-s,f-c,m-d,T-p).normalize(),n[1].setComponents(l+s,f+c,m+d,T+p).normalize(),n[2].setComponents(l+o,f+h,m+g,T+w).normalize(),n[3].setComponents(l-o,f-h,m-g,T-w).normalize(),n[4].setComponents(l-a,f-u,m-_,T-b).normalize(),e===li)n[5].setComponents(l+a,f+u,m+_,T+b).normalize();else if(e===Fo)n[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(go.x=r.normal.x>0?t.max.x:t.min.x,go.y=r.normal.y>0?t.max.y:t.min.y,go.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fu(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function $p(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Wo=class i extends Ee{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let w=p*f-o;for(let b=0;b<c;b++){let T=b*u-s;g.push(T,-w,0),_.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let b=w+c*p,T=w+c*(p+1),D=w+1+c*(p+1),A=w+1+c*p;d.push(b,T,A),d.push(T,D,A)}this.setIndex(d),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,Mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`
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
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,Zm=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Sg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Jp,alphahash_pars_fragment:jp,alphamap_fragment:Qp,alphamap_pars_fragment:tm,alphatest_fragment:em,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:rm,batching_pars_vertex:sm,batching_vertex:om,begin_vertex:am,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:hm,bumpmap_pars_fragment:um,clipping_planes_fragment:fm,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:vm,color_pars_vertex:xm,color_vertex:_m,common:ym,cube_uv_reflection_fragment:Mm,defaultnormal_vertex:bm,displacementmap_pars_vertex:Sm,displacementmap_vertex:wm,emissivemap_fragment:Tm,emissivemap_pars_fragment:Am,colorspace_fragment:Em,colorspace_pars_fragment:Cm,envmap_fragment:Rm,envmap_common_pars_fragment:Pm,envmap_pars_fragment:Im,envmap_pars_vertex:Lm,envmap_physical_pars_fragment:Gm,envmap_vertex:Um,fog_vertex:Dm,fog_pars_vertex:Nm,fog_fragment:Fm,fog_pars_fragment:Om,gradientmap_pars_fragment:zm,lightmap_pars_fragment:Bm,lights_lambert_fragment:km,lights_lambert_pars_fragment:Vm,lights_pars_begin:Hm,lights_toon_fragment:Wm,lights_toon_pars_fragment:Xm,lights_phong_fragment:qm,lights_phong_pars_fragment:Ym,lights_physical_fragment:Km,lights_physical_pars_fragment:Zm,lights_fragment_begin:$m,lights_fragment_maps:Jm,lights_fragment_end:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:r0,map_particle_fragment:s0,map_particle_pars_fragment:o0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:l0,morphinstance_vertex:c0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:f0,morphtarget_vertex:d0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:v0,normal_vertex:x0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:S0,opaque_fragment:w0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:E0,dithering_fragment:C0,dithering_pars_fragment:R0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:U0,shadowmap_vertex:D0,shadowmask_pars_fragment:N0,skinbase_vertex:F0,skinning_pars_vertex:O0,skinning_vertex:z0,skinnormal_vertex:B0,specularmap_fragment:k0,specularmap_pars_fragment:V0,tonemapping_fragment:H0,tonemapping_pars_fragment:G0,transmission_fragment:W0,transmission_pars_fragment:X0,uv_pars_fragment:q0,uv_pars_vertex:Y0,uv_vertex:K0,worldpos_vertex:Z0,background_vert:$0,background_frag:J0,backgroundCube_vert:j0,backgroundCube_frag:Q0,cube_vert:tg,cube_frag:eg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:rg,distanceRGBA_frag:sg,equirect_vert:og,equirect_frag:ag,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:fg,meshlambert_frag:dg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:vg,meshphong_vert:xg,meshphong_frag:_g,meshphysical_vert:yg,meshphysical_frag:Mg,meshtoon_vert:bg,meshtoon_frag:Sg,points_vert:wg,points_frag:Tg,shadow_vert:Ag,shadow_frag:Eg,sprite_vert:Cg,sprite_frag:Rg},st={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Xn={basic:{uniforms:Je([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Je([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new te(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Je([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Je([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Je([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new te(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Je([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Je([st.points,st.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Je([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Je([st.common,st.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Je([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Je([st.sprite,st.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Je([st.common,st.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Je([st.lights,st.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Xn.physical={uniforms:Je([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var vo={r:0,b:0,g:0},Wi=new Nn,Pg=new jt;function Ig(i,t,e,n,r,s,o){let a=new te(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function _(w){let b=!1,T=g(w);T===null?p(a,l):T&&T.isColor&&(p(T,1),b=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,b){let T=g(b);T&&(T.isCubeTexture||T.mapping===na)?(h===void 0&&(h=new me(new Cs(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Xr(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Wi.copy(b.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(Wi)),h.material.toneMapped=le.getTransfer(T.colorSpace)!==de,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new me(new Wo(2,2),new be({name:"BackgroundMaterial",uniforms:Xr(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=le.getTransfer(T.colorSpace)!==de,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,b){w.getRGB(vo,Nu(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:_,addToRenderList:m}}function Lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(v,y,O,B,k){let Z=!1,z=u(B,O,y);s!==z&&(s=z,c(s.object)),Z=d(v,B,O,k),Z&&g(v,B,O,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,T(v,y,O,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,y,O){let B=O.wireframe===!0,k=n[v.id];k===void 0&&(k={},n[v.id]=k);let Z=k[y.id];Z===void 0&&(Z={},k[y.id]=Z);let z=Z[B];return z===void 0&&(z=f(l()),Z[B]=z),z}function f(v){let y=[],O=[],B=[];for(let k=0;k<e;k++)y[k]=0,O[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:O,attributeDivisors:B,object:v,attributes:{},index:null}}function d(v,y,O,B){let k=s.attributes,Z=y.attributes,z=0,X=O.getAttributes();for(let V in X)if(X[V].location>=0){let nt=k[V],it=Z[V];if(it===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),nt===void 0||nt.attribute!==it||it&&nt.data!==it.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function g(v,y,O,B){let k={},Z=y.attributes,z=0,X=O.getAttributes();for(let V in X)if(X[V].location>=0){let nt=Z[V];nt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor));let it={};it.attribute=nt,nt&&nt.data&&(it.data=nt.data),k[V]=it,z++}s.attributes=k,s.attributesNum=z,s.index=B}function _(){let v=s.newAttributes;for(let y=0,O=v.length;y<O;y++)v[y]=0}function m(v){p(v,0)}function p(v,y){let O=s.newAttributes,B=s.enabledAttributes,k=s.attributeDivisors;O[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),k[v]!==y&&(i.vertexAttribDivisor(v,y),k[v]=y)}function w(){let v=s.newAttributes,y=s.enabledAttributes;for(let O=0,B=y.length;O<B;O++)y[O]!==v[O]&&(i.disableVertexAttribArray(O),y[O]=0)}function b(v,y,O,B,k,Z,z){z===!0?i.vertexAttribIPointer(v,y,O,k,Z):i.vertexAttribPointer(v,y,O,B,k,Z)}function T(v,y,O,B){_();let k=B.attributes,Z=O.getAttributes(),z=y.defaultAttributeValues;for(let X in Z){let V=Z[X];if(V.location>=0){let j=k[X];if(j===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let nt=j.normalized,it=j.itemSize,Vt=t.get(j);if(Vt===void 0)continue;let Gt=Vt.buffer,Y=Vt.type,Q=Vt.bytesPerElement,mt=Y===i.INT||Y===i.UNSIGNED_INT||j.gpuType===Ec;if(j.isInterleavedBufferAttribute){let lt=j.data,Ut=lt.stride,at=j.offset;if(lt.isInstancedInterleavedBuffer){for(let wt=0;wt<V.locationSize;wt++)p(V.location+wt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let wt=0;wt<V.locationSize;wt++)m(V.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let wt=0;wt<V.locationSize;wt++)b(V.location+wt,it/V.locationSize,Y,nt,Ut*Q,(at+it/V.locationSize*wt)*Q,mt)}else{if(j.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)p(V.location+lt,j.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let lt=0;lt<V.locationSize;lt++)m(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let lt=0;lt<V.locationSize;lt++)b(V.location+lt,it/V.locationSize,Y,nt,it*Q,it/V.locationSize*lt*Q,mt)}}else if(z!==void 0){let nt=z[X];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(V.location,nt);break;case 3:i.vertexAttrib3fv(V.location,nt);break;case 4:i.vertexAttrib4fv(V.location,nt);break;default:i.vertexAttrib1fv(V.location,nt)}}}}w()}function D(){I();for(let v in n){let y=n[v];for(let O in y){let B=y[O];for(let k in B)h(B[k].object),delete B[k];delete y[O]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let y=n[v.id];for(let O in y){let B=y[O];for(let k in B)h(B[k].object),delete B[k];delete y[O]}delete n[v.id]}function E(v){for(let y in n){let O=n[y];if(O[v.id]===void 0)continue;let B=O[v.id];for(let k in B)h(B[k].object),delete B[k];delete O[v.id]}}function I(){F(),o=!0,s!==r&&(s=r,c(s.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:F,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Ug(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<f.length;_++)e.update(g,n,f[_])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Ln&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===Is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ci&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==qn&&!I)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:D,maxSamples:A}}function Ng(i){let t=this,e=null,n=0,r=!1,s=!1,o=new ai,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let w=s?0:n,b=w*4,T=p.clippingState||null;l.value=T,T=h(g,f,b,d);for(let D=0;D!==b;++D)T[D]=e[D];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,T=d;b!==_;++b,T+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Fg(i){let t=new WeakMap;function e(o,a){return a===yl?o.mapping=kr:a===Ml&&(o.mapping=Vr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yl||a===Ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new tc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Rs=class extends Ho{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dr=4,Gh=[.125,.215,.35,.446,.526,.582],Zi=20,nl=new Rs,Wh=new te,il=null,rl=0,sl=0,ol=!1,qi=(1+Math.sqrt(5))/2,Ir=1/qi,Xh=[new R(-qi,Ir,0),new R(qi,Ir,0),new R(-Ir,0,qi),new R(Ir,0,qi),new R(0,qi,-Ir),new R(0,qi,Ir),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){il=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(il,rl,sl),this._renderer.xr.enabled=ol,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===kr||t.mapping===Vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),il=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Is,format:Ln,colorSpace:Li,depthBuffer:!1},r=qh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qh(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(s)),this._blurMaterial=zg(s,t,e)}return r}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,nl)}_sceneToCubeUV(t,e,n,r){let a=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wh),h.toneMapping=Ri,h.autoClear=!1;let d=new Wr({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new me(new Cs,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(Wh),_=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;xo(r,w*b,p>2?b:0,b,b),h.setRenderTarget(r),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===kr||t.mapping===Vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yh());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;xo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,nl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Xh[(r-s-1)%Xh.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new me(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Zi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Zi;m>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let p=[],w=0;for(let E=0;E<Zi;++E){let I=E/_,F=Math.exp(-I*I/2);p.push(F),E===0?w+=F:E<m&&(w+=2*F)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let T=this._sizeLods[r],D=3*T*(r>b-Dr?r-b+Dr:0),A=4*(this._cubeSize-T);xo(e,D,A,3*T,2*T),l.setRenderTarget(e),l.render(u,nl)}};function Og(i){let t=[],e=[],n=[],r=i,s=i-Dr+1+Gh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>i-Dr?l=Gh[o-i+Dr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*d),b=new Float32Array(m*g*d),T=new Float32Array(p*g*d);for(let A=0;A<d;A++){let E=A%3*2/3-1,I=A>2?0:-1,F=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];w.set(F,_*g*A),b.set(f,m*g*A);let v=[A,A,A,A,A,A];T.set(v,p*g*A)}let D=new Ee;D.setAttribute("position",new Me(w,_)),D.setAttribute("uv",new Me(b,m)),D.setAttribute("faceIndex",new Me(T,p)),t.push(D),r>Dr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qh(i,t,e){let n=new Un(i,t,e);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function zg(i,t,e){let n=new Float32Array(Zi),r=new R(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Yh(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Kh(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function Bg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===yl||l===Ml,h=l===kr||l===Vr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Xo(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new Xo(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function kg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Po("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Vg(i,t,e,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let w=d.array;_=d.version;for(let b=0,T=w.length;b<T;b+=3){let D=w[b+0],A=w[b+1],E=w[b+2];f.push(D,A,A,E,E,D)}}else if(g!==void 0){let w=g.array;_=g.version;for(let b=0,T=w.length/3-1;b<T;b+=3){let D=b+0,A=b+1,E=b+2;f.push(D,A,A,E,E,D)}}else return;let m=new(Uu(f)?Vo:ko)(f,1);m.version=_;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Hg(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w];for(let w=0;w<_.length;w++)e.update(p,n,_[w])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Wg(i,t,e){let n=new WeakMap,r=new ye;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let F=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let T=a.attributes.position.count*b,D=1;T>t.maxTextureSize&&(D=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let A=new Float32Array(T*D*4*u),E=new zo(A,T,D,u);E.type=qn,E.needsUpdate=!0;let I=b*4;for(let v=0;v<u;v++){let y=m[v],O=p[v],B=w[v],k=T*D*4*v;for(let Z=0;Z<y.count;Z++){let z=Z*I;d===!0&&(r.fromBufferAttribute(y,Z),A[k+z+0]=r.x,A[k+z+1]=r.y,A[k+z+2]=r.z,A[k+z+3]=0),g===!0&&(r.fromBufferAttribute(O,Z),A[k+z+4]=r.x,A[k+z+5]=r.y,A[k+z+6]=r.z,A[k+z+7]=0),_===!0&&(r.fromBufferAttribute(B,Z),A[k+z+8]=r.x,A[k+z+9]=r.y,A[k+z+10]=r.z,A[k+z+11]=B.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new $t(T,D)},n.set(a,f),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Xg(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var qo=class extends Qe{constructor(t,e,n,r,s,o,a,l,c,h=Fr){if(h!==Fr&&h!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fr&&(n=ji),n===void 0&&h===Gr&&(n=Hr),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ou=new Qe,Zh=new qo(1,1),zu=new zo,Bu=new jl,ku=new Go,$h=[],Jh=[],jh=new Float32Array(16),Qh=new Float32Array(9),tu=new Float32Array(4);function $r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=$h[r];if(s===void 0&&(s=new Float32Array(r),$h[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ra(i,t){let e=Jh[t];e===void 0&&(e=new Int32Array(t),Jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function $g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;tu.set(n),i.uniformMatrix2fv(this.addr,!1,tu),Re(e,n)}}function Jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Qh.set(n),i.uniformMatrix3fv(this.addr,!1,Qh),Re(e,n)}}function jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;jh.set(n),i.uniformMatrix4fv(this.addr,!1,jh),Re(e,n)}}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function av(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Zh.compareFunction=Iu,s=Zh):s=Ou,e.setTexture2D(t||s,r)}function lv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Bu,r)}function cv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||ku,r)}function hv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||zu,r)}function uv(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return Kg;case 35666:return Zg;case 35674:return $g;case 35675:return Jg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return rv;case 36295:return sv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}function fv(i,t){i.uniform1fv(this.addr,t)}function dv(i,t){let e=$r(t,this.size,2);i.uniform2fv(this.addr,e)}function pv(i,t){let e=$r(t,this.size,3);i.uniform3fv(this.addr,e)}function mv(i,t){let e=$r(t,this.size,4);i.uniform4fv(this.addr,e)}function gv(i,t){let e=$r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vv(i,t){let e=$r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xv(i,t){let e=$r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _v(i,t){i.uniform1iv(this.addr,t)}function yv(i,t){i.uniform2iv(this.addr,t)}function Mv(i,t){i.uniform3iv(this.addr,t)}function bv(i,t){i.uniform4iv(this.addr,t)}function Sv(i,t){i.uniform1uiv(this.addr,t)}function wv(i,t){i.uniform2uiv(this.addr,t)}function Tv(i,t){i.uniform3uiv(this.addr,t)}function Av(i,t){i.uniform4uiv(this.addr,t)}function Ev(i,t,e){let n=this.cache,r=t.length,s=ra(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Ou,s[o])}function Cv(i,t,e){let n=this.cache,r=t.length,s=ra(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Bu,s[o])}function Rv(i,t,e){let n=this.cache,r=t.length,s=ra(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||ku,s[o])}function Pv(i,t,e){let n=this.cache,r=t.length,s=ra(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||zu,s[o])}function Iv(i){switch(i){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return vv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return wv;case 36295:return Tv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Pv}}var ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=uv(e.type)}},nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Iv(e.type)}},ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},al=/(\w+)(\])?(\[|\.)?/g;function eu(i,t){i.seq.push(t),i.map[t.id]=t}function Lv(i,t,e){let n=i.name,r=n.length;for(al.lastIndex=0;;){let s=al.exec(n),o=al.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){eu(e,c===void 0?new ec(a,i,t):new nc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ic(a),eu(e,u)),e=u}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Lv(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function nu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Uv=37297,Dv=0;function Nv(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Fv(i){let t=le.getPrimaries(le.workingColorSpace),e=le.getPrimaries(i),n;switch(t===e?n="":t===No&&e===Do?n="LinearDisplayP3ToLinearSRGB":t===Do&&e===No&&(n="LinearSRGBToLinearDisplayP3"),i){case Li:case ia:return[n,"LinearTransferOETF"];case Wn:case Dc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Nv(i.getShaderSource(t),o)}else return r}function Ov(i,t){let e=Fv(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function zv(i,t){let e;switch(t){case qd:e="Linear";break;case Yd:e="Reinhard";break;case Kd:e="Cineon";break;case Zd:e="ACESFilmic";break;case Jd:e="AgX";break;case jd:e="Neutral";break;case $d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _o=new R;function Bv(){le.getLuminanceCoefficients(_o);let i=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function Vv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vs(i){return i!==""}function ru(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function su(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(Gv,Xv)}var Wv=new Map;function Xv(i,t){let e=Yt[t];if(e===void 0){let n=Wv.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rc(e)}var qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(qv,Yv)}function Yv(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function au(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Kv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Td?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function Zv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case kr:case Vr:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $v(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vr&&(t="ENVMAP_MODE_REFRACTION"),t}function Jv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yu:t="ENVMAP_BLENDING_MULTIPLY";break;case Wd:t="ENVMAP_BLENDING_MIX";break;case Xd:t="ENVMAP_BLENDING_ADD";break}return t}function jv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Qv(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Kv(e),c=Zv(e),h=$v(e),u=Jv(e),f=jv(e),d=kv(e),g=Vv(s),_=r.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(m=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?zv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Ov("linearToOutputTexel",e.outputColorSpace),Bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),o=rc(o),o=ru(o,e),o=su(o,e),a=rc(a),a=ru(a,e),a=su(a,e),o=ou(o),a=ou(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+o,T=w+p+a,D=nu(r,r.VERTEX_SHADER,b),A=nu(r,r.FRAGMENT_SHADER,T);r.attachShader(_,D),r.attachShader(_,A),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function E(y){if(i.debug.checkShaderErrors){let O=r.getProgramInfoLog(_).trim(),B=r.getShaderInfoLog(D).trim(),k=r.getShaderInfoLog(A).trim(),Z=!0,z=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,D,A);else{let X=iu(r,D,"vertex"),V=iu(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+O+`
`+X+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||k==="")&&(z=!1);z&&(y.diagnostics={runnable:Z,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:k,prefix:p}})}r.deleteShader(D),r.deleteShader(A),I=new zr(r,_),F=Hv(r,_)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let F;this.getAttributes=function(){return F===void 0&&E(this),F};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,Uv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=A,this}var tx=0,sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oc(t),e.set(t,n)),n}},oc=class{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}};function ex(i,t,e,n,r,s,o){let a=new As,l=new sc,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,d=r.vertexTextures,g=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,y,O,B,k){let Z=B.fog,z=k.geometry,X=v.isMeshStandardMaterial?B.environment:null,V=(v.isMeshStandardMaterial?e:t).get(v.envMap||X),j=V&&V.mapping===na?V.image.height:null,nt=_[v.type];v.precision!==null&&(g=r.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let it=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Vt=it!==void 0?it.length:0,Gt=0;z.morphAttributes.position!==void 0&&(Gt=1),z.morphAttributes.normal!==void 0&&(Gt=2),z.morphAttributes.color!==void 0&&(Gt=3);let Y,Q,mt,lt;if(nt){let on=Xn[nt];Y=on.vertexShader,Q=on.fragmentShader}else Y=v.vertexShader,Q=v.fragmentShader,l.update(v),mt=l.getVertexShaderID(v),lt=l.getFragmentShaderID(v);let Ut=i.getRenderTarget(),at=k.isInstancedMesh===!0,wt=k.isBatchedMesh===!0,Dt=!!v.map,Tt=!!v.matcap,C=!!V,Zt=!!v.aoMap,Pt=!!v.lightMap,It=!!v.bumpMap,yt=!!v.normalMap,Wt=!!v.displacementMap,Rt=!!v.emissiveMap,S=!!v.metalnessMap,x=!!v.roughnessMap,N=v.anisotropy>0,K=v.clearcoat>0,J=v.dispersion>0,q=v.iridescence>0,_t=v.sheen>0,ot=v.transmission>0,dt=N&&!!v.anisotropyMap,Jt=K&&!!v.clearcoatMap,tt=K&&!!v.clearcoatNormalMap,gt=K&&!!v.clearcoatRoughnessMap,Nt=q&&!!v.iridescenceMap,vt=q&&!!v.iridescenceThicknessMap,rt=_t&&!!v.sheenColorMap,Ft=_t&&!!v.sheenRoughnessMap,Ct=!!v.specularMap,se=!!v.specularColorMap,P=!!v.specularIntensityMap,ht=ot&&!!v.transmissionMap,W=ot&&!!v.thicknessMap,$=!!v.gradientMap,ut=!!v.alphaMap,pt=v.alphaTest>0,Qt=!!v.alphaHash,we=!!v.extensions,sn=Ri;v.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(sn=i.toneMapping);let ie={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:Y,fragmentShader:Q,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:wt,batchingColor:wt&&k._colorsTexture!==null,instancing:at,instancingColor:at&&k.instanceColor!==null,instancingMorph:at&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:Li,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:Tt,envMap:C,envMapMode:C&&V.mapping,envMapCubeUVHeight:j,aoMap:Zt,lightMap:Pt,bumpMap:It,normalMap:yt,displacementMap:d&&Wt,emissiveMap:Rt,normalMapObjectSpace:yt&&v.normalMapType===ip,normalMapTangentSpace:yt&&v.normalMapType===np,metalnessMap:S,roughnessMap:x,anisotropy:N,anisotropyMap:dt,clearcoat:K,clearcoatMap:Jt,clearcoatNormalMap:tt,clearcoatRoughnessMap:gt,dispersion:J,iridescence:q,iridescenceMap:Nt,iridescenceThicknessMap:vt,sheen:_t,sheenColorMap:rt,sheenRoughnessMap:Ft,specularMap:Ct,specularColorMap:se,specularIntensityMap:P,transmission:ot,transmissionMap:ht,thicknessMap:W,gradientMap:$,opaque:v.transparent===!1&&v.blending===Nr&&v.alphaToCoverage===!1,alphaMap:ut,alphaTest:pt,alphaHash:Qt,combine:v.combine,mapUv:Dt&&m(v.map.channel),aoMapUv:Zt&&m(v.aoMap.channel),lightMapUv:Pt&&m(v.lightMap.channel),bumpMapUv:It&&m(v.bumpMap.channel),normalMapUv:yt&&m(v.normalMap.channel),displacementMapUv:Wt&&m(v.displacementMap.channel),emissiveMapUv:Rt&&m(v.emissiveMap.channel),metalnessMapUv:S&&m(v.metalnessMap.channel),roughnessMapUv:x&&m(v.roughnessMap.channel),anisotropyMapUv:dt&&m(v.anisotropyMap.channel),clearcoatMapUv:Jt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:tt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&m(v.sheenRoughnessMap.channel),specularMapUv:Ct&&m(v.specularMap.channel),specularColorMapUv:se&&m(v.specularColorMap.channel),specularIntensityMapUv:P&&m(v.specularIntensityMap.channel),transmissionMapUv:ht&&m(v.transmissionMap.channel),thicknessMapUv:W&&m(v.thicknessMap.channel),alphaMapUv:ut&&m(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(yt||N),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!z.attributes.uv&&(Dt||ut),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:Gt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:sn,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===de,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===We,flipSided:v.side===ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:we&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&v.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function w(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)y.push(O),y.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(b(y,v),T(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function b(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function T(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.alphaToCoverage&&a.enable(20),v.push(a.mask)}function D(v){let y=_[v.type],O;if(y){let B=Xn[y];O=Xp.clone(B.uniforms)}else O=v.uniforms;return O}function A(v,y){let O;for(let B=0,k=h.length;B<k;B++){let Z=h[B];if(Z.cacheKey===y){O=Z,++O.usedTimes;break}}return O===void 0&&(O=new Qv(i,y,v,s),h.push(O)),O}function E(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function I(v){l.remove(v)}function F(){l.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:D,acquireProgram:A,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:F}}function nx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cu(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||ix),n.length>1&&n.sort(f||lu),r.length>1&&r.sort(f||lu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function rx(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new cu,i.set(n,[o])):r>=s.length?(o=new cu,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new te};break;case"SpotLight":e={position:new R,direction:new R,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ax=0;function lx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cx(i){let t=new sx,e=ox(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let r=new R,s=new jt,o=new jt;function a(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,w=0,b=0,T=0,D=0,A=0,E=0;c.sort(lx);for(let F=0,v=c.length;F<v;F++){let y=c[F],O=y.color,B=y.intensity,k=y.distance,Z=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=O.r*B,u+=O.g*B,f+=O.b*B;else if(y.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(y.sh.coefficients[z],B);E++}else if(y.isDirectionalLight){let z=t.get(y);if(z.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let X=y.shadow,V=e.get(y);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=y.shadow.matrix,w++}n.directional[d]=z,d++}else if(y.isSpotLight){let z=t.get(y);z.position.setFromMatrixPosition(y.matrixWorld),z.color.copy(O).multiplyScalar(B),z.distance=k,z.coneCos=Math.cos(y.angle),z.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),z.decay=y.decay,n.spot[_]=z;let X=y.shadow;if(y.map&&(n.spotLightMap[D]=y.map,D++,X.updateMatrices(y),y.castShadow&&A++),n.spotLightMatrix[_]=X.matrix,y.castShadow){let V=e.get(y);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=Z,T++}_++}else if(y.isRectAreaLight){let z=t.get(y);z.color.copy(O).multiplyScalar(B),z.halfWidth.set(y.width*.5,0,0),z.halfHeight.set(0,y.height*.5,0),n.rectArea[m]=z,m++}else if(y.isPointLight){let z=t.get(y);if(z.color.copy(y.color).multiplyScalar(y.intensity),z.distance=y.distance,z.decay=y.decay,y.castShadow){let X=y.shadow,V=e.get(y);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=y.shadow.matrix,b++}n.point[g]=z,g++}else if(y.isHemisphereLight){let z=t.get(y);z.skyColor.copy(y.color).multiplyScalar(B),z.groundColor.copy(y.groundColor).multiplyScalar(B),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==T||I.numSpotMaps!==D||I.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=T+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=T,I.numSpotMaps=D,I.numLightProbes=E,n.version=ax++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let b=c[p];if(b.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),u++}else if(b.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let T=n.hemi[_];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function hu(i){let t=new cx(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function hx(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new hu(i),t.set(r,[a])):s>=o.length?(a=new hu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ac=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lc=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`;function dx(i,t,e){let n=new qr,r=new $t,s=new $t,o=new ye,a=new ac({depthPacking:ep}),l=new lc,c={},h=e.maxTextureSize,u={[Kn]:ln,[ln]:Kn,[We]:We},f=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:ux,fragmentShader:fx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new me(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let p=this.type;this.render=function(A,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let F=i.getRenderTarget(),v=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ci),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=p!==oi&&this.type===oi,k=p===oi&&this.type!==oi;for(let Z=0,z=A.length;Z<z;Z++){let X=A[Z],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let j=V.getFrameExtents();if(r.multiply(j),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/j.x),r.x=s.x*j.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/j.y),r.y=s.y*j.y,V.mapSize.y=s.y)),V.map===null||B===!0||k===!0){let it=this.type!==oi?{minFilter:an,magFilter:an}:{};V.map!==null&&V.map.dispose(),V.map=new Un(r.x,r.y,it),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let nt=V.getViewportCount();for(let it=0;it<nt;it++){let Vt=V.getViewport(it);o.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),O.viewport(o),V.updateMatrices(X,it),n=V.getFrustum(),T(E,I,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===oi&&w(V,I),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(F,v,y)};function w(A,E){let I=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Un(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,I,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,I,d,_,null)}function b(A,E,I,F){let v=null,y=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(y!==void 0)v=y;else if(v=I.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let O=v.uuid,B=E.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let Z=k[B];Z===void 0&&(Z=v.clone(),k[B]=Z,E.addEventListener("dispose",D)),v=Z}if(v.visible=E.visible,v.wireframe=E.wireframe,F===oi?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=i.properties.get(v);O.light=I}return v}function T(A,E,I,F,v){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===oi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let B=t.update(A),k=A.material;if(Array.isArray(k)){let Z=B.groups;for(let z=0,X=Z.length;z<X;z++){let V=Z[z],j=k[V.materialIndex];if(j&&j.visible){let nt=b(A,j,F,v);A.onBeforeShadow(i,A,E,I,B,nt,V),i.renderBufferDirect(I,null,B,nt,A,V),A.onAfterShadow(i,A,E,I,B,nt,V)}}}else if(k.visible){let Z=b(A,k,F,v);A.onBeforeShadow(i,A,E,I,B,Z,null),i.renderBufferDirect(I,null,B,Z,A,null),A.onAfterShadow(i,A,E,I,B,Z,null)}}let O=A.children;for(let B=0,k=O.length;B<k;B++)T(O[B],E,I,F,v)}function D(A){A.target.removeEventListener("dispose",D);for(let I in c){let F=c[I],v=A.target.uuid;v in F&&(F[v].dispose(),delete F[v])}}}var px={[dl]:pl,[ml]:xl,[gl]:_l,[Br]:vl,[pl]:dl,[xl]:ml,[_l]:gl,[vl]:Br};function mx(i){function t(){let P=!1,ht=new ye,W=null,$=new ye(0,0,0,0);return{setMask:function(ut){W!==ut&&!P&&(i.colorMask(ut,ut,ut,ut),W=ut)},setLocked:function(ut){P=ut},setClear:function(ut,pt,Qt,we,sn){sn===!0&&(ut*=we,pt*=we,Qt*=we),ht.set(ut,pt,Qt,we),$.equals(ht)===!1&&(i.clearColor(ut,pt,Qt,we),$.copy(ht))},reset:function(){P=!1,W=null,$.set(-1,0,0,0)}}}function e(){let P=!1,ht=!1,W=null,$=null,ut=null;return{setReversed:function(pt){ht=pt},setTest:function(pt){pt?mt(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(pt){W!==pt&&!P&&(i.depthMask(pt),W=pt)},setFunc:function(pt){if(ht&&(pt=px[pt]),$!==pt){switch(pt){case dl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=pt}},setLocked:function(pt){P=pt},setClear:function(pt){ut!==pt&&(i.clearDepth(pt),ut=pt)},reset:function(){P=!1,W=null,$=null,ut=null}}}function n(){let P=!1,ht=null,W=null,$=null,ut=null,pt=null,Qt=null,we=null,sn=null;return{setTest:function(ie){P||(ie?mt(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(ie){ht!==ie&&!P&&(i.stencilMask(ie),ht=ie)},setFunc:function(ie,on,ti){(W!==ie||$!==on||ut!==ti)&&(i.stencilFunc(ie,on,ti),W=ie,$=on,ut=ti)},setOp:function(ie,on,ti){(pt!==ie||Qt!==on||we!==ti)&&(i.stencilOp(ie,on,ti),pt=ie,Qt=on,we=ti)},setLocked:function(ie){P=ie},setClear:function(ie){sn!==ie&&(i.clearStencil(ie),sn=ie)},reset:function(){P=!1,ht=null,W=null,$=null,ut=null,pt=null,Qt=null,we=null,sn=null}}}let r=new t,s=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,m=null,p=null,w=null,b=null,T=null,D=null,A=new te(0,0,0),E=0,I=!1,F=null,v=null,y=null,O=null,B=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,z=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=z>=1):X.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=z>=2);let V=null,j={},nt=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),Vt=new ye().fromArray(nt),Gt=new ye().fromArray(it);function Y(P,ht,W,$){let ut=new Uint8Array(4),pt=i.createTexture();i.bindTexture(P,pt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<W;Qt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(ht+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return pt}let Q={};Q[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),s.setFunc(Br),Pt(!1),It(gh),mt(i.CULL_FACE),C(Ci);function mt(P){c[P]!==!0&&(i.enable(P),c[P]=!0)}function lt(P){c[P]!==!1&&(i.disable(P),c[P]=!1)}function Ut(P,ht){return h[P]!==ht?(i.bindFramebuffer(P,ht),h[P]=ht,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ht),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function at(P,ht){let W=f,$=!1;if(P){W=u.get(ht),W===void 0&&(W=[],u.set(ht,W));let ut=P.textures;if(W.length!==ut.length||W[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Qt=ut.length;pt<Qt;pt++)W[pt]=i.COLOR_ATTACHMENT0+pt;W.length=ut.length,$=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,$=!0);$&&i.drawBuffers(W)}function wt(P){return d!==P?(i.useProgram(P),d=P,!0):!1}let Dt={[Yi]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Cd]:i.FUNC_REVERSE_SUBTRACT};Dt[Rd]=i.MIN,Dt[Pd]=i.MAX;let Tt={[Id]:i.ZERO,[Ld]:i.ONE,[Ud]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[Bd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[fl]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Fd]:i.ONE_MINUS_DST_ALPHA,[kd]:i.CONSTANT_COLOR,[Vd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function C(P,ht,W,$,ut,pt,Qt,we,sn,ie){if(P===Ci){g===!0&&(lt(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),P!==Ad){if(P!==_||ie!==I){if((m!==Yi||b!==Yi)&&(i.blendEquation(i.FUNC_ADD),m=Yi,b=Yi),ie)switch(P){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Io:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Io:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}p=null,w=null,T=null,D=null,A.set(0,0,0),E=0,_=P,I=ie}return}ut=ut||ht,pt=pt||W,Qt=Qt||$,(ht!==m||ut!==b)&&(i.blendEquationSeparate(Dt[ht],Dt[ut]),m=ht,b=ut),(W!==p||$!==w||pt!==T||Qt!==D)&&(i.blendFuncSeparate(Tt[W],Tt[$],Tt[pt],Tt[Qt]),p=W,w=$,T=pt,D=Qt),(we.equals(A)===!1||sn!==E)&&(i.blendColor(we.r,we.g,we.b,sn),A.copy(we),E=sn),_=P,I=!1}function Zt(P,ht){P.side===We?lt(i.CULL_FACE):mt(i.CULL_FACE);let W=P.side===ln;ht&&(W=!W),Pt(W),P.blending===Nr&&P.transparent===!1?C(Ci):C(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),s.setFunc(P.depthFunc),s.setTest(P.depthTest),s.setMask(P.depthWrite),r.setMask(P.colorWrite);let $=P.stencilWrite;o.setTest($),$&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Wt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(P){F!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),F=P)}function It(P){P!==Sd?(mt(i.CULL_FACE),P!==v&&(P===gh?i.cullFace(i.BACK):P===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),v=P}function yt(P){P!==y&&(Z&&i.lineWidth(P),y=P)}function Wt(P,ht,W){P?(mt(i.POLYGON_OFFSET_FILL),(O!==ht||B!==W)&&(i.polygonOffset(ht,W),O=ht,B=W)):lt(i.POLYGON_OFFSET_FILL)}function Rt(P){P?mt(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function S(P){P===void 0&&(P=i.TEXTURE0+k-1),V!==P&&(i.activeTexture(P),V=P)}function x(P,ht,W){W===void 0&&(V===null?W=i.TEXTURE0+k-1:W=V);let $=j[W];$===void 0&&($={type:void 0,texture:void 0},j[W]=$),($.type!==P||$.texture!==ht)&&(V!==W&&(i.activeTexture(W),V=W),i.bindTexture(P,ht||Q[P]),$.type=P,$.texture=ht)}function N(){let P=j[V];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function vt(P){Vt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Vt.copy(P))}function rt(P){Gt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Gt.copy(P))}function Ft(P,ht){let W=l.get(ht);W===void 0&&(W=new WeakMap,l.set(ht,W));let $=W.get(P);$===void 0&&($=i.getUniformBlockIndex(ht,P.name),W.set(P,$))}function Ct(P,ht){let $=l.get(ht).get(P);a.get(ht)!==$&&(i.uniformBlockBinding(ht,$,P.__bindingPointIndex),a.set(ht,$))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},V=null,j={},h={},u=new WeakMap,f=[],d=null,g=!1,_=null,m=null,p=null,w=null,b=null,T=null,D=null,A=new te(0,0,0),E=0,I=!1,F=null,v=null,y=null,O=null,B=null,Vt.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:mt,disable:lt,bindFramebuffer:Ut,drawBuffers:at,useProgram:wt,setBlending:C,setMaterial:Zt,setFlipSided:Pt,setCullFace:It,setLineWidth:yt,setPolygonOffset:Wt,setScissorTest:Rt,activeTexture:S,bindTexture:x,unbindTexture:N,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:gt,texImage3D:Nt,updateUBOMapping:Ft,uniformBlockBinding:Ct,texStorage2D:Jt,texStorage3D:tt,texSubImage2D:q,texSubImage3D:_t,compressedTexSubImage2D:ot,compressedTexSubImage3D:dt,scissor:vt,viewport:rt,reset:se}}function uu(i,t,e,n){let r=gx(n);switch(e){case Tu:return i*t;case Eu:return i*t;case Cu:return i*t*2;case Pc:return i*t/r.components*r.byteLength;case Ic:return i*t/r.components*r.byteLength;case Ru:return i*t*2/r.components*r.byteLength;case Lc:return i*t*2/r.components*r.byteLength;case Au:return i*t*3/r.components*r.byteLength;case Ln:return i*t*4/r.components*r.byteLength;case Uc:return i*t*4/r.components*r.byteLength;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:case Al:return Math.max(i,16)*Math.max(t,8)/4;case Sl:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case El:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pu:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gx(i){switch(i){case ci:case bu:return{byteLength:1,components:1};case bs:case Su:case Is:return{byteLength:2,components:1};case Cc:case Rc:return{byteLength:2,components:4};case ji:case Ec:case qn:return{byteLength:4,components:1};case wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function vx(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return d?new OffscreenCanvas(S,x):ws("canvas")}function _(S,x,N){let K=1,J=Rt(S);if((J.width>N||J.height>N)&&(K=N/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let q=Math.floor(K*J.width),_t=Math.floor(K*J.height);u===void 0&&(u=g(q,_t));let ot=x?g(q,_t):u;return ot.width=q,ot.height=_t,ot.getContext("2d").drawImage(S,0,0,q,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+_t+")."),ot}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),S;return S}function m(S){return S.generateMipmaps&&S.minFilter!==an&&S.minFilter!==mn}function p(S){i.generateMipmap(S)}function w(S,x,N,K,J=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let q=x;if(x===i.RED&&(N===i.FLOAT&&(q=i.R32F),N===i.HALF_FLOAT&&(q=i.R16F),N===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.R8UI),N===i.UNSIGNED_SHORT&&(q=i.R16UI),N===i.UNSIGNED_INT&&(q=i.R32UI),N===i.BYTE&&(q=i.R8I),N===i.SHORT&&(q=i.R16I),N===i.INT&&(q=i.R32I)),x===i.RG&&(N===i.FLOAT&&(q=i.RG32F),N===i.HALF_FLOAT&&(q=i.RG16F),N===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RG8UI),N===i.UNSIGNED_SHORT&&(q=i.RG16UI),N===i.UNSIGNED_INT&&(q=i.RG32UI),N===i.BYTE&&(q=i.RG8I),N===i.SHORT&&(q=i.RG16I),N===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGB8UI),N===i.UNSIGNED_SHORT&&(q=i.RGB16UI),N===i.UNSIGNED_INT&&(q=i.RGB32UI),N===i.BYTE&&(q=i.RGB8I),N===i.SHORT&&(q=i.RGB16I),N===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),N===i.UNSIGNED_INT&&(q=i.RGBA32UI),N===i.BYTE&&(q=i.RGBA8I),N===i.SHORT&&(q=i.RGBA16I),N===i.INT&&(q=i.RGBA32I)),x===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),x===i.RGBA){let _t=J?Uo:le.getTransfer(K);N===i.FLOAT&&(q=i.RGBA32F),N===i.HALF_FLOAT&&(q=i.RGBA16F),N===i.UNSIGNED_BYTE&&(q=_t===de?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function b(S,x){let N;return S?x===null||x===ji||x===Hr?N=i.DEPTH24_STENCIL8:x===qn?N=i.DEPTH32F_STENCIL8:x===bs&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ji||x===Hr?N=i.DEPTH_COMPONENT24:x===qn?N=i.DEPTH_COMPONENT32F:x===bs&&(N=i.DEPTH_COMPONENT16),N}function T(S,x){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==an&&S.minFilter!==mn?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function D(S){let x=S.target;x.removeEventListener("dispose",D),E(x),x.isVideoTexture&&h.delete(x)}function A(S){let x=S.target;x.removeEventListener("dispose",A),F(x)}function E(S){let x=n.get(S);if(x.__webglInit===void 0)return;let N=S.source,K=f.get(N);if(K){let J=K[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&I(S),Object.keys(K).length===0&&f.delete(N)}n.remove(S)}function I(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let N=S.source,K=f.get(N);delete K[x.__cacheKey],o.memory.textures--}function F(S){let x=n.get(S);if(S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let J=0;J<x.__webglFramebuffer[K].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[K][J]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=S.textures;for(let K=0,J=N.length;K<J;K++){let q=n.get(N[K]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(N[K])}n.remove(S)}let v=0;function y(){v=0}function O(){let S=v;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),v+=1,S}function B(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function k(S,x){let N=n.get(S);if(S.isVideoTexture&&yt(S),S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){let K=S.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(N,S,x);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function Z(S,x){let N=n.get(S);if(S.version>0&&N.__version!==S.version){Gt(N,S,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function z(S,x){let N=n.get(S);if(S.version>0&&N.__version!==S.version){Gt(N,S,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function X(S,x){let N=n.get(S);if(S.version>0&&N.__version!==S.version){Y(N,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let V={[Ms]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[bl]:i.MIRRORED_REPEAT},j={[an]:i.NEAREST,[Qd]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Ua]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},nt={[rp]:i.NEVER,[hp]:i.ALWAYS,[sp]:i.LESS,[Iu]:i.LEQUAL,[op]:i.EQUAL,[cp]:i.GEQUAL,[ap]:i.GREATER,[lp]:i.NOTEQUAL};function it(S,x){if(x.type===qn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===mn||x.magFilter===Ua||x.magFilter===js||x.magFilter===Ji||x.minFilter===mn||x.minFilter===Ua||x.minFilter===js||x.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,V[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,V[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,V[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,j[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,j[x.minFilter]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,nt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===an||x.minFilter!==js&&x.minFilter!==Ji||x.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Vt(S,x){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",D));let K=x.source,J=f.get(K);J===void 0&&(J={},f.set(K,J));let q=B(x);if(q!==S.__cacheKey){J[q]===void 0&&(J[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),J[q].usedTimes++;let _t=J[S.__cacheKey];_t!==void 0&&(J[S.__cacheKey].usedTimes--,_t.usedTimes===0&&I(x)),S.__cacheKey=q,S.__webglTexture=J[q].texture}return N}function Gt(S,x,N){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);let J=Vt(S,x),q=x.source;e.bindTexture(K,S.__webglTexture,i.TEXTURE0+N);let _t=n.get(q);if(q.version!==_t.__version||J===!0){e.activeTexture(i.TEXTURE0+N);let ot=le.getPrimaries(le.workingColorSpace),dt=x.colorSpace===Ei?null:le.getPrimaries(x.colorSpace),Jt=x.colorSpace===Ei||ot===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let tt=_(x.image,!1,r.maxTextureSize);tt=Wt(x,tt);let gt=s.convert(x.format,x.colorSpace),Nt=s.convert(x.type),vt=w(x.internalFormat,gt,Nt,x.colorSpace,x.isVideoTexture);it(K,x);let rt,Ft=x.mipmaps,Ct=x.isVideoTexture!==!0,se=_t.__version===void 0||J===!0,P=q.dataReady,ht=T(x,tt);if(x.isDepthTexture)vt=b(x.format===Gr,x.type),se&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,vt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,vt,tt.width,tt.height,0,gt,Nt,null));else if(x.isDataTexture)if(Ft.length>0){Ct&&se&&e.texStorage2D(i.TEXTURE_2D,ht,vt,Ft[0].width,Ft[0].height);for(let W=0,$=Ft.length;W<$;W++)rt=Ft[W],Ct?P&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,rt.width,rt.height,gt,Nt,rt.data):e.texImage2D(i.TEXTURE_2D,W,vt,rt.width,rt.height,0,gt,Nt,rt.data);x.generateMipmaps=!1}else Ct?(se&&e.texStorage2D(i.TEXTURE_2D,ht,vt,tt.width,tt.height),P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,gt,Nt,tt.data)):e.texImage2D(i.TEXTURE_2D,0,vt,tt.width,tt.height,0,gt,Nt,tt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ct&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,vt,Ft[0].width,Ft[0].height,tt.depth);for(let W=0,$=Ft.length;W<$;W++)if(rt=Ft[W],x.format!==Ln)if(gt!==null)if(Ct){if(P)if(x.layerUpdates.size>0){let ut=uu(rt.width,rt.height,x.format,x.type);for(let pt of x.layerUpdates){let Qt=rt.data.subarray(pt*ut/rt.data.BYTES_PER_ELEMENT,(pt+1)*ut/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,pt,rt.width,rt.height,1,gt,Qt,0,0)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,rt.width,rt.height,tt.depth,gt,rt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,vt,rt.width,rt.height,tt.depth,0,rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?P&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,rt.width,rt.height,tt.depth,gt,Nt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,vt,rt.width,rt.height,tt.depth,0,gt,Nt,rt.data)}else{Ct&&se&&e.texStorage2D(i.TEXTURE_2D,ht,vt,Ft[0].width,Ft[0].height);for(let W=0,$=Ft.length;W<$;W++)rt=Ft[W],x.format!==Ln?gt!==null?Ct?P&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,rt.width,rt.height,gt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,vt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?P&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,rt.width,rt.height,gt,Nt,rt.data):e.texImage2D(i.TEXTURE_2D,W,vt,rt.width,rt.height,0,gt,Nt,rt.data)}else if(x.isDataArrayTexture)if(Ct){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,vt,tt.width,tt.height,tt.depth),P)if(x.layerUpdates.size>0){let W=uu(tt.width,tt.height,x.format,x.type);for(let $ of x.layerUpdates){let ut=tt.data.subarray($*W/tt.data.BYTES_PER_ELEMENT,($+1)*W/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,gt,Nt,ut)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,gt,Nt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,tt.width,tt.height,tt.depth,0,gt,Nt,tt.data);else if(x.isData3DTexture)Ct?(se&&e.texStorage3D(i.TEXTURE_3D,ht,vt,tt.width,tt.height,tt.depth),P&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,gt,Nt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,tt.width,tt.height,tt.depth,0,gt,Nt,tt.data);else if(x.isFramebufferTexture){if(se)if(Ct)e.texStorage2D(i.TEXTURE_2D,ht,vt,tt.width,tt.height);else{let W=tt.width,$=tt.height;for(let ut=0;ut<ht;ut++)e.texImage2D(i.TEXTURE_2D,ut,vt,W,$,0,gt,Nt,null),W>>=1,$>>=1}}else if(Ft.length>0){if(Ct&&se){let W=Rt(Ft[0]);e.texStorage2D(i.TEXTURE_2D,ht,vt,W.width,W.height)}for(let W=0,$=Ft.length;W<$;W++)rt=Ft[W],Ct?P&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,gt,Nt,rt):e.texImage2D(i.TEXTURE_2D,W,vt,gt,Nt,rt);x.generateMipmaps=!1}else if(Ct){if(se){let W=Rt(tt);e.texStorage2D(i.TEXTURE_2D,ht,vt,W.width,W.height)}P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Nt,tt)}else e.texImage2D(i.TEXTURE_2D,0,vt,gt,Nt,tt);m(x)&&p(K),_t.__version=q.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Y(S,x,N){if(x.image.length!==6)return;let K=Vt(S,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+N);let q=n.get(J);if(J.version!==q.__version||K===!0){e.activeTexture(i.TEXTURE0+N);let _t=le.getPrimaries(le.workingColorSpace),ot=x.colorSpace===Ei?null:le.getPrimaries(x.colorSpace),dt=x.colorSpace===Ei||_t===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Jt=x.isCompressedTexture||x.image[0].isCompressedTexture,tt=x.image[0]&&x.image[0].isDataTexture,gt=[];for(let $=0;$<6;$++)!Jt&&!tt?gt[$]=_(x.image[$],!0,r.maxCubemapSize):gt[$]=tt?x.image[$].image:x.image[$],gt[$]=Wt(x,gt[$]);let Nt=gt[0],vt=s.convert(x.format,x.colorSpace),rt=s.convert(x.type),Ft=w(x.internalFormat,vt,rt,x.colorSpace),Ct=x.isVideoTexture!==!0,se=q.__version===void 0||K===!0,P=J.dataReady,ht=T(x,Nt);it(i.TEXTURE_CUBE_MAP,x);let W;if(Jt){Ct&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Ft,Nt.width,Nt.height);for(let $=0;$<6;$++){W=gt[$].mipmaps;for(let ut=0;ut<W.length;ut++){let pt=W[ut];x.format!==Ln?vt!==null?Ct?P&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,pt.width,pt.height,vt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,Ft,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,pt.width,pt.height,vt,rt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,Ft,pt.width,pt.height,0,vt,rt,pt.data)}}}else{if(W=x.mipmaps,Ct&&se){W.length>0&&ht++;let $=Rt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Ft,$.width,$.height)}for(let $=0;$<6;$++)if(tt){Ct?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,gt[$].width,gt[$].height,vt,rt,gt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ft,gt[$].width,gt[$].height,0,vt,rt,gt[$].data);for(let ut=0;ut<W.length;ut++){let Qt=W[ut].image[$].image;Ct?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,Qt.width,Qt.height,vt,rt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,Ft,Qt.width,Qt.height,0,vt,rt,Qt.data)}}else{Ct?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,vt,rt,gt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ft,vt,rt,gt[$]);for(let ut=0;ut<W.length;ut++){let pt=W[ut];Ct?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,vt,rt,pt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,Ft,vt,rt,pt.image[$])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),q.__version=J.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Q(S,x,N,K,J,q){let _t=s.convert(N.format,N.colorSpace),ot=s.convert(N.type),dt=w(N.internalFormat,_t,ot,N.colorSpace);if(!n.get(x).__hasExternalTextures){let tt=Math.max(1,x.width>>q),gt=Math.max(1,x.height>>q);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,q,dt,tt,gt,x.depth,0,_t,ot,null):e.texImage2D(J,q,dt,tt,gt,0,_t,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),It(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,J,n.get(N).__webglTexture,0,Pt(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,J,n.get(N).__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(S,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let K=x.depthTexture,J=K&&K.isDepthTexture?K.type:null,q=b(x.stencilBuffer,J),_t=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Pt(x);It(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,q,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,S)}else{let K=x.textures;for(let J=0;J<K.length;J++){let q=K[J],_t=s.convert(q.format,q.colorSpace),ot=s.convert(q.type),dt=w(q.internalFormat,_t,ot,q.colorSpace),Jt=Pt(x);N&&It(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,dt,x.width,x.height):It(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,dt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,dt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),k(x.depthTexture,0);let K=n.get(x.depthTexture).__webglTexture,J=Pt(x);if(x.depthTexture.format===Fr)It(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===Gr)It(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ut(S){let x=n.get(S),N=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let K=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=K}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");lt(x.__webglFramebuffer,S)}else if(N){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),mt(x.__webglDepthbuffer[K],S,!1);else{let J=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),mt(x.__webglDepthbuffer,S,!1);else{let K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(S,x,N){let K=n.get(S);x!==void 0&&Q(K.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ut(S)}function wt(S){let x=S.texture,N=n.get(S),K=n.get(x);S.addEventListener("dispose",A);let J=S.textures,q=S.isWebGLCubeRenderTarget===!0,_t=J.length>1;if(_t||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,o.memory.textures++),q){N.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[ot]=[];for(let dt=0;dt<x.mipmaps.length;dt++)N.__webglFramebuffer[ot][dt]=i.createFramebuffer()}else N.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let ot=0;ot<x.mipmaps.length;ot++)N.__webglFramebuffer[ot]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(_t)for(let ot=0,dt=J.length;ot<dt;ot++){let Jt=n.get(J[ot]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&It(S)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ot=0;ot<J.length;ot++){let dt=J[ot];N.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ot]);let Jt=s.convert(dt.format,dt.colorSpace),tt=s.convert(dt.type),gt=w(dt.internalFormat,Jt,tt,dt.colorSpace,S.isXRRenderTarget===!0),Nt=Pt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,gt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,N.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(N.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),it(i.TEXTURE_CUBE_MAP,x);for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)Q(N.__webglFramebuffer[ot][dt],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt);else Q(N.__webglFramebuffer[ot],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ot=0,dt=J.length;ot<dt;ot++){let Jt=J[ot],tt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),it(i.TEXTURE_2D,Jt),Q(N.__webglFramebuffer,S,Jt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),m(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ot=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,K.__webglTexture),it(ot,x),x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)Q(N.__webglFramebuffer[dt],S,x,i.COLOR_ATTACHMENT0,ot,dt);else Q(N.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,ot,0);m(x)&&p(ot),e.unbindTexture()}S.depthBuffer&&Ut(S)}function Dt(S){let x=S.textures;for(let N=0,K=x.length;N<K;N++){let J=x[N];if(m(J)){let q=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,_t=n.get(J).__webglTexture;e.bindTexture(q,_t),p(q),e.unbindTexture()}}}let Tt=[],C=[];function Zt(S){if(S.samples>0){if(It(S)===!1){let x=S.textures,N=S.width,K=S.height,J=i.COLOR_BUFFER_BIT,q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(S),ot=x.length>1;if(ot)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let Jt=n.get(x[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,N,K,0,0,N,K,J,i.NEAREST),l===!0&&(Tt.length=0,C.length=0,Tt.push(i.COLOR_ATTACHMENT0+dt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Tt.push(q),C.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let Jt=n.get(x[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Pt(S){return Math.min(r.maxSamples,S.samples)}function It(S){let x=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function yt(S){let x=o.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function Wt(S,x){let N=S.colorSpace,K=S.format,J=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==Li&&N!==Ei&&(le.getTransfer(N)===de?(K!==Ln||J!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function Rt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=y,this.setTexture2D=k,this.setTexture2DArray=Z,this.setTexture3D=z,this.setTextureCube=X,this.rebindTextures=at,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=It}function xx(i,t){function e(n,r=Ei){let s,o=le.getTransfer(r);if(n===ci)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.BYTE;if(n===Su)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===Is)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Au)return i.RGB;if(n===Ln)return i.RGBA;if(n===Eu)return i.LUMINANCE;if(n===Cu)return i.LUMINANCE_ALPHA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===Gr)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===Ru)return i.RG;if(n===Lc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===To||n===Ao||n===Eo||n===Co)if(o===de)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===To)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===To)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===wl||n===Tl||n===Al)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Cl||n===Rl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===El||n===Cl)return o===de?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Rl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pl||n===Il||n===Ll||n===Ul||n===Dl||n===Nl||n===Fl||n===Ol||n===zl||n===Bl||n===kl||n===Vl||n===Hl||n===Gl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Pl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Wl||n===Xl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ro)return o===de?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pu||n===ql||n===Yl||n===Kl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ro)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cc=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Yn=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let r=new Qe,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:yx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Wo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends Pi{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=new hc,m=e.getContextAttributes(),p=null,w=null,b=[],T=[],D=new $t,A=null,E=new je;E.layers.enable(1),E.viewport=new ye;let I=new je;I.layers.enable(2),I.viewport=new ye;let F=[E,I],v=new cc;v.layers.enable(1),v.layers.enable(2);let y=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=b[Y];return Q===void 0&&(Q=new ys,b[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=b[Y];return Q===void 0&&(Q=new ys,b[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=b[Y];return Q===void 0&&(Q=new ys,b[Y]=Q),Q.getHandSpace()};function B(Y){let Q=T.indexOf(Y.inputSource);if(Q===-1)return;let mt=b[Q];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,c||o),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<b.length;Y++){let Q=T[Y];Q!==null&&(T[Y]=null,b[Y].disconnect(Q))}y=null,O=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,r=null,w=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),r.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,Q),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Un(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,mt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Gr:Fr,mt=m.stencil?Hr:ji);let Ut={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:s};u=new XRWebGLBinding(r,e),f=u.createProjectionLayer(Ut),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Un(f.textureWidth,f.textureHeight,{format:Ln,type:ci,depthTexture:new qo(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Gt.setContext(r),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(Y){for(let Q=0;Q<Y.removed.length;Q++){let mt=Y.removed[Q],lt=T.indexOf(mt);lt>=0&&(T[lt]=null,b[lt].disconnect(mt))}for(let Q=0;Q<Y.added.length;Q++){let mt=Y.added[Q],lt=T.indexOf(mt);if(lt===-1){for(let at=0;at<b.length;at++)if(at>=T.length){T.push(mt),lt=at;break}else if(T[at]===null){T[at]=mt,lt=at;break}if(lt===-1)break}let Ut=b[lt];Ut&&Ut.connect(mt)}}let z=new R,X=new R;function V(Y,Q,mt){z.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(mt.matrixWorld);let lt=z.distanceTo(X),Ut=Q.projectionMatrix.elements,at=mt.projectionMatrix.elements,wt=Ut[14]/(Ut[10]-1),Dt=Ut[14]/(Ut[10]+1),Tt=(Ut[9]+1)/Ut[5],C=(Ut[9]-1)/Ut[5],Zt=(Ut[8]-1)/Ut[0],Pt=(at[8]+1)/at[0],It=wt*Zt,yt=wt*Pt,Wt=lt/(-Zt+Pt),Rt=Wt*-Zt;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Rt),Y.translateZ(Wt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ut[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let S=wt+Wt,x=Dt+Wt,N=It-Rt,K=yt+(lt-Rt),J=Tt*Dt/x*S,q=C*Dt/x*S;Y.projectionMatrix.makePerspective(N,K,J,q,S,x),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function j(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let Q=Y.near,mt=Y.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),v.near=I.near=E.near=Q,v.far=I.far=E.far=mt,(y!==v.near||O!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),y=v.near,O=v.far);let lt=Y.parent,Ut=v.cameras;j(v,lt);for(let at=0;at<Ut.length;at++)j(Ut[at],lt);Ut.length===2?V(v,E,I):v.projectionMatrix.copy(E.projectionMatrix),nt(Y,v,lt)};function nt(Y,Q,mt){mt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ss*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let it=null;function Vt(Y,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let lt=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let at=0;at<mt.length;at++){let wt=mt[at],Dt=null;if(d!==null)Dt=d.getViewport(wt);else{let C=u.getViewSubImage(f,wt);Dt=C.viewport,at===0&&(t.setRenderTargetTextures(w,C.colorTexture,f.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(w))}let Tt=F[at];Tt===void 0&&(Tt=new je,Tt.layers.enable(at),Tt.viewport=new ye,F[at]=Tt),Tt.matrix.fromArray(wt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(wt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),at===0&&(v.matrix.copy(Tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(Tt)}let Ut=r.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let at=u.getDepthInformation(mt[0]);at&&at.isValid&&at.texture&&_.init(t,at,r.renderState)}}for(let mt=0;mt<b.length;mt++){let lt=T[mt],Ut=b[mt];lt!==null&&Ut!==void 0&&Ut.update(lt,Q,c||o)}it&&it(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Gt=new Fu;Gt.setAnimationLoop(Vt),this.setAnimationLoop=function(Y){it=Y},this.dispose=function(){}}},Xi=new Nn,bx=new jt;function Sx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,w,b,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,T)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),b=w.envMap,T=w.envMapRotation;b&&(m.envMap.value=b,Xi.copy(T),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(Xi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function wx(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let T=b.program;n.uniformBlockBinding(w,T)}function c(w,b){let T=r[w.id];T===void 0&&(g(w),T=h(w),r[w.id]=T,w.addEventListener("dispose",m));let D=b.program;n.updateUBOMapping(w,D);let A=t.render.frame;s[w.id]!==A&&(f(w),s[w.id]=A)}function h(w){let b=u();w.__bindingPointIndex=b;let T=i.createBuffer(),D=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,T),T}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=r[w.id],T=w.uniforms,D=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,E=T.length;A<E;A++){let I=Array.isArray(T[A])?T[A]:[T[A]];for(let F=0,v=I.length;F<v;F++){let y=I[F];if(d(y,A,F,D)===!0){let O=y.__offset,B=Array.isArray(y.value)?y.value:[y.value],k=0;for(let Z=0;Z<B.length;Z++){let z=B[Z],X=_(z);typeof z=="number"||typeof z=="boolean"?(y.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+k,y.__data)):z.isMatrix3?(y.__data[0]=z.elements[0],y.__data[1]=z.elements[1],y.__data[2]=z.elements[2],y.__data[3]=0,y.__data[4]=z.elements[3],y.__data[5]=z.elements[4],y.__data[6]=z.elements[5],y.__data[7]=0,y.__data[8]=z.elements[6],y.__data[9]=z.elements[7],y.__data[10]=z.elements[8],y.__data[11]=0):(z.toArray(y.__data,k),k+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,b,T,D){let A=w.value,E=b+"_"+T;if(D[E]===void 0)return typeof A=="number"||typeof A=="boolean"?D[E]=A:D[E]=A.clone(),!0;{let I=D[E];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return D[E]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(w){let b=w.uniforms,T=0,D=16;for(let E=0,I=b.length;E<I;E++){let F=Array.isArray(b[E])?b[E]:[b[E]];for(let v=0,y=F.length;v<y;v++){let O=F[v],B=Array.isArray(O.value)?O.value:[O.value];for(let k=0,Z=B.length;k<Z;k++){let z=B[k],X=_(z),V=T%D,j=V%X.boundary,nt=V+j;T+=j,nt!==0&&D-nt<X.storage&&(T+=D-nt),O.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=T,T+=X.storage}}}let A=T%D;return A>0&&(T+=D-A),w.__size=T,w.__cache={},this}function _(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let T=o.indexOf(b.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let w in r)i.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Yo=class{constructor(t={}){let{canvas:e=Ep(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wn,this.toneMapping=Ri,this.toneMappingExposure=1;let b=this,T=!1,D=0,A=0,E=null,I=-1,F=null,v=new ye,y=new ye,O=null,B=new te(0),k=0,Z=e.width,z=e.height,X=1,V=null,j=null,nt=new ye(0,0,Z,z),it=new ye(0,0,Z,z),Vt=!1,Gt=new qr,Y=!1,Q=!1,mt=new jt,lt=new jt,Ut=new R,at=new ye,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Tt(){return E===null?X:1}let C=n;function Zt(M,L){return e.getContext(M,L)}try{let M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",pt,!1),C===null){let L="webgl2";if(C=Zt(L,M),C===null)throw Zt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Pt,It,yt,Wt,Rt,S,x,N,K,J,q,_t,ot,dt,Jt,tt,gt,Nt,vt,rt,Ft,Ct,se,P;function ht(){Pt=new kg(C),Pt.init(),Ct=new xx(C,Pt),It=new Dg(C,Pt,t,Ct),yt=new mx(C),It.reverseDepthBuffer&&yt.buffers.depth.setReversed(!0),Wt=new Gg(C),Rt=new nx,S=new vx(C,Pt,yt,Rt,It,Ct,Wt),x=new Fg(b),N=new Bg(b),K=new $p(C),se=new Lg(C,K),J=new Vg(C,K,Wt,se),q=new Xg(C,J,K,Wt),vt=new Wg(C,It,S),tt=new Ng(Rt),_t=new ex(b,x,N,Pt,It,se,tt),ot=new Sx(b,Rt),dt=new rx,Jt=new hx(Pt),Nt=new Ig(b,x,N,yt,q,f,l),gt=new dx(b,q,It),P=new wx(C,Wt,It,yt),rt=new Ug(C,Pt,Wt),Ft=new Hg(C,Pt,Wt),Wt.programs=_t.programs,b.capabilities=It,b.extensions=Pt,b.properties=Rt,b.renderLists=dt,b.shadowMap=gt,b.state=yt,b.info=Wt}ht();let W=new uc(b,C);this.xr=W,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let M=Pt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Pt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(M){M!==void 0&&(X=M,this.setSize(Z,z,!1))},this.getSize=function(M){return M.set(Z,z)},this.setSize=function(M,L,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=M,z=L,e.width=Math.floor(M*X),e.height=Math.floor(L*X),H===!0&&(e.style.width=M+"px",e.style.height=L+"px"),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Z*X,z*X).floor()},this.setDrawingBufferSize=function(M,L,H){Z=M,z=L,X=H,e.width=Math.floor(M*H),e.height=Math.floor(L*H),this.setViewport(0,0,M,L)},this.getCurrentViewport=function(M){return M.copy(v)},this.getViewport=function(M){return M.copy(nt)},this.setViewport=function(M,L,H,G){M.isVector4?nt.set(M.x,M.y,M.z,M.w):nt.set(M,L,H,G),yt.viewport(v.copy(nt).multiplyScalar(X).round())},this.getScissor=function(M){return M.copy(it)},this.setScissor=function(M,L,H,G){M.isVector4?it.set(M.x,M.y,M.z,M.w):it.set(M,L,H,G),yt.scissor(y.copy(it).multiplyScalar(X).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(M){yt.setScissorTest(Vt=M)},this.setOpaqueSort=function(M){V=M},this.setTransparentSort=function(M){j=M},this.getClearColor=function(M){return M.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(M=!0,L=!0,H=!0){let G=0;if(M){let U=!1;if(E!==null){let et=E.texture.format;U=et===Uc||et===Lc||et===Ic}if(U){let et=E.texture.type,ft=et===ci||et===ji||et===bs||et===Hr||et===Cc||et===Rc,Mt=Nt.getClearColor(),bt=Nt.getClearAlpha(),Ot=Mt.r,zt=Mt.g,At=Mt.b;ft?(d[0]=Ot,d[1]=zt,d[2]=At,d[3]=bt,C.clearBufferuiv(C.COLOR,0,d)):(g[0]=Ot,g[1]=zt,g[2]=At,g[3]=bt,C.clearBufferiv(C.COLOR,0,g))}else G|=C.COLOR_BUFFER_BIT}L&&(G|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),dt.dispose(),Jt.dispose(),Rt.dispose(),x.dispose(),N.dispose(),q.dispose(),se.dispose(),P.dispose(),_t.dispose(),W.dispose(),W.removeEventListener("sessionstart",lh),W.removeEventListener("sessionend",ch),Bi.stop()};function $(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let M=Wt.autoReset,L=gt.enabled,H=gt.autoUpdate,G=gt.needsUpdate,U=gt.type;ht(),Wt.autoReset=M,gt.enabled=L,gt.autoUpdate=H,gt.needsUpdate=G,gt.type=U}function pt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Qt(M){let L=M.target;L.removeEventListener("dispose",Qt),we(L)}function we(M){sn(M),Rt.remove(M)}function sn(M){let L=Rt.get(M).programs;L!==void 0&&(L.forEach(function(H){_t.releaseProgram(H)}),M.isShaderMaterial&&_t.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,H,G,U,et){L===null&&(L=wt);let ft=U.isMesh&&U.matrixWorld.determinant()<0,Mt=_d(M,L,H,G,U);yt.setMaterial(G,ft);let bt=H.index,Ot=1;if(G.wireframe===!0){if(bt=J.getWireframeAttribute(H),bt===void 0)return;Ot=2}let zt=H.drawRange,At=H.attributes.position,he=zt.start*Ot,fe=(zt.start+zt.count)*Ot;et!==null&&(he=Math.max(he,et.start*Ot),fe=Math.min(fe,(et.start+et.count)*Ot)),bt!==null?(he=Math.max(he,0),fe=Math.min(fe,bt.count)):At!=null&&(he=Math.max(he,0),fe=Math.min(fe,At.count));let ve=fe-he;if(ve<0||ve===1/0)return;se.setup(U,G,Mt,H,bt);let un,oe=rt;if(bt!==null&&(un=K.get(bt),oe=Ft,oe.setIndex(un)),U.isMesh)G.wireframe===!0?(yt.setLineWidth(G.wireframeLinewidth*Tt()),oe.setMode(C.LINES)):oe.setMode(C.TRIANGLES);else if(U.isLine){let Et=G.linewidth;Et===void 0&&(Et=1),yt.setLineWidth(Et*Tt()),U.isLineSegments?oe.setMode(C.LINES):U.isLineLoop?oe.setMode(C.LINE_LOOP):oe.setMode(C.LINE_STRIP)}else U.isPoints?oe.setMode(C.POINTS):U.isSprite&&oe.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)oe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))oe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Et=U._multiDrawStarts,Oe=U._multiDrawCounts,ae=U._multiDrawCount,Cn=bt?K.get(bt).bytesPerElement:1,vr=Rt.get(G).currentProgram.getUniforms();for(let fn=0;fn<ae;fn++)vr.setValue(C,"_gl_DrawID",fn),oe.render(Et[fn]/Cn,Oe[fn])}else if(U.isInstancedMesh)oe.renderInstances(he,ve,U.count);else if(H.isInstancedBufferGeometry){let Et=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Oe=Math.min(H.instanceCount,Et);oe.renderInstances(he,ve,Oe)}else oe.render(he,ve)};function ie(M,L,H){M.transparent===!0&&M.side===We&&M.forceSinglePass===!1?(M.side=ln,M.needsUpdate=!0,Js(M,L,H),M.side=Kn,M.needsUpdate=!0,Js(M,L,H),M.side=We):Js(M,L,H)}this.compile=function(M,L,H=null){H===null&&(H=M),m=Jt.get(H),m.init(L),w.push(m),H.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),M!==H&&M.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();let G=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let et=U.material;if(et)if(Array.isArray(et))for(let ft=0;ft<et.length;ft++){let Mt=et[ft];ie(Mt,H,U),G.add(Mt)}else ie(et,H,U),G.add(et)}),w.pop(),m=null,G},this.compileAsync=function(M,L,H=null){let G=this.compile(M,L,H);return new Promise(U=>{function et(){if(G.forEach(function(ft){Rt.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){U(M);return}setTimeout(et,10)}Pt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let on=null;function ti(M){on&&on(M)}function lh(){Bi.stop()}function ch(){Bi.start()}let Bi=new Fu;Bi.setAnimationLoop(ti),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(M){on=M,W.setAnimationLoop(M),M===null?Bi.stop():Bi.start()},W.addEventListener("sessionstart",lh),W.addEventListener("sessionend",ch),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(L),L=W.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,L,E),m=Jt.get(M,w.length),m.init(L),w.push(m),lt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Gt.setFromProjectionMatrix(lt),Q=this.localClippingEnabled,Y=tt.init(this.clippingPlanes,Q),_=dt.get(M,p.length),_.init(),p.push(_),W.enabled===!0&&W.isPresenting===!0){let et=b.xr.getDepthSensingMesh();et!==null&&Ra(et,L,-1/0,b.sortObjects)}Ra(M,L,0,b.sortObjects),_.finish(),b.sortObjects===!0&&_.sort(V,j),Dt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Dt&&Nt.addToRenderList(_,M),this.info.render.frame++,Y===!0&&tt.beginShadows();let H=m.state.shadowsArray;gt.render(H,M,L),Y===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=_.opaque,U=_.transmissive;if(m.setupLights(),L.isArrayCamera){let et=L.cameras;if(U.length>0)for(let ft=0,Mt=et.length;ft<Mt;ft++){let bt=et[ft];uh(G,U,M,bt)}Dt&&Nt.render(M);for(let ft=0,Mt=et.length;ft<Mt;ft++){let bt=et[ft];hh(_,M,bt,bt.viewport)}}else U.length>0&&uh(G,U,M,L),Dt&&Nt.render(M),hh(_,M,L);E!==null&&(S.updateMultisampleRenderTarget(E),S.updateRenderTargetMipmap(E)),M.isScene===!0&&M.onAfterRender(b,M,L),se.resetDefaultState(),I=-1,F=null,w.pop(),w.length>0?(m=w[w.length-1],Y===!0&&tt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Ra(M,L,H,G){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Gt.intersectsSprite(M)){G&&at.setFromMatrixPosition(M.matrixWorld).applyMatrix4(lt);let ft=q.update(M),Mt=M.material;Mt.visible&&_.push(M,ft,Mt,H,at.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Gt.intersectsObject(M))){let ft=q.update(M),Mt=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),at.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),at.copy(ft.boundingSphere.center)),at.applyMatrix4(M.matrixWorld).applyMatrix4(lt)),Array.isArray(Mt)){let bt=ft.groups;for(let Ot=0,zt=bt.length;Ot<zt;Ot++){let At=bt[Ot],he=Mt[At.materialIndex];he&&he.visible&&_.push(M,ft,he,H,at.z,At)}}else Mt.visible&&_.push(M,ft,Mt,H,at.z,null)}}let et=M.children;for(let ft=0,Mt=et.length;ft<Mt;ft++)Ra(et[ft],L,H,G)}function hh(M,L,H,G){let U=M.opaque,et=M.transmissive,ft=M.transparent;m.setupLightsView(H),Y===!0&&tt.setGlobalState(b.clippingPlanes,H),G&&yt.viewport(v.copy(G)),U.length>0&&$s(U,L,H),et.length>0&&$s(et,L,H),ft.length>0&&$s(ft,L,H),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function uh(M,L,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Un(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?Is:ci,minFilter:Ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let et=m.state.transmissionRenderTarget[G.id],ft=G.viewport||v;et.setSize(ft.z,ft.w);let Mt=b.getRenderTarget();b.setRenderTarget(et),b.getClearColor(B),k=b.getClearAlpha(),k<1&&b.setClearColor(16777215,.5),b.clear(),Dt&&Nt.render(H);let bt=b.toneMapping;b.toneMapping=Ri;let Ot=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),Y===!0&&tt.setGlobalState(b.clippingPlanes,G),$s(M,H,G),S.updateMultisampleRenderTarget(et),S.updateRenderTargetMipmap(et),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let At=0,he=L.length;At<he;At++){let fe=L[At],ve=fe.object,un=fe.geometry,oe=fe.material,Et=fe.group;if(oe.side===We&&ve.layers.test(G.layers)){let Oe=oe.side;oe.side=ln,oe.needsUpdate=!0,fh(ve,H,G,un,oe,Et),oe.side=Oe,oe.needsUpdate=!0,zt=!0}}zt===!0&&(S.updateMultisampleRenderTarget(et),S.updateRenderTargetMipmap(et))}b.setRenderTarget(Mt),b.setClearColor(B,k),Ot!==void 0&&(G.viewport=Ot),b.toneMapping=bt}function $s(M,L,H){let G=L.isScene===!0?L.overrideMaterial:null;for(let U=0,et=M.length;U<et;U++){let ft=M[U],Mt=ft.object,bt=ft.geometry,Ot=G===null?ft.material:G,zt=ft.group;Mt.layers.test(H.layers)&&fh(Mt,L,H,bt,Ot,zt)}}function fh(M,L,H,G,U,et){M.onBeforeRender(b,L,H,G,U,et),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(b,L,H,G,M,et),U.transparent===!0&&U.side===We&&U.forceSinglePass===!1?(U.side=ln,U.needsUpdate=!0,b.renderBufferDirect(H,L,G,U,M,et),U.side=Kn,U.needsUpdate=!0,b.renderBufferDirect(H,L,G,U,M,et),U.side=We):b.renderBufferDirect(H,L,G,U,M,et),M.onAfterRender(b,L,H,G,U,et)}function Js(M,L,H){L.isScene!==!0&&(L=wt);let G=Rt.get(M),U=m.state.lights,et=m.state.shadowsArray,ft=U.state.version,Mt=_t.getParameters(M,U.state,et,L,H),bt=_t.getProgramCacheKey(Mt),Ot=G.programs;G.environment=M.isMeshStandardMaterial?L.environment:null,G.fog=L.fog,G.envMap=(M.isMeshStandardMaterial?N:x).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Ot===void 0&&(M.addEventListener("dispose",Qt),Ot=new Map,G.programs=Ot);let zt=Ot.get(bt);if(zt!==void 0){if(G.currentProgram===zt&&G.lightsStateVersion===ft)return ph(M,Mt),zt}else Mt.uniforms=_t.getUniforms(M),M.onBeforeCompile(Mt,b),zt=_t.acquireProgram(Mt,bt),Ot.set(bt,zt),G.uniforms=Mt.uniforms;let At=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=tt.uniform),ph(M,Mt),G.needsLights=Md(M),G.lightsStateVersion=ft,G.needsLights&&(At.ambientLightColor.value=U.state.ambient,At.lightProbe.value=U.state.probe,At.directionalLights.value=U.state.directional,At.directionalLightShadows.value=U.state.directionalShadow,At.spotLights.value=U.state.spot,At.spotLightShadows.value=U.state.spotShadow,At.rectAreaLights.value=U.state.rectArea,At.ltc_1.value=U.state.rectAreaLTC1,At.ltc_2.value=U.state.rectAreaLTC2,At.pointLights.value=U.state.point,At.pointLightShadows.value=U.state.pointShadow,At.hemisphereLights.value=U.state.hemi,At.directionalShadowMap.value=U.state.directionalShadowMap,At.directionalShadowMatrix.value=U.state.directionalShadowMatrix,At.spotShadowMap.value=U.state.spotShadowMap,At.spotLightMatrix.value=U.state.spotLightMatrix,At.spotLightMap.value=U.state.spotLightMap,At.pointShadowMap.value=U.state.pointShadowMap,At.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=zt,G.uniformsList=null,zt}function dh(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=zr.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function ph(M,L){let H=Rt.get(M);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function _d(M,L,H,G,U){L.isScene!==!0&&(L=wt),S.resetTextureUnits();let et=L.fog,ft=G.isMeshStandardMaterial?L.environment:null,Mt=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Li,bt=(G.isMeshStandardMaterial?N:x).get(G.envMap||ft),Ot=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,zt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!H.morphAttributes.position,he=!!H.morphAttributes.normal,fe=!!H.morphAttributes.color,ve=Ri;G.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ve=b.toneMapping);let un=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,oe=un!==void 0?un.length:0,Et=Rt.get(G),Oe=m.state.lights;if(Y===!0&&(Q===!0||M!==F)){let Mn=M===F&&G.id===I;tt.setState(G,M,Mn)}let ae=!1;G.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Oe.state.version||Et.outputColorSpace!==Mt||U.isBatchedMesh&&Et.batching===!1||!U.isBatchedMesh&&Et.batching===!0||U.isBatchedMesh&&Et.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Et.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Et.instancing===!1||!U.isInstancedMesh&&Et.instancing===!0||U.isSkinnedMesh&&Et.skinning===!1||!U.isSkinnedMesh&&Et.skinning===!0||U.isInstancedMesh&&Et.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Et.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Et.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Et.instancingMorph===!1&&U.morphTexture!==null||Et.envMap!==bt||G.fog===!0&&Et.fog!==et||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==tt.numPlanes||Et.numIntersection!==tt.numIntersection)||Et.vertexAlphas!==Ot||Et.vertexTangents!==zt||Et.morphTargets!==At||Et.morphNormals!==he||Et.morphColors!==fe||Et.toneMapping!==ve||Et.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Et.__version=G.version);let Cn=Et.currentProgram;ae===!0&&(Cn=Js(G,L,U));let vr=!1,fn=!1,Pa=!1,_e=Cn.getUniforms(),yi=Et.uniforms;if(yt.useProgram(Cn.program)&&(vr=!0,fn=!0,Pa=!0),G.id!==I&&(I=G.id,fn=!0),vr||F!==M){It.reverseDepthBuffer?(mt.copy(M.projectionMatrix),Rp(mt),Pp(mt),_e.setValue(C,"projectionMatrix",mt)):_e.setValue(C,"projectionMatrix",M.projectionMatrix),_e.setValue(C,"viewMatrix",M.matrixWorldInverse);let Mn=_e.map.cameraPosition;Mn!==void 0&&Mn.setValue(C,Ut.setFromMatrixPosition(M.matrixWorld)),It.logarithmicDepthBuffer&&_e.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_e.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),F!==M&&(F=M,fn=!0,Pa=!0)}if(U.isSkinnedMesh){_e.setOptional(C,U,"bindMatrix"),_e.setOptional(C,U,"bindMatrixInverse");let Mn=U.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),_e.setValue(C,"boneTexture",Mn.boneTexture,S))}U.isBatchedMesh&&(_e.setOptional(C,U,"batchingTexture"),_e.setValue(C,"batchingTexture",U._matricesTexture,S),_e.setOptional(C,U,"batchingIdTexture"),_e.setValue(C,"batchingIdTexture",U._indirectTexture,S),_e.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&_e.setValue(C,"batchingColorTexture",U._colorsTexture,S));let Ia=H.morphAttributes;if((Ia.position!==void 0||Ia.normal!==void 0||Ia.color!==void 0)&&vt.update(U,H,Cn),(fn||Et.receiveShadow!==U.receiveShadow)&&(Et.receiveShadow=U.receiveShadow,_e.setValue(C,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(yi.envMap.value=bt,yi.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&L.environment!==null&&(yi.envMapIntensity.value=L.environmentIntensity),fn&&(_e.setValue(C,"toneMappingExposure",b.toneMappingExposure),Et.needsLights&&yd(yi,Pa),et&&G.fog===!0&&ot.refreshFogUniforms(yi,et),ot.refreshMaterialUniforms(yi,G,X,z,m.state.transmissionRenderTarget[M.id]),zr.upload(C,dh(Et),yi,S)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(zr.upload(C,dh(Et),yi,S),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_e.setValue(C,"center",U.center),_e.setValue(C,"modelViewMatrix",U.modelViewMatrix),_e.setValue(C,"normalMatrix",U.normalMatrix),_e.setValue(C,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Mn=G.uniformsGroups;for(let La=0,bd=Mn.length;La<bd;La++){let mh=Mn[La];P.update(mh,Cn),P.bind(mh,Cn)}}return Cn}function yd(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Md(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(M,L,H){Rt.get(M.texture).__webglTexture=L,Rt.get(M.depthTexture).__webglTexture=H;let G=Rt.get(M);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,L){let H=Rt.get(M);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,H=0){E=M,D=L,A=H;let G=!0,U=null,et=!1,ft=!1;if(M){let bt=Rt.get(M);if(bt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(bt.__webglFramebuffer===void 0)S.setupRenderTarget(M);else if(bt.__hasExternalTextures)S.rebindTextures(M,Rt.get(M.texture).__webglTexture,Rt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let At=M.depthTexture;if(bt.__boundDepthTexture!==At){if(At!==null&&Rt.has(At)&&(M.width!==At.image.width||M.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(M)}}let Ot=M.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ft=!0);let zt=Rt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(zt[L])?U=zt[L][H]:U=zt[L],et=!0):M.samples>0&&S.useMultisampledRTT(M)===!1?U=Rt.get(M).__webglMultisampledFramebuffer:Array.isArray(zt)?U=zt[H]:U=zt,v.copy(M.viewport),y.copy(M.scissor),O=M.scissorTest}else v.copy(nt).multiplyScalar(X).floor(),y.copy(it).multiplyScalar(X).floor(),O=Vt;if(yt.bindFramebuffer(C.FRAMEBUFFER,U)&&G&&yt.drawBuffers(M,U),yt.viewport(v),yt.scissor(y),yt.setScissorTest(O),et){let bt=Rt.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+L,bt.__webglTexture,H)}else if(ft){let bt=Rt.get(M.texture),Ot=L||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.__webglTexture,H||0,Ot)}I=-1},this.readRenderTargetPixels=function(M,L,H,G,U,et,ft){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){yt.bindFramebuffer(C.FRAMEBUFFER,Mt);try{let bt=M.texture,Ot=bt.format,zt=bt.type;if(!It.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-G&&H>=0&&H<=M.height-U&&C.readPixels(L,H,G,U,Ct.convert(Ot),Ct.convert(zt),et)}finally{let bt=E!==null?Rt.get(E).__webglFramebuffer:null;yt.bindFramebuffer(C.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(M,L,H,G,U,et,ft){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){let bt=M.texture,Ot=bt.format,zt=bt.type;if(!It.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=M.width-G&&H>=0&&H<=M.height-U){yt.bindFramebuffer(C.FRAMEBUFFER,Mt);let At=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,At),C.bufferData(C.PIXEL_PACK_BUFFER,et.byteLength,C.STREAM_READ),C.readPixels(L,H,G,U,Ct.convert(Ot),Ct.convert(zt),0);let he=E!==null?Rt.get(E).__webglFramebuffer:null;yt.bindFramebuffer(C.FRAMEBUFFER,he);let fe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Cp(C,fe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,At),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,et),C.deleteBuffer(At),C.deleteSync(fe),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,L=null,H=0){M.isTexture!==!0&&(Po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,M=arguments[1]);let G=Math.pow(2,-H),U=Math.floor(M.image.width*G),et=Math.floor(M.image.height*G),ft=L!==null?L.x:0,Mt=L!==null?L.y:0;S.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,ft,Mt,U,et),yt.unbindTexture()},this.copyTextureToTexture=function(M,L,H=null,G=null,U=0){M.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,M=arguments[1],L=arguments[2],U=arguments[3]||0,H=null);let et,ft,Mt,bt,Ot,zt;H!==null?(et=H.max.x-H.min.x,ft=H.max.y-H.min.y,Mt=H.min.x,bt=H.min.y):(et=M.image.width,ft=M.image.height,Mt=0,bt=0),G!==null?(Ot=G.x,zt=G.y):(Ot=0,zt=0);let At=Ct.convert(L.format),he=Ct.convert(L.type);S.setTexture2D(L,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,L.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,L.unpackAlignment);let fe=C.getParameter(C.UNPACK_ROW_LENGTH),ve=C.getParameter(C.UNPACK_IMAGE_HEIGHT),un=C.getParameter(C.UNPACK_SKIP_PIXELS),oe=C.getParameter(C.UNPACK_SKIP_ROWS),Et=C.getParameter(C.UNPACK_SKIP_IMAGES),Oe=M.isCompressedTexture?M.mipmaps[U]:M.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Oe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Oe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Mt),C.pixelStorei(C.UNPACK_SKIP_ROWS,bt),M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,U,Ot,zt,et,ft,At,he,Oe.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,U,Ot,zt,Oe.width,Oe.height,At,Oe.data):C.texSubImage2D(C.TEXTURE_2D,U,Ot,zt,et,ft,At,he,Oe),C.pixelStorei(C.UNPACK_ROW_LENGTH,fe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ve),C.pixelStorei(C.UNPACK_SKIP_PIXELS,un),C.pixelStorei(C.UNPACK_SKIP_ROWS,oe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Et),U===0&&L.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),yt.unbindTexture()},this.copyTextureToTexture3D=function(M,L,H=null,G=null,U=0){M.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,M=arguments[2],L=arguments[3],U=arguments[4]||0);let et,ft,Mt,bt,Ot,zt,At,he,fe,ve=M.isCompressedTexture?M.mipmaps[U]:M.image;H!==null?(et=H.max.x-H.min.x,ft=H.max.y-H.min.y,Mt=H.max.z-H.min.z,bt=H.min.x,Ot=H.min.y,zt=H.min.z):(et=ve.width,ft=ve.height,Mt=ve.depth,bt=0,Ot=0,zt=0),G!==null?(At=G.x,he=G.y,fe=G.z):(At=0,he=0,fe=0);let un=Ct.convert(L.format),oe=Ct.convert(L.type),Et;if(L.isData3DTexture)S.setTexture3D(L,0),Et=C.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)S.setTexture2DArray(L,0),Et=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,L.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,L.unpackAlignment);let Oe=C.getParameter(C.UNPACK_ROW_LENGTH),ae=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Cn=C.getParameter(C.UNPACK_SKIP_PIXELS),vr=C.getParameter(C.UNPACK_SKIP_ROWS),fn=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ve.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ve.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,bt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ot),C.pixelStorei(C.UNPACK_SKIP_IMAGES,zt),M.isDataTexture||M.isData3DTexture?C.texSubImage3D(Et,U,At,he,fe,et,ft,Mt,un,oe,ve.data):L.isCompressedArrayTexture?C.compressedTexSubImage3D(Et,U,At,he,fe,et,ft,Mt,un,ve.data):C.texSubImage3D(Et,U,At,he,fe,et,ft,Mt,un,oe,ve),C.pixelStorei(C.UNPACK_ROW_LENGTH,Oe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ae),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Cn),C.pixelStorei(C.UNPACK_SKIP_ROWS,vr),C.pixelStorei(C.UNPACK_SKIP_IMAGES,fn),U===0&&L.generateMipmaps&&C.generateMipmap(Et),yt.unbindTexture()},this.initRenderTarget=function(M){Rt.get(M).__webglFramebuffer===void 0&&S.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?S.setTextureCube(M,0):M.isData3DTexture?S.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?S.setTexture2DArray(M,0):S.setTexture2D(M,0),yt.unbindTexture()},this.resetState=function(){D=0,A=0,E=null,yt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Dc?"display-p3":"srgb",e.unpackColorSpace=le.workingColorSpace===ia?"display-p3":"srgb"}};var Ko=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fc=class extends Qe{constructor(t=null,e=1,n=1,r,s,o,a,l,c=an,h=an,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zo=class extends Me{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new jt,fu=new jt,yo=[],du=new Dn,Tx=new jt,ms=new me,gs=new gn,Yr=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Tx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),du.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),gs.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Lr),fu.multiplyMatrices(n,Lr),ms.matrixWorld=fu,ms.raycast(t,yo);for(let o=0,a=yo.length;o<a;o++){let l=yo[o];l.instanceId=s,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fc(new Float32Array(r*this.count),r,this.count,Pc,qn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var dc=class extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new jt,pc=new Ts,Mo=new gn,bo=new R,$o=class extends Sn{constructor(t=new Ee,e=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Mo.radius+=s,t.ray.intersectsSphere(Mo)===!1)return;pu.copy(r).invert(),pc.copy(t.ray).applyMatrix4(pu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);bo.fromBufferAttribute(u,m),mu(bo,m,l,r,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)bo.fromBufferAttribute(u,g),mu(bo,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function mu(i,t,e,n,r,s,o){let a=pc.distanceSqToPoint(i);if(a<e){let l=new R;pc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tr=class extends Qe{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new $t:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,r=[],s=[],o=[],a=new R,l=new jt;for(let d=0;d<=t;d++){let g=d/t;r[d]=this.getTangentAt(g,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ze(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(ze(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Oc(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var So=new R,ll=new Oc,cl=new Oc,hl=new Oc,Jo=class extends mc{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new R){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(So.subVectors(r[0],r[1]).add(r[0]),c=So);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(So.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=So),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ll.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),cl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),hl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ll.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),cl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),hl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ll.calc(l),cl.calc(l),hl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new R().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var jo=class i extends Ee{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(d,2));function w(){let T=new R,D=new R,A=0,E=(e-t)/n;for(let I=0;I<=s;I++){let F=[],v=I/s,y=v*(e-t)+t;for(let O=0;O<=r;O++){let B=O/r,k=B*l+a,Z=Math.sin(k),z=Math.cos(k);D.x=y*Z,D.y=-v*n+m,D.z=y*z,u.push(D.x,D.y,D.z),T.set(Z,E,z).normalize(),f.push(T.x,T.y,T.z),d.push(B,1-v),F.push(g++)}_.push(F)}for(let I=0;I<r;I++)for(let F=0;F<s;F++){let v=_[F][I],y=_[F+1][I],O=_[F+1][I+1],B=_[F][I+1];t>0&&(h.push(v,y,B),A+=3),e>0&&(h.push(y,O,B),A+=3)}c.addGroup(p,A,0),p+=A}function b(T){let D=g,A=new $t,E=new R,I=0,F=T===!0?t:e,v=T===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let y=g;for(let O=0;O<=r;O++){let k=O/r*l+a,Z=Math.cos(k),z=Math.sin(k);E.x=F*z,E.y=m*v,E.z=F*Z,u.push(E.x,E.y,E.z),f.push(0,v,0),A.x=Z*.5+.5,A.y=z*.5*v+.5,d.push(A.x,A.y),g++}for(let O=0;O<r;O++){let B=D+O,k=y+O;T===!0?h.push(k,k+1,B):h.push(k+1,k,B),I+=3}c.addGroup(p,I,T===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function wo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ax(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Kr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends Kr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case yh:s=t,a=2*e-n;break;case Mh:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:o=t,l=2*n-e;break;case Mh:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(r-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,w=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*_+.5*g,T=d*m-d*_;for(let D=0;D!==a;++D)s[D]=p*o[h+D]+w*o[c+D]+b*o[l+D]+T*o[u+D];return s}},vc=class extends Kr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},xc=class extends Kr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wo(e,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wo(t.times,Array),values:wo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case Zl:e=this.InterpolantFactoryMethodLinear;break;case Da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return Da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Ax(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Da,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Zl;var er=class extends Fn{constructor(t,e,n){super(t,e,n)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Lo;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Fn{};_c.prototype.ValueTypeName="color";var yc=class extends Fn{};yc.prototype.ValueTypeName="number";var Mc=class extends Kr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ii.slerpFlat(s,0,o,c-a,o,c,l);return s}},Qo=class extends Fn{InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Fn{constructor(t,e,n){super(t,e,n)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Lo;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Fn{};bc.prototype.ValueTypeName="vector";var gu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sc=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Ex=new Sc,Ps=class{constructor(t){this.manager=t!==void 0?t:Ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var wc=class extends Ps{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=gu.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;let a=ws("img");function l(){h(),gu.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),r&&r(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}};var ta=class extends Ps{constructor(t){super(t)}load(t,e,n,r){let s=new Qe,o=new wc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}};var zc="\\[\\]\\.:\\/",Cx=new RegExp("["+zc+"]","g"),Bc="[^"+zc+"]",Rx="[^"+zc.replace("\\.","")+"]",Px=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Ix=/(WCOD+)?/.source.replace("WCOD",Rx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Dx=new RegExp("^"+Px+Ix+Lx+Ux+"$"),Nx=["material","materials","bones","map"],Tc=class{constructor(t,e,n){let r=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cx,"")}static parseTrackName(t){let e=Dx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Nx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Tc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var vu=new jt,ea=class{constructor(t,e,n=0,r=1/0){this.ray=new Ts(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vu),this}intersectObject(t,e=!0,n=[]){return Ac(t,this,n,e),n.sort(xu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Ac(t[r],this,n,e);return n.sort(xu),n}};function xu(i,t){return i.distance-t.distance}function Ac(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Ac(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Fx="\u0418\u0434\u0451\u0442 \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0441\u0438\u0433\u043D\u0430\u043B\u0430 \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430 \u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0446\u0435\u0432",Vu="\u0421\u0418\u0413\u041D\u0410\u041B \u041F\u041E\u041B\u0423\u0427\u0415\u041D",kc=["\u041C\u0430\u043A\u0440\u043E\u043D:","\u0414\u0430, \u042D\u043D\u0434\u0438, \u0438\u043C\u0435\u043D\u043D\u043E \u043C\u044B \u0434\u043E\u043B\u0436\u043D\u044B","\u0440\u0435\u0448\u0430\u0442\u044C, \u043A\u0443\u0434\u0430 \u0432\u0435\u0434\u0451\u0442 \u044D\u0442\u043E\u0442 \u043F\u0443\u0442\u044C,","\u0430 \u043D\u0435 \u0440\u0443\u0441\u0441\u043A\u0438\u0435. \u041C\u044B \u2014 \u0415\u0432\u0440\u043E\u043F\u0430.","\u0420\u0443\u0441\u0441\u043A\u0438\u0435 \u0432\u0441\u0435\u0433\u0434\u0430 \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F","\u0430\u0437\u0438\u0430\u0442\u0430\u043C\u0438, \u043A\u0430\u043A\u0438\u043C\u0438 \u043E\u043D\u0438 \u0431\u044B\u043B\u0438","\u0435\u0449\u0451 \u0441\u043E \u0432\u0440\u0435\u043C\u0451\u043D \u0418\u0432\u0430\u043D\u0430 \u0413\u0440\u043E\u0437\u043D\u043E\u0433\u043E."],rr=7e3,Vc=rr+350,sa=Vc+1650,Gu=15400,Wu=sa+Gu,ir="#8ffad1",Hu="#fff4d8";function Xu(){let i=document.createElement("canvas");i.width=1152,i.height=648,i.id="monitor",i.setAttribute("aria-hidden","true");let t=i.getContext("2d",{alpha:!1}),e=new tr(i);e.generateMipmaps=!1,e.minFilter=mn;let n=t.createRadialGradient(576,305,10,576,305,660);n.addColorStop(0,"#123a35"),n.addColorStop(1,"#040f12");let r=t.createLinearGradient(0,0,0,648);r.addColorStop(0,"#040d10"),r.addColorStop(.14,"#040d1000"),r.addColorStop(.86,"#040d1000"),r.addColorStop(1,"#040d10");function s(c,h,u,f=Hu){t.font=u,t.fillStyle=f,t.textAlign="center",t.fillText(c,576,h,1050)}function o(c,h,u){t.lineWidth=3,t.strokeStyle=ir,t.beginPath();for(let f=68;f<=1084;f+=2){let d=(f-576)/508,g=Math.exp(-5*d*d),_=Math.sin(55*d+u)*Math.cos(15*d-u*.43);t.lineTo(f,c+h*g*(_+.23*Math.sin(135*d+u)))}t.stroke()}function a(c=-1){let h=c>=sa;if(t.fillStyle=h?"#040d10":n,t.fillRect(0,0,1152,648),!h){t.fillStyle="#83e3c210";for(let u=0;u<1152;u+=36)t.fillRect(u,0,1,648);for(let u=0;u<648;u+=36)t.fillRect(0,u,1152,1);t.fillStyle=ir;for(let u of[32,1120])for(let f of[32,616])t.fillRect(u,f,u<576?38:-38,3),t.fillRect(u,f,3,f<324?38:-38);s("\u041A\u0410\u041D\u0410\u041B   05     /     \u0418\u0413\u0420\u041E\u0412\u0410\u042F \u0421\u0426\u0415\u041D\u0410",77,"bold 26px monospace",ir)}if(c<0)o(283,125,1),s("\u041E\u0416\u0418\u0414\u0410\u041D\u0418\u0415 \u0421\u0418\u0413\u041D\u0410\u041B\u0410",494,"bold 62px sans-serif");else if(c<Vc){let u=Math.min(1,c/rr);o(160,43,c*.005),s("\u0418\u0434\u0451\u0442 \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0441\u0438\u0433\u043D\u0430\u043B\u0430",275,"bold 64px sans-serif"),s("\u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430 \u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0446\u0435\u0432",351,"bold 64px sans-serif"),t.fillStyle="#335753",t.fillRect(108,410,936,22),t.fillStyle=ir,t.fillRect(108,410,936*u,22),s(Math.floor(u*100)+"%",550,"bold 82px monospace",ir)}else if(!h)o(240,98,3),s(Vu,442,"bold 91px sans-serif",ir);else{let u=714-(c-sa)/Gu*(820+(kc.length-1)*89);kc.forEach((f,d)=>s(f,u+d*89,d?"60px Georgia, serif":"bold 60px Georgia, serif",d?Hu:ir)),t.fillStyle=r,t.fillRect(0,0,1152,648)}e.needsUpdate=!0}a();function l(c){return c<Vc?Fx:c<sa?Vu:"\u0418\u0433\u0440\u043E\u0432\u0430\u044F \u0441\u0446\u0435\u043D\u0430. "+kc.join(" ")}return{texture:e,draw:a,description:l,panel:i}}var ee={x:1.36,y:-26.55,half:.53};function qu(i,t,e,n,r){let s=ee.x-i,o=ee.y-t,a=.2,l=(c,h)=>{if(Math.abs(c)>24-a||h>52.8-a||h<a&&Math.abs(c)>ee.half)return!1;for(let u=0;u<r.length;u+=4)if(c>r[u]-a&&c<r[u+2]+a&&h>r[u+1]-a&&h<r[u+3]+a)return!1;return!0};return l(s-e,o)&&(s-=e),l(s,o-n)&&(o-=n),[ee.x-s,ee.y-o]}function Ox(i){let t=i.createGain();t.gain.value=0,t.connect(i.destination);for(let[e,n]of[[60,.022],[120,.033],[120.38,.009]]){let r=i.createOscillator(),s=i.createGain();r.frequency.value=e,s.gain.value=n,r.connect(s).connect(t),r.start()}return t}function Yu(i,t,e){let n=Ox(i),r=new Audio;r.preload="auto";let s=i.createBiquadFilter();s.type="highshelf",s.frequency.value=6500,s.gain.value=-3;let o=i.createGain();o.gain.value=0,i.createMediaElementSource(r).connect(s).connect(o).connect(i.destination);let a=-1,l=!1,c,h=!1,u=0;function f(w){a=w,o.gain.setValueAtTime(0,i.currentTime),r.src=t[a].src}async function d(){let w=++u;h=!1;try{if(await r.play(),w!==u||!l)return;let b=.34*10**(t[a].trimDb/20);o.gain.setTargetAtTime(b,i.currentTime,.16)}catch(b){if(w!==u||!l)return;b.name==="NotAllowedError"?h=!0:e()}}r.onended=()=>{l&&(f(1-a),d())};function g(){l&&h&&d()}function _(){a<0&&!c&&f(Math.random()<.5?0:1)}function m(){clearTimeout(c),c=null,_(),r.error?f(a):r.ended&&f(1-a),l=!0,n.gain.setTargetAtTime(.08,i.currentTime,.1),d()}function p(w){++u,l=!1,clearTimeout(c),n.gain.setTargetAtTime(0,i.currentTime,.06),o.gain.setTargetAtTime(0,i.currentTime,w?.12:.01),w&&(a=-1),c=setTimeout(()=>{r.pause(),c=null},w?800:55)}return{prepare:_,start:m,stop:p,gesture:g}}var Ku=`
 varying vec3 P,N,C,L;
 varying vec2 U;
 uniform sampler2D pic,wood;
 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 void main(){
   vec3 local=vec3(${ee.x}-P.x,${ee.y}-P.y,P.z);
   vec3 n=normalize(N), eye=cameraPosition-P;
   float dist=length(eye);
   vec3 v=eye/dist;
   float fres=pow(max(0.,1.-abs(dot(n,v))),3.);
   vec3 col=C;
   vec3 extra=vec3(0.);
   float grain=.011;
   #if K==52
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
 }`;var{min:oa,max:Ds,abs:Us,atan2:zx,cos:Zu,sin:Hc,PI:$u}=Math,Jr=(i,t,e)=>oa(e,Ds(i,t));function Ui(i){return i=Jr(i,0,1),i*i*(3-2*i)}var aa=class{constructor({x:t,depth:e,pitch:n,start:r,count:s}){this.x=ee.x-t,this.y=ee.y-e,this.start=r,this.pitch=n,this.end=r+(s-1)*n,this.reset()}reset(){this.upper=!1,this.open=0,this.calling=!1,this.exited=!1,this.ride=null,this.wave=0,this.outside=!1,this.encounter=0}get callable(){return!this.upper&&!this.calling&&!this.ride&&!this.open}get sound(){return this.ride?"car":this.upper?this.exited?"goodbye":"car":"maze"}call(){this.callable&&(this.calling=!0,this.time=0)}swing(t){return Ui((this.wave-(t?.85+.058*(t-1):.15))/(t?.42:.69))}speed(t){if(!this.upper)return 2.12;let e=t-this.y;return e>this.end?2.12+4.38*Ui((e-this.end)/5):2.12+2.6*Ui((e-this.start)/7)*Ui((this.end-e)/7)}move(t,e,n,r,s){if(this.ride)return[t,e];let o=t-this.x,a=e-this.y;if(this.upper&&a>this.end+.12){let h=a-this.end,u=o+n,f=h+r;return r<0&&h<3&&h>1.24&&Us(o)<1.12&&(u-=Jr(u,-1,1)*oa(1,-r*1.35)),f<1.24&&u>-.88&&u<-.276&&(o<=-.88?u=-.88:o>=-.276?u=-.276:f=1.24),(u<-.276||u>.355)&&(f=Ds(.28,f)),[this.x+u,this.y+this.end+f]}if(!this.upper&&(this.open<1||a>=.2&&(a+r>=.2||Us(o+n)>.5)))return qu(t,e,n,r,s);let l=o+n,c=a+r;if(a<.2||c<.2){let h=a<-.55?.68:a<.2?.5:1.32;l=Jr(l,-h,h),Us(l)>.5&&c>-.55&&a<-.55&&(c=-.55),Us(l)>.5&&a>=.2&&(c=Ds(.2,c)),c=Ds(-2.01,c)}else if(this.upper&&(a<this.start-.3&&(l=Jr(l,-1.33,1.33)),c>=this.start-.3)){Us(l)>.355&&a<this.start-.3?c=this.start-.301:l=Jr(l,-.276,.355);let h=Ds(0,Math.ceil((a-this.start+.25)/this.pitch)),u=this.start+h*this.pitch;u<=this.end&&this.swing(h)<.95&&(c=oa(c,u-.26))}return[this.x+l,this.y+c]}tick(t,e,n=!1,r=1){let s=e[1]-this.y;if(this.calling&&(this.time+=t,this.open=Ui((this.time-.48)/1.22),this.open===1&&(this.calling=!1)),!this.ride&&this.open===1&&(s>.08&&(this.exited=!0),s<-.8&&this.exited&&(this.ride={from:e,down:this.upper},this.exited=!1,this.encounter=0,this.time=0)),this.ride){let{from:o,down:a}=this.ride,l=this.time+=t;this.open=1-Ui(l/1.23)+Ui((l-4.32)/1.18),l>=2.8&&(this.upper=!a),this.wave=0;let c=Ui(l/1.33),h=zx(-Hc(o[3]),Zu(o[3])),u=Hc($u*Jr((l-1.23)/3,0,1)),f=(a?-1:1)*u*(.049*Zu((l-1.23)*$u/3)+.0025*Hc(29*l));return l>=5.5&&(this.ride=null),[o[0]+(this.x-o[0])*c,o[1]+(this.y-1.37-o[1])*c,o[2]+(1.52-o[2])*c+f,o[3]+h*c,o[4]+(-.038-o[4])*c+.136*u,o[5]+((n?90:68)-o[5])*c]}return this.upper&&this.exited&&(this.wave=oa(9,this.wave+t),this.outside=s>this.end+.12,(this.outside||this.encounter>0)&&(this.encounter+=t*r)),null}};function Bx(i,t){let e=document.createElement("canvas");e.width=4*400,e.height=Math.ceil(t/4)*100;let n=e.getContext("2d");n.fillStyle="white",n.fillRect(0,0,e.width,e.height),n.fillStyle="#1d1521",n.textAlign="center",n.font="78px Arial, sans-serif";for(let r=0;r<t;r++){let s=(i-r).toLocaleString("en-US");n.fillText(s,200+400*(r%4),76+100*Math.floor(r/4),370)}return new tr(e)}function kx(){let i=document.createElement("canvas");i.width=384,i.height=128;let t=i.getContext("2d"),e=new tr(i),n;function r(s){let o=s.ride,a=o?Math.round(vn.clamp((s.time-1.23)/3,0,1)*37):0,l=o?o.down?37-a:a:s.upper?37:0,c=(o?.down?"\u25BC":o||s.calling?"\u25B2":"\u2022")+"  "+String(l).padStart(2,"0");n!==c&&(n=c,t.fillStyle="#130f0e",t.fillRect(0,0,384,128),t.shadowBlur=15,t.fillStyle=t.shadowColor="#ff9d42",t.textAlign="center",t.font="bold 97px monospace",t.fillText(c,192,99),e.needsUpdate=!0)}return{show:r,texture:e}}var Vx=`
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
 }`,Hx=`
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
 }`;function Gx({p:i,n:t,c:e,uv:n,i:r}){let s=new Ee;return s.setIndex(r),s.setAttribute("position",new Ue(i,3)),s.scale(1e-4,1e-4,1e-4),s.setAttribute("normal",new Bo(t,3,!0)),s.setAttribute("finish",new Es(e,4)),s.setAttribute("uv",new Es(n,2,!0)),s}function Ju(i,t,e,n){let r=new aa(i),{start:s,pitch:o,count:a,parts:l}=i,c=new Yn;c.position.set(r.x,r.y,0);let h=new R(r.x-.992,r.y+.067,1.2),u=kx(),f={screenMap:{value:u.texture},wood:{value:e},pile:{value:n},signs:{value:null},rows:{value:Math.ceil(a/4)},firstVisible:{value:0},origin:{value:new $t(r.x,r.y)},start:{value:s},pitch:{value:o},called:{value:0},upper:{value:0},lastDoor:{value:r.end}},d=X=>new be({vertexShader:Vx,fragmentShader:Hx,uniforms:f,side:We,defines:{LEAF:X}}),g=d(!1),_={},m=Math.ceil(35/o)+1;for(let[X,V]of Object.entries(l)){let j=Gx(V),nt=["gallery","leaf","jamb"].includes(X),it=nt?new Yr(j,X==="leaf"?d(!0):g,m*2+1):new me(j,g);nt&&(it.frustumCulled=!1,it.instanceMatrix.setUsage(Lu)),it.name=X,_[X]=it,c.add(it)}let{gallery:p,jamb:w,leaf:b,lobby:T,call:D,left:A,right:E,threshold:I}=_;I.position.y=r.end;let F=new jt,v=-1,y=-1;function O(X){f.signs.value||(f.signs.value=Bx(i.first,a));let V=Math.min(a-1,Math.round((X-s)/o));if(v===V&&y===r.wave)return;let j=Math.max(0,V-m),nt=Math.min(a,V+m+1);f.firstVisible.value=j,w.count=b.count=nt-j,p.count=Math.min(nt,a-1)-j;for(let it=j;it<nt;it++){let Vt=s+it*o;V!==v&&(F.makeTranslation(0,Vt,0),w.setMatrixAt(it-j,F),p.setMatrixAt(it-j,F)),F.makeRotationZ(r.swing(it)*Math.PI/2),F.setPosition(-.53,Vt-.034,0),b.setMatrixAt(it-j,F)}b.instanceMatrix.needsUpdate=!0,V!==v&&(p.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=!0),v=V,y=r.wave}function B(X,V){if(!r.outside||!t.mesh.visible)return 1;let j=t.mesh.position;return(.24+.76*vn.smoothstep(Math.hypot(j.x-X,j.y-V),22,55))*vn.smoothstep(t.pawDistance(X,V),8,13)}function k(X,V,j,nt,it){if(r.outside&&t.mesh.visible){let Vt=Math.min(6.7,t.pawDistance(X,V));t.pawDistance(X+j,V)<Vt&&(j=0),t.pawDistance(X+j,V+nt)<Vt&&(nt=0)}return r.move(X,V,j,nt,it)}function Z(X,V,j){c.visible=!0,t.mesh.visible=r.encounter>0&&j>r.y+r.end-35,t.mesh.visible&&t.giantStep(X,V,j,r,i.orbit),A.position.x=-.674*r.open,E.position.x=.674*r.open,u.show(r),D.visible=!r.upper,f.called.value=r.callable?0:1,f.upper.value=+r.upper,I.visible=r.upper,p.visible=w.visible=b.visible=T.visible=r.upper,r.upper&&O(j-r.y)}function z(){r.reset(),c.visible=t.mesh.visible=!1}return z(),{trip:r,button:h,car:c,giant:t.mesh,update:Z,hide:z,pace:B,move:k}}function ju(i,t,e){let r,s,o,a=0,l=!1,c=0,h=0,u=i.createGain();u.gain.value=.33,u.connect(i.destination);function f(){if(s||o)return;let m=a;o=fetch(t).then(p=>{if(!p.ok)throw Error("Missing audio");return p.arrayBuffer()}).then(p=>i.decodeAudioData(p)).then(p=>{m===a&&(o=null,s=p,l&&d())}).catch(()=>{m===a&&(o=null,l&&e())})}function d(){if(l=!0,!r){if(!s)return f();r=i.createBufferSource(),r.buffer=s,r.loop=!0,r.loopStart=0,r.loopEnd=177,r.connect(u),h=i.currentTime-c,r.start(0,c)}}function g(m){l=!1,r&&(c=(i.currentTime-h)%177,r.stop(),r.disconnect(),r=null),m&&(c=0)}function _(){g(!0),a++,o=s=null}return{prepare:f,play:d,stop:g,release:_}}function Qu(i){let t=i.createGain();t.connect(i.destination);let e=[];function n(){for(let l of e)l.stop();e=[]}function r(l,c,h,u,f,d){let g=i.createOscillator(),_=i.createGain();l+=i.currentTime,g.frequency.setValueAtTime(h,l),g.frequency.exponentialRampToValueAtTime(u,l+c*.75),_.gain.setValueAtTime(0,l),_.gain.linearRampToValueAtTime(f,l+d),_.gain.exponentialRampToValueAtTime(1e-5,l+c),g.connect(_).connect(t),g.start(l),g.stop(l+c),e.push(g)}function s(l){r(l,1.35,107,186,.034,.53),r(l+.02,1.28,204,290,.014,.38),r(l+1.05,.27,130,62,.05,.009)}function o(){n(),r(0,.15,820,460,.029,.006),s(.48)}function a(){n(),s(0),r(1.13,3.44,49,82,.087,1.64),r(1.32,3.04,99,166,.025,1.42),r(4.05,1.26,902,901,.048,.009),r(4.05,.86,2129,2126,.018,.006),s(4.32)}return{call:o,ride:a,stop:n}}var Xt=new R(-6.1,-13.925,0),tf=[0,-.065,.802],ef=[0,.19,.802],nf=i=>new R(...i).add(Xt),Wx=nf(tf),Gc=nf(ef),On=(i,t,e)=>vn.smoothstep(i,t,e),rf=`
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
  #endif`,sf=`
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
  #endif`;function Xx(){let i=new me(new jo(.008,.006,1,14,30,!0),new be({vertexShader:`varying vec2 U; void main(){U=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 U; void main(){
        float shine=pow(abs(cos(U.x*6.283+1.1)),12.);
        gl_FragColor=vec4(1.,.58+.32*shine,.045+.57*shine,1.);}`}));i.frustumCulled=!1,i.raycast=()=>{},i.visible=!1;let{position:t,uv:e}=i.geometry.attributes;function n(r,s,o){let a=On(o,7.99,8.19),l=On(o,5.45,5.65);if(i.visible=l>a,!!i.visible){for(let c=0;c<t.count;c++){let h=a+(1-e.getY(c))*(l-a),u=e.getX(c)*2*Math.PI,f=(.0086-.003*h)*(1+.072*Math.sin(29*h-o*26)),d=r.y+(Gc.y-r.y)*h;t.setXYZ(c,r.x+f*Math.sin(u),d+f*Math.cos(u),r.z+(s-r.z)*h*(.33+.67*h))}t.needsUpdate=!0}}return{mesh:i,pour:n}}function of(){let i={local:tf},t={local:ef},e=Xx(),n=new R(1,0,0),r=new $t(1,1),s=new R,o=new R;function a(l){let c=On(l,.66,1.62)-On(l,3.54,4.36),h=On(l,1.63,3.45),u=On(l,5.65,8.19),f=1.61*h*(1-On(l,3.47,4.23));n.set(1-h+u,f,l),t.pivot.rotation.y=f,o.set(.061,0,.257).applyEuler(t.pivot.rotation),t.pivot.position.copy(Gc),s.set(.465,.078,1.147).add(Xt).sub(o),t.pivot.position.lerp(s,c);let d=On(l,4.8,5.44)-On(l,8.24,9.13),g=1.91*(On(l,4.98,5.62)-On(l,7.95,8.68));i.pivot.rotation.x=-g,o.set(0,.02,.278).applyEuler(i.pivot.rotation),s.set(0,.15,1.15).add(Xt),i.pivot.position.copy(Wx).lerp(s.sub(o),d),s.copy(i.pivot.position).add(o),e.pour(s,.822+.221*u,l),r.set(1-d,1-c)}return{can:i,glass:t,jet:e.mesh,state:n,contact:r,update:a,handle:Gc.clone().add(new R(0,0,.24))}}var{sin:Xe,cos:hi,atan2:ui,hypot:Wc,min:Fs,max:jr,PI:af}=Math,{clamp:Ns,smoothstep:wn}=vn;function qx(i){let t=0;function e(f,d){let g=t+d*f.BYTES_PER_ELEMENT,_=new f(i.slice(t,g).buffer);return t=g,_}let n=JSON.parse(new TextDecoder().decode(e(Uint8Array,e(Uint32Array,1)[0]))),{vertices:r,faces:s,bones:o,samples:a}=n,l=e(Float32Array,o*a*16);function c(f,d,g,_,m=Float32Array){let p=new m(d*g);for(let w=0;w<g;w++){let b=e(f,d);for(let T=0;T<d;T++)T&&(b[T]+=b[T-1]),p[g*T+w]=b[T]/_}return p}let h=new Ee;function u(f,d,g){return new Me(c(f,r,d,g),d)}return h.setAttribute("position",u(Int16Array,3,640)),h.setAttribute("normal",u(Int8Array,3,127)),h.setAttribute("tint",u(Uint8Array,3,255)),h.setAttribute("binding",u(Uint8Array,3,1)),h.setAttribute("weight",u(Uint8Array,1,255)),h.setAttribute("shut",u(Int16Array,3,1200)),h.setIndex(new Me(c(Int32Array,s,3,1,r<65536?Uint16Array:Uint32Array),1)),h.boundingSphere=new gn(new R(0,0,23),53),{geometry:h,header:n,walk:l}}var Yx=`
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
`,Kx=`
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
`;function Zx(i,t){let e=new be({defines:{GIANT:t},transparent:!0,depthWrite:!1,uniforms:{paws:{value:i}},vertexShader:`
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
      float blot(vec2 xy,vec2 size){vec2 q=xy/size;return exp(-dot(q,q));}
      void main(){
        #ifdef GIANT
        if(world.z>.01) discard;
        #else
        bool rug=abs(world.x)<1.93 && abs(world.y-.075)<1.68;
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
      }`}),n=new Ee;n.setAttribute("position",new Ue([0,1].flatMap(s=>[-49,-58,s,49,-58,s,49,58,s,-49,58,s]),3)),n.setIndex([0,1,2,2,3,0,4,5,6,6,7,4]);let r=new me(n,e);return r.raycast=()=>{},r}var lf=(i,t)=>.016*wn(Fs(1.93-Math.abs(i),1.68-Math.abs(t-.075)),-.045,.045),Tn=new R(-2.165,2.36,.1),la=new R(-2.365,2.09,0),Xc=8,uf=4,ff=1.06,cf=ff*uf+1.78;function $x(i){let t=i.map(([s,o])=>new R(s,o,0));t.splice(7,0,new R(-2.19,1.11,0),new R(-2.49,1.71,0),la,new R(-2.086,1.75,0),new R(-1.62,1.34,0));let e=new Jo(t,!0),n=64;e.arcLengthDivisions=t.length*n;let r=e.getLengths();return{path:e,length:e.getLength(),stopAt:r[t.indexOf(la)*n]}}function df(i,t=!1){let e=qx(i),n=hf(e,t,!1);return n.makeGiant=()=>hf(e,!1,!0),n}function hf({geometry:i,header:t,walk:e},n,r){let{path:s,length:o,stopAt:a}=$x(t.route),l={value:1},c=-1,h=Xc,u=0,f=-1;function d(){l.value>0||f>=0||(h=Xc,f=0)}let g=Array.from({length:t.bones},()=>new jt),_=t.paws.map(()=>new R),m={value:new $t},p=new be({side:We,defines:{BONES:g.length,GIANT:r},uniforms:{pose:{value:g},blink:m},vertexShader:Yx,fragmentShader:Kx}),w=new me(i,p);w.name="\u041C\u044F\u0432\u0441",w.scale.setScalar(r?1:.01),w.add(Zx(_,r));let b=n?a-1.72:0,T=0,D=0,A=0,E=0,I=3.35,F=n?8:1.52,v=new R,y=new R,O=new R,B=new Nn(0,0,0,"ZYX"),k=new R,Z=new jt,z=new jt,X=new R,V=new gn(new R,.52),j=new qr,nt=new jt,it=!1,Vt=0;function Gt(at,wt,Dt,Tt){return Z.makeRotationFromEuler(B.set(wt,Dt,Tt)),Z.setPosition(at),Z.multiply(z.makeTranslation(-at.x,-at.y,-at.z))}function Y(at){s.getPointAt((b+1.02)%o/o,X);let wt=b-a,Dt=1-wn(Math.abs(wt),.91,2.38),Tt=.84*wn(wt,0,.94)+.41*wn(-wt,.35,1.16);X.x+=(-1.79+Tt-X.x)*Dt,X.y+=(1.31-Tt*.29-X.y)*Dt;let C=X.distanceTo(O);C<.79&&X.lerp(O,1-.79/jr(.001,C)),X.y=Fs(X.y,1.66);let Zt=O.x-X.x,Pt=O.y-X.y,It=Ns(360/af*Math.atan(jr(.412,.335/at)),44,102);return[X.x,X.y,.48,ui(Zt,Pt),ui(-.234-.045*Vt,Wc(Zt,Pt)),It]}function Q(at,wt,Dt){T+=at;let Tt=l.value;f>=0&&(f+=at,l.value=wn(f,0,.68),l.value===1&&(f=-1));let C=0,Zt=0,Pt=0,It=0;if(c<0){F-=at,F<-1.85&&(F=6.5+2.25*Xe(T*.47)),C=wn(Math.abs(F+.92),.56,1.28);let S=a-b;h&&f<0&&S>0&&(C*=Math.sqrt(Fs(1,S/.16)));let x=C*(.373+.048*Xe(T*1.35))*at;h&&f<0&&S>0&&S<=x?(b=a,c=0,u=0,C=0):b=(b+x)%o}if(c>=0){c+=at;let S=Fs(c,cf-c);It=wn(S,0,.7),Zt=wn(S,.23,1.03);let x=(c-.89)/ff;Pt=Zt*(.5-.5*hi(2*af*x));let N=Ns(Math.floor(x+.43),0,uf);N>u&&(h-=N-u,u=N,l.value=h/Xc),c>=cf&&(c=-1,F=-1.35)}let yt=w.position;s.getPointAt(b/o,yt),s.getTangentAt(b/o,v),yt.z=lf(yt.x,yt.y);let Wt=ui(v.x,-v.y);if(It){let S=ui(Tn.x-la.x,la.y-Tn.y)-Wt;Wt+=It*ui(Xe(S),hi(S)),v.set(Xe(Wt),-hi(Wt),0)}w.rotation.z=Wt,Vt=Zt,O.copy(yt).addScaledVector(v,.119+.093*Zt),V.center.copy(yt).z+=.23;let Rt=it;return it=Dt||!wt||j.setFromProjectionMatrix(nt.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse)).intersectsSphere(V),it?(s.getPointAt((b+.41)%o/o,y),lt(at,wt?.position,Dt,C,Zt,Pt)):Rt||Tt!==l.value}function mt(at,wt,Dt,Tt,{keys:C,repeat:Zt,fps:Pt}){let It=C.length-1,yt=It-Zt,Wt=Tt.encounter*Pt,Rt=jr(0,Math.floor((Wt-Zt)/yt)),S=Wt-Rt*yt,x=Math.floor(S),N=S-x,K=_t=>C[x][_t]+(C[x+1][_t]-C[x][_t])*N;w.position.set(Tt.x+K(0),Tt.y+Tt.end+K(1),0);let J=w.rotation.z=K(2);T+=at*.67,b=(K(3)+Rt*(C[It][3]-C[Zt][3]))*.01;let q=w.position;return v.set(Xe(J),-hi(J),0),y.copy(q).addScaledVector(v,24),O.copy(q).addScaledVector(v,13),X.set(wt,Dt,1.52),lt(at,X,!1,1,0,0)}function lt(at,wt,Dt,Tt,C,Zt){let Pt=w.position,It=w.rotation.z,yt=b*100/t.stride%1*t.samples,Wt=Math.floor(yt),Rt=(Wt+1)%t.samples,S=g.length*16,x=yt-Wt;T>I+.125&&(I=T+3.46+.76*Xe(T*2.52)),E=Dt?E+at:0;let N=1-wn(Math.abs(T-I),.012,.118),K=1-wn(Math.abs(E-1.55),.124,.258);m.value.set(jr(N,Zt*.85),jr(N,K,Zt*.85));for(let vt=0;vt<g.length;vt++){let rt=g[vt].elements;for(let Ft=0;Ft<16;Ft++){let Ct=vt*16+Ft,se=e[Wt*S+Ct]*(1-x)+e[Rt*S+Ct]*x;rt[Ft]=Tt*se+(1-Tt)*(Ft%5===0?1:0)}}let J=wt?wt.x-O.x:-.7,q=wt?wt.y-O.y:-2.95,_t=Wc(J,q),ot=(J*v.x+q*v.y)/jr(.001,_t),dt=r?1:wn(ot,-.2,.72)*(1-wn(_t,3.8,5.6)),Jt=ui(J,-q)-It,tt=ui(y.x-Pt.x,Pt.y-y.y)-It,gt=at?1-Math.exp(-at*5):1;D+=(dt*Ns(Xe(Jt)*.76,-.54,.54)+Xe(tt)*.45+.06*Xe(T*2.07)-D)*gt,A+=((r?-Ns(ui(32,_t),0,.53):Dt?.034:.063+dt*Ns(ui((wt?.z??1.4)-.33,_t)*.78,0,.49))-A)*gt,k.fromArray(t.head).applyMatrix4(g[1]);let Nt=.047*Xe(T*1.91)+.13*(1-Tt)*hi(T*2.75);Gt(k,(1-C)*(-.22*(1-Tt)-A+.025*Xe(T*2.44))+C*.79+Zt*.16,Nt*(1-C),D*(1-C)+.065*C*Xe(T*4.6)),C>0&&(Z.elements[13]-=10.6*C+1.5*Zt,Z.elements[14]-=9.4*C+3.45*Zt),g[1].premultiply(Z);for(let vt of t.ears)g[vt].premultiply(Z);if(t.ears.forEach((vt,rt)=>{let Ft=rt?1:-1,Ct=Math.pow(.5+.5*hi(T*2.73+rt*1.5),36);k.set(10*Ft,-21.2,43.2).applyMatrix4(g[vt]),g[vt].premultiply(Gt(k,0,Ft*Ct*.11,0))}),C>0){let vt=.216*C+.041*Zt;g[0].premultiply(Gt(k.set(0,13,18),vt,0,0));for(let[rt,,Ft]of t.paws){if(Ft>0)continue;let Ct=1-2*vt;z.makeScale(1,1,Ct),z.elements[14]=3.8*(1-Ct),g[rt-1].premultiply(z),g[rt-2].premultiply(z)}}k.set(0,17,17);for(let vt=t.tail;vt<g.length;vt++){let rt=(vt-t.tail)/(g.length-t.tail);g[vt].premultiply(Gt(k,0,0,rt*.32*Xe(T*2.44-.86*rt)))}return t.paws.forEach(([vt,rt,Ft,Ct],se)=>{let P=_[se].set(rt,Ft,Ct).applyMatrix4(g[vt]);if(r)return;let ht=lf(Pt.x+.01*(hi(It)*P.x-Xe(It)*P.y),Pt.y+.01*(Xe(It)*P.x+hi(It)*P.y));g[vt].elements[14]+=100*(ht-Pt.z)}),!0}function Ut(at,wt){let Dt=at-w.position.x,Tt=wt-w.position.y,C=hi(w.rotation.z),Zt=Xe(w.rotation.z),Pt=C*Dt+Zt*Tt,It=C*Tt-Zt*Dt+1.25,yt=1/0;for(let Wt of _)yt=Fs(yt,Wc(Pt-Wt.x,It-Wt.y));return yt}return r?{mesh:w,giantStep:mt,pawDistance:Ut}:(Q(0,null,!1),{mesh:w,update:Q,followPose:Y,food:l,refill:d})}var pf=`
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
`;var mf=`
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
  #endif`;function gf(i,t){let{position:e,uv:n}=i.geometry.attributes,r=[];for(let l=0;l<t.length;l++)t[l]===79&&!n.getX(l)&&!n.getY(l)&&r.push(e.getX(l),e.getY(l),e.getZ(l)+.0165);let s=new Ee;s.setAttribute("position",new Ue(r,3));let o=new be({uniforms:{height:{value:1}},transparent:!0,blending:Io,depthWrite:!1,vertexShader:`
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
    }`}),a=new $o(s,o);a.raycast=()=>{},a.onBeforeRender=l=>{o.uniforms.height.value=l.domElement.height},i.add(a)}var xn=Uint8Array,Qr=Uint16Array,Jx=Int32Array,vf=new xn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),xf=new xn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),jx=new xn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_f=function(i,t){for(var e=new Qr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var r=new Jx(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)r[s]=s-e[n]<<5|n;return{b:e,r}},yf=_f(vf,2),Mf=yf.b,Qx=yf.r;Mf[28]=258,Qx[258]=28;var bf=_f(xf,0),t_=bf.b,j_=bf.r,Kc=new Qr(32768);for(re=0;re<32768;++re)fi=(re&43690)>>1|(re&21845)<<1,fi=(fi&52428)>>2|(fi&13107)<<2,fi=(fi&61680)>>4|(fi&3855)<<4,Kc[re]=((fi&65280)>>8|(fi&255)<<8)>>1;var fi,re,Os=(function(i,t,e){for(var n=i.length,r=0,s=new Qr(t);r<n;++r)i[r]&&++s[i[r]-1];var o=new Qr(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new Qr(1<<t);var l=15-t;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=t-i[r],u=o[i[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Kc[u]>>l]=c}else for(a=new Qr(n),r=0;r<n;++r)i[r]&&(a[r]=Kc[o[i[r]-1]++]>>15-i[r]);return a}),zs=new xn(288);for(re=0;re<144;++re)zs[re]=8;var re;for(re=144;re<256;++re)zs[re]=9;var re;for(re=256;re<280;++re)zs[re]=7;var re;for(re=280;re<288;++re)zs[re]=8;var re,Sf=new xn(32);for(re=0;re<32;++re)Sf[re]=5;var re;var e_=Os(zs,9,1);var n_=Os(Sf,5,1),qc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},zn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Yc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},i_=function(i){return(i+7)/8|0},r_=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new xn(i.subarray(t,e))};var s_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Bn=function(i,t,e){var n=new Error(t||s_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Bn),!e)throw n;return n},o_=function(i,t,e,n){var r=i.length,s=n?n.length:0,o=r*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,_=t.m,m=t.n;if(!r||h&&!d)return a?new xn(0):e.subarray(0,t.b||0);a&&(e=new xn(r*3));var p=function(Dt){var Tt=e.length;if(Dt>Tt){var C=new xn(Math.max(Tt*2,Dt));C.set(e),e=C}};do{if(!d){h=zn(i,u,1);var w=zn(i,u+1,3);if(u+=3,w)if(w==1)d=e_,g=n_,_=9,m=5;else if(w==2){var A=zn(i,u,31)+257,E=zn(i,u+10,15)+4,I=A+zn(i,u+5,31)+1;u+=14;for(var F=new xn(I),v=new xn(19),y=0;y<E;++y)v[jx[y]]=zn(i,u+y*3,7);u+=E*3;for(var O=qc(v),B=(1<<O)-1,k=Os(v,O,1),y=0;y<I;){var Z=k[zn(i,u,B)];u+=Z&15;var b=Z>>4;if(b<16)F[y++]=b;else{var z=0,X=0;for(b==16?(X=3+zn(i,u,3),u+=2,z=F[y-1]):b==17?(X=3+zn(i,u,7),u+=3):b==18&&(X=11+zn(i,u,127),u+=7);X--;)F[y++]=z}}var V=F.subarray(0,A),j=F.subarray(A);_=qc(V),m=qc(j),d=Os(V,_,1),g=Os(j,m,1)}else Bn(1);else{var b=i_(u)+4,T=i[b-4]|i[b-3]<<8,D=b+T;if(D>r){l&&Bn(0);break}c&&p(f+T),e.set(i.subarray(b,Math.min(D,b+e.length-f)),f),t.b=f+=T,t.p=u=D*8,t.f=h;continue}if(u>o){l&&Bn(0);break}}c&&p(f+131072);for(var nt=(1<<_)-1,it=(1<<m)-1,Vt=u;;Vt=u){var z=d[Yc(i,u)&nt],Gt=z>>4;if(u+=z&15,u>o){l&&Bn(0);break}if(z||Bn(2),Gt<256)e[f++]=Gt;else if(Gt==256){Vt=u,d=null;break}else{var Y=Gt-254;if(Gt>264){var y=Gt-257,Q=vf[y];Y=zn(i,u,(1<<Q)-1)+Mf[y],u+=Q}var mt=g[Yc(i,u)&it],lt=mt>>4;mt||Bn(3),u+=mt&15;var j=t_[lt];if(lt>3){var Q=xf[lt];j+=Yc(i,u)&(1<<Q)-1,u+=Q}if(u>o){l&&Bn(0);break}c&&p(f+131072);var Ut=f+Y;if(f<j){var at=s-j,wt=Math.min(j,Ut);for(at+f<0&&Bn(3);f<wt;++f)e[f]=n[at+f]}for(;f<Ut;++f)e[f]=e[f-j]}}t.l=d,t.p=Vt,t.b=f,t.f=h,d&&(h=1,t.m=_,t.d=g,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&a?r_(e,0,f):e.subarray(0,f)};var a_=new xn(0);var l_=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Bn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},c_=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function ca(i,t){var e=l_(i),n=i.length-e-8,r=c_(i);return(n<0||r>n*1032)&&Bn(6,"invalid gzip data"),o_(i.subarray(e,-8),{i:2},t&&t.out||new xn(r),t&&t.dictionary)}var h_=typeof TextDecoder<"u"&&new TextDecoder,u_=0;try{h_.decode(a_,{stream:!0}),u_=1}catch{}var Di=document.querySelector("#vinyl"),ha=document.querySelector("#track"),Zc=ha.querySelector("a"),Cf=encodeURIComponent("\u041C\u0430\u043A\u0441 \u041A\u043E\u0440\u0436 \u0416\u0438\u0442\u044C \u0432 \u043A\u0430\u0439\u0444"),wf="https://itunes.apple.com/search?term="+Cf+"&entity=song&limit=20&callback=receive&country=",f_="https://api.deezer.com/search?q="+Cf+"&output=jsonp&callback=receive",Tf=i=>String(i).toLowerCase().replace(/[^a-zа-яё]/g,"");function d_(i){for(let t of i?.results||i?.data||[]){let e=Tf(t.trackName||t.title),n=Tf(t.artistName||t.artist?.name);if(!["\u043C\u0430\u043A\u0441\u043A\u043E\u0440\u0436","maxkorzh","makskorzh"].includes(n)||!["\u0436\u0438\u0442\u044C\u0432\u043A\u0430\u0439\u0444","zhitvkayf","zhitvkaif"].includes(e))continue;let r=t.previewUrl||t.preview,s=t.trackViewUrl||t.link;if(/^https:\/\/[\w.-]+\.(mzstatic\.com|apple\.com|dzcdn\.net|deezer\.com)\//i.test(r)&&/^https:\/\/[\w.-]+\.(apple|deezer)\.com\//i.test(s))return{audio:r,page:s,provider:t.previewUrl?"iTunes":"Deezer"}}return null}function p_(i){return new Promise((t,e)=>{let n=document.createElement("iframe");n.hidden=!0,n.setAttribute("sandbox","allow-scripts");function r(a){clearTimeout(s),window.removeEventListener("message",o),n.remove(),a?t(a):e(new Error("Preview unavailable"))}let s=setTimeout(()=>r(null),6500);function o(a){a.source===n.contentWindow&&r(d_(a.data))}window.addEventListener("message",o),n.srcdoc='<script>function receive(data){parent.postMessage(data,"*")}<\/script><script src="'+i+'" onerror="receive(null)"><\/script>',document.body.append(n)})}var sr=null,ua,$c=0,tn,Af,Ef="\u0424\u0440\u0430\u0433\u043C\u0435\u043D\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C.";function Rf(){if(!(sr||ua&&Date.now()<$c)){$c=Date.now()+18e4,ua=[];for(let i of[wf+"kz",f_,wf+"us"]){let t={};t.ready=p_(i).then(e=>t.track=e,()=>null),ua.push(t)}}}function or(i,t){clearTimeout(Af),ha.hidden=!i,ha.querySelector("span").textContent=i,Zc.hidden=!t,t?(Zc.textContent=t.provider+" \u2197",Zc.href=t.page):i&&(Af=setTimeout(()=>ha.hidden=!0,5e3))}function di(i=""){let t=tn;tn=null,clearTimeout(t?.timeout),t?.audio?.pause(),Di.textContent="\u25B6\uFE0E "+(sr?.action??"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0435\u0441\u043D\u044E"),Di.setAttribute("aria-pressed","false"),De.playing=!1,De.onchange(),or(i)}function m_(i,t,e){i!==(sr?.source??null)&&(sr=i?{source:i,title:t,action:e}:null,di())}async function g_(){let i=new Audio(sr.source),t={audio:i};tn=t,Di.textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026";let e=()=>{t===tn&&di("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.")};i.onerror=e,i.onended=i.onpause=()=>{t===tn&&di()},i.onplaying=()=>{if(t!==tn)return i.pause();Di.textContent="\u25A0 \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C",Di.setAttribute("aria-pressed","true"),or(sr.title),De.playing=!0,De.onchange()};try{await i.play()}catch{e()}}async function v_(){return tn?di():sr?g_():(Rf(),tn={sources:ua,tried:new Set},Di.textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026",Pf(tn))}async function Pf(i){let t=s=>s&&!i.tried.has(s.audio),e=i.sources.map(s=>s.track).find(t);if(e||(e=await Promise.any(i.sources.map(async s=>{let o=await s.ready;if(!t(o))throw new Error("No other preview");return o})).catch(()=>null)),tn!==i)return;if(!e)return $c=0,di(Ef);i.tried.add(e.audio);let n=new Audio(e.audio);i.audio=n;function r(){i!==tn||i.audio!==n||(clearTimeout(i.timeout),i.audio=null,n.pause(),De.playing?di(Ef):Pf(i))}i.timeout=setTimeout(r,7500),n.onerror=r,n.onended=n.onpause=()=>{tn===i&&i.audio===n&&di()},n.onplaying=()=>{if(tn!==i||i.audio!==n)return n.pause();De.playing||(clearTimeout(i.timeout),i.timeout=setTimeout(()=>{tn===i&&i.audio===n&&di()},3e4),Di.textContent="\u25A0 \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C",Di.setAttribute("aria-pressed","true"),or("\u041C\u0430\u043A\u0441 \u041A\u043E\u0440\u0436 \xB7 \u0416\u0438\u0442\u044C \u0432 \u043A\u0430\u0439\u0444 \xB7 \u0424\u0440\u0430\u0433\u043C\u0435\u043D\u0442 \u043E\u0442",e),De.playing=!0,De.onchange())};try{await n.play()}catch(s){if(i!==tn)return;s.name==="NotAllowedError"?di("\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u0437\u0432\u0443\u043A\u0430"):r()}}var De={select:m_,prepare:Rf,toggle:v_,playing:!1,onchange:()=>{}};var Be=document.querySelector("#reader"),es=Be.querySelector(".volume"),If=Be.querySelector(".previous"),Lf=Be.querySelector(".next"),x_=Be.querySelector("output"),Bs=matchMedia("(prefers-reduced-motion: reduce)"),__=`<svg class="playing-card" viewBox="0 0 180 260" role="img" aria-label="\u0421\u0435\u043C\u0451\u0440\u043A\u0430 \u0431\u0443\u0431\u0435\u043D">
  <rect x="1" y="1" width="178" height="258" rx="11" fill="#fffffa" stroke="#c3b39b"/>
  <g fill="#cf1728">
    <g id="corner"><text x="10" y="31" font-family="Georgia,serif" font-size="32">7</text><path d="M18 36l7 10-7 10-7-10z"/></g>
    <use href="#corner" transform="rotate(180 90 130)"/>
    ${[[53,49],[127,49],[90,90],[53,130],[127,130],[53,211],[127,211]].map(([i,t])=>`<path transform="translate(${i} ${t})" d="M0 -23 L16 0 0 23 -16 0Z"/>`).join("")}
  </g>
</svg>`,fa=['<div class="emboss"><span>\u2662</span><strong>\u041B\u0415\u0422\u041E\u041F\u0418\u0421\u042C<br>\u041A\u041E\u0420\u0415\u0428\u0415\u0419</strong><small>\u25C6</small></div>','<div class="print selfie"><img data-file="album.jpg" alt="\u0427\u0435\u0442\u0432\u0435\u0440\u043E \u0434\u0440\u0443\u0437\u0435\u0439 \u043D\u0430 \u043D\u043E\u0447\u043D\u043E\u0439 \u0443\u043B\u0438\u0446\u0435"></div>','<strong class="name">MEHMET<br>YILMAZ</strong>','<div class="print toast"><img data-file="album.jpg" alt="\u0420\u0436\u0430\u043D\u044B\u0435 \u0433\u0440\u0435\u043D\u043A\u0438"></div>','<div class="print stamp"><img data-file="stamp.jpg" alt="\u041A\u0440\u0430\u0441\u043D\u043E-\u0441\u0438\u043D\u0438\u0439 \u043F\u043B\u0430\u043A\u0430\u0442"></div>','<div class="print logo"><img data-file="album.jpg" alt="\u041C.\u0412\u0438\u0434\u0435\u043E"><span>\u041A\u043E\u043D\u0442\u043E\u0440\u0430 \u043F\u0438\u0434\u043E\u0440\u0430\u0441\u043E\u0432</span></div>','<div class="print kitten"><img data-file="album.jpg" alt="\u0420\u044B\u0436\u0438\u0439 \u043A\u043E\u0442\u0451\u043D\u043E\u043A"></div>',__,'<strong class="quantum">\u041A\u0412\u0410\u041D\u0422\u041E\u0412\u041E\u0415<br>\u0411\u0415\u0421\u0421\u041C\u0415\u0420\u0422\u0418\u0415</strong>','<div class="print snow"><img data-file="pub.jpg" alt="\u0421\u043E\u0431\u0430\u043A\u0430 \u0432 \u0441\u043D\u0435\u0433\u0443"></div>','<div class="print balloon"><img data-file="pub.jpg" alt="\u0414\u0440\u0443\u0433 \u0441 \u0431\u0435\u043B\u044B\u043C \u0432\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u043C \u0448\u0430\u0440\u043E\u043C"></div>','<figure class="tactics"><div class="print hand"><img data-file="pub.jpg" alt="\u0420\u0443\u043A\u0430 \u0443 \u043A\u0440\u0430\u044F \u0441\u0442\u043E\u043B\u0430"></div><figcaption>\u0422\u0410\u041A\u0422\u0418\u041A\u0410 \u041F\u0420\u0418\u0413\u041E\u0416\u0418\u041D\u0410</figcaption></figure>','<figure class="park"><div class="print"><img data-file="pines.jpg" alt="\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0430\u043B\u043B\u0435\u044F \u0441 \u0432\u044B\u0441\u043E\u043A\u0438\u043C\u0438 \u043F\u0438\u043D\u0438\u044F\u043C\u0438"></div><figcaption>\u042D\u0442\u043E \u0447\u0442\u043E \u044F \u0432\u0438\u0436\u0443 \u043F\u043E\u0441\u043B\u0435 \u043A\u0435\u043A\u0441\u043E\u0432</figcaption></figure>','<div class="print chat first"><img data-file="group.webp" alt="\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0412\u0430\u043B\u0435\u0440\u0438\u044F \u041E\u0440\u043B\u043E\u0432\u0430"></div>','<div class="print chat second"><img data-file="group.webp" alt="\u041F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0430 \u0412\u0430\u043B\u0435\u0440\u0438\u044F \u0438 \u0412\u044F\u0447\u0435\u0441\u043B\u0430\u0432\u0430"></div>','<div class="print chat notice"><img data-file="group.webp" alt="\u0412\u0430\u043B\u0435\u0440\u0438\u0439 \u041E\u0440\u043B\u043E\u0432 \u043F\u043E\u043A\u0438\u043D\u0443\u043B(\u0430) \u0433\u0440\u0443\u043F\u043F\u0443"></div>'],ar=fa.map((i,t)=>{let e=document.createElement("div");return e.className="leaf",e.dataset.page=t,e.innerHTML=i+(t?`<small class="folio">${t}</small>`:""),e});async function Uf(i){await Promise.all(ar.map(async t=>{let e=t.querySelector("img");e&&(e.decoding="sync",e.draggable=!1,e.src=i(e.dataset.file),await e.decode())}))}var lr=[[0],[1]];for(let i=2;i<fa.length;i+=2)lr.push(i+1<fa.length?[i,i+1]:[i]);var da=es.querySelector(".binding"),ks=document.createElement("div");ks.className="lining left";ks.setAttribute("aria-hidden","true");ks.append(document.querySelector("h1 .mark").cloneNode(!0));var Df=ks.cloneNode(!0);Df.className="lining right";ar.forEach((i,t)=>i.classList.add(t&&t%2===0?"left":"right"));var _n,$n,Zn,Nf;function Jc(i){let[t,e]=lr[i];return i?e?[ar[t],ar[e]]:t===1?[ks,ar[t]]:[ar[t],Df]:[null,ar[0]]}function pa(i){_n=i;let t=lr[i];es.dataset.layout=i?"open":"cover",da.style.transform="",da.replaceChildren(...Jc(i).filter(Boolean)),If.disabled=!i,Lf.setAttribute("aria-label",i===lr.length-1?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430 \u043F\u043E\u043B\u043A\u0443":"\u0414\u0430\u043B\u0435\u0435"),x_.textContent=i?t.join(" \u2013 ")+" / "+(fa.length-1):"\u041E\u0431\u043B\u043E\u0436\u043A\u0430"}function Ff(i,t,e){return Bs.matches||!es.animate?Promise.resolve():es.animate([{transform:i},{transform:t}],{duration:e,easing:"ease-in-out"}).finished}function Of(){let i=document.querySelector("#read").getBoundingClientRect();return`translate(${i.left+i.width/2-innerWidth/2}px,${i.top-innerHeight/2}px) rotateY(76deg) scale(.12)`}function jc(i){let t=Math.min(_n,i),e=Math.max(_n,i),[n,r]=Jc(t),[s,o]=Jc(e),a=document.createElement("div");a.className="sheet",a.append(r,s);let l=document.createElement("div");l.className="page-shadow",da.replaceChildren(...[n,o,l,a].filter(Boolean));let c=t===0;return h=>{let u=i>_n?h:1-h,f=Math.sin(u*Math.PI),d=c?0:f;c&&(da.style.transform=`translateX(${-25*(1-u)}%)`),a.style.transform=`rotateY(${-180*u}deg) skewY(${-2*d}deg)`,a.style.setProperty("--bow",4*d+"%"),a.style.setProperty("--shade",f),l.style.opacity=c&&u>.5?0:f*.55;let g=Math.cos(u*Math.PI)*(1+.55*f);l.style.transform=`scaleX(${Math.max(-1,Math.min(1,g))})`}}function zf(i,t,e,n){return Bs.matches||t===e?Promise.resolve():new Promise(r=>{let s=performance.now();function o(a){let l=Math.max(0,Math.min(1,(a-s)/n));i(t+(e-t)*l*l*(3-2*l)),l<1?requestAnimationFrame(o):r()}requestAnimationFrame(o)})}async function ts(i,t){if($n||Zn||_n+i<0)return;if(_n+i===lr.length)return Qc();$n=!0;let e=_n+i;if(!Bs.matches){let n=t?.progress??0,r=t?.render??jc(e);r(n),await zf(r,n,i?1:0,i?420-n*260:170)}pa(e),$n=!1}async function Qc(){if(!$n){if(ma(),$n=!0,_n&&!Bs.matches){let i=jc(0);i(0),await zf(i,0,1,420),pa(0)}await Ff("none",Of(),285),Be.close(),Nf(),$n=!1}}async function Bf(i,t=0){Be.open||$n||(Nf=i,$n=!0,pa(Math.max(0,lr.findIndex(e=>e.includes(t)))),Be.showModal(),await Ff(Of(),"none",300),$n=!1)}If.onclick=()=>ts(-1);Lf.onclick=()=>ts(1);Be.querySelector(".put-back").onclick=Qc;Be.oncancel=i=>{i.preventDefault(),Qc()};Be.onkeydown=i=>{(i.key==="ArrowRight"||i.key==="ArrowLeft")&&(i.preventDefault(),ts(i.key==="ArrowRight"?1:-1))};function ma(){Zn&&(clearTimeout(Zn.timer),Zn.zoom?.classList.remove("magnified"),Zn.render&&pa(_n),Zn=null)}Be.oncontextmenu=i=>i.preventDefault();Be.onpointerdown=i=>{if($n||!i.isPrimary||i.button!==0||i.target.closest("button"))return;let t=i.target.closest(".leaf"),e={id:i.pointerId,x:i.clientX,y:i.clientY,width:es.clientWidth/2};Zn=e,Be.setPointerCapture(i.pointerId),!(!t||!_n)&&(e.timer=setTimeout(()=>{let n=Math.min(1.95,(innerWidth-24)/t.offsetWidth,(innerHeight-36)/t.offsetHeight);if(n<=1.05)return;e.zoom=t;let r=t.getBoundingClientRect();t.style.setProperty("--shift",(innerHeight-r.height)/2-r.top+"px"),t.style.setProperty("--scale",n),t.classList.add("magnified")},350))};Be.onpointermove=i=>{let t=Zn;if(t?.id!==i.pointerId||t.zoom)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(Math.hypot(e,n)>8&&clearTimeout(t.timer),!Bs.matches){if(!t.render){if(Math.abs(e)<10||Math.abs(e)<Math.abs(n)||(t.step=e<0?1:-1,!lr[_n+t.step]))return;t.render=jc(_n+t.step)}t.progress=Math.max(0,Math.min(1,-e*t.step/(1.45*t.width))),t.render(t.progress)}};Be.onpointercancel=ma;Be.onlostpointercapture=ma;Be.onpointerup=i=>{let t=Zn;if(t?.id!==i.pointerId)return;if(t.zoom)return ma();clearTimeout(t.timer),Zn=null;let e=i.clientX-t.x,n=i.clientY-t.y,r=Math.abs(e)>30&&Math.abs(e)>Math.abs(n);if(t.render)return ts(r&&e*t.step<0?t.step:0,t);if(r)return ts(e<0?1:-1);if(Math.hypot(e,n)<10){let s=es.getBoundingClientRect();i.clientY>=s.top&&i.clientY<=s.bottom&&ts(_n&&i.clientX<innerWidth/2?-1:1)}};var ne=i=>document.querySelector(i),En=ne("#scene"),Jn=ne("#pin"),jn=ne("#modal"),ns=ne("#photo"),vi=ne("#stick"),qf=ne("nav"),Yf=[...qf.querySelectorAll("button")],os,{sin:as,cos:Ni,min:xi,max:Ae,PI:ct,hypot:qe}=Math,Lt=(i,t,e)=>Ae(t,xi(e,i)),Fi=new Ko,xe=new je(60,1,.025,20);xe.up.set(0,0,1);var Gn=56,Vn,An,qt,ga=0,hr,ke,_a=!1,Bt=0,Ze=!0,kf=0,St,kt,en,cn,rn,dr,ih=[[],["city","zenit","naruto"],["rubin","spartak","rice"],["zenit","titan","naruto-event"],["loko","noize","travel"],[],["kuroko","zenit"]],y_=["landscape","valera","damir","titan-yard","stadium",null,"petersburg"],th=i=>i==="landscape.jpg"?"art/landscape.jpg?v=30":i==="damir.jpg"?"art/damir.jpg?v=22":i==="loko.jpg"?"art/loko.jpg?v=21":"art/"+i,ya=["friends.jpg","landscape.jpg","can.jpg","receipt.jpg","mn.png","ta.png","bu.png","mow.png","rug.png","wood.jpg","poster.jpg","referee.jpg","valera.jpg","damir.jpg","bag.png","titan-yard.jpg","stadium.jpg","brews.jpg","jersey.png","flock.webp","pile.webp","baffle.webp","petersburg.jpg","kirill.jpg","spaten.png","spe.png","sprig.png","only.png","myavs.png","note.png","expectation.jpg",...new Set(ih.flat().map(i=>i+".jpg"))],M_=`
 uniform vec3 drink;
 uniform float food;
 attribute vec3 tint, light;
 varying vec3 P,N,C,L;
 varying vec2 U;
 void main(){
  vec3 vertex=position;
  U=uv;
  ${rf}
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
 }`,b_=`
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
   vec3 key=normalize(vec3(.35,.68,.66));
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
  ${sf}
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
    // Keep the illustration monochrome under the amber room lights.
    float occlusion=clamp(dot(L,vec3(.39,.43,.18)),0.,1.15);
    float diffuse=dot(n,normalize(vec3(-.52,-.72,.59)));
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
  ${pf}
  ${mf}
  vec3 rgb=col*light+highlight+grain*speck;
  rgb=mix(rgb,1.-.15*exp(-max(rgb-.85,0.)/.15),step(.85,rgb));
  gl_FragColor=vec4(rgb,1.);
 }`,Gs=[],Ma=["\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043A\u043E\u0440\u0435\u0448\u0435\u0439","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0412\u0430\u043B\u0435\u0440\u044B","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0414\u0430\u043C\u0438\u0440\u0430","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0421\u043B\u0430\u0432\u044B","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0421\u0435\u0440\u0433\u0435\u044F","\u0417\u0430\u043A\u0443\u043B\u0438\u0441\u044C\u0435","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u041A\u0438\u0440\u0438\u043B\u043B\u0430"],ba={friends:[0,0],valera:[1,9],damir:[2,15],slava:[3,26],sergey:[4,36],kirill:[6,57]},Pe=ne("#portal"),Hn=Xu(),Sa=new R(.28,-21.039,1.203),ce=null,Ws=[{x:-1.54,y:-2.95,handleX:-1.16,local:[-2.15,-2.95],direction:-1,approach:[8,11],arrive:[9,12]},{x:-2.21,y:-8.85,handleX:-2.58,local:[1.6,2.95],direction:1,approach:[14,16],arrive:[15,17]},{x:-2.21,y:-14.75,handleX:-2.58,local:[1.6,2.95],direction:1,approach:[25,27],arrive:[26,28]},{x:-2.21,y:-20.65,handleX:-2.58,local:[1.6,2.95],direction:1,approach:[35,37],arrive:[36,38]}];Ws.forEach((i,t)=>{i.from=t,i.to=t+1});var qs={from:2,to:6,x:-3.05,y:-13.35,local:[3.05,2.16],direction:1,approach:[58,59],arrive:[57,60]},Kf=[...Ws,qs],Ye=of(),Fe=null,Vs=new R,Ve=null,ue={leaves:[-1,1].map(i=>({side:i,local:[2.562,-1.23+i*.81]})),open:!1,tween:null,handle:new R(2.54,-1.23,.493),top:new R(2.54,-1.23,.758)},Ke={local:[.976,2.337],open:!1,tween:null,handle:new R(-.322,-14.05,.912)},xt=0,Se=null,cr=null,Zf=0,$f=0;function S_(i,t,e){let n=e===5,r=0;function s(A,E){let I=new A(i.buffer.slice(r,r+A.BYTES_PER_ELEMENT*E));return r+=I.byteLength,I}let[o,a]=s(Uint32Array,2),l=new Ee;function c(A,E,I,F=!1){let v=A!=="position",y=v?new E(I*o):new Float32Array(I*o);for(let O=0;O<I;O++){let B=s(E,o);for(let k=0;k<o;k++)F&&k&&(B[k]+=B[k-1]),y[k*I+O]=v?B[k]:B[k]/(n?2e3:9e3)}l.setAttribute(A,new Me(y,I,v))}c("position",n?Int32Array:Int16Array,3,!0),c("normal",Int8Array,3,!0),c("uv",Uint16Array,2,!0),c("tint",Uint8Array,3);let h=s(Uint8Array,o);c("light",Uint8Array,3);let u=s(Int32Array,a),f=s(Uint16Array,a),d=new Uint32Array(6*a),g=A=>t[ya.indexOf(A)],_={27:"expectation.jpg",39:"bag.png",44:"brews.jpg",45:"brews.jpg",49:"jersey.png",64:"kirill.jpg",65:"spaten.png",72:"spe.png",75:"sprig.png",76:"only.png",77:"myavs.png",92:"note.png"};function m(A){return n?g(A===52?"flock.webp":A===54?"baffle.webp":"pile.webp"):A===48?Hn.texture:A>=28&&A<=30?g(ih[e][A-28]+".jpg"):A>=10&&A<=21?t[A-10]:_[A]?g(_[A]):null}let p=[],w=-1;for(let A=0;A<a;A++){A&&(u[A]+=u[A-1]);let E=u[A],I=E+f[A],F=h[E];F!==w&&(l.addGroup(A*6,0,p.length),p.push(new be({vertexShader:M_,fragmentShader:n?Ku:b_,defines:e===6&&F===19?{K:F,KIRILL_TABLE:1}:e===0&&F===1?{K:F,SHELF_WOOD:1}:{K:F},transparent:F===68||F===85||F===98,depthWrite:F!==68&&F!==85&&F!==98,side:n&&F>=52&&F<=55?Kn:We,uniforms:{food:An.food,drink:{value:Ye.state},contact:{value:Ye.contact},pic:{value:m(F)},wood:{value:t[9]}}})),w=F),l.groups.at(-1).count+=6,d.set([E,E+1,I+1,E,I+1,I],A*6)}l.setIndex(new Me(d,1));let b=new me(l,p);b.rotation.z=e&&e!==6?ct:0,e===6?b.position.copy(Xt):n?(b.position.set(ee.x,ee.y,0),b.userData.walls=s(Float32Array,(i.byteLength-r)/4)):b.position.y=-5.9*e,Fi.add(b),e===0&&gf(b,h);function T(A){let E=new Ee;for(let[I,F]of Object.entries(l.attributes))E.setAttribute(I,F);return E.setIndex(l.index),l.groups=l.groups.filter(({start:I,count:F,materialIndex:v})=>A.includes(p[v].defines.K)?(E.addGroup(I,F,v),!1):!0),E}function D(A,E){let I=new me(T(E),p),F=new Yn;F.position.set(...A.local,0),I.position.copy(F.position).negate(),F.position.applyEuler(b.rotation).add(b.position),F.rotation.z=b.rotation.z,F.add(I),A.pivot=F,A.rest=b.rotation.z,Fi.add(F)}if(e===0){D(ue.leaves[0],[93,94]),D(ue.leaves[1],[95,96]);let A=s(Float32Array,(i.byteLength-r)/4),E=new Yr(T([97,98,99]),p,A.length/4),I=new jt;for(let F=0;F<A.length;F+=4)I.makeRotationZ(A[F+3]),I.setPosition(A[F],A[F+1],A[F+2]),E.setMatrixAt(F/4,I);E.boundingSphere=new gn(new R(2.79,-1.23,.444),.89),E.raycast=()=>{},E.visible=!1,ue.pairs=E,b.add(E)}return Ws[e]&&D(Ws[e],[22,23]),e===2&&(D(Ke,[37,38]),D(qs,[62,63])),e===6&&(D(Ye.can,[65,66,67]),D(Ye.glass,[68,69,70]),Fi.add(Ye.jet)),b}var mr=()=>[St,kt,en,cn,rn,dr];function hn(i){[St,kt,en,cn,rn,dr]=i,Ze=!0}var Hs=()=>-5.9*xt-.07;function yn(i){let t=innerWidth/innerHeight;if(i===Gn)return An.followPose(t);let e=t<.86,n=(o,a)=>Lt(360/ct*Math.atan(Ae(o,a/t)),30,115),r=qt.trip;return[e?[.48,-2.61,1.35,-.084,-.132,Lt(44.6/t,70,103)]:[.51,-2.46,1.4,-.19,-.128,Lt(99/t,59,81)],e?[.005,-1.64,1.53,.014,-.74,Lt(40/t,67,92)]:[.09,-1.52,1.32,-.13,-.565,57],[0,e?-2.52:-.14,1.66,0,.045,n(.46,e?.5:.91)],[-1.22,.575,1.62,-ct/2,.095,e?89:Lt(108/t,62,81)],[1.26,-1.42,1.45,ct,-.42,e?79:60],[.42,.69,1.65,ct/2,.055,Lt(2*Math.atan(.465/t)*180/ct,51,108)],[1.39,-1.36,1.45,ct/2,0,e?82:62],[.52,.41,1.65,ct,-.07,e?Lt(46/t,76,110):50],[-1.54,-1.57,1.49,ct,-.18,e?88:67],e?[.288,-4.41,1.55,ct+.18,-.223,n(.79,.57)]:[-1.34,-4.15,1.48,ct-.302,-.189,n(.544,.852)],[-.55-Zf,-7.46,$f+.152,ct,-.184,Lt(360/ct*Math.atan(Ae(.57,.735/t)),59,127)],[-1.54,-4.33,1.49,0,-.18,e?88:67],[-1.51,-1.47,1.48,.52,-.08,e?89:68],[1.32,-5.9,1.78,-ct/2,-.062,n(.432,.593)],[-2.18,-7.53,1.43,ct,-.188,e?86:67],e?[.15,-10.16,1.48,ct+.094,-.223,n(.78,.483)]:[-1.22,-9.98,1.48,ct-.358,-.179,n(.54,.91)],[-2.18,-10.17,1.43,0,-.188,e?86:67],[-1.86,-7.61,1.49,.62,-.155,n(.59,.514)],[-.62,-13.02,1.2,ct,-.222,n(.79,.445)],[0,-11.411,1.235,ct,-.99,n(.48,.508)],[-1.2,-11.8,1.78,-ct/2,-.012,n(.61,.44)],[1.08,-12.375,1.73,ct/2,.055,n(.56,.81)],[-1.6,-10.768,1.46,2.174,-.126,n(.52,.483)],[-.88,-11.71,1.27,2.089,-.282,n(.39,.319)],[.33,-10.89,1.78,0,-.032,Lt(360/ct*Math.atan(.89/t),62,135)],[-2.18,-13.43,1.43,ct,-.188,e?86:67],e?[-1.19,-16.18,1.49,ct-.57,-.156,n(.82,.545)]:[-1.34,-15.97,1.47,ct-.49,-.104,n(.58,1.04)],[-2.18,-16.07,1.43,0,-.188,e?86:67],[-1.86,-13.51,1.49,.62,-.155,n(.59,.514)],[0,-17.14,1.41,ct,-.823,n(.49,.62)],[.26,-16.31,1.42,0,-.393,n(.69,.94)],[-.55,-17.7,1.79,-ct/2,-.012,Lt(360/ct*Math.atan(.89/t),48,132)],[1.08,-18.275,1.73,ct/2,.055,n(.56,.81)],[.235,-17.345,1.234,ct,-.81,n(.5,.427)],[-.235,-17.345,1.25,ct,-.764,n(.5,.415)],[-2.18,-19.33,1.43,ct,-.188,e?86:67],e?[-1.12,-21.99,1.47,ct-.52,-.168,n(.82,.55)]:[-1.33,-21.9,1.47,ct-.54,-.137,n(.6,1.04)],[-2.18,-21.97,1.43,0,-.188,e?86:67],[-1.86,-19.41,1.49,.62,-.155,n(.59,.514)],[0,-22.94,1.186,ct,-.27,n(.41,.414)],[-.96,-23.6,1.79,-ct/2,-.016,Lt(360/ct*Math.atan(Ae(.46,.79/t)),44,136)],[1.08,-24.175,1.73,ct/2,.055,n(.56,.81)],[.28,-22.35,1.47,0,-.26,n(.62,.85)],[.28,-21.79,1.203,0,0,Lt(360/ct*Math.atan(Ae(.345,.565/t)),30,144)],[-.006,-23.18,1.048,ct,-.56,n(.38,.343)],[-.175,-23.15,1.075,ct,-.12,n(.51,.26)],[.168,-23.26,.993,ct,-.155,n(.455,.29)],[0,-25.23,1.66,ct,.03,n(.85,.438)],[-1.575,-24.91,1.43,ct,-.12,Lt(360/ct*Math.atan(Ae(.99,.83/t)),55,134)],[-.803,-22.47,1.293,ct-.59,-.73,n(.425,.512)],[-1.135,-24.06,1.45,ct,-.077,Lt(360/ct*Math.atan(Ae(.715,.76/t)),55,134)],[ee.x,e?-23.21:-23.84,1.49,ct,-.106,e?89:63],[ee.x,ee.y-.43,1.52,ct,-.047,e?89:65],[ee.x,ee.y-2.65,1.5,0,-.108,e?88:63],[ee.x-13.2,ee.y-10.4,1.52,ct,0,e?90:63],[ee.x-11.04,ee.y-26.94,1.52,ct+.055,0,e?90:63],null,[Xt.x+2.46,Xt.y-2.05,1.49,e?-.745:-.68,-.155,e?n(.85,.574):n(.57,.98)],[-1.69,-13.35,1.49,-ct/2,-.18,e?n(1,.53):76],[-4.41,-13.35,1.49,ct/2,-.18,e?n(1,.53):76],[-1.56,-13.34,1.48,.8,-.17,e?87:65],[Xt.x+.69,Xt.y+.172,1.32,-ct/2,-.58,n(.45,.61)],[Xt.x-.72,Xt.y-1.16,1.71,ct,.03,n(.565,.376)],[Xt.x+.1,Xt.y+.23,1.73,0,.063,n(.46,.61)],[2.06,1.46,1.78,0,.062,n(.93,.45)],[Xt.x+1.36,Xt.y-.22,1.48,.04,-.236,n(.71,.827)],[Xt.x+2.1,Xt.y+1.89,.946,-1.84,.112,e?85:65],[Xt.x+.54,Xt.y+.07,1.27,-ct/2,-.913,n(.3,.435)],[Xt.x,Xt.y-.92,1.69,ct,.027,n(.565,.82)],[Xt.x+.7,Xt.y-1.2,1.72,ct,.025,n(.485,.451)],[-1.22,-.41,1.43,-2.58,-.135,n(.93,.47)],[-1.36,-1.23,1.31,-2.319,-.043,n(.46,.395)],[-1.845,1.26,.6,-.368,-.412,n(.401,.385)],[Xt.x+.708,Xt.y+.574,.966,-1.705,-.181,n(.215,.322)],[Xt.x-.228,Xt.y+1.123,1.04,ct-.387,-.293,n(.23,.306)],[0,-17.451,1.06,ct,-1.307,n(.477,.304)],[Xt.x+.69,Xt.y+.068,1.32,-ct/2,-.55,n(.425,.44)],[.18,.31,1.19,ct,-1.026,n(.397,.5)],[1.35,-1.23,1.27,ct/2,-.595,n(.56,.64)],[1.29,-1.23,.605,ct/2,-.123,n(.406,.74)],[2.31,-1.252,.53,ct/2+.16,-.18,n(.3,.309)],[.67,-5.66,1.52,0,-.195,Ae(n(1.05,.48),Lt(91+6500/innerHeight,97,109))],[r.x-.33,r.y+1.26,1.52,ct+.072,-.081,e?104:96],[r.x,r.y-1.37,1.52,0,-.038,e?90:65],[r.x,r.y+r.end+.4,1.52,0,.235,e?90:65],[.81,-5.44,1.025,-.088,-.218,Ae(n(.78,.537),Lt(65+8200/innerHeight,74,90))],[.74,-4.595,1.332,-.128,-.136,n(.537,.43)]][i]}function Ht(i,t=!1){Se||ce||Jf(i,yn(i),t)}function Jf(i,t,e=!1){if(Bt=i,e){hn(t),ke=null;return}t[3]=cn+Math.atan2(as(t[3]-cn),Ni(t[3]-cn)),ke={from:mr(),dest:t,t:performance.now(),duration:matchMedia("(prefers-reduced-motion: reduce)").matches?1:880}}function jf(i){An.mesh.visible=i.includes(0),Gs.forEach((t,e)=>t.visible=i.includes(e)),Kf.forEach(({pivot:t,from:e,to:n})=>{t.visible=i.includes(e)||i.includes(n)}),Ye.glass.pivot.visible=Ye.can.pivot.visible=i.includes(6),Ke.pivot.visible=i.includes(2);for(let t of ue.leaves)t.pivot.visible=i.includes(0)}var w_=new te(16777215);function Qf(){let i=xt===5&&qt.trip.upper;Gs[5].visible=xt===5&&!i,Fi.background=i?w_:null,xe.far=i?360:xt===5?80:20,document.body.classList.toggle("upper",i),document.body.classList.toggle("white",qt.trip.outside)}function Ys(i){xt===5&&(qt.hide(),pr?.release(),Ks?.stop(),ss?.stop(!0)),xt=i,jf([i]),i===5&&qt.update(0,St,kt),Qf(),document.body.classList.toggle("backrooms",i===5),ne("#returnToTape").hidden=i!==5;let t=i===5?"\u041C\u0443\u0437\u044B\u043A\u0430 \u0417\u0430\u043A\u0443\u043B\u0438\u0441\u044C\u044F \u0438 \u0433\u0443\u043B \u043B\u0430\u043C\u043F":"\u041C\u0443\u0437\u044B\u043A\u0430";cs.setAttribute("aria-label",t),cs.title=t,document.body.classList.toggle("valera",i===1),document.body.classList.toggle("damir",i===2),document.body.classList.toggle("slava",i===3),document.body.classList.toggle("sergey",i===4),De.select(i===3?"buryatia.mp3":i===4?"svetlaya-polosa.mp3":null,i===4?"Noize MC \xB7 \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430":"\u0413\u0438\u043C\u043D \u0420\u0435\u0441\u043F\u0443\u0431\u043B\u0438\u043A\u0438 \u0411\u0443\u0440\u044F\u0442\u0438\u044F",i===4?"\u0421\u0432\u0435\u0442\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0433\u0438\u043C\u043D \u0411\u0443\u0440\u044F\u0442\u0438\u0438"),Zs();for(let e of Yf){let[n]=ba[e.dataset.room];e.setAttribute("aria-current",n===i)}ne("h1 span").textContent=Ma[i],En.setAttribute("aria-label",Ma[i]+". \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F.")}function td(i){return i===qs?new R(i.x+(xt===2?.155:-.155),i.y+.466,1.15):new R(i.handleX,i.y+(xt===i.from?.155:-.155),1.15)}function ed(){return xt===2&&ge(Ke.handle)&&kt>-13.99}function nd(){let i=St-Xt.x,t=kt-Xt.y;return Vs.set(Xt.x+Lt(i,1,2.23),Xt.y+2.13,.72),!ke&&qe(i-Lt(i,.25,2.58),t-Lt(t,1.44,2.79))<=1.69}function rh(){if(Ve){if(Ve.rising)return;_i(),Ve.rising=!0;let{fromView:i,from:t}=Ve;Jf(i,i<0?t:yn(i));return}if(!nd())return Ht(65);_i(),Ve={fromView:Bt,from:mr(),rising:!1},document.body.classList.add("resting"),Ht(66)}function id(){Ve=null,document.body.classList.remove("resting"),_i()}function T_(){if(cr=null,Pe.hidden=!0,Se||ce||Fe||ke)return;let i=xt===0&&An.food.value===0&&ge(Tn);if(Bt===Gn&&!i)return;if(Ve){cr=Vs,Pe.lastElementChild.textContent="\u0412\u0441\u0442\u0430\u0442\u044C",Pe.hidden=!1;let h=os-Pe.offsetHeight-16;Pe.style.transform=`translate(${(innerWidth-Pe.offsetWidth)/2}px,${h}px)`;return}let t,e,n=1/0;function r(h,u,f){let d=u.clone().project(xe);if(d.z<=0||d.z>=1||Math.abs(d.x)>1||Math.abs(d.y)>1)return;let g=qe(d.x,d.y);g>=n||(n=g,cr=h,t=u,e=f)}if(xt===5&&qt.trip.callable&&ge(qt.button)&&(r(qt,qt.button,"\u0412\u044B\u0437\u0432\u0430\u0442\u044C"),!cr&&Ni(cn)<-.5)){let h=qt.button.clone().project(xe);h.set(Lt(h.x,-.74,.74),Lt(h.y,-.47,.5),.5).unproject(xe),r(qt,h,"\u0412\u044B\u0437\u0432\u0430\u0442\u044C")}i&&r(Tn,Tn,"\u041D\u0430\u0441\u044B\u043F\u0430\u0442\u044C \u043A\u043E\u0440\u043C"),xt===6&&nd()&&r(Vs,Vs,"\u041B\u0435\u0447\u044C"),xt===6&&Bt!==73&&Bt!==74&&ge(Ye.handle)&&r(Ye,Ye.handle,"\u0412\u044B\u043F\u0438\u0442\u044C"),xt===4&&ge(Sa)&&r(Hn,Sa,"\u0421\u0435\u0441\u0442\u044C"),!xt&&!ue.tween&&ge(ue.handle)&&(rn<-.26||en<1)&&r(ue,ue.open&&en<1?ue.top:ue.handle,ue.open?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C"),ed()&&!Ke.tween&&r(Ke,Ke.open?ls.set(-.62,-14.12,1.565):Ke.handle,Ke.open?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0448\u043A\u0430\u0444":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0448\u043A\u0430\u0444");for(let h of Kf){if(xt!==h.from&&xt!==h.to)continue;let u=td(h);ge(u)&&r(h,u,Ma[xt===h.from?h.to:h.from])}if(!cr)return;let s=ls.copy(t).project(xe),o=innerWidth*(1+s.x)/2,a=innerHeight*(1-s.y)/2;if(s.z<=0||s.z>=1||o<0||o>innerWidth||a<60||a>innerHeight)return;Pe.hidden=!1,Pe.lastElementChild.textContent=e;let l=Lt(o-Pe.offsetWidth/2,8,innerWidth-Pe.offsetWidth-8),c=Lt(a-68,66,os-Pe.offsetHeight-12);Pe.style.transform=`translate(${l}px,${c}px)`,Pe.style.setProperty("--hx",o-l+"px"),Pe.style.setProperty("--hy",a-c+"px")}function rd(){if(!(Ke.tween||Se)){if(!ed())return Ht(18);!Ke.open&&(Math.abs(St+.62)>.27||kt<-13.13)&&Ht(18),od(Ke)}}function sd(){if(!(ue.tween||Se||xt)){if(!ge(ue.handle))return Ht(ue.open?79:78);Ht(ue.open?78:79),od(ue)}}function od(i){i.open=!i.open,i.tween={start:performance.now(),duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:680},Ze=!0}function ad(i){for(let t of ue.leaves)t.pivot.rotation.z=-t.side*1.57*i;ue.pairs.visible=i>0}function Vf(i,t){let{start:e,duration:n}=i.tween,r=n?Lt((t-e)/n,0,1):1,s=r*r*(3-2*r),o=i.open?s:1-s;i===ue?ad(o):i.pivot.rotation.z=i.rest+1.94*o,r===1&&(i.tween=null),Ze=!0}function is(i){if(Se||ce||Fe||!i)return;if(i===qt){xt===5&&qt.trip.callable&&ge(qt.button)&&(qt.trip.call(),Qn&&(pr?.prepare(),Ks?.call()),Ze=!0);return}if(i===Tn){xt===0&&ge(Tn)&&An.refill();return}if(i===Vs)return rh();if(i===Ye)return hd();if(i===Hn)return ud();if(i===Ke)return rd();if(i===ue)return sd();let t=i.from===xt,e=i.approach[t?0:1];if(!ge(td(i)))return Ht(e);_i(),gr(),Se={start:performance.now(),from:mr(),entering:t,door:i,approach:e,to:t?i.to:i.from,duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:2250},jf([xt,Se.to]),document.body.classList.add("crossing")}Pe.onclick=()=>is(cr);function ur(i,t,e){let n=e*e*(3-2*e);return t.map((r,s)=>{let o=r-i[s];return i[s]+n*(s===3?Math.atan2(as(o),Ni(o)):o)})}function A_(i){let{start:t,duration:e,from:n,entering:r,door:s,to:o}=Se,a=e?Lt((i-t)/e,0,1):1,l=yn(Se.approach),c=s.arrive[r?0:1],h=s===qs?[s.x+(r?-1.32:.78),s.y,1.49,r?-ct/2:ct/2,-.06,l[5]]:[s.x,s.y+(r?-1.32:.7),1.49,r?ct:0,-.06,l[5]];a<.18?hn(ur(n,l,a/.18)):a<.68?hn(ur(l,h,Lt((a-.33)/.35,0,1))):hn(ur(h,yn(c),(a-.68)/.32));let u=Lt(xi((a-.18)/(r?.26:.19),(1-a)/(r?.2:.24)),0,1);s.pivot.rotation.z=s.rest+s.direction*1.63*u*u*(3-2*u),a===1&&(Se=null,document.body.classList.remove("crossing"),Ys(o),Ht(c,!0))}function gr(){ke=null,Bt=-1,Ze=!0}function _i(){nn.clear(),Oi=zi=0,vi.lastElementChild.style.transform="",Ne=null,Aa=!1}for(let i of Yf){let[t,e]=ba[i.dataset.room];i.onclick=()=>{!hr||Se||ce||jn.open||Ea.open||(_i(),Ve&&id(),Fe&&sh(),xt!==t&&Ys(t),Ht(e,!0))}}function Hf(){os=qf.offsetTop;let i=innerWidth/innerHeight;xe.aspect=i,Vn.setPixelRatio(xi(devicePixelRatio,2,Math.sqrt(245e4/(innerWidth*innerHeight)))),Vn.setSize(innerWidth,innerHeight,!1),Bt>=0&&!(Ve&&ke)&&Ht(Bt,!0),ce&&ce.fromView>=0&&(ce.from=yn(ce.fromView)),ce&&ce.signal!==null&&ce.stand===null&&hn(yn(43)),Ze=!0}var nn=new Set,Oi=0,zi=0;function Gf(i){Ys(i),kt=ee.y+(i===5?-.28:.28),dr=Lt(dr,innerWidth<innerHeight?80:60,innerWidth<innerHeight?98:78);let t=rn;rn=Lt(rn,-.25,.25),Ne&&(Ne.pitch+=rn-t),matchMedia("(prefers-reduced-motion: reduce)").matches||ne(".shade").animate([{backgroundColor:"#201705bb"},{backgroundColor:"transparent"}],{duration:245,easing:"ease-out"})}function E_(i){let t=Oi+ +(nn.has("KeyD")||nn.has("ArrowRight"))-+(nn.has("KeyA")||nn.has("ArrowLeft")),e=-zi+ +(nn.has("KeyW")||nn.has("ArrowUp"))-+(nn.has("KeyS")||nn.has("ArrowDown"));if(!t&&!e)return;gr();let n=i*(xt===5?qt.trip.speed(kt):1.65)/Ae(1,qe(t,e)),r=n*(t*Ni(cn)+e*as(cn)),s=n*(e*Ni(cn)-t*as(cn));if(xt===5){[St,kt]=qt.move(St,kt,r,s,Gs[5].userData.walls),!qt.trip.upper&&kt>=ee.y-.095&&Gf(4),en+=(1.52-en)*i*4;return}if(xt===6){let h=Lt(St+r-Xt.x,-2.46,2.6),u=Lt(kt+s-Xt.y,h<-1.78?-1.64:-2.47,h<-1.78?1.69:2.41);h>.025&&u>1.25&&(St-Xt.x<=.025?h=.025:u=1.25);let f=qe(h,u-.07),d=Ae(1,.94/Ae(.001,f));St=Xt.x+d*h,kt=Xt.y+.07+d*(u-.07),en+=(1.46-en)*i*4;return}if(xt){let h=St;St=Lt(St+r,-2.61,2.5);let u=-xt*5.9,f=St>1.82?-1.86:St<-1.68||St>.61?-2.47:-1.89;xt===2&&(f=St>1.82?-1.86:St<-.09&&St>-1.46?-1.56:-2.47,(Ke.open||Ke.tween)&&St<-.83&&St>-1.49&&(f=-1.42)),xt===3&&(f=St>1.82?-1.86:-2.47),xt===4&&(f=St>1.82?-1.86:St<-.52?-2.02:-2.47),xt===4&&(kt<u-2.47&&(St=Lt(St,ee.x-ee.half,ee.x+ee.half)),Math.abs(St-ee.x)<=ee.half&&(f=-2.95));let d=xt===3&&St>-.9&&St<1.45;if(kt=Lt(kt+s,u+f,u+(St>1.82?1.74:d?1.97:2.35)),xt===1&&St>-.75&&kt>u+1.68&&(h<=-.75?St=-.75:kt=u+1.68),xt===4){if(kt<=ee.y+.095)return Gf(5);Ie&&Qn&&s<0&&kt<ee.y+1.8&&Math.abs(St-ee.x)<1&&xd().prepare();for(let[_,m]of[[1.21,-21.77],[.44,-22.32]])Math.abs(St-.28)<_&&kt>m&&(Math.abs(h-.28)>=_?St=.28+Math.sign(h-.28)*_:kt=m)}let g=qe(St,kt-Hs());g<.94&&(St*=.94/Ae(g,1e-4),kt=Hs()+(g?(kt-Hs())*.94/g:.94)),en+=(1.46-en)*i*4;return}let o=St,a=kt;if(St=Lt(St+r,-2.5,2.32),kt=Lt(kt+s,St<-.76?-2.35:St<.68?-2.59:-2.06,1.68),(ue.open||ue.tween)&&St>1.62)for(let h of ue.leaves){let u=h.local[1];Math.abs(kt-u)<.16&&(o<=1.62?St=1.62:kt=u+(a<u?-.16:.16))}let l=qe(St+2.244,kt+2.05);l<.714&&(St=-2.244+(St+2.244)*.714/l,kt=-2.05+(kt+2.05)*.714/l);let c=qe(St,kt+.48);c<.9&&(St*=.9/c,kt=(kt+.48)*.9/c-.48),en+=(1.46-en)*i*4}var ls=new R,eh=new R(1.2884,-2.5834,.792),ld=new R(-1.5282,-26.1834,.792),nh=new R(.2516,-15.1166,.792),wa=new R(2.485,-1.36,1.443),Ea=ne("#reader"),kn=ne("#read"),ge=i=>!ke&&qe(St-i.x,kt-i.y)<=1.38;function C_(){let i=ls.copy(wa).project(xe),t=innerWidth*(1+i.x)/2,e=innerHeight*(1-i.y)/2;if(kn.hidden=!ge(wa)||i.z<=0||i.z>=1||t<0||t>innerWidth||e<60||e>innerHeight-65,kn.hidden)return;let n=Lt(t-kn.offsetWidth/2,8,innerWidth-kn.offsetWidth-8),r=xi(e+26,os-kn.offsetHeight-16);kn.style.transform=`translate(${n}px,${r}px)`}function Ca(i=0){if(!ge(wa)||Ea.open)return;nn.clear(),Oi=zi=0;let t=hr.material.find(e=>e.defines.K===9);t.visible=!1,Vn.render(Fi,xe),Bf(()=>{t.visible=!0,Ze=!0},i)}kn.onclick=()=>Ca();function Wf(i){let t=ls.copy(i).project(xe),e=innerWidth*(1+t.x)/2,n=innerHeight*(1-t.y)/2,r=ne("#vinyl");if(r.hidden=!ge(i)||t.z>=1||t.z<=0||e<0||e>innerWidth||n<65||n>innerHeight-55,r.hidden)return;let s=Lt(e-r.offsetWidth/2,8,innerWidth-r.offsetWidth-8),o=os-r.offsetHeight-12,a=n+32<=o?n+32:xi(n-66,o);r.style.transform="translate("+s+"px,"+a+"px)",De.prepare()}function cd(){if(xe.position.set(St,kt,en),xe.lookAt(St+as(cn)*Ni(rn),kt+Ni(cn)*Ni(rn),en+as(rn)),xt===5&&qt.trip.outside&&(xe.far=Math.max(360,Math.hypot(St-qt.trip.x,kt-qt.trip.y-qt.trip.end)+55)),xe.fov=dr,xe.updateProjectionMatrix(),Vn.render(Fi,xe),ce&&ce.signal!==null&&ce.stand===null){let s=ls.copy(Sa);s.x-=.405,s.z+=.455625/2,s.project(xe),Hn.panel.style.width=-s.x*innerWidth+"px",Hn.panel.style.height=s.y*innerHeight+"px",Hn.panel.isConnected||document.body.append(Hn.panel)}if(Ze=!1,T_(),(xt===3||xt===4)&&!Se&&!ce&&Pe.hidden){kn.hidden=Jn.hidden=!0,Wf(xt===4?ld:nh);return}if(xt||Se||Bt===Gn||!Pe.hidden){kn.hidden=Jn.hidden=ne("#vinyl").hidden=!0,_a=!1;return}if(Wf(eh),C_(),_a=qe(St-.182,kt+.834)<1.17,!_a||ke||Bt>=2||!kn.hidden||!ne("#vinyl").hidden){Jn.hidden=!0;return}let i=ls.set(.182,-.834,.831).project(xe),t=innerWidth*(1+i.x)/2,e=innerHeight*(1-i.y)/2,n=t>16&&t<innerWidth-16&&e>76&&e<innerHeight-65,r=t>0&&t<innerWidth&&e>=innerHeight-65;if(Jn.hidden=i.z>=1||i.z<=0||!n&&!r,!Jn.hidden){let s=Lt(t,25,innerWidth-Jn.offsetWidth),o=xi(e-Jn.offsetHeight/2,os-Jn.offsetHeight-12);Jn.style.transform=`translate(${s-12}px,${o}px)`}}function hd(){Fe||xt!==6||!ge(Ye.handle)||(_i(),Fe={start:performance.now(),from:mr(),fromView:Bt},gr(),document.body.classList.add("drinking"))}function sh(){Ye.update(0),Bt=Fe.fromView,hn(Bt>=0?yn(Bt):Fe.from),Fe=null,document.body.classList.remove("drinking"),_i()}function R_(i){let t=Ae(0,(i-Fe.start)/1e3);if(t>=9.86)return sh();let e=yn(76),n=vn.smoothstep(t,4.36,5.11)-vn.smoothstep(t,8.35,9.12);e[0]+=.074*n,e[1]-=.028*n,e[4]+=.086*n,e[5]+=7*n;let r=vn.smoothstep(t,0,.65)-vn.smoothstep(t,9.17,9.86);hn(ur(Fe.from,e,r)),Ye.update(t)}function ud(){if(xt!==4||ce||Se)return;if(!ge(Sa))return Ht(42);_i();let i=Bt;gr(),document.body.classList.add("seated"),ne("#vinyl").hidden=!0,Pe.hidden=!0,ce={fromView:i,from:mr(),start:performance.now(),move:matchMedia("(prefers-reduced-motion: reduce)").matches?0:780,signal:null,last:-100,stand:null}}function fd(i){Hn.panel.remove(),Hn.draw(),ce.stand=i,ce.exitFrom=mr(),En.setAttribute("aria-label",Ma[xt]+". \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F.")}function P_(i){let t=ce;if(t.stand!==null){let s=t.move?Lt((i-t.stand)/t.move,0,1):1;hn(ur(t.exitFrom,t.from,s)),s===1&&(Bt=t.fromView,ce=null,document.body.classList.remove("seated"));return}if(i-t.start<t.move){let s=Lt((i-t.start)/t.move,0,1),o=ur(t.from,yn(43),s);o[2]=Ae(o[2],1.22+.12*Math.sin(ct*s)-.017*s),hn(o);return}t.signal===null&&(hn(yn(43)),t.signal=i);let e=i-t.signal;if(e>=Wu)return fd(i);t.last<rr&&e>=rr&&(t.signal=i-rr);let n=i-t.signal;if(n-t.last<1e3/60-1&&n!==rr&&!Ze)return;t.last=n,Hn.draw(n);let r=Hn.description(n);En.getAttribute("aria-label")!==r&&En.setAttribute("aria-label",r)}function I_(i){let t=qt.trip,e=t.sound,n=t.upper,r=t.outside,s=!!t.ride,o=t.calling||s||t.upper&&t.exited&&t.wave<9,a=t.tick(i,mr(),innerWidth<innerHeight,qt.pace(St,kt));a&&(s||(Qn&&!t.ride.down&&pr?.prepare(),_i(),gr(),Qn&&Ks?.ride()),hn(a)),t.encounter&&kt>t.y+t.end-35&&(!Ne&&rn<.22&&t.outside&&t.encounter<3.6&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(rn+=Math.min(.22-rn,.092*i)),Ze=!0),(n!==t.upper||r!==t.outside)&&Qf(),e!==t.sound&&Zs(),(o||Ze)&&(qt.update(i,St,kt),Ze=!0)}function dd(i){let t=Lt((i-kf)/1e3,0,.1),e=xi(t,.05);if(kf=i,!jn.open&&!Ea.open){if(xt===0&&!Se&&(ga+=t,ga>=1/30-.001||ke||Ze)){let n=Bt===Gn;An.update(ga,xe,n)&&(Ze=!0),ga=0,n&&(ke?ke.dest=yn(Gn):hn(yn(Gn)))}if(Ke.tween&&Vf(Ke,i),ue.tween&&Vf(ue,i),Fe)R_(i);else if(ce)P_(i);else if(Se)A_(i);else if(ke){let{from:n,dest:r,duration:s}=ke,o=Lt((i-ke.t)/s,0,1),a=ur(n,r,o);if(xt===0&&xi(n[2],r[2])<.8){let l=Lt((1.26-qe(a[0],a[1]+.48))/.41,0,1);a[2]=Ae(a[2],.48+.63*l)}if(xt===1){let l=Lt((1.29-qe(a[0],a[1]-Hs()))/.55,0,1);a[2]=Ae(a[2],.54+.71*l)}hn(a),o===1&&(ke=null,Ve?.rising&&id())}!Se&&!ce&&!Fe&&!Ve&&!qt.trip.ride&&E_(e),xt===5&&I_(t),Ze&&cd()}requestAnimationFrame(dd)}var va;function L_(){if(va)return va;let i=hr.material.findIndex(h=>h.defines.K===64),t=hr.material[i].uniforms.pic.value,e=new Wr({map:t,side:We}),n=new me(hr.geometry,[]);n.material[i]=e;let r=new Rs(-.2235,.2235,-.67,.67,.01,1);r.up.set(0,0,1),r.position.set(2.06,2.4,1.69),r.lookAt(2.06,2.839,1.69);let s=Math.min(t.image.height,Vn.capabilities.maxTextureSize),o=Math.round(s/3),a=new Un(o,s,{depthBuffer:!1}),l=document.createElement("canvas");l.width=o,l.height=s;let c=new Uint8Array(o*s*4);try{Vn.setRenderTarget(a),Vn.render(n,r),Vn.readRenderTargetPixels(a,0,0,o,s,c)}finally{Vn.setRenderTarget(null),e.dispose(),a.dispose()}return l.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(c.buffer),o,s),0,0),va=l.toDataURL("image/jpeg",.98),va}function mi(i,t){if(nn.clear(),ne("#instructions").hidden=i!=="help",ns.hidden=i==="help",ns.replaceChildren(),i==="person"){let e=document.createElement("div");e.className="portrait",e.style.backgroundPosition=t*100/3+"% 50%",ns.append(e)}else if(i!=="help"){let e=new Image;e.src=i==="kirill"?L_():th(i+".jpg"),e.alt={receipt:"\u0427\u0435\u043A \u0438\u0437 \u043F\u0430\u0431\u0430 \u041C\u043E\u043B\u043B\u0438\u0441",travel:"\u041A\u0430\u0440\u0442\u0430 \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0438\u0439 \u0421\u0435\u0440\u0433\u0435\u044F",kirill:"\u041F\u043E\u0440\u0442\u0440\u0435\u0442 \u041A\u0438\u0440\u0438\u043B\u043B\u0430",kuroko:"\u0411\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B \u041A\u0443\u0440\u043E\u043A\u043E",loko:"\u041B\u043E\u043A\u043E\u043C\u043E\u0442\u0438\u0432 \u041C\u043E\u0441\u043A\u0432\u0430",noize:"Noize MC \u2022 \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430","naruto-event":"\u041D\u0430\u0440\u0443\u0442\u043E \u2022 \u0410\u0444\u0438\u0448\u0430 \u043F\u043E \u043C\u043E\u0442\u0438\u0432\u0430\u043C \u5168\u5FCD\u96C6\u7D50 4",titan:"\u0410\u0442\u0430\u043A\u0430 \u0442\u0438\u0442\u0430\u043D\u043E\u0432 \u2022 \u0424\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0437\u043E\u043D",rubin:"\u0420\u0443\u0431\u0438\u043D \u041A\u0430\u0437\u0430\u043D\u044C",spartak:"\u0421\u043F\u0430\u0440\u0442\u0430\u043A \u041C\u043E\u0441\u043A\u0432\u0430",rice:"\u0410\u0440\u0441\u0435\u043D\u0430\u043B \u2022 IT\u2019S NOT DONE. \u2014 \u0414\u0435\u043A\u043B\u0430\u043D \u0420\u0430\u0439\u0441. Arsenal FC, 2026 Premier League Champions",city:"\u041C\u0430\u043D\u0447\u0435\u0441\u0442\u0435\u0440 \u0421\u0438\u0442\u0438",expectation:"\u041F\u043E\u0441\u043B\u0435 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F \u0421\u0412\u041E \u2022 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u0438 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C",zenit:"\u0417\u0435\u043D\u0438\u0442",naruto:"\u041D\u0430\u0440\u0443\u0442\u043E \u0423\u0437\u0443\u043C\u0430\u043A\u0438",poster:"\u0410\u0444\u0438\u0448\u0430 \u041C\u0430\u043A\u0441\u0430 \u041A\u043E\u0440\u0436\u0430 \u0432 \u0421\u0442\u0430\u043C\u0431\u0443\u043B\u0435",referee:"\u041F\u043E\u0440\u0442\u0440\u0435\u0442 \u0444\u0443\u0442\u0431\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u0443\u0434\u044C\u0438"}[i],i==="rice"&&e.classList.add("black-frame"),e.style.cursor="zoom-in",e.onclick=n=>{n.stopPropagation(),e.classList.toggle("zoom")},ns.append(e)}jn.showModal(),ns.scrollTo(0,0)}var oh=()=>_a?mi("receipt"):Ht(1);Jn.onclick=oh;ne("#help").onclick=()=>mi("help");ne("#returnToTape").onclick=()=>{xt===5&&(jn.close(),nn.clear(),Oi=zi=0,(qt.trip.upper||qt.trip.ride)&&Ys(5),Ht(53,!0))};var pd="koresha.follow",fr=new URL(location.href),gi=fr.searchParams.get("follow");if(gi!=="room"&&gi!=="camera")try{gi=localStorage.getItem(pd)}catch{}function md(i){gi=i==="room"?"room":"camera",ne('#direction input[value="'+gi+'"]').checked=!0,ne("#example").textContent=gi==="camera"?"\u0412\u0435\u0434\u0451\u0442\u0435 \u0432\u043F\u0440\u0430\u0432\u043E \u2014 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0435\u0441\u044C \u043A \u043A\u043D\u0438\u0436\u043D\u044B\u043C \u043F\u043E\u043B\u043A\u0430\u043C.":"\u0412\u0435\u0434\u0451\u0442\u0435 \u0432\u043F\u0440\u0430\u0432\u043E \u2014 \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u044B \u0441\u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F \u0432\u043F\u0440\u0430\u0432\u043E, \u0432 \u043A\u0430\u0434\u0440\u0435 \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043E\u043A\u043D\u043E.";try{localStorage.setItem(pd,gi),fr.searchParams.has("follow")&&(fr.searchParams.delete("follow"),history.replaceState(null,"",fr))}catch{}}md(gi);ne("#direction").onchange=i=>md(i.target.value);ne("#close").onclick=()=>jn.close();jn.onclick=i=>{(i.target===jn||i.target===ns||i.target.className==="portrait")&&jn.close()};document.fullscreenEnabled||(ne("#full").hidden=!0);ne("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();var Ta=new ea,U_=new Dn(new R(-.51,-5.97-.26,.8),new R(.51,-5.97+.11,1.1));function gd(i,t){return Ta.setFromCamera({x:2*i/innerWidth-1,y:1-2*t/innerHeight},xe),xt===1&&Ta.ray.intersectsBox(U_)}function D_(i,t){if(Ve||ce||Fe||Se||gd(i,t))return;if(xt===5){Ta.ray.distanceToPoint(qt.button)<.12&&is(qt);return}let e=Ta.intersectObjects(Fi.children.filter(r=>r.visible),!0)[0];if(!e)return;if(e.object===An.mesh)return Ht(Bt===Gn?0:Gn);let n=e.object.material[e.face.materialIndex].defines.K;if(n!==11){if(n===64)return mi("kirill");if(n===62||n===63)return is(qs);if(n===22||n===23)return is(Ws.find(r=>r.pivot===e.object.parent));if(xt){if(xt===1&&n>=100&&n<=104)return Ht(Bt===85?86:Bt===86?81:85);if(n===27)return mi("expectation");if(n>=28&&n<=30)return mi(ih[xt][n-28]);if(n===10)return mi("person",xt-1);if(xt===6){if(n>=84&&n<=89)return Ht(Bt===73?74:Bt===74?61:73);let r=e.point.clone().sub(Xt);if(n===73||r.x>.21&&r.x<2.71&&r.y>1.39&&r.y<2.83&&r.z>.035&&r.z<1.38)return rh();if(n===19&&ge(Ye.handle)&&r.x>.11&&r.x<.245&&Math.abs(r.y-.07)<.256)return Ht(Bt===67?61:67);if(n>=68&&n<=70)return ge(Ye.handle)?hd():Ht(61);let s=r.z>.65&&r.z<.81&&qe(r.x,r.y-.07)<.79;return n===19||s||n>=65&&n<=67?Ht(Bt===61?57:61):e.point.y>Xt.y+2.42&&e.point.z>2&&e.point.x>Xt.x-.1?Ht(Bt===63?57:63):void 0}if(xt===4){let r=e.point;if(n===49||n===50)return Ht(Bt===49?36:49);if(r.y<-25.86&&Math.abs(r.x+1.575)<.9&&r.z>.04&&r.z<1.1)return ge(ld)?De.toggle():Ht(48);if(n===48||r.y>-22.27&&r.x>-.82&&r.x<1.37&&r.z>.05&&r.z<1.55)return ud();if(n===19)return Ht(Bt===39?36:39);if(r.z>.802&&r.z<1.25&&Math.abs(r.x)<.28&&Math.abs(r.y-Hs())<.24){let s=r.x<-.099?45:r.x>.099?46:44;return Ht(Bt===s?39:s)}return}if(xt===3){if(e.point.distanceTo(nh)<.24||e.point.y>-15.42&&Math.abs(e.point.x-.3)<.91&&e.point.z>.12&&e.point.z<1.12)return ge(nh)?De.toggle():Ht(30);let r=e.point.x,s=e.point.y+17.533,o=Math.abs(s*.911-r*.412);if(n>=81&&n<=83||n===19&&qe(r*.911+s*.412,Ae(0,o-.054))<.055)return Ht(Bt===75?29:75);if(n===19)return Ht(Bt===29?26:29);if(n===34||n===41||n===42||n===43||n===2&&e.point.distanceTo(new R(-.235,-17.735,.84))<.2){let a=e.point.x>0?33:34;return Ht(Bt===a?29:a)}return}return xt===2?n>=36&&n<=38||n===12||Math.abs(e.point.x+.62)<.405&&e.point.y<-14.04&&e.point.z<1.6?rd():n===39?Ht(Bt===23?22:23):n===19||n>=33&&n<=35?Ht(Bt===19?15:19):void 0:n===24||n===25||n===4&&e.point.y<-8&&Math.abs(e.point.x+.55)<.91?Bt===10?Ht(9):(Zf=e.point.x<-.55?.435:-.435,$f=[.41,1.077,1.777,2.37][Lt(Math.floor((e.point.z-.11)/.7),0,3)],Ht(10)):void 0}if(n===77||n===78||e.point.z<.12&&Math.abs(e.point.x-Tn.x)<.31&&Math.abs(e.point.y-Tn.y)<.24)return An.food.value===0&&ge(Tn)?is(Tn):Ht(Bt===72?0:72);if(n===75||n===76||n===79||n===80||qe(e.point.x+2.244,e.point.y+2.05)<.32)return Ht(Bt===71?70:Bt===70||n===76?71:70);if(n>=90&&n<=92)return Ht(Bt===77?1:77);if(n>=93&&n<=96)return sd();if(ue.open&&!ue.tween&&e.point.x>2.62&&Math.abs(e.point.y+1.23)<.82&&e.point.z>.14&&e.point.z<.75)return Ht(Bt===80||!ge(ue.handle)?79:80);if(n===21)return mi("referee");if(n===20)return mi("poster");if(n===9)return ge(wa)?Ca():Ht(6);if(e.point.distanceTo(eh)<.24)return ge(eh)?De.toggle():Ht(4);if(n===13)return oh();if(n===10)return mi("person",Math.floor(e.uv.x*4));(n===19||n===12)&&Ht(1)}}var Ne=null,Aa=!1;En.onpointerdown=i=>{Ve&&ke||ce||Fe||Ne||!hr||Se||qt.trip.ride||(En.setPointerCapture(i.pointerId),Ne={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:cn,pitch:rn,moved:!1})};En.onpointermove=i=>{if(Ne?.id!==i.pointerId)return;let t=i.clientX-Ne.x,e=i.clientY-Ne.y;if(qe(t,e)>5&&(Ne.moved=!0),Ne.moved){gr();let r=(gi==="camera"?1:-1)*2.7/Ae(540,innerHeight);cn=Ne.yaw+t*r,rn=Lt(Ne.pitch-e*r,-1.41,1.36)}};En.onpointerup=i=>{Ne?.id===i.pointerId&&(Aa=!Ne.moved,Ne=null)};En.onclick=i=>{Aa&&D_(i.clientX,i.clientY),Aa=!1};En.onpointercancel=()=>Ne=null;En.onwheel=i=>{Ve&&ke||ce||Fe||Se||i.deltaY<0&&gd(i.clientX,i.clientY)||(gr(),dr=Lt(dr+i.deltaY*.03,31,96))};function vd(i){if(Ve||ce||Fe||!vi.hasPointerCapture(i.pointerId))return;let t=vi.getBoundingClientRect(),e=t.width/2,n=i.clientX-t.left-e,r=i.clientY-t.top-e,s=Ae(.69*e,qe(n,r));Oi=n/s,zi=r/s,vi.lastElementChild.style.transform="translate("+Oi*e*.55+"px,"+zi*e*.55+"px)"}vi.onpointerdown=i=>{Ve||ce||Fe||(vi.setPointerCapture(i.pointerId),vd(i))};vi.onpointermove=vd;vi.onlostpointercapture=()=>{Oi=zi=0,vi.lastElementChild.style.transform=""};window.addEventListener("keydown",i=>{if(Ve){!jn.open&&!i.repeat&&(i.code==="Escape"||i.code==="KeyE")&&rh();return}if(Fe){i.code==="Escape"&&sh();return}if(ce){i.code==="Escape"&&ce.stand===null&&fd(performance.now());return}if(!(Se||jn.open||Ea.open||i.altKey||i.ctrlKey||i.metaKey)){if(i.code==="Escape"&&Bt===Gn)return Ht(0);if(i.code==="Escape"&&(Bt===85||Bt===86))return Ht(Bt===86?85:81);if(i.code==="Escape"&&Bt===77)return Ht(1);if(i.code==="Escape"&&Bt===80)return Ht(79);if(i.code==="KeyE"&&!i.repeat){if(!Pe.hidden)return is(cr);if(!ne("#vinyl").hidden)return De.toggle();if(xt)return;if(!kn.hidden)return Ca();oh()}nn.add(i.code)}});window.addEventListener("keyup",i=>nn.delete(i.code));window.onblur=()=>{nn.clear(),Ne=null,Oi=zi=0};var Ie,rs,ss,pr,Ks,xa,Xs=!0,Qn=!0,N_=0,cs=ne("#sound");ne("#vinyl").onclick=De.toggle;function ah(){if(!rs)return;let i=Xs&&xt!==5&&!De.playing;rs.gain.setTargetAtTime(i?1:0,Ie.currentTime,.055),!i||Ie.state!=="running"?(clearInterval(xa),xa=null):xa||(Xf(),xa=setInterval(Xf,2800))}function F_(){try{Ie=new AudioContext({latencyHint:"playback"}),rs=Ie.createGain(),rs.gain.value=0,rs.connect(Ie.destination),Ie.onstatechange=ah,Ks=Qu(Ie),pr=ju(Ie,"goodbye.mp3",()=>{Qn=!1,Zs(),or("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0434\u0438\u043D\u0430\u043C\u0438\u043A \u0435\u0449\u0451 \u0440\u0430\u0437.")})}catch{cs.hidden=!0}}function xd(){return ss||(ss=Yu(Ie,[{src:"handprint.mp3?v=25",trimDb:-2.8},{src:"people-in-san-jose.mp3?v=25",trimDb:0}],()=>{Qn=!1,Zs(),or("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0434\u0438\u043D\u0430\u043C\u0438\u043A \u0435\u0449\u0451 \u0440\u0430\u0437.")})),ss}function Zs(){let i=xt===5,t=i?Qn:Xs;if(cs.setAttribute("aria-pressed",t),!!Ie&&(t&&Ie.state!=="running"&&Ie.resume(),ah(),i)){let e=qt.trip.sound;t||Ks?.stop(),t&&e==="maze"?xd().start():ss?.stop(e!=="maze"),t&&e==="goodbye"?pr.play():pr.stop(e!=="goodbye")}}function O_(i){!Ie||cs.contains(i.target)||((xt===5?Qn:Xs)&&Ie.state!=="running"&&Ie.resume(),xt===5&&ss?.gesture())}for(let i of["pointerdown","pointerup","touchend","keydown","click"])window.addEventListener(i,O_,{passive:!0});De.onchange=()=>{ah(),Ze=!0};function Xf(){if(xt===5)return;[[43,55,58,62,65],[39,55,58,62,67],[46,53,57,62,65],[41,53,57,60,67]][N_++%4].forEach((t,e)=>{let n=Ie.currentTime+.067*e,r=Ie.createOscillator(),s=Ie.createGain();r.frequency.value=440*2**((t-69)/12),s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(.052,n+.08),s.gain.exponentialRampToValueAtTime(1e-4,n+4.4),r.connect(s).connect(rs),r.start(n),r.stop(n+4.5)})}cs.onclick=()=>{xt===5?(Qn=!Qn,or("")):Xs=!Xs,Zs()};async function pi(i){let t=await fetch(i);if(!t.ok)throw Error("Missing geometry");let e=await t.arrayBuffer();return ne("#wait progress").value++,new Uint8Array(e)}async function z_(){Vn=new Yo({canvas:En,antialias:!0,alpha:!1});let i=new ta,t=()=>ne("#wait progress").value++,[,e,n,r,s,o,a,l,c,h,...u]=await Promise.all([Uf(th).then(t),pi("room.bin?v=41"),pi("valera.bin?v=41"),pi("damir.bin?v=30"),pi("slava.bin?v=35"),pi("sergey.bin?v=23"),pi("backrooms.bin?v=38"),pi("kirill.bin?v=35"),pi("cat.bin?v=38"),pi("lift.bin?v=39"),...ya.map(async m=>{let p=th(m),w=await i.loadAsync(p.endsWith(".webp")?p+"?v=29":p);return(m==="wood.jpg"||m.endsWith(".webp"))&&(w.wrapS=w.wrapT=Ms),w.anisotropy=xi(4,Vn.capabilities.getMaxAnisotropy()),t(),w})]),f=fr.searchParams.get("view");An=df(ca(c),f==="bowl"),[e,n,r,s,o,a,l].forEach((m,p)=>{let w=u.slice();p!==5&&(w[1]=u[ya.indexOf(y_[p]+".jpg")]),Gs.push(S_(ca(m),w,p))}),hr=Gs[0],qt=Ju(JSON.parse(new TextDecoder().decode(ca(h))),An.makeGiant(),u[9],u[ya.indexOf("pile.webp")]),Fi.add(An.mesh,qt.car,qt.giant);let d={...ba,cat:[0,Gn],tree:[0,70],ornaments:[0,71],bowl:[0,72],knife:[0,77],shelves:[0,78],glasses:[0,79],portraits:[0,2],"kirill-portrait":[0,64],window:[0,3],"kirill-door":[2,58],"kirill-return":[6,59],"kirill-table":[6,61],accord:[6,73],"accord-rear":[6,74],opener:[3,75],"kirill-poster":[6,62],"kirill-ac":[6,63],"kirill-bed":[6,65],"kirill-carving":[6,67],"kirill-posters":[6,68],"kirill-zenit":[6,69],referee:[0,5],book:[0,6],vinyl:[0,7],door:[0,8],posters:[1,13],"valera-meme":[1,81],"damir-door":[1,14],cupboard:[2,18],echpochmak:[2,19],"damir-posters":[2,20],"damir-window":[2,21],"damir-table":[2,22],"damir-clubs":[2,24],"slava-door":[2,25],"slava-return":[3,27],"slava-table":[3,29],"slava-vinyl":[3,30],"slava-posters":[3,31],"slava-window":[3,32],buuzy:[3,33],croutons:[3,34],"sergey-door":[3,35],"sergey-return":[4,37],"sergey-table":[4,39],"sergey-posters":[4,40],"sergey-window":[4,41],"sergey-pc":[4,42],apple:[4,44],paulaner:[4,45],guinness:[4,46],"sergey-portrait":[4,47],"sergey-vinyl":[4,48],jersey:[4,49],"sergey-map":[4,50],"sergey-wall":[4,51],backrooms:[5,52],"backrooms-return":[5,53],"backrooms-hall":[5,54],"backrooms-side":[5,55],"backrooms-lift":[5,82],numbered:[5,83],white:[5,84],madara:[1,85],"madara-face":[1,86]},[g,_]=Object.hasOwn(d,f)?d[f]:ba.friends;F_(),(_===83||_===84)&&(qt.trip.upper=!0,qt.trip.open=1,qt.trip.exited=_===84,_===84&&(qt.trip.wave=9,qt.trip.outside=!0,qt.trip.encounter=1.5),pr?.prepare(),hn(yn(_))),Ys(g),_===79&&(ue.open=!0,ad(1)),Bt=_,Hf(),xe.position.set(St,kt,en),_===Gn&&An.update(0,xe,!0),window.addEventListener("resize",Hf),cd(),ne("#wait").remove(),f==="book"&&fr.searchParams.has("page")&&Ca(Number(fr.searchParams.get("page"))),requestAnimationFrame(dd)}z_().catch(i=>{console.error(i),ne("#wait").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443 WebGL 2."});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
