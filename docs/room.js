(()=>{var lp=0,$h=1,cp=2;var ju=1,hp=2,fi=3,ti=0,fn=1,Ne=2,Qn=0,$r=1,ts=2,Jh=3,jh=4,up=5,cr=100,fp=101,dp=102,pp=103,mp=104,gp=200,vp=201,xp=202,yp=203,Ul=204,Nl=205,_p=206,Mp=207,bp=208,Sp=209,wp=210,Tp=211,Ap=212,Ep=213,Cp=214,Fl=0,zl=1,Ol=2,es=3,Bl=4,kl=5,Vl=6,Hl=7,Qu=0,Rp=1,Pp=2,ki=0,Ip=1,Lp=2,Dp=3,Up=4,Np=5,Fp=6,zp=7;var tf=300,ns=301,is=302,Gl=303,Wl=304,xa=306,zs=1e3,fr=1001,Xl=1002,Ye=1003,Op=1004;var mo=1005;var sn=1006,nl=1007;var pi=1008;var vi=1009,ef=1010,nf=1011,Os=1012,Jc=1013,dr=1014,Jn=1015,Ys=1016,jc=1017,Qc=1018,rs=1020,rf=35902,sf=1021,of=1022,zn=1023,af=1024,lf=1025,Jr=1026,ss=1027,th=1028,eh=1029,cf=1030,nh=1031;var ih=1033,Vo=33776,Ho=33777,Go=33778,Wo=33779,ql=35840,Yl=35841,Kl=35842,Zl=35843,$l=36196,Jl=37492,jl=37496,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,rc=37813,sc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,Xo=36492,dc=36494,pc=36495,hf=36283,mc=36284,gc=36285,vc=36286;var Yo=2300,xc=2301,il=2302,Qh=2400,tu=2401,eu=2402;var Bp=3200,kp=3201;var Vp=0,Hp=1,Bi="",Zn="srgb",Wi="srgb-linear",rh="display-p3",ya="display-p3-linear",Ko="linear",ge="srgb",Zo="rec709",$o="p3";var Ur=7680;var nu=519,Gp=512,Wp=513,Xp=514,uf=515,qp=516,Yp=517,Kp=518,Zp=519,yc=35044,ff=35048;var iu="300 es",mi=2e3,Jo=2001,Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=1234567,Us=Math.PI/180,Bs=180/Math.PI;function gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function sh(i,t){return(i%t+t)%t}function $p(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Jp(i,t,e){return i!==t?(e-i)/(t-i):0}function Ns(i,t,e){return(1-e)*i+e*t}function jp(i,t,e,n){return Ns(i,t,1-Math.exp(-e*n))}function Qp(i,t=1){return t-Math.abs(sh(i,t*2)-t)}function tm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function em(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function nm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function im(i,t){return i+Math.random()*(t-i)}function rm(i){return i*(.5-Math.random())}function sm(i){i!==void 0&&(ru=i);let t=ru+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function om(i){return i*Us}function am(i){return i*Bs}function lm(i){return(i&i-1)===0&&i!==0}function cm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function um(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),u=a((t+n)/2),h=s((t-n)/2),f=a((t-n)/2),d=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ze={DEG2RAD:Us,RAD2DEG:Bs,generateUUID:gi,clamp:Ve,euclideanModulo:sh,mapLinear:$p,inverseLerp:Jp,lerp:Ns,damp:jp,pingpong:Qp,smoothstep:tm,smootherstep:em,randInt:nm,randFloat:im,randFloatSpread:rm,seededRandom:sm,degToRad:om,radToDeg:am,isPowerOfTwo:lm,ceilPowerOfTwo:cm,floorPowerOfTwo:hm,setQuaternionFromProperEuler:um,normalize:fe,denormalize:Fn},Jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=r[0],p=r[3],m=r[6],S=r[1],_=r[4],w=r[7],L=r[2],A=r[5],E=r[8];return s[0]=a*x+o*S+l*L,s[3]=a*p+o*_+l*A,s[6]=a*m+o*w+l*E,s[1]=c*x+u*S+h*L,s[4]=c*p+u*_+h*A,s[7]=c*m+u*w+h*E,s[2]=f*x+d*S+g*L,s[5]=f*p+d*_+g*A,s[8]=f*m+d*w+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,g=e*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(r*c-u*n)*x,t[2]=(o*n-r*a)*x,t[3]=f*x,t[4]=(u*e-r*l)*x,t[5]=(r*s-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(rl.makeScale(t,e)),this}rotate(t){return this.premultiply(rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rl=new Zt;function df(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fm(){let i=ks("canvas");return i.style.display="block",i}var su={};function qo(i){i in su||(su[i]=!0,console.warn(i))}function dm(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function pm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ou=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),au=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),As={[Wi]:{transfer:Ko,primaries:Zo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Zn]:{transfer:ge,primaries:Zo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ya]:{transfer:Ko,primaries:$o,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(au),fromReference:i=>i.applyMatrix3(ou)},[rh]:{transfer:ge,primaries:$o,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(au),fromReference:i=>i.applyMatrix3(ou).convertLinearToSRGB()}},gm=new Set([Wi,ya]),ce={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!gm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=As[t].toReference,r=As[e].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return As[i].primaries},getTransfer:function(i){return i===Bi?Ko:As[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(As[t].luminanceCoefficients)}};function jr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,_c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Nr===void 0&&(Nr=ks("canvas")),Nr.width=t.width,Nr.height=t.height;let n=Nr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Nr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=jr(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jr(e[n]/255)*255):e[n]=jr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,jo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ol(r[a].image)):s.push(ol(r[a]))}else s=ol(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_c.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xm=0,Ke=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fr,r=fr,s=sn,a=pi,o=zn,l=vi,c=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=gi(),this.name="",this.source=new jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case fr:t.x=t.x<0?0:1;break;case Xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case fr:t.y=t.y<0?0:1;break;case Xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=tf;Ke.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,w=(d+1)/2,L=(m+1)/2,A=(u+f)/4,E=(h+x)/4,P=(g+p)/4;return _>w&&_>L?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=A/n,s=E/n):w>L?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=A/r,s=P/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=E/s,r=P/s),this.set(n,r,s,e),this}let S=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-x)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ke(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new jo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qo=class extends Ke{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends Ke{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[a+0],d=s[a+1],g=s[a+2],x=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let p=1-o,m=l*f+c*d+u*g+h*x,S=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let L=Math.sqrt(_),A=Math.atan2(L,m*S);p=Math.sin(p*A)/L,o=Math.sin(o*A)/L}let w=o*S;if(l=l*p+f*w,c=c*p+d*w,u=u*p+g*w,h=h*p+x*w,p===1-o){let L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-o*d,t[e+2]=c*g+u*d+o*f-l*h,t[e+3]=u*g-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),u=2*(o*e-s*r),h=2*(s*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new R,lu=new Hi,On=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(s,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Es),vo.subVectors(this.max,Es),Fr.subVectors(t.a,Es),zr.subVectors(t.b,Es),Or.subVectors(t.c,Es),Di.subVectors(zr,Fr),Ui.subVectors(Or,zr),nr.subVectors(Fr,Or);let e=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-nr.z,nr.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,nr.z,0,-nr.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-nr.y,nr.x,0];return!ll(e,Fr,zr,Or,vo)||(e=[1,0,0,0,1,0,0,0,1],!ll(e,Fr,zr,Or,vo))?!1:(xo.crossVectors(Di,Ui),e=[xo.x,xo.y,xo.z],ll(e,Fr,zr,Or,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new R,new R,new R,new R,new R,new R,new R,new R],Dn=new R,go=new On,Fr=new R,zr=new R,Or=new R,Di=new R,Ui=new R,nr=new R,Es=new R,vo=new R,xo=new R,ir=new R;function ll(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ir.fromArray(i,s);let o=r.x*Math.abs(ir.x)+r.y*Math.abs(ir.y)+r.z*Math.abs(ir.z),l=t.dot(ir),c=e.dot(ir),u=n.dot(ir);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ym=new On,Cs=new R,cl=new R,dn=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ym.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);let e=Cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Cs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(cl)),this.expandByPoint(Cs.copy(t.center).sub(cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new R,hl=new R,yo=new R,Ni=new R,ul=new R,_o=new R,fl=new R,Vs=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){hl.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(hl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(yo),o=Ni.dot(this.direction),l=-Ni.dot(yo),c=Ni.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(hl).addScaledVector(yo,f),d}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),r=li.dot(li)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,r,s){ul.subVectors(e,t),_o.subVectors(n,t),fl.crossVectors(ul,_o);let a=this.direction.dot(fl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,t);let l=o*this.direction.dot(_o.crossVectors(Ni,_o));if(l<0)return null;let c=o*this.direction.dot(ul.cross(Ni));if(c<0||l+c>a)return null;let u=-o*Ni.dot(fl);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class i{constructor(t,e,n,r,s,a,o,l,c,u,h,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,u,h,f,d,g,x,p)}set(t,e,n,r,s,a,o,l,c,u,h,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Br.setFromMatrixColumn(t,0).length(),s=1/Br.setFromMatrixColumn(t,1).length(),a=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let f=a*u,d=a*h,g=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f-x*o,e[4]=-a*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,g=o*u,x=o*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=a*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_m,t,Mm)}lookAt(t,e,n){let r=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Fi.crossVectors(n,xn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Fi.crossVectors(n,xn)),Fi.normalize(),Mo.crossVectors(xn,Fi),r[0]=Fi.x,r[4]=Mo.x,r[8]=xn.x,r[1]=Fi.y,r[5]=Mo.y,r[9]=xn.y,r[2]=Fi.z,r[6]=Mo.z,r[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],S=n[3],_=n[7],w=n[11],L=n[15],A=r[0],E=r[4],P=r[8],F=r[12],v=r[1],M=r[5],N=r[9],z=r[13],k=r[2],Z=r[6],B=r[10],W=r[14],V=r[3],$=r[7],et=r[11],nt=r[15];return s[0]=a*A+o*v+l*k+c*V,s[4]=a*E+o*M+l*Z+c*$,s[8]=a*P+o*N+l*B+c*et,s[12]=a*F+o*z+l*W+c*nt,s[1]=u*A+h*v+f*k+d*V,s[5]=u*E+h*M+f*Z+d*$,s[9]=u*P+h*N+f*B+d*et,s[13]=u*F+h*z+f*W+d*nt,s[2]=g*A+x*v+p*k+m*V,s[6]=g*E+x*M+p*Z+m*$,s[10]=g*P+x*N+p*B+m*et,s[14]=g*F+x*z+p*W+m*nt,s[3]=S*A+_*v+w*k+L*V,s[7]=S*E+_*M+w*Z+L*$,s[11]=S*P+_*N+w*B+L*et,s[15]=S*F+_*z+w*W+L*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+s*l*h-r*c*h-s*o*f+n*c*f+r*o*d-n*l*d)+x*(+e*l*d-e*c*f+s*a*f-r*a*d+r*c*u-s*l*u)+p*(+e*c*h-e*o*d-s*a*h+n*a*d+s*o*u-n*c*u)+m*(-r*o*u-e*l*h+e*o*f+r*a*h-n*a*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],S=h*p*c-x*f*c+x*l*d-o*p*d-h*l*m+o*f*m,_=g*f*c-u*p*c-g*l*d+a*p*d+u*l*m-a*f*m,w=u*x*c-g*h*c+g*o*d-a*x*d-u*o*m+a*h*m,L=g*h*l-u*x*l-g*o*f+a*x*f+u*o*p-a*h*p,A=e*S+n*_+r*w+s*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=S*E,t[1]=(x*f*s-h*p*s-x*r*d+n*p*d+h*r*m-n*f*m)*E,t[2]=(o*p*s-x*l*s+x*r*c-n*p*c-o*r*m+n*l*m)*E,t[3]=(h*l*s-o*f*s-h*r*c+n*f*c+o*r*d-n*l*d)*E,t[4]=_*E,t[5]=(u*p*s-g*f*s+g*r*d-e*p*d-u*r*m+e*f*m)*E,t[6]=(g*l*s-a*p*s-g*r*c+e*p*c+a*r*m-e*l*m)*E,t[7]=(a*f*s-u*l*s+u*r*c-e*f*c-a*r*d+e*l*d)*E,t[8]=w*E,t[9]=(g*h*s-u*x*s-g*n*d+e*x*d+u*n*m-e*h*m)*E,t[10]=(a*x*s-g*o*s+g*n*c-e*x*c-a*n*m+e*o*m)*E,t[11]=(u*o*s-a*h*s-u*n*c+e*h*c+a*n*d-e*o*d)*E,t[12]=L*E,t[13]=(u*x*r-g*h*r+g*n*f-e*x*f-u*n*p+e*h*p)*E,t[14]=(g*o*r-a*x*r-g*n*l+e*x*l+a*n*p-e*o*p)*E,t[15]=(a*h*r-u*o*r+u*n*l-e*h*l-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,g=s*h,x=a*u,p=a*h,m=o*h,S=l*c,_=l*u,w=l*h,L=n.x,A=n.y,E=n.z;return r[0]=(1-(x+m))*L,r[1]=(d+w)*L,r[2]=(g-_)*L,r[3]=0,r[4]=(d-w)*A,r[5]=(1-(f+m))*A,r[6]=(p+S)*A,r[7]=0,r[8]=(g+_)*E,r[9]=(p-S)*E,r[10]=(1-(f+x))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Br.set(r[0],r[1],r[2]).length(),a=Br.set(r[4],r[5],r[6]).length(),o=Br.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Un.copy(this);let c=1/s,u=1/a,h=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,e.setFromRotationMatrix(Un),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=mi){let l=this.elements,c=2*s/(e-t),u=2*s/(n-r),h=(e+t)/(e-t),f=(n+r)/(n-r),d,g;if(o===mi)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Jo)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=mi){let l=this.elements,c=1/(e-t),u=1/(n-r),h=1/(a-s),f=(e+t)*c,d=(n+r)*u,g,x;if(o===mi)g=(a+s)*h,x=-2*h;else if(o===Jo)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Br=new R,Un=new te,_m=new R(0,0,0),Mm=new R(1,1,1),Fi=new R,Mo=new R,xn=new R,cu=new te,hu=new Hi,Bn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,uu=new R,kr=new Hi,ci=new te,bo=new R,Rs=new R,Sm=new R,wm=new Hi,fu=new R(1,0,0),du=new R(0,1,0),pu=new R(0,0,1),mu={type:"added"},Tm={type:"removed"},Vr={type:"childadded",child:null},dl={type:"childremoved",child:null},En=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new Bn,n=new Hi,r=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new te},normalMatrix:{value:new Zt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bo.copy(t):bo.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Rs,bo,this.up):ci.lookAt(bo,Rs,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(ci),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),dl.child=t,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,Sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};En.DEFAULT_UP=new R(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new R,hi=new R,pl=new R,ui=new R,Hr=new R,Gr=new R,gu=new R,ml=new R,gl=new R,vl=new R,xl=new Se,yl=new Se,_l=new Se,hr=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Nn.subVectors(t,e),r.cross(Nn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Nn.subVectors(r,e),hi.subVectors(n,e),pl.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(hi),l=Nn.dot(pl),c=hi.dot(hi),u=hi.dot(pl),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return xl.setScalar(0),yl.setScalar(0),_l.setScalar(0),xl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(xl,s.x),a.addScaledVector(yl,s.y),a.addScaledVector(_l,s.z),a}static isFrontFacing(t,e,n,r){return Nn.subVectors(n,e),hi.subVectors(t,e),Nn.cross(hi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Nn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Hr.subVectors(r,n),Gr.subVectors(s,n),ml.subVectors(t,n);let l=Hr.dot(ml),c=Gr.dot(ml);if(l<=0&&c<=0)return e.copy(n);gl.subVectors(t,r);let u=Hr.dot(gl),h=Gr.dot(gl);if(u>=0&&h<=u)return e.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Hr,a);vl.subVectors(t,s);let d=Hr.dot(vl),g=Gr.dot(vl);if(g>=0&&d<=g)return e.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Gr,o);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return gu.subVectors(s,r),o=(h-u)/(h-u+(d-g)),e.copy(r).addScaledVector(gu,o);let m=1/(p+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Hr,a).addScaledVector(Gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},So={h:0,s:0,l:0};function Ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=ce.workingColorSpace){if(t=sh(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Ml(a,s,t+1/3),this.g=Ml(a,s,t),this.b=Ml(a,s,t-1/3)}return ce.toWorkingColorSpace(this,r),this}setStyle(t,e=Zn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zn){let n=pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}copyLinearToSRGB(t){return this.r=sl(t.r),this.g=sl(t.g),this.b=sl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zn){return ce.fromWorkingColorSpace(qe.copy(this),t),Math.round(Ve(qe.r*255,0,255))*65536+Math.round(Ve(qe.g*255,0,255))*256+Math.round(Ve(qe.b*255,0,255))}getHexString(t=Zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(qe.copy(this),e);let n=qe.r,r=qe.g,s=qe.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Zn){ce.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,r=qe.b;return t!==Zn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(So);let n=Ns(zi.h,So.h,e),r=Ns(zi.s,So.s,e),s=Ns(zi.l,So.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new ne;ne.NAMES=pf;var Am=0,pr=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=$r,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Nl,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ul&&(n.blendSrc=this.blendSrc),this.blendDst!==Nl&&(n.blendDst=this.blendDst),this.blendEquation!==cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},os=class extends pr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new R,wo=new Jt,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}},ta=class extends ve{constructor(t,e,n){super(new Int8Array(t),e,n)}},Gs=class extends ve{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var ea=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var na=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Fe=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Em=0,An=new te,bl=new En,Wr=new R,yn=new On,Ps=new On,Ue=new R,we=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(df(t)?na:ea)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=[];for(let n=0,r=t.length;n<r;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Fe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(yn.min,Ps.min),yn.expandByPoint(Ue),Ue.addVectors(yn.max,Ps.max),yn.expandByPoint(Ue)):(yn.expandByPoint(Ps.min),yn.expandByPoint(Ps.max))}yn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ue.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ue));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ue.fromBufferAttribute(o,c),l&&(Wr.fromBufferAttribute(t,c),Ue.add(Wr)),r=Math.max(r,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new R,l[P]=new R;let c=new R,u=new R,h=new R,f=new Jt,d=new Jt,g=new Jt,x=new R,p=new R;function m(P,F,v){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,v),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,F),g.fromBufferAttribute(s,v),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let M=1/(d.x*g.y-g.x*d.y);isFinite(M)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(M),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(M),o[P].add(x),o[F].add(x),o[v].add(x),l[P].add(p),l[F].add(p),l[v].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,F=S.length;P<F;++P){let v=S[P],M=v.start,N=v.count;for(let z=M,k=M+N;z<k;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new R,w=new R,L=new R,A=new R;function E(P){L.fromBufferAttribute(r,P),A.copy(L);let F=o[P];_.copy(F),_.sub(L.multiplyScalar(L.dot(F))).normalize(),w.crossVectors(A,F);let M=w.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,M)}for(let P=0,F=S.length;P<F;++P){let v=S[P],M=v.start,N=v.count;for(let z=M,k=M+N;z<k;z+=3)E(t.getX(z+0)),E(t.getX(z+1)),E(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new R,s=new R,a=new R,o=new R,l=new R,c=new R,u=new R,h=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new ve(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vu=new te,rr=new Vs,To=new dn,xu=new R,Ao=new R,Eo=new R,Co=new R,Sl=new R,Ro=new R,yu=new R,Po=new R,he=class extends En{constructor(t=new we,e=new os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Ro.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Sl.fromBufferAttribute(h,t),a?Ro.addScaledVector(Sl,u):Ro.addScaledVector(Sl.sub(e),u))}e.add(Ro)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),rr.copy(t.ray).recast(t.near),!(To.containsPoint(rr.origin)===!1&&(rr.intersectSphere(To,xu)===null||rr.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(vu.copy(s).invert(),rr.copy(t.ray).applyMatrix4(vu),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],S=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let w=S,L=_;w<L;w+=3){let A=o.getX(w),E=o.getX(w+1),P=o.getX(w+2);r=Io(this,m,t,n,c,u,h,A,E,P),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let S=o.getX(p),_=o.getX(p+1),w=o.getX(p+2);r=Io(this,a,t,n,c,u,h,S,_,w),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],S=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let w=S,L=_;w<L;w+=3){let A=w,E=w+1,P=w+2;r=Io(this,m,t,n,c,u,h,A,E,P),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let S=p,_=p+1,w=p+2;r=Io(this,a,t,n,c,u,h,S,_,w),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}};function Cm(i,t,e,n,r,s,a,o){let l;if(t.side===fn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===ti,o),l===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function Io(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Ao),i.getVertexPosition(l,Eo),i.getVertexPosition(c,Co);let u=Cm(i,t,e,n,Ao,Eo,Co,yu);if(u){let h=new R;hr.getBarycoord(yu,Ao,Eo,Co,h),r&&(u.uv=hr.getInterpolatedAttribute(r,o,l,c,h,new Jt)),s&&(u.uv1=hr.getInterpolatedAttribute(s,o,l,c,h,new Jt)),a&&(u.normal=hr.getInterpolatedAttribute(a,o,l,c,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new R,materialIndex:0};hr.getNormal(Ao,Eo,Co,f.normal),u.face=f,u.barycoord=h}return u}var Ws=class i extends we{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(h,2));function g(x,p,m,S,_,w,L,A,E,P,F){let v=w/E,M=L/P,N=w/2,z=L/2,k=A/2,Z=E+1,B=P+1,W=0,V=0,$=new R;for(let et=0;et<B;et++){let nt=et*M-z;for(let Lt=0;Lt<Z;Lt++){let Wt=Lt*v-N;$[x]=Wt*S,$[p]=nt*_,$[m]=k,c.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[m]=A>0?1:-1,u.push($.x,$.y,$.z),h.push(Lt/E),h.push(1-et/P),W+=1}}for(let et=0;et<P;et++)for(let nt=0;nt<E;nt++){let Lt=f+nt+Z*et,Wt=f+nt+Z*(et+1),q=f+(nt+1)+Z*(et+1),J=f+(nt+1)+Z*et;l.push(Lt,Wt,J),l.push(Wt,q,J),V+=6}o.addGroup(d,V,F),d+=V,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let r in n)t[r]=n[r]}return t}function Rm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Pm={clone:as,merge:nn},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends pr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ia=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new R,_u=new Jt,Mu=new Jt,rn=class extends ia{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,_u,Mu),e.subVectors(Mu,_u)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Us*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xr=-90,qr=1,Sc=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rn(Xr,qr,t,e);r.layers=this.layers,this.add(r);let s=new rn(Xr,qr,t,e);s.layers=this.layers,this.add(s);let a=new rn(Xr,qr,t,e);a.layers=this.layers,this.add(a);let o=new rn(Xr,qr,t,e);o.layers=this.layers,this.add(o);let l=new rn(Xr,qr,t,e);l.layers=this.layers,this.add(l);let c=new rn(Xr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ra=class extends Ke{constructor(t,e,n,r,s,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wc=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ra(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ws(5,5,5),s=new pe({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Qn});s.uniforms.tEquirect.value=e;let a=new he(r,s),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=sn),new Sc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},wl=new R,Dm=new R,Um=new Zt,di=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=wl.subVectors(n,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Um.getNormalMatrix(t),r=this.coplanarPoint(wl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new dn,Lo=new R,ls=class{constructor(t=new di,e=new di,n=new di,r=new di,s=new di,a=new di){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){let n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],x=r[10],p=r[11],m=r[12],S=r[13],_=r[14],w=r[15];if(n[0].setComponents(l-s,f-c,p-d,w-m).normalize(),n[1].setComponents(l+s,f+c,p+d,w+m).normalize(),n[2].setComponents(l+a,f+u,p+g,w+S).normalize(),n[3].setComponents(l-a,f-u,p-g,w-S).normalize(),n[4].setComponents(l-o,f-h,p-x,w-_).normalize(),e===mi)n[5].setComponents(l+o,f+h,p+x,w+_).normalize();else if(e===Jo)n[5].setComponents(o,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Lo.x=r.normal.x>0?t.max.x:t.min.x,Lo.y=r.normal.y>0?t.max.y:t.min.y,Lo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gf(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Nm(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Gi=class i extends we{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=t/o,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let S=m*f-a;for(let _=0;_<c;_++){let w=_*h-s;g.push(w,-S,0),x.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let _=S+c*m,w=S+c*(m+1),L=S+1+c*(m+1),A=S+1+c*m;d.push(_,w,A),d.push(w,L,A)}this.setIndex(d),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,o0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`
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
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,U0=`struct PhysicalMaterial {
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
}`,N0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,tv=`#define MATCAP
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
}`,ev=`#define NORMAL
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
}`,nv=`#define NORMAL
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
}`,iv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,av=`#define TOON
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
}`,lv=`#define TOON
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
}`,cv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,fv=`uniform vec3 color;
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
}`,dv=`uniform float rotation;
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
}`,pv=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Fm,alphahash_pars_fragment:zm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:km,alphatest_pars_fragment:Vm,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:Km,iridescence_fragment:Zm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:r0,common:s0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:a0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:f0,colorspace_pars_fragment:d0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:C0,envmap_vertex:x0,fog_vertex:y0,fog_pars_vertex:_0,fog_fragment:M0,fog_pars_fragment:b0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:w0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:E0,lights_toon_fragment:R0,lights_toon_pars_fragment:P0,lights_phong_fragment:I0,lights_phong_pars_fragment:L0,lights_physical_fragment:D0,lights_physical_pars_fragment:U0,lights_fragment_begin:N0,lights_fragment_maps:F0,lights_fragment_end:z0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:V0,map_fragment:H0,map_pars_fragment:G0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:K0,morphcolor_vertex:Z0,morphnormal_vertex:$0,morphtarget_pars_vertex:J0,morphtarget_vertex:j0,normal_fragment_begin:Q0,normal_fragment_maps:tg,normal_pars_fragment:eg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:ag,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:hg,premultiplied_alpha_fragment:ug,project_vertex:fg,dithering_fragment:dg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:xg,shadowmap_vertex:yg,shadowmask_pars_fragment:_g,skinbase_vertex:Mg,skinning_pars_vertex:bg,skinning_vertex:Sg,skinnormal_vertex:wg,specularmap_fragment:Tg,specularmap_pars_fragment:Ag,tonemapping_fragment:Eg,tonemapping_pars_fragment:Cg,transmission_fragment:Rg,transmission_pars_fragment:Pg,uv_pars_fragment:Ig,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Ug,background_vert:Ng,background_frag:Fg,backgroundCube_vert:zg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:kg,depth_vert:Vg,depth_frag:Hg,distanceRGBA_vert:Gg,distanceRGBA_frag:Wg,equirect_vert:Xg,equirect_frag:qg,linedashed_vert:Yg,linedashed_frag:Kg,meshbasic_vert:Zg,meshbasic_frag:$g,meshlambert_vert:Jg,meshlambert_frag:jg,meshmatcap_vert:Qg,meshmatcap_frag:tv,meshnormal_vert:ev,meshnormal_frag:nv,meshphong_vert:iv,meshphong_frag:rv,meshphysical_vert:sv,meshphysical_frag:ov,meshtoon_vert:av,meshtoon_frag:lv,points_vert:cv,points_frag:hv,shadow_vert:uv,shadow_frag:fv,sprite_vert:dv,sprite_frag:pv},ot={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},$n={basic:{uniforms:nn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:nn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new ne(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:nn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:nn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:nn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new ne(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:nn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:nn([ot.points,ot.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:nn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:nn([ot.common,ot.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:nn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:nn([ot.sprite,ot.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:nn([ot.common,ot.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:nn([ot.lights,ot.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};$n.physical={uniforms:nn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Do={r:0,b:0,g:0},or=new Bn,mv=new te;function gv(i,t,e,n,r,s,a){let o=new ne(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function x(S){let _=!1,w=g(S);w===null?m(o,l):w&&w.isColor&&(m(w,1),_=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(S,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===xa)?(u===void 0&&(u=new he(new Ws(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:as($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),or.copy(_.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(or)),u.material.toneMapped=ce.getTransfer(w.colorSpace)!==ge,(h!==w||f!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new he(new Gi(2,2),new pe({name:"BackgroundMaterial",uniforms:as($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ce.getTransfer(w.colorSpace)!==ge,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,_){S.getRGB(Do,mf(i)),n.buffers.color.setClear(Do.r,Do.g,Do.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(o,l)},render:x,addToRenderList:p}}function vv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(v,M,N,z,k){let Z=!1,B=h(z,N,M);s!==B&&(s=B,c(s.object)),Z=d(v,z,N,k),Z&&g(v,z,N,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,w(v,M,N,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,M,N){let z=N.wireframe===!0,k=n[v.id];k===void 0&&(k={},n[v.id]=k);let Z=k[M.id];Z===void 0&&(Z={},k[M.id]=Z);let B=Z[z];return B===void 0&&(B=f(l()),Z[z]=B),B}function f(v){let M=[],N=[],z=[];for(let k=0;k<e;k++)M[k]=0,N[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:N,attributeDivisors:z,object:v,attributes:{},index:null}}function d(v,M,N,z){let k=s.attributes,Z=M.attributes,B=0,W=N.getAttributes();for(let V in W)if(W[V].location>=0){let et=k[V],nt=Z[V];if(nt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor)),et===void 0||et.attribute!==nt||nt&&et.data!==nt.data)return!0;B++}return s.attributesNum!==B||s.index!==z}function g(v,M,N,z){let k={},Z=M.attributes,B=0,W=N.getAttributes();for(let V in W)if(W[V].location>=0){let et=Z[V];et===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(et=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(et=v.instanceColor));let nt={};nt.attribute=et,et&&et.data&&(nt.data=et.data),k[V]=nt,B++}s.attributes=k,s.attributesNum=B,s.index=z}function x(){let v=s.newAttributes;for(let M=0,N=v.length;M<N;M++)v[M]=0}function p(v){m(v,0)}function m(v,M){let N=s.newAttributes,z=s.enabledAttributes,k=s.attributeDivisors;N[v]=1,z[v]===0&&(i.enableVertexAttribArray(v),z[v]=1),k[v]!==M&&(i.vertexAttribDivisor(v,M),k[v]=M)}function S(){let v=s.newAttributes,M=s.enabledAttributes;for(let N=0,z=M.length;N<z;N++)M[N]!==v[N]&&(i.disableVertexAttribArray(N),M[N]=0)}function _(v,M,N,z,k,Z,B){B===!0?i.vertexAttribIPointer(v,M,N,k,Z):i.vertexAttribPointer(v,M,N,z,k,Z)}function w(v,M,N,z){x();let k=z.attributes,Z=N.getAttributes(),B=M.defaultAttributeValues;for(let W in Z){let V=Z[W];if(V.location>=0){let $=k[W];if($===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),$!==void 0){let et=$.normalized,nt=$.itemSize,Lt=t.get($);if(Lt===void 0)continue;let Wt=Lt.buffer,q=Lt.type,J=Lt.bytesPerElement,gt=q===i.INT||q===i.UNSIGNED_INT||$.gpuType===Jc;if($.isInterleavedBufferAttribute){let ht=$.data,Ft=ht.stride,lt=$.offset;if(ht.isInstancedInterleavedBuffer){for(let wt=0;wt<V.locationSize;wt++)m(V.location+wt,ht.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let wt=0;wt<V.locationSize;wt++)p(V.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let wt=0;wt<V.locationSize;wt++)_(V.location+wt,nt/V.locationSize,q,et,Ft*J,(lt+nt/V.locationSize*wt)*J,gt)}else{if($.isInstancedBufferAttribute){for(let ht=0;ht<V.locationSize;ht++)m(V.location+ht,$.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ht=0;ht<V.locationSize;ht++)p(V.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let ht=0;ht<V.locationSize;ht++)_(V.location+ht,nt/V.locationSize,q,et,nt*J,nt/V.locationSize*ht*J,gt)}}else if(B!==void 0){let et=B[W];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(V.location,et);break;case 3:i.vertexAttrib3fv(V.location,et);break;case 4:i.vertexAttrib4fv(V.location,et);break;default:i.vertexAttrib1fv(V.location,et)}}}}S()}function L(){P();for(let v in n){let M=n[v];for(let N in M){let z=M[N];for(let k in z)u(z[k].object),delete z[k];delete M[N]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let M=n[v.id];for(let N in M){let z=M[N];for(let k in z)u(z[k].object),delete z[k];delete M[N]}delete n[v.id]}function E(v){for(let M in n){let N=n[M];if(N[v.id]===void 0)continue;let z=N[v.id];for(let k in z)u(z[k].object),delete z[k];delete N[v.id]}}function P(){F(),a=!0,s!==r&&(s=r,c(s.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:F,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function xv(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];for(let x=0;x<f.length;x++)e.update(g,n,f[x])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function yv(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let P=E===Ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==vi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Jn&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:w,vertexTextures:L,maxSamples:A}}function _v(i){let t=this,e=null,n=0,r=!1,s=!1,a=new di,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let S=s?0:n,_=S*4,w=m.clippingState||null;l.value=w,w=u(g,f,_,d);for(let L=0;L!==_;++L)w[L]=e[L];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,w=d;_!==x;++_,w+=4)a.copy(h[_]).applyMatrix4(S,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Mv(i){let t=new WeakMap;function e(a,o){return o===Gl?a.mapping=ns:o===Wl&&(a.mapping=is),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Gl||o===Wl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var mr=class extends ia{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zr=4,bu=[.125,.215,.35,.446,.526,.582],ur=20,Tl=new mr,Su=new ne,Al=null,El=0,Cl=0,Rl=!1,lr=(1+Math.sqrt(5))/2,Yr=1/lr,wu=[new R(-lr,Yr,0),new R(lr,Yr,0),new R(-Yr,0,lr),new R(Yr,0,lr),new R(0,lr,-Yr),new R(0,lr,Yr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Al=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Al,El,Cl),this._renderer.xr.enabled=Rl,t.scissorTest=!1,Uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Al=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Ys,format:zn,colorSpace:Wi,depthBuffer:!1},r=Tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bv(s)),this._blurMaterial=Sv(s,t,e)}return r}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,Tl)}_sceneToCubeUV(t,e,n,r){let o=new rn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Su),u.toneMapping=ki,u.autoClear=!1;let d=new os({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new he(new Ws,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(Su),x=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):S===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let _=this._cubeSize;Uo(r,S*_,m>2?_:0,_,_),u.setRenderTarget(r),x&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===ns||t.mapping===is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;Uo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Tl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wu[(r-s-1)%wu.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new he(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ur-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):ur;p>ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ur}`);let m=[],S=0;for(let E=0;E<ur;++E){let P=E/x,F=Math.exp(-P*P/2);m.push(F),E===0?S+=F:E<p&&(S+=2*F)}for(let E=0;E<m.length;E++)m[E]=m[E]/S;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let w=this._sizeLods[r],L=3*w*(r>_-Zr?r-_+Zr:0),A=4*(this._cubeSize-w);Uo(e,L,A,3*w,2*w),l.setRenderTarget(e),l.render(h,Tl)}};function bv(i){let t=[],e=[],n=[],r=i,s=i-Zr+1+bu.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Zr?l=bu[a-i+Zr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,p=2,m=1,S=new Float32Array(x*g*d),_=new Float32Array(p*g*d),w=new Float32Array(m*g*d);for(let A=0;A<d;A++){let E=A%3*2/3-1,P=A>2?0:-1,F=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];S.set(F,x*g*A),_.set(f,p*g*A);let v=[A,A,A,A,A,A];w.set(v,m*g*A)}let L=new we;L.setAttribute("position",new ve(S,x)),L.setAttribute("uv",new ve(_,p)),L.setAttribute("faceIndex",new ve(w,m)),t.push(L),r>Zr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tu(i,t,e){let n=new _n(i,t,e);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uo(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Sv(i,t,e){let n=new Float32Array(ur),r=new R(0,1,0);return new pe({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Au(){return new pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Eu(){return new pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function wv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Gl||l===Wl,u=l===ns||l===is;if(c||u){let h=t.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new sa(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new sa(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Tv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&qo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Av(i,t,e,n){let r={},s=new WeakMap;function a(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],i.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let _=0,w=S.length;_<w;_+=3){let L=S[_+0],A=S[_+1],E=S[_+2];f.push(L,A,A,E,E,L)}}else if(g!==void 0){let S=g.array;x=g.version;for(let _=0,w=S.length/3-1;_<w;_+=3){let L=_+0,A=_+1,E=_+2;f.push(L,A,A,E,E,L)}}else return;let p=new(df(f)?na:ea)(f,1);p.version=x;let m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Ev(i,t,e){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*a,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function h(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let m=0;for(let S=0;S<g;S++)m+=d[S];for(let S=0;S<x.length;S++)e.update(m,n,x[S])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Cv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Rv(i,t,e){let n=new WeakMap,r=new Se;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let F=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let w=o.attributes.position.count*_,L=1;w>t.maxTextureSize&&(L=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let A=new Float32Array(w*L*4*h),E=new Qo(A,w,L,h);E.type=Jn,E.needsUpdate=!0;let P=_*4;for(let v=0;v<h;v++){let M=p[v],N=m[v],z=S[v],k=w*L*4*v;for(let Z=0;Z<M.count;Z++){let B=Z*P;d===!0&&(r.fromBufferAttribute(M,Z),A[k+B+0]=r.x,A[k+B+1]=r.y,A[k+B+2]=r.z,A[k+B+3]=0),g===!0&&(r.fromBufferAttribute(N,Z),A[k+B+4]=r.x,A[k+B+5]=r.y,A[k+B+6]=r.z,A[k+B+7]=0),x===!0&&(r.fromBufferAttribute(z,Z),A[k+B+8]=r.x,A[k+B+9]=r.y,A[k+B+10]=r.z,A[k+B+11]=z.itemSize===4?r.w:1)}}f={count:h,texture:E,size:new Jt(w,L)},n.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Pv(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}var oa=class extends Ke{constructor(t,e,n,r,s,a,o,l,c,u=Jr){if(u!==Jr&&u!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Jr&&(n=dr),n===void 0&&u===ss&&(n=rs),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vf=new Ke,Cu=new oa(1,1),xf=new Qo,yf=new bc,_f=new ra,Ru=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Ru[r];if(s===void 0&&(s=new Float32Array(r),Ru[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _a(i,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function Nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Du.set(n),i.uniformMatrix2fv(this.addr,!1,Du),Ie(e,n)}}function Fv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),Ie(e,n)}}function zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),Ie(e,n)}}function Ov(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Hv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function qv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Cu.compareFunction=uf,s=Cu):s=vf,e.setTexture2D(t||s,r)}function Yv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||yf,r)}function Kv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||_f,r)}function Zv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||xf,r)}function $v(i){switch(i){case 5126:return Iv;case 35664:return Lv;case 35665:return Dv;case 35666:return Uv;case 35674:return Nv;case 35675:return Fv;case 35676:return zv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return Vv;case 5125:return Hv;case 36294:return Gv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Zv}}function Jv(i,t){i.uniform1fv(this.addr,t)}function jv(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function Qv(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function tx(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function ex(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nx(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ix(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rx(i,t){i.uniform1iv(this.addr,t)}function sx(i,t){i.uniform2iv(this.addr,t)}function ox(i,t){i.uniform3iv(this.addr,t)}function ax(i,t){i.uniform4iv(this.addr,t)}function lx(i,t){i.uniform1uiv(this.addr,t)}function cx(i,t){i.uniform2uiv(this.addr,t)}function hx(i,t){i.uniform3uiv(this.addr,t)}function ux(i,t){i.uniform4uiv(this.addr,t)}function fx(i,t,e){let n=this.cache,r=t.length,s=_a(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||vf,s[a])}function dx(i,t,e){let n=this.cache,r=t.length,s=_a(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||yf,s[a])}function px(i,t,e){let n=this.cache,r=t.length,s=_a(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||_f,s[a])}function mx(i,t,e){let n=this.cache,r=t.length,s=_a(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||xf,s[a])}function gx(i){switch(i){case 5126:return Jv;case 35664:return jv;case 35665:return Qv;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return rx;case 35667:case 35671:return sx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$v(e.type)}},Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gx(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Uu(i,t){i.seq.push(t),i.map[t.id]=t}function vx(i,t,e){let n=i.name,r=n.length;for(Pl.lastIndex=0;;){let s=Pl.exec(n),a=Pl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Uu(e,c===void 0?new Tc(o,i,t):new Ac(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Ec(o),Uu(e,h)),e=h}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);vx(s,a,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Nu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xx=37297,yx=0;function _x(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Mx(i){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(i),n;switch(t===e?n="":t===$o&&e===Zo?n="LinearDisplayP3ToLinearSRGB":t===Zo&&e===$o&&(n="LinearSRGBToLinearDisplayP3"),i){case Wi:case ya:return[n,"LinearTransferOETF"];case Zn:case rh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+_x(i.getShaderSource(t),a)}else return r}function bx(i,t){let e=Mx(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Sx(i,t){let e;switch(t){case Ip:e="Linear";break;case Lp:e="Reinhard";break;case Dp:e="Cineon";break;case Up:e="ACESFilmic";break;case Fp:e="AgX";break;case zp:e="Neutral";break;case Np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var No=new R;function wx(){ce.getLuminanceCoefficients(No);let i=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function Ax(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ds(i){return i!==""}function zu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ou(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(Cx,Px)}var Rx=new Map;function Px(i,t){let e=Kt[t];if(e===void 0){let n=Rx.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cc(e)}var Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(i){return i.replace(Ix,Lx)}function Lx(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ku(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Dx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ux(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Nx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===is&&(t="ENVMAP_MODE_REFRACTION"),t}function Fx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qu:t="ENVMAP_BLENDING_MULTIPLY";break;case Rp:t="ENVMAP_BLENDING_MIX";break;case Pp:t="ENVMAP_BLENDING_ADD";break}return t}function zx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ox(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Dx(e),c=Ux(e),u=Nx(e),h=Fx(e),f=zx(e),d=Tx(e),g=Ax(s),x=r.createProgram(),p,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`)):(p=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),m=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ki?Sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,bx("linearToOutputTexel",e.outputColorSpace),wx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),a=Cc(a),a=zu(a,e),a=Ou(a,e),o=Cc(o),o=zu(o,e),o=Ou(o,e),a=Bu(a),o=Bu(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=S+p+a,w=S+m+o,L=Nu(r,r.VERTEX_SHADER,_),A=Nu(r,r.FRAGMENT_SHADER,w);r.attachShader(x,L),r.attachShader(x,A),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(M){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(x).trim(),z=r.getShaderInfoLog(L).trim(),k=r.getShaderInfoLog(A).trim(),Z=!0,B=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,L,A);else{let W=Fu(r,L,"vertex"),V=Fu(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+N+`
`+W+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||k==="")&&(B=!1);B&&(M.diagnostics={runnable:Z,programLog:N,vertexShader:{log:z,prefix:p},fragmentShader:{log:k,prefix:m}})}r.deleteShader(L),r.deleteShader(A),P=new Qr(r,x),F=Ex(r,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let F;this.getAttributes=function(){return F===void 0&&E(this),F};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,xx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=A,this}var Bx=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=Bx++,this.code=t,this.usedTimes=0}};function kx(i,t,e,n,r,s,a){let o=new Hs,l=new Rc,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,d=r.vertexTextures,g=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,M,N,z,k){let Z=z.fog,B=k.geometry,W=v.isMeshStandardMaterial?z.environment:null,V=(v.isMeshStandardMaterial?e:t).get(v.envMap||W),$=V&&V.mapping===xa?V.image.height:null,et=x[v.type];v.precision!==null&&(g=r.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let nt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Lt=nt!==void 0?nt.length:0,Wt=0;B.morphAttributes.position!==void 0&&(Wt=1),B.morphAttributes.normal!==void 0&&(Wt=2),B.morphAttributes.color!==void 0&&(Wt=3);let q,J,gt,ht;if(et){let un=$n[et];q=un.vertexShader,J=un.fragmentShader}else q=v.vertexShader,J=v.fragmentShader,l.update(v),gt=l.getVertexShaderID(v),ht=l.getFragmentShaderID(v);let Ft=i.getRenderTarget(),lt=k.isInstancedMesh===!0,wt=k.isBatchedMesh===!0,zt=!!v.map,Tt=!!v.matcap,C=!!V,jt=!!v.aoMap,Dt=!!v.lightMap,Ut=!!v.bumpMap,_t=!!v.normalMap,qt=!!v.displacementMap,Pt=!!v.emissiveMap,T=!!v.metalnessMap,y=!!v.roughnessMap,O=v.anisotropy>0,K=v.clearcoat>0,Q=v.dispersion>0,Y=v.iridescence>0,yt=v.sheen>0,at=v.transmission>0,pt=O&&!!v.anisotropyMap,Qt=K&&!!v.clearcoatMap,tt=K&&!!v.clearcoatNormalMap,vt=K&&!!v.clearcoatRoughnessMap,Ot=Y&&!!v.iridescenceMap,xt=Y&&!!v.iridescenceThicknessMap,st=yt&&!!v.sheenColorMap,Bt=yt&&!!v.sheenRoughnessMap,Rt=!!v.specularMap,oe=!!v.specularColorMap,I=!!v.specularIntensityMap,ut=at&&!!v.transmissionMap,X=at&&!!v.thicknessMap,j=!!v.gradientMap,ft=!!v.alphaMap,mt=v.alphaTest>0,ee=!!v.alphaHash,Ee=!!v.extensions,hn=ki;v.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(hn=i.toneMapping);let re={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:J,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:ht,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:wt,batchingColor:wt&&k._colorsTexture!==null,instancing:lt,instancingColor:lt&&k.instanceColor!==null,instancingMorph:lt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:Wi,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:Tt,envMap:C,envMapMode:C&&V.mapping,envMapCubeUVHeight:$,aoMap:jt,lightMap:Dt,bumpMap:Ut,normalMap:_t,displacementMap:d&&qt,emissiveMap:Pt,normalMapObjectSpace:_t&&v.normalMapType===Hp,normalMapTangentSpace:_t&&v.normalMapType===Vp,metalnessMap:T,roughnessMap:y,anisotropy:O,anisotropyMap:pt,clearcoat:K,clearcoatMap:Qt,clearcoatNormalMap:tt,clearcoatRoughnessMap:vt,dispersion:Q,iridescence:Y,iridescenceMap:Ot,iridescenceThicknessMap:xt,sheen:yt,sheenColorMap:st,sheenRoughnessMap:Bt,specularMap:Rt,specularColorMap:oe,specularIntensityMap:I,transmission:at,transmissionMap:ut,thicknessMap:X,gradientMap:j,opaque:v.transparent===!1&&v.blending===$r&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:mt,alphaHash:ee,combine:v.combine,mapUv:zt&&p(v.map.channel),aoMapUv:jt&&p(v.aoMap.channel),lightMapUv:Dt&&p(v.lightMap.channel),bumpMapUv:Ut&&p(v.bumpMap.channel),normalMapUv:_t&&p(v.normalMap.channel),displacementMapUv:qt&&p(v.displacementMap.channel),emissiveMapUv:Pt&&p(v.emissiveMap.channel),metalnessMapUv:T&&p(v.metalnessMap.channel),roughnessMapUv:y&&p(v.roughnessMap.channel),anisotropyMapUv:pt&&p(v.anisotropyMap.channel),clearcoatMapUv:Qt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:st&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&p(v.sheenRoughnessMap.channel),specularMapUv:Rt&&p(v.specularMap.channel),specularColorMapUv:oe&&p(v.specularColorMap.channel),specularIntensityMapUv:I&&p(v.specularIntensityMap.channel),transmissionMapUv:ut&&p(v.transmissionMap.channel),thicknessMapUv:X&&p(v.thicknessMap.channel),alphaMapUv:ft&&p(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_t||O),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(zt||ft),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:Wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:hn,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&ce.getTransfer(v.map.colorSpace)===ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ne,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ee&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&v.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function S(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)M.push(N),M.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(_(M,v),w(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function _(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function w(v,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),v.push(o.mask)}function L(v){let M=x[v.type],N;if(M){let z=$n[M];N=Pm.clone(z.uniforms)}else N=v.uniforms;return N}function A(v,M){let N;for(let z=0,k=u.length;z<k;z++){let Z=u[z];if(Z.cacheKey===M){N=Z,++N.usedTimes;break}}return N===void 0&&(N=new Ox(i,M,v,s),u.push(N)),N}function E(v){if(--v.usedTimes===0){let M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),v.destroy()}}function P(v){l.remove(v)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:L,acquireProgram:A,releaseProgram:E,releaseShaderCache:P,programs:u,dispose:F}}function Vx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Hx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hu(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(h,f,d,g,x,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),t++,m}function o(h,f,d,g,x,p){let m=a(h,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):e.push(m)}function l(h,f,d,g,x,p){let m=a(h,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||Hx),n.length>1&&n.sort(f||Vu),r.length>1&&r.sort(f||Vu)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Gx(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new Hu,i.set(n,[a])):r>=s.length?(a=new Hu,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new ne};break;case"SpotLight":e={position:new R,direction:new R,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Xx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qx=0;function Yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kx(i){let t=new Wx,e=Xx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let r=new R,s=new te,a=new te;function o(c){let u=0,h=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,S=0,_=0,w=0,L=0,A=0,E=0;c.sort(Yx);for(let F=0,v=c.length;F<v;F++){let M=c[F],N=M.color,z=M.intensity,k=M.distance,Z=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=N.r*z,h+=N.g*z,f+=N.b*z;else if(M.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(M.sh.coefficients[B],z);E++}else if(M.isDirectionalLight){let B=t.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let W=M.shadow,V=e.get(M);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=M.shadow.matrix,S++}n.directional[d]=B,d++}else if(M.isSpotLight){let B=t.get(M);B.position.setFromMatrixPosition(M.matrixWorld),B.color.copy(N).multiplyScalar(z),B.distance=k,B.coneCos=Math.cos(M.angle),B.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),B.decay=M.decay,n.spot[x]=B;let W=M.shadow;if(M.map&&(n.spotLightMap[L]=M.map,L++,W.updateMatrices(M),M.castShadow&&A++),n.spotLightMatrix[x]=W.matrix,M.castShadow){let V=e.get(M);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=Z,w++}x++}else if(M.isRectAreaLight){let B=t.get(M);B.color.copy(N).multiplyScalar(z),B.halfWidth.set(M.width*.5,0,0),B.halfHeight.set(0,M.height*.5,0),n.rectArea[p]=B,p++}else if(M.isPointLight){let B=t.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),B.distance=M.distance,B.decay=M.decay,M.castShadow){let W=M.shadow,V=e.get(M);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=M.shadow.matrix,_++}n.point[g]=B,g++}else if(M.isHemisphereLight){let B=t.get(M);B.skyColor.copy(M.color).multiplyScalar(z),B.groundColor.copy(M.groundColor).multiplyScalar(z),n.hemi[m]=B,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==S||P.numPointShadows!==_||P.numSpotShadows!==w||P.numSpotMaps!==L||P.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=w+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=S,P.numPointShadows=_,P.numSpotShadows=w,P.numSpotMaps=L,P.numLightProbes=E,n.version=qx++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let _=c[m];if(_.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),h++}else if(_.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),a.identity(),s.copy(_.matrixWorld),s.premultiply(p),a.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function Gu(i){let t=new Kx(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Zx(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Gu(i),t.set(r,[o])):s>=a.length?(o=new Gu(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ic=class extends pr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lc=class extends pr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`;function jx(i,t,e){let n=new ls,r=new Jt,s=new Jt,a=new Se,o=new Ic({depthPacking:kp}),l=new Lc,c={},u=e.maxTextureSize,h={[ti]:fn,[fn]:ti,[Ne]:Ne},f=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:$x,fragmentShader:Jx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let m=this.type;this.render=function(A,E,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let F=i.getRenderTarget(),v=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Qn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=m!==fi&&this.type===fi,k=m===fi&&this.type!==fi;for(let Z=0,B=A.length;Z<B;Z++){let W=A[Z],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let $=V.getFrameExtents();if(r.multiply($),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,V.mapSize.y=s.y)),V.map===null||z===!0||k===!0){let nt=this.type!==fi?{minFilter:Ye,magFilter:Ye}:{};V.map!==null&&V.map.dispose(),V.map=new _n(r.x,r.y,nt),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let et=V.getViewportCount();for(let nt=0;nt<et;nt++){let Lt=V.getViewport(nt);a.set(s.x*Lt.x,s.y*Lt.y,s.x*Lt.z,s.y*Lt.w),N.viewport(a),V.updateMatrices(W,nt),n=V.getFrustum(),w(E,P,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===fi&&S(V,P),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(F,v,M)};function S(A,E){let P=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new _n(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,P,d,x,null)}function _(A,E,P,F){let v=null,M=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(M!==void 0)v=M;else if(v=P.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let N=v.uuid,z=E.uuid,k=c[N];k===void 0&&(k={},c[N]=k);let Z=k[z];Z===void 0&&(Z=v.clone(),k[z]=Z,E.addEventListener("dispose",L)),v=Z}if(v.visible=E.visible,v.wireframe=E.wireframe,F===fi?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:h[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=i.properties.get(v);N.light=P}return v}function w(A,E,P,F,v){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===fi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let z=t.update(A),k=A.material;if(Array.isArray(k)){let Z=z.groups;for(let B=0,W=Z.length;B<W;B++){let V=Z[B],$=k[V.materialIndex];if($&&$.visible){let et=_(A,$,F,v);A.onBeforeShadow(i,A,E,P,z,et,V),i.renderBufferDirect(P,null,z,et,A,V),A.onAfterShadow(i,A,E,P,z,et,V)}}}else if(k.visible){let Z=_(A,k,F,v);A.onBeforeShadow(i,A,E,P,z,Z,null),i.renderBufferDirect(P,null,z,Z,A,null),A.onAfterShadow(i,A,E,P,z,Z,null)}}let N=A.children;for(let z=0,k=N.length;z<k;z++)w(N[z],E,P,F,v)}function L(A){A.target.removeEventListener("dispose",L);for(let P in c){let F=c[P],v=A.target.uuid;v in F&&(F[v].dispose(),delete F[v])}}}var Qx={[Fl]:zl,[Ol]:Vl,[Bl]:Hl,[es]:kl,[zl]:Fl,[Vl]:Ol,[Hl]:Bl,[kl]:es};function ty(i){function t(){let I=!1,ut=new Se,X=null,j=new Se(0,0,0,0);return{setMask:function(ft){X!==ft&&!I&&(i.colorMask(ft,ft,ft,ft),X=ft)},setLocked:function(ft){I=ft},setClear:function(ft,mt,ee,Ee,hn){hn===!0&&(ft*=Ee,mt*=Ee,ee*=Ee),ut.set(ft,mt,ee,Ee),j.equals(ut)===!1&&(i.clearColor(ft,mt,ee,Ee),j.copy(ut))},reset:function(){I=!1,X=null,j.set(-1,0,0,0)}}}function e(){let I=!1,ut=!1,X=null,j=null,ft=null;return{setReversed:function(mt){ut=mt},setTest:function(mt){mt?gt(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(mt){X!==mt&&!I&&(i.depthMask(mt),X=mt)},setFunc:function(mt){if(ut&&(mt=Qx[mt]),j!==mt){switch(mt){case Fl:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case Bl:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Vl:i.depthFunc(i.GREATER);break;case Hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=mt}},setLocked:function(mt){I=mt},setClear:function(mt){ft!==mt&&(i.clearDepth(mt),ft=mt)},reset:function(){I=!1,X=null,j=null,ft=null}}}function n(){let I=!1,ut=null,X=null,j=null,ft=null,mt=null,ee=null,Ee=null,hn=null;return{setTest:function(re){I||(re?gt(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(re){ut!==re&&!I&&(i.stencilMask(re),ut=re)},setFunc:function(re,un,oi){(X!==re||j!==un||ft!==oi)&&(i.stencilFunc(re,un,oi),X=re,j=un,ft=oi)},setOp:function(re,un,oi){(mt!==re||ee!==un||Ee!==oi)&&(i.stencilOp(re,un,oi),mt=re,ee=un,Ee=oi)},setLocked:function(re){I=re},setClear:function(re){hn!==re&&(i.clearStencil(re),hn=re)},reset:function(){I=!1,ut=null,X=null,j=null,ft=null,mt=null,ee=null,Ee=null,hn=null}}}let r=new t,s=new e,a=new n,o=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,f=[],d=null,g=!1,x=null,p=null,m=null,S=null,_=null,w=null,L=null,A=new ne(0,0,0),E=0,P=!1,F=null,v=null,M=null,N=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,B=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(W)[1]),Z=B>=1):W.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Z=B>=2);let V=null,$={},et=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),Lt=new Se().fromArray(et),Wt=new Se().fromArray(nt);function q(I,ut,X,j){let ft=new Uint8Array(4),mt=i.createTexture();i.bindTexture(I,mt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<X;ee++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(ut+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return mt}let J={};J[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),s.setFunc(es),Dt(!1),Ut($h),gt(i.CULL_FACE),C(Qn);function gt(I){c[I]!==!0&&(i.enable(I),c[I]=!0)}function ht(I){c[I]!==!1&&(i.disable(I),c[I]=!1)}function Ft(I,ut){return u[I]!==ut?(i.bindFramebuffer(I,ut),u[I]=ut,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function lt(I,ut){let X=f,j=!1;if(I){X=h.get(ut),X===void 0&&(X=[],h.set(ut,X));let ft=I.textures;if(X.length!==ft.length||X[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,ee=ft.length;mt<ee;mt++)X[mt]=i.COLOR_ATTACHMENT0+mt;X.length=ft.length,j=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,j=!0);j&&i.drawBuffers(X)}function wt(I){return d!==I?(i.useProgram(I),d=I,!0):!1}let zt={[cr]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};zt[pp]=i.MIN,zt[mp]=i.MAX;let Tt={[gp]:i.ZERO,[vp]:i.ONE,[xp]:i.SRC_COLOR,[Ul]:i.SRC_ALPHA,[wp]:i.SRC_ALPHA_SATURATE,[bp]:i.DST_COLOR,[_p]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[Nl]:i.ONE_MINUS_SRC_ALPHA,[Sp]:i.ONE_MINUS_DST_COLOR,[Mp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Ap]:i.ONE_MINUS_CONSTANT_COLOR,[Ep]:i.CONSTANT_ALPHA,[Cp]:i.ONE_MINUS_CONSTANT_ALPHA};function C(I,ut,X,j,ft,mt,ee,Ee,hn,re){if(I===Qn){g===!0&&(ht(i.BLEND),g=!1);return}if(g===!1&&(gt(i.BLEND),g=!0),I!==up){if(I!==x||re!==P){if((p!==cr||_!==cr)&&(i.blendEquation(i.FUNC_ADD),p=cr,_=cr),re)switch(I){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFunc(i.ONE,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}m=null,S=null,w=null,L=null,A.set(0,0,0),E=0,x=I,P=re}return}ft=ft||ut,mt=mt||X,ee=ee||j,(ut!==p||ft!==_)&&(i.blendEquationSeparate(zt[ut],zt[ft]),p=ut,_=ft),(X!==m||j!==S||mt!==w||ee!==L)&&(i.blendFuncSeparate(Tt[X],Tt[j],Tt[mt],Tt[ee]),m=X,S=j,w=mt,L=ee),(Ee.equals(A)===!1||hn!==E)&&(i.blendColor(Ee.r,Ee.g,Ee.b,hn),A.copy(Ee),E=hn),x=I,P=!1}function jt(I,ut){I.side===Ne?ht(i.CULL_FACE):gt(i.CULL_FACE);let X=I.side===fn;ut&&(X=!X),Dt(X),I.blending===$r&&I.transparent===!1?C(Qn):C(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),r.setMask(I.colorWrite);let j=I.stencilWrite;a.setTest(j),j&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),qt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(I){F!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),F=I)}function Ut(I){I!==lp?(gt(i.CULL_FACE),I!==v&&(I===$h?i.cullFace(i.BACK):I===cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),v=I}function _t(I){I!==M&&(Z&&i.lineWidth(I),M=I)}function qt(I,ut,X){I?(gt(i.POLYGON_OFFSET_FILL),(N!==ut||z!==X)&&(i.polygonOffset(ut,X),N=ut,z=X)):ht(i.POLYGON_OFFSET_FILL)}function Pt(I){I?gt(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function T(I){I===void 0&&(I=i.TEXTURE0+k-1),V!==I&&(i.activeTexture(I),V=I)}function y(I,ut,X){X===void 0&&(V===null?X=i.TEXTURE0+k-1:X=V);let j=$[X];j===void 0&&(j={type:void 0,texture:void 0},$[X]=j),(j.type!==I||j.texture!==ut)&&(V!==X&&(i.activeTexture(X),V=X),i.bindTexture(I,ut||J[I]),j.type=I,j.texture=ut)}function O(){let I=$[V];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function at(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(I){Lt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Lt.copy(I))}function st(I){Wt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Wt.copy(I))}function Bt(I,ut){let X=l.get(ut);X===void 0&&(X=new WeakMap,l.set(ut,X));let j=X.get(I);j===void 0&&(j=i.getUniformBlockIndex(ut,I.name),X.set(I,j))}function Rt(I,ut){let j=l.get(ut).get(I);o.get(ut)!==j&&(i.uniformBlockBinding(ut,j,I.__bindingPointIndex),o.set(ut,j))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},V=null,$={},u={},h=new WeakMap,f=[],d=null,g=!1,x=null,p=null,m=null,S=null,_=null,w=null,L=null,A=new ne(0,0,0),E=0,P=!1,F=null,v=null,M=null,N=null,z=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:gt,disable:ht,bindFramebuffer:Ft,drawBuffers:lt,useProgram:wt,setBlending:C,setMaterial:jt,setFlipSided:Dt,setCullFace:Ut,setLineWidth:_t,setPolygonOffset:qt,setScissorTest:Pt,activeTexture:T,bindTexture:y,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:vt,texImage3D:Ot,updateUBOMapping:Bt,uniformBlockBinding:Rt,texStorage2D:Qt,texStorage3D:tt,texSubImage2D:Y,texSubImage3D:yt,compressedTexSubImage2D:at,compressedTexSubImage3D:pt,scissor:xt,viewport:st,reset:oe}}function Wu(i,t,e,n){let r=ey(n);switch(e){case sf:return i*t;case af:return i*t;case lf:return i*t*2;case th:return i*t/r.components*r.byteLength;case eh:return i*t/r.components*r.byteLength;case cf:return i*t*2/r.components*r.byteLength;case nh:return i*t*2/r.components*r.byteLength;case of:return i*t*3/r.components*r.byteLength;case zn:return i*t*4/r.components*r.byteLength;case ih:return i*t*4/r.components*r.byteLength;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:case Zl:return Math.max(i,16)*Math.max(t,8)/4;case ql:case Kl:return Math.max(i,8)*Math.max(t,8)/2;case $l:case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xo:case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hf:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ey(i){switch(i){case vi:case ef:return{byteLength:1,components:1};case Os:case nf:case Ys:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case dr:case Jc:case Jn:return{byteLength:4,components:1};case rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ny(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return d?new OffscreenCanvas(T,y):ks("canvas")}function x(T,y,O){let K=1,Q=Pt(T);if((Q.width>O||Q.height>O)&&(K=O/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(K*Q.width),yt=Math.floor(K*Q.height);h===void 0&&(h=g(Y,yt));let at=y?g(Y,yt):h;return at.width=Y,at.height=yt,at.getContext("2d").drawImage(T,0,0,Y,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+yt+")."),at}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function p(T){return T.generateMipmaps&&T.minFilter!==Ye&&T.minFilter!==sn}function m(T){i.generateMipmap(T)}function S(T,y,O,K,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=y;if(y===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),y===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),y===i.RGBA){let yt=Q?Ko:ce.getTransfer(K);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=yt===ge?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(T,y){let O;return T?y===null||y===dr||y===rs?O=i.DEPTH24_STENCIL8:y===Jn?O=i.DEPTH32F_STENCIL8:y===Os&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===dr||y===rs?O=i.DEPTH_COMPONENT24:y===Jn?O=i.DEPTH_COMPONENT32F:y===Os&&(O=i.DEPTH_COMPONENT16),O}function w(T,y){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ye&&T.minFilter!==sn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function L(T){let y=T.target;y.removeEventListener("dispose",L),E(y),y.isVideoTexture&&u.delete(y)}function A(T){let y=T.target;y.removeEventListener("dispose",A),F(y)}function E(T){let y=n.get(T);if(y.__webglInit===void 0)return;let O=T.source,K=f.get(O);if(K){let Q=K[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&P(T),Object.keys(K).length===0&&f.delete(O)}n.remove(T)}function P(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let O=T.source,K=f.get(O);delete K[y.__cacheKey],a.memory.textures--}function F(T){let y=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let Q=0;Q<y.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=T.textures;for(let K=0,Q=O.length;K<Q;K++){let Y=n.get(O[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(O[K])}n.remove(T)}let v=0;function M(){v=0}function N(){let T=v;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),v+=1,T}function z(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function k(T,y){let O=n.get(T);if(T.isVideoTexture&&_t(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(O,T,y);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function Z(T,y){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Wt(O,T,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function B(T,y){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Wt(O,T,y);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function W(T,y){let O=n.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let V={[zs]:i.REPEAT,[fr]:i.CLAMP_TO_EDGE,[Xl]:i.MIRRORED_REPEAT},$={[Ye]:i.NEAREST,[Op]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},et={[Gp]:i.NEVER,[Zp]:i.ALWAYS,[Wp]:i.LESS,[uf]:i.LEQUAL,[Xp]:i.EQUAL,[Kp]:i.GEQUAL,[qp]:i.GREATER,[Yp]:i.NOTEQUAL};function nt(T,y){if(y.type===Jn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===sn||y.magFilter===nl||y.magFilter===mo||y.magFilter===pi||y.minFilter===sn||y.minFilter===nl||y.minFilter===mo||y.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,V[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,V[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,V[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,$[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,$[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,et[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ye||y.minFilter!==mo&&y.minFilter!==pi||y.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Lt(T,y){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",L));let K=y.source,Q=f.get(K);Q===void 0&&(Q={},f.set(K,Q));let Y=z(y);if(Y!==T.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[Y].usedTimes++;let yt=Q[T.__cacheKey];yt!==void 0&&(Q[T.__cacheKey].usedTimes--,yt.usedTimes===0&&P(y)),T.__cacheKey=Y,T.__webglTexture=Q[Y].texture}return O}function Wt(T,y,O){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);let Q=Lt(T,y),Y=y.source;e.bindTexture(K,T.__webglTexture,i.TEXTURE0+O);let yt=n.get(Y);if(Y.version!==yt.__version||Q===!0){e.activeTexture(i.TEXTURE0+O);let at=ce.getPrimaries(ce.workingColorSpace),pt=y.colorSpace===Bi?null:ce.getPrimaries(y.colorSpace),Qt=y.colorSpace===Bi||at===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let tt=x(y.image,!1,r.maxTextureSize);tt=qt(y,tt);let vt=s.convert(y.format,y.colorSpace),Ot=s.convert(y.type),xt=S(y.internalFormat,vt,Ot,y.colorSpace,y.isVideoTexture);nt(K,y);let st,Bt=y.mipmaps,Rt=y.isVideoTexture!==!0,oe=yt.__version===void 0||Q===!0,I=Y.dataReady,ut=w(y,tt);if(y.isDepthTexture)xt=_(y.format===ss,y.type),oe&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,xt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,xt,tt.width,tt.height,0,vt,Ot,null));else if(y.isDataTexture)if(Bt.length>0){Rt&&oe&&e.texStorage2D(i.TEXTURE_2D,ut,xt,Bt[0].width,Bt[0].height);for(let X=0,j=Bt.length;X<j;X++)st=Bt[X],Rt?I&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,st.width,st.height,vt,Ot,st.data):e.texImage2D(i.TEXTURE_2D,X,xt,st.width,st.height,0,vt,Ot,st.data);y.generateMipmaps=!1}else Rt?(oe&&e.texStorage2D(i.TEXTURE_2D,ut,xt,tt.width,tt.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,vt,Ot,tt.data)):e.texImage2D(i.TEXTURE_2D,0,xt,tt.width,tt.height,0,vt,Ot,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Rt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,xt,Bt[0].width,Bt[0].height,tt.depth);for(let X=0,j=Bt.length;X<j;X++)if(st=Bt[X],y.format!==zn)if(vt!==null)if(Rt){if(I)if(y.layerUpdates.size>0){let ft=Wu(st.width,st.height,y.format,y.type);for(let mt of y.layerUpdates){let ee=st.data.subarray(mt*ft/st.data.BYTES_PER_ELEMENT,(mt+1)*ft/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,mt,st.width,st.height,1,vt,ee,0,0)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,st.width,st.height,tt.depth,vt,st.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,xt,st.width,st.height,tt.depth,0,st.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,st.width,st.height,tt.depth,vt,Ot,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,xt,st.width,st.height,tt.depth,0,vt,Ot,st.data)}else{Rt&&oe&&e.texStorage2D(i.TEXTURE_2D,ut,xt,Bt[0].width,Bt[0].height);for(let X=0,j=Bt.length;X<j;X++)st=Bt[X],y.format!==zn?vt!==null?Rt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,st.width,st.height,vt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,X,xt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?I&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,st.width,st.height,vt,Ot,st.data):e.texImage2D(i.TEXTURE_2D,X,xt,st.width,st.height,0,vt,Ot,st.data)}else if(y.isDataArrayTexture)if(Rt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,xt,tt.width,tt.height,tt.depth),I)if(y.layerUpdates.size>0){let X=Wu(tt.width,tt.height,y.format,y.type);for(let j of y.layerUpdates){let ft=tt.data.subarray(j*X/tt.data.BYTES_PER_ELEMENT,(j+1)*X/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,tt.width,tt.height,1,vt,Ot,ft)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,Ot,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,tt.width,tt.height,tt.depth,0,vt,Ot,tt.data);else if(y.isData3DTexture)Rt?(oe&&e.texStorage3D(i.TEXTURE_3D,ut,xt,tt.width,tt.height,tt.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,Ot,tt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,tt.width,tt.height,tt.depth,0,vt,Ot,tt.data);else if(y.isFramebufferTexture){if(oe)if(Rt)e.texStorage2D(i.TEXTURE_2D,ut,xt,tt.width,tt.height);else{let X=tt.width,j=tt.height;for(let ft=0;ft<ut;ft++)e.texImage2D(i.TEXTURE_2D,ft,xt,X,j,0,vt,Ot,null),X>>=1,j>>=1}}else if(Bt.length>0){if(Rt&&oe){let X=Pt(Bt[0]);e.texStorage2D(i.TEXTURE_2D,ut,xt,X.width,X.height)}for(let X=0,j=Bt.length;X<j;X++)st=Bt[X],Rt?I&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,vt,Ot,st):e.texImage2D(i.TEXTURE_2D,X,xt,vt,Ot,st);y.generateMipmaps=!1}else if(Rt){if(oe){let X=Pt(tt);e.texStorage2D(i.TEXTURE_2D,ut,xt,X.width,X.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ot,tt)}else e.texImage2D(i.TEXTURE_2D,0,xt,vt,Ot,tt);p(y)&&m(K),yt.__version=Y.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function q(T,y,O){if(y.image.length!==6)return;let K=Lt(T,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let Y=n.get(Q);if(Q.version!==Y.__version||K===!0){e.activeTexture(i.TEXTURE0+O);let yt=ce.getPrimaries(ce.workingColorSpace),at=y.colorSpace===Bi?null:ce.getPrimaries(y.colorSpace),pt=y.colorSpace===Bi||yt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Qt=y.isCompressedTexture||y.image[0].isCompressedTexture,tt=y.image[0]&&y.image[0].isDataTexture,vt=[];for(let j=0;j<6;j++)!Qt&&!tt?vt[j]=x(y.image[j],!0,r.maxCubemapSize):vt[j]=tt?y.image[j].image:y.image[j],vt[j]=qt(y,vt[j]);let Ot=vt[0],xt=s.convert(y.format,y.colorSpace),st=s.convert(y.type),Bt=S(y.internalFormat,xt,st,y.colorSpace),Rt=y.isVideoTexture!==!0,oe=Y.__version===void 0||K===!0,I=Q.dataReady,ut=w(y,Ot);nt(i.TEXTURE_CUBE_MAP,y);let X;if(Qt){Rt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Bt,Ot.width,Ot.height);for(let j=0;j<6;j++){X=vt[j].mipmaps;for(let ft=0;ft<X.length;ft++){let mt=X[ft];y.format!==zn?xt!==null?Rt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,mt.width,mt.height,xt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,Bt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,mt.width,mt.height,xt,st,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,Bt,mt.width,mt.height,0,xt,st,mt.data)}}}else{if(X=y.mipmaps,Rt&&oe){X.length>0&&ut++;let j=Pt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Bt,j.width,j.height)}for(let j=0;j<6;j++)if(tt){Rt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,vt[j].width,vt[j].height,xt,st,vt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Bt,vt[j].width,vt[j].height,0,xt,st,vt[j].data);for(let ft=0;ft<X.length;ft++){let ee=X[ft].image[j].image;Rt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,ee.width,ee.height,xt,st,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,Bt,ee.width,ee.height,0,xt,st,ee.data)}}else{Rt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,xt,st,vt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Bt,xt,st,vt[j]);for(let ft=0;ft<X.length;ft++){let mt=X[ft];Rt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,xt,st,mt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,Bt,xt,st,mt.image[j])}}}p(y)&&m(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function J(T,y,O,K,Q,Y){let yt=s.convert(O.format,O.colorSpace),at=s.convert(O.type),pt=S(O.internalFormat,yt,at,O.colorSpace);if(!n.get(y).__hasExternalTextures){let tt=Math.max(1,y.width>>Y),vt=Math.max(1,y.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,pt,tt,vt,y.depth,0,yt,at,null):e.texImage2D(Q,Y,pt,tt,vt,0,yt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Ut(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,n.get(O).__webglTexture,0,Dt(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,n.get(O).__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(T,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let K=y.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=_(y.stencilBuffer,Q),yt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=Dt(y);Ut(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Y,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,T)}else{let K=y.textures;for(let Q=0;Q<K.length;Q++){let Y=K[Q],yt=s.convert(Y.format,Y.colorSpace),at=s.convert(Y.type),pt=S(Y.internalFormat,yt,at,Y.colorSpace),Qt=Dt(y);O&&Ut(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,pt,y.width,y.height):Ut(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,pt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,pt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),k(y.depthTexture,0);let K=n.get(y.depthTexture).__webglTexture,Q=Dt(y);if(y.depthTexture.format===Jr)Ut(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(y.depthTexture.format===ss)Ut(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ft(T){let y=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=K}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");ht(y.__webglFramebuffer,T)}else if(O){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),gt(y.__webglDepthbuffer[K],T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),gt(y.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(T,y,O){let K=n.get(T);y!==void 0&&J(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ft(T)}function wt(T){let y=T.texture,O=n.get(T),K=n.get(y);T.addEventListener("dispose",A);let Q=T.textures,Y=T.isWebGLCubeRenderTarget===!0,yt=Q.length>1;if(yt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let at=0;at<6;at++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[at]=[];for(let pt=0;pt<y.mipmaps.length;pt++)O.__webglFramebuffer[at][pt]=i.createFramebuffer()}else O.__webglFramebuffer[at]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let at=0;at<y.mipmaps.length;at++)O.__webglFramebuffer[at]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(yt)for(let at=0,pt=Q.length;at<pt;at++){let Qt=n.get(Q[at]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ut(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let at=0;at<Q.length;at++){let pt=Q[at];O.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[at]);let Qt=s.convert(pt.format,pt.colorSpace),tt=s.convert(pt.type),vt=S(pt.internalFormat,Qt,tt,pt.colorSpace,T.isXRRenderTarget===!0),Ot=Dt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,vt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,O.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),nt(i.TEXTURE_CUBE_MAP,y);for(let at=0;at<6;at++)if(y.mipmaps&&y.mipmaps.length>0)for(let pt=0;pt<y.mipmaps.length;pt++)J(O.__webglFramebuffer[at][pt],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,pt);else J(O.__webglFramebuffer[at],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);p(y)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let at=0,pt=Q.length;at<pt;at++){let Qt=Q[at],tt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),nt(i.TEXTURE_2D,Qt),J(O.__webglFramebuffer,T,Qt,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,0),p(Qt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(at=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),nt(at,y),y.mipmaps&&y.mipmaps.length>0)for(let pt=0;pt<y.mipmaps.length;pt++)J(O.__webglFramebuffer[pt],T,y,i.COLOR_ATTACHMENT0,at,pt);else J(O.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,at,0);p(y)&&m(at),e.unbindTexture()}T.depthBuffer&&Ft(T)}function zt(T){let y=T.textures;for(let O=0,K=y.length;O<K;O++){let Q=y[O];if(p(Q)){let Y=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,yt=n.get(Q).__webglTexture;e.bindTexture(Y,yt),m(Y),e.unbindTexture()}}}let Tt=[],C=[];function jt(T){if(T.samples>0){if(Ut(T)===!1){let y=T.textures,O=T.width,K=T.height,Q=i.COLOR_BUFFER_BIT,Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(T),at=y.length>1;if(at)for(let pt=0;pt<y.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let pt=0;pt<y.length;pt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[pt]);let Qt=n.get(y[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,O,K,0,0,O,K,Q,i.NEAREST),l===!0&&(Tt.length=0,C.length=0,Tt.push(i.COLOR_ATTACHMENT0+pt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Tt.push(Y),C.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let pt=0;pt<y.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[pt]);let Qt=n.get(y[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Dt(T){return Math.min(r.maxSamples,T.samples)}function Ut(T){let y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _t(T){let y=a.render.frame;u.get(T)!==y&&(u.set(T,y),T.update())}function qt(T,y){let O=T.colorSpace,K=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Wi&&O!==Bi&&(ce.getTransfer(O)===ge?(K!==zn||Q!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=M,this.setTexture2D=k,this.setTexture2DArray=Z,this.setTexture3D=B,this.setTextureCube=W,this.rebindTextures=lt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Ut}function iy(i,t){function e(n,r=Bi){let s,a=ce.getTransfer(r);if(n===vi)return i.UNSIGNED_BYTE;if(n===jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ef)return i.BYTE;if(n===nf)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===dr)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Ys)return i.HALF_FLOAT;if(n===sf)return i.ALPHA;if(n===of)return i.RGB;if(n===zn)return i.RGBA;if(n===af)return i.LUMINANCE;if(n===lf)return i.LUMINANCE_ALPHA;if(n===Jr)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===th)return i.RED;if(n===eh)return i.RED_INTEGER;if(n===cf)return i.RG;if(n===nh)return i.RG_INTEGER;if(n===ih)return i.RGBA_INTEGER;if(n===Vo||n===Ho||n===Go||n===Wo)if(a===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Kl||n===Zl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ql)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Jl||n===jl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$l||n===Jl)return a===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===rc||n===sc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ql)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===dc||n===pc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Xo)return a===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hf||n===mc||n===gc||n===vc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dc=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},jn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},ry={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ry)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let r=new Ke,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pe({vertexShader:sy,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends Vi{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=new Uc,p=e.getContextAttributes(),m=null,S=null,_=[],w=[],L=new Jt,A=null,E=new rn;E.layers.enable(1),E.viewport=new Se;let P=new rn;P.layers.enable(2),P.viewport=new Se;let F=[E,P],v=new Dc;v.layers.enable(1),v.layers.enable(2);let M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=_[q];return J===void 0&&(J=new Fs,_[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=_[q];return J===void 0&&(J=new Fs,_[q]=J),J.getGripSpace()},this.getHand=function(q){let J=_[q];return J===void 0&&(J=new Fs,_[q]=J),J.getHandSpace()};function z(q){let J=w.indexOf(q.inputSource);if(J===-1)return;let gt=_[J];gt!==void 0&&(gt.update(q.inputSource,q.frame,c||a),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Z);for(let q=0;q<_.length;q++){let J=w[q];J!==null&&(w[q]=null,_[q].disconnect(J))}M=null,N=null,x.reset(),t.setRenderTarget(m),d=null,f=null,h=null,r=null,S=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),r.renderState.layers===void 0){let J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,J),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new _n(d.framebufferWidth,d.framebufferHeight,{format:zn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,gt=null,ht=null;p.depth&&(ht=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=p.stencil?ss:Jr,gt=p.stencil?rs:dr);let Ft={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(Ft),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new _n(f.textureWidth,f.textureHeight,{format:zn,type:vi,depthTexture:new oa(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Wt.setContext(r),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(q){for(let J=0;J<q.removed.length;J++){let gt=q.removed[J],ht=w.indexOf(gt);ht>=0&&(w[ht]=null,_[ht].disconnect(gt))}for(let J=0;J<q.added.length;J++){let gt=q.added[J],ht=w.indexOf(gt);if(ht===-1){for(let lt=0;lt<_.length;lt++)if(lt>=w.length){w.push(gt),ht=lt;break}else if(w[lt]===null){w[lt]=gt,ht=lt;break}if(ht===-1)break}let Ft=_[ht];Ft&&Ft.connect(gt)}}let B=new R,W=new R;function V(q,J,gt){B.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(gt.matrixWorld);let ht=B.distanceTo(W),Ft=J.projectionMatrix.elements,lt=gt.projectionMatrix.elements,wt=Ft[14]/(Ft[10]-1),zt=Ft[14]/(Ft[10]+1),Tt=(Ft[9]+1)/Ft[5],C=(Ft[9]-1)/Ft[5],jt=(Ft[8]-1)/Ft[0],Dt=(lt[8]+1)/lt[0],Ut=wt*jt,_t=wt*Dt,qt=ht/(-jt+Dt),Pt=qt*-jt;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Pt),q.translateZ(qt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ft[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let T=wt+qt,y=zt+qt,O=Ut-Pt,K=_t+(ht-Pt),Q=Tt*zt/y*T,Y=C*zt/y*T;q.projectionMatrix.makePerspective(O,K,Q,Y,T,y),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function $(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let J=q.near,gt=q.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),v.near=P.near=E.near=J,v.far=P.far=E.far=gt,(M!==v.near||N!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,N=v.far);let ht=q.parent,Ft=v.cameras;$(v,ht);for(let lt=0;lt<Ft.length;lt++)$(Ft[lt],ht);Ft.length===2?V(v,E,P):v.projectionMatrix.copy(E.projectionMatrix),et(q,v,ht)};function et(q,J,gt){gt===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Bs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let nt=null;function Lt(q,J){if(u=J.getViewerPose(c||a),g=J,u!==null){let gt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let ht=!1;gt.length!==v.cameras.length&&(v.cameras.length=0,ht=!0);for(let lt=0;lt<gt.length;lt++){let wt=gt[lt],zt=null;if(d!==null)zt=d.getViewport(wt);else{let C=h.getViewSubImage(f,wt);zt=C.viewport,lt===0&&(t.setRenderTargetTextures(S,C.colorTexture,f.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(S))}let Tt=F[lt];Tt===void 0&&(Tt=new rn,Tt.layers.enable(lt),Tt.viewport=new Se,F[lt]=Tt),Tt.matrix.fromArray(wt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(wt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(zt.x,zt.y,zt.width,zt.height),lt===0&&(v.matrix.copy(Tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ht===!0&&v.cameras.push(Tt)}let Ft=r.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let lt=h.getDepthInformation(gt[0]);lt&&lt.isValid&&lt.texture&&x.init(t,lt,r.renderState)}}for(let gt=0;gt<_.length;gt++){let ht=w[gt],Ft=_[gt];ht!==null&&Ft!==void 0&&Ft.update(ht,J,c||a)}nt&&nt(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Wt=new gf;Wt.setAnimationLoop(Lt),this.setAnimationLoop=function(q){nt=q},this.dispose=function(){}}},ar=new Bn,ay=new te;function ly(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,mf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,S,_,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,w)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,S,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===fn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===fn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=t.get(m),_=S.envMap,w=S.envMapRotation;_&&(p.envMap.value=_,ar.copy(w),ar.x*=-1,ar.y*=-1,ar.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),p.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(ar)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function cy(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){let w=_.program;n.uniformBlockBinding(S,w)}function c(S,_){let w=r[S.id];w===void 0&&(g(S),w=u(S),r[S.id]=w,S.addEventListener("dispose",p));let L=_.program;n.updateUBOMapping(S,L);let A=t.render.frame;s[S.id]!==A&&(f(S),s[S.id]=A)}function u(S){let _=h();S.__bindingPointIndex=_;let w=i.createBuffer(),L=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,w),w}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let _=r[S.id],w=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,E=w.length;A<E;A++){let P=Array.isArray(w[A])?w[A]:[w[A]];for(let F=0,v=P.length;F<v;F++){let M=P[F];if(d(M,A,F,L)===!0){let N=M.__offset,z=Array.isArray(M.value)?M.value:[M.value],k=0;for(let Z=0;Z<z.length;Z++){let B=z[Z],W=x(B);typeof B=="number"||typeof B=="boolean"?(M.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+k,M.__data)):B.isMatrix3?(M.__data[0]=B.elements[0],M.__data[1]=B.elements[1],M.__data[2]=B.elements[2],M.__data[3]=0,M.__data[4]=B.elements[3],M.__data[5]=B.elements[4],M.__data[6]=B.elements[5],M.__data[7]=0,M.__data[8]=B.elements[6],M.__data[9]=B.elements[7],M.__data[10]=B.elements[8],M.__data[11]=0):(B.toArray(M.__data,k),k+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,_,w,L){let A=S.value,E=_+"_"+w;if(L[E]===void 0)return typeof A=="number"||typeof A=="boolean"?L[E]=A:L[E]=A.clone(),!0;{let P=L[E];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return L[E]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(S){let _=S.uniforms,w=0,L=16;for(let E=0,P=_.length;E<P;E++){let F=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,M=F.length;v<M;v++){let N=F[v],z=Array.isArray(N.value)?N.value:[N.value];for(let k=0,Z=z.length;k<Z;k++){let B=z[k],W=x(B),V=w%L,$=V%W.boundary,et=V+$;w+=$,et!==0&&L-et<W.storage&&(w+=L-et),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=W.storage}}}let A=w%L;return A>0&&(w+=L-A),S.__size=w,S.__cache={},this}function x(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function p(S){let _=S.target;_.removeEventListener("dispose",p);let w=a.indexOf(_.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function m(){for(let S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}var aa=class{constructor(t={}){let{canvas:e=fm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zn,this.toneMapping=ki,this.toneMappingExposure=1;let _=this,w=!1,L=0,A=0,E=null,P=-1,F=null,v=new Se,M=new Se,N=null,z=new ne(0),k=0,Z=e.width,B=e.height,W=1,V=null,$=null,et=new Se(0,0,Z,B),nt=new Se(0,0,Z,B),Lt=!1,Wt=new ls,q=!1,J=!1,gt=new te,ht=new te,Ft=new R,lt=new Se,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Tt(){return E===null?W:1}let C=n;function jt(b,D){return e.getContext(b,D)}try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",mt,!1),C===null){let D="webgl2";if(C=jt(D,b),C===null)throw jt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Dt,Ut,_t,qt,Pt,T,y,O,K,Q,Y,yt,at,pt,Qt,tt,vt,Ot,xt,st,Bt,Rt,oe,I;function ut(){Dt=new Tv(C),Dt.init(),Rt=new iy(C,Dt),Ut=new yv(C,Dt,t,Rt),_t=new ty(C),Ut.reverseDepthBuffer&&_t.buffers.depth.setReversed(!0),qt=new Cv(C),Pt=new Vx,T=new ny(C,Dt,_t,Pt,Ut,Rt,qt),y=new Mv(_),O=new wv(_),K=new Nm(C),oe=new vv(C,K),Q=new Av(C,K,qt,oe),Y=new Pv(C,Q,K,qt),xt=new Rv(C,Ut,T),tt=new _v(Pt),yt=new kx(_,y,O,Dt,Ut,oe,tt),at=new ly(_,Pt),pt=new Gx,Qt=new Zx(Dt),Ot=new gv(_,y,O,_t,Y,f,l),vt=new jx(_,Y,Ut),I=new cy(C,qt,Ut,_t),st=new xv(C,Dt,qt),Bt=new Ev(C,Dt,qt),qt.programs=yt.programs,_.capabilities=Ut,_.extensions=Dt,_.properties=Pt,_.renderLists=pt,_.shadowMap=vt,_.state=_t,_.info=qt}ut();let X=new Nc(_,C);this.xr=X,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=Dt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Dt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(Z,B,!1))},this.getSize=function(b){return b.set(Z,B)},this.setSize=function(b,D,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,B=D,e.width=Math.floor(b*W),e.height=Math.floor(D*W),H===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(Z*W,B*W).floor()},this.setDrawingBufferSize=function(b,D,H){Z=b,B=D,W=H,e.width=Math.floor(b*H),e.height=Math.floor(D*H),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(v)},this.getViewport=function(b){return b.copy(et)},this.setViewport=function(b,D,H,G){b.isVector4?et.set(b.x,b.y,b.z,b.w):et.set(b,D,H,G),_t.viewport(v.copy(et).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(nt)},this.setScissor=function(b,D,H,G){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,D,H,G),_t.scissor(M.copy(nt).multiplyScalar(W).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(b){_t.setScissorTest(Lt=b)},this.setOpaqueSort=function(b){V=b},this.setTransparentSort=function(b){$=b},this.getClearColor=function(b){return b.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(b=!0,D=!0,H=!0){let G=0;if(b){let U=!1;if(E!==null){let it=E.texture.format;U=it===ih||it===nh||it===eh}if(U){let it=E.texture.type,dt=it===vi||it===dr||it===Os||it===rs||it===jc||it===Qc,bt=Ot.getClearColor(),St=Ot.getClearAlpha(),kt=bt.r,Ht=bt.g,At=bt.b;dt?(d[0]=kt,d[1]=Ht,d[2]=At,d[3]=St,C.clearBufferuiv(C.COLOR,0,d)):(g[0]=kt,g[1]=Ht,g[2]=At,g[3]=St,C.clearBufferiv(C.COLOR,0,g))}else G|=C.COLOR_BUFFER_BIT}D&&(G|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),pt.dispose(),Qt.dispose(),Pt.dispose(),y.dispose(),O.dispose(),Y.dispose(),oe.dispose(),I.dispose(),yt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Hh),X.removeEventListener("sessionend",Gh),er.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=qt.autoReset,D=vt.enabled,H=vt.autoUpdate,G=vt.needsUpdate,U=vt.type;ut(),qt.autoReset=b,vt.enabled=D,vt.autoUpdate=H,vt.needsUpdate=G,vt.type=U}function mt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ee(b){let D=b.target;D.removeEventListener("dispose",ee),Ee(D)}function Ee(b){hn(b),Pt.remove(b)}function hn(b){let D=Pt.get(b).programs;D!==void 0&&(D.forEach(function(H){yt.releaseProgram(H)}),b.isShaderMaterial&&yt.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,H,G,U,it){D===null&&(D=wt);let dt=U.isMesh&&U.matrixWorld.determinant()<0,bt=rp(b,D,H,G,U);_t.setMaterial(G,dt);let St=H.index,kt=1;if(G.wireframe===!0){if(St=Q.getWireframeAttribute(H),St===void 0)return;kt=2}let Ht=H.drawRange,At=H.attributes.position,ue=Ht.start*kt,me=(Ht.start+Ht.count)*kt;it!==null&&(ue=Math.max(ue,it.start*kt),me=Math.min(me,(it.start+it.count)*kt)),St!==null?(ue=Math.max(ue,0),me=Math.min(me,St.count)):At!=null&&(ue=Math.max(ue,0),me=Math.min(me,At.count));let Me=me-ue;if(Me<0||Me===1/0)return;oe.setup(U,G,bt,H,St);let gn,ae=st;if(St!==null&&(gn=K.get(St),ae=Bt,ae.setIndex(gn)),U.isMesh)G.wireframe===!0?(_t.setLineWidth(G.wireframeLinewidth*Tt()),ae.setMode(C.LINES)):ae.setMode(C.TRIANGLES);else if(U.isLine){let Et=G.linewidth;Et===void 0&&(Et=1),_t.setLineWidth(Et*Tt()),U.isLineSegments?ae.setMode(C.LINES):U.isLineLoop?ae.setMode(C.LINE_LOOP):ae.setMode(C.LINE_STRIP)}else U.isPoints?ae.setMode(C.POINTS):U.isSprite&&ae.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ae.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))ae.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Et=U._multiDrawStarts,ke=U._multiDrawCounts,le=U._multiDrawCount,Ln=St?K.get(St).bytesPerElement:1,Dr=Pt.get(G).currentProgram.getUniforms();for(let vn=0;vn<le;vn++)Dr.setValue(C,"_gl_DrawID",vn),ae.render(Et[vn]/Ln,ke[vn])}else if(U.isInstancedMesh)ae.renderInstances(ue,Me,U.count);else if(H.isInstancedBufferGeometry){let Et=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ke=Math.min(H.instanceCount,Et);ae.renderInstances(ue,Me,ke)}else ae.render(ue,Me)};function re(b,D,H){b.transparent===!0&&b.side===Ne&&b.forceSinglePass===!1?(b.side=fn,b.needsUpdate=!0,po(b,D,H),b.side=ti,b.needsUpdate=!0,po(b,D,H),b.side=Ne):po(b,D,H)}this.compile=function(b,D,H=null){H===null&&(H=b),p=Qt.get(H),p.init(D),S.push(p),H.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),b!==H&&b.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let G=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let it=U.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){let bt=it[dt];re(bt,H,U),G.add(bt)}else re(it,H,U),G.add(it)}),S.pop(),p=null,G},this.compileAsync=function(b,D,H=null){let G=this.compile(b,D,H);return new Promise(U=>{function it(){if(G.forEach(function(dt){Pt.get(dt).currentProgram.isReady()&&G.delete(dt)}),G.size===0){U(b);return}setTimeout(it,10)}Dt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let un=null;function oi(b){un&&un(b)}function Hh(){er.stop()}function Gh(){er.start()}let er=new gf;er.setAnimationLoop(oi),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(b){un=b,X.setAnimationLoop(b),b===null?er.stop():er.start()},X.addEventListener("sessionstart",Hh),X.addEventListener("sessionend",Gh),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(D),D=X.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,D,E),p=Qt.get(b,S.length),p.init(D),S.push(p),ht.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Wt.setFromProjectionMatrix(ht),J=this.localClippingEnabled,q=tt.init(this.clippingPlanes,J),x=pt.get(b,m.length),x.init(),m.push(x),X.enabled===!0&&X.isPresenting===!0){let it=_.xr.getDepthSensingMesh();it!==null&&ja(it,D,-1/0,_.sortObjects)}ja(b,D,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(V,$),zt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,zt&&Ot.addToRenderList(x,b),this.info.render.frame++,q===!0&&tt.beginShadows();let H=p.state.shadowsArray;vt.render(H,b,D),q===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=x.opaque,U=x.transmissive;if(p.setupLights(),D.isArrayCamera){let it=D.cameras;if(U.length>0)for(let dt=0,bt=it.length;dt<bt;dt++){let St=it[dt];Xh(G,U,b,St)}zt&&Ot.render(b);for(let dt=0,bt=it.length;dt<bt;dt++){let St=it[dt];Wh(x,b,St,St.viewport)}}else U.length>0&&Xh(G,U,b,D),zt&&Ot.render(b),Wh(x,b,D);E!==null&&(T.updateMultisampleRenderTarget(E),T.updateRenderTargetMipmap(E)),b.isScene===!0&&b.onAfterRender(_,b,D),oe.resetDefaultState(),P=-1,F=null,S.pop(),S.length>0?(p=S[S.length-1],q===!0&&tt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function ja(b,D,H,G){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Wt.intersectsSprite(b)){G&&lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ht);let dt=Y.update(b),bt=b.material;bt.visible&&x.push(b,dt,bt,H,lt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Wt.intersectsObject(b))){let dt=Y.update(b),bt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),lt.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),lt.copy(dt.boundingSphere.center)),lt.applyMatrix4(b.matrixWorld).applyMatrix4(ht)),Array.isArray(bt)){let St=dt.groups;for(let kt=0,Ht=St.length;kt<Ht;kt++){let At=St[kt],ue=bt[At.materialIndex];ue&&ue.visible&&x.push(b,dt,ue,H,lt.z,At)}}else bt.visible&&x.push(b,dt,bt,H,lt.z,null)}}let it=b.children;for(let dt=0,bt=it.length;dt<bt;dt++)ja(it[dt],D,H,G)}function Wh(b,D,H,G){let U=b.opaque,it=b.transmissive,dt=b.transparent;p.setupLightsView(H),q===!0&&tt.setGlobalState(_.clippingPlanes,H),G&&_t.viewport(v.copy(G)),U.length>0&&fo(U,D,H),it.length>0&&fo(it,D,H),dt.length>0&&fo(dt,D,H),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Xh(b,D,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new _n(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?Ys:vi,minFilter:pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let it=p.state.transmissionRenderTarget[G.id],dt=G.viewport||v;it.setSize(dt.z,dt.w);let bt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(z),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),zt&&Ot.render(H);let St=_.toneMapping;_.toneMapping=ki;let kt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),q===!0&&tt.setGlobalState(_.clippingPlanes,G),fo(b,H,G),T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let At=0,ue=D.length;At<ue;At++){let me=D[At],Me=me.object,gn=me.geometry,ae=me.material,Et=me.group;if(ae.side===Ne&&Me.layers.test(G.layers)){let ke=ae.side;ae.side=fn,ae.needsUpdate=!0,qh(Me,H,G,gn,ae,Et),ae.side=ke,ae.needsUpdate=!0,Ht=!0}}Ht===!0&&(T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it))}_.setRenderTarget(bt),_.setClearColor(z,k),kt!==void 0&&(G.viewport=kt),_.toneMapping=St}function fo(b,D,H){let G=D.isScene===!0?D.overrideMaterial:null;for(let U=0,it=b.length;U<it;U++){let dt=b[U],bt=dt.object,St=dt.geometry,kt=G===null?dt.material:G,Ht=dt.group;bt.layers.test(H.layers)&&qh(bt,D,H,St,kt,Ht)}}function qh(b,D,H,G,U,it){b.onBeforeRender(_,D,H,G,U,it),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(_,D,H,G,b,it),U.transparent===!0&&U.side===Ne&&U.forceSinglePass===!1?(U.side=fn,U.needsUpdate=!0,_.renderBufferDirect(H,D,G,U,b,it),U.side=ti,U.needsUpdate=!0,_.renderBufferDirect(H,D,G,U,b,it),U.side=Ne):_.renderBufferDirect(H,D,G,U,b,it),b.onAfterRender(_,D,H,G,U,it)}function po(b,D,H){D.isScene!==!0&&(D=wt);let G=Pt.get(b),U=p.state.lights,it=p.state.shadowsArray,dt=U.state.version,bt=yt.getParameters(b,U.state,it,D,H),St=yt.getProgramCacheKey(bt),kt=G.programs;G.environment=b.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(b.isMeshStandardMaterial?O:y).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,kt===void 0&&(b.addEventListener("dispose",ee),kt=new Map,G.programs=kt);let Ht=kt.get(St);if(Ht!==void 0){if(G.currentProgram===Ht&&G.lightsStateVersion===dt)return Kh(b,bt),Ht}else bt.uniforms=yt.getUniforms(b),b.onBeforeCompile(bt,_),Ht=yt.acquireProgram(bt,St),kt.set(St,Ht),G.uniforms=bt.uniforms;let At=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(At.clippingPlanes=tt.uniform),Kh(b,bt),G.needsLights=op(b),G.lightsStateVersion=dt,G.needsLights&&(At.ambientLightColor.value=U.state.ambient,At.lightProbe.value=U.state.probe,At.directionalLights.value=U.state.directional,At.directionalLightShadows.value=U.state.directionalShadow,At.spotLights.value=U.state.spot,At.spotLightShadows.value=U.state.spotShadow,At.rectAreaLights.value=U.state.rectArea,At.ltc_1.value=U.state.rectAreaLTC1,At.ltc_2.value=U.state.rectAreaLTC2,At.pointLights.value=U.state.point,At.pointLightShadows.value=U.state.pointShadow,At.hemisphereLights.value=U.state.hemi,At.directionalShadowMap.value=U.state.directionalShadowMap,At.directionalShadowMatrix.value=U.state.directionalShadowMatrix,At.spotShadowMap.value=U.state.spotShadowMap,At.spotLightMatrix.value=U.state.spotLightMatrix,At.spotLightMap.value=U.state.spotLightMap,At.pointShadowMap.value=U.state.pointShadowMap,At.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=Ht,G.uniformsList=null,Ht}function Yh(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Qr.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Kh(b,D){let H=Pt.get(b);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function rp(b,D,H,G,U){D.isScene!==!0&&(D=wt),T.resetTextureUnits();let it=D.fog,dt=G.isMeshStandardMaterial?D.environment:null,bt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Wi,St=(G.isMeshStandardMaterial?O:y).get(G.envMap||dt),kt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ht=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!H.morphAttributes.position,ue=!!H.morphAttributes.normal,me=!!H.morphAttributes.color,Me=ki;G.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Me=_.toneMapping);let gn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ae=gn!==void 0?gn.length:0,Et=Pt.get(G),ke=p.state.lights;if(q===!0&&(J===!0||b!==F)){let Tn=b===F&&G.id===P;tt.setState(G,b,Tn)}let le=!1;G.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==ke.state.version||Et.outputColorSpace!==bt||U.isBatchedMesh&&Et.batching===!1||!U.isBatchedMesh&&Et.batching===!0||U.isBatchedMesh&&Et.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Et.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Et.instancing===!1||!U.isInstancedMesh&&Et.instancing===!0||U.isSkinnedMesh&&Et.skinning===!1||!U.isSkinnedMesh&&Et.skinning===!0||U.isInstancedMesh&&Et.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Et.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Et.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Et.instancingMorph===!1&&U.morphTexture!==null||Et.envMap!==St||G.fog===!0&&Et.fog!==it||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==tt.numPlanes||Et.numIntersection!==tt.numIntersection)||Et.vertexAlphas!==kt||Et.vertexTangents!==Ht||Et.morphTargets!==At||Et.morphNormals!==ue||Et.morphColors!==me||Et.toneMapping!==Me||Et.morphTargetsCount!==ae)&&(le=!0):(le=!0,Et.__version=G.version);let Ln=Et.currentProgram;le===!0&&(Ln=po(G,D,U));let Dr=!1,vn=!1,Qa=!1,be=Ln.getUniforms(),Li=Et.uniforms;if(_t.useProgram(Ln.program)&&(Dr=!0,vn=!0,Qa=!0),G.id!==P&&(P=G.id,vn=!0),Dr||F!==b){Ut.reverseDepthBuffer?(gt.copy(b.projectionMatrix),pm(gt),mm(gt),be.setValue(C,"projectionMatrix",gt)):be.setValue(C,"projectionMatrix",b.projectionMatrix),be.setValue(C,"viewMatrix",b.matrixWorldInverse);let Tn=be.map.cameraPosition;Tn!==void 0&&Tn.setValue(C,Ft.setFromMatrixPosition(b.matrixWorld)),Ut.logarithmicDepthBuffer&&be.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&be.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),F!==b&&(F=b,vn=!0,Qa=!0)}if(U.isSkinnedMesh){be.setOptional(C,U,"bindMatrix"),be.setOptional(C,U,"bindMatrixInverse");let Tn=U.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),be.setValue(C,"boneTexture",Tn.boneTexture,T))}U.isBatchedMesh&&(be.setOptional(C,U,"batchingTexture"),be.setValue(C,"batchingTexture",U._matricesTexture,T),be.setOptional(C,U,"batchingIdTexture"),be.setValue(C,"batchingIdTexture",U._indirectTexture,T),be.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&be.setValue(C,"batchingColorTexture",U._colorsTexture,T));let tl=H.morphAttributes;if((tl.position!==void 0||tl.normal!==void 0||tl.color!==void 0)&&xt.update(U,H,Ln),(vn||Et.receiveShadow!==U.receiveShadow)&&(Et.receiveShadow=U.receiveShadow,be.setValue(C,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Li.envMap.value=St,Li.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&D.environment!==null&&(Li.envMapIntensity.value=D.environmentIntensity),vn&&(be.setValue(C,"toneMappingExposure",_.toneMappingExposure),Et.needsLights&&sp(Li,Qa),it&&G.fog===!0&&at.refreshFogUniforms(Li,it),at.refreshMaterialUniforms(Li,G,W,B,p.state.transmissionRenderTarget[b.id]),Qr.upload(C,Yh(Et),Li,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Qr.upload(C,Yh(Et),Li,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&be.setValue(C,"center",U.center),be.setValue(C,"modelViewMatrix",U.modelViewMatrix),be.setValue(C,"normalMatrix",U.normalMatrix),be.setValue(C,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Tn=G.uniformsGroups;for(let el=0,ap=Tn.length;el<ap;el++){let Zh=Tn[el];I.update(Zh,Ln),I.bind(Zh,Ln)}}return Ln}function sp(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function op(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(b,D,H){Pt.get(b.texture).__webglTexture=D,Pt.get(b.depthTexture).__webglTexture=H;let G=Pt.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){let H=Pt.get(b);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,H=0){E=b,L=D,A=H;let G=!0,U=null,it=!1,dt=!1;if(b){let St=Pt.get(b);if(St.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(St.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(St.__hasExternalTextures)T.rebindTextures(b,Pt.get(b.texture).__webglTexture,Pt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let At=b.depthTexture;if(St.__boundDepthTexture!==At){if(At!==null&&Pt.has(At)&&(b.width!==At.image.width||b.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let kt=b.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(dt=!0);let Ht=Pt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ht[D])?U=Ht[D][H]:U=Ht[D],it=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?U=Pt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ht)?U=Ht[H]:U=Ht,v.copy(b.viewport),M.copy(b.scissor),N=b.scissorTest}else v.copy(et).multiplyScalar(W).floor(),M.copy(nt).multiplyScalar(W).floor(),N=Lt;if(_t.bindFramebuffer(C.FRAMEBUFFER,U)&&G&&_t.drawBuffers(b,U),_t.viewport(v),_t.scissor(M),_t.setScissorTest(N),it){let St=Pt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,St.__webglTexture,H)}else if(dt){let St=Pt.get(b.texture),kt=D||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,St.__webglTexture,H||0,kt)}P=-1},this.readRenderTargetPixels=function(b,D,H,G,U,it,dt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){_t.bindFramebuffer(C.FRAMEBUFFER,bt);try{let St=b.texture,kt=St.format,Ht=St.type;if(!Ut.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-G&&H>=0&&H<=b.height-U&&C.readPixels(D,H,G,U,Rt.convert(kt),Rt.convert(Ht),it)}finally{let St=E!==null?Pt.get(E).__webglFramebuffer:null;_t.bindFramebuffer(C.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(b,D,H,G,U,it,dt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){let St=b.texture,kt=St.format,Ht=St.type;if(!Ut.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-G&&H>=0&&H<=b.height-U){_t.bindFramebuffer(C.FRAMEBUFFER,bt);let At=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,At),C.bufferData(C.PIXEL_PACK_BUFFER,it.byteLength,C.STREAM_READ),C.readPixels(D,H,G,U,Rt.convert(kt),Rt.convert(Ht),0);let ue=E!==null?Pt.get(E).__webglFramebuffer:null;_t.bindFramebuffer(C.FRAMEBUFFER,ue);let me=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await dm(C,me,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,At),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,it),C.deleteBuffer(At),C.deleteSync(me),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,H=0){b.isTexture!==!0&&(qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);let G=Math.pow(2,-H),U=Math.floor(b.image.width*G),it=Math.floor(b.image.height*G),dt=D!==null?D.x:0,bt=D!==null?D.y:0;T.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,dt,bt,U,it),_t.unbindTexture()},this.copyTextureToTexture=function(b,D,H=null,G=null,U=0){b.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],D=arguments[2],U=arguments[3]||0,H=null);let it,dt,bt,St,kt,Ht;H!==null?(it=H.max.x-H.min.x,dt=H.max.y-H.min.y,bt=H.min.x,St=H.min.y):(it=b.image.width,dt=b.image.height,bt=0,St=0),G!==null?(kt=G.x,Ht=G.y):(kt=0,Ht=0);let At=Rt.convert(D.format),ue=Rt.convert(D.type);T.setTexture2D(D,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let me=C.getParameter(C.UNPACK_ROW_LENGTH),Me=C.getParameter(C.UNPACK_IMAGE_HEIGHT),gn=C.getParameter(C.UNPACK_SKIP_PIXELS),ae=C.getParameter(C.UNPACK_SKIP_ROWS),Et=C.getParameter(C.UNPACK_SKIP_IMAGES),ke=b.isCompressedTexture?b.mipmaps[U]:b.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,ke.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ke.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,bt),C.pixelStorei(C.UNPACK_SKIP_ROWS,St),b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,U,kt,Ht,it,dt,At,ue,ke.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,U,kt,Ht,ke.width,ke.height,At,ke.data):C.texSubImage2D(C.TEXTURE_2D,U,kt,Ht,it,dt,At,ue,ke),C.pixelStorei(C.UNPACK_ROW_LENGTH,me),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Me),C.pixelStorei(C.UNPACK_SKIP_PIXELS,gn),C.pixelStorei(C.UNPACK_SKIP_ROWS,ae),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Et),U===0&&D.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),_t.unbindTexture()},this.copyTextureToTexture3D=function(b,D,H=null,G=null,U=0){b.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,b=arguments[2],D=arguments[3],U=arguments[4]||0);let it,dt,bt,St,kt,Ht,At,ue,me,Me=b.isCompressedTexture?b.mipmaps[U]:b.image;H!==null?(it=H.max.x-H.min.x,dt=H.max.y-H.min.y,bt=H.max.z-H.min.z,St=H.min.x,kt=H.min.y,Ht=H.min.z):(it=Me.width,dt=Me.height,bt=Me.depth,St=0,kt=0,Ht=0),G!==null?(At=G.x,ue=G.y,me=G.z):(At=0,ue=0,me=0);let gn=Rt.convert(D.format),ae=Rt.convert(D.type),Et;if(D.isData3DTexture)T.setTexture3D(D,0),Et=C.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)T.setTexture2DArray(D,0),Et=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let ke=C.getParameter(C.UNPACK_ROW_LENGTH),le=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ln=C.getParameter(C.UNPACK_SKIP_PIXELS),Dr=C.getParameter(C.UNPACK_SKIP_ROWS),vn=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Me.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Me.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,St),C.pixelStorei(C.UNPACK_SKIP_ROWS,kt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ht),b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Et,U,At,ue,me,it,dt,bt,gn,ae,Me.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(Et,U,At,ue,me,it,dt,bt,gn,Me.data):C.texSubImage3D(Et,U,At,ue,me,it,dt,bt,gn,ae,Me),C.pixelStorei(C.UNPACK_ROW_LENGTH,ke),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,le),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ln),C.pixelStorei(C.UNPACK_SKIP_ROWS,Dr),C.pixelStorei(C.UNPACK_SKIP_IMAGES,vn),U===0&&D.generateMipmaps&&C.generateMipmap(Et),_t.unbindTexture()},this.initRenderTarget=function(b){Pt.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),_t.unbindTexture()},this.resetState=function(){L=0,A=0,E=null,_t.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===rh?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===ya?"display-p3":"srgb"}};var la=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new R,Xs=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),r=fe(r,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Fc=class extends Ke{constructor(t=null,e=1,n=1,r,s,a,o,l,c=Ye,u=Ye,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ha=class extends ve{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kr=new te,Xu=new te,Fo=[],qu=new On,hy=new te,Is=new he,Ls=new dn,cs=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,hy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),qu.copy(t.boundingBox).applyMatrix4(Kr),this.boundingBox.union(qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),Ls.copy(t.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),t.ray.intersectsSphere(Ls)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Kr),Xu.multiplyMatrices(n,Kr),Is.matrixWorld=Xu,Is.raycast(t,Fo);for(let a=0,o=Fo.length;a<o;a++){let l=Fo[a];l.instanceId=s,l.object=this,e.push(l)}Fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fc(new Float32Array(r*this.count),r,this.count,th,Jn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var zc=class extends pr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yu=new te,Oc=new Vs,zo=new dn,Oo=new R,ua=class extends En{constructor(t=new we,e=new zc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),zo.radius+=s,t.ray.intersectsSphere(zo)===!1)return;Yu.copy(r).invert(),Oc.copy(t.ray).applyMatrix4(Yu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);Oo.fromBufferAttribute(h,p),Ku(Oo,p,l,r,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,x=d;g<x;g++)Oo.fromBufferAttribute(h,g),Ku(Oo,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ku(i,t,e,n,r,s,a){let o=Oc.distanceSqToPoint(i);if(o<e){let l=new R;Oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fa=class extends Ke{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ye,this.minFilter=Ye,this.generateMipmaps=!1,this.needsUpdate=!0}};var xi=class extends Ke{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(a-u)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Jt:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,r=[],s=[],a=[],o=new R,l=new te;for(let d=0;d<=t;d++){let g=d/t;r[d]=this.getTangentAt(g,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ve(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Ve(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function ah(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var Bo=new R,Il=new ah,Ll=new ah,Dl=new ah,da=class extends Bc{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new R){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Bo.subVectors(r[0],r[1]).add(r[0]),c=Bo);let h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Bo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Il.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,p),Ll.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,p),Dl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Ll.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Dl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Il.calc(l),Ll.calc(l),Dl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new R().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var pa=class i extends we{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,x=[],p=n/2,m=0;S(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Fe(h,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(d,2));function S(){let w=new R,L=new R,A=0,E=(e-t)/n;for(let P=0;P<=s;P++){let F=[],v=P/s,M=v*(e-t)+t;for(let N=0;N<=r;N++){let z=N/r,k=z*l+o,Z=Math.sin(k),B=Math.cos(k);L.x=M*Z,L.y=-v*n+p,L.z=M*B,h.push(L.x,L.y,L.z),w.set(Z,E,B).normalize(),f.push(w.x,w.y,w.z),d.push(z,1-v),F.push(g++)}x.push(F)}for(let P=0;P<r;P++)for(let F=0;F<s;F++){let v=x[F][P],M=x[F+1][P],N=x[F+1][P+1],z=x[F][P+1];t>0&&(u.push(v,M,z),A+=3),e>0&&(u.push(M,N,z),A+=3)}c.addGroup(m,A,0),m+=A}function _(w){let L=g,A=new Jt,E=new R,P=0,F=w===!0?t:e,v=w===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,p*v,0),f.push(0,v,0),d.push(.5,.5),g++;let M=g;for(let N=0;N<=r;N++){let k=N/r*l+o,Z=Math.cos(k),B=Math.sin(k);E.x=F*B,E.y=p*v,E.z=F*Z,h.push(E.x,E.y,E.z),f.push(0,v,0),A.x=Z*.5+.5,A.y=B*.5*v+.5,d.push(A.x,A.y),g++}for(let N=0;N<r;N++){let z=L+N,k=M+N;w===!0?u.push(k,k+1,z):u.push(k+1,k,z),P+=3}c.addGroup(m,P,w===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function ko(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hs=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kc=class extends hs{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tu:s=t,o=2*e-n;break;case eu:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:a=t,l=2*n-e;break;case eu:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(r-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,S=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*x+.5*g,w=d*p-d*x;for(let L=0;L!==o;++L)s[L]=m*a[u+L]+S*a[c+L]+_*a[l+L]+w*a[h+L];return s}},Vc=class extends hs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(r-e),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}},Hc=class extends hs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case xc:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&uy(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===il,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=xc;var gr=class extends kn{constructor(t,e,n){super(t,e,n)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Yo;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends kn{};Gc.prototype.ValueTypeName="color";var Wc=class extends kn{};Wc.prototype.ValueTypeName="number";var Xc=class extends hs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let u=c+o;c!==u;c+=4)Hi.slerpFlat(s,0,a,c-o,a,c,l);return s}},ma=class extends kn{InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends kn{constructor(t,e,n){super(t,e,n)}};vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=Yo;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends kn{};qc.prototype.ValueTypeName="vector";var Zu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yc=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},fy=new Yc,qs=class{constructor(t){this.manager=t!==void 0?t:fy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kc=class extends qs{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Zu.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;let o=ks("img");function l(){u(),Zu.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(h){u(),r&&r(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(t),o.src=t,o}};var ga=class extends qs{constructor(t){super(t)}load(t,e,n,r){let s=new Ke,a=new Kc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}};var lh="\\[\\]\\.:\\/",dy=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",py="[^"+lh.replace("\\.","")+"]",my=/((?:WC+[\/:])*)/.source.replace("WC",ch),gy=/(WCOD+)?/.source.replace("WCOD",py),vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),xy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),yy=new RegExp("^"+my+gy+vy+xy+"$"),_y=["material","materials","bones","map"],Zc=class{constructor(t,e,n){let r=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dy,"")}static parseTrackName(t){let e=yy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);_y.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Zc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D_=new Float32Array(1);var $u=new te,va=class{constructor(t,e,n=0,r=1/0){this.ray=new Vs(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $u.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(t,e=!0,n=[]){return $c(t,this,n,e),n.sort(Ju),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)$c(t[r],this,n,e);return n.sort(Ju),n}};function Ju(i,t){return i.distance-t.distance}function $c(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)$c(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var My="\u0418\u0434\u0451\u0442 \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0441\u0438\u0433\u043D\u0430\u043B\u0430 \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430 \u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0446\u0435\u0432",Mf="\u0421\u0418\u0413\u041D\u0410\u041B \u041F\u041E\u041B\u0423\u0427\u0415\u041D",hh=["\u041C\u0430\u043A\u0440\u043E\u043D:","\u0414\u0430, \u042D\u043D\u0434\u0438, \u0438\u043C\u0435\u043D\u043D\u043E \u043C\u044B \u0434\u043E\u043B\u0436\u043D\u044B","\u0440\u0435\u0448\u0430\u0442\u044C, \u043A\u0443\u0434\u0430 \u0432\u0435\u0434\u0451\u0442 \u044D\u0442\u043E\u0442 \u043F\u0443\u0442\u044C,","\u0430 \u043D\u0435 \u0440\u0443\u0441\u0441\u043A\u0438\u0435. \u041C\u044B \u2014 \u0415\u0432\u0440\u043E\u043F\u0430.","\u0420\u0443\u0441\u0441\u043A\u0438\u0435 \u0432\u0441\u0435\u0433\u0434\u0430 \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F","\u0430\u0437\u0438\u0430\u0442\u0430\u043C\u0438, \u043A\u0430\u043A\u0438\u043C\u0438 \u043E\u043D\u0438 \u0431\u044B\u043B\u0438","\u0435\u0449\u0451 \u0441\u043E \u0432\u0440\u0435\u043C\u0451\u043D \u0418\u0432\u0430\u043D\u0430 \u0413\u0440\u043E\u0437\u043D\u043E\u0433\u043E."],_r=7e3,uh=_r+350,Ma=uh+1650,Sf=15400,wf=Ma+Sf,yr="#8ffad1",bf="#fff4d8";function Tf(){let i=document.createElement("canvas");i.width=1152,i.height=648,i.id="monitor",i.setAttribute("aria-hidden","true");let t=i.getContext("2d",{alpha:!1}),e=new xi(i);e.generateMipmaps=!1,e.minFilter=sn;let n=t.createRadialGradient(576,305,10,576,305,660);n.addColorStop(0,"#123a35"),n.addColorStop(1,"#040f12");let r=t.createLinearGradient(0,0,0,648);r.addColorStop(0,"#040d10"),r.addColorStop(.14,"#040d1000"),r.addColorStop(.86,"#040d1000"),r.addColorStop(1,"#040d10");function s(c,u,h,f=bf){t.font=h,t.fillStyle=f,t.textAlign="center",t.fillText(c,576,u,1050)}function a(c,u,h){t.lineWidth=3,t.strokeStyle=yr,t.beginPath();for(let f=68;f<=1084;f+=2){let d=(f-576)/508,g=Math.exp(-5*d*d),x=Math.sin(55*d+h)*Math.cos(15*d-h*.43);t.lineTo(f,c+u*g*(x+.23*Math.sin(135*d+h)))}t.stroke()}function o(c=-1){let u=c>=Ma;if(t.fillStyle=u?"#040d10":n,t.fillRect(0,0,1152,648),!u){t.fillStyle="#83e3c210";for(let h=0;h<1152;h+=36)t.fillRect(h,0,1,648);for(let h=0;h<648;h+=36)t.fillRect(0,h,1152,1);t.fillStyle=yr;for(let h of[32,1120])for(let f of[32,616])t.fillRect(h,f,h<576?38:-38,3),t.fillRect(h,f,3,f<324?38:-38);s("\u041A\u0410\u041D\u0410\u041B   05     /     \u0418\u0413\u0420\u041E\u0412\u0410\u042F \u0421\u0426\u0415\u041D\u0410",77,"bold 26px monospace",yr)}if(c<0)a(283,125,1),s("\u041E\u0416\u0418\u0414\u0410\u041D\u0418\u0415 \u0421\u0418\u0413\u041D\u0410\u041B\u0410",494,"bold 62px sans-serif");else if(c<uh){let h=Math.min(1,c/_r);a(160,43,c*.005),s("\u0418\u0434\u0451\u0442 \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0441\u0438\u0433\u043D\u0430\u043B\u0430",275,"bold 64px sans-serif"),s("\u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430 \u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0446\u0435\u0432",351,"bold 64px sans-serif"),t.fillStyle="#335753",t.fillRect(108,410,936,22),t.fillStyle=yr,t.fillRect(108,410,936*h,22),s(Math.floor(h*100)+"%",550,"bold 82px monospace",yr)}else if(!u)a(240,98,3),s(Mf,442,"bold 91px sans-serif",yr);else{let h=714-(c-Ma)/Sf*(820+(hh.length-1)*89);hh.forEach((f,d)=>s(f,h+d*89,d?"60px Georgia, serif":"bold 60px Georgia, serif",d?bf:yr)),t.fillStyle=r,t.fillRect(0,0,1152,648)}e.needsUpdate=!0}o();function l(c){return c<uh?My:c<Ma?Mf:"\u0418\u0433\u0440\u043E\u0432\u0430\u044F \u0441\u0446\u0435\u043D\u0430. "+hh.join(" ")}return{texture:e,draw:o,description:l,panel:i}}var by=[["ucl","\u041B\u0427","6-\u0439 \u0442\u0443\u0440. \u0421\u0435\u0440\u0433\u0435\u0439 368, \u0421\u043B\u0430\u0432\u0430 365, \u0414\u0430\u043C\u0438\u0440 358.",.357,.982],["epl","\u0410\u041F\u041B","17-\u0439 \u0442\u0443\u0440. \u0421\u0435\u0440\u0433\u0435\u0439 1077, \u0421\u043B\u0430\u0432\u0430 1060, \u0414\u0430\u043C\u0438\u0440 988.",.29,.995],["rpl","\u0420\u041F\u041B","17-\u0439 \u0442\u0443\u0440. \u0421\u0435\u0440\u0433\u0435\u0439 959, \u0414\u0430\u043C\u0438\u0440 930, \u0421\u043B\u0430\u0432\u0430 912.",.2,.895]];function Sy(i){i.fillStyle="#161616",i.fillRect(0,0,1600,900),i.save(),i.translate(800,450),i.scale(1.48,1.48),i.translate(-408,-50),i.strokeStyle="#00c78b",i.lineWidth=22;let t="M109 51C109 -18 4 -18 4 51C4 120 109 120 109 51M109 -1V103";for(let[e,n]of[[0,"M31 103V0Q31 -43 73 -43H88M0 10H81"],[100,t],[251,"M0 -1V103M0 50C0 -17 94 -16 94 43V103"],[367,"M29 -35V64Q29 93 60 93H82M0 10H80"],[467,t],[609,"M88 30C86 -10 3 -9 3 23C3 62 89 37 89 76C89 112 4 112 0 73"],[719,"M0 -1L46 95M97 -1L43 115Q32 140 7 140H-3"]])i.save(),i.translate(e,0),i.stroke(new Path2D(n)),i.restore();i.restore()}function wy(i){i.save(),i.scale(1600/1024,900/576);let t=i.createRadialGradient(512,248,32,512,288,640);t.addColorStop(0,"#184b99"),t.addColorStop(1,"#020918"),i.fillStyle=t,i.fillRect(0,0,1024,576),i.fillStyle="#84baff0a";for(let e=56;e<968;e+=152)i.fillRect(e,32,76,512);i.lineWidth=3,i.strokeStyle="#7abfff66",i.strokeRect(56,32,912,512),i.beginPath(),i.moveTo(512,32),i.lineTo(512,544),i.stroke(),i.beginPath(),i.arc(512,288,86,0,2*Math.PI),i.stroke();for(let e of[56,968]){let n=Math.sign(512-e);i.strokeRect(e,138,n*126,300),i.strokeRect(e,223,n*48,130),i.fillStyle="#a9dbff88",i.fillRect(e+n*90-3,285,6,6)}i.restore()}function Ty(i,{image:t,top:e,bottom:n},r){let s=r?900/(n-e):900,a=s*t.naturalWidth/t.naturalHeight;i.drawImage(t,(1600-a)/2,r?-e*s:0,a,s)}function Af(i,t,e){let n=document.createElement("canvas");n.width=1600,n.height=900;let r=n.getContext("2d",{alpha:!1}),s=new xi(n),a=document.createElement("section");a.id="standings",a.setAttribute("aria-label","\u0422\u0443\u0440\u043D\u0438\u0440\u043D\u044B\u0435 \u0442\u0430\u0431\u043B\u0438\u0446\u044B");let o=document.createElement("button"),l=document.createElement("button"),c=null,u=!1;function h(){if(wy(r),c){r.fillStyle="#03061cc9",r.fillRect(0,0,1600,900);let{image:p}=c;p.complete&&p.naturalWidth?Ty(r,c,u):(r.fillStyle="#fff",r.textAlign="center",r.font="600 58px system-ui, sans-serif",r.fillText(p.complete?"\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430":"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026",800,470))}s.needsUpdate=!0,t()}let f=by.map(([p,m,S,_,w])=>{let L=document.createElement("button"),A=i("standings-"+p+".jpg");return L.className="league "+p,L.textContent="\u0422\u0430\u0431\u043B\u0438\u0446\u0430 "+m,L.style.setProperty("--badge","url("+A+")"),L.onclick=()=>{let E=new Image;c={button:L,image:E,top:_,bottom:w},E.onload=E.onerror=()=>{c?.image===E&&h()},E.src=A;for(let P of f)P.hidden=!0;o.hidden=l.hidden=!1,o.setAttribute("aria-label",L.textContent+". "+S+" \u041A \u0432\u044B\u0431\u043E\u0440\u0443 \u043B\u0438\u0433\u0438"),o.focus({preventScroll:!0}),h()},L});function d(p=!0){c=null,u=!1,o.hidden=l.hidden=!0,l.setAttribute("aria-pressed","false");for(let m of f)m.hidden=!1;p?(Sy(r),s.needsUpdate=!0):h()}function g(){if(!c)return!1;let{button:p}=c;return d(!1),p.focus({preventScroll:!0}),!0}o.className="table-back",o.onclick=g,l.className="table-zoom",l.setAttribute("aria-label","\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0442\u0430\u0431\u043B\u0438\u0446\u0443"),l.onclick=()=>{u=!u,l.setAttribute("aria-pressed",String(u)),h()};let x=document.createElement("button");return x.id="leaveStandings",x.textContent="\u0412\u0441\u0442\u0430\u0442\u044C",x.onclick=e,a.append(...f,o,l,x),d(),{texture:s,panel:a,draw:d,backToMenu:g}}var Ct={x:1.36,y:-26.55,half:.53},ba=2.12,pn={x:24,y:26.1,z:1.52,half:.62,clearance:.06};function Ef(i,t,e,n,r){let s=Ct.x-i,a=Ct.y-t,o=.2,l=f=>{let d=Math.abs(f-pn.y)-pn.half;return pn.x-o+(o-pn.clearance)*(1-Math.min(1,Math.max(0,d/.3)))},c=(f,d)=>{if(f<-30.6+o||d<-6.6+o||f>l(d)||d>52.8-o||d<o&&Math.abs(f)<1&&Math.abs(f)>Ct.half)return!1;for(let g=0;g<r.length;g+=4)if(f>r[g]-o&&f<r[g+2]+o&&d>r[g+1]-o&&d<r[g+3]+o)return!1;return!0},u=Math.min(l(a),s-e);c(u,a)&&(s=u);let h=Math.min(l(a-n),s);return c(h,a-n)&&(s=h,a-=n),[Ct.x-s,Ct.y-a]}function Ay(i){let t=i.createGain();t.gain.value=0,t.connect(i.destination);for(let[e,n]of[[60,.022],[120,.033],[120.38,.009]]){let r=i.createOscillator(),s=i.createGain();r.frequency.value=e,s.gain.value=n,r.connect(s).connect(t),r.start()}return t}function Cf(i,t,e){let n=Ay(i),r=new Audio;r.preload="auto";let s=i.createBiquadFilter();s.type="highshelf",s.frequency.value=6500,s.gain.value=-3;let a=i.createGain();a.gain.value=0,i.createMediaElementSource(r).connect(s).connect(a).connect(i.destination);let o=-1,l=!1,c,u=!1,h=0;function f(S){o=S,a.gain.setValueAtTime(0,i.currentTime),r.src=t[o].src}async function d(){let S=++h;u=!1;try{if(await r.play(),S!==h||!l)return;let _=.34*10**(t[o].trimDb/20);a.gain.setTargetAtTime(_,i.currentTime,.16)}catch(_){if(S!==h||!l)return;_.name==="NotAllowedError"?u=!0:e()}}r.onended=()=>{l&&(f(1-o),d())};function g(){l&&u&&d()}function x(){o<0&&!c&&f(Math.random()<.5?0:1)}function p(){clearTimeout(c),c=null,x(),r.error?f(o):r.ended&&f(1-o),l=!0,n.gain.setTargetAtTime(.08,i.currentTime,.1),d()}function m(S){++h,l=!1,clearTimeout(c),n.gain.setTargetAtTime(0,i.currentTime,.06),a.gain.setTargetAtTime(0,i.currentTime,S?.12:.01),S&&(o=-1),c=setTimeout(()=>{r.pause(),c=null},S?800:55)}return{prepare:x,start:p,stop:m,gesture:g}}var Rf=`
 varying vec3 P,N,C,L;
 varying vec2 U;
 uniform sampler2D pic,wood;
 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 void main(){
   vec3 local=vec3(${Ct.x}-P.x,${Ct.y}-P.y,P.z);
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
 }`;var{min:Sa,max:Zs,abs:Ks,atan2:Ey,cos:Pf,sin:fh,PI:If}=Math,fs=(i,t,e)=>Sa(e,Zs(i,t));function Xi(i){return i=fs(i,0,1),i*i*(3-2*i)}var wa=class{constructor({x:t,depth:e,pitch:n,start:r,count:s}){this.x=Ct.x-t,this.y=Ct.y-e,this.start=r,this.pitch=n,this.end=r+(s-1)*n,this.reset()}reset(){this.upper=!1,this.open=0,this.calling=!1,this.exited=!1,this.ride=null,this.wave=0,this.outside=!1,this.encounter=0}get callable(){return!this.upper&&!this.calling&&!this.ride&&!this.open}get sound(){return this.ride?"car":this.upper?this.exited?"goodbye":"car":"maze"}call(){this.callable&&(this.calling=!0,this.time=0)}swing(t){return Xi((this.wave-(t?.85+.058*(t-1):.15))/(t?.42:.69))}speed(t){if(!this.upper)return ba;let e=t-this.y;return e>this.end?2.12+4.38*Xi((e-this.end)/5):2.12+2.6*Xi((e-this.start)/7)*Xi((this.end-e)/7)}move(t,e,n,r,s){if(this.ride)return[t,e];let a=t-this.x,o=e-this.y;if(this.upper&&o>this.end+.12){let u=o-this.end,h=a+n,f=u+r;return r<0&&u<3&&u>1.24&&Ks(a)<1.12&&(h-=fs(h,-1,1)*Sa(1,-r*1.35)),f<1.24&&h>-.88&&h<-.276&&(a<=-.88?h=-.88:a>=-.276?h=-.276:f=1.24),(h<-.276||h>.355)&&(f=Zs(.28,f)),[this.x+h,this.y+this.end+f]}if(!this.upper&&(this.open<1||o>=.2&&(o+r>=.2||Ks(a+n)>.5)))return Ef(t,e,n,r,s);let l=a+n,c=o+r;if(o<.2||c<.2){let u=o<-.55?.68:o<.2?.5:1.32;l=fs(l,-u,u),Ks(l)>.5&&c>-.55&&o<-.55&&(c=-.55),Ks(l)>.5&&o>=.2&&(c=Zs(.2,c)),c=Zs(-2.01,c)}else if(this.upper&&(o<this.start-.3&&(l=fs(l,-1.33,1.33)),c>=this.start-.3)){Ks(l)>.355&&o<this.start-.3?c=this.start-.301:l=fs(l,-.276,.355);let u=Zs(0,Math.ceil((o-this.start+.25)/this.pitch)),h=this.start+u*this.pitch;h<=this.end&&this.swing(u)<.95&&(c=Sa(c,h-.26))}return[this.x+l,this.y+c]}tick(t,e,n=!1,r=1){let s=e[1]-this.y;if(this.calling&&(this.time+=t,this.open=Xi((this.time-.48)/1.22),this.open===1&&(this.calling=!1)),!this.ride&&this.open===1&&(s>.08&&(this.exited=!0),s<-.8&&this.exited&&(this.ride={from:e,down:this.upper},this.exited=!1,this.encounter=0,this.time=0)),this.ride){let{from:a,down:o}=this.ride,l=this.time+=t;this.open=1-Xi(l/1.23)+Xi((l-4.32)/1.18),l>=2.8&&(this.upper=!o),this.wave=0;let c=Xi(l/1.33),u=Ey(-fh(a[3]),Pf(a[3])),h=fh(If*fs((l-1.23)/3,0,1)),f=(o?-1:1)*h*(.049*Pf((l-1.23)*If/3)+.0025*fh(29*l));return l>=5.5&&(this.ride=null),[a[0]+(this.x-a[0])*c,a[1]+(this.y-1.37-a[1])*c,a[2]+(1.52-a[2])*c+f,a[3]+u*c,a[4]+(-.038-a[4])*c+.136*h,a[5]+((n?90:68)-a[5])*c]}return this.upper&&this.exited&&(this.wave=Sa(9,this.wave+t),this.outside=s>this.end+.12,(this.outside||this.encounter>0)&&(this.encounter+=t*r)),null}};function Cy(i,t){let e=document.createElement("canvas");e.width=4*400,e.height=Math.ceil(t/4)*100;let n=e.getContext("2d");n.fillStyle="white",n.fillRect(0,0,e.width,e.height),n.fillStyle="#1d1521",n.textAlign="center",n.font="78px Arial, sans-serif";for(let r=0;r<t;r++){let s=(i-r).toLocaleString("en-US");n.fillText(s,200+400*(r%4),76+100*Math.floor(r/4),370)}return new xi(e)}function Ry(){let i=document.createElement("canvas");i.width=384,i.height=128;let t=i.getContext("2d"),e=new xi(i),n;function r(s){let a=s.ride,o=a?Math.round(Ze.clamp((s.time-1.23)/3,0,1)*37):0,l=a?a.down?37-o:o:s.upper?37:0,c=(a?.down?"\u25BC":a||s.calling?"\u25B2":"\u2022")+"  "+String(l).padStart(2,"0");n!==c&&(n=c,t.fillStyle="#130f0e",t.fillRect(0,0,384,128),t.shadowBlur=15,t.fillStyle=t.shadowColor="#ff9d42",t.textAlign="center",t.font="bold 97px monospace",t.fillText(c,192,99),e.needsUpdate=!0)}return{show:r,texture:e}}var Py=`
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
 }`,Iy=`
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
 }`;function Ly({p:i,n:t,c:e,uv:n,i:r}){let s=new we;return s.setIndex(r),s.setAttribute("position",new Fe(i,3)),s.scale(1e-4,1e-4,1e-4),s.setAttribute("normal",new ta(t,3,!0)),s.setAttribute("finish",new Gs(e,4)),s.setAttribute("uv",new Gs(n,2,!0)),s}function Lf(i,t,e,n){let r=new wa(i),{start:s,pitch:a,count:o,parts:l}=i,c=new jn;c.position.set(r.x,r.y,0);let u=new R(r.x-.992,r.y+.067,1.2),h=Ry(),f={screenMap:{value:h.texture},wood:{value:e},pile:{value:n},signs:{value:null},rows:{value:Math.ceil(o/4)},firstVisible:{value:0},origin:{value:new Jt(r.x,r.y)},start:{value:s},pitch:{value:a},called:{value:0},upper:{value:0},lastDoor:{value:r.end}},d=W=>new pe({vertexShader:Py,fragmentShader:Iy,uniforms:f,side:Ne,defines:{LEAF:W}}),g=d(!1),x={},p=Math.ceil(35/a)+1;for(let[W,V]of Object.entries(l)){let $=Ly(V),et=["gallery","leaf","jamb"].includes(W),nt=et?new cs($,W==="leaf"?d(!0):g,p*2+1):new he($,g);et&&(nt.frustumCulled=!1,nt.instanceMatrix.setUsage(ff)),nt.name=W,x[W]=nt,c.add(nt)}let{gallery:m,jamb:S,leaf:_,lobby:w,call:L,left:A,right:E,threshold:P}=x;P.position.y=r.end;let F=new te,v=-1,M=-1;function N(W){f.signs.value||(f.signs.value=Cy(i.first,o));let V=Math.min(o-1,Math.round((W-s)/a));if(v===V&&M===r.wave)return;let $=Math.max(0,V-p),et=Math.min(o,V+p+1);f.firstVisible.value=$,S.count=_.count=et-$,m.count=Math.min(et,o-1)-$;for(let nt=$;nt<et;nt++){let Lt=s+nt*a;V!==v&&(F.makeTranslation(0,Lt,0),S.setMatrixAt(nt-$,F),m.setMatrixAt(nt-$,F)),F.makeRotationZ(r.swing(nt)*Math.PI/2),F.setPosition(-.53,Lt-.034,0),_.setMatrixAt(nt-$,F)}_.instanceMatrix.needsUpdate=!0,V!==v&&(m.instanceMatrix.needsUpdate=S.instanceMatrix.needsUpdate=!0),v=V,M=r.wave}function z(W,V){if(!r.outside||!t.mesh.visible)return 1;let $=t.mesh.position;return(.24+.76*Ze.smoothstep(Math.hypot($.x-W,$.y-V),22,55))*Ze.smoothstep(t.pawDistance(W,V),8,13)}function k(W,V,$,et,nt){if(r.outside&&t.mesh.visible){let Lt=Math.min(6.7,t.pawDistance(W,V));t.pawDistance(W+$,V)<Lt&&($=0),t.pawDistance(W+$,V+et)<Lt&&(et=0)}return r.move(W,V,$,et,nt)}function Z(W,V,$){c.visible=!0,t.mesh.visible=r.encounter>0&&$>r.y+r.end-35,t.mesh.visible&&t.giantStep(W,V,$,r,i.orbit),A.position.x=-.674*r.open,E.position.x=.674*r.open,h.show(r),L.visible=!r.upper,f.called.value=r.callable?0:1,f.upper.value=+r.upper,P.visible=r.upper,m.visible=S.visible=_.visible=w.visible=r.upper,r.upper&&N($-r.y)}function B(){r.reset(),c.visible=t.mesh.visible=!1}return B(),{trip:r,button:u,car:c,giant:t.mesh,update:Z,hide:B,pace:z,move:k}}var{abs:qi,min:$s,max:Mr,hypot:Ta,cos:Uf,sin:gh,tan:Dy,PI:Df}=Math,Yi=.6,dh=.25,Pa=.76,vh=8.25*Pa,Uy=.18;function yi(i,t,e,n,r,s=0){let a=n-t||1e-10,o=r-e||1e-10;for(let l=0;l<i.length;l+=4){let c=(i[l]-s-t)/a,u=(i[l+2]+s-t)/a,h=(i[l+1]-s-e)/o,f=(i[l+3]+s-e)/o;if(Mr(0,$s(c,u),$s(h,f))<=$s(1,Mr(c,u),Mr(h,f)))return!0}return!1}function Ny(i){let t=[],e=[];for(let n=0;n<i.length;n+=4){if(i[n]>-4.5&&i[n+2]<4.5&&i[n+3]<10)continue;let r=i[n+2]-i[n],s=i[n+3]-i[n+1];if(Mr(r,s)<3-1e-5){e.push(i[n]-.75,i[n+1]-.75,i[n+2]+.75,i[n+3]+.75);continue}for(let[a,o]of[[0,1],[0,-1],[1,0],[-1,0]])for(let l of[-1,1]){let c=o*l,u=-a*l,h=i[n+(a>c?2:0)]+Yi*a,f=i[n+(o>u?3:1)]+Yi*o,d=h+$s(-2.87*c,.78*c)-.45,g=h+Mr(-2.87*c,.78*c)+.45,x=f+$s(-2.87*u,.78*u)-.45,p=f+Mr(-2.87*u,.78*u)+.45;if(d<-24||g>24||x<0||p>52.8)continue;let m=!0;for(let S=0;S<i.length;S+=4)if(g>i[S]&&p>i[S+1]&&d<i[S+2]&&x<i[S+3]){m=!1;break}m&&t.push({x:h,y:f,dx:c,dy:u,fx:a,fy:o,side:l,along:c?r:s,back:c?s:r})}}return{runs:t,foreground:e}}function Ca(i,t,e){let n=t-i.x,r=e-i.y,s=n*i.fx+r*i.fy;return s<=0?1/0:(n*i.fy-r*i.fx)/(s*i.width)}function xh(i,t){return Yi*t/(i-Yi)}function Nf(i,t,e){let n=i.x-t,r=i.y-e,s=xh(n*i.fx+r*i.fy,n*i.dx+r*i.dy);return[s+.045,s/Yi*i.side]}var ph=16,ds=-2.5,Ff=.32,Aa=Ff*ba,Fy=.72,mh=1.16,Ea=.34;function zy(i,t,e,n,r,s,a,o){if(a<1.7||a>4||o<.25||o>3.2)return null;let l=Fy+.06+(Yi+Ea)*(o+Aa)/(a-Yi-Aa);if(l>ds+ph*Ff||l+mh>i.along&&(o<Aa||a+Aa>Yi+i.back))return null;let{x:c,y:u,dx:h,dy:f,fx:d,fy:g}=i,x=xh(a,o),p=Ca(n,c+h*x,u+f*x)*s;if(p<-.75||p>.9)return null;let m=ds+.74;for(let w of[-Ea,Ea]){let L=c+h*m+d*w-n.x,A=u+f*m+g*w-n.y,E=(L*n.fx+A*n.fy)*Uf(r)+Mr(-1.52*gh(r),.3*gh(r));if((L*n.fy-A*n.fx)*s<=E*n.width)return null}let S=c+h*(l+mh),_=u+f*(l+mh);if(qi(S)>24||_<0||_>52.8||yi(t,c,u,S,_,Ea))return null;for(let w of[ds,ds/2,x-.04]){let L=c+h*w,A=u+f*w;if(yi(t,n.x,n.y,L,A)||yi(e,n.x,n.y,L,A))return null}return{...i,start:ds,speed:ph,duration:(l-ds)/ph}}var Ra=class{constructor(t,e=Math.random){this.walls=t;let{runs:n,foreground:r}=Ny(t);this.runs=n,this.foreground=r,this.random=e,this.reset()}reset(){this.run=this.last=null,this.previous=null,this.recent=[],this.ready=0,this.nearWait=0,this.remaining=3+this.random()*2}update(t,e,n,r,s,a,o){let l=this.previous,c=l?Ta(l.x-e,l.y-n):0;c>1?this.reset():(this.remaining-=c,this.nearWait-=c),this.run&&t-this.since>=this.run.duration&&(this.run=null);let u=Dy(a*Df/360),h={now:t,x:e,y:n,fx:-gh(r),fy:-Uf(r),width:u*o};for(this.previous=h;this.recent.length&&t-this.recent[0].now>1.35;)this.recent.shift();let f=this.recent[0];if((!f||t-this.recent.at(-1).now>=.065)&&this.recent.push(h),this.run||!f||t<this.ready||this.remaining>0)return this.run;if(qi(s)+.13>a*Df/360||Ta(e-f.x,n-f.y)<.44)return null;let d=h.fx*f.fx+h.fy*f.fy,g=d<.94,x=d<-.26&&a>=54&&qi(s)<.38,p=Math.sign(l.fy*h.fx-l.fx*h.fy),m=-1/0;for(let S of this.runs){let{dx:_,dy:w,fx:L,fy:A}=S,E=S.x-e,P=S.y-n,F=E*L+P*A,v=E*_+P*w;if(F<13){if(!x||!p||this.nearWait>0||this.last&&Ta(S.x-this.last.x,S.y-this.last.y)<5)continue;let Lt=zy(S,this.walls,this.foreground,h,s,p,F,v);if(!Lt)continue;if(this.nearWait=3,this.random()<.28){this.run=Lt;break}continue}if(F>28||v<.95||v>F*.64||this.last&&Ta(S.x-this.last.x,S.y-this.last.y)<5)continue;let M=xh(F,v)-dh,N=S.x+_*M,z=S.y+w*M,k=N-_*.5,Z=z-w*.5,B=N+_*(dh-.01),W=z+w*(dh-.01);if(((N-e)*h.fx+(z-n)*h.fy)*u<7.3)continue;let $=Ca(h,N,z);if(qi($)>.84||qi(Ca(h,k,Z))>.91)continue;let et=yi(this.walls,f.x,f.y,N,z);if(!et&&(!g||qi(Ca(f,N,z))<.88)||yi(this.foreground,e,n,B,W)||yi(this.foreground,e,n,k,Z)||yi(this.walls,e,n,N,z)||yi(this.walls,e,n,k,Z)||yi(this.walls,e,n,B,W))continue;let nt=(et?.6:0)-qi($)*.55-qi(F-18)*.04+this.random()*.42;nt>m&&(this.run={...S,start:M,speed:vh,duration:Uy},m=nt)}return this.run&&(this.last=this.run,this.since=t,this.ready=t+13+this.random()*10,this.remaining=10+this.random()*7),this.run}};var zf=`
  uniform vec2 edge;
  varying vec3 local;
  void clipCorner(){
    if (local.x > edge.x + local.y * edge.y) discard;
  }
`;function Of(i,t,e=Math.random){let{buffer:n,byteOffset:r}=i,[s,a,o,l]=new Uint32Array(n,r,4),c=16*o,u=new Float32Array(n,r+16,(l+1)*c),h=u.byteOffset+u.byteLength,f=new Int16Array(n,h,s*3),d=new ca(new Uint8Array(n,h+s*6,s*2),2),g=new we;g.setAttribute("position",new ve(f,3)),g.setAttribute("linkID",new Xs(d,1,0)),g.setAttribute("tone",new Xs(d,1,1,!0)),g.setIndex(new ve(new Uint16Array(n,h+s*8,a*3),1));let x=new Float32Array(c),p={pose:{value:x},edge:{value:new Jt}},m=new pe({uniforms:p,side:Ne,vertexShader:`
      uniform mat4 pose[${o}];
      attribute float linkID, tone;
      varying vec3 local;
      varying float glint;
      void main(){
        glint=tone;
        local=(pose[int(linkID)]*vec4(position*.0001,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
      }
    `,fragmentShader:`
      ${zf}
      varying float glint;
      void main(){
        vec3 n=normalize(cross(dFdx(local),dFdy(local)));
        clipCorner();
        float light=.015+.028*glint+.14*glint*pow(max(0., n.z),3.);
        gl_FragColor=vec4(vec3(1.,.79,.58)*light,1.);
      }
    `}),S=new pe({uniforms:{edge:p.edge},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 local;
      void main(){
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      ${zf}
      void main(){
        clipCorner();
        float r=length(local.xy*vec2(2.,3.1));
        gl_FragColor=vec4(.04,.023,.01,.25*(1.-smoothstep(.0,1.,r)));
      }
    `}),_=new he(g,m);_.scale.setScalar(Pa),_.frustumCulled=!1,_.raycast=()=>{};let w=new he(new Gi(1,.66),S);w.position.z=.006,w.raycast=()=>{},_.add(w),_.visible=!1,t.add(_);let L=new Ra(t.userData.walls,e);function A(){_.visible=!1,L.reset()}function E(P,[F,v,,M,N,z],k){let Z=Ct.x-F,B=Ct.y-v,W=L.update(P,Z,B,M,N,z,k);if(!W){let J=_.visible;return _.visible=!1,J}let V=P-L.since,$=W.start+V*W.speed;_.visible=!0,_.position.set(W.x+$*W.dx,W.y+$*W.dy,0),_.rotation.z=Math.atan2(W.dy,W.dx);let[et,nt]=Nf(W,Z,B);p.edge.value.set((et-$)/Pa,nt);let Lt=(5+V*60*(W.speed/vh))%l,Wt=Math.floor(Lt)*c,q=Lt%1;for(let J=0;J<c;J++)x[J]=u[Wt+J]*(1-q)+u[Wt+c+J]*q;return!0}return{mesh:_,update:E,reset:A}}function Bf(i,t,e){let r,s,a,o=0,l=!1,c=0,u=0,h=i.createGain();h.gain.value=.33,h.connect(i.destination);function f(){if(s||a)return;let p=o;a=fetch(t).then(m=>{if(!m.ok)throw Error("Missing audio");return m.arrayBuffer()}).then(m=>i.decodeAudioData(m)).then(m=>{p===o&&(a=null,s=m,l&&d())}).catch(()=>{p===o&&(a=null,l&&e())})}function d(){if(l=!0,!r){if(!s)return f();r=i.createBufferSource(),r.buffer=s,r.loop=!0,r.loopStart=0,r.loopEnd=177,r.connect(h),u=i.currentTime-c,r.start(0,c)}}function g(p){l=!1,r&&(c=(i.currentTime-u)%177,r.stop(),r.disconnect(),r=null),p&&(c=0)}function x(){g(!0),o++,a=s=null}return{prepare:f,play:d,stop:g,release:x}}function kf(i){let t=i.createGain();t.connect(i.destination);let e=[];function n(){for(let l of e)l.stop();e=[]}function r(l,c,u,h,f,d){let g=i.createOscillator(),x=i.createGain();l+=i.currentTime,g.frequency.setValueAtTime(u,l),g.frequency.exponentialRampToValueAtTime(h,l+c*.75),x.gain.setValueAtTime(0,l),x.gain.linearRampToValueAtTime(f,l+d),x.gain.exponentialRampToValueAtTime(1e-5,l+c),g.connect(x).connect(t),g.start(l),g.stop(l+c),e.push(g)}function s(l){r(l,1.35,107,186,.034,.53),r(l+.02,1.28,204,290,.014,.38),r(l+1.05,.27,130,62,.05,.009)}function a(){n(),r(0,.15,820,460,.029,.006),s(.48)}function o(){n(),s(0),r(1.13,3.44,49,82,.087,1.64),r(1.32,3.04,99,166,.025,1.42),r(4.05,1.26,902,901,.048,.009),r(4.05,.86,2129,2126,.018,.006),s(4.32)}return{call:a,ride:o,stop:n}}var Vn=new R(Ct.x-pn.x,Ct.y-pn.y,pn.z),yh=[105,106,107,108,109,110,111],Vf=`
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
}`;function Hf(){let i,t=new _n(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:pi}),e=new mr(-1,1,1,-1,0,1);function n(o,l=!1){return new pe({depthTest:!1,depthWrite:!1,transparent:l,blending:l?ts:Qn,uniforms:{source:{value:t.texture},strength:{value:1}},vertexShader:`varying vec2 st;
        void main(){st=uv; gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D source;
        uniform float strength;
        varying vec2 st;
        void main(){${o}}`})}let r=n(`
    vec3 c=texture2D(source,st).rgb;
    float red=smoothstep(.15,.43,c.r-c.g)*smoothstep(.43,.98,c.r);
    float lamp=smoothstep(.83,.985,c.r)*smoothstep(.54,.84,c.g);
    gl_FragColor=vec4(c*(red*.62+lamp*.58),1.);
  `),s=n(`
    vec3 core=textureLod(source,st,1.3).rgb;
    vec3 glow=textureLod(source,st,3.2).rgb;
    vec3 haze=textureLod(source,st,4.7).rgb;
    vec3 bleed=core*.33+glow*vec3(.54,.44,.43)+haze*vec3(.47,.31,.28);
    gl_FragColor=vec4(bleed*strength,1.);
  `,!0),a=new he(new Gi(2,2),r);return a.frustumCulled=!1,function(l,c,u){let{width:h,height:f}=l.domElement;(!i||i.image.width!==h||i.image.height!==f)&&(i?.dispose(),i=new fa(h,f),i.minFilter=i.magFilter=sn,r.uniforms.source.value=i,t.setSize(Math.ceil(h/2),Math.ceil(f/2))),l.copyFramebufferToTexture(i),a.material=r,l.setRenderTarget(t),l.render(a,e),l.setRenderTarget(null),a.material=s,s.uniforms.strength.value=u*(1-Ze.smoothstep(c,1.25,4.5)),l.autoClear=!1,l.render(a,e),l.autoClear=!0}}var Yt=new R(-6.1,-13.925,0),Gf=[0,-.065,.802],Wf=[0,.19,.802],Xf=i=>new R(...i).add(Yt),Oy=Xf(Gf),_h=Xf(Wf),Hn=(i,t,e)=>Ze.smoothstep(i,t,e),qf=`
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
  #endif`,Yf=`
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
  #endif`;function By(){let i=new he(new pa(.008,.006,1,14,30,!0),new pe({vertexShader:`varying vec2 U; void main(){U=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 U; void main(){
        float shine=pow(abs(cos(U.x*6.283+1.1)),12.);
        gl_FragColor=vec4(1.,.58+.32*shine,.045+.57*shine,1.);}`}));i.frustumCulled=!1,i.raycast=()=>{},i.visible=!1;let{position:t,uv:e}=i.geometry.attributes;function n(r,s,a){let o=Hn(a,7.99,8.19),l=Hn(a,5.45,5.65);if(i.visible=l>o,!!i.visible){for(let c=0;c<t.count;c++){let u=o+(1-e.getY(c))*(l-o),h=e.getX(c)*2*Math.PI,f=(.0086-.003*u)*(1+.072*Math.sin(29*u-a*26)),d=r.y+(_h.y-r.y)*u;t.setXYZ(c,r.x+f*Math.sin(h),d+f*Math.cos(h),r.z+(s-r.z)*u*(.33+.67*u))}t.needsUpdate=!0}}return{mesh:i,pour:n}}function Kf(){let i={local:Gf},t={local:Wf},e=By(),n=new R(1,0,0),r=new Jt(1,1),s=new R,a=new R;function o(l){let c=Hn(l,.66,1.62)-Hn(l,3.54,4.36),u=Hn(l,1.63,3.45),h=Hn(l,5.65,8.19),f=1.61*u*(1-Hn(l,3.47,4.23));n.set(1-u+h,f,l),t.pivot.rotation.y=f,a.set(.061,0,.257).applyEuler(t.pivot.rotation),t.pivot.position.copy(_h),s.set(.465,.078,1.147).add(Yt).sub(a),t.pivot.position.lerp(s,c);let d=Hn(l,4.8,5.44)-Hn(l,8.24,9.13),g=1.91*(Hn(l,4.98,5.62)-Hn(l,7.95,8.68));i.pivot.rotation.x=-g,a.set(0,.02,.278).applyEuler(i.pivot.rotation),s.set(0,.15,1.15).add(Yt),i.pivot.position.copy(Oy).lerp(s.sub(a),d),s.copy(i.pivot.position).add(a),e.pour(s,.822+.221*h,l),r.set(1-d,1-c)}return{can:i,glass:t,jet:e.mesh,state:n,contact:r,update:o,handle:_h.clone().add(new R(0,0,.24))}}var{sin:$e,cos:_i,atan2:Mi,hypot:Mh,min:js,max:ps,PI:Zf}=Math,{clamp:Js,smoothstep:Cn}=Ze;function ky(i){let t=0;function e(f,d){let g=t+d*f.BYTES_PER_ELEMENT,x=new f(i.slice(t,g).buffer);return t=g,x}let n=JSON.parse(new TextDecoder().decode(e(Uint8Array,e(Uint32Array,1)[0]))),{vertices:r,faces:s,bones:a,samples:o}=n,l=e(Float32Array,a*o*16);function c(f,d,g,x,p=Float32Array){let m=new p(d*g);for(let S=0;S<g;S++){let _=e(f,d);for(let w=0;w<d;w++)w&&(_[w]+=_[w-1]),m[g*w+S]=_[w]/x}return m}let u=new we;function h(f,d,g){return new ve(c(f,r,d,g),d)}return u.setAttribute("position",h(Int16Array,3,640)),u.setAttribute("normal",h(Int8Array,3,127)),u.setAttribute("tint",h(Uint8Array,3,255)),u.setAttribute("binding",h(Uint8Array,3,1)),u.setAttribute("weight",h(Uint8Array,1,255)),u.setAttribute("shut",h(Int16Array,3,1200)),u.setIndex(new ve(c(Int32Array,s,3,1,r<65536?Uint16Array:Uint32Array),1)),u.boundingSphere=new dn(new R(0,0,23),53),{geometry:u,header:n,walk:l}}var Vy=`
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
`,Hy=`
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
`;function Gy(i,t){let e=new pe({defines:{GIANT:t},transparent:!0,depthWrite:!1,uniforms:{paws:{value:i}},vertexShader:`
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
      }`}),n=new we;n.setAttribute("position",new Fe([0,1].flatMap(s=>[-49,-58,s,49,-58,s,49,58,s,-49,58,s]),3)),n.setIndex([0,1,2,2,3,0,4,5,6,6,7,4]);let r=new he(n,e);return r.raycast=()=>{},r}var $f=(i,t)=>.016*Cn(js(1.93-Math.abs(i),1.68-Math.abs(t-.075)),-.045,.045),Rn=new R(-2.165,2.36,.1),Ia=new R(-2.365,2.09,0),bh=8,Qf=4,td=1.06,Jf=td*Qf+1.78;function Wy(i){let t=i.map(([s,a])=>new R(s,a,0));t.splice(7,0,new R(-2.19,1.11,0),new R(-2.49,1.71,0),Ia,new R(-2.086,1.75,0),new R(-1.62,1.34,0));let e=new da(t,!0),n=64;e.arcLengthDivisions=t.length*n;let r=e.getLengths();return{path:e,length:e.getLength(),stopAt:r[t.indexOf(Ia)*n]}}function ed(i,t=!1){let e=ky(i),n=jf(e,t,!1);return n.makeGiant=()=>jf(e,!1,!0),n}function jf({geometry:i,header:t,walk:e},n,r){let{path:s,length:a,stopAt:o}=Wy(t.route),l={value:1},c=-1,u=bh,h=0,f=-1;function d(){l.value>0||f>=0||(u=bh,f=0)}let g=Array.from({length:t.bones},()=>new te),x=t.paws.map(()=>new R),p={value:new Jt},m=new pe({side:Ne,defines:{BONES:g.length,GIANT:r},uniforms:{pose:{value:g},blink:p},vertexShader:Vy,fragmentShader:Hy}),S=new he(i,m);S.name="\u041C\u044F\u0432\u0441",S.scale.setScalar(r?1:.01),S.add(Gy(x,r));let _=n?o-1.72:0,w=0,L=0,A=0,E=0,P=3.35,F=n?8:1.52,v=new R,M=new R,N=new R,z=new Bn(0,0,0,"ZYX"),k=new R,Z=new te,B=new te,W=new R,V=new dn(new R,.52),$=new ls,et=new te,nt=!1,Lt=0;function Wt(lt,wt,zt,Tt){return Z.makeRotationFromEuler(z.set(wt,zt,Tt)),Z.setPosition(lt),Z.multiply(B.makeTranslation(-lt.x,-lt.y,-lt.z))}function q(lt){s.getPointAt((_+1.02)%a/a,W);let wt=_-o,zt=1-Cn(Math.abs(wt),.91,2.38),Tt=.84*Cn(wt,0,.94)+.41*Cn(-wt,.35,1.16);W.x+=(-1.79+Tt-W.x)*zt,W.y+=(1.31-Tt*.29-W.y)*zt;let C=W.distanceTo(N);C<.79&&W.lerp(N,1-.79/ps(.001,C)),W.y=js(W.y,1.66);let jt=N.x-W.x,Dt=N.y-W.y,Ut=Js(360/Zf*Math.atan(ps(.412,.335/lt)),44,102);return[W.x,W.y,.48,Mi(jt,Dt),Mi(-.234-.045*Lt,Mh(jt,Dt)),Ut]}function J(lt,wt,zt){w+=lt;let Tt=l.value;f>=0&&(f+=lt,l.value=Cn(f,0,.68),l.value===1&&(f=-1));let C=0,jt=0,Dt=0,Ut=0;if(c<0){F-=lt,F<-1.85&&(F=6.5+2.25*$e(w*.47)),C=Cn(Math.abs(F+.92),.56,1.28);let T=o-_;u&&f<0&&T>0&&(C*=Math.sqrt(js(1,T/.16)));let y=C*(.373+.048*$e(w*1.35))*lt;u&&f<0&&T>0&&T<=y?(_=o,c=0,h=0,C=0):_=(_+y)%a}if(c>=0){c+=lt;let T=js(c,Jf-c);Ut=Cn(T,0,.7),jt=Cn(T,.23,1.03);let y=(c-.89)/td;Dt=jt*(.5-.5*_i(2*Zf*y));let O=Js(Math.floor(y+.43),0,Qf);O>h&&(u-=O-h,h=O,l.value=u/bh),c>=Jf&&(c=-1,F=-1.35)}let _t=S.position;s.getPointAt(_/a,_t),s.getTangentAt(_/a,v),_t.z=$f(_t.x,_t.y);let qt=Mi(v.x,-v.y);if(Ut){let T=Mi(Rn.x-Ia.x,Ia.y-Rn.y)-qt;qt+=Ut*Mi($e(T),_i(T)),v.set($e(qt),-_i(qt),0)}S.rotation.z=qt,Lt=jt,N.copy(_t).addScaledVector(v,.119+.093*jt),V.center.copy(_t).z+=.23;let Pt=nt;return nt=zt||!wt||$.setFromProjectionMatrix(et.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse)).intersectsSphere(V),nt?(s.getPointAt((_+.41)%a/a,M),ht(lt,wt?.position,zt,C,jt,Dt)):Pt||Tt!==l.value}function gt(lt,wt,zt,Tt,{keys:C,repeat:jt,fps:Dt}){let Ut=C.length-1,_t=Ut-jt,qt=Tt.encounter*Dt,Pt=ps(0,Math.floor((qt-jt)/_t)),T=qt-Pt*_t,y=Math.floor(T),O=T-y,K=yt=>C[y][yt]+(C[y+1][yt]-C[y][yt])*O;S.position.set(Tt.x+K(0),Tt.y+Tt.end+K(1),0);let Q=S.rotation.z=K(2);w+=lt*.67,_=(K(3)+Pt*(C[Ut][3]-C[jt][3]))*.01;let Y=S.position;return v.set($e(Q),-_i(Q),0),M.copy(Y).addScaledVector(v,24),N.copy(Y).addScaledVector(v,13),W.set(wt,zt,1.52),ht(lt,W,!1,1,0,0)}function ht(lt,wt,zt,Tt,C,jt){let Dt=S.position,Ut=S.rotation.z,_t=_*100/t.stride%1*t.samples,qt=Math.floor(_t),Pt=(qt+1)%t.samples,T=g.length*16,y=_t-qt;w>P+.125&&(P=w+3.46+.76*$e(w*2.52)),E=zt?E+lt:0;let O=1-Cn(Math.abs(w-P),.012,.118),K=1-Cn(Math.abs(E-1.55),.124,.258);p.value.set(ps(O,jt*.85),ps(O,K,jt*.85));for(let xt=0;xt<g.length;xt++){let st=g[xt].elements;for(let Bt=0;Bt<16;Bt++){let Rt=xt*16+Bt,oe=e[qt*T+Rt]*(1-y)+e[Pt*T+Rt]*y;st[Bt]=Tt*oe+(1-Tt)*(Bt%5===0?1:0)}}let Q=wt?wt.x-N.x:-.7,Y=wt?wt.y-N.y:-2.95,yt=Mh(Q,Y),at=(Q*v.x+Y*v.y)/ps(.001,yt),pt=r?1:Cn(at,-.2,.72)*(1-Cn(yt,3.8,5.6)),Qt=Mi(Q,-Y)-Ut,tt=Mi(M.x-Dt.x,Dt.y-M.y)-Ut,vt=lt?1-Math.exp(-lt*5):1;L+=(pt*Js($e(Qt)*.76,-.54,.54)+$e(tt)*.45+.06*$e(w*2.07)-L)*vt,A+=((r?-Js(Mi(32,yt),0,.53):zt?.034:.063+pt*Js(Mi((wt?.z??1.4)-.33,yt)*.78,0,.49))-A)*vt,k.fromArray(t.head).applyMatrix4(g[1]);let Ot=.047*$e(w*1.91)+.13*(1-Tt)*_i(w*2.75);Wt(k,(1-C)*(-.22*(1-Tt)-A+.025*$e(w*2.44))+C*.79+jt*.16,Ot*(1-C),L*(1-C)+.065*C*$e(w*4.6)),C>0&&(Z.elements[13]-=10.6*C+1.5*jt,Z.elements[14]-=9.4*C+3.45*jt),g[1].premultiply(Z);for(let xt of t.ears)g[xt].premultiply(Z);if(t.ears.forEach((xt,st)=>{let Bt=st?1:-1,Rt=Math.pow(.5+.5*_i(w*2.73+st*1.5),36);k.set(10*Bt,-21.2,43.2).applyMatrix4(g[xt]),g[xt].premultiply(Wt(k,0,Bt*Rt*.11,0))}),C>0){let xt=.216*C+.041*jt;g[0].premultiply(Wt(k.set(0,13,18),xt,0,0));for(let[st,,Bt]of t.paws){if(Bt>0)continue;let Rt=1-2*xt;B.makeScale(1,1,Rt),B.elements[14]=3.8*(1-Rt),g[st-1].premultiply(B),g[st-2].premultiply(B)}}k.set(0,17,17);for(let xt=t.tail;xt<g.length;xt++){let st=(xt-t.tail)/(g.length-t.tail);g[xt].premultiply(Wt(k,0,0,st*.32*$e(w*2.44-.86*st)))}return t.paws.forEach(([xt,st,Bt,Rt],oe)=>{let I=x[oe].set(st,Bt,Rt).applyMatrix4(g[xt]);if(r)return;let ut=$f(Dt.x+.01*(_i(Ut)*I.x-$e(Ut)*I.y),Dt.y+.01*($e(Ut)*I.x+_i(Ut)*I.y));g[xt].elements[14]+=100*(ut-Dt.z)}),!0}function Ft(lt,wt){let zt=lt-S.position.x,Tt=wt-S.position.y,C=_i(S.rotation.z),jt=$e(S.rotation.z),Dt=C*zt+jt*Tt,Ut=C*Tt-jt*zt+1.25,_t=1/0;for(let qt of x)_t=js(_t,Mh(Dt-qt.x,Ut-qt.y));return _t}return r?{mesh:S,giantStep:gt,pawDistance:Ft}:(J(0,null,!1),{mesh:S,update:J,followPose:q,food:l,refill:d})}var nd=`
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
`;var id=`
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
  #endif`;function rd(i,t){let{position:e,uv:n}=i.geometry.attributes,r=[];for(let l=0;l<t.length;l++)t[l]===79&&!n.getX(l)&&!n.getY(l)&&r.push(e.getX(l),e.getY(l),e.getZ(l)+.0165);let s=new we;s.setAttribute("position",new Fe(r,3));let a=new pe({uniforms:{height:{value:1}},transparent:!0,blending:ts,depthWrite:!1,vertexShader:`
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
    }`}),o=new ua(s,a);o.raycast=()=>{},o.onBeforeRender=l=>{a.uniforms.height.value=l.domElement.height},i.add(o)}var Mn=Uint8Array,ms=Uint16Array,Xy=Int32Array,sd=new Mn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),od=new Mn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),qy=new Mn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ad=function(i,t){for(var e=new ms(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var r=new Xy(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)r[s]=s-e[n]<<5|n;return{b:e,r}},ld=ad(sd,2),cd=ld.b,Yy=ld.r;cd[28]=258,Yy[258]=28;var hd=ad(od,0),Ky=hd.b,e1=hd.r,Th=new ms(32768);for(se=0;se<32768;++se)bi=(se&43690)>>1|(se&21845)<<1,bi=(bi&52428)>>2|(bi&13107)<<2,bi=(bi&61680)>>4|(bi&3855)<<4,Th[se]=((bi&65280)>>8|(bi&255)<<8)>>1;var bi,se,Qs=(function(i,t,e){for(var n=i.length,r=0,s=new ms(t);r<n;++r)i[r]&&++s[i[r]-1];var a=new ms(t);for(r=1;r<t;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(e){o=new ms(1<<t);var l=15-t;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],u=t-i[r],h=a[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)o[Th[h]>>l]=c}else for(o=new ms(n),r=0;r<n;++r)i[r]&&(o[r]=Th[a[i[r]-1]++]>>15-i[r]);return o}),to=new Mn(288);for(se=0;se<144;++se)to[se]=8;var se;for(se=144;se<256;++se)to[se]=9;var se;for(se=256;se<280;++se)to[se]=7;var se;for(se=280;se<288;++se)to[se]=8;var se,ud=new Mn(32);for(se=0;se<32;++se)ud[se]=5;var se;var Zy=Qs(to,9,1);var $y=Qs(ud,5,1),Sh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Gn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},wh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Jy=function(i){return(i+7)/8|0},jy=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Mn(i.subarray(t,e))};var Qy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Wn=function(i,t,e){var n=new Error(t||Qy[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Wn),!e)throw n;return n},t_=function(i,t,e,n){var r=i.length,s=n?n.length:0,a=r*8,o=!e,l=t.i,c=o||l!=2,u=t.f||0,h=t.p||0,f=t.b||0,d=t.l,g=t.d,x=t.m,p=t.n;if(!r||u&&!d)return o?new Mn(0):e.subarray(0,t.b||0);o&&(e=new Mn(r*3));var m=function(zt){var Tt=e.length;if(zt>Tt){var C=new Mn(Math.max(Tt*2,zt));C.set(e),e=C}};do{if(!d){u=Gn(i,h,1);var S=Gn(i,h+1,3);if(h+=3,S)if(S==1)d=Zy,g=$y,x=9,p=5;else if(S==2){var A=Gn(i,h,31)+257,E=Gn(i,h+10,15)+4,P=A+Gn(i,h+5,31)+1;h+=14;for(var F=new Mn(P),v=new Mn(19),M=0;M<E;++M)v[qy[M]]=Gn(i,h+M*3,7);h+=E*3;for(var N=Sh(v),z=(1<<N)-1,k=Qs(v,N,1),M=0;M<P;){var Z=k[Gn(i,h,z)];h+=Z&15;var _=Z>>4;if(_<16)F[M++]=_;else{var B=0,W=0;for(_==16?(W=3+Gn(i,h,3),h+=2,B=F[M-1]):_==17?(W=3+Gn(i,h,7),h+=3):_==18&&(W=11+Gn(i,h,127),h+=7);W--;)F[M++]=B}}var V=F.subarray(0,A),$=F.subarray(A);x=Sh(V),p=Sh($),d=Qs(V,x,1),g=Qs($,p,1)}else Wn(1);else{var _=Jy(h)+4,w=i[_-4]|i[_-3]<<8,L=_+w;if(L>r){l&&Wn(0);break}c&&m(f+w),e.set(i.subarray(_,Math.min(L,_+e.length-f)),f),t.b=f+=w,t.p=h=L*8,t.f=u;continue}if(h>a){l&&Wn(0);break}}c&&m(f+131072);for(var et=(1<<x)-1,nt=(1<<p)-1,Lt=h;;Lt=h){var B=d[wh(i,h)&et],Wt=B>>4;if(h+=B&15,h>a){l&&Wn(0);break}if(B||Wn(2),Wt<256)e[f++]=Wt;else if(Wt==256){Lt=h,d=null;break}else{var q=Wt-254;if(Wt>264){var M=Wt-257,J=sd[M];q=Gn(i,h,(1<<J)-1)+cd[M],h+=J}var gt=g[wh(i,h)&nt],ht=gt>>4;gt||Wn(3),h+=gt&15;var $=Ky[ht];if(ht>3){var J=od[ht];$+=wh(i,h)&(1<<J)-1,h+=J}if(h>a){l&&Wn(0);break}c&&m(f+131072);var Ft=f+q;if(f<$){var lt=s-$,wt=Math.min($,Ft);for(lt+f<0&&Wn(3);f<wt;++f)e[f]=n[lt+f]}for(;f<Ft;++f)e[f]=e[f-$]}}t.l=d,t.p=Lt,t.b=f,t.f=u,d&&(u=1,t.m=x,t.d=g,t.n=p)}while(!u&&(c||f<e.length));return f!=e.length&&o?jy(e,0,f):e.subarray(0,f)};var e_=new Mn(0);var n_=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Wn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},i_=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function eo(i,t){var e=n_(i),n=i.length-e-8,r=i_(i);return(n<0||r>n*1032)&&Wn(6,"invalid gzip data"),t_(i.subarray(e,-8),{i:2},t&&t.out||new Mn(r),t&&t.dictionary)}var r_=typeof TextDecoder<"u"&&new TextDecoder,s_=0;try{r_.decode(e_,{stream:!0}),s_=1}catch{}var Ki=document.querySelector("#vinyl"),La=document.querySelector("#track"),Ah=La.querySelector("a"),gd=encodeURIComponent("\u041C\u0430\u043A\u0441 \u041A\u043E\u0440\u0436 \u0416\u0438\u0442\u044C \u0432 \u043A\u0430\u0439\u0444"),fd="https://itunes.apple.com/search?term="+gd+"&entity=song&limit=20&callback=receive&country=",o_="https://api.deezer.com/search?q="+gd+"&output=jsonp&callback=receive",dd=i=>String(i).toLowerCase().replace(/[^a-zа-яё]/g,"");function a_(i){for(let t of i?.results||i?.data||[]){let e=dd(t.trackName||t.title),n=dd(t.artistName||t.artist?.name);if(!["\u043C\u0430\u043A\u0441\u043A\u043E\u0440\u0436","maxkorzh","makskorzh"].includes(n)||!["\u0436\u0438\u0442\u044C\u0432\u043A\u0430\u0439\u0444","zhitvkayf","zhitvkaif"].includes(e))continue;let r=t.previewUrl||t.preview,s=t.trackViewUrl||t.link;if(/^https:\/\/[\w.-]+\.(mzstatic\.com|apple\.com|dzcdn\.net|deezer\.com)\//i.test(r)&&/^https:\/\/[\w.-]+\.(apple|deezer)\.com\//i.test(s))return{audio:r,page:s,provider:t.previewUrl?"iTunes":"Deezer"}}return null}function l_(i){return new Promise((t,e)=>{let n=document.createElement("iframe");n.hidden=!0,n.setAttribute("sandbox","allow-scripts");function r(o){clearTimeout(s),window.removeEventListener("message",a),n.remove(),o?t(o):e(new Error("Preview unavailable"))}let s=setTimeout(()=>r(null),6500);function a(o){o.source===n.contentWindow&&r(a_(o.data))}window.addEventListener("message",a),n.srcdoc='<script>function receive(data){parent.postMessage(data,"*")}<\/script><script src="'+i+'" onerror="receive(null)"><\/script>',document.body.append(n)})}var br=null,Da,Eh=0,on,pd,md="\u0424\u0440\u0430\u0433\u043C\u0435\u043D\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C.";function vd(){if(!(br||Da&&Date.now()<Eh)){Eh=Date.now()+18e4,Da=[];for(let i of[fd+"kz",o_,fd+"us"]){let t={};t.ready=l_(i).then(e=>t.track=e,()=>null),Da.push(t)}}}function Sr(i,t){clearTimeout(pd),La.hidden=!i,La.querySelector("span").textContent=i,Ah.hidden=!t,t?(Ah.textContent=t.provider+" \u2197",Ah.href=t.page):i&&(pd=setTimeout(()=>La.hidden=!0,5e3))}function Si(i=""){let t=on;on=null,clearTimeout(t?.timeout),t?.audio?.pause(),Ki.textContent="\u25B6\uFE0E "+(br?.action??"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0435\u0441\u043D\u044E"),Ki.setAttribute("aria-pressed","false"),ze.playing=!1,ze.onchange(),Sr(i)}function c_(i,t,e){i!==(br?.source??null)&&(br=i?{source:i,title:t,action:e}:null,Si())}async function h_(){let i=new Audio(br.source),t={audio:i};on=t,Ki.textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026";let e=()=>{t===on&&Si("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.")};i.onerror=e,i.onended=i.onpause=()=>{t===on&&Si()},i.onplaying=()=>{if(t!==on)return i.pause();Ki.textContent="\u25A0 \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C",Ki.setAttribute("aria-pressed","true"),Sr(br.title),ze.playing=!0,ze.onchange()};try{await i.play()}catch{e()}}async function u_(){return on?Si():br?h_():(vd(),on={sources:Da,tried:new Set},Ki.textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026",xd(on))}async function xd(i){let t=s=>s&&!i.tried.has(s.audio),e=i.sources.map(s=>s.track).find(t);if(e||(e=await Promise.any(i.sources.map(async s=>{let a=await s.ready;if(!t(a))throw new Error("No other preview");return a})).catch(()=>null)),on!==i)return;if(!e)return Eh=0,Si(md);i.tried.add(e.audio);let n=new Audio(e.audio);i.audio=n;function r(){i!==on||i.audio!==n||(clearTimeout(i.timeout),i.audio=null,n.pause(),ze.playing?Si(md):xd(i))}i.timeout=setTimeout(r,7500),n.onerror=r,n.onended=n.onpause=()=>{on===i&&i.audio===n&&Si()},n.onplaying=()=>{if(on!==i||i.audio!==n)return n.pause();ze.playing||(clearTimeout(i.timeout),i.timeout=setTimeout(()=>{on===i&&i.audio===n&&Si()},3e4),Ki.textContent="\u25A0 \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C",Ki.setAttribute("aria-pressed","true"),Sr("\u041C\u0430\u043A\u0441 \u041A\u043E\u0440\u0436 \xB7 \u0416\u0438\u0442\u044C \u0432 \u043A\u0430\u0439\u0444 \xB7 \u0424\u0440\u0430\u0433\u043C\u0435\u043D\u0442 \u043E\u0442",e),ze.playing=!0,ze.onchange())};try{await n.play()}catch(s){if(i!==on)return;s.name==="NotAllowedError"?Si("\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u0437\u0432\u0443\u043A\u0430"):r()}}var ze={select:c_,prepare:vd,toggle:u_,playing:!1,onchange:()=>{}};var He=document.querySelector("#reader"),vs=He.querySelector(".volume"),yd=He.querySelector(".previous"),_d=He.querySelector(".next"),f_=He.querySelector("output"),no=matchMedia("(prefers-reduced-motion: reduce)"),d_=`<svg class="playing-card" viewBox="0 0 180 260" role="img" aria-label="\u0421\u0435\u043C\u0451\u0440\u043A\u0430 \u0431\u0443\u0431\u0435\u043D">
  <rect x="1" y="1" width="178" height="258" rx="11" fill="#fffffa" stroke="#c3b39b"/>
  <g fill="#cf1728">
    <g id="corner"><text x="10" y="31" font-family="Georgia,serif" font-size="32">7</text><path d="M18 36l7 10-7 10-7-10z"/></g>
    <use href="#corner" transform="rotate(180 90 130)"/>
    ${[[53,49],[127,49],[90,90],[53,130],[127,130],[53,211],[127,211]].map(([i,t])=>`<path transform="translate(${i} ${t})" d="M0 -23 L16 0 0 23 -16 0Z"/>`).join("")}
  </g>
</svg>`,Ua=['<div class="emboss"><span>\u2662</span><strong>\u041B\u0415\u0422\u041E\u041F\u0418\u0421\u042C<br>\u041A\u041E\u0420\u0415\u0428\u0415\u0419</strong><small>\u25C6</small></div>','<div class="print selfie"><img data-file="album.jpg" alt="\u0427\u0435\u0442\u0432\u0435\u0440\u043E \u0434\u0440\u0443\u0437\u0435\u0439 \u043D\u0430 \u043D\u043E\u0447\u043D\u043E\u0439 \u0443\u043B\u0438\u0446\u0435"></div>','<strong class="name">MEHMET<br>YILMAZ</strong>','<div class="print toast"><img data-file="album.jpg" alt="\u0420\u0436\u0430\u043D\u044B\u0435 \u0433\u0440\u0435\u043D\u043A\u0438"></div>','<div class="print stamp"><img data-file="stamp.jpg" alt="\u041A\u0440\u0430\u0441\u043D\u043E-\u0441\u0438\u043D\u0438\u0439 \u043F\u043B\u0430\u043A\u0430\u0442"></div>','<div class="print logo"><img data-file="album.jpg" alt="\u041C.\u0412\u0438\u0434\u0435\u043E"><span>\u041A\u043E\u043D\u0442\u043E\u0440\u0430 \u043F\u0438\u0434\u043E\u0440\u0430\u0441\u043E\u0432</span></div>','<div class="print kitten"><img data-file="album.jpg" alt="\u0420\u044B\u0436\u0438\u0439 \u043A\u043E\u0442\u0451\u043D\u043E\u043A"></div>',d_,'<strong class="quantum">\u041A\u0412\u0410\u041D\u0422\u041E\u0412\u041E\u0415<br>\u0411\u0415\u0421\u0421\u041C\u0415\u0420\u0422\u0418\u0415</strong>','<div class="print snow"><img data-file="pub.jpg" alt="\u0421\u043E\u0431\u0430\u043A\u0430 \u0432 \u0441\u043D\u0435\u0433\u0443"></div>','<div class="print balloon"><img data-file="pub.jpg" alt="\u0414\u0440\u0443\u0433 \u0441 \u0431\u0435\u043B\u044B\u043C \u0432\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u043C \u0448\u0430\u0440\u043E\u043C"></div>','<figure class="tactics"><div class="print hand"><img data-file="pub.jpg" alt="\u0420\u0443\u043A\u0430 \u0443 \u043A\u0440\u0430\u044F \u0441\u0442\u043E\u043B\u0430"></div><figcaption>\u0422\u0410\u041A\u0422\u0418\u041A\u0410 \u041F\u0420\u0418\u0413\u041E\u0416\u0418\u041D\u0410</figcaption></figure>','<figure class="park"><div class="print"><img data-file="pines.jpg" alt="\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0430\u043B\u043B\u0435\u044F \u0441 \u0432\u044B\u0441\u043E\u043A\u0438\u043C\u0438 \u043F\u0438\u043D\u0438\u044F\u043C\u0438"></div><figcaption>\u042D\u0442\u043E \u0447\u0442\u043E \u044F \u0432\u0438\u0436\u0443 \u043F\u043E\u0441\u043B\u0435 \u043A\u0435\u043A\u0441\u043E\u0432</figcaption></figure>','<div class="print chat first"><img data-file="group.webp" alt="\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0412\u0430\u043B\u0435\u0440\u0438\u044F \u041E\u0440\u043B\u043E\u0432\u0430"></div>','<div class="print chat second"><img data-file="group.webp" alt="\u041F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0430 \u0412\u0430\u043B\u0435\u0440\u0438\u044F \u0438 \u0412\u044F\u0447\u0435\u0441\u043B\u0430\u0432\u0430"></div>','<div class="print chat notice"><img data-file="group.webp" alt="\u0412\u0430\u043B\u0435\u0440\u0438\u0439 \u041E\u0440\u043B\u043E\u0432 \u043F\u043E\u043A\u0438\u043D\u0443\u043B(\u0430) \u0433\u0440\u0443\u043F\u043F\u0443"></div>'],wr=Ua.map((i,t)=>{let e=document.createElement("div");return e.className="leaf",e.dataset.page=t,e.innerHTML=i+(t?`<small class="folio">${t}</small>`:""),e});async function Md(i){await Promise.all(wr.map(async t=>{let e=t.querySelector("img");e&&(e.decoding="sync",e.draggable=!1,e.src=i(e.dataset.file),await e.decode())}))}var Tr=[[0],[1]];for(let i=2;i<Ua.length;i+=2)Tr.push(i+1<Ua.length?[i,i+1]:[i]);var Na=vs.querySelector(".binding"),io=document.createElement("div");io.className="lining left";io.setAttribute("aria-hidden","true");io.append(document.querySelector("h1 .mark").cloneNode(!0));var bd=io.cloneNode(!0);bd.className="lining right";wr.forEach((i,t)=>i.classList.add(t&&t%2===0?"left":"right"));var bn,ni,ei,Sd;function Ch(i){let[t,e]=Tr[i];return i?e?[wr[t],wr[e]]:t===1?[io,wr[t]]:[wr[t],bd]:[null,wr[0]]}function Fa(i){bn=i;let t=Tr[i];vs.dataset.layout=i?"open":"cover",Na.style.transform="",Na.replaceChildren(...Ch(i).filter(Boolean)),yd.disabled=!i,_d.setAttribute("aria-label",i===Tr.length-1?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430 \u043F\u043E\u043B\u043A\u0443":"\u0414\u0430\u043B\u0435\u0435"),f_.textContent=i?t.join(" \u2013 ")+" / "+(Ua.length-1):"\u041E\u0431\u043B\u043E\u0436\u043A\u0430"}function wd(i,t,e){return no.matches||!vs.animate?Promise.resolve():vs.animate([{transform:i},{transform:t}],{duration:e,easing:"ease-in-out"}).finished}function Td(){let i=document.querySelector("#read").getBoundingClientRect();return`translate(${i.left+i.width/2-innerWidth/2}px,${i.top-innerHeight/2}px) rotateY(76deg) scale(.12)`}function Rh(i){let t=Math.min(bn,i),e=Math.max(bn,i),[n,r]=Ch(t),[s,a]=Ch(e),o=document.createElement("div");o.className="sheet",o.append(r,s);let l=document.createElement("div");l.className="page-shadow",Na.replaceChildren(...[n,a,l,o].filter(Boolean));let c=t===0;return u=>{let h=i>bn?u:1-u,f=Math.sin(h*Math.PI),d=c?0:f;c&&(Na.style.transform=`translateX(${-25*(1-h)}%)`),o.style.transform=`rotateY(${-180*h}deg) skewY(${-2*d}deg)`,o.style.setProperty("--bow",4*d+"%"),o.style.setProperty("--shade",f),l.style.opacity=c&&h>.5?0:f*.55;let g=Math.cos(h*Math.PI)*(1+.55*f);l.style.transform=`scaleX(${Math.max(-1,Math.min(1,g))})`}}function Ad(i,t,e,n){return no.matches||t===e?Promise.resolve():new Promise(r=>{let s=performance.now();function a(o){let l=Math.max(0,Math.min(1,(o-s)/n));i(t+(e-t)*l*l*(3-2*l)),l<1?requestAnimationFrame(a):r()}requestAnimationFrame(a)})}async function gs(i,t){if(ni||ei||bn+i<0)return;if(bn+i===Tr.length)return Ph();ni=!0;let e=bn+i;if(!no.matches){let n=t?.progress??0,r=t?.render??Rh(e);r(n),await Ad(r,n,i?1:0,i?420-n*260:170)}Fa(e),ni=!1}async function Ph(){if(!ni){if(za(),ni=!0,bn&&!no.matches){let i=Rh(0);i(0),await Ad(i,0,1,420),Fa(0)}await wd("none",Td(),285),He.close(),Sd(),ni=!1}}async function Ed(i,t=0){He.open||ni||(Sd=i,ni=!0,Fa(Math.max(0,Tr.findIndex(e=>e.includes(t)))),He.showModal(),await wd(Td(),"none",300),ni=!1)}yd.onclick=()=>gs(-1);_d.onclick=()=>gs(1);He.querySelector(".put-back").onclick=Ph;He.oncancel=i=>{i.preventDefault(),Ph()};He.onkeydown=i=>{(i.key==="ArrowRight"||i.key==="ArrowLeft")&&(i.preventDefault(),gs(i.key==="ArrowRight"?1:-1))};function za(){ei&&(clearTimeout(ei.timer),ei.zoom?.classList.remove("magnified"),ei.render&&Fa(bn),ei=null)}He.oncontextmenu=i=>i.preventDefault();He.onpointerdown=i=>{if(ni||!i.isPrimary||i.button!==0||i.target.closest("button"))return;let t=i.target.closest(".leaf"),e={id:i.pointerId,x:i.clientX,y:i.clientY,width:vs.clientWidth/2};ei=e,He.setPointerCapture(i.pointerId),!(!t||!bn)&&(e.timer=setTimeout(()=>{let n=Math.min(1.95,(innerWidth-24)/t.offsetWidth,(innerHeight-36)/t.offsetHeight);if(n<=1.05)return;e.zoom=t;let r=t.getBoundingClientRect();t.style.setProperty("--shift",(innerHeight-r.height)/2-r.top+"px"),t.style.setProperty("--scale",n),t.classList.add("magnified")},350))};He.onpointermove=i=>{let t=ei;if(t?.id!==i.pointerId||t.zoom)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(Math.hypot(e,n)>8&&clearTimeout(t.timer),!no.matches){if(!t.render){if(Math.abs(e)<10||Math.abs(e)<Math.abs(n)||(t.step=e<0?1:-1,!Tr[bn+t.step]))return;t.render=Rh(bn+t.step)}t.progress=Math.max(0,Math.min(1,-e*t.step/(1.45*t.width))),t.render(t.progress)}};He.onpointercancel=za;He.onlostpointercapture=za;He.onpointerup=i=>{let t=ei;if(t?.id!==i.pointerId)return;if(t.zoom)return za();clearTimeout(t.timer),ei=null;let e=i.clientX-t.x,n=i.clientY-t.y,r=Math.abs(e)>30&&Math.abs(e)>Math.abs(n);if(t.render)return gs(r&&e*t.step<0?t.step:0,t);if(r)return gs(e<0?1:-1);if(Math.hypot(e,n)<10){let s=vs.getBoundingClientRect();i.clientY>=s.top&&i.clientY<=s.bottom&&gs(bn&&i.clientX<innerWidth/2?-1:1)}};var ie=i=>document.querySelector(i),In=ie("#scene"),ri=ie("#pin"),qn=ie("#modal"),xs=ie("#photo"),Ei=ie("#stick"),Ud=ie("nav"),Nd=[...Ud.querySelectorAll("button")],bs,{sin:$i,cos:Ji,min:Ri,max:Te,PI:rt,hypot:Je}=Math,Vt=(i,t,e)=>Te(t,Ri(e,i)),Ci=new la,xe=new rn(60,1,.025,20);xe.up.set(0,0,1);var Yn=56,Sn,Pn,Xt,Pi,Oa=0,Ar,Ge,Va=!1,It=0,De=!0,Cd=0,Mt,Nt,an,tn,cn,Pr,Nh=[[],["city","zenit","naruto"],["rubin","spartak","rice"],["zenit","titan","naruto-event"],["loko","noize","travel"],[],["kuroko","zenit"]],p_=["landscape","valera","damir","titan-yard","stadium",null,"petersburg"],Ga=i=>i==="landscape.jpg"?"art/landscape.jpg?v=30":i==="damir.jpg"?"art/damir.jpg?v=22":i==="loko.jpg"?"art/loko.jpg?v=21":"art/"+i,Ha=["friends.jpg","landscape.jpg","can.jpg","receipt.jpg","mn.png","ta.png","bu.png","mow.png","rug.png","wood.jpg","poster.jpg","referee.jpg","valera.jpg","damir.jpg","bag.png","titan-yard.jpg","stadium.jpg","brews.jpg","jersey.png","flock.webp","pile.webp","baffle.webp","petersburg.jpg","kirill.jpg","spaten.png","spe.png","sprig.png","only.png","myavs.png","note.png","expectation.jpg","twig.png","kaka.jpg",...new Set(Nh.flat().map(i=>i+".jpg"))],m_=`
 uniform vec3 drink;
 uniform float food;
 attribute vec3 tint, light;
 varying vec3 P,N,C,L;
 varying vec2 U;
 void main(){
  vec3 vertex=position;
  U=uv;
  ${qf}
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
 }`,g_=`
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
  #if K==48 || K==117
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
  ${Yf}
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
  ${nd}
  ${id}
  vec3 rgb=col*light+highlight+grain*speck;
  rgb=mix(rgb,1.-.15*exp(-max(rgb-.85,0.)/.15),step(.85,rgb));
  gl_FragColor=vec4(rgb,1.);
 }`,Er=[],Wa=["\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043A\u043E\u0440\u0435\u0448\u0435\u0439","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0412\u0430\u043B\u0435\u0440\u044B","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0414\u0430\u043C\u0438\u0440\u0430","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0421\u043B\u0430\u0432\u044B","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0421\u0435\u0440\u0433\u0435\u044F","\u0417\u0430\u043A\u0443\u043B\u0438\u0441\u044C\u0435","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u041A\u0438\u0440\u0438\u043B\u043B\u0430"],Xa={friends:[0,0],valera:[1,9],damir:[2,15],slava:[3,26],sergey:[4,36],kirill:[6,57]},Re=ie("#portal"),Ss=Tf(),Kn=Af(Ga,()=>{De=!0},()=>Bh(performance.now())),Lh=new R(.28,-21.039,1.203),Ti=new R(2.661,.75,1.203),$t=null,oo=[{x:-1.54,y:-2.95,handleX:-1.16,local:[-2.15,-2.95],direction:-1,approach:[8,11],arrive:[9,12]},{x:-2.21,y:-8.85,handleX:-2.58,local:[1.6,2.95],direction:1,approach:[14,16],arrive:[15,17]},{x:-2.21,y:-14.75,handleX:-2.58,local:[1.6,2.95],direction:1,approach:[25,27],arrive:[26,28]},{x:-2.21,y:-20.65,handleX:-2.58,local:[1.6,2.95],direction:1,approach:[35,37],arrive:[36,38]}];oo.forEach((i,t)=>{i.from=t,i.to=t+1});var lo={from:2,to:6,x:-3.05,y:-13.35,local:[3.05,2.16],direction:1,approach:[58,59],arrive:[57,60]},Fd=[...oo,lo],je=Kf(),Be=null,ro=new R,We=null,de={leaves:[-1,1].map(i=>({side:i,local:[2.562,-1.23+i*.81]})),open:!1,tween:null,handle:new R(2.54,-1.23,.493),top:new R(2.54,-1.23,.758)},Qe={local:[.976,2.337],open:!1,tween:null,handle:new R(-.322,-14.05,.912)},ct=0,Ae=null,Zi=null,zd=0,Od=0;function v_(i,t,e){let n=e===5,r=0;function s(A,E){let P=new A(i.buffer.slice(r,r+A.BYTES_PER_ELEMENT*E));return r+=P.byteLength,P}let[a,o]=s(Uint32Array,2),l=new we;function c(A,E,P,F=!1){let v=A!=="position",M=v?new E(P*a):new Float32Array(P*a);for(let N=0;N<P;N++){let z=s(E,a);for(let k=0;k<a;k++)F&&k&&(z[k]+=z[k-1]),M[k*P+N]=v?z[k]:z[k]/(n?2e3:9e3)}l.setAttribute(A,new ve(M,P,v))}c("position",n?Int32Array:Int16Array,3,!0),c("normal",Int8Array,3,!0),c("uv",Uint16Array,2,!0),c("tint",Uint8Array,3);let u=s(Uint8Array,a);c("light",Uint8Array,3);let h=s(Int32Array,o),f=s(Uint16Array,o),d=new Uint32Array(6*o),g=A=>t[Ha.indexOf(A)],x={27:"expectation.jpg",39:"bag.png",44:"brews.jpg",45:"brews.jpg",49:"jersey.png",64:"kirill.jpg",65:"spaten.png",72:"spe.png",75:"sprig.png",76:"only.png",77:"myavs.png",92:"note.png",111:"kaka.jpg",116:"kaka.jpg"};function p(A){return n&&A===110?g("twig.png"):n?g(A===52?"flock.webp":A===54?"baffle.webp":"pile.webp"):A===48?Ss.texture:A===117?Kn.texture:A>=28&&A<=30?g(Nh[e][A-28]+".jpg"):A>=10&&A<=21?t[A-10]:x[A]?g(x[A]):null}let m=[],S=-1;for(let A=0;A<o;A++){A&&(h[A]+=h[A-1]);let E=h[A],P=E+f[A],F=u[E];if(F!==S){l.addGroup(A*6,0,m.length);let v=F===68||F===85||F===98||n&&(F===63||F===109);m.push(new pe({vertexShader:m_,fragmentShader:n?yh.includes(F)?Vf:Rf:g_,defines:e===6&&F===19?{K:F,KIRILL_TABLE:1}:e===0&&F===1?{K:F,SHELF_WOOD:1}:{K:F},transparent:v,depthWrite:!v,side:n&&F>=52&&F<=55?ti:Ne,uniforms:{food:Pn.food,drink:{value:je.state},contact:{value:je.contact},pic:{value:p(F)},wood:{value:t[9]}}})),S=F}l.groups.at(-1).count+=6,d.set([E,E+1,P+1,E,P+1,P],A*6)}l.setIndex(new ve(d,1));let _=new he(l,m);_.rotation.z=e&&e!==6?rt:0,e===6?_.position.copy(Yt):n?(_.position.set(Ct.x,Ct.y,0),_.userData.walls=s(Float32Array,(i.byteLength-r)/4)):_.position.y=-5.9*e,Ci.add(_),e===0&&rd(_,u);function w(A){let E=new we;for(let[P,F]of Object.entries(l.attributes))E.setAttribute(P,F);return E.setIndex(l.index),l.groups=l.groups.filter(({start:P,count:F,materialIndex:v})=>A.includes(m[v].defines.K)?(E.addGroup(P,F,v),!1):!0),E}function L(A,E){let P=new he(w(E),m),F=new jn;F.position.set(...A.local,0),P.position.copy(F.position).negate(),F.position.applyEuler(_.rotation).add(_.position),F.rotation.z=_.rotation.z,F.add(P),A.pivot=F,A.rest=_.rotation.z,Ci.add(F)}if(e===0){L(de.leaves[0],[93,94]),L(de.leaves[1],[95,96]);let A=s(Float32Array,(i.byteLength-r)/4),E=new cs(w([97,98,99]),m,A.length/4),P=new te;for(let F=0;F<A.length;F+=4)P.makeRotationZ(A[F+3]),P.setPosition(A[F],A[F+1],A[F+2]),E.setMatrixAt(F/4,P);E.boundingSphere=new dn(new R(2.79,-1.23,.444),.89),E.raycast=()=>{},E.visible=!1,de.pairs=E,_.add(E)}if(n){let A=new he(w(yh),m),E=new R(pn.x,pn.y,pn.z);A.geometry.boundingSphere=new dn(E,1.01),A.raycast=()=>{},_.add(A)}return oo[e]&&L(oo[e],[22,23]),e===2&&(L(Qe,[37,38]),L(lo,[62,63])),e===6&&(L(je.can,[65,66,67]),L(je.glass,[68,69,70]),Ci.add(je.jet)),_}var tr=()=>[Mt,Nt,an,tn,cn,Pr];function mn(i){[Mt,Nt,an,tn,cn,Pr]=i,De=!0}var so=()=>-5.9*ct-.07;function wn(i){let t=innerWidth/innerHeight;if(i===Yn)return Pn.followPose(t);let e=t<.86,n=(a,o)=>Vt(360/rt*Math.atan(Te(a,o/t)),30,115),r=Xt.trip;return[e?[.48,-2.61,1.35,-.084,-.132,Vt(44.6/t,70,103)]:[.51,-2.46,1.4,-.19,-.128,Vt(99/t,59,81)],e?[.005,-1.64,1.53,.014,-.74,Vt(40/t,67,92)]:[.09,-1.52,1.32,-.13,-.565,57],[0,e?-2.52:-.14,1.66,0,.045,n(.46,e?.5:.91)],[-1.22,.575,1.62,-rt/2,.095,e?89:Vt(108/t,62,81)],[1.26,-1.42,1.45,rt,-.42,e?79:60],[-.08,.75,1.56,rt/2,-.06,n(.68,.47)],[1.39,-1.36,1.45,rt/2,0,e?82:62],[.52,.41,1.65,rt,-.07,e?Vt(46/t,76,110):50],[-1.54,-1.57,1.49,rt,-.18,e?88:67],e?[.288,-4.41,1.55,rt+.18,-.223,n(.79,.57)]:[-1.34,-4.15,1.48,rt-.302,-.189,n(.544,.852)],[-.55-zd,-7.46,Od+.152,rt,-.184,Vt(360/rt*Math.atan(Te(.57,.735/t)),59,127)],[-1.54,-4.33,1.49,0,-.18,e?88:67],[-1.51,-1.47,1.48,.52,-.08,e?89:68],[1.32,-5.9,1.78,-rt/2,-.062,n(.432,.593)],[-2.18,-7.53,1.43,rt,-.188,e?86:67],e?[.15,-10.59,1.48,rt+.094,-.223,n(.82,.53)]:[-1.32,-10.14,1.48,rt-.358,-.179,n(.54,.91)],[-2.18,-10.17,1.43,0,-.188,e?86:67],[-1.86,-7.61,1.49,.62,-.155,n(.59,.514)],[-.62,-13.02,1.2,rt,-.222,n(.79,.445)],[0,-11.411,1.235,rt,-.99,n(.48,.508)],[-1.2,-11.8,1.78,-rt/2,-.012,n(.61,.44)],[1.08,-12.375,1.73,rt/2,.055,n(.56,.81)],[-1.6,-10.768,1.46,2.174,-.126,n(.52,.483)],[-.88,-11.71,1.27,2.089,-.282,n(.39,.319)],[.31,-11.875,1.56,0,-.219,n(.94,.62)],[-2.18,-13.43,1.43,rt,-.188,e?86:67],e?[-1.19,-16.18,1.49,rt-.57,-.156,n(.82,.545)]:[-1.34,-15.97,1.47,rt-.49,-.104,n(.58,1.04)],[-2.18,-16.07,1.43,0,-.188,e?86:67],[-1.86,-13.51,1.49,.62,-.155,n(.59,.514)],[0,-17.14,1.41,rt,-.823,n(.49,.62)],[.26,-16.31,1.42,0,-.393,n(.69,.94)],[-.55,-17.7,1.79,-rt/2,-.012,Vt(360/rt*Math.atan(.89/t),48,132)],[1.08,-18.275,1.73,rt/2,.055,n(.56,.81)],[.235,-17.345,1.234,rt,-.81,n(.5,.427)],[-.235,-17.345,1.25,rt,-.764,n(.5,.415)],[-2.18,-19.33,1.43,rt,-.188,e?86:67],e?[-1.12,-21.99,1.47,rt-.52,-.168,n(.82,.55)]:[-1.33,-21.9,1.47,rt-.54,-.137,n(.6,1.04)],[-2.18,-21.97,1.43,0,-.188,e?86:67],[-1.86,-19.41,1.49,.62,-.155,n(.59,.514)],[0,-22.94,1.186,rt,-.27,n(.41,.414)],[-.96,-23.6,1.79,-rt/2,-.016,Vt(360/rt*Math.atan(Te(.46,.79/t)),44,136)],[1.08,-24.175,1.73,rt/2,.055,n(.56,.81)],[.28,-22.35,1.47,0,-.26,n(.62,.85)],[.28,-21.79,1.203,0,0,Vt(360/rt*Math.atan(Te(.345,.565/t)),30,144)],[-.006,-23.18,1.048,rt,-.56,n(.38,.343)],[-.175,-23.15,1.075,rt,-.12,n(.51,.26)],[.168,-23.26,.993,rt,-.155,n(.455,.29)],[0,-25.23,1.66,rt,.03,n(.85,.438)],[-1.575,-24.91,1.43,rt,-.12,Vt(360/rt*Math.atan(Te(.99,.83/t)),55,134)],[-.803,-22.47,1.293,rt-.59,-.73,n(.425,.512)],[-1.135,-24.06,1.45,rt,-.077,Vt(360/rt*Math.atan(Te(.715,.76/t)),55,134)],[Ct.x,e?-23.21:-23.84,1.49,rt,-.106,e?89:63],[Ct.x,Ct.y-.43,1.52,rt,-.047,e?89:65],[Ct.x,Ct.y-2.65,1.5,0,-.108,e?88:63],[Ct.x-13.2,Ct.y-10.4,1.52,rt,0,e?90:63],[Ct.x-11.04,Ct.y-26.94,1.52,rt+.055,0,e?90:63],null,[Yt.x+2.46,Yt.y-2.05,1.49,e?-.745:-.68,-.155,e?n(.85,.574):n(.57,.98)],[-1.69,-13.35,1.49,-rt/2,-.18,e?n(1,.53):76],[-4.41,-13.35,1.49,rt/2,-.18,e?n(1,.53):76],[-1.56,-13.34,1.48,.8,-.17,e?87:65],[Yt.x+.69,Yt.y+.172,1.32,-rt/2,-.58,n(.45,.61)],[Yt.x-.72,Yt.y-1.16,1.71,rt,.03,n(.565,.376)],[Yt.x+.1,Yt.y+.23,1.73,0,.063,n(.46,.61)],[2.06,1.46,1.78,0,.062,n(.93,.45)],[Yt.x+1.36,Yt.y-.22,1.48,.04,-.236,n(.71,.827)],[Yt.x+2.1,Yt.y+1.89,.946,-1.84,.112,e?85:65],[Yt.x+.54,Yt.y+.07,1.27,-rt/2,-.913,n(.3,.435)],[Yt.x,Yt.y-.92,1.69,rt,.027,n(.565,.82)],[Yt.x+.7,Yt.y-1.2,1.72,rt,.025,n(.485,.451)],[-1.22,-.41,1.43,-2.58,-.135,n(.93,.47)],[-1.36,-1.23,1.31,-2.319,-.043,n(.46,.395)],[-1.845,1.26,.6,-.368,-.412,n(.401,.385)],[Yt.x+.708,Yt.y+.574,.966,-1.705,-.181,n(.215,.322)],[Yt.x-.228,Yt.y+1.123,1.04,rt-.387,-.293,n(.23,.306)],[0,-17.451,1.06,rt,-1.307,n(.477,.304)],[Yt.x+.69,Yt.y+.068,1.32,-rt/2,-.55,n(.425,.44)],[.18,.31,1.19,rt,-1.026,n(.397,.5)],[1.35,-1.23,1.27,rt/2,-.595,n(.56,.64)],[1.29,-1.23,.605,rt/2,-.123,n(.406,.74)],[2.31,-1.252,.53,rt/2+.16,-.18,n(.3,.309)],[.67,-5.66,1.52,0,-.195,Te(n(1.05,.48),Vt(91+6500/innerHeight,97,109))],[r.x-.33,r.y+1.26,1.52,rt+.072,-.081,e?104:96],[r.x,r.y-1.37,1.52,0,-.038,e?90:65],[r.x,r.y+r.end+.4,1.52,0,.235,e?90:65],[.81,-5.44,1.025,-.088,-.218,Te(n(.78,.537),Vt(65+8200/innerHeight,74,90))],[.74,-4.595,1.332,-.128,-.136,n(.537,.43)],[Vn.x+(e?1:.86),Vn.y,Vn.z,-rt/2,0,n(1.02,.755)],[Vn.x+pn.clearance,Vn.y+.215,Vn.z,-rt/2,-.415,e?106:87],[Vn.x+pn.clearance,Vn.y-.045,Vn.z,e?-.365:-.54,-.245,e?68:49],[Ct.x+13.45,Ct.y+1.45,1.48,.49,-.13,e?99:71],[Ct.x-18.45,Ct.y+1.45,1.48,-.58,-.085,e?96:72],[Ct.x+25.45,Ct.y-7.45,1.48,rt/2-.38,-.105,e?96:68],[Ct.x+25.45,Ct.y-15.35,1.48,rt/2+.39,-.17,e?96:64],[Ct.x+25.45,Ct.y-28.45,1.48,rt/2-.69,-.118,e?97:70],[Ct.x+25.45,Ct.y-41.65,1.48,rt/2+.43,-.15,e?99:71],[.38,-11.4,1.02,-.044,-.236,n(.825,.445)],[.31,-10.54,1.354,0,-.072,n(.325,.213)],[1.3,.75,1.47,rt/2,-.26,n(.62,.85)],[1.91,.75,1.203,rt/2,0,Vt(360/rt*Math.atan(Te(.4,.572/t)),30,144)]][i]}function Gt(i,t=!1){Ae||$t||Bd(i,wn(i),t)}function Bd(i,t,e=!1){if(It=i,e){mn(t),Ge=null;return}t[3]=tn+Math.atan2($i(t[3]-tn),Ji(t[3]-tn)),Ge={from:tr(),dest:t,t:performance.now(),duration:matchMedia("(prefers-reduced-motion: reduce)").matches?1:880}}function kd(i){Pn.mesh.visible=i.includes(0),Er.forEach((t,e)=>t.visible=i.includes(e)),Fd.forEach(({pivot:t,from:e,to:n})=>{t.visible=i.includes(e)||i.includes(n)}),je.glass.pivot.visible=je.can.pivot.visible=i.includes(6),Qe.pivot.visible=i.includes(2);for(let t of de.leaves)t.pivot.visible=i.includes(0)}var x_=new ne(16777215);function Vd(){let i=ct===5&&Xt.trip.upper;Er[5].visible=ct===5&&!i,Ci.background=i?x_:null,xe.far=i?360:ct===5?270:20,document.body.classList.toggle("upper",i),document.body.classList.toggle("white",Xt.trip.outside)}function co(i){ct===5&&(Pi.reset(),Xt.hide(),Ir?.release(),ho?.stop(),Ms?.stop(!0)),ct=i,kd([i]),i===5&&(Sn.compile(Pi.mesh,xe,Ci),Xt.update(0,Mt,Nt)),Vd(),document.body.classList.toggle("backrooms",i===5),ie("#returnToTape").hidden=i!==5;let t=i===5?"\u041C\u0443\u0437\u044B\u043A\u0430 \u0417\u0430\u043A\u0443\u043B\u0438\u0441\u044C\u044F \u0438 \u0433\u0443\u043B \u043B\u0430\u043C\u043F":"\u041C\u0443\u0437\u044B\u043A\u0430";Ts.setAttribute("aria-label",t),Ts.title=t,document.body.classList.toggle("valera",i===1),document.body.classList.toggle("damir",i===2),document.body.classList.toggle("slava",i===3),document.body.classList.toggle("sergey",i===4),ze.select(i===3?"buryatia.mp3":i===4?"svetlaya-polosa.mp3":null,i===4?"Noize MC \xB7 \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430":"\u0413\u0438\u043C\u043D \u0420\u0435\u0441\u043F\u0443\u0431\u043B\u0438\u043A\u0438 \u0411\u0443\u0440\u044F\u0442\u0438\u044F",i===4?"\u0421\u0432\u0435\u0442\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0433\u0438\u043C\u043D \u0411\u0443\u0440\u044F\u0442\u0438\u0438"),uo();for(let e of Nd){let[n]=Xa[e.dataset.room];e.setAttribute("aria-current",n===i)}ie("h1 span").textContent=Wa[i],In.setAttribute("aria-label",Wa[i]+". \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F.")}function Hd(i){return i===lo?new R(i.x+(ct===2?.155:-.155),i.y+.466,1.15):new R(i.handleX,i.y+(ct===i.from?.155:-.155),1.15)}function Gd(){return ct===2&&ye(Qe.handle)&&Nt>-13.99}function Wd(){let i=Mt-Yt.x,t=Nt-Yt.y;return ro.set(Yt.x+Vt(i,1,2.23),Yt.y+2.13,.72),!Ge&&Je(i-Vt(i,.25,2.58),t-Vt(t,1.44,2.79))<=1.69}function Fh(){if(We){if(We.rising)return;Ii(),We.rising=!0;let{fromView:i,from:t}=We;Bd(i,i<0?t:wn(i));return}if(!Wd())return Gt(65);Ii(),We={fromView:It,from:tr(),rising:!1},document.body.classList.add("resting"),Gt(66)}function Xd(){We=null,document.body.classList.remove("resting"),Ii()}function y_(){if(Zi=null,Re.hidden=!0,Ae||$t||Be||Ge)return;let i=ct===0&&Pn.food.value===0&&ye(Rn);if(It===Yn&&!i)return;if(We){Zi=ro,Re.lastElementChild.textContent="\u0412\u0441\u0442\u0430\u0442\u044C",Re.hidden=!1;let h=bs-Re.offsetHeight-16;Re.style.transform=`translate(${(innerWidth-Re.offsetWidth)/2}px,${h}px)`;return}let t,e,n=1/0;function r(h,f,d){let g=f.clone().project(xe);if(g.z<=0||g.z>=1||Math.abs(g.x)>1||Math.abs(g.y)>1)return;let x=Je(g.x,g.y);x>=n||(n=x,Zi=h,t=f,e=d)}if(ct===5&&Xt.trip.callable&&ye(Xt.button)&&(r(Xt,Xt.button,"\u0412\u044B\u0437\u0432\u0430\u0442\u044C"),!Zi&&Ji(tn)<-.5)){let h=Xt.button.clone().project(xe);h.set(Vt(h.x,-.74,.74),Vt(h.y,-.47,.5),.5).unproject(xe),r(Xt,h,"\u0412\u044B\u0437\u0432\u0430\u0442\u044C")}i&&r(Rn,Rn,"\u041D\u0430\u0441\u044B\u043F\u0430\u0442\u044C \u043A\u043E\u0440\u043C"),ct===6&&Wd()&&r(ro,ro,"\u041B\u0435\u0447\u044C"),ct===6&&It!==73&&It!==74&&ye(je.handle)&&r(je,je.handle,"\u0412\u044B\u043F\u0438\u0442\u044C"),ct===0&&ye(Ti)&&r(Kn,Ti,"\u0421\u0435\u0441\u0442\u044C"),ct===4&&ye(Lh)&&r(Ss,Lh,"\u0421\u0435\u0441\u0442\u044C"),!ct&&!de.tween&&ye(de.handle)&&(cn<-.26||an<1)&&r(de,de.open&&an<1?de.top:de.handle,de.open?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C"),Gd()&&!Qe.tween&&r(Qe,Qe.open?ws.set(-.62,-14.12,1.565):Qe.handle,Qe.open?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0448\u043A\u0430\u0444":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0448\u043A\u0430\u0444");for(let h of Fd){if(ct!==h.from&&ct!==h.to)continue;let f=Hd(h);ye(f)&&r(h,f,Wa[ct===h.from?h.to:h.from])}if(!Zi)return;let s=ws.copy(t).project(xe),a=innerWidth*(1+s.x)/2,o=innerHeight*(1-s.y)/2;if(s.z<=0||s.z>=1||a<0||a>innerWidth||o<60||o>innerHeight)return;Re.hidden=!1,Re.lastElementChild.textContent=e;let l=Vt(a-Re.offsetWidth/2,8,innerWidth-Re.offsetWidth-8),c=Zi===Kn;Re.classList.toggle("by-desk",c);let u=Vt(c?o+.12*innerHeight:o-68,66,bs-Re.offsetHeight-12);Re.style.transform=`translate(${l}px,${u}px)`,Re.style.setProperty("--hx",a-l+"px"),Re.style.setProperty("--hy",o-u+"px")}function qd(){if(!(Qe.tween||Ae)){if(!Gd())return Gt(18);!Qe.open&&(Math.abs(Mt+.62)>.27||Nt<-13.13)&&Gt(18),Kd(Qe)}}function Yd(){if(!(de.tween||Ae||ct)){if(!ye(de.handle))return Gt(de.open?79:78);Gt(de.open?78:79),Kd(de)}}function Kd(i){i.open=!i.open,i.tween={start:performance.now(),duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:680},De=!0}function Zd(i){for(let t of de.leaves)t.pivot.rotation.z=-t.side*1.57*i;de.pairs.visible=i>0}function Rd(i,t){let{start:e,duration:n}=i.tween,r=n?Vt((t-e)/n,0,1):1,s=r*r*(3-2*r),a=i.open?s:1-s;i===de?Zd(a):i.pivot.rotation.z=i.rest+1.94*a,r===1&&(i.tween=null),De=!0}function ys(i){if(Ae||$t||Be||!i)return;if(i===Xt){ct===5&&Xt.trip.callable&&ye(Xt.button)&&(Xt.trip.call(),si&&(Ir?.prepare(),ho?.call()),De=!0);return}if(i===Rn){ct===0&&ye(Rn)&&Pn.refill();return}if(i===ro)return Fh();if(i===je)return Jd();if(i===Ss||i===Kn)return Ya();if(i===Qe)return qd();if(i===de)return Yd();let t=i.from===ct,e=i.approach[t?0:1];if(!ye(Hd(i)))return Gt(e);Ii(),Lr(),Ae={start:performance.now(),from:tr(),entering:t,door:i,approach:e,to:t?i.to:i.from,duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:2250},kd([ct,Ae.to]),document.body.classList.add("crossing")}Re.onclick=()=>ys(Zi);function Cr(i,t,e){let n=e*e*(3-2*e);return t.map((r,s)=>{let a=r-i[s];return i[s]+n*(s===3?Math.atan2($i(a),Ji(a)):a)})}function __(i){let{start:t,duration:e,from:n,entering:r,door:s,to:a}=Ae,o=e?Vt((i-t)/e,0,1):1,l=wn(Ae.approach),c=s.arrive[r?0:1],u=s===lo?[s.x+(r?-1.32:.78),s.y,1.49,r?-rt/2:rt/2,-.06,l[5]]:[s.x,s.y+(r?-1.32:.7),1.49,r?rt:0,-.06,l[5]];o<.18?mn(Cr(n,l,o/.18)):o<.68?mn(Cr(l,u,Vt((o-.33)/.35,0,1))):mn(Cr(u,wn(c),(o-.68)/.32));let h=Vt(Ri((o-.18)/(r?.26:.19),(1-o)/(r?.2:.24)),0,1);s.pivot.rotation.z=s.rest+s.direction*1.63*h*h*(3-2*h),o===1&&(Ae=null,document.body.classList.remove("crossing"),co(a),Gt(c,!0))}function Lr(){Ge=null,It=-1,De=!0}function Ii(){ln.clear(),ji=Qi=0,Ei.lastElementChild.style.transform="",Oe=null,Za=!1}for(let i of Nd){let[t,e]=Xa[i.dataset.room];i.onclick=()=>{!Ar||Ae||$t||qn.open||$a.open||(Ii(),We&&Xd(),Be&&Oh(),ct!==t&&co(t),Gt(e,!0))}}function Pd(){bs=Ud.offsetTop;let i=innerWidth/innerHeight;xe.aspect=i,Sn.setPixelRatio(Ri(devicePixelRatio,2,Math.sqrt(245e4/(innerWidth*innerHeight)))),Sn.setSize(innerWidth,innerHeight,!1),It>=0&&!(We&&Ge)&&Gt(It,!0),$t&&$t.fromView>=0&&($t.from=wn($t.fromView)),$t&&$t.signal!==null&&$t.stand===null&&mn(wn($t.seat)),De=!0}var ln=new Set,ji=0,Qi=0;function Id(i){co(i),Nt=Ct.y+(i===5?-.28:.28),Pr=Vt(Pr,innerWidth<innerHeight?80:60,innerWidth<innerHeight?98:78);let t=cn;cn=Vt(cn,-.25,.25),Oe&&(Oe.pitch+=cn-t),matchMedia("(prefers-reduced-motion: reduce)").matches||ie(".shade").animate([{backgroundColor:"#201705bb"},{backgroundColor:"transparent"}],{duration:245,easing:"ease-out"})}function M_(i){let t=ji+ +(ln.has("KeyD")||ln.has("ArrowRight"))-+(ln.has("KeyA")||ln.has("ArrowLeft")),e=-Qi+ +(ln.has("KeyW")||ln.has("ArrowUp"))-+(ln.has("KeyS")||ln.has("ArrowDown"));if(!t&&!e)return;Lr();let n=i*(ct===5?Xt.trip.speed(Nt):1.65)/Te(1,Je(t,e)),r=n*(t*Ji(tn)+e*$i(tn)),s=n*(e*Ji(tn)-t*$i(tn));if(ct===5){[Mt,Nt]=Xt.move(Mt,Nt,r,s,Er[5].userData.walls),!Xt.trip.upper&&Math.abs(Mt-Ct.x)<=Ct.half&&Nt>=Ct.y-.095&&Id(4),an+=(1.52-an)*i*4;return}if(ct===6){let u=Vt(Mt+r-Yt.x,-2.46,2.6),h=Vt(Nt+s-Yt.y,u<-1.78?-1.64:-2.47,u<-1.78?1.69:2.41);u>.025&&h>1.25&&(Mt-Yt.x<=.025?u=.025:h=1.25);let f=Je(u,h-.07),d=Te(1,.94/Te(.001,f));Mt=Yt.x+d*u,Nt=Yt.y+.07+d*(h-.07),an+=(1.46-an)*i*4;return}if(ct){let u=Mt;Mt=Vt(Mt+r,-2.61,2.5);let h=-ct*5.9,f=Mt>1.82?-1.86:Mt<-1.68||Mt>.61?-2.47:-1.89;ct===2&&(f=Mt>1.82?-1.86:Mt<-.09&&Mt>-1.46?-1.56:-2.47,(Qe.open||Qe.tween)&&Mt<-.83&&Mt>-1.49&&(f=-1.42)),ct===3&&(f=Mt>1.82?-1.86:-2.47),ct===4&&(f=Mt>1.82?-1.86:Mt<-.52?-2.02:-2.47),ct===4&&(Nt<h-2.47&&(Mt=Vt(Mt,Ct.x-Ct.half,Ct.x+Ct.half)),Math.abs(Mt-Ct.x)<=Ct.half&&(f=-2.95));let d=ct===3&&Mt>-.9&&Mt<1.45;if(Nt=Vt(Nt+s,h+f,h+(Mt>1.82?1.74:d?1.97:2.35)),ct===1&&Mt>-.75&&Nt>h+1.68&&(u<=-.75?Mt=-.75:Nt=h+1.68),ct===2)for(let[x,p]of[[1.52,1.66],[.53,1.25]])Math.abs(Mt-.31)<x&&Nt>h+p&&(Math.abs(u-.31)>=x?Mt=.31+Math.sign(u-.31)*x:Nt=h+p);if(ct===4){if(Nt<=Ct.y+.095)return Id(5);Le&&si&&s<0&&Nt<Ct.y+1.8&&Math.abs(Mt-Ct.x)<1&&ip().prepare();for(let[x,p]of[[1.21,-21.77],[.44,-22.32]])Math.abs(Mt-.28)<x&&Nt>p&&(Math.abs(u-.28)>=x?Mt=.28+Math.sign(u-.28)*x:Nt=p)}let g=Je(Mt,Nt-so());g<.94&&(Mt*=.94/Te(g,1e-4),Nt=so()+(g?(Nt-so())*.94/g:.94)),an+=(1.46-an)*i*4;return}let a=Mt,o=Nt;Mt=Vt(Mt+r,-2.5,2.32),Nt=Vt(Nt+s,Mt<-.76?-2.35:Mt<.68?-2.59:-2.06,1.68);for(let[u,h]of[[1.24,1.93],[.48,1.3]])Mt>h&&Math.abs(Nt-Ti.y)<u&&(Math.abs(o-Ti.y)>=u?Nt=Ti.y+Math.sign(o-Ti.y)*u:Mt=h);if((de.open||de.tween)&&Mt>1.62)for(let u of de.leaves){let h=u.local[1];Math.abs(Nt-h)<.16&&(a<=1.62?Mt=1.62:Nt=h+(o<h?-.16:.16))}let l=Je(Mt+2.244,Nt+2.05);l<.714&&(Mt=-2.244+(Mt+2.244)*.714/l,Nt=-2.05+(Nt+2.05)*.714/l);let c=Je(Mt,Nt+.48);c<.9&&(Mt*=.9/c,Nt=(Nt+.48)*.9/c-.48),an+=(1.46-an)*i*4}var ws=new R,Dh=new R(1.2884,-2.5834,.792),$d=new R(-1.5282,-26.1834,.792),Uh=new R(.2516,-15.1166,.792),qa=new R(2.485,-1.36,1.443),$a=ie("#reader"),Xn=ie("#read"),ye=i=>!Ge&&Je(Mt-i.x,Nt-i.y)<=1.38;function b_(){let i=ws.copy(qa).project(xe),t=innerWidth*(1+i.x)/2,e=innerHeight*(1-i.y)/2;if(Xn.hidden=!ye(qa)||i.z<=0||i.z>=1||t<0||t>innerWidth||e<60||e>innerHeight-65,Xn.hidden)return;let n=Vt(t-Xn.offsetWidth/2,8,innerWidth-Xn.offsetWidth-8),r=Ri(e+26,bs-Xn.offsetHeight-16);Xn.style.transform=`translate(${n}px,${r}px)`}function Ja(i=0){if(!ye(qa)||$a.open)return;ln.clear(),ji=Qi=0;let t=Ar.material.find(e=>e.defines.K===9);t.visible=!1,Sn.render(Ci,xe),Ed(()=>{t.visible=!0,De=!0},i)}Xn.onclick=()=>Ja();function Ld(i){let t=ws.copy(i).project(xe),e=innerWidth*(1+t.x)/2,n=innerHeight*(1-t.y)/2,r=ie("#vinyl");if(r.hidden=!ye(i)||t.z>=1||t.z<=0||e<0||e>innerWidth||n<65||n>innerHeight-55,r.hidden)return;let s=Vt(e-r.offsetWidth/2,8,innerWidth-r.offsetWidth-8),a=bs-r.offsetHeight-12,o=n+32<=a?n+32:Ri(n-66,a);r.style.transform="translate("+s+"px,"+o+"px)",ze.prepare()}var Ih;function zh(){if(xe.position.set(Mt,Nt,an),xe.lookAt(Mt+$i(tn)*Ji(cn),Nt+Ji(tn)*Ji(cn),an+$i(cn)),ct===5&&Xt.trip.outside&&(xe.far=Math.max(360,Math.hypot(Mt-Xt.trip.x,Nt-Xt.trip.y-Xt.trip.end)+55)),xe.fov=Pr,xe.updateProjectionMatrix(),Sn.render(Ci,xe),Er[5].visible){let s=xe.position.distanceTo(Vn);s<4.5&&$i(tn)<.45&&(Ih??(Ih=Hf()),Ih(Sn,s,1-Ze.smoothstep($i(tn),0,.45)))}if($t&&$t.signal!==null&&$t.stand===null){let{panel:s}=$t.computer,a=ws.copy($t.center);$t.computer===Kn?a.y+=.405:a.x-=.405,a.z+=.455625/2,a.project(xe),s.style.width=-a.x*innerWidth+"px",s.style.height=a.y*innerHeight+"px",s.isConnected||(document.body.append(s),s.querySelector("button")?.focus({preventScroll:!0}))}if(De=!1,y_(),(ct===3||ct===4)&&!Ae&&!$t&&Re.hidden){Xn.hidden=ri.hidden=!0,Ld(ct===4?$d:Uh);return}if(ct||Ae||$t||It===Yn||!Re.hidden){Xn.hidden=ri.hidden=ie("#vinyl").hidden=!0,Va=!1;return}if(Ld(Dh),b_(),Va=Je(Mt-.182,Nt+.834)<1.17,!Va||Ge||It>=2||!Xn.hidden||!ie("#vinyl").hidden){ri.hidden=!0;return}let i=ws.set(.182,-.834,.831).project(xe),t=innerWidth*(1+i.x)/2,e=innerHeight*(1-i.y)/2,n=t>16&&t<innerWidth-16&&e>76&&e<innerHeight-65,r=t>0&&t<innerWidth&&e>=innerHeight-65;if(ri.hidden=i.z>=1||i.z<=0||!n&&!r,!ri.hidden){let s=Vt(t,25,innerWidth-ri.offsetWidth),a=Ri(e-ri.offsetHeight/2,bs-ri.offsetHeight-12);ri.style.transform=`translate(${s-12}px,${a}px)`}}function Jd(){Be||ct!==6||!ye(je.handle)||(Ii(),Be={start:performance.now(),from:tr(),fromView:It},Lr(),document.body.classList.add("drinking"))}function Oh(){je.update(0),It=Be.fromView,mn(It>=0?wn(It):Be.from),Be=null,document.body.classList.remove("drinking"),Ii()}function S_(i){let t=Te(0,(i-Be.start)/1e3);if(t>=9.86)return Oh();let e=wn(76),n=Ze.smoothstep(t,4.36,5.11)-Ze.smoothstep(t,8.35,9.12);e[0]+=.074*n,e[1]-=.028*n,e[4]+=.086*n,e[5]+=7*n;let r=Ze.smoothstep(t,0,.65)-Ze.smoothstep(t,9.17,9.86);mn(Cr(Be.from,e,r)),je.update(t)}function Ya(){if(ct!==4&&ct!==0||$t||Ae)return;let i=ct===0,t=i?Ti:Lh;if(!ye(t))return Gt(i?98:42);Ii();let e=It;Lr(),document.body.classList.add("seated"),ie("#vinyl").hidden=!0,Re.hidden=!0,$t={computer:i?Kn:Ss,center:t,seat:i?99:43,fromView:e,from:tr(),start:performance.now(),move:matchMedia("(prefers-reduced-motion: reduce)").matches?0:780,signal:null,last:-100,stand:null}}function Bh(i){$t.computer.panel.remove(),$t.computer.draw(),$t.stand=i,$t.exitFrom=tr(),In.setAttribute("aria-label",Wa[ct]+". \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F.")}function w_(i){let t=$t;if(t.stand!==null){let s=t.move?Vt((i-t.stand)/t.move,0,1):1;mn(Cr(t.exitFrom,t.from,s)),s===1&&(It=t.fromView,$t=null,document.body.classList.remove("seated"));return}if(i-t.start<t.move){let s=Vt((i-t.start)/t.move,0,1),a=Cr(t.from,wn(t.seat),s);a[2]=Te(a[2],1.22+.12*Math.sin(rt*s)-.017*s),mn(a);return}if(t.signal===null&&(mn(wn(t.seat)),t.signal=i,t.computer===Kn&&Kn.draw(!1)),t.computer===Kn)return;let e=i-t.signal;if(e>=wf)return Bh(i);t.last<_r&&e>=_r&&(t.signal=i-_r);let n=i-t.signal;if(n-t.last<1e3/60-1&&n!==_r&&!De)return;t.last=n,Ss.draw(n);let r=Ss.description(n);In.getAttribute("aria-label")!==r&&In.setAttribute("aria-label",r)}function T_(i){let t=Xt.trip,e=t.sound,n=t.upper,r=t.outside,s=!!t.ride,a=t.calling||s||t.upper&&t.exited&&t.wave<9,o=t.tick(i,tr(),innerWidth<innerHeight,Xt.pace(Mt,Nt));o&&(s||(Pi.reset(),si&&!t.ride.down&&Ir?.prepare(),Ii(),Lr(),si&&ho?.ride()),mn(o)),t.encounter&&Nt>t.y+t.end-35&&(!Oe&&cn<.22&&t.outside&&t.encounter<3.6&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(cn+=Math.min(.22-cn,.092*i)),De=!0),(n!==t.upper||r!==t.outside)&&Vd(),e!==t.sound&&uo(),(a||De)&&(Xt.update(i,Mt,Nt),De=!0)}function jd(i){let t=Vt((i-Cd)/1e3,0,.1),e=Ri(t,.05);if(Cd=i,!qn.open&&!$a.open){if(ct===0&&!Ae&&(Oa+=t,Oa>=1/30-.001||Ge||De)){let n=It===Yn;Pn.update(Oa,xe,n)&&(De=!0),Oa=0,n&&(Ge?Ge.dest=wn(Yn):mn(wn(Yn)))}if(Qe.tween&&Rd(Qe,i),de.tween&&Rd(de,i),Be)S_(i);else if($t)w_(i);else if(Ae)__(i);else if(Ge){let{from:n,dest:r,duration:s}=Ge,a=Vt((i-Ge.t)/s,0,1),o=Cr(n,r,a);if(ct===0&&Ri(n[2],r[2])<.8){let l=Vt((1.26-Je(o[0],o[1]+.48))/.41,0,1);o[2]=Te(o[2],.48+.63*l)}if(ct===1){let l=Vt((1.29-Je(o[0],o[1]-so()))/.55,0,1);o[2]=Te(o[2],.54+.71*l)}mn(o),a===1&&(Ge=null,We?.rising&&Xd())}!Ae&&!$t&&!Be&&!We&&!Xt.trip.ride&&M_(e),ct===5&&(T_(t),!Xt.trip.upper&&!Xt.trip.ride&&(De||Pi.mesh.visible)&&Pi.update(i/1e3,tr(),xe.aspect)&&(De=!0)),De&&zh()}requestAnimationFrame(jd)}var Ba;function A_(){if(Ba)return Ba;let i=Ar.material.findIndex(u=>u.defines.K===64),t=Ar.material[i].uniforms.pic.value,e=new os({map:t,side:Ne}),n=new he(Ar.geometry,[]);n.material[i]=e;let r=new mr(-.2235,.2235,-.67,.67,.01,1);r.up.set(0,0,1),r.position.set(2.06,2.4,1.69),r.lookAt(2.06,2.839,1.69);let s=Math.min(t.image.height,Sn.capabilities.maxTextureSize),a=Math.round(s/3),o=new _n(a,s,{depthBuffer:!1}),l=document.createElement("canvas");l.width=a,l.height=s;let c=new Uint8Array(a*s*4);try{Sn.setRenderTarget(o),Sn.render(n,r),Sn.readRenderTargetPixels(o,0,0,a,s,c)}finally{Sn.setRenderTarget(null),e.dispose(),o.dispose()}return l.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(c.buffer),a,s),0,0),Ba=l.toDataURL("image/jpeg",.98),Ba}function wi(i,t){if(ln.clear(),ct===5&&Pi.mesh.visible&&(Pi.reset(),zh()),ie("#instructions").hidden=i!=="help",xs.hidden=i==="help",xs.replaceChildren(),i==="person"){let e=document.createElement("div");e.className="portrait",e.style.backgroundPosition=t*100/3+"% 50%",xs.append(e)}else if(i!=="help"){let e=new Image;e.src=i==="kirill"?A_():Ga(i+".jpg"),e.alt={receipt:"\u0427\u0435\u043A \u0438\u0437 \u043F\u0430\u0431\u0430 \u041C\u043E\u043B\u043B\u0438\u0441",travel:"\u041A\u0430\u0440\u0442\u0430 \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0438\u0439 \u0421\u0435\u0440\u0433\u0435\u044F",kirill:"\u041F\u043E\u0440\u0442\u0440\u0435\u0442 \u041A\u0438\u0440\u0438\u043B\u043B\u0430",kuroko:"\u0411\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B \u041A\u0443\u0440\u043E\u043A\u043E",loko:"\u041B\u043E\u043A\u043E\u043C\u043E\u0442\u0438\u0432 \u041C\u043E\u0441\u043A\u0432\u0430",noize:"Noize MC \u2022 \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430","naruto-event":"\u041D\u0430\u0440\u0443\u0442\u043E \u2022 \u0410\u0444\u0438\u0448\u0430 \u043F\u043E \u043C\u043E\u0442\u0438\u0432\u0430\u043C \u5168\u5FCD\u96C6\u7D50 4",titan:"\u0410\u0442\u0430\u043A\u0430 \u0442\u0438\u0442\u0430\u043D\u043E\u0432 \u2022 \u0424\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0437\u043E\u043D",rubin:"\u0420\u0443\u0431\u0438\u043D \u041A\u0430\u0437\u0430\u043D\u044C",spartak:"\u0421\u043F\u0430\u0440\u0442\u0430\u043A \u041C\u043E\u0441\u043A\u0432\u0430",rice:"\u0410\u0440\u0441\u0435\u043D\u0430\u043B \u2022 IT\u2019S NOT DONE. \u2014 \u0414\u0435\u043A\u043B\u0430\u043D \u0420\u0430\u0439\u0441. Arsenal FC, 2026 Premier League Champions",city:"\u041C\u0430\u043D\u0447\u0435\u0441\u0442\u0435\u0440 \u0421\u0438\u0442\u0438",expectation:"\u041F\u043E\u0441\u043B\u0435 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F \u0421\u0412\u041E \u2022 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u0438 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C",zenit:"\u0417\u0435\u043D\u0438\u0442",naruto:"\u041D\u0430\u0440\u0443\u0442\u043E \u0423\u0437\u0443\u043C\u0430\u043A\u0438",poster:"\u0410\u0444\u0438\u0448\u0430 \u041C\u0430\u043A\u0441\u0430 \u041A\u043E\u0440\u0436\u0430 \u0432 \u0421\u0442\u0430\u043C\u0431\u0443\u043B\u0435",referee:"\u041F\u043E\u0440\u0442\u0440\u0435\u0442 \u0444\u0443\u0442\u0431\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u0443\u0434\u044C\u0438"}[i],i==="rice"&&e.classList.add("black-frame"),e.style.cursor="zoom-in",e.onclick=n=>{n.stopPropagation(),e.classList.toggle("zoom")},xs.append(e)}qn.showModal(),xs.scrollTo(0,0)}var kh=()=>Va?wi("receipt"):Gt(1);ri.onclick=kh;ie("#help").onclick=()=>wi("help");ie("#returnToTape").onclick=()=>{ct===5&&(qn.close(),ln.clear(),ji=Qi=0,(Xt.trip.upper||Xt.trip.ride)&&co(5),Pi.reset(),Gt(53,!0))};var Qd="koresha.follow",Rr=new URL(location.href),Ai=Rr.searchParams.get("follow");if(Ai!=="room"&&Ai!=="camera")try{Ai=localStorage.getItem(Qd)}catch{}function tp(i){Ai=i==="room"?"room":"camera",ie('#direction input[value="'+Ai+'"]').checked=!0,ie("#example").textContent=Ai==="camera"?"\u0412\u0435\u0434\u0451\u0442\u0435 \u0432\u043F\u0440\u0430\u0432\u043E \u2014 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0435\u0441\u044C \u043A \u043A\u043D\u0438\u0436\u043D\u044B\u043C \u043F\u043E\u043B\u043A\u0430\u043C.":"\u0412\u0435\u0434\u0451\u0442\u0435 \u0432\u043F\u0440\u0430\u0432\u043E \u2014 \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u044B \u0441\u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F \u0432\u043F\u0440\u0430\u0432\u043E, \u0432 \u043A\u0430\u0434\u0440\u0435 \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043E\u043A\u043D\u043E.";try{localStorage.setItem(Qd,Ai),Rr.searchParams.has("follow")&&(Rr.searchParams.delete("follow"),history.replaceState(null,"",Rr))}catch{}}tp(Ai);ie("#direction").onchange=i=>tp(i.target.value);ie("#close").onclick=()=>qn.close();qn.onclick=i=>{(i.target===qn||i.target===xs||i.target.className==="portrait")&&qn.close()};document.fullscreenEnabled||(ie("#full").hidden=!0);ie("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();var Ka=new va,E_=new On(new R(-.51,-5.97-.26,.8),new R(.51,-5.97+.11,1.1));function ep(i,t){return Ka.setFromCamera({x:2*i/innerWidth-1,y:1-2*t/innerHeight},xe),ct===1&&Ka.ray.intersectsBox(E_)}function C_(i,t){if(We||$t||Be||Ae||ep(i,t))return;if(ct===5){Ka.ray.distanceToPoint(Xt.button)<.12&&ys(Xt);return}let e=Ka.intersectObjects(Ci.children.filter(o=>o.visible),!0)[0];if(!e)return;if(e.object===Pn.mesh)return Gt(It===Yn?0:Yn);let n=e.object.material[e.face.materialIndex].defines.K;if(n===11)return;if(n===64)return wi("kirill");if(n===62||n===63)return ys(lo);if(n===22||n===23)return ys(oo.find(o=>o.pivot===e.object.parent));if(ct){if(ct===1&&n>=100&&n<=104)return Gt(It===85?86:It===86?81:85);if(ct===2&&n>=111&&n<=116)return Gt(It===96?97:It===97?24:96);if(n===27)return wi("expectation");if(n>=28&&n<=30)return wi(Nh[ct][n-28]);if(n===10)return wi("person",ct-1);if(ct===6){if(n>=84&&n<=89)return Gt(It===73?74:It===74?61:73);let o=e.point.clone().sub(Yt);if(n===73||o.x>.21&&o.x<2.71&&o.y>1.39&&o.y<2.83&&o.z>.035&&o.z<1.38)return Fh();if(n===19&&ye(je.handle)&&o.x>.11&&o.x<.245&&Math.abs(o.y-.07)<.256)return Gt(It===67?61:67);if(n>=68&&n<=70)return ye(je.handle)?Jd():Gt(61);let l=o.z>.65&&o.z<.81&&Je(o.x,o.y-.07)<.79;return n===19||l||n>=65&&n<=67?Gt(It===61?57:61):e.point.y>Yt.y+2.42&&e.point.z>2&&e.point.x>Yt.x-.1?Gt(It===63?57:63):void 0}if(ct===4){let o=e.point;if(n===49||n===50)return Gt(It===49?36:49);if(o.y<-25.86&&Math.abs(o.x+1.575)<.9&&o.z>.04&&o.z<1.1)return ye($d)?ze.toggle():Gt(48);if(n===48||o.y>-22.27&&o.x>-.82&&o.x<1.37&&o.z>.05&&o.z<1.55)return Ya();if(n===19)return Gt(It===39?36:39);if(o.z>.802&&o.z<1.25&&Math.abs(o.x)<.28&&Math.abs(o.y-so())<.24){let l=o.x<-.099?45:o.x>.099?46:44;return Gt(It===l?39:l)}return}if(ct===3){if(e.point.distanceTo(Uh)<.24||e.point.y>-15.42&&Math.abs(e.point.x-.3)<.91&&e.point.z>.12&&e.point.z<1.12)return ye(Uh)?ze.toggle():Gt(30);let o=e.point.x,l=e.point.y+17.533,c=Math.abs(l*.911-o*.412);if(n>=81&&n<=83||n===19&&Je(o*.911+l*.412,Te(0,c-.054))<.055)return Gt(It===75?29:75);if(n===19)return Gt(It===29?26:29);if(n===34||n===41||n===42||n===43||n===2&&e.point.distanceTo(new R(-.235,-17.735,.84))<.2){let u=e.point.x>0?33:34;return Gt(It===u?29:u)}return}return ct===2?n>=36&&n<=38||n===12||Math.abs(e.point.x+.62)<.405&&e.point.y<-14.04&&e.point.z<1.6?qd():n===39?Gt(It===23?22:23):n===19||n>=33&&n<=35?Gt(It===19?15:19):void 0:n===24||n===25||n===4&&e.point.y<-8&&Math.abs(e.point.x+.55)<.91?It===10?Gt(9):(zd=e.point.x<-.55?.435:-.435,Od=[.41,1.077,1.777,2.37][Vt(Math.floor((e.point.z-.11)/.7),0,3)],Gt(10)):void 0}let{x:r,y:s,z:a}=e.point;if(n===117||a>.04&&a<1.48&&r<2.98&&(r>2.1&&Math.abs(s-Ti.y)<1.07||r>1.42&&Math.abs(s-Ti.y)<.34))return Ya();if(n===77||n===78||e.point.z<.12&&Math.abs(e.point.x-Rn.x)<.31&&Math.abs(e.point.y-Rn.y)<.24)return Pn.food.value===0&&ye(Rn)?ys(Rn):Gt(It===72?0:72);if(n===75||n===76||n===79||n===80||Je(e.point.x+2.244,e.point.y+2.05)<.32)return Gt(It===71?70:It===70||n===76?71:70);if(n>=90&&n<=92)return Gt(It===77?1:77);if(n>=93&&n<=96)return Yd();if(de.open&&!de.tween&&e.point.x>2.62&&Math.abs(e.point.y+1.23)<.82&&e.point.z>.14&&e.point.z<.75)return Gt(It===80||!ye(de.handle)?79:80);if(n===21)return wi("referee");if(n===20)return wi("poster");if(n===9)return ye(qa)?Ja():Gt(6);if(e.point.distanceTo(Dh)<.24)return ye(Dh)?ze.toggle():Gt(4);if(n===13)return kh();if(n===10)return wi("person",Math.floor(e.uv.x*4));(n===19||n===12)&&Gt(1)}var Oe=null,Za=!1;In.onpointerdown=i=>{We&&Ge||$t||Be||Oe||!Ar||Ae||Xt.trip.ride||(In.setPointerCapture(i.pointerId),Oe={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:tn,pitch:cn,moved:!1})};In.onpointermove=i=>{if(Oe?.id!==i.pointerId)return;let t=i.clientX-Oe.x,e=i.clientY-Oe.y;if(Je(t,e)>5&&(Oe.moved=!0),Oe.moved){Lr();let r=(Ai==="camera"?1:-1)*2.7/Te(540,innerHeight);tn=Oe.yaw+t*r,cn=Vt(Oe.pitch-e*r,-1.41,1.36)}};In.onpointerup=i=>{Oe?.id===i.pointerId&&(Za=!Oe.moved,Oe=null)};In.onclick=i=>{Za&&C_(i.clientX,i.clientY),Za=!1};In.onpointercancel=()=>Oe=null;In.onwheel=i=>{We&&Ge||$t||Be||Ae||i.deltaY<0&&ep(i.clientX,i.clientY)||(Lr(),Pr=Vt(Pr+i.deltaY*.03,31,96))};function np(i){if(We||$t||Be||!Ei.hasPointerCapture(i.pointerId))return;let t=Ei.getBoundingClientRect(),e=t.width/2,n=i.clientX-t.left-e,r=i.clientY-t.top-e,s=Te(.69*e,Je(n,r));ji=n/s,Qi=r/s,Ei.lastElementChild.style.transform="translate("+ji*e*.55+"px,"+Qi*e*.55+"px)"}Ei.onpointerdown=i=>{We||$t||Be||(Ei.setPointerCapture(i.pointerId),np(i))};Ei.onpointermove=np;Ei.onlostpointercapture=()=>{ji=Qi=0,Ei.lastElementChild.style.transform=""};window.addEventListener("keydown",i=>{if(We){!qn.open&&!i.repeat&&(i.code==="Escape"||i.code==="KeyE")&&Fh();return}if(Be){i.code==="Escape"&&Oh();return}if($t){if(i.code==="Escape"&&!i.repeat&&!qn.open&&$t.stand===null){if($t.computer===Kn&&Kn.backToMenu())return;Bh(performance.now())}return}if(!(Ae||qn.open||$a.open||i.altKey||i.ctrlKey||i.metaKey)){if(i.code==="Escape"&&It===Yn)return Gt(0);if(i.code==="Escape"&&(It===85||It===86))return Gt(It===86?85:81);if(i.code==="Escape"&&(It===96||It===97))return Gt(It===97?96:24);if(i.code==="Escape"&&It===77)return Gt(1);if(i.code==="Escape"&&It===80)return Gt(79);if(i.code==="KeyE"&&!i.repeat){if(!Re.hidden)return ys(Zi);if(!ie("#vinyl").hidden)return ze.toggle();if(ct)return;if(!Xn.hidden)return Ja();kh()}ln.add(i.code)}});window.addEventListener("keyup",i=>ln.delete(i.code));window.onblur=()=>{ln.clear(),Oe=null,ji=Qi=0};var Le,_s,Ms,Ir,ho,ka,ao=!0,si=!0,R_=0,Ts=ie("#sound");ie("#vinyl").onclick=ze.toggle;function Vh(){if(!_s)return;let i=ao&&ct!==5&&!ze.playing;_s.gain.setTargetAtTime(i?1:0,Le.currentTime,.055),!i||Le.state!=="running"?(clearInterval(ka),ka=null):ka||(Dd(),ka=setInterval(Dd,2800))}function P_(){try{Le=new AudioContext({latencyHint:"playback"}),_s=Le.createGain(),_s.gain.value=0,_s.connect(Le.destination),Le.onstatechange=Vh,ho=kf(Le),Ir=Bf(Le,"goodbye.mp3",()=>{si=!1,uo(),Sr("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0434\u0438\u043D\u0430\u043C\u0438\u043A \u0435\u0449\u0451 \u0440\u0430\u0437.")})}catch{Ts.hidden=!0}}function ip(){return Ms||(Ms=Cf(Le,[{src:"handprint.mp3?v=25",trimDb:-2.8},{src:"people-in-san-jose.mp3?v=25",trimDb:0}],()=>{si=!1,uo(),Sr("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0434\u0438\u043D\u0430\u043C\u0438\u043A \u0435\u0449\u0451 \u0440\u0430\u0437.")})),Ms}function uo(){let i=ct===5,t=i?si:ao;if(Ts.setAttribute("aria-pressed",t),!!Le&&(t&&Le.state!=="running"&&Le.resume(),Vh(),i)){let e=Xt.trip.sound;t||ho?.stop(),t&&e==="maze"?ip().start():Ms?.stop(e!=="maze"),t&&e==="goodbye"?Ir.play():Ir.stop(e!=="goodbye")}}function I_(i){!Le||Ts.contains(i.target)||((ct===5?si:ao)&&Le.state!=="running"&&Le.resume(),ct===5&&Ms?.gesture())}for(let i of["pointerdown","pointerup","touchend","keydown","click"])window.addEventListener(i,I_,{passive:!0});ze.onchange=()=>{Vh(),De=!0};function Dd(){if(ct===5)return;[[43,55,58,62,65],[39,55,58,62,67],[46,53,57,62,65],[41,53,57,60,67]][R_++%4].forEach((t,e)=>{let n=Le.currentTime+.067*e,r=Le.createOscillator(),s=Le.createGain();r.frequency.value=440*2**((t-69)/12),s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(.052,n+.08),s.gain.exponentialRampToValueAtTime(1e-4,n+4.4),r.connect(s).connect(_s),r.start(n),r.stop(n+4.5)})}Ts.onclick=()=>{ct===5?(si=!si,Sr("")):ao=!ao,uo()};async function ii(i){let t=await fetch(i);if(!t.ok)throw Error("Missing geometry");let e=await t.arrayBuffer();return ie("#wait progress").value++,new Uint8Array(e)}async function L_(){Sn=new aa({canvas:In,antialias:!0,alpha:!1});let i=new ga,t=()=>ie("#wait progress").value++,[,e,n,r,s,a,o,l,c,u,h,...f]=await Promise.all([Md(Ga).then(t),ii("room.bin?v=51"),ii("valera.bin?v=50"),ii("damir.bin?v=50"),ii("slava.bin?v=35"),ii("sergey.bin?v=23"),ii("backrooms.bin?v=48"),ii("kirill.bin?v=35"),ii("cat.bin?v=38"),ii("lift.bin?v=39"),ii("runner.bin?v=44"),...Ha.map(async m=>{let S=Ga(m),_=await i.loadAsync(S.endsWith(".webp")?S+"?v=29":S);return(m==="wood.jpg"||m.endsWith(".webp"))&&(_.wrapS=_.wrapT=zs),_.anisotropy=Ri(4,Sn.capabilities.getMaxAnisotropy()),t(),_})]),d=Rr.searchParams.get("view");Pn=ed(eo(c),d==="bowl"),[e,n,r,s,a,o,l].forEach((m,S)=>{let _=f.slice();S!==5&&(_[1]=f[Ha.indexOf(p_[S]+".jpg")]),Er.push(v_(eo(m),_,S))}),Ar=Er[0],Pi=Of(eo(h),Er[5]),Xt=Lf(JSON.parse(new TextDecoder().decode(eo(u))),Pn.makeGiant(),f[9],f[Ha.indexOf("pile.webp")]),Ci.add(Pn.mesh,Xt.car,Xt.giant);let g={...Xa,cat:[0,Yn],tree:[0,70],ornaments:[0,71],bowl:[0,72],knife:[0,77],shelves:[0,78],glasses:[0,79],portraits:[0,2],"kirill-portrait":[0,64],window:[0,3],"kirill-door":[2,58],"kirill-return":[6,59],"kirill-table":[6,61],accord:[6,73],"accord-rear":[6,74],opener:[3,75],"kirill-poster":[6,62],"kirill-ac":[6,63],"kirill-bed":[6,65],"kirill-carving":[6,67],"kirill-posters":[6,68],"kirill-zenit":[6,69],referee:[0,5],"football-pc":[0,98],standings:[0,98],book:[0,6],vinyl:[0,7],door:[0,8],posters:[1,13],"valera-meme":[1,81],"damir-door":[1,14],cupboard:[2,18],echpochmak:[2,19],"damir-posters":[2,20],"damir-window":[2,21],"damir-table":[2,22],"damir-clubs":[2,24],kaka:[2,96],"kaka-face":[2,97],"slava-door":[2,25],"slava-return":[3,27],"slava-table":[3,29],"slava-vinyl":[3,30],"slava-posters":[3,31],"slava-window":[3,32],buuzy:[3,33],croutons:[3,34],"sergey-door":[3,35],"sergey-return":[4,37],"sergey-table":[4,39],"sergey-posters":[4,40],"sergey-window":[4,41],"sergey-pc":[4,42],apple:[4,44],paulaner:[4,45],guinness:[4,46],"sergey-portrait":[4,47],"sergey-vinyl":[4,48],jersey:[4,49],"sergey-map":[4,50],"sergey-wall":[4,51],backrooms:[5,52],"backrooms-return":[5,53],"backrooms-hall":[5,54],"backrooms-side":[5,55],"backrooms-lift":[5,82],"backrooms-window":[5,87],"backrooms-city":[5,88],"backrooms-bend":[5,89],"echo-friends":[5,90],"echo-valera":[5,91],"echo-damir":[5,92],"echo-slava":[5,93],"echo-sergey":[5,94],"echo-kirill":[5,95],numbered:[5,83],white:[5,84],madara:[1,85],"madara-face":[1,86]},[x,p]=Object.hasOwn(g,d)?g[d]:Xa.friends;P_(),(p===83||p===84)&&(Xt.trip.upper=!0,Xt.trip.open=1,Xt.trip.exited=p===84,p===84&&(Xt.trip.wave=9,Xt.trip.outside=!0,Xt.trip.encounter=1.5),Ir?.prepare(),mn(wn(p))),co(x),p===79&&(de.open=!0,Zd(1)),It=p,Pd(),xe.position.set(Mt,Nt,an),p===Yn&&Pn.update(0,xe,!0),window.addEventListener("resize",Pd),zh(),ie("#wait").remove(),d==="standings"&&Ya(),d==="book"&&Rr.searchParams.has("page")&&Ja(Number(Rr.searchParams.get("page"))),requestAnimationFrame(jd)}L_().catch(i=>{console.error(i),ie("#wait").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443 WebGL 2."});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
