(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Yd=0,cu=1,Jd=2;var Ha=1,Zd=2,zr=3,ei=0,xn=1,Zt=2,qs=0,Gr=1,Xs=2,lu=3,uu=4,$d=5;var js=100,Qd=101,ef=102,tf=103,nf=104,sf=200,rf=201,af=202,of=203,hu=204,du=205,cf=206,lf=207,uf=208,hf=209,df=210,ff=211,pf=212,mf=213,gf=214,Bo=0,zo=1,Go=2,wr=3,Vo=4,Ho=5,Wo=6,qo=7,fu=0,bf=1,xf=2,Ei=0,pu=1,mu=2,gu=3,Wa=4,bu=5,xu=6,_u=7,$l="attached",_f="detached",vu=300,Ks=301,Vr=302,Hr=303,uc=304,yi=1e3,Zn=1001,Ar=1002,en=1003,hc=1004;var Ys=1005;var kt=1006,Wr=1007;var kn=1008;var Bn=1009,yu=1010,Su=1011,qr=1012,dc=1013,mi=1014,Kn=1015,gi=1016,fc=1017,pc=1018,Js=1020,Mu=35902,wu=35899,Au=1021,Tu=1022,ti=1023,Hi=1026,Qi=1027,mc=1028,gc=1029,gs=1030,bc=1031;var xc=1033,qa=33776,Xa=33777,ja=33778,Ka=33779,_c=35840,vc=35841,yc=35842,Sc=35843,Mc=36196,wc=37492,Ac=37496,Tc=37488,Ec=37489,Ya=37490,Rc=37491,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Nc=37813,Fc=37814,Oc=37815,Uc=37816,kc=37817,Bc=37818,zc=37819,Gc=37820,Vc=37821,Hc=36492,Wc=36494,qc=36495,Xc=36283,jc=36284,Ja=36285,Kc=36286,Yc=2200,vf=2201,yf=2202,Ls=2300,Ds=2301,Uo=2302,Ql=2303,Cs=2400,Ps=2401,ya=2402,Jc=2500,Sf=2501,Eu=0,Za=1,Xr=2,Mf=3200;var Zc=0,wf=1,es="",Ut="srgb",Cn="srgb-linear",Sa="linear",Lt="srgb";var ko=7680;var Af=519,Tf=512,Ef=513,Rf=514,Ru=515,Cf=516,Pf=517,Cu=518,Pu=519,Iu=35044;var Lu="300 es",$n=2e3,Tr=2001;function qm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){let i=Er("canvas");return i.style.display="block",i}var od={},Rr=null;function Ma(...i){let e="THREE."+i.shift();Rr?Rr("log",e,...i):console.log(e,...i)}function Lf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Lf(i);let e="THREE."+i.shift();if(Rr)Rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=Lf(i);let e="THREE."+i.shift();if(Rr)Rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Is(...i){let e=i.join(" ");e in od||(od[e]=!0,Ye(...i))}function Df(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nf={[Bo]:Bo,[Go]:Wo,[Vo]:Vo,[wr]:Ho,[zo]:zo,[Wo]:Go,[qo]:qo,[Ho]:wr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,_a=Math.PI/180,Ns=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Du(i,e){return(i%e+e)%e}function jm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Km(i,e,t){return i!==e?(t-i)/(e-i):0}function va(i,e,t){return(1-t)*i+t*e}function Ym(i,e,t,n){return va(i,e,1-Math.exp(-t*n))}function Jm(i,e=1){return e-Math.abs(Du(i,e*2)-e)}function Zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function e0(i,e){return i+Math.random()*(e-i)}function t0(i){return i*(.5-Math.random())}function n0(i){i!==void 0&&(cd=i);let e=cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function i0(i){return i*_a}function s0(i){return i*Ns}function r0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function a0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function o0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fu(i,e){if(e.constructor===Float32Array)return i;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ou(i,e){if(e.constructor===Float32Array)return i;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Qc={DEG2RAD:_a,RAD2DEG:Ns,generateUUID:Ri,clamp:yt,euclideanModulo:Du,mapLinear:jm,inverseLerp:Km,lerp:va,damp:Ym,pingpong:Jm,smoothstep:Zm,smootherstep:$m,randInt:Qm,randFloat:e0,randFloatSpread:t0,seededRandom:n0,degToRad:i0,radToDeg:s0,isPowerOfTwo:r0,ceilPowerOfTwo:a0,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:o0,normalize:Ou,denormalize:Fu},pt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||c!==d||l!==f||u!==g){let p=c*d+l*f+u*g+h*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,c=c*m+d*o,l=l*m+f*o,u=u*m+g*o,h=h*m+x*o}else{c=c*m+d*o,l=l*m+f*o,u=u*m+g*o,h=h*m+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new z,ld=new Qt,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],y=s[4],_=s[7],M=s[2],S=s[5],b=s[8];return r[0]=a*x+o*v+c*M,r[3]=a*p+o*y+c*S,r[6]=a*m+o*_+c*b,r[1]=l*x+u*v+h*M,r[4]=l*p+u*y+h*S,r[7]=l*m+u*_+h*b,r[2]=d*x+f*v+g*M,r[5]=d*p+f*y+g*S,r[8]=d*m+f*_+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new ot,ud=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){let i={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cn]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:ud,fromXYZ:hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:ud,fromXYZ:hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var bt=c0();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Er("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},l0=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pl(s[a].image)):r.push(Pl(s[a]))}else r=Pl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var u0=0,Il=new z,cn=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=kt,a=kn,o=ti,c=Bn,l=i.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Ri(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=vu;cn.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,M=(m+1)/2,S=(u+d)/4,b=(h+x)/4,w=(g+p)/4;return y>_&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=b/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wa=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,g,x,p)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ur.setFromMatrixColumn(e,0).length(),r=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h0,e,d0)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),as.crossVectors(n,qn),as.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),as.crossVectors(n,qn)),as.normalize(),ho.crossVectors(qn,as),s[0]=as.x,s[4]=ho.x,s[8]=qn.x,s[1]=as.y,s[5]=ho.y,s[9]=qn.y,s[2]=as.z,s[6]=ho.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],y=n[7],_=n[11],M=n[15],S=s[0],b=s[4],w=s[8],I=s[12],P=s[1],L=s[5],F=s[9],W=s[13],R=s[2],V=s[6],G=s[10],k=s[14],le=s[3],J=s[7],ie=s[11],ue=s[15];return r[0]=a*S+o*P+c*R+l*le,r[4]=a*b+o*L+c*V+l*J,r[8]=a*w+o*F+c*G+l*ie,r[12]=a*I+o*W+c*k+l*ue,r[1]=u*S+h*P+d*R+f*le,r[5]=u*b+h*L+d*V+f*J,r[9]=u*w+h*F+d*G+f*ie,r[13]=u*I+h*W+d*k+f*ue,r[2]=g*S+x*P+p*R+m*le,r[6]=g*b+x*L+p*V+m*J,r[10]=g*w+x*F+p*G+m*ie,r[14]=g*I+x*W+p*k+m*ue,r[3]=v*S+y*P+_*R+M*le,r[7]=v*b+y*L+_*V+M*J,r[11]=v*w+y*F+_*G+M*ie,r[15]=v*I+y*W+_*k+M*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],v=c*f-l*d,y=o*f-l*h,_=o*d-c*h,M=a*f-l*u,S=a*d-c*u,b=a*h-o*u;return t*(x*v-p*y+m*_)-n*(g*v-p*M+m*S)+s*(g*y-x*M+m*b)-r*(g*_-x*S+p*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=t*o-n*a,y=t*c-s*a,_=t*l-r*a,M=n*c-s*o,S=n*l-r*o,b=s*l-r*c,w=u*x-h*g,I=u*p-d*g,P=u*m-f*g,L=h*p-d*x,F=h*m-f*x,W=d*m-f*p,R=v*W-y*F+_*L+M*P-S*I+b*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/R;return e[0]=(o*W-c*F+l*L)*V,e[1]=(s*F-n*W-r*L)*V,e[2]=(x*b-p*S+m*M)*V,e[3]=(d*S-h*b-f*M)*V,e[4]=(c*P-a*W-l*I)*V,e[5]=(t*W-s*P+r*I)*V,e[6]=(p*_-g*b-m*y)*V,e[7]=(u*b-d*_+f*y)*V,e[8]=(a*F-o*P+l*w)*V,e[9]=(n*P-t*F-r*w)*V,e[10]=(g*S-x*_+m*v)*V,e[11]=(h*_-u*S-f*v)*V,e[12]=(o*I-a*L-c*w)*V,e[13]=(t*L-n*I+s*w)*V,e[14]=(x*y-g*M-p*v)*V,e[15]=(u*M-h*y+d*v)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,g=r*h,x=a*u,p=a*h,m=o*h,v=c*l,y=c*u,_=c*h,M=n.x,S=n.y,b=n.z;return s[0]=(1-(x+m))*M,s[1]=(f+_)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+y)*b,s[9]=(p-v)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),c=ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let l=1/a,u=1/o,h=1/c;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=$n,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===$n)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Tr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$n,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===$n)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Tr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new z,li=new st,h0=new z(0,0,0),d0=new z(1,1,1),as=new z,ho=new z,qn=new z,dd=new st,fd=new Qt,Wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},f0=0,pd=new z,hr=new Qt,Oi=new st,fo=new z,ua=new z,p0=new z,m0=new Qt,md=new z(1,0,0),gd=new z(0,1,0),bd=new z(0,0,1),xd={type:"added"},g0={type:"removed"},dr={type:"childadded",child:null},Ll={type:"childremoved",child:null},Gt=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Wi,n=new Qt,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new ot}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ua,fo,this.up):Oi.lookAt(fo,ua,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Oi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xd),dr.child=e,this.dispatchEvent(dr),dr.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g0),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xd),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,p0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,m0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new z(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},b0={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},po={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Du(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dl(a,r,e+1/3),this.g=Dl(a,r,e),this.b=Dl(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return bt.workingToColorSpace(Mn.copy(this),e),Math.round(yt(Mn.r*255,0,255))*65536+Math.round(yt(Mn.g*255,0,255))*256+Math.round(yt(Mn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Ut){bt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(po);let n=va(os.h,po.h,t),s=va(os.s,po.s,t),r=va(os.l,po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ze;ze.NAMES=Ff;var Aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ta=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new z,Ui=new z,Nl=new z,ki=new z,fr=new z,pr=new z,_d=new z,Fl=new z,Ol=new z,Ul=new z,kl=new Nt,Bl=new Nt,zl=new Nt,ds=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Ui.subVectors(n,t),Nl.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Ui),c=ui.dot(Nl),l=Ui.dot(Ui),u=Ui.dot(Nl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(a,ki.y),c.addScaledVector(o,ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return kl.setScalar(0),Bl.setScalar(0),zl.setScalar(0),kl.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,n),zl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(Bl,r.y),a.addScaledVector(zl,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Ui.subVectors(e,t),ui.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ui.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fr.subVectors(s,n),pr.subVectors(r,n),Fl.subVectors(e,n);let c=fr.dot(Fl),l=pr.dot(Fl);if(c<=0&&l<=0)return t.copy(n);Ol.subVectors(e,s);let u=fr.dot(Ol),h=pr.dot(Ol);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(fr,a);Ul.subVectors(e,r);let f=fr.dot(Ul),g=pr.dot(Ul);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(pr,o);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return _d.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(_d,o);let m=1/(p+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(fr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),go.subVectors(this.max,ha),mr.subVectors(e.a,ha),gr.subVectors(e.b,ha),br.subVectors(e.c,ha),cs.subVectors(gr,mr),ls.subVectors(br,gr),As.subVectors(mr,br);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-As.z,As.y,cs.z,0,-cs.x,ls.z,0,-ls.x,As.z,0,-As.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-As.y,As.x,0];return!Gl(t,mr,gr,br,go)||(t=[1,0,0,0,1,0,0,0,1],!Gl(t,mr,gr,br,go))?!1:(bo.crossVectors(cs,ls),t=[bo.x,bo.y,bo.z],Gl(t,mr,gr,br,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new z,new z,new z,new z,new z,new z,new z,new z],hi=new z,mo=new Pn,mr=new z,gr=new z,br=new z,cs=new z,ls=new z,As=new z,ha=new z,go=new z,bo=new z,Ts=new z;function Gl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=e.dot(Ts),l=t.dot(Ts),u=n.dot(Ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var sn=new z,xo=new pt,x0=0,bn=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?$c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ou(e,this.array)}};var Ea=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ra=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},_0=new Pn,da=new z,Vl=new z,Fn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Vl)),this.expandByPoint(da.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},v0=0,Jn=new st,Hl=new Gt,xr=new z,Xn=new Pn,fa=new Pn,fn=new z,Vt=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qm(e)?Ra:Ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Xn.min,fa.min),Xn.expandByPoint(fn),fn.addVectors(Xn.max,fa.max),Xn.expandByPoint(fn)):(Xn.expandByPoint(fa.min),Xn.expandByPoint(fa.max))}Xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)fn.fromBufferAttribute(o,l),c&&(xr.fromBufferAttribute(e,l),fn.add(xr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new z,c[I]=new z;let u=new z,h=new z,d=new z,f=new pt,g=new pt,x=new pt,p=new z,m=new z;function v(I,P,L){l[I]=l[P]=l[L]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,L),h.sub(u),d.sub(u),g.sub(f),x.sub(f);let F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(F),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(F),o[I].add(p),o[P].add(p),o[L].add(p),c[I].add(m),c[P].add(m),c[L].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,P=y.length;I<P;++I){let L=y[I],F=L.start,W=L.count;for(let R=F,V=F+W;R<V;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new z,M=new z,S=new z,b=new z;function w(I){S.fromBufferAttribute(s,I),b.copy(S);let P=o[I];_.copy(P),_.sub(S.multiplyScalar(S.dot(P))).normalize(),M.crossVectors(b,P);let F=M.dot(c[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,F)}for(let I=0,P=n.count;I<P;++I)l[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,u=new z,h=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new bn(d,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Rn=new z,Dr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$c(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ou(e,this.data.array)}},Wl=new z,y0=new z,S0=new ot,di=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wl.subVectors(n,t).cross(y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||S0.getNormalMatrix(e),s=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},M0=0,On=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Gr,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hu,this.blendDst=du,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zi=new z,ql=new z,_o=new z,vo=new z,fs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ql.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(ql);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=vo.dot(this.direction),c=-vo.dot(_o),l=vo.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ql).addScaledVector(_o,d),f}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,y=n.z-a.z,_=Math.abs(c),M=Math.abs(l),S=Math.abs(u),b,w,I,P,L,F,W,R,V,G,k,le;if(_>=M&&_>=S?(I=c,F=h,V=g,le=m,c>=0?(b=l,w=u,P=d,L=f,W=x,R=p,G=v,k=y):(b=u,w=l,P=f,L=d,W=p,R=x,G=y,k=v)):M>=S?(I=l,F=d,V=x,le=v,l>=0?(b=u,w=c,P=f,L=h,W=p,R=g,G=y,k=m):(b=c,w=u,P=h,L=f,W=g,R=p,G=m,k=y)):(I=u,F=f,V=p,le=y,u>=0?(b=c,w=l,P=h,L=d,W=g,R=x,G=m,k=v):(b=l,w=c,P=d,L=h,W=x,R=g,G=v,k=m)),I===0)return null;let J=b/I,ie=w/I,ue=1/I,Te=P-J*F,_e=L-ie*F,H=W-J*V,he=R-ie*V,fe=G-J*le,Me=k-ie*le,B=fe*he-Me*H,oe=Te*Me-_e*fe,pe=H*_e-he*Te;if(s){if(B<0||oe<0||pe<0)return null}else if((B<0||oe<0||pe<0)&&(B>0||oe>0||pe>0))return null;let be=B+oe+pe;if(be===0)return null;let Xe=ue*(B*F+oe*V+pe*le);return(be>0?Xe<0:Xe>0)?null:this.at(Xe/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yd=new st,Es=new fs,yo=new Fn,Sd=new z,So=new z,Mo=new z,wo=new z,Xl=new z,Ao=new z,Md=new z,To=new z,tn=class extends Gt{constructor(e=new Vt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Xl.fromBufferAttribute(h,e),a?Ao.addScaledVector(Xl,u):Ao.addScaledVector(Xl.sub(t),u))}t.add(Ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(yo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(yo,Sd)===null||Es.origin.distanceToSquared(Sd)>(e.far-e.near)**2))&&(yd.copy(r).invert(),Es.copy(e.ray).applyMatrix4(yd),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,M=y;_<M;_+=3){let S=o.getX(_),b=o.getX(_+1),w=o.getX(_+2);s=Eo(this,m,e,n,l,u,h,S,b,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=o.getX(p),y=o.getX(p+1),_=o.getX(p+2);s=Eo(this,a,e,n,l,u,h,v,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,M=y;_<M;_+=3){let S=_,b=_+1,w=_+2;s=Eo(this,m,e,n,l,u,h,S,b,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,y=p+1,_=p+2;s=Eo(this,a,e,n,l,u,h,v,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function w0(i,e,t,n,s,r,a,o){let c;if(e.side===xn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ei,o),c===null)return null;To.copy(o),To.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(To);return l<t.near||l>t.far?null:{distance:l,point:To.clone(),object:i}}function Eo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,So),i.getVertexPosition(c,Mo),i.getVertexPosition(l,wo);let u=w0(i,e,t,n,So,Mo,wo,Md);if(u){let h=new z;ds.getBarycoord(Md,So,Mo,wo,h),s&&(u.uv=ds.getInterpolatedAttribute(s,o,c,l,h,new pt)),r&&(u.uv1=ds.getInterpolatedAttribute(r,o,c,l,h,new pt)),a&&(u.normal=ds.getInterpolatedAttribute(a,o,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new z,materialIndex:0};ds.getNormal(So,Mo,wo,d.normal),u.face=d,u.barycoord=h}return u}var pa=new Nt,wd=new Nt,Ad=new Nt,A0=new Nt,Td=new st,Ro=new z,jl=new Fn,Ed=new st,Kl=new fs,Ca=class extends tn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$l,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jl.copy(this.boundingSphere),jl.applyMatrix4(s),e.ray.intersectsSphere(jl)!==!1&&(Ed.copy(s).invert(),Kl.copy(e.ray).applyMatrix4(Ed),!(this.boundingBox!==null&&Kl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$l?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_f?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wd.fromBufferAttribute(s.attributes.skinIndex,e),Ad.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(pa.copy(t),t.set(0,0,0,0)):(pa.set(t.x,t.y,t.z,1),t.set(0,0,0)),pa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ad.getComponent(r);if(a!==0){let o=wd.getComponent(r);Td.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(A0.copy(pa).applyMatrix4(Td),a)}}return t.isVector4&&(t.w=pa.w),t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Si=class extends cn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=en,u=en,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rd=new st,T0=new st,Pa=class i{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:T0;Rd.multiplyMatrices(o,t[r]),Rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Si(t,e,e,ti,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ye("Skeleton: No bone found with UUID:",r),a=new Nr),this.bones.push(a),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},qi=class extends bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new st,Cd=new st,Co=[],Pd=new Pn,E0=new st,ma=new tn,ga=new Fn,Fs=class extends tn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,E0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Pd.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),ga.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),e.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Cd.multiplyMatrices(n,_r),ma.matrixWorld=Cd,ma.raycast(e,Co);for(let a=0,o=Co.length;a<o;a++){let c=Co[a];c.instanceId=r,c.object=this,t.push(c)}Co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,mc,Kn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rs=new Fn,R0=new pt(.5,.5),Po=new z,Mi=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-a,f-u,m-g,M-v).normalize(),s[1].setComponents(l+a,f+u,m+g,M+v).normalize(),s[2].setComponents(l+o,f+h,m+x,M+y).normalize(),s[3].setComponents(l-o,f-h,m-x,M-y).normalize(),n)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,f-d,m-p,M-_).normalize();else if(s[4].setComponents(l-c,f-d,m-p,M-_).normalize(),t===$n)s[5].setComponents(l+c,f+d,m+p,M+_).normalize();else if(t===Tr)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=R0.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Id=new st,Yo=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(Id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ps=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new z,Zo=new z,Ld=new st,ba=new fs,Io=new Fn,Yl=new z,Dd=new z,Os=class extends Gt{constructor(e=new Vt,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Jo.fromBufferAttribute(t,s-1),Zo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Jo.distanceTo(Zo);e.setAttribute("lineDistance",new Tt(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Ld.copy(s).invert(),ba.copy(e.ray).applyMatrix4(Ld);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=l){let m=u.getX(x),v=u.getX(x+1),y=Lo(this,e,ba,c,m,v,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(f),m=Lo(this,e,ba,c,x,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=l){let m=Lo(this,e,ba,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Lo(this,e,ba,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Jo.fromBufferAttribute(o,s),Zo.fromBufferAttribute(o,r),t.distanceSqToSegment(Jo,Zo,Yl,Dd)>n)return;Yl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yl);if(!(l<e.near||l>e.far))return{distance:l,point:Dd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Nd=new z,Fd=new z,Us=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nd.fromBufferAttribute(t,s),Fd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nd.distanceTo(Fd);e.setAttribute("lineDistance",new Tt(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fr=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Od=new st,eu=new fs,Do=new Fn,No=new z,pi=class extends Gt{constructor(e=new Vt,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;Od.copy(s).invert(),eu.copy(e.ray).applyMatrix4(Od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let p=l.getX(g);No.fromBufferAttribute(h,p),Ud(No,p,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,x=f;g<x;g++)No.fromBufferAttribute(h,g),Ud(No,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ud(i,e,t,n,s,r,a){let o=eu.distanceSqToPoint(i);if(o<t){let c=new z;eu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var La=class extends cn{constructor(e=[],t=Ks,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wi=class extends cn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends cn{constructor(e,t,n=mi,s,r,a,o=en,c=en,l,u=Hi,h=1){if(u!==Hi&&u!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Da=class extends Xi{constructor(e,t=mi,n=Ks,s,r,a=en,o=en,c,l=Hi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Na=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Or=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(h,2));function g(x,p,m,v,y,_,M,S,b,w,I){let P=_/b,L=M/w,F=_/2,W=M/2,R=S/2,V=b+1,G=w+1,k=0,le=0,J=new z;for(let ie=0;ie<G;ie++){let ue=ie*L-W;for(let Te=0;Te<V;Te++){let _e=Te*P-F;J[x]=_e*v,J[p]=ue*y,J[m]=R,l.push(J.x,J.y,J.z),J[x]=0,J[p]=0,J[m]=S>0?1:-1,u.push(J.x,J.y,J.z),h.push(Te/b),h.push(1-ie/w),k+=1}}for(let ie=0;ie<w;ie++)for(let ue=0;ue<b;ue++){let Te=d+ue+V*ie,_e=d+ue+V*(ie+1),H=d+(ue+1)+V*(ie+1),he=d+(ue+1)+V*ie;c.push(Te,_e,he),c.push(_e,H,he),le+=6}o.addGroup(f,le,I),f+=le,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fa=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let v=m*d-a;for(let y=0;y<l;y++){let _=y*h-r;g.push(_,-v,0),x.push(0,0,1),p.push(y/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let y=v+l*m,_=v+l*(m+1),M=v+1+l*(m+1),S=v+1+l*m;f.push(y,_,S),f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Oa=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new z,d=new z,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],y=m/n,_=a+y*o,M=e*Math.cos(_),S=Math.sqrt(e*e-M*M),b=0;m===0&&a===0?b=.5/t:m===n&&c===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let I=w/t,P=s+I*r;h.x=-S*Math.cos(P),h.y=M,h.z=S*Math.sin(P),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(I+b,1-y),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let y=u[m][v+1],_=u[m][v],M=u[m+1][v],S=u[m+1][v+1];(m!==0||a>0)&&f.push(y,_,S),(m!==n-1||c<Math.PI)&&f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kd(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function kd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function C0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Of={clone:Zs,merge:An},P0=`void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
  gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=C0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$o=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qn=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends Qn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qo=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ec=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function L0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function D0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cs,endingEnd:Cs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ps:r=e,o=2*t-n;break;case ya:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ps:a=e,c=2*n-t;break;case ya:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*p+(1.5+f)*x+.5*g,_=f*p-f*x;for(let M=0;M!==o;++M)r[M]=m*a[u+M]+v*a[l+M]+y*a[c+M]+_*a[h+M];return r}},Ua=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},nc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ic=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),x=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[c+p]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let x=a[l+g],p=a[c+g],m=f*d+g*2,v=h[m],y=h[m+1],_=e*d+g*2,M=u[_],S=u[_+1],b=F0(n,t,v,M,s);r[g]=Uf(b,x,y,S,p)}return r}};function Uf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function N0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function F0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Uf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=N0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xa(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break;case Ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xa(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xa(this.settings)&&(Gd(this.settings.inTangents,e),Gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){it("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Xm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ds;var ji=class extends Un{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Ls;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="color";var Ki=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Ki.prototype.ValueTypeName="number";var sc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Qt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Yi=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};Yi.prototype.ValueTypeName="quaternion";Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Un{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ls;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ms.prototype.ValueTypeName="vector";var Zi=class{constructor(e="",t=-1,n=[],s=Jc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(U0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=L0(c);c=Bd(c,1,u),l=Bd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ki(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function O0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return ms;case"color":return ka;case"quaternion":return Yi;case"bool":case"boolean":return ji;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function U0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=O0(i.type);if(i.times===void 0){let n=[],s=[];D0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),xa(i.settings)&&(t.settings={inTangents:hs(i.settings.inTangents,Float32Array),outTangents:hs(i.settings.outTangents,Float32Array)}),t}var vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Vd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Vd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var rc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new rc,Ti=class{constructor(e){this.manager=e!==void 0?e:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},tu=class extends Error{constructor(e,t){super(e),this.response=t}},Ur=class extends Ti{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:s});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Gi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,p=new ReadableStream({start(m){v();function v(){h.read().then(({done:y,value:_})=>{if(y)m.close();else{x+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let S=0,b=u.length;S<b;S++){let w=u[S];w.onProgress&&w.onProgress(M)}m.enqueue(_),v()}},y=>{m.error(y)})}}});return new Response(p)}else throw new tu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{vi.add(`file:${e}`,l);let u=Gi[e];delete Gi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Gi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Gi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=new WeakMap,ac=class extends Ti{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=vr.get(a);h===void 0&&(h=[],vr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Er("img");function c(){u(),t&&t(this);let h=vr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),vi.remove(`image:${e}`);let d=vr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ks=class extends Ti{constructor(e){super(e)}load(e,t,n,s){let r=new cn,a=new ac(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Bs=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ba=class extends Bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jl=new st,Hd=new z,Wd=new z,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new z,Oo=new Qt,_i=new z,za=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Oo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fo,Oo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new z,qd=new pt,Xd=new pt,on=class extends za{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Xd),t.subVectors(Xd,qd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nu=class extends kr{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ns*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ga=class extends Bs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},iu=class extends kr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},zs=class extends Bs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gs=class extends za{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},su=class extends kr{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new su}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Zl=new WeakMap,Va=class extends Ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Zl.has(a)===!0?(s&&s(Zl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return vi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Zl.set(c,l),vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yr=-90,Sr=1,Br=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(yr,Sr,e,t);s.layers=this.layers,this.add(s);let r=new on(yr,Sr,e,t);r.layers=this.layers,this.add(r);let a=new on(yr,Sr,e,t);a.layers=this.layers,this.add(a);let o=new on(yr,Sr,e,t);o.layers=this.layers,this.add(o);let c=new on(yr,Sr,e,t);c.layers=this.layers,this.add(c);let l=new on(yr,Sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},oc=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Qt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Qt.multiplyQuaternionsFlat(e,a,e,t,e,n),Qt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},ku="\\[\\]\\.:\\/",k0=new RegExp("["+ku+"]","g"),Bu="[^"+ku+"]",B0="[^"+ku.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",Bu),G0=/(WCOD+)?/.source.replace("WCOD",B0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),W0=new RegExp("^"+z0+G0+V0+H0+"$"),q0=["material","materials","bones","map"],ru=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(e){let t=W0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=ru;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Cs,endingEnd:Cs};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=vf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Sf:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Jc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===yf;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Yc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Ps,s.endingEnd=Ps):(e?s.endingStart=this.zeroSlopeAtStart?Ps:Cs:s.endingStart=ya,t?s.endingEnd=this.zeroSlopeAtEnd?Ps:Cs:s.endingEnd=ya)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},X0=new Float32Array(1),Hs=class extends fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,g=u[f];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new cc(Ft.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ua(new Float32Array(2),new Float32Array(2),1,X0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Zi.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Jc),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new lc(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Zi.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var jd=new st,Ws=class{constructor(e,t,n=0,s=1/0){this.ray=new fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jd),this}intersectObject(e,t=!0,n=[]){return au(e,this,n,t),n.sort(Kd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)au(e[s],this,n,t);return n.sort(Kd),n}};function Kd(i,e){return i.distance-e.distance}function au(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)au(r[a],e,t,!0)}}var ou=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zu(i,e,t,n){let s=j0(n);switch(t){case Au:return i*e;case mc:return i*e/s.components*s.byteLength;case gc:return i*e/s.components*s.byteLength;case gs:return i*e*2/s.components*s.byteLength;case bc:return i*e*2/s.components*s.byteLength;case Tu:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case xc:return i*e*4/s.components*s.byteLength;case qa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:case Sc:return Math.max(i,16)*Math.max(e,8)/4;case _c:case yc:return Math.max(i,8)*Math.max(e,8)/2;case Mc:case wc:case Tc:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Ya:case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Wc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ja:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function j0(i){switch(i){case Bn:case yu:return{byteLength:1,components:1};case qr:case Su:case gi:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case mi:case dc:case Kn:return{byteLength:4,components:1};case Mu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ap(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Y0(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var J0=`#ifdef USE_ALPHAHASH
  if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
  diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
  uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
  diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
  if ( diffuseColor.a == 0.0 ) discard;
  #else
  if ( diffuseColor.a < alphaTest ) discard;
  #endif
#endif`,tg=`#ifdef USE_ALPHATEST
  uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
  uniform sampler2D aoMap;
  uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
  vec4 getBatchingColor( const in float i ) {
    int size = textureSize( batchingColorTexture, 0 ).x;
    int j = int( i );
    int x = j % size;
    int y = j / size;
    return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
  }
#endif`,rg=`#ifdef USE_BATCHING
  mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
  vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
  vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
  varying vec3 vClipPosition;
  uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
  varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
  vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
  diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
  varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
  varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
  vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
  vColor *= color;
#elif defined( USE_COLOR )
  vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
  vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
  vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
  return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
  return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
  uniform sampler2D displacementMap;
  uniform float displacementScale;
  uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
  transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
  vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
  #ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
    emissiveColor = sRGBTransferEOTF( emissiveColor );
  #endif
  totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
  uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
  return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
  return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
  return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
  #ifdef ENV_WORLDPOS
    vec3 cameraToFrag;
    if ( isOrthographic ) {
      cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
    } else {
      cameraToFrag = normalize( vWorldPosition - cameraPosition );
    }
    vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
    #ifdef ENVMAP_MODE_REFLECTION
      vec3 reflectVec = reflect( cameraToFrag, worldNormal );
    #else
      vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
    #endif
  #else
    vec3 reflectVec = vReflect;
  #endif
  #ifdef ENVMAP_TYPE_CUBE
    vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
    #ifdef ENVMAP_BLENDING_MULTIPLY
      outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
    #elif defined( ENVMAP_BLENDING_MIX )
      outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
    #elif defined( ENVMAP_BLENDING_ADD )
      outgoingLight += envColor.xyz * specularStrength * reflectivity;
    #endif
  #endif
#endif`,Rg=`#ifdef USE_ENVMAP
  uniform float envMapIntensity;
  uniform mat3 envMapRotation;
  uniform samplerCube envMap;
  #ifdef ENVMAP_TYPE_PMREM
    float roughnessToMip( const in float roughness ) {
      float r = clamp( roughness, 0.0, 1.0 );
      return ENVMAP_MAX_LOD * r * ( 2.0 - r );
    }
  #endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
  #if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
    #define ENV_WORLDPOS
  #endif
  #ifdef ENV_WORLDPOS

    varying vec3 vWorldPosition;
  #else
    varying vec3 vReflect;
    uniform float refractionRatio;
  #endif
#endif`,Ig=`#ifdef USE_ENVMAP
  #ifdef ENV_WORLDPOS
    vWorldPosition = worldPosition.xyz;
  #else
    vec3 cameraToVertex;
    if ( isOrthographic ) {
      cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
    } else {
      cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
    }
    vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
    #ifdef ENVMAP_MODE_REFLECTION
      vReflect = reflect( cameraToVertex, worldNormal );
    #else
      vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
    #endif
  #endif
#endif`,Lg=`#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
  varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
  #endif
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,Ug=`#ifdef USE_LIGHTMAP
  uniform sampler2D lightMap;
  uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
  vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
  struct SunLight {
    vec3 direction;
    vec3 color;
  };
  uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
  void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
    light.color = sunLight.color;
    light.direction = sunLight.direction;
    light.visible = true;
  }
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ENVMAP
  vec3 getIBLIrradiance( const in vec3 normal ) {
    #ifdef ENVMAP_TYPE_PMREM
      vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
      vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
      return PI * envMapColor.rgb * envMapIntensity;
    #else
      return vec3( 0.0 );
    #endif
  }
  vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
    #ifdef ENVMAP_TYPE_PMREM
      vec3 reflectVec = reflect( - viewDir, normal );
      reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
      reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
      vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
      return envMapColor.rgb * envMapIntensity;
    #else
      return vec3( 0.0 );
    #endif
  }
  #ifdef USE_RETROREFLECTION
    vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
      #ifdef ENVMAP_TYPE_PMREM
        vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
        retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
        vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
        return envMapColor.rgb * envMapIntensity;
      #else
        return vec3( 0.0 );
      #endif
    }
  #endif
  #ifdef USE_ANISOTROPY
    vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
      #ifdef ENVMAP_TYPE_PMREM
        vec3 bentNormal = cross( bitangent, viewDir );
        bentNormal = normalize( cross( bentNormal, bitangent ) );
        bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
        return getIBLRadiance( viewDir, bentNormal, roughness );
      #else
        return vec3( 0.0 );
      #endif
    }
    #ifdef USE_RETROREFLECTION
      vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
        #ifdef ENVMAP_TYPE_PMREM
          vec3 bentNormal = cross( bitangent, viewDir );
          bentNormal = normalize( cross( bentNormal, bitangent ) );
          bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
          return getIBLRetroRadiance( viewDir, bentNormal, roughness );
        #else
          return vec3( 0.0 );
        #endif
      }
    #endif
  #endif
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
  float diffuseRoughnessFactor = diffuseRoughness;
  #ifdef USE_DIFFUSE_ROUGHNESSMAP
    diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
  #endif
  material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
  material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
  material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
  material.specularColor = vec3( 0.04 );
  material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
  material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
  material.clearcoatRoughness += geometryRoughness;
  material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
  material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
  material.retroreflectivity = retroreflectivity;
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
  material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,jg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
  vec3 diffuseColor;
  vec3 diffuseContribution;
  vec3 specularColor;
  vec3 specularColorBlended;
  float roughness;
  float metalness;
  float specularF90;
  float dispersion;
  vec2 dfg;
  vec3 multiScatteringCompensation;
  #ifdef USE_DIFFUSE_ROUGHNESS
    float diffuseRoughness;
  #endif
  #ifdef USE_RETROREFLECTION
    float retroreflectivity;
  #endif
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
    vec3 iridescenceF0Dielectric;
    vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
  const float EON_EPSILON = 1e-7;
  float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
    float muComp = 1.0 - mu;
    float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
    return A * ( 1.0 + roughness * gOverPi );
  }
  vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
    vec3 rho = saturate( diffuseColor );
    if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
    float dotNL = saturate( dot( normal, lightDir ) );
    float dotNV = saturate( dot( normal, viewDir ) );
    float s = dot( lightDir, viewDir ) - dotNL * dotNV;
    float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
    float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
    vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
    float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
    float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
    float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
    vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
    vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
      * max( EON_EPSILON, 1.0 - albedoV )
      * max( EON_EPSILON, 1.0 - albedoL )
      / max( EON_EPSILON, 1.0 - averageAlbedo );
    return singleScatter + multiScatter;
  }
  vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
    vec3 rho = saturate( diffuseColor );
    if ( roughness <= EON_EPSILON ) return rho;
    float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
    float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
    float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
    vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
    return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
  }
#endif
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
    return 0.5 / max( gv + gl, EPSILON );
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
    float roughness = max( material.clearcoatRoughness, 0.045 );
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
  vec3 f0 = material.specularColorBlended;
  float f90 = material.specularF90;
  float roughness = max( material.roughness, 0.045 );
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
    float alphaT = max( material.alphaT, alpha );
    float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
    float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
  mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
  float rInv = 1.0 / ( roughness + 0.1 );
  float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
  float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
  float DG = exp( a * dotNV + b );
  return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
  float dotNV = saturate( dot( normal, viewDir ) );
  vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
  return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
    vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
    reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
    reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
    #ifdef USE_CLEARCOAT
      vec3 Ncc = geometryClearcoatNormal;
      vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
      vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
      vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
      mat3 mInvClearcoat = mat3(
        vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
        vec3(             0, 1,             0 ),
        vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
      );
      vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
      clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
    #endif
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

     float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
     float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );

     float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );

     irradiance *= sheenEnergyComp;

   #endif
  vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
  #ifdef USE_RETROREFLECTION
    vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
    vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
    specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
  #endif
  reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
  vec3 halfDir = normalize( directLight.direction + geometryViewDir );
  float dotVH = saturate( dot( geometryViewDir, halfDir ) );
  vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
  #ifdef USE_RETROREFLECTION
    vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
    float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
    vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
    F = mix( F, retroF, saturate( material.retroreflectivity ) );
  #endif
  #ifdef USE_DIFFUSE_ROUGHNESS
    vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
  #else
    vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
  #endif
  reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  vec3 singleScattering = vec3( 0.0 );
  vec3 multiScattering = vec3( 0.0 );
  #ifdef USE_IRIDESCENCE
    computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
  #else
    computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
  #endif
  #ifdef USE_DIFFUSE_ROUGHNESS
    float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
    vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
    vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
  #else
    vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
  #endif
  #ifdef USE_SHEEN
    float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
    sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
    float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
    diffuse *= sheenEnergyComp;
  #endif
  reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
  #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
  #endif
  #ifdef USE_SHEEN
    sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
   #endif
  vec3 singleScatteringDielectric = vec3( 0.0 );
  vec3 multiScatteringDielectric = vec3( 0.0 );
  vec3 singleScatteringMetallic = vec3( 0.0 );
  vec3 multiScatteringMetallic = vec3( 0.0 );
  #ifdef USE_IRIDESCENCE
    computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
    computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
  #else
    computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
    computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
  #endif
  vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
  vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
  vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
  #ifdef USE_DIFFUSE_ROUGHNESS
    float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
    vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
  #else
    vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
  #endif
  vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
  vec3 indirectSpecular = radiance * singleScattering;
  indirectSpecular += multiScattering * cosineWeightedIrradiance;
  vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
  #ifdef USE_SHEEN
    float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
    float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
    indirectSpecular *= sheenEnergyComp;
    indirectDiffuse *= sheenEnergyComp;
  #endif
  reflectedLight.indirectSpecular += indirectSpecular;
  reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
  return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Kg=`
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
    vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
    vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
    material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
    material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
    material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
  }
#endif
#ifdef STANDARD
  float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
  material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
  #if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
    float EssMs = material.dfg.x + material.dfg.y;
    material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
  #endif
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
    #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
  SunLight sunLight;
  #if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
  SunLightShadow sunLightShadow;
  #endif
  #pragma unroll_loop_start
  for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
    sunLight = sunLights[ i ];
    getSunLightInfo( sunLight, directLight );
    #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
    sunLightShadow = sunLightShadows[ i ];
    directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
  #if NUM_LIGHT_PROBE_GRIDS > 0
    vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
    vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
    int probeGrid = - 1;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
      if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
    }
    #pragma unroll_loop_end
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
      if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
    }
    #pragma unroll_loop_end
  #endif
#endif
#if defined( RE_IndirectSpecular )
  vec3 radiance = vec3( 0.0 );
  vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
  #ifdef USE_LIGHTMAP
    vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
    vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
    irradiance += lightMapIrradiance;
  #endif
  #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
    #if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
      iblIrradiance += getIBLIrradiance( geometryNormal );
    #endif
  #endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  #ifdef USE_ANISOTROPY
    vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
  #else
    vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
  #endif
  #ifdef USE_RETROREFLECTION
    #ifdef USE_ANISOTROPY
      vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
    #else
      vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
    #endif
    iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
  #endif
  radiance += iblRadiance;
  #ifdef USE_CLEARCOAT
    clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
  #endif
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
  #if defined( LAMBERT ) || defined( PHONG )
    irradiance += iblIrradiance;
  #endif
  RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
  RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
  vec3 spacing = ( probesMax - probesMin ) / probesResolution;
  vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
  vec3 margin = spacing * 0.01;
  return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
  vec3 res = probesResolution;
  vec3 gridRange = probesMax - probesMin;
  vec3 probeSpacing = gridRange / res;
  vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
  vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
  float nz          = res.z;
  float paddedSlices = nz + 2.0;
  float atlasDepth  = 7.0 * paddedSlices;
  float uvZBase     = uvw.z * nz + 1.0;
  vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
  vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
  vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
  vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
  vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
  vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
  vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
  vec3 c0 = s0.xyz;
  vec3 c1 = vec3( s0.w, s1.xy );
  vec3 c2 = vec3( s1.zw, s2.x );
  vec3 c3 = s2.yzw;
  vec3 c4 = s3.xyz;
  vec3 c5 = vec3( s3.w, s4.xy );
  vec3 c6 = vec3( s4.zw, s5.x );
  vec3 c7 = s5.yzw;
  vec3 c8 = s6.xyz;
  float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
  vec3 result = c0 * 0.886227;
  result += c1 * 2.0 * 0.511664 * y;
  result += c2 * 2.0 * 0.511664 * z;
  result += c3 * 2.0 * 0.511664 * x;
  result += c4 * 2.0 * 0.429043 * x * y;
  result += c5 * 2.0 * 0.429043 * y * z;
  result += c6 * ( 0.743125 * z * z - 0.247708 );
  result += c7 * 2.0 * 0.429043 * x * z;
  result += c8 * 0.429043 * ( x * x - y * y );
  return max( result, vec3( 0.0 ) );
}
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  uniform float logDepthBufFC;
  varying float vFragDepth;
  varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
  varying float vFragDepth;
  varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
  vFragDepth = 1.0 + gl_Position.w;
  vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
  vec4 sampledDiffuseColor = texture2D( map, vMapUv );
  #ifdef DECODE_VIDEO_TEXTURE
    sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
  #endif
  diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
  uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
  vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
  metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
  uniform sampler2D metalnessMap;
#endif`,c1=`#ifdef USE_INSTANCING_MORPH
  float morphTargetInfluences[ MORPHTARGETS_COUNT ];
  float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
  for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
    morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
  }
#endif`,l1=`#if defined( USE_MORPHCOLORS )
  #if defined( USE_COLOR_ALPHA )
    vColor *= morphTargetBaseInfluence;
  #elif defined( USE_COLOR )
    vColor.rgb *= morphTargetBaseInfluence;
  #endif
  for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
    #if defined( USE_COLOR_ALPHA )
      if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
    #elif defined( USE_COLOR )
      if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
    #endif
  }
#endif`,u1=`#ifdef USE_MORPHNORMALS
  objectNormal *= morphTargetBaseInfluence;
  for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
    if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
  }
#endif`,h1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
  transformed *= morphTargetBaseInfluence;
  for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
    if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
  }
#endif`,f1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
  #ifdef DOUBLE_SIDED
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
  #ifdef DOUBLE_SIDED
    tbn2[0] *= faceDirection;
    tbn2[1] *= faceDirection;
  #endif
#endif
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
  #if defined( USE_PACKED_NORMALMAP )
    mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
  #endif
  mapN.xy *= normalScale;
  normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
  normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,m1=`#ifndef FLAT_SHADED
  varying vec3 vNormal;
  #ifdef USE_TANGENT
    varying vec3 vTangent;
    varying vec3 vBitangent;
  #endif
#endif`,g1=`#ifndef FLAT_SHADED
  varying vec3 vNormal;
  #ifdef USE_TANGENT
    varying vec3 vTangent;
    varying vec3 vBitangent;
  #endif
#endif`,b1=`#ifndef FLAT_SHADED
  vNormal = normalize( transformedNormal );
  #ifdef USE_TANGENT
    vTangent = normalize( transformedTangent );
    vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
    #ifdef FLIP_SIDED
      vBitangent = - vBitangent;
    #endif
  #endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
  vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
  vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
  clearcoatMapN.xy *= clearcoatNormalScale;
  clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
  uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
  uniform sampler2D clearcoatNormalMap;
  uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
  uniform sampler2D clearcoatRoughnessMap;
#endif`,S1=`#ifdef USE_IRIDESCENCEMAP
  uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
  uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
  #ifdef USE_REVERSED_DEPTH_BUFFER

    return depth * ( far - near ) - far;
  #else
    return depth * ( near - far ) - near;
  #endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
  return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {

  #ifdef USE_REVERSED_DEPTH_BUFFER
    return ( near * far ) / ( ( near - far ) * depth - near );
  #else
    return ( near * far ) / ( ( far - near ) * depth - far );
  #endif
}`,A1=`#ifdef PREMULTIPLIED_ALPHA
  gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
  mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E1=`#ifdef DITHERING
  gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
  vec3 dithering( vec3 color ) {
    float grid_position = rand( gl_FragCoord.xy );
    vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
    dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
    return color + dither_shift_RGB;
  }
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
  vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
  roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
  uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
  varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
  uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
  #if NUM_SUN_LIGHT_SHADOWS > 0
    #define SUN_LIGHT_CASCADES 2
    #if defined( SHADOWMAP_TYPE_PCF )
      uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
    #else
      uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
    #endif
    uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
    uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
    varying vec4 vSunShadowWorldPosition;
    varying vec3 vSunShadowWorldNormal;
    struct SunLightShadow {
      float shadowIntensity;
      float shadowBias;
      float shadowNormalBias;
      float shadowRadius;
      vec2 shadowMapSize;
    };
    uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
  #endif
  #if NUM_DIR_LIGHT_SHADOWS > 0
    #if defined( SHADOWMAP_TYPE_PCF )
      uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
    #else
      uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
    #endif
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
    #if defined( SHADOWMAP_TYPE_PCF )
      uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
    #else
      uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
    #endif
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
    #if defined( SHADOWMAP_TYPE_PCF )
      uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
    #elif defined( SHADOWMAP_TYPE_BASIC )
      uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
    #endif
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
  #if defined( SHADOWMAP_TYPE_PCF )
    float interleavedGradientNoise( vec2 position ) {
      return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
    }
    vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
      const float goldenAngle = 2.399963229728653;
      float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
      float theta = float( sampleIndex ) * goldenAngle + phi;
      return vec2( cos( theta ), sin( theta ) ) * r;
    }
  #endif
  #if defined( SHADOWMAP_TYPE_PCF )
    float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
      float shadow = 1.0;
      shadowCoord.xyz /= shadowCoord.w;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        shadowCoord.z -= shadowBias;
      #else
        shadowCoord.z += shadowBias;
      #endif
      bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
      bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
      if ( frustumTest ) {
        vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
        vec2 radius = shadowRadius * texelSize;
        float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
        shadow = (
          texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
          texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
          texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
          texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
          texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
        ) * 0.2;
      }
      return mix( 1.0, shadow, shadowIntensity );
    }
  #elif defined( SHADOWMAP_TYPE_VSM )
    float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
      float shadow = 1.0;
      shadowCoord.xyz /= shadowCoord.w;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        shadowCoord.z -= shadowBias;
      #else
        shadowCoord.z += shadowBias;
      #endif
      bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
      bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
      if ( frustumTest ) {
        vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
        float mean = distribution.x;
        float variance = distribution.y * distribution.y;
        #ifdef USE_REVERSED_DEPTH_BUFFER
          float hard_shadow = step( mean, shadowCoord.z );
        #else
          float hard_shadow = step( shadowCoord.z, mean );
        #endif

        if ( hard_shadow == 1.0 ) {
          shadow = 1.0;
        } else {
          variance = max( variance, 0.0000001 );
          float d = shadowCoord.z - mean;
          float p_max = variance / ( variance + d * d );
          p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
          shadow = max( hard_shadow, p_max );
        }
      }
      return mix( 1.0, shadow, shadowIntensity );
    }
  #else
    float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
      float shadow = 1.0;
      shadowCoord.xyz /= shadowCoord.w;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        shadowCoord.z -= shadowBias;
      #else
        shadowCoord.z += shadowBias;
      #endif
      bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
      bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
      if ( frustumTest ) {
        float depth = texture2D( shadowMap, shadowCoord.xy ).r;
        #ifdef USE_REVERSED_DEPTH_BUFFER
          shadow = step( depth, shadowCoord.z );
        #else
          shadow = step( shadowCoord.z, depth );
        #endif
      }
      return mix( 1.0, shadow, shadowIntensity );
    }
  #endif
  #if NUM_SUN_LIGHT_SHADOWS > 0
    float getSunShadow(
      #if defined( SHADOWMAP_TYPE_PCF )
        sampler2DShadow shadowMap,
      #else
        sampler2D shadowMap,
      #endif
      SunLightShadow sunLightShadow,
      int shadowIndex
    ) {
      vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
      float viewDepth = vSunShadowWorldPosition.w;
      int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
      float shadow = 1.0;
      for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
        vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
        if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
          float cascadeShadow = getShadow(
            shadowMap,
            sunLightShadow.shadowMapSize,
            sunLightShadow.shadowIntensity,
            sunLightShadow.shadowBias,
            sunLightShadow.shadowRadius,
            sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
          );
          shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
        }
      }
      return shadow;
    }
  #endif
  #if NUM_POINT_LIGHT_SHADOWS > 0
  #if defined( SHADOWMAP_TYPE_PCF )
  float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
    float shadow = 1.0;
    vec3 lightToPosition = shadowCoord.xyz;
    vec3 bd3D = normalize( lightToPosition );
    vec3 absVec = abs( lightToPosition );
    float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
    if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
      float lightDistance = length( lightToPosition );
      float depthRange = shadowCameraFar - shadowCameraNear;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        float depthA = - shadowCameraNear / depthRange - shadowBias;
        float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
      #else
        float depthA = shadowCameraFar / depthRange + shadowBias;
        float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
      #endif
      float texelSize = shadowRadius / shadowMapSize.x;
      vec3 absDir = abs( bd3D );
      vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
      tangent = normalize( cross( bd3D, tangent ) );
      vec3 bitangent = cross( bd3D, tangent );
      float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
      shadow = 0.0;
      for ( int i = 0; i < 5; i ++ ) {
        vec2 offset = vogelDiskSample( i, 5, phi );
        vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
        vec3 absDirection = abs( direction );
        float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
        shadow += texture( shadowMap, vec4( direction, dp ) );
      }
      shadow *= 0.2;
    }
    return mix( 1.0, shadow, shadowIntensity );
  }
  #elif defined( SHADOWMAP_TYPE_BASIC )
  float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
    float shadow = 1.0;
    vec3 lightToPosition = shadowCoord.xyz;
    vec3 absVec = abs( lightToPosition );
    float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
    if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
      float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
      dp += shadowBias;
      vec3 bd3D = normalize( lightToPosition );
      float depth = textureCube( shadowMap, bd3D ).r;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        depth = 1.0 - depth;
      #endif
      shadow = step( dp, depth );
    }
    return mix( 1.0, shadow, shadowIntensity );
  }
  #endif
  #endif
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
  uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
  varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
  #if NUM_SUN_LIGHT_SHADOWS > 0
    varying vec4 vSunShadowWorldPosition;
    varying vec3 vSunShadowWorldNormal;
  #endif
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
#endif`,D1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
  #ifdef HAS_NORMAL
    vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
  #else
    vec3 shadowWorldNormal = vec3( 0.0 );
  #endif
  vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
  #if NUM_SUN_LIGHT_SHADOWS > 0
    vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
    vSunShadowWorldNormal = shadowWorldNormal;
  #endif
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
#endif`,N1=`float getShadowMask() {
  float shadow = 1.0;
  #ifdef USE_SHADOWMAP
  #if NUM_SUN_LIGHT_SHADOWS > 0
  SunLightShadow sunLight;
  #pragma unroll_loop_start
  for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
    sunLight = sunLightShadows[ i ];
    shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
  }
  #pragma unroll_loop_end
  #endif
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
  #if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,F1=`#ifdef USE_SKINNING
  mat4 boneMatX = getBoneMatrix( skinIndex.x );
  mat4 boneMatY = getBoneMatrix( skinIndex.y );
  mat4 boneMatZ = getBoneMatrix( skinIndex.z );
  mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,U1=`#ifdef USE_SKINNING
  vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
  vec4 skinned = vec4( 0.0 );
  skinned += boneMatX * skinVertex * skinWeight.x;
  skinned += boneMatY * skinVertex * skinWeight.y;
  skinned += boneMatZ * skinVertex * skinWeight.z;
  skinned += boneMatW * skinVertex * skinWeight.w;
  transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,B1=`float specularStrength;
#ifdef USE_SPECULARMAP
  vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
  specularStrength = texelSpecular.r;
#else
  specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
  uniform sampler2D specularMap;
#endif`,G1=`#if defined( TONE_MAPPING )
  gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
  vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
  vec4 transmitted = getIBLVolumeRefraction(
    n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
    pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
    material.attenuationColor, material.attenuationDistance );
  material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
  totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
  varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
  uniform mat3 diffuseRoughnessMapTransform;
  varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
  vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,K1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
  vec4 worldPosition = vec4( transformed, 1.0 );
  #ifdef USE_BATCHING
    worldPosition = batchingMatrix * worldPosition;
  #endif
  #ifdef USE_INSTANCING
    worldPosition = instanceMatrix * worldPosition;
  #endif
  worldPosition = modelMatrix * worldPosition;
#endif`,Y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
  vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
  gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
  vWorldDirection = transformDirection( position, modelMatrix );
  #include <begin_vertex>
  #include <project_vertex>
  gl_Position.z = gl_Position.w;
}`,$1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
  #ifdef ENVMAP_TYPE_PMREM
    vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
  #else
    vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
  #endif
  texColor.rgb *= backgroundIntensity;
  gl_FragColor = texColor;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
  vWorldDirection = transformDirection( position, modelMatrix );
  #include <begin_vertex>
  #include <project_vertex>
  gl_Position.z = gl_Position.w;
}`,eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
  vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
  gl_FragColor = texColor;
  gl_FragColor.a *= opacity;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,tb=`#include <common>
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
}`,nb=`#if DEPTH_PACKING == 3200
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
  #ifdef USE_REVERSED_DEPTH_BUFFER
    float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
  #else
    float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
  #endif
  #if DEPTH_PACKING == 3200
    gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
  #elif DEPTH_PACKING == 3201
    gl_FragColor = packDepthToRGBA( fragCoordZ );
  #elif DEPTH_PACKING == 3202
    gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
  #elif DEPTH_PACKING == 3203
    gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
  #endif
}`,ib=`#define DISTANCE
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
}`,sb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
  vec4 diffuseColor = vec4( 1.0 );
  #include <clipping_planes_fragment>
  #include <map_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <alphahash_fragment>
  float dist = length( vWorldPosition - referencePosition );
  dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
  dist = saturate( dist );
  gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
  vWorldDirection = transformDirection( position, modelMatrix );
  #include <begin_vertex>
  #include <project_vertex>
}`,ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
  vec3 direction = normalize( vWorldDirection );
  vec2 sampleUV = equirectUv( direction );
  gl_FragColor = texture2D( tEquirect, sampleUV );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ob=`uniform float scale;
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
}`,cb=`uniform vec3 diffuse;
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
}`,lb=`#include <common>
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
}`,ub=`uniform vec3 diffuse;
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
}`,hb=`#define LAMBERT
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
}`,db=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,fb=`#define MATCAP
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
}`,pb=`#define MATCAP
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
}`,mb=`#define NORMAL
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
}`,gb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
  varying vec3 vViewPosition;
#endif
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
  gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
  #ifdef OPAQUE
    gl_FragColor.a = 1.0;
  #endif
}`,bb=`#define PHONG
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
}`,xb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,_b=`#define STANDARD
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
}`,vb=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
  uniform float diffuseRoughness;
  #ifdef USE_DIFFUSE_ROUGHNESSMAP
    uniform sampler2D diffuseRoughnessMap;
  #endif
#endif
#ifdef USE_DISPERSION
  uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
  uniform float retroreflectivity;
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

    outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;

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
}`,yb=`#define TOON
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
}`,Sb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Mb=`uniform float size;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Tb=`uniform vec3 color;
uniform float opacity;
#include <common>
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
  #include <premultiplied_alpha_fragment>
}`,Eb=`uniform float rotation;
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
}`,Rb=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:J0,alphahash_pars_fragment:Z0,alphamap_fragment:$0,alphamap_pars_fragment:Q0,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:ag,beginnormal_vertex:og,bsdfs:cg,iridescence_fragment:lg,bumpmap_pars_fragment:ug,clipping_planes_fragment:hg,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:fg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:bg,color_vertex:xg,common:_g,defaultnormal_vertex:vg,displacementmap_pars_vertex:yg,displacementmap_vertex:Sg,emissivemap_fragment:Mg,emissivemap_pars_fragment:wg,colorspace_fragment:Ag,colorspace_pars_fragment:Tg,envmap_fragment:Eg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Gg,envmap_vertex:Ig,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ng,fog_pars_fragment:Fg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Ug,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Bg,lights_pars_begin:zg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Wg,lights_phong_pars_fragment:qg,lights_physical_fragment:Xg,lights_physical_pars_fragment:jg,lights_fragment_begin:Kg,lights_fragment_maps:Yg,lights_fragment_end:Jg,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:t1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:o1,morphinstance_vertex:c1,morphcolor_vertex:l1,morphnormal_vertex:u1,morphtarget_pars_vertex:h1,morphtarget_vertex:d1,normal_fragment_begin:f1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:b1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:S1,opaque_fragment:M1,packing:w1,premultiplied_alpha_fragment:A1,project_vertex:T1,dithering_fragment:E1,dithering_pars_fragment:R1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:L1,shadowmap_vertex:D1,shadowmask_pars_fragment:N1,skinbase_vertex:F1,skinning_pars_vertex:O1,skinning_vertex:U1,skinnormal_vertex:k1,specularmap_fragment:B1,specularmap_pars_fragment:z1,tonemapping_fragment:G1,tonemapping_pars_fragment:V1,transmission_fragment:H1,transmission_pars_fragment:W1,uv_pars_fragment:q1,uv_pars_vertex:X1,uv_vertex:j1,worldpos_vertex:K1,background_vert:Y1,background_frag:J1,backgroundCube_vert:Z1,backgroundCube_frag:$1,cube_vert:Q1,cube_frag:eb,depth_vert:tb,depth_frag:nb,distance_vert:ib,distance_frag:sb,equirect_vert:rb,equirect_frag:ab,linedashed_vert:ob,linedashed_frag:cb,meshbasic_vert:lb,meshbasic_frag:ub,meshlambert_vert:hb,meshlambert_frag:db,meshmatcap_vert:fb,meshmatcap_frag:pb,meshnormal_vert:mb,meshnormal_frag:gb,meshphong_vert:bb,meshphong_frag:xb,meshphysical_vert:_b,meshphysical_frag:vb,meshtoon_vert:yb,meshtoon_frag:Sb,points_vert:Mb,points_frag:wb,shadow_vert:Ab,shadow_frag:Tb,sprite_vert:Eb,sprite_frag:Rb},Oe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Pi={basic:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:An([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:An([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ze(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:An([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:An([Oe.points,Oe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:An([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:An([Oe.common,Oe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:An([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:An([Oe.sprite,Oe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:An([Oe.common,Oe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:An([Oe.lights,Oe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Pi.physical={uniforms:An([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var el={r:0,b:0,g:0},Cb=new st,op=new ot;op.set(-1,0,0,0,1,0,0,0,1);function Pb(i,e,t,n,s,r){let a=new ze(0),o=s===!0?0:1,c,l,u=null,h=0,d=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let _=v.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(v){let y=!1,_=f(v);_===null?p(a,o):_&&_.isColor&&(p(_,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let _=f(y);_&&_.isCubeTexture?(l===void 0&&(l=new tn(new Or(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Zs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(op),l.material.toneMapped=bt.getTransfer(_.colorSpace)!==Lt,(u!==_||h!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new tn(new Fa(2,2),new pn({name:"BackgroundMaterial",uniforms:Zs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=bt.getTransfer(_.colorSpace)!==Lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(el,Uu(i)),t.buffers.color.setClear(el.r,el.g,el.b,y,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:x,dispose:m}}function Ib(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,F,W,R,V){let G=!1,k=h(L,R,W,F);r!==k&&(r=k,l(r.object)),G=f(L,R,W,V),G&&g(L,R,W,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(L,F,W,R),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,F,W,R){let V=R.wireframe===!0,G=n[F.id];G===void 0&&(G={},n[F.id]=G);let k=L.isInstancedMesh===!0?L.id:0,le=G[k];le===void 0&&(le={},G[k]=le);let J=le[W.id];J===void 0&&(J={},le[W.id]=J);let ie=J[V];return ie===void 0&&(ie=d(c()),J[V]=ie),ie}function d(L){let F=[],W=[],R=[];for(let V=0;V<t;V++)F[V]=0,W[V]=0,R[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,F,W,R){let V=r.attributes,G=F.attributes,k=0,le=W.getAttributes();for(let J in le)if(le[J].location>=0){let ue=V[J],Te=G[J];if(Te===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Te=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Te=L.instanceColor)),ue===void 0||ue.attribute!==Te||Te&&ue.data!==Te.data)return!0;k++}return r.attributesNum!==k||r.index!==R}function g(L,F,W,R){let V={},G=F.attributes,k=0,le=W.getAttributes();for(let J in le)if(le[J].location>=0){let ue=G[J];ue===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor));let Te={};Te.attribute=ue,ue&&ue.data&&(Te.data=ue.data),V[J]=Te,k++}r.attributes=V,r.attributesNum=k,r.index=R}function x(){let L=r.newAttributes;for(let F=0,W=L.length;F<W;F++)L[F]=0}function p(L){m(L,0)}function m(L,F){let W=r.newAttributes,R=r.enabledAttributes,V=r.attributeDivisors;W[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),V[L]!==F&&(i.vertexAttribDivisor(L,F),V[L]=F)}function v(){let L=r.newAttributes,F=r.enabledAttributes;for(let W=0,R=F.length;W<R;W++)F[W]!==L[W]&&(i.disableVertexAttribArray(W),F[W]=0)}function y(L,F,W,R,V,G,k){k===!0?i.vertexAttribIPointer(L,F,W,V,G):i.vertexAttribPointer(L,F,W,R,V,G)}function _(L,F,W,R){x();let V=R.attributes,G=W.getAttributes(),k=F.defaultAttributeValues;for(let le in G){let J=G[le];if(J.location>=0){let ie=V[le];if(ie===void 0&&(le==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),le==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor)),ie!==void 0){let ue=ie.normalized,Te=ie.itemSize,_e=e.get(ie);if(_e===void 0)continue;let H=_e.buffer,he=_e.type,fe=_e.bytesPerElement,Me=he===i.INT||he===i.UNSIGNED_INT||ie.gpuType===dc;if(ie.isInterleavedBufferAttribute){let B=ie.data,oe=B.isInterleavedBuffer===!0?B.stride:B.itemSize,pe=ie.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let be=0;be<J.locationSize;be++)m(J.location+be,B.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let be=0;be<J.locationSize;be++)p(J.location+be);i.bindBuffer(i.ARRAY_BUFFER,H);for(let be=0;be<J.locationSize;be++)y(J.location+be,Te/J.locationSize,he,ue,oe*fe,(pe+Te/J.locationSize*be)*fe,Me)}else{if(ie.isInstancedBufferAttribute){for(let B=0;B<J.locationSize;B++)m(J.location+B,ie.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let B=0;B<J.locationSize;B++)p(J.location+B);i.bindBuffer(i.ARRAY_BUFFER,H);for(let B=0;B<J.locationSize;B++)y(J.location+B,Te/J.locationSize,he,ue,Te*fe,Te/J.locationSize*B*fe,Me)}}else if(k!==void 0){let ue=k[le];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(J.location,ue);break;case 3:i.vertexAttrib3fv(J.location,ue);break;case 4:i.vertexAttrib4fv(J.location,ue);break;default:i.vertexAttrib1fv(J.location,ue)}}}}v()}function M(){I();for(let L in n){let F=n[L];for(let W in F){let R=F[W];for(let V in R){let G=R[V];for(let k in G)u(G[k].object),delete G[k];delete R[V]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let W in F){let R=F[W];for(let V in R){let G=R[V];for(let k in G)u(G[k].object),delete G[k];delete R[V]}}delete n[L.id]}function b(L){for(let F in n){let W=n[F];for(let R in W){let V=W[R];if(V[L.id]===void 0)continue;let G=V[L.id];for(let k in G)u(G[k].object),delete G[k];delete V[L.id]}}}function w(L){for(let F in n){let W=n[F],R=L.isInstancedMesh===!0?L.id:0,V=W[R];if(V!==void 0){for(let G in V){let k=V[G];for(let le in k)u(k[le].object),delete k[le];delete V[G]}delete W[R],Object.keys(W).length===0&&delete n[F]}}}function I(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Lb(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Db(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==ti&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Bn&&b!==Kn&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ye("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:M,samples:S}}function Nb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new di,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let v=r?0:n,y=v*4,_=m.clippingState||null;c.value=_,_=u(g,d,y,f);for(let M=0;M!==y;++M)_[M]=t[M];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var eo=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new La(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
      `},s=new Or(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:qs});r.uniforms.tEquirect.value=t;let a=new tn(s,r),o=t.minFilter;return t.minFilter===kn&&(t.minFilter=kt),new Br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Bf=256,Fb=3,Ob=20,cp=256,lp=16,Ub=3,kb=new z,Bb=new ze,nl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new tn(new Or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=kb}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Bb));let p=new Br(n,s,u);return p.position.copy(o),p.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,Nu(e))}_fromTexture(e,t){e.mapping===Ks||e.mapping===Vr?this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zf(e,!1,!1),n=Math.log2(e)-Fb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ks||e.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zb(),this._integrationMaterial=Gb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ub)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(cp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function zf(i,e,t){return new eo(i,{minFilter:kn,generateMipmaps:e,type:gi,colorSpace:Cn,depthBuffer:t})}function to(i,e,t){return new pn({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:xn,blending:qs,depthTest:!1,depthWrite:!1})}function zb(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

    #define GGX_SAMPLES ${cp}u

    varying vec3 vWorldDirection;

    uniform samplerCube envMap;
    uniform float roughness;
    uniform float lodBias;

    #include <common>

    // Van der Corput radical inverse
    float radicalInverse_VdC( uint bits ) {

      bits = ( bits << 16u ) | ( bits >> 16u );
      bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
      bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
      bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
      bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
      return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

    }

    // Hammersley sequence
    vec2 hammersley( uint i, uint N ) {

      return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

    }

    void main() {

      vec3 N = normalize( vWorldDirection );

      // For very low roughness, just sample the environment directly
      if ( roughness < 0.001 ) {

        gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
        return;

      }

      float alpha = roughness * roughness;
      float alpha2 = alpha * alpha;

      // Tangent space basis for VNDF sampling
      vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
      vec3 tangent = normalize( cross( up, N ) );
      vec3 bitangent = cross( N, tangent );

      vec3 prefilteredColor = vec3( 0.0 );
      float totalWeight = 0.0;

      for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

        vec2 Xi = hammersley( i, GGX_SAMPLES );

        // With V = N, sample the reflected direction directly.
        float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
        float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

        if ( NdotL > 0.0 ) {

          float phi = 2.0 * PI * Xi.y;
          float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
          vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

          // Match the source mip to the sample's solid angle. The terms
          // independent of the sample are precomputed in lodBias.
          float d = alpha2 * invQ;
          float lod = max( log2( d ) + lodBias, 0.0 );

          // Weight by NdotL for the split-sum approximation
          prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
          totalWeight += NdotL;

        }

      }

      gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

    }
  `)}function Gb(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lp}},`

    varying vec3 vWorldDirection;

    uniform samplerCube envMap;
    uniform float roughness;
    uniform float sourceLod;
    uniform int sourceSize;

    void main() {

      vec3 N = normalize( vWorldDirection );

      float alpha = roughness * roughness;
      float alpha2 = alpha * alpha;

      float texelSize = 2.0 / float( sourceSize );

      vec3 prefilteredColor = vec3( 0.0 );
      float totalWeight = 0.0;

      // Pair opposite texels: only the one in N's hemisphere contributes.
      for ( int face = 0; face < 3; face ++ ) {

        for ( int y = 0; y < sourceSize; y ++ ) {

          for ( int x = 0; x < sourceSize; x ++ ) {

            vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
            vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

            float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
            float NdotL = dot( N, texelDirection );
            texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
            NdotL = abs( NdotL ) * invDistance;

            // With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
            // in the GGX distribution and texel solid angle cancel when normalized.
            float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
            float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

            prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
            totalWeight += weight;

          }

        }

      }

      gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

    }
  `)}function Vb(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

    #define SAMPLES ${Ob}
    #define GOLDEN_ANGLE 2.39996322973

    varying vec3 vWorldDirection;

    uniform samplerCube envMap;
    uniform float sigma;

    #include <common>

    void main() {

      vec3 outputDirection = normalize( vWorldDirection );

      vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
      vec3 tangent = normalize( cross( up, outputDirection ) );
      vec3 bitangent = cross( outputDirection, tangent );

      // Truncate the kernel at three standard deviations or at the antipode.
      float thetaMax = min( 3.0 * sigma, PI );
      float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

      vec3 accumColor = vec3( 0.0 );
      float accumWeight = 0.0;

      for ( int i = 0; i < SAMPLES; i ++ ) {

        // Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
        float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
        float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
        float phi = float( i ) * GOLDEN_ANGLE;

        vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
        vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

        // Correct the planar sample density to solid angle.
        float weight = sin( theta ) / theta;

        accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
        accumWeight += weight;

      }

      gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

    }
  `)}function Gf(){return to("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

    varying vec3 vWorldDirection;

    uniform sampler2D envMap;

    #include <common>

    void main() {

      // Average four subpixel samples to preserve small, bright features.
      vec3 direction = normalize( vWorldDirection );
      vec3 dx = dFdx( direction ) * 0.25;
      vec3 dy = dFdy( direction ) * 0.25;

      vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
      color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
      color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
      color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
      gl_FragColor = vec4( color * 0.25, 1.0 );

    }
  `)}function Vf(){return to("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

    varying vec3 vWorldDirection;

    uniform samplerCube envMap;
    uniform float flipEnvMap;

    void main() {

      gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

    }
  `)}function Hb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Hr||f===uc)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new eo(g.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Hr||f===uc,x=f===Ks||f===Vr;if(g||x){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new nl(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new nl(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===Hr?d.mapping=Ks:f===uc&&(d.mapping=Vr),d}function c(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Wb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function qb(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function h(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?Ra:Ea,_=new y(Math.ceil(v/3)*6,1),M=_.array;if(x!==null){let b=x.array;m=x.version;for(let w=0,I=0;w<v;w+=3){let P=b[w+0],L=b[w+1],F=b[w+2];M[I++]=P,M[I++]=L,M[I++]=L,M[I++]=F,M[I++]=F,M[I++]=P}}else{m=p.version;for(let b=0,w=0;b<v;b+=3){let I=b+0,P=b+1,L=b+2;M[w++]=I,M[w++]=P,M[w++]=P,M[w++]=L,M[w++]=L,M[w++]=I}}_.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function Xb(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function jb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Kb(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let I=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*M*4*h),b=new wa(S,_,M,h);b.type=Kn,b.needsUpdate=!0;let w=y*4;for(let P=0;P<h;P++){let L=p[P],F=m[P],W=v[P],R=_*M*4*P;for(let V=0;V<L.count;V++){let G=V*w;f===!0&&(s.fromBufferAttribute(L,V),S[R+G+0]=s.x,S[R+G+1]=s.y,S[R+G+2]=s.z,S[R+G+3]=0),g===!0&&(s.fromBufferAttribute(F,V),S[R+G+4]=s.x,S[R+G+5]=s.y,S[R+G+6]=s.z,S[R+G+7]=0),x===!0&&(s.fromBufferAttribute(W,V),S[R+G+8]=s.x,S[R+G+9]=s.y,S[R+G+10]=s.z,S[R+G+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:b,size:new pt(_,M)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yb(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Jb={[pu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[gu]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function Zb(i,e,t,n,s,r){let a=new jn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Vt;u.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let h=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
      precision highp float;

      uniform mat4 modelViewMatrix;
      uniform mat4 projectionMatrix;

      attribute vec3 position;
      attribute vec2 uv;

      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      }`,fragmentShader:`
      precision highp float;

      uniform sampler2D tDiffuse;

      varying vec2 vUv;

      #include <tonemapping_pars_fragment>
      #include <colorspace_pars_fragment>

      void main() {
        gl_FragColor = texture2D( tDiffuse, vUv );

        #ifdef LINEAR_TONE_MAPPING
          gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
        #elif defined( REINHARD_TONE_MAPPING )
          gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
        #elif defined( CINEON_TONE_MAPPING )
          gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
        #elif defined( ACES_FILMIC_TONE_MAPPING )
          gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
        #elif defined( AGX_TONE_MAPPING )
          gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
        #elif defined( NEUTRAL_TONE_MAPPING )
          gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
        #elif defined( CUSTOM_TONE_MAPPING )
          gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
        #endif

        #ifdef SRGB_TRANSFER
          gl_FragColor = sRGBTransferOETF( gl_FragColor );
        #endif
      }`,depthTest:!1,depthWrite:!1}),d=new tn(u,h),f=new Gs(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,y=[],_=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),c!==null&&c.setSize(M,S);for(let b=0;b<y.length;b++){let w=y[b];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let S=a.width,b=a.height;y.length>0&&o===null&&(o=new jn(S,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}),c=new jn(S,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(I=>I.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Xi(S,b),r===!0&&(l.format=Qi,l.type=Js)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let I=0;I<y.length;I++){let P=y[I];P.setSize&&P.setSize(S,b),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,S){if(p||M.toneMapping===Ei&&y.length===0)return!1;if(v=S,S!==null){let b=S.width,w=S.height;(a.width!==b||a.height!==w)&&this.setSize(b,w)}return _===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Ei,!0},this.hasRenderPass=function(){return _},this.end=function(M,S){M.toneMapping=m,p=!0;let b=a,w=o;for(let I=0;I<y.length;I++){let P=y[I];P.enabled!==!1&&(P.render(M,w,b,S),P.needsSwap!==!1&&(b=w,w=w===o?c:o))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,h.defines={},bt.getTransfer(g)===Lt&&(h.defines.SRGB_TRANSFER="");let I=Jb[x];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(v),M.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var up=new cn,hp=new Xi(1,1),dp=new Da(1),fp=new wa,pp=new Ko,mp=new La,Hf=[],Wf=[],qf=new Float32Array(16),Xf=new Float32Array(9),jf=new Float32Array(4);function Kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $b(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;jf.set(n),i.uniformMatrix2fv(this.addr,!1,jf),un(t,n)}}function ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),un(t,n)}}function sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;qf.set(n),i.uniformMatrix4fv(this.addr,!1,qf),un(t,n)}}function rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function rl(i){return i.version===0&&(i.compareFunction=Pu,i.needsUpdate=!0),i}function fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(hp):r=up,t.setTexture2D(e||r,s)}function px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pp,s)}function mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(dp):r=mp,t.setTextureCube(e||r,s)}function gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fp,s)}function bx(i){switch(i){case 5126:return $b;case 35664:return Qb;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return cx;case 5125:return lx;case 36294:return ux;case 36295:return hx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function xx(i,e){i.uniform1fv(this.addr,e)}function _x(i,e){let t=Kr(e,this.size,2);i.uniform2fv(this.addr,t)}function vx(i,e){let t=Kr(e,this.size,3);i.uniform3fv(this.addr,t)}function yx(i,e){let t=Kr(e,this.size,4);i.uniform4fv(this.addr,t)}function Sx(i,e){let t=Kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mx(i,e){let t=Kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wx(i,e){let t=Kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ax(i,e){i.uniform1iv(this.addr,e)}function Tx(i,e){i.uniform2iv(this.addr,e)}function Ex(i,e){i.uniform3iv(this.addr,e)}function Rx(i,e){i.uniform4iv(this.addr,e)}function Cx(i,e){i.uniform1uiv(this.addr,e)}function Px(i,e){i.uniform2uiv(this.addr,e)}function Ix(i,e){i.uniform3uiv(this.addr,e)}function Lx(i,e){i.uniform4uiv(this.addr,e)}function Dx(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rl(hp):a=up;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Nx(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pp,r[a])}function Fx(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rl(dp):a=mp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ox(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fp,r[a])}function Ux(i){switch(i){case 5126:return xx;case 35664:return _x;case 35665:return vx;case 35666:return yx;case 35674:return Sx;case 35675:return Mx;case 35676:return wx;case 5124:case 35670:return Ax;case 35667:case 35671:return Tx;case 35668:case 35672:return Ex;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}var Hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bx(t.type)}},Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ux(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function Kf(i,e){i.seq.push(e),i.map[e.id]=e}function kx(i,e,t){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),a=Gu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Kf(t,l===void 0?new Hu(o,i,e):new Wu(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new qu(o),Kf(t,h)),t=h}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);kx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bx=37297,zx=0;function Gx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Jf=new ot;function Vx(i){bt._getMatrix(Jf,bt.workingColorSpace,i);let e=`mat3( ${Jf.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Gx(i.getShaderSource(e),o)}else return r}function Hx(i,e){let t=Vx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wx={[pu]:"Linear",[mu]:"Reinhard",[gu]:"Cineon",[Wa]:"ACESFilmic",[xu]:"AgX",[_u]:"Neutral",[bu]:"Custom"};function qx(i,e){let t=Wx[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new z;function Xx(){bt.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function Kx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qa(i){return i!==""}function $f(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(i){return i.replace(Jx,Zx)}function Zx(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xu(t)}var $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace($x,Qx)}function Qx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(i){let e=`precision ${i.precision} float;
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
  `;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var e_={[Ha]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function t_(i){return e_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n_={[Vr]:"ENVMAP_MODE_REFRACTION"};function i_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s_={[fu]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function r_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s_[i.combine]||"ENVMAP_BLENDING_NONE"}function a_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=t_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=i_(t),h=r_(t),d=jx(t),f=Kx(r),g=s.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qa).join(`
`),p.length>0&&(p+=`
`)):(x=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),p=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?mt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Hx("linearToOutputTexel",t.outputColorSpace),Xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),a=Xu(a),a=$f(a,t),a=Qf(a,t),o=Xu(o),o=$f(o,t),o=Qf(o,t),a=ep(a),o=ep(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,y=m+p+o,_=Yf(s,s.VERTEX_SHADER,v),M=Yf(s,s.FRAGMENT_SHADER,y);s.attachShader(g,_),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(_)||"",W=s.getShaderInfoLog(M)||"",R=L.trim(),V=F.trim(),G=W.trim(),k=!0,le=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,M);else{let J=Zf(s,_,"vertex"),ie=Zf(s,M,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+J+`
`+ie)}else R!==""?Ye("WebGLProgram: Program Info Log:",R):(V===""||G==="")&&(le=!1);le&&(P.diagnostics={runnable:k,programLog:R,vertexShader:{log:V,prefix:x},fragmentShader:{log:G,prefix:p}})}s.deleteShader(_),s.deleteShader(M),b=new jr(s,g),w=Yx(s,g)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Bx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=M,this}var o_=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ku(e),t.set(e,n)),n}},Ku=class{constructor(e){this.id=o_++,this.code=e,this.usedTimes=0}};function c_(i){return i===gs||i===Ya||i===Ja}function l_(i,e,t,n,s,r){let a=new Pr,o=new ju,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,w,I,P,L,F){let W=P.fog,R=L.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,k=e.get(b.envMap||V,G),le=d[b.type],J=n.precision;b.precision!==null&&(J=n.getMaxPrecision(b.precision),J!==b.precision&&Ye("WebGLProgram.getParameters:",b.precision,"not supported, using",J,"instead."));let ie=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ue=ie!==void 0?ie.length:0,Te=0;R.morphAttributes.position!==void 0&&(Te=1),R.morphAttributes.normal!==void 0&&(Te=2),R.morphAttributes.color!==void 0&&(Te=3);let _e,H,he,fe;if(le){let Pe=Pi[le];_e=Pe.vertexShader,H=Pe.fragmentShader}else{_e=b.vertexShader,H=b.fragmentShader;let Pe=o.getVertexShaderStage(b),He=o.getFragmentShaderStage(b);o.update(b,Pe,He),he=Pe.id,fe=He.id}let Me=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),oe=L.isInstancedMesh===!0,pe=L.isBatchedMesh===!0,be=!!b.map,Xe=!!b.matcap,We=!!k,Z=We&&k.isPMREMTexture===!0,ge=!!b.aoMap,we=!!b.lightMap,Ve=!!b.bumpMap&&b.wireframe===!1,Ue=!!b.normalMap,ut=!!b.displacementMap,je=!!b.emissiveMap,rt=!!b.metalnessMap,ct=!!b.roughnessMap,et=b.anisotropy>0,O=b.clearcoat>0,Et=b.diffuseRoughness>0,Mt=b.dispersion>0,ht=b.retroreflectivity>0,Se=b.iridescence>0,jt=b.sheen>0,Je=b.transmission>0,tt=et&&!!b.anisotropyMap,C=O&&!!b.clearcoatMap,A=O&&!!b.clearcoatNormalMap,q=O&&!!b.clearcoatRoughnessMap,E=Et&&!!b.diffuseRoughnessMap,te=Se&&!!b.iridescenceMap,se=Se&&!!b.iridescenceThicknessMap,de=jt&&!!b.sheenColorMap,Q=jt&&!!b.sheenRoughnessMap,re=!!b.specularMap,Ae=!!b.specularColorMap,N=!!b.specularIntensityMap,ae=Je&&!!b.transmissionMap,$=Je&&!!b.thicknessMap,K=!!b.gradientMap,ce=!!b.alphaMap,ve=b.alphaTest>0,Ce=!!b.alphaHash,lt=!!b.extensions,xe=Ei;b.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Ke=Z?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,at={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:_e,fragmentShader:H,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:J,batching:pe,batchingColor:pe&&L._colorsTexture!==null,instancing:oe,instancingColor:oe&&L.instanceColor!==null,instancingMorph:oe&&L.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:be,matcap:Xe,envMap:We,envMapMode:We&&k.mapping,envMapPMREM:Z,envMapMaxLod:Z?Ke.length-1:null,envMapSize:Z?Ke[0].width:null,aoMap:ge,lightMap:we,bumpMap:Ve,normalMap:Ue,displacementMap:ut,emissiveMap:je,normalMapObjectSpace:Ue&&b.normalMapType===wf,normalMapTangentSpace:Ue&&b.normalMapType===Zc,packedNormalMap:Ue&&b.normalMapType===Zc&&c_(b.normalMap.format),metalnessMap:rt,roughnessMap:ct,anisotropy:et,anisotropyMap:tt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:Et,diffuseRoughnessMap:E,dispersion:Mt,retroreflection:ht,iridescence:Se,iridescenceMap:te,iridescenceThicknessMap:se,sheen:jt,sheenColorMap:de,sheenRoughnessMap:Q,specularMap:re,specularColorMap:Ae,specularIntensityMap:N,transmission:Je,transmissionMap:ae,thicknessMap:$,gradientMap:K,opaque:b.transparent===!1&&b.blending===Gr&&b.alphaToCoverage===!1,alphaMap:ce,alphaTest:ve,alphaHash:Ce,combine:b.combine,mapUv:be&&f(b.map.channel),aoMapUv:ge&&f(b.aoMap.channel),lightMapUv:we&&f(b.lightMap.channel),bumpMapUv:Ve&&f(b.bumpMap.channel),normalMapUv:Ue&&f(b.normalMap.channel),displacementMapUv:ut&&f(b.displacementMap.channel),emissiveMapUv:je&&f(b.emissiveMap.channel),metalnessMapUv:rt&&f(b.metalnessMap.channel),roughnessMapUv:ct&&f(b.roughnessMap.channel),anisotropyMapUv:tt&&f(b.anisotropyMap.channel),clearcoatMapUv:C&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:E&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(b.sheenRoughnessMap.channel),specularMapUv:re&&f(b.specularMap.channel),specularColorMapUv:Ae&&f(b.specularColorMap.channel),specularIntensityMapUv:N&&f(b.specularIntensityMap.channel),transmissionMapUv:ae&&f(b.transmissionMap.channel),thicknessMapUv:$&&f(b.thicknessMap.channel),alphaMapUv:ce&&f(b.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ue||et),vertexNormals:!!R.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(be||ce),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||R.attributes.normal===void 0&&Ue===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:B,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Te,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:be&&b.map.isVideoTexture===!0&&bt.getTransfer(b.map.colorSpace)===Lt,decodeVideoTextureEmissive:je&&b.emissiveMap.isVideoTexture===!0&&bt.getTransfer(b.emissiveMap.colorSpace)===Lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Zt,flipSided:b.side===xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:lt&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&b.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function x(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)w.push(I),w.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(p(w,b),m(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function p(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function m(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let w=d[b.type],I;if(w){let P=Pi[w];I=Of.clone(P.uniforms)}else I=b.uniforms;return I}function y(b,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new a_(i,w,b,s),l.push(I),u.set(w,I)),I}function _(b){if(--b.usedTimes===0){let w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:M,programs:l,dispose:S}}function u_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function h_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,p,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function c(d,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let y=o(d,f,g,x,p,m);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):t.push(y)}function l(d,f,g,x,p,m){let v=o(d,f,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||h_),n.length>1&&n.sort(f||np),s.length>1&&s.sort(f||np)}function h(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function d_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ip,i.set(n,[a])):s>=r.length?(a=new ip,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function f_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new ze};break;case"SpotLight":t={position:new z,direction:new z,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function p_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var m_=0;function g_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b_(i){let e=new f_,t=p_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new st,a=new st;function o(l){let u=0,h=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,y=0,_=0,M=0,S=0,b=0,w=0,I=0,P=0;l.sort(g_);for(let F=0,W=l.length;F<W;F++){let R=l[F],V=R.color,G=R.intensity,k=R.distance,le=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===gs?le=R.shadow.map.texture:le=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=V.r*G,h+=V.g*G,d+=V.b*G;else if(R.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(R.sh.coefficients[J],G);P++}else if(R.isSunLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,ue=t.get(R);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[g]=ue,n.sunShadowMap[g]=le;let Te=ie.getViewportCount();for(let _e=0;_e<Te;_e++)n.sunShadowMatrix[x+_e]=ie.getMatrix(_e),n.sunShadowCascade[x+_e]=ie._cascadeData[_e];x+=Te,g++}n.sun[f]=J,f++}else if(R.isDirectionalLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,ue=t.get(R);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,n.directionalShadow[p]=ue,n.directionalShadowMap[p]=le,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=J,p++}else if(R.isSpotLight){let J=e.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(V).multiplyScalar(G),J.distance=k,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,n.spot[v]=J;let ie=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,ie.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[v]=ie.matrix,R.castShadow){let ue=t.get(R);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,n.spotShadow[v]=ue,n.spotShadowMap[v]=le,b++}v++}else if(R.isRectAreaLight){let J=e.get(R);J.color.copy(V).multiplyScalar(G),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=J,y++}else if(R.isPointLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let ie=R.shadow,ue=t.get(R);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,ue.shadowCameraNear=ie.camera.near,ue.shadowCameraFar=ie.camera.far,n.pointShadow[m]=ue,n.pointShadowMap[m]=le,n.pointShadowMatrix[m]=R.shadow.matrix,S++}n.point[m]=J,m++}else if(R.isHemisphereLight){let J=e.get(R);J.skyColor.copy(R.color).multiplyScalar(G),J.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[_]=J,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==y||L.hemiLength!==_||L.numSunShadows!==g||L.numDirectionalShadows!==M||L.numPointShadows!==S||L.numSpotShadows!==b||L.numSpotMaps!==w||L.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=v,L.rectAreaLength=y,L.hemiLength=_,L.numSunShadows=g,L.numDirectionalShadows=M,L.numPointShadows=S,L.numSpotShadows=b,L.numSpotMaps=w,L.numLightProbes=P,n.version=m_++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){let _=l[v];if(_.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(_.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function sp(i){let e=new b_(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function x_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sp(i),e.set(s,[o])):r>=a.length?(o=new sp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var __=`void main() {
  gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
  const float samples = float( VSM_SAMPLES );
  float mean = 0.0;
  float squared_mean = 0.0;
  float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
  float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
  for ( float i = 0.0; i < samples; i ++ ) {
    float uvOffset = uvStart + i * uvStride;
    #ifdef HORIZONTAL_PASS
      vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
      mean += distribution.x;
      squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
    #else
      float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
      mean += depth;
      squared_mean += depth * depth;
    #endif
  }
  mean = mean / samples;
  squared_mean = squared_mean / samples;
  float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
  gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,y_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],S_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],rp=new st,$a=new z,Vu=new z;function M_(i,e,t){let n=new Mi,s=new pt,r=new pt,a=new Nt,o=new Qo,c=new ec,l={},u=t.maxTextureSize,h={[ei]:xn,[xn]:ei,[Zt]:Zt},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:__,fragmentShader:v_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tn(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let m=this.type;this.render=function(S,b,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Zd&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let W=m!==this.type;W&&b.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(V=>V.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,V=S.length;R<V;R++){let G=S[R],k=G.shadow;if(k===void 0){Ye("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let le=k.getFrameExtents();s.multiply(le),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,k.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=J,k.map===null||W===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===zr){if(G.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new jn(s.x,s.y,{format:gs,type:gi,minFilter:kt,magFilter:kt,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new Xi(s.x,s.y,Kn),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Hi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en}else G.isPointLight?(k.map=new eo(s.x),k.map.depthTexture=new Da(s.x,mi)):(k.map=new jn(s.x,s.y),k.map.depthTexture=new Xi(s.x,s.y,mi)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Hi,this.type===Ha?(k.map.depthTexture.compareFunction=J?Cu:Ru,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let ie=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,w);let ue=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let Te=0;Te<ie;Te++){let _e=k.getCamera(Te);if(G.isPointLight){let H=k.camera,he=k.matrix,fe=G.distance||H.far;fe!==H.far&&(H.far=fe,H.updateProjectionMatrix()),$a.setFromMatrixPosition(G.matrixWorld),H.position.copy($a),Vu.copy(H.position),Vu.add(y_[Te]),H.up.copy(S_[Te]),H.lookAt(Vu),H.updateMatrixWorld(),he.makeTranslation(-$a.x,-$a.y,-$a.z),rp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),k._frustum.setFromProjectionMatrix(rp,H.coordinateSystem,H.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(k.map),i.clear());let H=k.getViewport(Te);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),F.viewport(a)}n=k.getFrustum(Te),_(b,w,_e,G,ue,this.type)}k.isPointLightShadow!==!0&&this.type===zr&&v(k,w),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,P,L)};function v(S,b){let w=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new jn(s.x,s.y,{format:gs,type:gi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,w,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,w,f,x,null)}function y(S,b,w,I){let P=null,L=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)P=L;else if(P=w.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let F=P.uuid,W=b.uuid,R=l[F];R===void 0&&(R={},l[F]=R);let V=R[W];V===void 0&&(V=P.clone(),R[W]=V,b.addEventListener("dispose",M)),P=V}if(P.visible=b.visible,P.wireframe=b.wireframe,I===zr?P.side=b.shadowSide!==null?b.shadowSide:b.side:P.side=b.shadowSide!==null?b.shadowSide:h[b.side],P.alphaMap=b.alphaMap,P.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,P.map=b.map,P.clipShadows=b.clipShadows,P.clippingPlanes=b.clippingPlanes,P.clipIntersection=b.clipIntersection,P.displacementMap=b.displacementMap,P.displacementScale=b.displacementScale,P.displacementBias=b.displacementBias,P.wireframeLinewidth=b.wireframeLinewidth,P.linewidth=b.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let F=i.properties.get(P);F.light=w}return P}function _(S,b,w,I,P,L){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===zr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let R=e.update(S),V=S.material;if(Array.isArray(V)){let G=R.groups;for(let k=0,le=G.length;k<le;k++){let J=G[k],ie=V[J.materialIndex];if(ie&&ie.visible){let ue=y(S,ie,I,L);S.onBeforeShadow(i,S,b,w,R,ue,J),i.renderBufferDirect(w,null,R,ue,S,J),S.onAfterShadow(i,S,b,w,R,ue,J)}}}else if(V.visible){let G=y(S,V,I,L);S.onBeforeShadow(i,S,b,w,R,G,null),i.renderBufferDirect(w,null,R,G,S,null),S.onAfterShadow(i,S,b,w,R,G,null)}}let W=S.children;for(let R=0,V=W.length;R<V;R++)_(W[R],b,w,I,P,L)}function M(S){S.target.removeEventListener("dispose",M);for(let w in l){let I=l[w],P=S.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function w_(i,e){function t(){let N=!1,ae=new Nt,$=null,K=new Nt(0,0,0,0);return{setMask:function(ce){$!==ce&&!N&&(i.colorMask(ce,ce,ce,ce),$=ce)},setLocked:function(ce){N=ce},setClear:function(ce,ve,Ce,lt,xe){xe===!0&&(ce*=lt,ve*=lt,Ce*=lt),ae.set(ce,ve,Ce,lt),K.equals(ae)===!1&&(i.clearColor(ce,ve,Ce,lt),K.copy(ae))},reset:function(){N=!1,$=null,K.set(-1,0,0,0)}}}function n(){let N=!1,ae=!1,$=null,K=null,ce=null;return{setReversed:function(ve){if(ae!==ve){let Ce=e.get("EXT_clip_control");ve?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ae=ve;let lt=ce;ce=null,this.setClear(lt)}},getReversed:function(){return ae},setTest:function(ve){ve?B(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(ve){$!==ve&&!N&&(i.depthMask(ve),$=ve)},setFunc:function(ve){if(ae&&(ve=Nf[ve]),K!==ve){switch(ve){case Bo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=ve}},setLocked:function(ve){N=ve},setClear:function(ve){ce!==ve&&(ce=ve,ae&&(ve=1-ve),i.clearDepth(ve))},reset:function(){N=!1,$=null,K=null,ce=null,ae=!1}}}function s(){let N=!1,ae=null,$=null,K=null,ce=null,ve=null,Ce=null,lt=null,xe=null;return{setTest:function(Ke){N||(Ke?B(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ke){ae!==Ke&&!N&&(i.stencilMask(Ke),ae=Ke)},setFunc:function(Ke,at,Pe){($!==Ke||K!==at||ce!==Pe)&&(i.stencilFunc(Ke,at,Pe),$=Ke,K=at,ce=Pe)},setOp:function(Ke,at,Pe){(ve!==Ke||Ce!==at||lt!==Pe)&&(i.stencilOp(Ke,at,Pe),ve=Ke,Ce=at,lt=Pe)},setLocked:function(Ke){N=Ke},setClear:function(Ke){xe!==Ke&&(i.clearStencil(Ke),xe=Ke)},reset:function(){N=!1,ae=null,$=null,K=null,ce=null,ve=null,Ce=null,lt=null,xe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,y=null,_=null,M=null,S=null,b=null,w=new ze(0,0,0),I=0,P=!1,L=null,F=null,W=null,R=null,V=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,le=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=le>=1):J.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=le>=2);let ie=null,ue={},Te=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),H=new Nt().fromArray(Te),he=new Nt().fromArray(_e);function fe(N,ae,$,K){let ce=new Uint8Array(4),ve=i.createTexture();i.bindTexture(N,ve),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<$;Ce++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ae+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ve}let Me={};Me[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(i.DEPTH_TEST),a.setFunc(wr),Ve(!1),Ue(cu),B(i.CULL_FACE),ge(qs);function B(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function oe(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function pe(N,ae){return d[N]!==ae?(i.bindFramebuffer(N,ae),d[N]=ae,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function be(N,ae){let $=g,K=!1;if(N){$=f.get(ae),$===void 0&&($=[],f.set(ae,$));let ce=N.textures;if($.length!==ce.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ce=ce.length;ve<Ce;ve++)$[ve]=i.COLOR_ATTACHMENT0+ve;$.length=ce.length,K=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,K=!0);K&&i.drawBuffers($)}function Xe(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let We={[js]:i.FUNC_ADD,[Qd]:i.FUNC_SUBTRACT,[ef]:i.FUNC_REVERSE_SUBTRACT};We[tf]=i.MIN,We[nf]=i.MAX;let Z={[sf]:i.ZERO,[rf]:i.ONE,[af]:i.SRC_COLOR,[hu]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[du]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(N,ae,$,K,ce,ve,Ce,lt,xe,Ke){if(N===qs){p===!0&&(oe(i.BLEND),p=!1);return}if(p===!1&&(B(i.BLEND),p=!0),N!==$d){if(N!==m||Ke!==P){if((v!==js||M!==js)&&(i.blendEquation(i.FUNC_ADD),v=js,M=js),Ke)switch(N){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",N);break}else switch(N){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lu:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",N);break}y=null,_=null,S=null,b=null,w.set(0,0,0),I=0,m=N,P=Ke}return}ce=ce||ae,ve=ve||$,Ce=Ce||K,(ae!==v||ce!==M)&&(i.blendEquationSeparate(We[ae],We[ce]),v=ae,M=ce),($!==y||K!==_||ve!==S||Ce!==b)&&(i.blendFuncSeparate(Z[$],Z[K],Z[ve],Z[Ce]),y=$,_=K,S=ve,b=Ce),(lt.equals(w)===!1||xe!==I)&&(i.blendColor(lt.r,lt.g,lt.b,xe),w.copy(lt),I=xe),m=N,P=!1}function we(N,ae){N.side===Zt?oe(i.CULL_FACE):B(i.CULL_FACE);let $=N.side===xn;ae&&($=!$),Ve($),N.blending===Gr&&N.transparent===!1?ge(qs):ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let K=N.stencilWrite;o.setTest(K),K&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),je(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function Ue(N){N!==Yd?(B(i.CULL_FACE),N!==F&&(N===cu?i.cullFace(i.BACK):N===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),F=N}function ut(N){N!==W&&(k&&i.lineWidth(N),W=N)}function je(N,ae,$){N?(B(i.POLYGON_OFFSET_FILL),(R!==ae||V!==$)&&(R=ae,V=$,a.getReversed()&&(ae=-ae,$=-$),i.polygonOffset(ae,$))):oe(i.POLYGON_OFFSET_FILL)}function rt(N){N?B(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function ct(N){N===void 0&&(N=i.TEXTURE0+G-1),ie!==N&&(i.activeTexture(N),ie=N)}function et(N,ae,$){$===void 0&&(ie===null?$=i.TEXTURE0+G-1:$=ie);let K=ue[$];K===void 0&&(K={type:void 0,texture:void 0},ue[$]=K),(K.type!==N||K.texture!==ae)&&(ie!==$&&(i.activeTexture($),ie=$),i.bindTexture(N,ae||Me[N]),K.type=N,K.texture=ae)}function O(){let N=ue[ie];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function ht(){try{i.texSubImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function Se(){try{i.texSubImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function tt(){try{i.texStorage2D(...arguments)}catch(N){it("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){it("WebGLState:",N)}}function A(){try{i.texImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function q(){try{i.texImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function E(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function te(N,ae){h[N]!==ae&&(i.pixelStorei(N,ae),h[N]=ae)}function se(N){H.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),H.copy(N))}function de(N){he.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function Q(N,ae){let $=l.get(ae);$===void 0&&($=new WeakMap,l.set(ae,$));let K=$.get(N);K===void 0&&(K=i.getUniformBlockIndex(ae,N.name),i.uniformBlockBinding(ae,K,K),$.set(N,K))}function re(N,ae,$){let ce=l.get(ae).get(N);c[ce]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,$),c[ce]=$)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ie=null,ue={},d={},c={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,y=null,_=null,M=null,S=null,b=null,w=new ze(0,0,0),I=0,P=!1,L=null,F=null,W=null,R=null,V=null,H.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:oe,bindFramebuffer:pe,drawBuffers:be,useProgram:Xe,setBlending:ge,setMaterial:we,setFlipSided:Ve,setCullFace:Ue,setLineWidth:ut,setPolygonOffset:je,setScissorTest:rt,activeTexture:ct,bindTexture:et,unbindTexture:O,compressedTexImage2D:Et,compressedTexImage3D:Mt,texImage2D:A,texImage3D:q,pixelStorei:te,getParameter:E,updateUBOMapping:Q,uniformBlockBinding:re,texStorage2D:tt,texStorage3D:C,texSubImage2D:ht,texSubImage3D:Se,compressedTexSubImage2D:jt,compressedTexSubImage3D:Je,scissor:se,viewport:de,reset:Ae}}function A_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,A){return p?new OffscreenCanvas(C,A):Er("canvas")}function v(C,A,q){let E=1,te=tt(C);if((te.width>q||te.height>q)&&(E=q/Math.max(te.width,te.height)),E<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(E*te.width),de=Math.floor(E*te.height);d===void 0&&(d=m(se,de));let Q=A?m(se,de):d;return Q.width=se,Q.height=de,Q.getContext("2d").drawImage(C,0,0,se,de),Ye("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+se+"x"+de+")."),Q}else return"data"in C&&Ye("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function y(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,A,q,E,te,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;E&&(de=e.get("EXT_texture_norm16"),de||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=A;if(A===i.RED&&(q===i.FLOAT&&(Q=i.R32F),q===i.HALF_FLOAT&&(Q=i.R16F),q===i.UNSIGNED_BYTE&&(Q=i.R8),q===i.UNSIGNED_SHORT&&de&&(Q=de.R16_EXT),q===i.SHORT&&de&&(Q=de.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.R8UI),q===i.UNSIGNED_SHORT&&(Q=i.R16UI),q===i.UNSIGNED_INT&&(Q=i.R32UI),q===i.BYTE&&(Q=i.R8I),q===i.SHORT&&(Q=i.R16I),q===i.INT&&(Q=i.R32I)),A===i.RG&&(q===i.FLOAT&&(Q=i.RG32F),q===i.HALF_FLOAT&&(Q=i.RG16F),q===i.UNSIGNED_BYTE&&(Q=i.RG8),q===i.UNSIGNED_SHORT&&de&&(Q=de.RG16_EXT),q===i.SHORT&&de&&(Q=de.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RG8UI),q===i.UNSIGNED_SHORT&&(Q=i.RG16UI),q===i.UNSIGNED_INT&&(Q=i.RG32UI),q===i.BYTE&&(Q=i.RG8I),q===i.SHORT&&(Q=i.RG16I),q===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),q===i.UNSIGNED_INT&&(Q=i.RGB32UI),q===i.BYTE&&(Q=i.RGB8I),q===i.SHORT&&(Q=i.RGB16I),q===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),q===i.UNSIGNED_INT&&(Q=i.RGBA32UI),q===i.BYTE&&(Q=i.RGBA8I),q===i.SHORT&&(Q=i.RGBA16I),q===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&de&&(Q=de.RGB16_EXT),q===i.SHORT&&de&&(Q=de.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),A===i.RGBA){let re=se?Sa:bt.getTransfer(te);q===i.FLOAT&&(Q=i.RGBA32F),q===i.HALF_FLOAT&&(Q=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Q=re===Lt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&de&&(Q=de.RGBA16_EXT),q===i.SHORT&&de&&(Q=de.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(C,A){let q;return C?A===null||A===mi||A===Js?q=i.DEPTH24_STENCIL8:A===Kn?q=i.DEPTH32F_STENCIL8:A===qr&&(q=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===mi||A===Js?q=i.DEPTH_COMPONENT24:A===Kn?q=i.DEPTH_COMPONENT32F:A===qr&&(q=i.DEPTH_COMPONENT16),q}function w(C,A){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==en&&C.minFilter!==kt?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function I(C){let A=new WeakRef(C);n.get(C).__ref=A,g.add(A),x.register(C,A,A)}function P(C){let A=n.get(C).__ref;A!==void 0&&(g.delete(A),x.unregister(A))}function L(C){W(C.target)}function F(C){R(C.target)}function W(C){C.removeEventListener("dispose",L),P(C),G(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function R(C){C.removeEventListener("dispose",F),P(C),le(C)}function V(){for(let C of g){let A=C.deref();A!==void 0&&(A.isRenderTarget===!0?R(A):W(A))}g.clear(),h.clear()}function G(C){let A=n.get(C);if(A.__webglInit===void 0)return;let q=C.source,E=f.get(q);if(E){let te=E[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(C),Object.keys(E).length===0&&f.delete(q)}n.remove(C)}function k(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let q=C.source,E=f.get(q);delete E[A.__cacheKey],a.memory.textures--}function le(C){let A=n.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&W(q),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let se=0;se<A.__webglFramebuffer[te].length;se++)i.deleteFramebuffer(A.__webglFramebuffer[te][se]);else i.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)i.deleteFramebuffer(A.__webglFramebuffer[te]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let E=C.textures;for(let te=0,se=E.length;te<se;te++){let de=n.get(E[te]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(E[te])}n.remove(C)}let J=0;function ie(){J=0}function ue(){return J}function Te(C){J=C}function _e(){let C=J;return C>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,C}function H(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function he(C,A){let q=n.get(C);if(C.isVideoTexture&&jt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let E=C.image;if(E===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(E.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{we(q,C,A);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function fe(C,A){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){we(q,C,A);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function Me(C,A){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){we(q,C,A);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function B(C,A){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Ve(q,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let oe={[yi]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},pe={[en]:i.NEAREST,[hc]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},be={[Tf]:i.NEVER,[Pu]:i.ALWAYS,[Ef]:i.LESS,[Ru]:i.LEQUAL,[Rf]:i.EQUAL,[Cu]:i.GEQUAL,[Cf]:i.GREATER,[Pf]:i.NOTEQUAL};function Xe(C,A){if(A.type===Kn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===kt||A.magFilter===Wr||A.magFilter===Ys||A.magFilter===kn||A.minFilter===kt||A.minFilter===Wr||A.minFilter===Ys||A.minFilter===kn)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,oe[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,oe[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,oe[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pe[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pe[A.minFilter]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,be[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===en||A.minFilter!==Ys&&A.minFilter!==kn||A.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function We(C,A){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",L),I(A));let E=A.source,te=f.get(E);te===void 0&&(te={},f.set(E,te));let se=H(A);if(se!==C.__cacheKey){te[se]===void 0&&(te[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),te[se].usedTimes++;let de=te[C.__cacheKey];de!==void 0&&(te[C.__cacheKey].usedTimes--,de.usedTimes===0&&k(A)),C.__cacheKey=se,C.__webglTexture=te[se].texture}return q}function Z(C,A,q){return Math.floor(Math.floor(C/q)/A)}function ge(C,A,q,E){let se=C.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,E,A.data);else{se.sort((N,ae)=>N.start-ae.start);let de=0;for(let N=1;N<se.length;N++){let ae=se[de],$=se[N],K=ae.start+ae.count,ce=Z($.start,A.width,4),ve=Z(ae.start,A.width,4);$.start<=K+1&&ce===ve&&Z($.start+$.count-1,A.width,4)===ce?ae.count=Math.max(ae.count,$.start+$.count-ae.start):(++de,se[de]=$)}se.length=de+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let N=0,ae=se.length;N<ae;N++){let $=se[N],K=Math.floor($.start/4),ce=Math.ceil($.count/4),ve=K%A.width,Ce=Math.floor(K/A.width),lt=ce,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ce,lt,xe,q,E,A.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function we(C,A,q){let E=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(E=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(E=i.TEXTURE_3D);let te=We(C,A),se=A.source;t.bindTexture(E,C.__webglTexture,i.TEXTURE0+q);let de=n.get(se);if(se.version!==de.__version||te===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let xe=bt.getPrimaries(bt.workingColorSpace),Ke=A.colorSpace===es?null:bt.getPrimaries(A.colorSpace),at=A.colorSpace===es||xe===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let re=v(A.image,!1,s.maxTextureSize);re=Je(A,re);let Ae=r.convert(A.format,A.colorSpace),N=r.convert(A.type),ae=S(A.internalFormat,Ae,N,A.normalized,A.colorSpace,A.isVideoTexture);Xe(E,A);let $,K=A.mipmaps,ce=A.isVideoTexture!==!0,ve=de.__version===void 0||te===!0,Ce=se.dataReady,lt=w(A,re);if(A.isDepthTexture)ae=b(A.format===Qi,A.type),ve&&(ce?t.texStorage2D(i.TEXTURE_2D,1,ae,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,Ae,N,null));else if(A.isDataTexture)if(K.length>0){ce&&ve&&t.texStorage2D(i.TEXTURE_2D,lt,ae,K[0].width,K[0].height);for(let xe=0,Ke=K.length;xe<Ke;xe++)$=K[xe],ce?Ce&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,$.width,$.height,Ae,N,$.data):t.texImage2D(i.TEXTURE_2D,xe,ae,$.width,$.height,0,Ae,N,$.data);A.generateMipmaps=!1}else ce?(ve&&t.texStorage2D(i.TEXTURE_2D,lt,ae,re.width,re.height),Ce&&ge(A,re,Ae,N)):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,Ae,N,re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ce&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ae,K[0].width,K[0].height,re.depth);for(let xe=0,Ke=K.length;xe<Ke;xe++)if($=K[xe],A.format!==ti)if(Ae!==null)if(ce){if(Ce)if(A.layerUpdates.size>0){let at=zu($.width,$.height,A.format,A.type);for(let Pe of A.layerUpdates){let He=$.data.subarray(Pe*at/$.data.BYTES_PER_ELEMENT,(Pe+1)*at/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Pe,$.width,$.height,1,Ae,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,$.width,$.height,re.depth,Ae,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,ae,$.width,$.height,re.depth,0,$.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,$.width,$.height,re.depth,Ae,N,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,ae,$.width,$.height,re.depth,0,Ae,N,$.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ce&&ve&&t.texStorage2D(i.TEXTURE_2D,lt,ae,K[0].width,K[0].height);for(let xe=0,Ke=K.length;xe<Ke;xe++)$=K[xe],A.format!==ti?Ae!==null?ce?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,$.width,$.height,Ae,$.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,ae,$.width,$.height,0,$.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ce&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,$.width,$.height,Ae,N,$.data):t.texImage2D(i.TEXTURE_2D,xe,ae,$.width,$.height,0,Ae,N,$.data)}else if(A.isDataArrayTexture)if(ce){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ae,re.width,re.height,re.depth),Ce)if(A.layerUpdates.size>0){let xe=zu(re.width,re.height,A.format,A.type);for(let Ke of A.layerUpdates){let at=re.data.subarray(Ke*xe/re.data.BYTES_PER_ELEMENT,(Ke+1)*xe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,re.width,re.height,1,Ae,N,at)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ae,N,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,re.width,re.height,re.depth,0,Ae,N,re.data);else if(A.isData3DTexture)ce?(ve&&t.texStorage3D(i.TEXTURE_3D,lt,ae,re.width,re.height,re.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ae,N,re.data)):t.texImage3D(i.TEXTURE_3D,0,ae,re.width,re.height,re.depth,0,Ae,N,re.data);else if(A.isFramebufferTexture){if(ve)if(ce)t.texStorage2D(i.TEXTURE_2D,lt,ae,re.width,re.height);else{let xe=re.width,Ke=re.height;for(let at=0;at<lt;at++)t.texImage2D(i.TEXTURE_2D,at,ae,xe,Ke,0,Ae,N,null),xe>>=1,Ke>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),re.parentNode!==xe){xe.appendChild(re),h.add(A),xe.onpaint=Ke=>{let at=Ke.changedElements;for(let Pe of h)at.includes(Pe.image)&&(Pe.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{let at=i.RGBA,Pe=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,at,Pe,He,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(K.length>0){if(ce&&ve){let xe=tt(K[0]);t.texStorage2D(i.TEXTURE_2D,lt,ae,xe.width,xe.height)}for(let xe=0,Ke=K.length;xe<Ke;xe++)$=K[xe],ce?Ce&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ae,N,$):t.texImage2D(i.TEXTURE_2D,xe,ae,Ae,N,$);A.generateMipmaps=!1}else if(ce){if(ve){let xe=tt(re);t.texStorage2D(i.TEXTURE_2D,lt,ae,xe.width,xe.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,N,re)}else t.texImage2D(i.TEXTURE_2D,0,ae,Ae,N,re);y(A)&&A.mipmapsAutoUpdate===!0&&_(E),de.__version=se.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Ve(C,A,q){if(A.image.length!==6)return;let E=We(C,A),te=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let se=n.get(te);if(te.version!==se.__version||E===!0){t.activeTexture(i.TEXTURE0+q);let de=bt.getPrimaries(bt.workingColorSpace),Q=A.colorSpace===es?null:bt.getPrimaries(A.colorSpace),re=A.colorSpace===es||de===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Ae=A.isCompressedTexture||A.image[0].isCompressedTexture,N=A.image[0]&&A.image[0].isDataTexture,ae=[];for(let Pe=0;Pe<6;Pe++)!Ae&&!N?ae[Pe]=v(A.image[Pe],!0,s.maxCubemapSize):ae[Pe]=N?A.image[Pe].image:A.image[Pe],ae[Pe]=Je(A,ae[Pe]);let $=ae[0],K=r.convert(A.format,A.colorSpace),ce=r.convert(A.type),ve=S(A.internalFormat,K,ce,A.normalized,A.colorSpace),Ce=A.isVideoTexture!==!0,lt=se.__version===void 0||E===!0,xe=te.dataReady,Ke=w(A,$);Xe(i.TEXTURE_CUBE_MAP,A);let at;if(A.isDepthTexture){if(ve=b(A.format===Qi,A.type),lt)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,$.width,$.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ve,$.width,$.height,0,K,ce,null)}else if(Ae){Ce&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ve,$.width,$.height);for(let Pe=0;Pe<6;Pe++){at=ae[Pe].mipmaps;for(let He=0;He<at.length;He++){let qe=at[He];A.format!==ti?K!==null?Ce?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,He,0,0,qe.width,qe.height,K,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,He,ve,qe.width,qe.height,0,qe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,He,0,0,qe.width,qe.height,K,ce,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,He,ve,qe.width,qe.height,0,K,ce,qe.data)}}}else{if(at=A.mipmaps,Ce&&lt){at.length>0&&Ke++;let Pe=tt(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ve,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(N){Ce?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ae[Pe].width,ae[Pe].height,K,ce,ae[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ve,ae[Pe].width,ae[Pe].height,0,K,ce,ae[Pe].data);for(let He=0;He<at.length;He++){let zn=at[He].image[Pe].image;Ce?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,He+1,0,0,zn.width,zn.height,K,ce,zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,He+1,ve,zn.width,zn.height,0,K,ce,zn.data)}}else{Ce?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,K,ce,ae[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ve,K,ce,ae[Pe]);for(let He=0;He<at.length;He++){let qe=at[He];Ce?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,He+1,0,0,K,ce,qe.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,He+1,ve,K,ce,qe.image[Pe])}}}y(A)&&A.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),se.__version=te.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Ue(C,A,q,E,te,se){let de=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),re=S(q.internalFormat,de,Q,q.normalized,q.colorSpace),Ae=n.get(A),N=n.get(q);if(N.__renderTarget=A,!Ae.__hasExternalTextures){let ae=Math.max(1,A.width>>se),$=Math.max(1,A.height>>se);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,se,re,ae,$,A.depth,0,de,Q,null):t.texImage2D(te,se,re,ae,$,0,de,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,te,N.__webglTexture,0,ht(A)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,E,te,N.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){let E=A.depthTexture,te=E&&E.isDepthTexture?E.type:null,se=b(A.stencilBuffer,te),de=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(A),se,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(A),se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,C)}else{let E=A.textures;for(let te=0;te<E.length;te++){let se=E[te],de=r.convert(se.format,se.colorSpace),Q=r.convert(se.type),re=S(se.internalFormat,de,Q,se.normalized,se.colorSpace);Se(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(A),re,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(A),re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,re,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(C,A,q){let E=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(A.depthTexture);te.__renderTarget=A;let se=E?A.depthTexture.image[0]:A.depthTexture.image;(!te.__webglTexture||se.width!==A.width||se.height!==A.height)&&(se.width=A.width,se.height=A.height,A.depthTexture.needsUpdate=!0),E?B(A.depthTexture,0):he(A.depthTexture,0);let de=te.__webglTexture,Q=ht(A),re=E?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Ae=A.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Hi)Se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,re,de,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,re,de,0);else if(A.depthTexture.format===Qi)Se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,re,de,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,re,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(C){let A=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let E=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),E){let te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,E.removeEventListener("dispose",te)};E.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=E}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let E=0;E<6;E++)je(A.__webglFramebuffer[E],C,E);else C.texture.mipmaps.length>0?je(A.__webglFramebuffer[0],C,0):je(A.__webglFramebuffer,C,0);else if(q){A.__webglDepthbuffer=[];for(let E=0;E<6;E++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[E]),A.__webglDepthbuffer[E]===void 0)A.__webglDepthbuffer[E]=i.createRenderbuffer(),ut(A.__webglDepthbuffer[E],C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer[E];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ut(A.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(C,A,q){let E=n.get(C);A!==void 0&&Ue(E.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&rt(C)}function et(C){let A=C.texture,q=n.get(C),E=n.get(A);C.addEventListener("dispose",F),I(C);let te=C.textures,se=C.isWebGLCubeRenderTarget===!0,de=te.length>1;if(de||(E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture()),E.__version=A.version,a.memory.textures++),se){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let re=0;re<A.mipmaps.length;re++)q.__webglFramebuffer[Q][re]=i.createFramebuffer()}else q.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)q.__webglFramebuffer[Q]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(de)for(let Q=0,re=te.length;Q<re;Q++){let Ae=n.get(te[Q]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Se(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){let re=te[Q];q.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let Ae=r.convert(re.format,re.colorSpace),N=r.convert(re.type),ae=S(re.internalFormat,Ae,N,re.normalized,re.colorSpace,C.isXRRenderTarget===!0),$=ht(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,ae,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0)for(let re=0;re<A.mipmaps.length;re++)Ue(q.__webglFramebuffer[Q][re],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,re);else Ue(q.__webglFramebuffer[Q],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(A)?_(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Q=0,re=te.length;Q<re;Q++){let Ae=te[Q],N=n.get(Ae),ae=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,N.__webglTexture),Xe(ae,Ae),Ue(q.__webglFramebuffer,C,Ae,i.COLOR_ATTACHMENT0+Q,ae,0),y(Ae)&&_(ae)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,E.__webglTexture),Xe(Q,A),A.mipmaps.length>0)for(let re=0;re<A.mipmaps.length;re++)Ue(q.__webglFramebuffer[re],C,A,i.COLOR_ATTACHMENT0,Q,re);else Ue(q.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,Q,0);y(A)?_(Q):A.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&rt(C)}function O(C){let A=C.textures;for(let q=0,E=A.length;q<E;q++){let te=A[q];if(y(te)&&te.mipmapsAutoUpdate===!0){let se=M(C),de=n.get(te).__webglTexture;t.bindTexture(se,de),_(se),t.unbindTexture()}}}let Et=[];function Mt(C){if(C.samples>0){if(Se(C)===!1){let A=C.textures,q=C.width,E=C.height,te=i.COLOR_BUFFER_BIT,se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(C),Q=A.length>1;if(Q)for(let Ae=0;Ae<A.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Ae=0;Ae<A.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[Ae]);let N=n.get(A[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,q,E,0,0,q,E,te,i.NEAREST),c===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Et.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Ae=0;Ae<A.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,de.__webglColorRenderbuffer[Ae]);let N=n.get(A[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ht(C){return Math.min(s.maxSamples,C.samples)}function Se(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(C){let A=a.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function Je(C,A){let q=C.colorSpace,E=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Cn&&q!==es&&(bt.getTransfer(q)===Lt?(E!==ti||te!==Bn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",q)),A}function tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=_e,this.resetTextureUnits=ie,this.getTextureUnits=ue,this.setTextureUnits=Te,this.setTexture2D=he,this.setTexture2DArray=fe,this.setTexture3D=Me,this.setTextureCube=B,this.rebindTextures=ct,this.setupRenderTarget=et,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Se,this.dispose=V}function T_(i,e){function t(n,s=es){let r,a=bt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return i.BYTE;if(n===Su)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Tu)return i.RGB;if(n===ti)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===gs)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===qa||n===Xa||n===ja||n===Ka)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===vc||n===yc||n===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===wc||n===Ac||n===Tc||n===Ec||n===Ya||n===Rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===wc)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tc)return r.COMPRESSED_R11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Fc||n===Oc||n===Uc||n===kc||n===Bc||n===zc||n===Gc||n===Vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===Wc||n===qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===jc||n===Ja||n===Kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var E_=`
void main() {

  gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:E_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new Fa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new Yu,m={},v=t.getContextAttributes(),y=null,_=null,M=[],S=[],b=new pt,w=null,I=null,P=new on;P.viewport=new Nt;let L=new on;L.viewport=new Nt;let F=[P,L],W=new oc,R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let he=M[H];return he===void 0&&(he=new Ir,M[H]=he),he.getTargetRaySpace()},this.getControllerGrip=function(H){let he=M[H];return he===void 0&&(he=new Ir,M[H]=he),he.getGripSpace()},this.getHand=function(H){let he=M[H];return he===void 0&&(he=new Ir,M[H]=he),he.getHandSpace()};function G(H){let he=S.indexOf(H.inputSource);if(he===-1)return;let fe=M[he];fe!==void 0&&(fe.update(H.inputSource,H.frame,l||a),fe.dispatchEvent({type:H.type,data:H.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",le);for(let H=0;H<M.length;H++){let he=S[H];he!==null&&(S[H]=null,M[H].disconnect(he))}R=null,V=null,p.reset();for(let H in m)delete m[H];if(e.setRenderTarget(y),f=null,d=null,h=null,s=null,_=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",le),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Me=null,B=null;v.depth&&(B=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?Qi:Hi,Me=v.stencil?Js:mi);let oe={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new jn(d.textureWidth,d.textureHeight,{format:ti,type:Bn,depthTexture:new Xi(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new jn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le(H){for(let he=0;he<H.removed.length;he++){let fe=H.removed[he],Me=S.indexOf(fe);Me>=0&&(S[Me]=null,M[Me].disconnect(fe))}for(let he=0;he<H.added.length;he++){let fe=H.added[he],Me=S.indexOf(fe);if(Me===-1){for(let oe=0;oe<M.length;oe++)if(oe>=S.length){S.push(fe),Me=oe;break}else if(S[oe]===null){S[oe]=fe,Me=oe;break}if(Me===-1)break}let B=M[Me];B&&B.connect(fe)}}function J(H,he){he===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(he.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let he=H.near,fe=H.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(fe=p.depthFar)),W.near=L.near=P.near=he,W.far=L.far=P.far=fe,(R!==W.near||V!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),R=W.near,V=W.far),W.layers.mask=H.layers.mask|6,P.layers.mask=W.layers.mask&-5,L.layers.mask=W.layers.mask&-3;let Me=H.parent,B=W.cameras;J(W,Me);for(let oe=0;oe<B.length;oe++)J(B[oe],Me);W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),ie(H,W,Me)};function ie(H,he,fe){fe===null?H.matrix.copy(he.matrixWorld):(H.matrix.copy(fe.matrixWorld),H.matrix.invert(),H.matrix.multiply(he.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(he.projectionMatrix),H.projectionMatrixInverse.copy(he.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ns*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(H){return m[H]};let ue=null;function Te(H,he){if(u=he.getViewerPose(l||a),g=he,u!==null){let fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Me=!1;fe.length!==W.cameras.length&&(W.cameras.length=0,Me=!0);for(let be=0;be<fe.length;be++){let Xe=fe[be],We=null;if(f!==null)We=f.getViewport(Xe);else{let ge=h.getViewSubImage(d,Xe);We=ge.viewport,be===0&&(e.setRenderTargetTextures(_,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(_))}let Z=F[be];Z===void 0&&(Z=new on,Z.layers.enable(be),Z.viewport=new Nt,F[be]=Z),Z.matrix.fromArray(Xe.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Xe.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(We.x,We.y,We.width,We.height),be===0&&(W.matrix.copy(Z.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Me===!0&&W.cameras.push(Z)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let be=h.getDepthInformation(fe[0]);be&&be.isValid&&be.texture&&p.init(be,s.renderState)}if(B&&B.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let be=0;be<fe.length;be++){let Xe=fe[be].camera;if(Xe){let We=m[Xe];We||(We=new Na,m[Xe]=We);let Z=h.getCameraImage(Xe);We.sourceTexture=Z}}}}for(let fe=0;fe<M.length;fe++){let Me=S[fe],B=M[fe];Me!==null&&B!==void 0&&B.update(Me,he,l||a)}ue&&ue(H,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}let _e=new ap;_e.setAnimationLoop(Te),this.setAnimationLoop=function(H){ue=H},this.dispose=function(){}}},C_=new st,gp=new ot;gp.set(-1,0,0,0,1,0,0,0,1);function P_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Uu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,v,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I_(i,e,t,n){let s={},r={};function a(v,y){let _=y.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,y){let _=s[v.id];_===void 0&&(g(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",p));let M=y.program;n.updateUBOMapping(v,M);let S=e.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){let y=i.createBuffer(),_=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(v){let y=s[v.id],_=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,b=_.length;S<b;S++){let w=_[S];if(Array.isArray(w))for(let I=0,P=w.length;I<P;I++)u(w[I],S,I,M);else u(w,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,y,_,M){if(d(v,y,_,M)===!0){let S=v.__offset,b=v.value;if(Array.isArray(b)){let w=0;for(let I=0;I<b.length;I++){let P=b[I],L=x(P,!0);h(P,v.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function h(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function d(v,y,_,M){let S=v.value,b=y+"_"+_;if(Array.isArray(S)){M[b]===void 0&&(M[b]=[]);let w=M[b],I=!1;for(let P=0;P<S.length;P++)f(S[P],w,P)===!0&&(I=!0);return I}return f(S,M,b)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let M=y[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let y=v.uniforms,_=0,M=16;for(let b=0,w=y.length;b<w;b++){let I=Array.isArray(y[b])?y[b]:[y[b]];for(let P=0,L=I.length;P<L;P++){let F=I[P],W=Array.isArray(F.value)?F.value:[F.value],R=Array.isArray(y[b])||Array.isArray(F.value),V=_;for(let k=0,le=W.length;k<le;k++){let J=W[k],ie=x(J,R),ue=_%M,Te=ue%ie.boundary,_e=ue+Te;_+=Te,_e!==0&&M-_e<ie.storage&&(_+=M-_e),k===0&&(V=_),_+=ie.storage}let G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((_-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let S=_%M;return S>0&&(_+=M-S),v.__size=_,v.__cache={},this}function x(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(v){let y=v.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var L_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function D_(){return Ci===null&&(Ci=new Si(L_,16,16,gs,gi),Ci.name="DFG_LUT",Ci.minFilter=kt,Ci.magFilter=kt,Ci.wrapS=Zn,Ci.wrapT=Zn,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var il=class{constructor(e={}){let{canvas:t=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Bn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,p=new Set([xc,bc,gc]),m=new Set([Bn,mi,qr,Js,fc,pc]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,S=null,b=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,F=null,W=null,R=null,V=null;this._outputColorSpace=Ut;let G=0,k=0,le=null,J=-1,ie=null,ue=new Nt,Te=new Nt,_e=null,H=new ze(0),he=0,fe=t.width,Me=t.height,B=1,oe=null,pe=null,be=new Nt(0,0,fe,Me),Xe=new Nt(0,0,fe,Me),We=!1,Z=new Mi,ge=new Yo,we=!1,Ve=!1,Ue=new st,ut=new z,je=new Nt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function et(){return le===null?B:1}let O=n;function Et(T,U){return t.getContext(T,U)}let Mt,ht,Se,jt,Je,tt,C,A,q,E,te,se,de,Q,re,Ae,N,ae,$,K,ce,ve,Ce;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),O===null){let U="webgl2";if(O=Et(U,T),O===null)throw Et(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(T){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),it("WebGLRenderer: "+T.message),T}function lt(){Mt=new Wb(O),Mt.init(),ce=new T_(O,Mt),ht=new Db(O,Mt,e,ce),Se=new w_(O,Mt),ht.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),W=O.createFramebuffer(),R=O.createFramebuffer(),V=O.createFramebuffer(),jt=new jb(O),Je=new u_,tt=new A_(O,Mt,Se,Je,ht,ce,jt),C=new Hb(P),A=new Y0(O),ve=new Ib(O,A),q=new qb(O,A,jt,ve),E=new Yb(O,q,A,ve,jt),ae=new Kb(O,ht,tt),re=new Nb(Je),te=new l_(P,C,Mt,ht,ve,re),se=new P_(P,Je),de=new d_,Q=new x_(Mt),N=new Pb(P,C,Se,E,g,c),Ae=new M_(P,E,ht),Ce=new I_(O,jt,ht,Se),$=new Lb(O,Mt,jt),K=new Xb(O,Mt,jt),jt.programs=te.programs,P.capabilities=ht,P.extensions=Mt,P.properties=Je,P.renderLists=de,P.shadowMap=Ae,P.state=Se,P.info=jt}x!==Bn&&(I=new Zb(x,t.width,t.height,o,s,r));let xe=new Ju(P,O);this.xr=xe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(fe,Me,!1))},this.getSize=function(T){return T.set(fe,Me)},this.setSize=function(T,U,ee=!0){if(xe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=T,Me=U,t.width=Math.floor(T*B),t.height=Math.floor(U*B),ee===!0&&(t.style.width=T+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(fe*B,Me*B).floor()},this.setDrawingBufferSize=function(T,U,ee){fe=T,Me=U,B=ee,t.width=Math.floor(T*ee),t.height=Math.floor(U*ee),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===Bn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ue)},this.getViewport=function(T){return T.copy(be)},this.setViewport=function(T,U,ee,X){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,U,ee,X),Se.viewport(ue.copy(be).multiplyScalar(et()).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,U,ee,X){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,U,ee,X),Se.scissor(Te.copy(Xe).multiplyScalar(et()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(T){Se.setScissorTest(We=T)},this.setOpaqueSort=function(T){oe=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,ee=!0){let X=0;if(T){let j=!1;if(le!==null){let Ee=le.texture.format;j=p.has(Ee)}if(j){let Ee=le.texture.type,ke=m.has(Ee),Re=N.getClearColor(),Le=N.getClearAlpha(),Ge=Re.r,nt=Re.g,dt=Re.b;ke?(v[0]=Ge,v[1]=nt,v[2]=dt,v[3]=Le,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=Ge,y[1]=nt,y[2]=dt,y[3]=Le,O.clearBufferiv(O.COLOR,0,y))}else X|=O.COLOR_BUFFER_BIT}U&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),N.dispose(),de.dispose(),Q.dispose(),tt.dispose(),Je.dispose(),C.dispose(),E.dispose(),q.dispose(),ve.dispose(),Ce.dispose(),te.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",hn),xe.removeEventListener("sessionend",ii),Yn.stop()};function Ke(T){T.preventDefault(),Ma("WebGLRenderer: Context Lost."),L=!0}function at(){Ma("WebGLRenderer: Context Restored."),L=!1;let T=jt.autoReset,U=Ae.enabled,ee=Ae.autoUpdate,X=Ae.needsUpdate,j=Ae.type;lt(),jt.autoReset=T,Ae.enabled=U,Ae.autoUpdate=ee,Ae.needsUpdate=X,Ae.type=j}function Pe(T){it("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function He(T){let U=T.target;U.removeEventListener("dispose",He),qe(U)}function qe(T){zn(T),Je.remove(T)}function zn(T){let U=Je.get(T).programs;U!==void 0&&(U.forEach(function(ee){te.releaseProgram(ee)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,ee,X,j,Ee){U===null&&(U=rt);let ke=j.isMesh&&j.matrixWorld.determinantAffine()<0,Re=ir(T,U,ee,X,j);Se.setMaterial(X,ke);let Le=ee.index,Ge=1;if(X.wireframe===!0){if(Le=q.getWireframeAttribute(ee),Le===void 0)return;Ge=2}let nt=ee.drawRange,dt=ee.attributes.position,Fe=nt.start*Ge,ft=(nt.start+nt.count)*Ge;Ee!==null&&(Fe=Math.max(Fe,Ee.start*Ge),ft=Math.min(ft,(Ee.start+Ee.count)*Ge)),Le!==null?(Fe=Math.max(Fe,0),ft=Math.min(ft,Le.count)):dt!=null&&(Fe=Math.max(Fe,0),ft=Math.min(ft,dt.count));let Ht=ft-Fe;if(Ht<0||Ht===1/0)return;ve.setup(j,X,Re,ee,Le);let Rt,Ct=$;if(Le!==null&&(Rt=A.get(Le),Ct=K,Ct.setIndex(Rt)),j.isMesh)X.wireframe===!0?(Se.setLineWidth(X.wireframeLinewidth*et()),Ct.setMode(O.LINES)):Ct.setMode(O.TRIANGLES);else if(j.isLine){let gt=X.linewidth;gt===void 0&&(gt=1),Se.setLineWidth(gt*et()),j.isLineSegments?Ct.setMode(O.LINES):j.isLineLoop?Ct.setMode(O.LINE_LOOP):Ct.setMode(O.LINE_STRIP)}else j.isPoints?Ct.setMode(O.POINTS):j.isSprite&&Ct.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let gt=j._multiDrawStarts,De=j._multiDrawCounts,Bt=j._multiDrawCount,_t=Le?A.get(Le).bytesPerElement:1,mn=Je.get(X).currentProgram.getUniforms();for(let Kt=0;Kt<Bt;Kt++)mn.setValue(O,"_gl_DrawID",Kt),Ct.render(gt[Kt]/_t,De[Kt])}else if(j.isInstancedMesh)Ct.renderInstances(Fe,Ht,j.count);else if(ee.isInstancedBufferGeometry){let gt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,De=Math.min(ee.instanceCount,gt);Ct.renderInstances(Fe,Ht,De)}else Ct.render(Fe,Ht)};function $e(T,U,ee,X){F!==null&&T.isNodeMaterial&&F.setObject(X,T),we===!0&&re.setState(T,ee,!1),T.transparent===!0&&T.side===Zt&&T.forceSinglePass===!1?(T.side=xn,T.needsUpdate=!0,Li(T,U,X),T.side=ei,T.needsUpdate=!0,Li(T,U,X),T.side=Zt):Li(T,U,X)}this.compile=function(T,U,ee=null){ee===null&&(ee=T),F!==null&&F.renderStart(T,U,ee),S=Q.get(ee),S.init(U),w.push(S),ee.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),T!==ee&&T.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Ve=this.localClippingEnabled,we=re.init(this.clippingPlanes,Ve),we===!0&&re.setGlobalState(this.clippingPlanes,U),F!==null&&Ae.render(S.state.shadowsArray,ee,U);let X=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ee=j.material;if(Ee)if(Array.isArray(Ee))for(let ke=0;ke<Ee.length;ke++){let Re=Ee[ke];$e(Re,ee,U,j),X.add(Re)}else $e(Ee,ee,U,j),X.add(Ee)}),S=w.pop(),F!==null&&F.renderEnd(),X},this.compileAsync=function(T,U,ee=null){let X=this.compile(T,U,ee);return new Promise(j=>{function Ee(){if(X.forEach(function(ke){let Le=Je.get(ke).currentProgram;(Le===void 0||Le.isReady())&&X.delete(ke)}),X.size===0){j(T);return}setTimeout(Ee,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let _n=null;function bi(T){_n&&_n(T)}function hn(){Yn.stop()}function ii(){Yn.start()}let Yn=new ap;Yn.setAnimationLoop(bi),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(T){_n=T,xe.setAnimationLoop(T),T===null?Yn.stop():Yn.start()},xe.addEventListener("sessionstart",hn),xe.addEventListener("sessionend",ii),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(T,U);let ee=xe.enabled===!0&&xe.isPresenting===!0,X=I!==null&&(le===null||ee)&&I.begin(P,le);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(U),U=xe.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,U,le),S=Q.get(T,w.length),S.init(U),S.state.textureUnits=tt.getTextureUnits(),w.push(S),Ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ge.setFromArrayCamera(U):Z.setFromProjectionMatrix(Ue,$n,U.reversedDepth),Ve=this.localClippingEnabled,we=re.init(this.clippingPlanes,Ve),M=de.get(T,b.length),M.init(),b.push(M),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let ke=P.xr.getDepthSensingMesh();ke!==null&&Pt(ke,U,-1/0,P.sortObjects)}Pt(T,U,0,P.sortObjects),M.finish(),F!==null&&F.updateLights(S.state.lightsArray),P.sortObjects===!0&&M.sort(oe,pe),ct=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,ct&&N.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),we===!0&&re.beginShadows();let j=S.state.shadowsArray;if(Ae.render(j,T,U),we===!0&&re.endShadows(),(X&&I.hasRenderPass())===!1){let ke=M.opaque,Re=M.transmissive;if(S.setupLights(),U.isArrayCamera){let Le=U.cameras;if(Re.length>0)for(let Ge=0,nt=Le.length;Ge<nt;Ge++){let dt=Le[Ge];At(ke,Re,T,dt)}ct&&N.render(T);for(let Ge=0,nt=Le.length;Ge<nt;Ge++){let dt=Le[Ge];tr(M,T,dt,dt.viewport)}}else Re.length>0&&At(ke,Re,T,U),ct&&N.render(T),tr(M,T,U)}le!==null&&k===0&&(tt.updateMultisampleRenderTarget(le),tt.updateRenderTargetMipmap(le)),X&&I.end(P),T.isScene===!0&&T.onAfterRender(P,T,U),ve.resetDefaultState(),J=-1,ie=null,w.pop(),w.length>0?(S=w[w.length-1],tt.setTextureUnits(S.state.textureUnits),we===!0&&re.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,F!==null&&F.renderEnd()};function Pt(T,U,ee,X){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let ke=U.isArrayCamera?ge:Z;if(!T.frustumCulled||T.intersectsFrustum(ke)){X&&je.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ue);let Re=E.update(T),Le=T.material;Le.visible&&M.push(T,Re,Le,ee,je.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let ke=U.isArrayCamera?ge:Z;if(!T.frustumCulled||T.intersectsFrustum(ke)){let Re=E.update(T),Le=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),je.copy(T.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),je.copy(Re.boundingSphere.center)),je.applyMatrix4(T.matrixWorld).applyMatrix4(Ue)),Array.isArray(Le)){let Ge=Re.groups;for(let nt=0,dt=Ge.length;nt<dt;nt++){let Fe=Ge[nt],ft=Le[Fe.materialIndex];ft&&ft.visible&&M.push(T,Re,ft,ee,je.z,Fe,U)}}else Le.visible&&M.push(T,Re,Le,ee,je.z,null,U)}}}let Ee=T.children;for(let ke=0,Re=Ee.length;ke<Re;ke++)Pt(Ee[ke],U,ee,X)}function tr(T,U,ee,X){let{opaque:j,transmissive:Ee,transparent:ke}=T;S.setupLightsView(ee),we===!0&&re.setGlobalState(P.clippingPlanes,ee),X&&Se.viewport(ue.copy(X)),j.length>0&&xi(j,U,ee),Ee.length>0&&xi(Ee,U,ee),ke.length>0&&xi(ke,U,ee),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function At(T,U,ee,X){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Fe=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new jn(1,1,{generateMipmaps:!0,type:Fe?gi:Bn,minFilter:kn,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ee=S.state.transmissionRenderTarget[X.id],ke=X.viewport||ue;Ee.setSize(ke.z*P.transmissionResolutionScale,ke.w*P.transmissionResolutionScale);let Re=P.getRenderTarget(),Le=P.getActiveCubeFace(),Ge=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(H),he=P.getClearAlpha(),he<1&&P.setClearColor(16777215,.5),P.clear(),ct&&N.render(ee);let nt=P.toneMapping;P.toneMapping=Ei;let dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),we===!0&&re.setGlobalState(P.clippingPlanes,X),xi(T,ee,X),tt.updateMultisampleRenderTarget(Ee),tt.updateRenderTargetMipmap(Ee),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ft=0,Ht=U.length;ft<Ht;ft++){let Rt=U[ft],{object:Ct,geometry:gt,material:De,group:Bt}=Rt;if(De.side===Zt&&Ct.layers.test(X.layers)){let _t=De.side;De.side=xn,De.needsUpdate=!0,Ln(Ct,ee,X,gt,De,Bt),De.side=_t,De.needsUpdate=!0,Fe=!0}}Fe===!0&&(tt.updateMultisampleRenderTarget(Ee),tt.updateRenderTargetMipmap(Ee))}P.setRenderTarget(Re,Le,Ge),P.setClearColor(H,he),dt!==void 0&&(X.viewport=dt),P.toneMapping=nt}function xi(T,U,ee){let X=U.isScene===!0?U.overrideMaterial:null;for(let j=0,Ee=T.length;j<Ee;j++){let ke=T[j],{object:Re,geometry:Le,group:Ge}=ke,nt=ke.material;nt.allowOverride===!0&&X!==null&&(nt=X),Re.layers.test(ee.layers)&&Ln(Re,U,ee,Le,nt,Ge)}}function Ln(T,U,ee,X,j,Ee){F!==null&&j.isNodeMaterial&&F.setObject(T,j),T.onBeforeRender(P,U,ee,X,j,Ee),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(P,U,ee,X,T,Ee),j.transparent===!0&&j.side===Zt&&j.forceSinglePass===!1?(j.side=xn,j.needsUpdate=!0,P.renderBufferDirect(ee,U,X,j,T,Ee),j.side=ei,j.needsUpdate=!0,P.renderBufferDirect(ee,U,X,j,T,Ee),j.side=Zt):P.renderBufferDirect(ee,U,X,j,T,Ee),T.onAfterRender(P,U,ee,X,j,Ee)}function Gn(T){let U=0;for(let ee of T)ee.texture!==null&&U++;return U}function Li(T,U,ee){U.isScene!==!0&&(U=rt);let X=Je.get(T),j=S.state.lights,Ee=S.state.shadowsArray,ke=j.state.version,Re=te.getParameters(T,j.state,Ee,U,ee,S.state.lightProbeGridArray),Le=te.getProgramCacheKey(Re),Ge=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;let nt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=C.get(T.envMap||X.environment,nt),X.envMapRotation=X.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",He),Ge=new Map,X.programs=Ge,X.programVariants=new Map);let dt=Ge.get(Le);if(dt!==void 0){if(X.currentProgram===dt&&X.lightsStateVersion===ke)return si(T,Re),dt}else Re.uniforms=te.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,ee,Re),T.onBeforeCompile(Re,P),dt=te.acquireProgram(Re,Le),Ge.set(Le,dt),X.uniforms=Re.uniforms;let Fe=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=re.uniform),si(T,Re),X.needsLights=ns(T),X.lightsStateVersion=ke,X.needsLights&&(Fe.ambientLightColor.value=j.state.ambient,Fe.lightProbe.value=j.state.probe,Fe.sunLights.value=j.state.sun,Fe.sunLightShadows.value=j.state.sunShadow,Fe.directionalLights.value=j.state.directional,Fe.directionalLightShadows.value=j.state.directionalShadow,Fe.spotLights.value=j.state.spot,Fe.spotLightShadows.value=j.state.spotShadow,Fe.rectAreaLights.value=j.state.rectArea,Fe.ltc_1.value=j.state.rectAreaLTC1,Fe.ltc_2.value=j.state.rectAreaLTC2,Fe.pointLights.value=j.state.point,Fe.pointLightShadows.value=j.state.pointShadow,Fe.hemisphereLights.value=j.state.hemi,Fe.sunShadowMatrix.value=j.state.sunShadowMatrix,Fe.sunShadowCascade.value=j.state.sunShadowCascade,Fe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Fe.spotLightMatrix.value=j.state.spotLightMatrix,Fe.spotLightMap.value=j.state.spotLightMap,Fe.pointShadowMatrix.value=j.state.pointShadowMatrix),X.numLightProbeGrids=Gn(S.state.lightProbeGridArray),X.currentProgram=dt,X.uniformsList=null,dt}function Zr(T,U,ee,X,j){let Ee=Je.get(T),ke=Ee.currentProgram.id+","+X+","+j,Re=Ee.programVariants.get(ke);return Re===void 0?(Re=Li(T,U,ee),Ee.programVariants.set(ke,Re)):(Ee.currentProgram=Re,Ee.uniformsList=null,Ee.outputColorSpace=X,Ee.toneMapping=j),Re}function nr(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=jr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function si(T,U){let ee=Je.get(T);ee.outputColorSpace=U.outputColorSpace,ee.batching=U.batching,ee.batchingColor=U.batchingColor,ee.instancing=U.instancing,ee.instancingColor=U.instancingColor,ee.instancingMorph=U.instancingMorph,ee.skinning=U.skinning,ee.morphTargets=U.morphTargets,ee.morphNormals=U.morphNormals,ee.morphColors=U.morphColors,ee.morphTargetsCount=U.morphTargetsCount,ee.numClippingPlanes=U.numClippingPlanes,ee.numIntersection=U.numClipIntersection,ee.vertexAlphas=U.vertexAlphas,ee.vertexTangents=U.vertexTangents,ee.toneMapping=U.toneMapping}function ir(T,U,ee,X,j){U.isScene!==!0&&(U=rt),tt.resetTextureUnits();let Ee=U.fog,ke=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,Re=le===null?P.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:bt.workingColorSpace,Le=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ge=C.get(X.envMap||ke,Le),nt=X.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,dt=!!ee.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Fe=!!ee.morphAttributes.position,ft=!!ee.morphAttributes.normal,Ht=!!ee.morphAttributes.color,Rt=Ei;X.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let Ct=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,gt=Ct!==void 0?Ct.length:0,De=Je.get(X),Bt=S.state.lights;if(we===!0&&(Ve===!0||T!==ie)){let wt=T===ie&&X.id===J;re.setState(X,T,wt)}let _t=!1,mn=!1;X.version===De.__version?De.needsLights&&De.lightsStateVersion!==Bt.state.version||j.isBatchedMesh&&De.batching===!1||!j.isBatchedMesh&&De.batching===!0||j.isBatchedMesh&&De.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&De.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&De.instancing===!1||!j.isInstancedMesh&&De.instancing===!0||j.isSkinnedMesh&&De.skinning===!1||!j.isSkinnedMesh&&De.skinning===!0||j.isInstancedMesh&&De.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&De.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&De.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&De.instancingMorph===!1&&j.morphTexture!==null||De.envMap!==Ge||X.fog===!0&&De.fog!==Ee||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==re.numPlanes||De.numIntersection!==re.numIntersection)||De.vertexAlphas!==nt||De.vertexTangents!==dt||De.morphTargets!==Fe||De.morphNormals!==ft||De.morphColors!==Ht||De.morphTargetsCount!==gt||De.numLightProbeGrids!==Gn(S.state.lightProbeGridArray)?_t=!0:(De.outputColorSpace!==Re||De.toneMapping!==Rt)&&(mn=!0):(_t=!0,De.__version=X.version);let Kt=De.currentProgram;(_t===!0||mn===!0)&&(Kt=mn===!0?Zr(X,U,j,Re,Rt):Li(X,U,j),F&&X.isNodeMaterial&&F.onUpdateProgram(X,Kt,De));let ai=!1,rn=!1,Vn=!1,vt=Kt.getUniforms(),Jt=De.uniforms;if(Se.useProgram(Kt.program)&&(ai=!0,rn=!0,Vn=!0),X.id!==J&&(J=X.id,rn=!0),ai||ie!==T){Se.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(O,"projectionMatrix",T.projectionMatrix),vt.setValue(O,"viewMatrix",T.matrixWorldInverse);let Xt=vt.map.cameraPosition;Xt!==void 0&&Xt.setValue(O,ut.setFromMatrixPosition(T.matrixWorld)),ht.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),ie!==T&&(ie=T,rn=!0,Vn=!0)}if(De.needsLights&&(Bt.state.sunShadowMap.length>0&&vt.setValue(O,"sunShadowMap",Bt.state.sunShadowMap,tt),Bt.state.directionalShadowMap.length>0&&vt.setValue(O,"directionalShadowMap",Bt.state.directionalShadowMap,tt),Bt.state.spotShadowMap.length>0&&vt.setValue(O,"spotShadowMap",Bt.state.spotShadowMap,tt),Bt.state.pointShadowMap.length>0&&vt.setValue(O,"pointShadowMap",Bt.state.pointShadowMap,tt)),j.isSkinnedMesh){vt.setOptional(O,j,"bindMatrix"),vt.setOptional(O,j,"bindMatrixInverse");let wt=j.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),vt.setValue(O,"boneTexture",wt.boneTexture,tt))}j.isBatchedMesh&&(vt.setOptional(O,j,"batchingTexture"),vt.setValue(O,"batchingTexture",j._matricesTexture,tt),vt.setOptional(O,j,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",j._indirectTexture,tt),vt.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",j._colorsTexture,tt));let gn=ee.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ae.update(j,ee,Kt),(rn||De.receiveShadow!==j.receiveShadow)&&(De.receiveShadow=j.receiveShadow,vt.setValue(O,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(Jt.envMapIntensity.value=U.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=D_()),rn){if(vt.setValue(O,"toneMappingExposure",P.toneMappingExposure),De.needsLights&&ts(Jt,Vn),Ee&&X.fog===!0&&se.refreshFogUniforms(Jt,Ee),se.refreshMaterialUniforms(Jt,X,B,Me,S.state.transmissionRenderTarget[T.id]),De.needsLights&&De.numLightProbeGrids>0){let wt=_,Xt=0;for(let Tn of S.state.lightProbeGridArray)Tn.texture!==null&&(wt.textures[Xt]=Tn.texture,wt.min[Xt]=Tn.boundingBox.min,wt.max[Xt]=Tn.boundingBox.max,wt.resolution[Xt]=Tn.resolution,Xt++);for(let Tn in wt)wt[Tn].length=Xt;Jt.probesSH.value=wt.textures,Jt.probesMin.value=wt.min,Jt.probesMax.value=wt.max,Jt.probesResolution.value=wt.resolution}jr.upload(O,nr(De),Jt,tt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(jr.upload(O,nr(De),Jt,tt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(O,"center",j.center),vt.setValue(O,"modelViewMatrix",j.modelViewMatrix),vt.setValue(O,"normalMatrix",j.normalMatrix),vt.setValue(O,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){let wt=X.uniformsGroups;for(let Xt=0,Tn=wt.length;Xt<Tn;Xt++){let is=wt[Xt];Ce.update(is,Kt),Ce.bind(is,Kt)}}return Kt}function ts(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function ns(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(T,U,ee){let X=Je.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Je.get(T.texture).__webglTexture=U,Je.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:ee,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let ee=Je.get(T);ee.__webglFramebuffer=U,ee.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,ee=0){le=T,G=U,k=ee;let X=null,j=!1,Ee=!1;if(T){let Re=Je.get(T);if(Re.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(O.FRAMEBUFFER,Re.__webglFramebuffer),ue.copy(T.viewport),Te.copy(T.scissor),_e=T.scissorTest,Se.viewport(ue),Se.scissor(Te),Se.setScissorTest(_e),J=-1;return}else if(Re.__webglFramebuffer===void 0)tt.setupRenderTarget(T);else if(Re.__hasExternalTextures)tt.rebindTextures(T,Je.get(T.texture).__webglTexture,Je.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let nt=T.depthTexture;if(Re.__boundDepthTexture!==nt){if(nt!==null&&Je.has(nt)&&(T.width!==nt.image.width||T.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(T)}}let Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ee=!0);let Ge=Je.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?X=Ge[U][ee]:X=Ge[U],j=!0):T.samples>0&&tt.useMultisampledRTT(T)===!1?X=Je.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?X=Ge[ee]:X=Ge,ue.copy(T.viewport),Te.copy(T.scissor),_e=T.scissorTest}else ue.copy(be).multiplyScalar(B).floor(),Te.copy(Xe).multiplyScalar(B).floor(),_e=We;if(ee!==0&&(X=W),Se.bindFramebuffer(O.FRAMEBUFFER,X)&&Se.drawBuffers(T,X),Se.viewport(ue),Se.scissor(Te),Se.setScissorTest(_e),j){let Re=Je.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Re.__webglTexture,ee)}else if(Ee){let Re=U;for(let Le=0;Le<T.textures.length;Le++){let Ge=Je.get(T.textures[Le]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Le,Ge.__webglTexture,ee,Re)}}else if(T!==null&&ee!==0){let Re=Je.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Re.__webglTexture,ee)}J=-1};function ri(T){let U=Je.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=ht.textureFormatReadable(T.format),U.__typeReadable=ht.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,ee,X,j,Ee,ke,Re=0){if(!(T&&T.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ke!==void 0&&(Le=Le[ke],Array.isArray(Le)&&(Le=Le[0])),Le){Se.bindFramebuffer(O.FRAMEBUFFER,Le);try{let Ge=T.textures[Re],nt=Ge.format,dt=Ge.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Re);let Fe=ri(Ge);if(Fe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-X&&ee>=0&&ee<=T.height-j&&O.readPixels(U,ee,X,j,ce.convert(nt),ce.convert(dt),Ee)}finally{let Ge=le!==null?Je.get(le).__webglFramebuffer:null;Se.bindFramebuffer(O.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,U,ee,X,j,Ee,ke,Re=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ke!==void 0&&(Le=Le[ke],Array.isArray(Le)&&(Le=Le[0])),Le)if(U>=0&&U<=T.width-X&&ee>=0&&ee<=T.height-j){Se.bindFramebuffer(O.FRAMEBUFFER,Le);let Ge=T.textures[Re],nt=Ge.format,dt=Ge.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Re);let Fe=ri(Ge);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ft),O.bufferData(O.PIXEL_PACK_BUFFER,Ee.byteLength,O.STREAM_READ),O.readPixels(U,ee,X,j,ce.convert(nt),ce.convert(dt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ht=le!==null?Je.get(le).__webglFramebuffer:null;Se.bindFramebuffer(O.FRAMEBUFFER,Ht);let Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Df(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ft),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ee),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ft),O.deleteSync(Rt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,ee=0){let X=Math.pow(2,-ee),j=Math.floor(T.image.width*X),Ee=Math.floor(T.image.height*X),ke=U!==null?U.x:0,Re=U!==null?U.y:0;tt.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,ee,0,0,ke,Re,j,Ee),Se.unbindTexture()},this.copyTextureToTexture=function(T,U,ee=null,X=null,j=0,Ee=0){let ke,Re,Le,Ge,nt,dt,Fe,ft,Ht,Rt=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(ee!==null)ke=ee.max.x-ee.min.x,Re=ee.max.y-ee.min.y,Le=ee.isBox3?ee.max.z-ee.min.z:1,Ge=ee.min.x,nt=ee.min.y,dt=ee.isBox3?ee.min.z:0;else{let vt=Math.pow(2,-j);ke=Math.floor(Rt.width*vt),Re=Math.floor(Rt.height*vt),T.isDataArrayTexture?Le=Rt.depth:T.isData3DTexture?Le=Math.floor(Rt.depth*vt):Le=1,Ge=0,nt=0,dt=0}X!==null?(Fe=X.x,ft=X.y,Ht=X.z):(Fe=0,ft=0,Ht=0);let Ct=ce.convert(U.format),gt=ce.convert(U.type),De;U.isData3DTexture?(tt.setTexture3D(U,0),De=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(tt.setTexture2DArray(U,0),De=O.TEXTURE_2D_ARRAY):(tt.setTexture2D(U,0),De=O.TEXTURE_2D),Se.activeTexture(O.TEXTURE0),Se.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),Se.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Se.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Bt=Se.getParameter(O.UNPACK_ROW_LENGTH),_t=Se.getParameter(O.UNPACK_IMAGE_HEIGHT),mn=Se.getParameter(O.UNPACK_SKIP_PIXELS),Kt=Se.getParameter(O.UNPACK_SKIP_ROWS),ai=Se.getParameter(O.UNPACK_SKIP_IMAGES);Se.pixelStorei(O.UNPACK_ROW_LENGTH,Rt.width),Se.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt.height),Se.pixelStorei(O.UNPACK_SKIP_PIXELS,Ge),Se.pixelStorei(O.UNPACK_SKIP_ROWS,nt),Se.pixelStorei(O.UNPACK_SKIP_IMAGES,dt);let rn=T.isDataArrayTexture||T.isData3DTexture,Vn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let vt=Je.get(T),Jt=Je.get(U),gn=Je.get(vt.__renderTarget),wt=Je.get(Jt.__renderTarget);Se.bindFramebuffer(O.READ_FRAMEBUFFER,gn.__webglFramebuffer),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Xt=0;Xt<Le;Xt++)rn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Je.get(T).__webglTexture,j,dt+Xt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Je.get(U).__webglTexture,Ee,Ht+Xt)),O.blitFramebuffer(Ge,nt,Ge+ke,nt+Re,Fe,ft,Fe+ke,ft+Re,O.DEPTH_BUFFER_BIT,O.NEAREST);Se.bindFramebuffer(O.READ_FRAMEBUFFER,null),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||Je.has(T)){let vt=Je.get(T),Jt=Je.get(U);Se.bindFramebuffer(O.READ_FRAMEBUFFER,R),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let gn=0;gn<Le;gn++)rn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,j,dt+gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,j),Vn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.__webglTexture,Ee,Ht+gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jt.__webglTexture,Ee),j!==0?O.blitFramebuffer(Ge,nt,Ge+ke,nt+Re,Fe,ft,Fe+ke,ft+Re,O.COLOR_BUFFER_BIT,O.NEAREST):Vn?O.copyTexSubImage3D(De,Ee,Fe,ft,Ht+gn,Ge,nt,ke,Re):O.copyTexSubImage2D(De,Ee,Fe,ft,Ge,nt,ke,Re);Se.bindFramebuffer(O.READ_FRAMEBUFFER,null),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Vn?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(De,Ee,Fe,ft,Ht,ke,Re,Le,Ct,gt,Rt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(De,Ee,Fe,ft,Ht,ke,Re,Le,Ct,Rt.data):O.texSubImage3D(De,Ee,Fe,ft,Ht,ke,Re,Le,Ct,gt,Rt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ee,Fe,ft,ke,Re,Ct,gt,Rt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ee,Fe,ft,Rt.width,Rt.height,Ct,Rt.data):O.texSubImage2D(O.TEXTURE_2D,Ee,Fe,ft,ke,Re,Ct,gt,Rt);Se.pixelStorei(O.UNPACK_ROW_LENGTH,Bt),Se.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t),Se.pixelStorei(O.UNPACK_SKIP_PIXELS,mn),Se.pixelStorei(O.UNPACK_SKIP_ROWS,Kt),Se.pixelStorei(O.UNPACK_SKIP_IMAGES,ai),Ee===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(De),Se.unbindTexture()},this.initRenderTarget=function(T){Je.get(T).__webglFramebuffer===void 0&&tt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?tt.setTextureCube(T,0):T.isData3DTexture?tt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?tt.setTexture2DArray(T,0):tt.setTexture2D(T,0),Se.unbindTexture()},this.resetState=function(){G=0,k=0,le=null,Se.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function Zu(i,e){if(e===Eu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xr||e===Za){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function bp(i){let e=new Map,t=new Map,n=i.clone();return xp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function xp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)xp(i.children[n],e.children[n],t)}var io=class extends Ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new al(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new al(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new xh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=$i.extractUrlBase(e);a=$i.resolveURL(l,this.path)}else a=$i.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ur(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Mp){try{a[xt.KHR_BINARY_GLTF]=new _h(e)}catch(h){s&&s(h);return}r=JSON.parse(a[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Th(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case xt.KHR_MATERIALS_UNLIT:a[h]=new nh;break;case xt.KHR_DRACO_MESH_COMPRESSION:a[h]=new vh(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:a[h]=new yh;break;case xt.KHR_MESH_QUANTIZATION:a[h]=new Sh;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function N_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Yt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},th=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ze(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Cn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Vs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new zs(u),l.distance=h;break;case"spot":l=new Ga(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},nh=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return wn}extendParams(e,t,n){let s=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Cn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(s)}},ih=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pt(r,r)}return Promise.all(s)}},rh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ah=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},oh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ch=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Cn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ut)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(r[0],r[1],r[2],Cn),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(r[0],r[1],r[2],Cn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ut)),Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},mh=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},gh=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},bh=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},al=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},xh=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ni.TRIANGLES&&l.mode!==ni.TRIANGLE_STRIP&&l.mode!==ni.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let x=new st,p=new z,m=new Qt,v=new z(1,1,1),y=new Fs(g.geometry,g.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,x.compose(p,m,v));let _=null;for(let M in c)if(M==="_COLOR_0"){let S=c[M];y.instanceColor=new qi(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let b=y.geometry;_=new Vt,_.name=b.name;for(let w in b.attributes)_.setAttribute(w,b.attributes[w]);for(let w in b.morphAttributes)_.morphAttributes[w]=b.morphAttributes[w];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let w of b.groups)_.addGroup(w.start,w.count,w.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),y.geometry=_}let S=c[M];_.setAttribute(M,new qi(S.array,S.itemSize,S.normalized))}Gt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Mp="glTF",no=12,_p={JSON:1313821514,BIN:5130562},_h=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,no),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-no,r=new DataView(e,no),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===_p.JSON){let l=new Uint8Array(e,no+a,o);this.content=n.decode(l)}else if(c===_p.BIN){let l=no+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=wh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=wh[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Yr[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}h(f)},o,l,Cn,d)})})}},yh=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Sh=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},ol=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,x=g-l,p=-2*f+3*d,m=f-d,v=1-p,y=m-d+h;for(let _=0;_!==o;_++){let M=a[x+_+o],S=a[x+_+c]*u,b=a[g+_+o],w=a[g+_]*u;r[_]=v*M+y*S+p*b+m*w}return r}},F_=new Qt,Mh=class extends ol{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return F_.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vp={9728:en,9729:kt,9984:hc,9985:Wr,9986:Ys,9987:kn},yp={33071:Zn,33648:Ar,10497:yi},$u={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},O_={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},Qu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function U_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function $s(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function k_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function B_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function z_(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eh(t.attributes):e=i.indices+":"+eh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+eh(i.targets[n]);return e}function eh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ah(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var V_=new st,Th=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new N_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new ks(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Va(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ur(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $s(r,o,s),Ii(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load($i.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=$u[s.type],o=Yr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new bn(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=$u[s.type],l=Yr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(f&&f!==h){let m=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(v);y||(x=new l(o,m*f,s.count*f/u),y=new Lr(x,f/u),t.cache.add(v,y)),p=new Dr(y,c,d%f/u,g)}else o===null?x=new l(s.count*c):x=new l(o,d,s.count*c),p=new bn(x,c,g);if(s.sparse!==void 0){let m=$u.SCALAR,v=Yr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,M=new v(a[1],y,s.sparse.count*m),S=new l(a[2],_,s.sparse.count*c);o!==null&&(p=new bn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let b=0,w=M.length;b<w;b++){let I=M[b];if(p.setX(I,S[b*c]),c>=2&&p.setY(I,S[b*c+1]),c>=3&&p.setZ(I,S[b*c+2]),c>=4&&p.setW(I,S[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=vp[d.magFilter]||kt,u.minFilter=vp[d.minFilter]||kn,u.wrapS=yp[d.wrapS]||yi,u.wrapT=yp[d.wrapT]||yi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==kt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,g){let x=f;t.isImageBitmapLoader===!0&&(x=function(p){let m=new cn(p);m.needsUpdate=!0,f(m)}),t.load($i.resolveURL(d,r.path),x,void 0,g)})})}let h=u.then(function(d){return l===!0&&o.revokeObjectURL(c),Ii(d,a),d.userData.mimeType=a.mimeType||G_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Fr,On.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ps,On.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let h=s[xt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new ze(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Cn),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Ut)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);let u=r.alphaMode||Qu.OPAQUE;if(u===Qu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Qu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new pt(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==wn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wn){let h=r.emissiveFactor;o.emissive=new ze().setRGB(h[0],h[1],h[2],Cn)}return r.emissiveTexture!==void 0&&a!==wn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Ii(h,r),t.associations.set(h,{materials:e}),r.extensions&&$s(s,h,r),h})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Sp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=z_(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Sp(new Vt,l,t),l.mode===ni.TRIANGLE_STRIP?d=d.then(f=>Zu(f,Za)):l.mode===ni.TRIANGLE_FAN&&(d=d.then(f=>Zu(f,Xr))),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?U_(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],p=a[f],m,v=l[f];if(p.mode===ni.TRIANGLES||p.mode===ni.TRIANGLE_STRIP||p.mode===ni.TRIANGLE_FAN||p.mode===void 0){let y=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&_?new Ca(x,v):new tn(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===ni.LINES)m=new Us(x,v);else if(p.mode===ni.LINE_STRIP)m=new Os(x,v);else if(p.mode===ni.LINE_LOOP)m=new Ia(x,v);else if(p.mode===ni.POINTS)m=new pi(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&B_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ii(m,r),p.extensions&&$s(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&$s(s,h[0],r),h[0];let d=new Nn;r.extensions&&$s(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(Qc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Gs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new st;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Pa(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],p=h[4],m=[];for(let y=0,_=d.length;y<_;y++){let M=d[y],S=f[y],b=g[y],w=x[y],I=p[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let P=n._createAnimationTracks(M,S,b,w,I);if(P)for(let L=0;L<P.length;L++)m.push(P[L])}let v=new Zi(r,void 0,m);return Ii(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,V_)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new z().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Nr:l.length>1?u=new Nn:l.length===1?u=l[0]:u=new Gt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Ii(u,r),r.extensions&&$s(n,u,r),r.matrix!==void 0){let h=new st;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Nn;n.name&&(r.name=s.createUniqueName(n.name)),Ii(r,n),n.extensions&&$s(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(bp(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof On||d instanceof cn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}bs[r.path]===bs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(bs[r.path]){case bs.weights:u=Ki;break;case bs.rotation:u=Yi;break;case bs.translation:case bs.scale:u=ms;break;default:n.itemSize===1?u=Ki:u=ms;break}let h=s.interpolation!==void 0?O_[s.interpolation]:Ds,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let x=new u(c[f]+"."+bs[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ah(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Yi?Mh:ol;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function H_(i,e,t){let n=e.attributes,s=new Pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),o.normalized){let u=Ah(Yr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new z,c=new z;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Ah(Yr[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Fn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Sp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=wh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return bt.workingColorSpace!==Cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),Ii(i,e),H_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?k_(i,e.targets,t):i})}var cl=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),y=0;y<m.length;++y){var _=m.charCodeAt(y);v[y]=_>96?_-97:_>64?_-39:_+4}for(var M=0,y=0;y<m.length;++y)v[M++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,M)}function c(m,v,y,_,M,S,b){var w=m.exports.sbrk,I=_+3&-4,P=w(I*M),L=w(S.length),F=new Uint8Array(m.exports.memory.buffer);F.set(S,L);var W=v(P,_,M,L,S.length);if(W==0&&b&&b(P,I,M),y.set(F.subarray(P,P+_*M)),w(P-w(0)),W!=0)throw new Error("Malformed buffer data: "+W)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(y){var _=y.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function g(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),y=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(y),M=h.length;M<m;++M)h[M]=f(_);for(var M=m;M<h.length;++M)h[M].object.postMessage({});h.length=m,URL.revokeObjectURL(_)}function x(m,v,y,_,M){for(var S=h[0],b=1;b<h.length;++b)h[b].pending<S.pending&&(S=h[b]);return new Promise(function(w,I){var P=new Uint8Array(y),L=++d;S.pending+=m,S.requests[L]={resolve:w,reject:I},S.object.postMessage({id:L,count:m,size:v,source:P,mode:_,filter:M},[P.buffer])})}function p(m){var v=m.data;self.ready.then(function(y){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);c(y,y.exports[v.mode],_,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,v,y,_,M){c(r,r.exports.meshopt_decodeVertexBuffer,m,v,y,_,r.exports[l[M]])},decodeIndexBuffer:function(m,v,y,_){c(r,r.exports.meshopt_decodeIndexBuffer,m,v,y,_)},decodeIndexSequence:function(m,v,y,_){c(r,r.exports.meshopt_decodeIndexSequence,m,v,y,_)},decodeGltfBuffer:function(m,v,y,_,M,S){c(r,r.exports[u[M]],m,v,y,_,r.exports[l[S]])},decodeGltfBufferAsync:function(m,v,y,_,M){return h.length>0?x(m,v,y,u[_],l[M]):a.then(function(){var S=new Uint8Array(m*v);return c(r,r.exports[u[_]],S,m,v,y,r.exports[l[M]]),S})}}})();var Qe=Object.freeze({EXTERIOR:"exterior",STARTING:"starting",REPLAY_PENDING:"replay-pending",PLAYING:"playing",ENDED:"ended",RETRY:"retry"});function W_(i){if(!i||typeof i!="object")return null;let e=typeof i.replayStartSec=="number"&&Number.isFinite(i.replayStartSec)&&i.replayStartSec>=0?i.replayStartSec:null,t=typeof i.durationSec=="number"?i.durationSec:i.duration,n=typeof t=="number"&&Number.isFinite(t)&&t>0?t:null;return e===null||n!==null&&e>=n?null:{replayStartSec:e,durationSec:n}}function wp(i,e){let t=i+1.25;return Number.isFinite(e)&&e>0?Math.min(Math.max(i+.1,e-.02),t):t}function q_(i,e){return Number.isFinite(i)&&Number.isFinite(e)&&i>=0&&e>=0&&Math.abs(i-e)<=.12}function X_(i,e,t=NaN){if(!Number.isFinite(i)||!Number.isFinite(e)||i<0||e<0)return!1;let n=e<=.05?0:Math.max(.05,e-.12),s=Math.min(e+.6,wp(e,t));return i>=n&&i<=s}function so(i,e,t){if(!Number.isFinite(i)||!Number.isFinite(e))return!1;let n=e<=.05?0:Math.max(.05,e-.12),s=wp(e,t);return i>=n&&i<=s}function Ap({video:i,roomStillImg:e,stillCanvas:t,videoUrl:n,timingUrl:s,roomStillUrl:r,onStateChange:a,onFeedbackMessage:o,onAnnounce:c}){let l=Qe.EXTERIOR,u=0,h=null,d=!1,f=!1,g=!1,x=!1,p=!1,m=!1,v=null,y=null,_=null,M=0,S=0,b=!1,w=0,I=null;function P(E){l=E,typeof a=="function"&&a(E)}function L(E){typeof o=="function"&&o(E||"")}function F(E){typeof c=="function"&&E&&c(E)}function W(){let E=p&&g,te=p&&!g&&x;e&&(e.hidden=!E),t&&(t.hidden=!te)}function R(E){p=!!E,W()}function V(){if(!(!t||!i||i.readyState<2||i.videoWidth<=0||i.videoHeight<=0))try{t.width=i.videoWidth,t.height=i.videoHeight;let E=t.getContext("2d");E&&(E.drawImage(i,0,0,t.width,t.height),x=!0,p&&W())}catch{}}function G(){M&&(window.clearTimeout(M),M=0)}function k(){S&&(window.clearTimeout(S),S=0,L(""))}function le(E){S||b||(S=window.setTimeout(()=>{E!==h||b||L(E.mode==="knock"&&!E.handoverCommitted?"\u6B63\u5728\u958B\u9580\uFF0C\u8ACB\u7A0D\u5019\u2026":"\u5F71\u7247\u7DE9\u885D\u4E2D\uFF0C\u8ACB\u7A0D\u5019\u2026")},750))}function J(E){if(E){if(E.vfcId&&typeof i.cancelVideoFrameCallback=="function"){try{i.cancelVideoFrameCallback(E.vfcId)}catch{}E.vfcId=0}E.rafId&&(window.cancelAnimationFrame(E.rafId),E.rafId=0),E.waitingForFrame=!1}}function ie(){u+=1,w+=1,b=!1,G(),k(),h&&(h.cancelled=!0,J(h),h=null),I=null}function ue(E){ie();try{i.pause()}catch{}R(!1),L(E),P(Qe.RETRY),F(E)}function Te(E,{keepRoomStill:te=!0}={}){ie();try{i.pause()}catch{}R(te),L(E||""),P(Qe.ENDED),F(E||"\u756B\u9762\u770B\u5B8C\u4E86\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3")}function _e(E){if(!(E!==u||!h||h.gen!==E||h.cancelled)){if(m=!0,h.mode==="replay"){Te("\u5F71\u7247\u9023\u7DDA\u4E0D\u7A69\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0});return}ue("\u5F71\u7247\u9023\u7DDA\u4E0D\u7A69\uFF0C\u8ACB\u518D\u6572\u4E00\u6B21")}}function H(E){G(),!(E!==u||b)&&(M=window.setTimeout(()=>{M=0,_e(E)},h?.handoverCommitted?12e3:6500))}function he(){if(v)return Promise.resolve(v);if(y)return y;let E=typeof AbortController=="function"?new AbortController:null,te=!1,se=0,de=null,Q=null,re=()=>{se&&(window.clearTimeout(se),se=0),y===de&&(y=null),_===Q&&(_=null)};return de=new Promise(Ae=>{let N=$=>{te||(te=!0,re(),Ae($))};Q=()=>{if(E)try{E.abort()}catch{}N(null)},_=Q,se=window.setTimeout(()=>{se=0,Q()},12e3);let ae;try{ae=E?fetch(s,{signal:E.signal}):fetch(s)}catch{N(null);return}Promise.resolve(ae).then($=>{if(!$||!$.ok)throw new Error(`HTTP ${$?$.status:"unknown"}`);return $.json()}).then($=>{let K=W_($);if(!K)throw new Error("Invalid visit timing payload");te||(v=K),N(K)}).catch(()=>{N(null)})}),y=de,de}function fe(){e&&e.naturalWidth>0&&(g=!0,p&&W())}function Me(){g=!1,p&&W()}function B(){if(!d&&i){d=!0,i.preload="auto",i.src=n;try{i.load()}catch{}}e&&r&&!f&&(f=!0,e.addEventListener("load",fe,{once:!0}),e.addEventListener("error",Me,{once:!0}),e.src=r)}function oe(){B(),he()}function pe(E){!E||E.gen!==u||E.cancelled||E.handoverCommitted||b||i.paused||i.readyState<2||i.seeking||E.mode==="replay"&&(!E.seekVerified||!so(i.currentTime,E.targetSec,i.duration))||(J(E),E.handoverCommitted=!0,I=i.currentTime,H(E.gen),k(),R(!1),L(""),P(Qe.PLAYING),F(E.mode==="replay"?"\u518D\u770B\u4E00\u6B21\u8056\u8A95\u8001\u516C\u516C":"\u8056\u8A95\u8001\u516C\u516C\u6253\u958B\u9580"))}function be(){let E=h;if(!E||E.gen!==u||E.cancelled||E.handoverCommitted||E.waitingForFrame||b||!E.playingFired||i.paused||i.ended||i.readyState<2||i.seeking||E.mode==="replay"&&(!E.seekVerified||!so(i.currentTime,E.targetSec,i.duration)))return;E.waitingForFrame=!0;let te=typeof i.requestVideoFrameCallback=="function",se=de=>{E.rafId=window.requestAnimationFrame(()=>{if(E.rafId=0,!(E.gen!==u||E.cancelled||E.handoverCommitted)){if(de>1){se(de-1);return}if(i.paused||i.ended||i.readyState<2||i.seeking||E.mode==="replay"&&(!E.seekVerified||!so(i.currentTime,E.targetSec,i.duration))){J(E);return}pe(E)}})};te?(E.vfcId=i.requestVideoFrameCallback(()=>{if(E.vfcId=0,!(E.gen!==u||E.cancelled||E.handoverCommitted)){if(i.paused||i.ended||i.seeking||i.readyState<2||E.mode==="replay"&&(!E.seekVerified||!so(i.currentTime,E.targetSec,i.duration))){J(E),be();return}pe(E)}}),se(2)):se(1)}function Xe(E,te,se){return{gen:E,mode:te,targetSec:se,playingFired:!1,seekRequested:!1,seekVerified:te==="knock",seekFallbackRetried:!1,waitingForFrame:!1,handoverCommitted:!1,cancelled:!1,vfcId:0,rafId:0}}function We(E){return!E||E.mode!=="replay"||!E.seekRequested?!1:E.seekVerified?so(i.currentTime,E.targetSec,i.duration):X_(i.currentTime,E.targetSec,i.duration)}function Z(){Te("\u5F71\u7247\u8DF3\u8F49\u5931\u6557\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0})}function ge(E){if(!(E.targetSec<=3&&i.currentTime<E.targetSec&&(i.currentTime<.1||E.seekFallbackRetried&&!i.paused))){if(!E.seekFallbackRetried&&i.readyState>=1){E.seekFallbackRetried=!0;try{i.currentTime=E.targetSec;return}catch{}}Z()}}function we(E){return E.mode==="replay"&&i.readyState>=1&&Number.isFinite(i.duration)&&i.duration>0&&E.targetSec>=i.duration-.05?(Te("\u66AB\u6642\u7121\u6CD5\u91CD\u64AD\u9019\u6BB5\u756B\u9762\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0}),!0):!1}function Ve(){if(!v)return null;let E=v.replayStartSec;return Number.isFinite(i.duration)&&i.duration>0&&E>=i.duration-.05?null:E}function Ue(){if(l!==Qe.EXTERIOR&&l!==Qe.RETRY)return!1;B(),v||he(),ie();let E=u,te=Xe(E,"knock",0);if(h=te,R(!1),L(""),P(Qe.STARTING),F("\u6B63\u5728\u6572\u9580"),m||i.error){m=!1;try{i.load()}catch{}}else if(i.readyState>=1&&i.currentTime>.05)try{i.currentTime=0}catch{}H(E),le(te);let se=w;try{let de=i.play();de&&typeof de.then=="function"&&de.then(()=>{se===w&&!i.paused&&i.readyState>=2&&(te.playingFired=!0,be())},()=>{se===w&&ue("\u9580\u66AB\u6642\u6C92\u6709\u56DE\u61C9\uFF0C\u518D\u6572\u4E00\u6B21")})}catch{se===w&&ue("\u9580\u66AB\u6642\u6C92\u6709\u56DE\u61C9\uFF0C\u518D\u6572\u4E00\u6B21")}return!0}function ut(){if(l!==Qe.ENDED)return!1;B();let E=Ve();if(E===null)return he(),V(),R(g||x),L("\u66AB\u6642\u9084\u6C92\u6E96\u5099\u597D\u91CD\u64AD\uFF0C\u8ACB\u518D\u770B\u4E00\u6B21"),P(Qe.ENDED),F("\u66AB\u6642\u9084\u6C92\u6E96\u5099\u597D\u91CD\u64AD\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3"),!1;V(),ie();let te=u,se=Xe(te,"replay",E);if(h=se,R(!0),L(""),P(Qe.REPLAY_PENDING),F("\u518D\u770B\u4E00\u6B21"),m||i.error){m=!1;try{i.load()}catch{}}try{i.currentTime=E,i.readyState>=1&&(se.seekRequested=!0)}catch{}se.seekRequested&&i.readyState>=1&&!i.seeking&&We(se)&&(se.seekVerified=!0),H(te),le(se);let de=w;try{let Q=i.play();Q&&typeof Q.then=="function"&&Q.then(()=>{de===w&&!i.paused&&i.readyState>=2&&(se.playingFired=!0,se.mode==="replay"&&se.seekRequested&&!se.seekVerified&&!i.seeking&&We(se)&&(se.seekVerified=!0),be())},()=>{de===w&&Te("\u66AB\u6642\u7121\u6CD5\u64AD\u653E\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0})})}catch{de===w&&Te("\u66AB\u6642\u7121\u6CD5\u64AD\u653E\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0})}return!0}function je(){h&&(w+=1,b=!0,G(),k(),J(h),i.pause())}async function rt(){if(!b||!h)return!0;let E=h,te=++w;b=!1,I=i.currentTime,H(E.gen),le(E);try{return i.paused&&await i.play(),te!==w||E!==h?null:(E.handoverCommitted||(!i.paused&&i.readyState>=2&&(E.playingFired=!0),be()),!0)}catch{return te!==w||E!==h?null:(b=!0,G(),k(),!1)}}function ct(){ie();try{i.pause()}catch{}if(i.readyState>=1)try{i.currentTime=0}catch{}R(!1),L(""),P(Qe.EXTERIOR)}function et(E){if(E.mode!=="replay"||E.seekVerified||E.seekRequested||i.readyState<1)return!1;if(we(E))return!0;if(q_(i.currentTime,E.targetSec))E.seekRequested=!0,i.seeking||(E.seekVerified=!0);else try{i.currentTime=E.targetSec,E.seekRequested=!0}catch{}return!1}function O(E){return E.seekRequested?!0:i.readyState<1||et(E)?!1:E.seekVerified}function Et(){let E=h;if(!(!E||E.gen!==u||E.cancelled||E.handoverCommitted)){if(E.mode==="replay"){if(we(E))return;et(E)}else if(i.currentTime>.75&&i.readyState>=1)try{i.currentTime=0}catch{}}}function Mt(){let E=h;if(!(!E||E.gen!==u||E.cancelled||E.handoverCommitted)){if(E.mode==="replay"){if(i.seeking||!O(E))return;We(E)?(E.seekVerified=!0,be()):ge(E);return}be()}}function ht(){let E=h;if(!(!E||E.gen!==u||E.cancelled||E.handoverCommitted)){if(E.mode==="replay"){if(!O(E))return;!E.seekVerified&&!i.seeking&&We(E)&&(E.seekVerified=!0)}be()}}function Se(){let E=h;if(!(!E||E.gen!==u||E.cancelled)){if(E.handoverCommitted){I=i.currentTime,H(E.gen),k();return}if(E.playingFired=!0,E.mode==="replay"&&!i.seeking){if(!O(E))return;if(!We(E)){ge(E);return}E.seekVerified=!0}be()}}function jt(){let E=h;if(!(!E||E.gen!==u||E.cancelled)){if(l===Qe.REPLAY_PENDING){if(!i.seeking){if(!O(E))return;if(!We(E)){ge(E);return}E.playingFired&&(E.seekVerified=!0,be())}return}if(l===Qe.STARTING){be();return}l===Qe.PLAYING&&!i.paused&&(I===null||Math.abs(i.currentTime-I)>=.01)&&(I=i.currentTime,H(E.gen),i.readyState>=3&&k())}}function Je(){let E=h;!E||E.gen!==u||E.cancelled||((!E.handoverCommitted||i.readyState<3)&&le(E),M||H(E.gen))}function tt(){let E=h;if(!(!E||E.gen!==u||E.cancelled)){if(!E.handoverCommitted){E.mode==="replay"?Z():(m=!0,ue("\u5F71\u7247\u66AB\u6642\u7121\u6CD5\u64AD\u653E\uFF0C\u518D\u6572\u4E00\u6B21"));return}V(),ie(),R(!1),L(""),P(Qe.ENDED),F("\u756B\u9762\u770B\u5B8C\u4E86\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3"),v||he()}}function C(){m=!0;let E=h;if(!(!E||E.gen!==u||E.cancelled)){if(E.mode==="replay"){Te("\u5F71\u7247\u8F09\u5165\u5931\u6557\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0});return}ue("\u5F71\u7247\u8F09\u5165\u5931\u6557\uFF0C\u518D\u6572\u4E00\u6B21")}}let A=[["loadedmetadata",Et],["seeked",Mt],["loadeddata",ht],["canplay",ht],["playing",Se],["timeupdate",jt],["waiting",Je],["stalled",Je],["ended",tt],["error",C]];for(let E=0;E<A.length;E+=1){let[te,se]=A[E];i.addEventListener(te,se)}function q(){ct(),_&&_(),e&&(e.removeEventListener("load",fe),e.removeEventListener("error",Me));for(let E=0;E<A.length;E+=1){let[te,se]=A[E];i.removeEventListener(te,se)}}return{prefetchAtBend:oe,startKnock:Ue,startReplay:ut,pauseForBackground:je,resumeFromBackground:rt,reset:ct,dispose:q,getState:()=>l,canKnock:()=>l===Qe.EXTERIOR||l===Qe.RETRY,isIndoorActive:()=>l===Qe.STARTING||l===Qe.REPLAY_PENDING||l===Qe.PLAYING||l===Qe.ENDED}}var Tp=Object.freeze(["\u9806\u66A2","\u6709\u505C\u9813\u6216\u756B\u9762\u8DF3\u52D5","\u5C1A\u672A\u5207\u63DB"]),Eh=200,j_=12,K_=16,Ep=64,Rp=32,Cp="assets/visit-santa3d.mp4",Y_=864e5,J_=6e4;function Qs(i,e=2){if(typeof i!="number"||!Number.isFinite(i))return null;let t=10**e;return Math.round(i*t)/t}function Rh(i,e,t=3){return typeof i!="number"||!Number.isFinite(i)||i<0||i>e?null:Qs(i,t)}function Pp(i,e){return typeof i!="string"?"":i.trim().replace(/[\x00-\x1f\x7f]/g,"").slice(0,e)}function ro(i,e,t){for(i.push(e);i.length>t;)i.shift()}function ao(i){if(!Array.isArray(i)||i.length===0)return null;let e=i.filter(n=>typeof n=="number"&&Number.isFinite(n)).sort((n,s)=>n-s);if(e.length===0)return null;let t=Math.floor(e.length/2);return e.length%2===1?e[t]:(e[t-1]+e[t])*.5}function Ph(i,e){return typeof i=="number"&&typeof e=="number"&&i>e?"landscape":"portrait"}function Ch(i){if(typeof i!="string"||!i)return"";let e=i.indexOf("assets/");return e>=0?i.slice(e).split(/[?#]/)[0]:i.split(/[?#]/)[0]}function Z_(i){if(!/^(?:0|[1-9]\d{0,2})$/.test(i))return!1;let e=Number(i);return e>=0&&e<=255}function $_(i){if(typeof i!="string"||!i)return!1;if(i==="127.0.0.1")return!0;let e=i.split(".");if(e.length!==4||!e.every(Z_))return!1;let t=Number(e[0]),n=Number(e[1]);return t===10||t===172&&n>=16&&n<=31||t===192&&n===168}function Q_(i){if(!i||typeof i.href!="string")return null;let e,t;try{e=new URL(i.href),t=new URL("ipad-check",e)}catch{return null}return e.protocol!=="http:"&&e.protocol!=="https:"||!$_(e.hostname)||t.origin!==e.origin||!/^\/[A-Za-z0-9_-]{24}\/(?:prototype\/)?ipad-check$/.test(t.pathname)?null:t.href}function ev(i){let e=typeof window<"u"&&typeof window.Event=="function"?window.Event:typeof Event=="function"?Event:null;return!!(e&&i instanceof e&&i.type==="click"&&i.isTrusted===!0)}function Ih(i=typeof navigator<"u"?navigator:null,e=typeof window<"u"?window:null){let t=i&&typeof i.userAgent=="string"?i.userAgent:"",n=i&&typeof i.platform=="string"?i.platform:"",s=i&&typeof i.maxTouchPoints=="number"&&Number.isFinite(i.maxTouchPoints)?Math.max(0,Math.min(20,Math.trunc(i.maxTouchPoints))):0,r=!1;if(e&&typeof e.matchMedia=="function")try{r=!!e.matchMedia("(pointer: coarse)").matches}catch{r=!1}let a=s>0||r||!!(e&&"ontouchstart"in e),o=/Safari\//i.test(t)&&!/CriOS|FxiOS|EdgiOS|OPiOS|Chrome|Chromium|Edg|OPR|Firefox|Fennec|SamsungBrowser|UCBrowser|DuckDuckGo/i.test(t),c=/\biPad\b/i.test(t)||n==="iPad"||(/Macintosh/i.test(t)||n==="MacIntel")&&s>1,l=e&&typeof e.devicePixelRatio=="number"&&Number.isFinite(e.devicePixelRatio)?e.devicePixelRatio:1,u=Math.max(.25,Math.min(8,Qs(l,2)||1)),h="desktop-or-other";return c&&a&&(h=o?"safari-ipad-like-touch":"ipad-like-touch-non-safari"),{hasTouch:a,maxTouchPoints:s,isSafari:o,isAppleTabletLike:c,devicePixelRatio:u,environmentHint:h}}function Ip(){let i=typeof window<"u"&&typeof window.innerWidth=="number"&&window.innerWidth>0?Math.round(window.innerWidth):1,e=typeof window<"u"&&typeof window.innerHeight=="number"&&window.innerHeight>0?Math.round(window.innerHeight):1;return{width:Math.max(1,Math.min(16384,i)),height:Math.max(1,Math.min(16384,e)),orientation:Ph(i,e)}}function Lp(){return{walkCount:0,completedCount:0,frameDeltasMs:[],renderCalls:[],renderTriangles:[]}}function Dp(i){let e=i.frameDeltasMs.filter(r=>typeof r=="number"&&Number.isFinite(r)&&r>0),t=ao(e),n=t!==null&&t>0?Qs(t,2):null,s=n!==null&&n>0?Qs(1e3/n,2):null;return{walkCount:i.walkCount,completedCount:i.completedCount,sampleCount:i.frameDeltasMs.length,frameDeltasMs:i.frameDeltasMs.slice(),medianDeltaMs:n,medianFps:s,...i.renderCalls.length?{callsMed:ao(i.renderCalls),callsMax:Math.max(...i.renderCalls),trisMed:ao(i.renderTriangles),trisMax:Math.max(...i.renderTriangles)}:{}}}function Np(i){return i.medianFps===null?i.walkCount>0?`\u5DF2\u8D70 ${i.walkCount} \u6B21\uFF08\u7121\u6709\u6548\u5E40\u9593\u9694\uFF09`:"\u5C1A\u672A\u6B65\u884C":`${i.medianFps} fps\uFF08\u4E2D\u4F4D delta ${i.medianDeltaMs} ms\uFF0C${i.sampleCount} \u5E40\uFF0C\u5B8C\u6210 ${i.completedCount} \u6B21\uFF09`}function Jr(i){return typeof i=="number"&&Number.isFinite(i)?`${i.toFixed(2)}s`:"\u2014"}function tv(i){return i.environmentHint==="safari-ipad-like-touch"?"Safari \u985E iPad \u89F8\u63A7\u7279\u5FB5\uFF08\u50C5\u4F9D\u700F\u89BD\u5668\u7279\u5FB5\u5224\u65B7\uFF0C\u975E\u5BE6\u6A5F\u8B49\u660E\uFF09":i.environmentHint==="ipad-like-touch-non-safari"?"\u975E Safari \u985E iPad \u89F8\u63A7\u7279\u5FB5\uFF08\u50C5\u4F9D\u700F\u89BD\u5668\u7279\u5FB5\u5224\u65B7\uFF0C\u975E\u5BE6\u6A5F\u8B49\u660E\uFF09":"\u684C\u9762\u6216\u5176\u4ED6\u700F\u89BD\u5668\u8A3A\u65B7\u74B0\u5883"}function nv({name:i,legendText:e,options:t,fieldAttr:n,onChange:s}){let r=document.createElement("fieldset");r.className="ipad-check-fieldset",r.dataset.ipadField=n;let a=document.createElement("legend");a.className="ipad-check-legend",a.textContent=e,r.appendChild(a);let o=document.createElement("div");o.className="ipad-check-choices";let c=[];for(let l=0;l<t.length;l+=1){let u=t[l],h=document.createElement("label");h.className="ipad-check-choice";let d=document.createElement("input");d.type="radio",d.name=i,d.value=u,d.required=!0,d.addEventListener("change",()=>{d.checked&&s(u)});let f=document.createElement("span");f.textContent=u,h.appendChild(d),h.appendChild(f),o.appendChild(h),c.push(d)}return r.appendChild(o),{fieldset:r,inputs:c}}function Fp({stageEl:i,videoEl:e,videoUrl:t=Cp,nowFn:n=()=>performance.now()}){let s=Ip(),r=Ch(t)||Cp,a=!1,o=!1,c=null,l=!1,u="loading",h="exterior",d=null,f=null,g={first:Lp(),second:Lp()},x={videoAsset:r,routeCount:0,initialStarts:0,initialCompletes:0,replayStarts:0,replayEnds:0,replayCompletes:0,currentConsecutiveReplays:0,maxConsecutiveReplays:0,threeConsecutiveReplaysAchieved:!1,sameVideoVerified:!1,lastInitial:null,replays:[]},p=null,m="",v={initialOrientation:s.orientation,initialWidth:s.width,initialHeight:s.height,currentOrientation:s.orientation,currentWidth:s.width,currentHeight:s.height,transitionCount:0,transitions:[]},y={ipadModel:"",ipadosVersion:""},_={rotationImpression:""},M=!1,S=!1,b=null,w=null,I=null,P=null,L=null,F=null,W=null,R=null,V=null,G=null,k=Object.create(null);function le(){return n()}function J(Z){if(e&&Z!==e)return!1;let ge=Ch(Z&&(Z.currentSrc||Z.src)||r);return!!ge&&ge===(m||r)}function ie(Z){return!Z||typeof Z.currentTime!="number"?null:Rh(Z.currentTime,3600,3)}function ue(Z){return!Z||typeof Z.duration!="number"||Z.duration<=0?null:Rh(Z.duration,3600,3)}function Te(){let Z=Dp(g.first),ge=Dp(g.second),we=Ih();return{schemaVersion:1,recordedAtIso:new Date().toISOString(),navigationToEntryMs:c,walkLegs:{first:Z,second:ge},visit:{videoAsset:x.videoAsset,routeCount:x.routeCount,initialStarts:x.initialStarts,initialCompletes:x.initialCompletes,replayStarts:x.replayStarts,replayEnds:x.replayEnds,replayCompletes:x.replayCompletes,currentConsecutiveReplays:x.currentConsecutiveReplays,maxConsecutiveReplays:x.maxConsecutiveReplays,threeConsecutiveReplaysAchieved:x.threeConsecutiveReplaysAchieved,sameVideoVerified:x.sameVideoVerified,lastInitial:x.lastInitial?{...x.lastInitial}:null,replays:x.replays.map(Ve=>({...Ve}))},viewport:{initialOrientation:v.initialOrientation,initialWidth:v.initialWidth,initialHeight:v.initialHeight,currentOrientation:v.currentOrientation,currentWidth:v.currentWidth,currentHeight:v.currentHeight,transitionCount:v.transitionCount,transitions:v.transitions.map(Ve=>({...Ve}))},clientCapabilities:we,manualInfo:{ipadModel:Pp(y.ipadModel,Ep),ipadosVersion:Pp(y.ipadosVersion,Rp)},subjective:{rotationImpression:_.rotationImpression}}}function _e(Z,ge){W&&(W.dataset.statusKind=Z,W.textContent=ge)}function H(){if(!S||!a)return;let Z=Te();if(k.navToEntry&&(k.navToEntry.textContent=Z.navigationToEntryMs!==null?`${Z.navigationToEntryMs} ms`:"\u5C1A\u672A\u5B8C\u6210"),k.legFirstFps&&(k.legFirstFps.textContent=Np(Z.walkLegs.first)),k.legSecondFps&&(k.legSecondFps.textContent=Np(Z.walkLegs.second)),k.routeCount&&(k.routeCount.textContent=`${Z.visit.routeCount} \u6B21`),k.replayProgress){let ge=Math.min(Z.visit.currentConsecutiveReplays,3),we=Z.visit.threeConsecutiveReplaysAchieved?`\uFF08\u5DF2\u9054\u6210\u5BA4\u5167\u9023\u7E8C\u5B8C\u6574\u91CD\u64AD 3 \u6B21\uFF0C\u6700\u9AD8\u9023\u7E8C ${Z.visit.maxConsecutiveReplays} \u6B21\uFF09`:"\uFF08\u9700\u65BC\u5BA4\u5167\u9023\u7E8C\u5B8C\u6574\u91CD\u64AD 3 \u6B21\uFF09";k.replayProgress.textContent=`${ge}/3${we}`}if(k.replaySummary){let ge=Z.visit.replayStarts===0?"\u5C1A\u672A\u91CD\u64AD":Z.visit.sameVideoVerified?"\u662F":"\u5426";k.replaySummary.textContent=`\u958B\u59CB ${Z.visit.replayStarts} \u6B21\uFF0F\u5B8C\u6574 ${Z.visit.replayCompletes} \u6B21\uFF0F\u7D50\u675F ${Z.visit.replayEnds} \u6B21\uFF08\u540C\u652F\u5F71\u7247\uFF1A${ge}\uFF09`}if(k.videoTimes){let ge=Z.visit.lastInitial?`\u521D\u59CB ${Jr(Z.visit.lastInitial.playTimeSec)} \u2192 ${Jr(Z.visit.lastInitial.endTimeSec)}\uFF08\u5168\u9577 ${Jr(Z.visit.lastInitial.durationSec)}\uFF09`:"\u521D\u59CB \u2014",we=Z.visit.replays.length>0?Z.visit.replays[Z.visit.replays.length-1]:null,Ve=we?`\u6700\u8FD1\u91CD\u64AD #${we.index}\uFF08${we.status}\uFF09${Jr(we.playTimeSec)} \u2192 ${Jr(we.endTimeSec)}`:"\u91CD\u64AD \u2014";k.videoTimes.textContent=`${ge}\uFF1B${Ve}`}if(k.orientationSummary&&(k.orientationSummary.textContent=`\u521D\u59CB ${Z.viewport.initialOrientation}\uFF08${Z.viewport.initialWidth}\xD7${Z.viewport.initialHeight}\uFF09\uFF5C\u76EE\u524D ${Z.viewport.currentOrientation}\uFF08${Z.viewport.currentWidth}\xD7${Z.viewport.currentHeight}\uFF09\uFF5C\u5207\u63DB ${Z.viewport.transitionCount} \u6B21`),k.orientationList)if(k.orientationList.textContent="",Z.viewport.transitions.length===0){let ge=document.createElement("li");ge.textContent="\u76EE\u524D\u5C1A\u672A\u5207\u63DB\u6A6B\u76F4\u5411",k.orientationList.appendChild(ge)}else for(let ge=0;ge<Z.viewport.transitions.length;ge+=1){let we=Z.viewport.transitions[ge],Ve=document.createElement("li");Ve.textContent=`#${ge+1} ${we.fromOrientation} \u2192 ${we.toOrientation}\uFF08${we.viewportWidth}\xD7${we.viewportHeight}\uFF09\uFF5C${we.roadState}/${we.visitState}\uFF5C\u7247\u6642 ${Jr(we.videoCurrentTimeSec)}`,k.orientationList.appendChild(Ve)}if(k.capabilities){let ge=Z.clientCapabilities;k.capabilities.textContent=`${tv(ge)}\uFF5C\u89F8\u63A7\uFF1A${ge.hasTouch?"\u6709":"\u7121"}\uFF08${ge.maxTouchPoints} \u9EDE\uFF09\uFF5CSafari\uFF1A${ge.isSafari?"\u662F":"\u5426"}\uFF5C\u985E Apple \u5E73\u677F\uFF1A${ge.isAppleTabletLike?"\u662F":"\u5426"}\uFF5CDPR ${ge.devicePixelRatio}`}V&&(V.textContent=JSON.stringify(Z,null,2))}function he(Z){!S||!a||(o=!!Z,I.hidden=!o,w.setAttribute("aria-expanded",o?"true":"false"),o?(H(),P&&P.focus({preventScroll:!0})):w&&w.focus({preventScroll:!0}))}async function fe(Z){if(Z&&typeof Z.preventDefault=="function"&&Z.preventDefault(),M)return;if(!Tp.includes(_.rotationImpression)){_e("validation","\u8ACB\u5148\u9078\u64C7\u300C\u6A6B\u76F4\u5411\u5207\u63DB\u756B\u9762\u9AD4\u611F\u300D\u3002"),G&&G.inputs[0]&&G.inputs[0].focus({preventScroll:!0});return}let ge=Te(),we=JSON.stringify(ge);V&&(V.textContent=JSON.stringify(ge,null,2));let Ve=typeof window<"u"?Q_(window.location):null;if(!Ve){R&&(R.open=!0),_e("error","\u76EE\u524D\u975E\u672C\u6A5F\u9810\u89BD\u4F3A\u670D\u5668\u9023\u7DDA\uFF0C\u7121\u6CD5\u5132\u5B58\u6A94\u6848\uFF1B\u4ECD\u53EF\u76F4\u63A5\u95B1\u8B80\u4E0B\u65B9\u700F\u89BD\u5668\u91CF\u6E2C\u7D50\u679C\u3002");return}M=!0,F&&(F.disabled=!0),_e("pending","\u6B63\u5728\u5132\u5B58\u672C\u6A5F\u7D50\u679C\u2026");try{let Ue=await fetch(Ve,{method:"POST",headers:{"Content-Type":"application/json"},body:we,credentials:"omit"});Ue.status===204?_e("success","\u5DF2\u5132\u5B58\u672C\u6A5F\u9A57\u6536\u7D50\u679C\uFF08204\uFF09\u3002"):Ue.status===404?(R&&(R.open=!0),_e("disabled","\u4F3A\u670D\u5668\u672A\u555F\u7528\u672C\u6A5F\u5132\u5B58\u7AEF\u9EDE\uFF08404\uFF0C\u9700\u8A2D\u5B9A\u7D55\u5C0D\u8DEF\u5F91\u74B0\u5883\u8B8A\u6578 LIME_IPAD_REPORT_FILE\uFF09\uFF1B\u4ECD\u53EF\u76F4\u63A5\u95B1\u8B80\u4E0B\u65B9\u700F\u89BD\u5668\u91CF\u6E2C\u7D50\u679C\u3002")):(R&&(R.open=!0),_e("error",`\u672C\u6A5F\u5132\u5B58\u5931\u6557\uFF08HTTP ${Ue.status}\uFF09\uFF1B\u4ECD\u53EF\u76F4\u63A5\u95B1\u8B80\u4E0B\u65B9\u700F\u89BD\u5668\u91CF\u6E2C\u7D50\u679C\u3002`))}catch{R&&(R.open=!0),_e("error","\u7121\u6CD5\u9023\u7DDA\u81F3\u672C\u6A5F\u5132\u5B58\u7AEF\u9EDE\uFF1B\u4ECD\u53EF\u76F4\u63A5\u95B1\u8B80\u4E0B\u65B9\u700F\u89BD\u5668\u91CF\u6E2C\u7D50\u679C\u3002")}finally{M=!1,F&&(F.disabled=!1)}}function Me(Z,ge,we,Ve,Ue=!1){let ut=document.createElement("div");ut.className="ipad-check-row";let je=document.createElement("dt");je.className="ipad-check-dt",je.textContent=ge;let rt=document.createElement("dd");if(rt.className="ipad-check-dd",Ue){let ct=document.createElement("ul");ct.className="ipad-check-transition-list",ct.dataset.ipadField=we,rt.appendChild(ct),k[Ve]=ct}else rt.dataset.ipadField=we,k[Ve]=rt;ut.appendChild(je),ut.appendChild(rt),Z.appendChild(ut)}function B(){if(S||typeof document>"u")return;let Z=i||document.body;if(!Z)return;S=!0,b=document.createElement("div"),b.id="ipad-check-root",b.className="ipad-check-root",b.hidden=!0,w=document.createElement("button"),w.type="button",w.id="ipad-check-toggle",w.className="ipad-check-toggle",w.textContent="\u8A18\u9304\u771F\u6A5F\u9A57\u6536",w.setAttribute("aria-expanded","false"),w.setAttribute("aria-controls","ipad-check-panel"),w.addEventListener("click",()=>{he(!o)}),I=document.createElement("section"),I.id="ipad-check-panel",I.className="ipad-check-panel",I.hidden=!0,I.setAttribute("role","region"),I.setAttribute("aria-labelledby","ipad-check-title");let ge=document.createElement("div");ge.className="ipad-check-header";let we=document.createElement("h2");we.id="ipad-check-title",we.className="ipad-check-title",we.textContent="\u771F\u6A5F\u9A57\u6536\u7D00\u9304\uFF08\u6210\u4EBA\u7528\uFF09",P=document.createElement("button"),P.type="button",P.className="ipad-check-close",P.textContent="\u6536\u5408",P.setAttribute("aria-label","\u6536\u5408\u771F\u6A5F\u9A57\u6536\u9762\u677F"),P.addEventListener("click",()=>{he(!1)}),ge.appendChild(we),ge.appendChild(P),I.appendChild(ge);let Ve=document.createElement("dl");Ve.className="ipad-check-dl",Me(Ve,"\u5C0E\u89BD\u81F3\u6751\u53E3\u8017\u6642","nav-to-entry","navToEntry"),Me(Ve,"\u7B2C\u4E00\u6BB5\u6B65\u884C FPS","leg-first-fps","legFirstFps"),Me(Ve,"\u7B2C\u4E8C\u6BB5\u6B65\u884C FPS","leg-second-fps","legSecondFps"),Me(Ve,"\u5B8C\u6574\u9020\u8A2A\u6B21\u6578\uFF08\u4E0D\u542B\u91CD\u64AD\uFF09","route-count","routeCount"),Me(Ve,"\u5BA4\u5167\u9023\u7E8C\u91CD\u64AD\u9032\u5EA6","replay-progress","replayProgress"),Me(Ve,"\u91CD\u64AD\u7D00\u9304\uFF0F\u540C\u652F\u5F71\u7247","replay-summary","replaySummary"),Me(Ve,"\u5F71\u7247\u6642\u9593\uFF08\u521D\u59CB\uFF0F\u91CD\u64AD\uFF09","video-times","videoTimes"),Me(Ve,"\u6A6B\u76F4\u5411\u72C0\u614B","orientation-summary","orientationSummary"),Me(Ve,"\u6A6B\u76F4\u5411\u5207\u63DB\u660E\u7D30","orientation-list","orientationList",!0),Me(Ve,"\u88DD\u7F6E\u8207\u700F\u89BD\u5668\u7279\u5FB5","capabilities","capabilities"),I.appendChild(Ve),L=document.createElement("form"),L.className="ipad-check-form",L.noValidate=!0,L.addEventListener("submit",Et=>{Et.preventDefault()});let Ue=document.createElement("div");Ue.className="ipad-check-inputs";let ut=document.createElement("label");ut.className="ipad-check-input-label",ut.textContent="iPad \u6A5F\u578B\uFF08\u9078\u586B\uFF09";let je=document.createElement("input");je.type="text",je.name="ipadModel",je.className="ipad-check-text-input",je.maxLength=Ep,je.placeholder="\u4F8B\u5982 iPad Air 5",je.autocomplete="off",je.addEventListener("input",()=>{y.ipadModel=je.value,V&&(V.textContent=JSON.stringify(Te(),null,2))}),ut.appendChild(je);let rt=document.createElement("label");rt.className="ipad-check-input-label",rt.textContent="iPadOS \u7248\u672C\uFF08\u9078\u586B\uFF09";let ct=document.createElement("input");ct.type="text",ct.name="ipadosVersion",ct.className="ipad-check-text-input",ct.maxLength=Rp,ct.placeholder="\u4F8B\u5982 18.3",ct.autocomplete="off",ct.addEventListener("input",()=>{y.ipadosVersion=ct.value,V&&(V.textContent=JSON.stringify(Te(),null,2))}),rt.appendChild(ct),Ue.appendChild(ut),Ue.appendChild(rt),L.appendChild(Ue),G=nv({name:"rotationImpression",legendText:"\u6A6B\u76F4\u5411\u5207\u63DB\u756B\u9762\u9AD4\u611F\uFF08\u5FC5\u9078\uFF09",options:Tp,fieldAttr:"rotation-impression",onChange:Et=>{_.rotationImpression=Et,V&&(V.textContent=JSON.stringify(Te(),null,2))}}),L.appendChild(G.fieldset);let et=document.createElement("div");et.className="ipad-check-actions",F=document.createElement("button"),F.type="button",F.id="ipad-check-save",F.className="ipad-check-save",F.textContent="\u5132\u5B58\u672C\u6A5F\u7D50\u679C",F.addEventListener("click",fe),et.appendChild(F),W=document.createElement("p"),W.className="ipad-check-status",W.setAttribute("role","status"),W.setAttribute("aria-live","polite"),W.dataset.ipadField="save-status",L.appendChild(et),L.appendChild(W),I.appendChild(L),R=document.createElement("details"),R.className="ipad-check-details",R.dataset.ipadField="report-details";let O=document.createElement("summary");O.textContent="\u6AA2\u8996\u700F\u89BD\u5668 JSON \u7D50\u679C",R.appendChild(O),V=document.createElement("pre"),V.className="ipad-check-json",V.dataset.ipadField="report-json",R.appendChild(V),I.appendChild(R),I.addEventListener("keydown",Et=>{Et.key==="Escape"&&o&&(Et.stopPropagation(),he(!1))}),b.appendChild(w),b.appendChild(I),Z.appendChild(b)}function oe(){a||(a=!0),B(),b&&(b.hidden=!1),o&&H()}function pe({roadState:Z,activeLegId:ge}){u=Z,Z==="entry"&&c===null&&(c=Qs(le(),1),l=!0),Z==="walking"&&(ge==="first"||ge==="second")?d!==ge&&(d=ge,g[ge].walkCount+=1,f=null):d!==null&&((d==="first"&&Z==="bend"||d==="second"&&Z==="door")&&(g[d].completedCount+=1),d=null,f=null),a&&o&&H()}function be({roadState:Z,activeLegId:ge,nowMs:we=le(),renderInfo:Ve}){if(l&&Z==="entry"){c=Qs(we,1),l=!1,a&&o&&H();return}if(Z!=="walking")return;let Ue=ge==="first"||ge==="second"?ge:d;if(!Ue||!g[Ue])return;let ut=g[Ue];if(Number.isSafeInteger(Ve?.calls)&&Number.isSafeInteger(Ve?.triangles)&&(ro(ut.renderCalls,Ve.calls,Eh),ro(ut.renderTriangles,Ve.triangles,Eh)),f!==null){let je=we-f;if(Number.isFinite(je)&&je>=0&&je<=J_){let rt=Qs(je,2);rt!==null&&ro(g[Ue].frameDeltasMs,rt,Eh)}}f=we}function Xe({prevVisitState:Z,visitState:ge,roadState:we,feedbackMessage:Ve,video:Ue,replayClickEvent:ut}){h=ge,u=we;let je=ie(Ue),rt=ue(Ue),ct=Ch(Ue&&(Ue.currentSrc||Ue.src)||r);if(ge==="starting")!m&&ct&&(m=ct),x.initialStarts+=1,x.lastInitial={startTimeSec:je,playTimeSec:null,endTimeSec:null,durationSec:rt},p={mode:"initial"};else if(ge==="replay-pending")if(!ev(ut))p=null,x.currentConsecutiveReplays=0;else{x.replayStarts+=1;let et=J(Ue),O={index:x.replayStarts,startTimeSec:je,playTimeSec:null,endTimeSec:null,durationSec:rt,status:"playing",sameVideo:et};ro(x.replays,O,j_),x.sameVideoVerified=x.replays.length>0&&x.replays.every(Et=>Et.sameVideo),p={mode:"replay",record:O}}else if(ge==="playing"){if(p&&p.mode==="initial"&&x.lastInitial)!m&&ct&&(m=ct),x.lastInitial.playTimeSec=je,x.lastInitial.durationSec=rt??x.lastInitial.durationSec;else if(p&&p.mode==="replay"){let et=p.record;et.playTimeSec=je,et.durationSec=rt??et.durationSec,et.sameVideo=et.sameVideo&&J(Ue),x.sameVideoVerified=x.replays.length>0&&x.replays.every(O=>O.sameVideo)}}else if(ge==="ended"){let et=Z==="playing"&&!Ve;if(p&&p.mode==="initial")x.lastInitial&&(x.lastInitial.endTimeSec=je,x.lastInitial.durationSec=rt??x.lastInitial.durationSec),p=null,et&&(x.initialCompletes+=1,x.routeCount+=1,x.currentConsecutiveReplays=0,oe());else if(p&&p.mode==="replay"){let O=p.record;O.endTimeSec=je,O.durationSec=rt??O.durationSec,O.sameVideo=O.sameVideo&&J(Ue),x.replayEnds+=1,et?(O.status="completed",x.replayCompletes+=1,O.sameVideo?(x.currentConsecutiveReplays+=1,x.currentConsecutiveReplays>x.maxConsecutiveReplays&&(x.maxConsecutiveReplays=x.currentConsecutiveReplays),x.threeConsecutiveReplaysAchieved=x.maxConsecutiveReplays>=3):x.currentConsecutiveReplays=0):(O.status="failed",x.currentConsecutiveReplays=0),x.sameVideoVerified=x.replays.length>0&&x.replays.every(Et=>Et.sameVideo),p=null}}else if(ge==="exterior"||ge==="retry"){if(p&&p.mode==="replay"){let et=p.record;et.endTimeSec=je,et.status="reset",x.replayEnds+=1}p=null,x.currentConsecutiveReplays=0}a&&o&&H()}function We({roadState:Z,visitState:ge,video:we,nowMs:Ve=le()}){u=Z||u,h=ge||h;let Ue=Ip(),ut=v.currentOrientation;if(Ue.orientation!==ut){v.transitionCount+=1;let je=Rh(Ve,Y_,1)??0;ro(v.transitions,{tMs:je,fromOrientation:ut,toOrientation:Ue.orientation,viewportWidth:Ue.width,viewportHeight:Ue.height,roadState:u,visitState:h,videoCurrentTimeSec:ie(we),layoutOrientation:Ue.orientation},K_)}v.currentOrientation=Ue.orientation,v.currentWidth=Ue.width,v.currentHeight=Ue.height,a&&o&&H()}return{onRoadStateChange:pe,onAfterRender:be,onVisitStateChange:Xe,onViewportCheck:We,getSnapshot:Te,isUnlocked:()=>a}}function iv(i,e){let t=i.reduce((n,s,r)=>n+s*e[r],0);return 2*Math.acos(Math.min(1,Math.abs(t)))*180/Math.PI}function sv(i,e){let t=new Map(e.map(({id:n})=>[n,[]]));for(let n of i){let s=t.get(n.leg);s&&(n.phase==="start"&&(s.length=0),s.push(n))}return e.map(({id:n,fromStop:s,toStop:r})=>{let a=t.get(n),o=a[0],c=a[a.length-1],l=[],u=null;for(let f=1;f<a.length;f++){let g=a[f-1],x=a[f];if(x.afterBackground)continue;let p=x.rafMs-g.rafMs;p>0&&l.push(Math.round(p*1e3)/1e3);let m=x.elapsedSec-g.elapsedSec;if(m<=0)continue;let v=iv(g.quaternion,x.quaternion)/m;(u===null||v>u.degreesPerSec)&&(u={atSec:x.elapsedSec,degreesPerSec:v})}let h=[...l].sort((f,g)=>f-g),d=ao(l);return{id:n,fromStop:s,toStop:r,complete:o?.phase==="start"&&c?.phase==="end",start:o??null,end:c?.phase==="end"?c:null,frameCount:a.length,frameIntervalsMs:l,medianFps:d>0?1e3/d:null,p95Ms:h[Math.ceil(h.length*.95)-1]??null,maxMs:h[h.length-1]??null,gapsOver100Ms:l.filter(f=>f>100).length,sharpestCameraTurn:u}})}function ll(){let i=window.innerWidth,e=window.innerHeight;return{width:i,height:e,orientation:Ph(i,e)}}function rv(i){let e=new Blob([JSON.stringify(i,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download="lime-v9-ipad-"+i.exportedAt.replace(/[:.]/g,"-")+".json",document.body.append(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),3e4)}function Op(i,e,t,n,s){let r=i.querySelector("#village-report-toggle"),a=i.querySelector("#village-report-panel"),o=a.querySelector("form"),c=i.querySelector("#village-report-download"),l=i.querySelector("#village-report-status"),u=new Set,h=ll(),d=h,f=[],g=[],x=[];i.hidden=!1;function p(v){a.hidden=!v,r.setAttribute("aria-expanded",String(v))}function m(){c.disabled=u.size!==t.length,l.textContent=u.size===t.length?"\u516D\u6BB5\u5DF2\u8D70\u5B8C\uFF0C\u53EF\u4EE5\u4E0B\u8F09\u3002":`\u5DF2\u8D70\u5B8C ${u.size} / ${t.length} \u6BB5\u3002`}return r.addEventListener("click",()=>p(a.hidden)),o.addEventListener("submit",v=>{v.preventDefault();let y=sv(e,t);if(!y.every(S=>S.complete)){l.textContent="\u9019\u8D9F\u7684\u884C\u8D70\u7D00\u9304\u7F3A\u5C11\u8D77\u9EDE\u6216\u7D42\u9EDE\u3002";return}let _=new FormData(o),M=S=>String(_.get(S)??"").trim()||null;rv({schemaVersion:1,release:s,exportedAt:new Date().toISOString(),distanceMetres:36,nominalWalkSeconds:32.4,expectedReplayStartSec:2.6,assets:n,client:{...Ih(),deviceVerification:"manual",deviceModel:M("model"),iPadOSVersion:M("ipados"),parentObservations:M("observations")},initialViewport:h,finalViewport:ll(),rotations:f,visibility:g,visit:x,legs:y}),l.textContent="\u5DF2\u532F\u51FA\u9019\u4E00\u8D9F\u7684\u7D00\u9304\u3002"}),m(),{finishLeg(v){u.add(v),m()},addRotation(v){let y=ll();d.orientation!==y.orientation&&f.push({from:d,to:y,...v,atMs:performance.now()}),d=y},addVisibility(v){g.push({...v,hidden:document.hidden,atMs:performance.now()})},addVisit(v){x.push({...v,atMs:performance.now()})},reset(){h=ll(),d=h,e.length=0,f=[],g=[],x=[],u.clear(),o.elements.namedItem("observations").value="",p(!1),m()}}}async function Up(i,e,t=900){let n=i?.();if(await e(),!n)return;let s;try{await Promise.race([n,new Promise(r=>{s=setTimeout(r,t)})])}finally{clearTimeout(s)}}function kp(i,e=globalThis.MutationObserver){return i.dataset.roadState!=="walking"?Promise.resolve():new Promise(t=>{let n=new e(()=>{i.dataset.roadState!=="walking"&&(n.disconnect(),t())});n.observe(i,{attributeFilter:["data-road-state"]})})}var Lh=1e3/24,av=2/24,ov={rig:"Rig",head:"Head",earL:"EarL",earR:"EarR",neck:"Neck",tail:"Tail"};function Bp(i,{motionMode:e,renderIdle:t}){let n=i.scene,[s]=i.animations;if(!n?.getObjectByName("R49_ReindeerTeam")||i.animations.length!==1||!Number.isFinite(s?.duration)||s.duration<12||!s.tracks.length)throw new Error("Missing the R49 reindeer team or its looping animation");n.traverse(p=>{p.isSkinnedMesh&&p.material?.userData?.reindeerFrustumCulled===!1&&(p.frustumCulled=!1)});let r=new Hs(n),a=r.clipAction(s).play();r.update(0);let o=0,c=null,l=0,u=0,h=!1;function d(p){return c===null?(c=p,l=p+Lh,!1):p+.25<l?!1:(r.update(Math.min(av,(p-c)/1e3)),c=p,l+=Lh,l<=p&&(l=p+Lh),u+=1,!0)}function f(p){o=0,!h&&e()==="idle"&&d(p)&&t(),g()}function g(){let p=h?null:e();p||(c=null),p==="idle"?o||(o=window.requestAnimationFrame(f)):o&&(window.cancelAnimationFrame(o),o=0)}function x(p){let m=new z,v=new Qt,y=Array.from({length:4},(S,b)=>Object.fromEntries(Object.entries(ov).map(([w,I])=>{let P=n.getObjectByName(`R49_Deer${b+1}_${I}`);return[w,P?{name:P.name,position:P.getWorldPosition(m).toArray(),quaternion:P.getWorldQuaternion(v).toArray()}:null]})));n.updateWorldMatrix(!0,!0),p?.updateWorldMatrix(!0,!1);let _=p?new Mi().setFromProjectionMatrix(new st().multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),p.coordinateSystem):null,M={meshCount:0,skinnedMeshCount:0,frustumMeshCount:0,frustumSkinnedMeshCount:0};return n.traverseVisible(S=>{S.isMesh&&(M.meshCount+=1,S.isSkinnedMesh&&(M.skinnedMeshCount+=1),_&&p.layers.test(S.layers)&&(!S.frustumCulled||_.intersectsObject(S))&&(M.frustumMeshCount+=1,S.isSkinnedMesh&&(M.frustumSkinnedMeshCount+=1)))}),{clipName:s.name,duration:s.duration,clipTime:a.time,idleScheduled:!!o,frameCount:u,deer:y,geometry:M}}return{syncMotion:g,advanceWalk(p){!h&&e()==="walk"&&d(p)},reset(){c=null,u=0,a.reset().play(),r.update(0)},dispose(){h=!0,g(),r.stopAllAction(),r.uncacheRoot(n)},audit:x}}var $t=128,cv=Math.PI*2,lv=new ze(4741484);function zp(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Dh(i,e){let t=Float32Array.from({length:i*i},e);return(n,s)=>{let r=n*i,a=s*i,o=Math.floor(r),c=Math.floor(a),l=r-o,u=a-c,h=l*l*(3-2*l),d=u*u*(3-2*u),f=o%i,g=c%i*i,x=(f+1)%i,p=(c+1)%i*i,m=t[g+f]*(1-h)+t[g+x]*h,v=t[p+f]*(1-h)+t[p+x]*h;return m*(1-d)+v*d}}function uv(){let i=zp(418721),e=Dh(5,i),t=Dh(19,i),n=Dh(57,i),s=new Float32Array($t**2),r=new Uint8ClampedArray($t**2*4);for(let o=0;o<$t;o++)for(let c=0;c<$t;c++){let l=c/$t,u=o/$t,h=e(l,u),d=t(l,u),f=n(l,u),x=(.5+.5*Math.sin(cv*(l*2+u*8+h*1.3+d*.15)))**2.1*(.28+h*.72),p=o*$t+c;s[p]=h*.3+d*.27+f*.1+x*.33,r[p*4+2]=(h*.44+d*.22+x*.34)*255,r[p*4+3]=f*255}for(let o=0;o<$t;o++)for(let c=0;c<$t;c++){let l=o*$t+c,u=o*$t+(c+1)%$t,h=o*$t+(c+$t-1)%$t,d=(o+1)%$t*$t+c,f=(o+$t-1)%$t*$t+c;r[l*4]=128-(s[u]-s[h])*930,r[l*4+1]=128-(s[d]-s[f])*930}let a=new Si(new Uint8Array(r.buffer),$t,$t);return a.wrapS=a.wrapT=yi,a.magFilter=kt,a.minFilter=kn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function hv(i,e,t){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.customProgramCacheKey=()=>s+"|wind-sculpted-snow",i.onBeforeCompile=function(r,a){n.call(this,r,a),r.uniforms.uWinterSurface={value:e},r.uniforms.uWinterRelief=t,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWinterGround;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vWinterGround = (modelMatrix * vec4(transformed, 1.0)).xz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uWinterSurface;
        uniform float uWinterRelief;
        varying vec2 vWinterGround;`).replace("#include <map_fragment>",`#include <map_fragment>
        float relief = uWinterRelief * (1.0 - smoothstep(5.0, 19.0, vViewPosition.z));
        vec4 winterSurface = vec4(0.5);
        if (relief > 0.002) {
          vec2 uv = mat2(0.9165, -0.4, 0.4, 0.9165) * vWinterGround / 6.4;
          winterSurface = texture2D(uWinterSurface, uv);
          float settled = smoothstep(0.20, 0.76, winterSurface.b) - 0.48;
          diffuseColor.rgb *= 1.0 + relief * (settled * 0.30 + (winterSurface.a - 0.5) * 0.11);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.6 + winterSurface.a * 0.34, relief * 0.32);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if (relief > 0.002) {
          vec2 slope = mat2(0.9165, 0.4, -0.4, 0.9165) * (winterSurface.rg * 2.0 - 1.0);
          normal = normalize(normal + mat3(viewMatrix) * vec3(slope.x, 0.0, slope.y) * relief * 0.29);
        }`)},i.needsUpdate=!0}function dv(i,e,t){let n=zp(864384),s=new Vt;s.setAttribute("position",new Tt(Float32Array.from({length:i*3},n),3));let r=new pn({defines:t?{LAYERED_SNOW:1}:{},uniforms:{uAmount:e,uTime:{value:0},uPixels:{value:720}},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uAmount;
      uniform float uTime;
      uniform float uPixels;
      varying float vOpacity;
      varying float vLift;
      void main() {
        vec2 span = vec2(16.0, 20.0);
        float speed = 0.48 + position.y * 0.93;
        vec2 wind = vec2(0.87, -0.49) * speed;
        vec2 offset = mod(position.xz * span + wind * uTime - cameraPosition.xz, span) - span * 0.5;
        float phase = fract(position.y + uTime * (0.055 + position.x * 0.025));
        float height = 0.13 + 4.8 * phase * phase;
        #ifdef LAYERED_SNOW
          float falling = step(0.22, position.z);
          float eddy = sin(3.14159 * phase);
          height = mix(0.14 + 0.78 * eddy, 0.18 + (1.0 - phase) * (3.5 + 2.0 * position.x), falling);
          offset.x += (0.10 + 0.22 * position.z) * sin(6.28318 * (phase + position.x));
        #endif
        vec3 inWorld = vec3(cameraPosition.x + offset.x, height, cameraPosition.z + offset.y);
        vec4 inView = viewMatrix * vec4(inWorld, 1.0);
        float distanceZ = max(0.01, -inView.z);
        float edges = (1.0 - smoothstep(5.4, 7.9, abs(offset.x))) * (1.0 - smoothstep(7.5, 9.9, abs(offset.y)));
        float quiet = smoothstep(0.30, 1.25, distanceZ) * (1.0 - smoothstep(7.0, 12.0, distanceZ));
        float cycle = smoothstep(0.0, 0.11, phase) * (1.0 - smoothstep(0.89, 1.0, phase));
        vLift = position.z;
        vOpacity = uAmount * quiet * edges * cycle * (0.19 + position.z * 0.35);
        gl_PointSize = clamp(uPixels * (0.010 + 0.036 * position.z) / distanceZ, 1.0, 14.0 * uPixels / 720.0);
        gl_Position = projectionMatrix * inView;
      }`,fragmentShader:`
      varying float vOpacity;
      varying float vLift;
      void main() {
        vec2 point = gl_PointCoord * 2.0 - 1.0;
        float across = dot(point, vec2(0.5547, 0.83205));
        float along = dot(point, vec2(0.83205, -0.5547));
        float shape = 1.0 - smoothstep(0.10, 1.0, length(vec2(across * (3.0 + vLift * 2.3), along)));
        gl_FragColor = vec4(0.70, 0.82, 0.96, vOpacity * shape);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),a=new pi(s,r);return a.name="Wind-carried powder",a.frustumCulled=!1,a}function Gp(i,e,t,n,s=!1){let r=uv(),a={value:1};for(let f of e)hv(f,r,a);let o=i.fog.color.clone(),c=i.fog.density,l=i.backgroundIntensity,u=s?new ze(5465984):lv,h=s?.0025:.011,d=dv(n?510:740,a,s);return i.add(d),{update(f,g,x,p){a.value=p?f:0,i.fog.color.lerpColors(o,u,a.value*.82),i.fog.density=c+a.value*h,i.backgroundIntensity=l*(1+a.value*.95),d.visible=a.value>.01&&!t.matches,d.material.uniforms.uTime.value=g,d.material.uniforms.uPixels.value=x},dispose(){r.dispose(),d.removeFromParent(),d.geometry.dispose(),d.material.dispose()}}}var xs={steps:[[25.572,-5.322],[25.606,-5.847],[25.164,-5.965],[25.171,-6.557],[24.778,-6.707],[24.78,-7.398],[24.296,-7.515],[24.26,-8.106],[23.634,-8.145],[21.978,-9.292],[21.477,-9.057],[21.102,-9.501],[20.697,-9.318],[20.208,-9.736],[19.782,-9.48],[19.243,-9.845],[18.682,-9.432],[18.108,-9.708],[16.469,-8.375],[15.959,-8.161],[16.01,-7.736],[15.464,-7.434],[15.538,-6.974],[15.034,-6.62],[15.028,-5.895],[14.339,-5.602],[14.23,-4.949],[12.019,-4.31],[11.61,-3.984],[11.21,-4.23],[10.768,-3.713],[10.349,-3.903],[10.017,-3.55],[9.433,-3.723],[8.9,-3.277],[8.224,-3.427],[6.147,-1.716],[5.88,-1.388],[6.015,-.954],[5.743,-.633],[5.914,-.07],[5.565,.39],[5.681,1.004],[5.154,1.483],[5.205,2.025],[3.522,1.561],[2.976,1.616],[2.735,1.124],[2.146,1.186],[2.006,.724],[1.372,.7],[1.267,.169],[.704,.149],[.711,-.315]],windows:[[21.109,1.211,-15.685],[23.008,1.211,-15.264],[19.762,1.211,-12.856],[20.417,1.211,-14.263],[23.008,1.211,-11.849],[21.158,1.211,-11.848],[24.091,1.211,-14.331],[24.091,1.211,-12.781],[17.896,1.211,-7.469],[19.946,1.211,-7.469],[16.713,1.211,-4.687],[16.713,1.211,-6.437],[19.946,1.211,-3.654],[17.896,1.211,-3.654],[21.128,1.211,-6.437],[21.129,1.211,-4.687],[18.05,1.211,-16.768],[19.75,1.211,-16.768],[17.042,1.211,-14.195],[17.042,1.211,-15.805],[19.519,.911,-13.277],[18.05,1.211,-13.232],[20.713,.911,-16.151],[20.713,.911,-13.964],[-4.235,1.211,-10.508],[-2.565,1.211,-10.508],[-5.228,1.211,-8.025],[-5.228,1.211,-9.575],[-2.565,1.211,-7.092],[-4.235,1.211,-7.092],[-1.572,1.211,-9.575],[-1.572,1.211,-8.025]],lights:[[20.021,1.787,-14.423],[19.993,1.725,-14.058],[19.985,1.691,-13.693],[19.982,1.696,-13.328],[20.003,1.738,-12.963],[20.022,1.805,-12.598],[24.146,1.787,-12.689],[24.174,1.725,-13.054],[24.181,1.691,-13.419],[24.184,1.696,-13.784],[24.164,1.738,-14.149],[24.144,1.805,-14.514],[22.714,.734,-11.747],[23.032,.707,-11.724],[16.66,1.813,-6.561],[16.634,1.751,-6.198],[16.625,1.711,-5.834],[16.617,1.703,-5.471],[16.631,1.728,-5.107],[16.644,1.78,-4.744],[21.182,1.813,-4.562],[21.208,1.751,-4.926],[21.217,1.711,-5.289],[21.225,1.703,-5.653],[21.211,1.728,-6.016],[21.198,1.78,-6.38],[17.721,.734,-3.552],[18.039,.707,-3.529],[19.643,.734,-3.552],[19.962,.707,-3.529],[16.988,1.782,-15.907],[16.961,1.711,-15.545],[16.953,1.67,-15.181],[16.948,1.67,-14.819],[16.966,1.711,-14.455],[16.983,1.782,-14.093],[20.812,1.782,-14.093],[20.839,1.711,-14.455],[20.847,1.67,-14.819],[20.852,1.67,-15.181],[20.834,1.711,-15.545],[20.817,1.782,-15.907],[17.861,.734,-13.131],[18.179,.707,-13.107],[19.462,.734,-13.131],[19.78,.707,-13.107],[-5.282,1.802,-9.667],[-5.311,1.724,-9.302],[-5.318,1.681,-8.937],[-5.321,1.687,-8.572],[-5.301,1.741,-8.207],[-5.281,1.825,-7.842],[-1.518,1.802,-7.933],[-1.489,1.724,-8.298],[-1.482,1.681,-8.663],[-1.479,1.687,-9.028],[-1.499,1.741,-9.393],[-1.519,1.825,-9.758],[-4.425,.734,-6.991],[-4.107,.707,-6.967],[-2.852,.734,-6.991],[-2.534,.707,-6.967],[9.184,1.646,-4.643],[9.567,1.591,-4.611],[9.95,1.611,-4.625],[-.105,2.343,-2.944],[.265,2.328,-2.912],[.635,2.328,-2.917],[1.005,2.343,-2.939],[2.505,1.767,-4.259],[2.535,1.729,-4.65],[2.505,1.767,-5.041]]};function pv(i){let e=document.createElement("canvas");e.width=256,e.height=640;let t=e.getContext("2d");t.lineCap="round",t.lineJoin="round";let n=(r,a,o,c,l,u)=>{t.lineWidth=l,t.strokeStyle=u,t.beginPath(),t.moveTo(r,a),t.lineTo(o,c),t.stroke()};n(128,633,128,87,9,"#27394f"),n(128,112,128,9,3,"#30475e");for(let r=0;r<64;r++){let a=1-r/65,o=12+a*527,c=(108*a**.82+7)*(.46+i()*.54),l=r%5===0?"#18324d":"#253b55";for(let u of[-1,1]){let h=c*(.88+i()*.12),d=.3+.36*i(),f=o+i()*15;n(128,f,128+u*h,f+h*d,2.9,l);for(let g=0;g<29;g++){let x=h*g/29,p=128+x*u,m=f+d*x,v=(.54+i()*.74)*(6+Math.min(h*.32,23))*(1-g*.021);n(p,m,p+u*v*.61,m+v,2+i()*4,l),n(p,m,p+u*v*.83,m-v*.44,2+i()*3,"#304961"),r%3!==0&&i()>.13&&n(p,m-2,p+u*v*.6,m-v*.32,1.2+i()*3.6,r%2?"#6686a2":"#93afc6")}}}let s=new wi(e);return s.colorSpace=Ut,s}function Vp(i,e){let t=[],n=[],s=[],r=[],a=311,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296);for(let d=0;d<3;d++){let f=d*Math.PI/3,g=.194*Math.cos(f),x=.194*Math.sin(f),p=4*d;t.push(-g,0,-x,g,0,x,g,1,x,-g,1,-x),n.push(0,0,1,0,1,1,0,1),s.push(p,p+1,p+2,p,p+2,p+3)}let c=new Vt;c.setAttribute("position",new Tt(t,3)),c.setAttribute("uv",new Tt(n,2)),c.setIndex(s);let l=new z;i.updateMatrixWorld(!0),i.traverse(d=>{/^Ridge[ _]spruce/.test(d.name)&&(d.getWorldPosition(l),d.isMesh&&Math.hypot(l.x,l.z)>.1&&!r.some(([f,g])=>Math.hypot(l.x-f,l.z-g)<.2)&&r.push([l.x,l.z,4.4+o()*2.4]),d.visible=!1),(d.name==="R22_SpruceTreeline"||d.name==="R26_DistantBlueSpruce")&&(d.visible=!1)});for(let d=0;d<126;d++){let f=d*Math.PI*2/126,g=19+o()*7,x=12+Math.cos(f)*(g+6),p=-5+Math.sin(f)*g;r.push([x,p,4+o()*5.4])}let u=new Fs(c,new wn({map:pv(o),alphaTest:.34,alphaToCoverage:!0,toneMapped:!1,side:Zt}),r.length),h=new Gt;r.forEach(([d,f,g],x)=>{h.position.set(d,-.32,f),h.rotation.set(.022*o(),o()*6.28,.024*(o()-.5));let p=g*(.81+o()*.48);h.scale.set(p,g,p),h.updateMatrix(),u.setMatrixAt(x,h.matrix),u.setColorAt(x,new ze(11192803).lerp(new ze(16777215),o()))}),u.name="Winter ridge",e.add(u)}function Hp(){let i=document.createElement("canvas");i.width=2048,i.height=512;let e=i.getContext("2d"),t=Math.PI*2,n=948;function s(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}let r=e.createLinearGradient(0,0,0,512);for(let[h,d]of[[0,"#020720"],[.46,"#051234"],[.707,"#0c2054"],[.842,"#123975"],[.903,"#265995"],[.951,"#8676ad"],[.97,"#f39e8d"],[1,"#365089"]])r.addColorStop(h,d);e.fillStyle=r,e.fillRect(0,0,2048,512),e.globalCompositeOperation="lighter";for(let h=0;h<3;h++)for(let d=0;d<2048;d++){let f=t*d/2048,g=f+Math.sin(f*7+.6)*.066+Math.cos(21*f)*.008,x=[448,390,465][h]+[19,39,11][h]*Math.sin(4*g+h)+8*Math.cos(13*g+h)+4*Math.sin(26*g+h),p=[117,158,78][h]*(.81+.19*Math.cos(9*g+1)),m=e.createLinearGradient(0,x-p,0,x+14);m.addColorStop(0,"#264a9b00"),m.addColorStop(.4,h===1?"#b744df40":"#2e6bc936"),m.addColorStop(.78,h===1?"#6545bb87":"#06c7b990"),m.addColorStop(.872,h===1?"#626dd694":"#30f7bfbd"),m.addColorStop(.915,h===1?"#313dc73f":"#28eb9d55"),m.addColorStop(1,"#245fbd00"),e.fillStyle=m,e.globalAlpha=(.58+.16*Math.cos(133*g)+.16*s()+.08*Math.sin(47*g))*(.65+.35*Math.sin(g*7+h))*(h===2?.48:.91),e.fillRect(d,x-p,1,p+15)}for(let h=0;h<3150;h++){let d=s()*2048,f=72+s()**.69*412,g=.19+s()**8*1.05,x=h%9===0;if(e.fillStyle=x?"#ffdc92":"#d3eaff",e.globalAlpha=.38+s()*.56,e.beginPath(),e.ellipse(d,f,g,g*.76,0,0,t),e.fill(),g>1.04){let p=e.createRadialGradient(d,f,0,d,f,8);p.addColorStop(0,x?"#ffd888cc":"#c5edffca"),p.addColorStop(.25,"#60aaff66"),p.addColorStop(1,"#295dff00"),e.fillStyle=p,e.fillRect(d-8,f-8,16,16),g>1.2&&(e.fillStyle="#deefff85",e.fillRect(d-3,f-.34,6,.68),e.fillRect(d-.34,f-4,.68,8))}}let a=1476,o=374,c=e.createRadialGradient(a,o,6,a,o,62);c.addColorStop(0,"#ffdfa4ac"),c.addColorStop(.28,"#85d9ff54"),c.addColorStop(1,"#72c8ff00"),e.globalAlpha=1,e.fillStyle=c,e.fillRect(a-62,o-62,124,124),e.fillStyle="#fff0ce",e.beginPath(),e.arc(a,o,10,0,t),e.fill(),e.globalCompositeOperation="source-over";for(let h=0;h<2;h++){let d=f=>{let g=f*t/2048;return 466+h*14+10*Math.sin(14*g+h)-10*Math.abs(Math.cos(31*g+h))+2*Math.cos(122*g)+1.06*Math.sin(244*g)};e.globalAlpha=h?.92:.7;for(let f=0;f<2048;f++){let g=d(f)+s()*1.5;e.fillStyle=h?"#3e6196":"#667cb4",e.fillRect(f,g,1,512-g),e.fillStyle=h?"#83a3c9":"#d4c0dc";let x=Math.max(0,d(f+4)-g+1)*(.38+s()*1.19);e.fillRect(f,g,1,x)}}let l=new wi(i);l.colorSpace=Ut;let u=new tn(new Oa(68,80,26,0,t,0,Math.PI*.515),new wn({map:l,side:xn,fog:!1,toneMapped:!1,depthWrite:!1}));return u.renderOrder=-100,u}function Wp(i,e,t,n,s){let{frame:r,at:a,face:o,prism:c,finish:l}=i(e,"Holly, bells and frosted threshold"),u=2*Math.PI,h=7712,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296),f=[1,.72,.28],g=[1,.097,.012];function x(v,y,_,M,S=!1){let b=S?[10900762,16230455,16768385,16562241,16761423,15500333]:[8523553,15280695,16737877,12914719,10753067,15082790];c(v,y,_,M,.75*M,M*.63,b),c(v,y,_,M,-.84*M,M*.44,S?[8405536,10961672,14515987]:[5641002,7737370,11735332]),c(v,y+M*.745,_,M*.631,.27*M,0,b)}function p(v,y,_,M,S){let b=[1197630,1005639,2255696,2259299,1462085,3179360];for(let w=0;w<(S?10:7);w++){let I=w*2.39996,P=M*(.172+d()*.174),L=M*(.086+.17*d()),F=Math.cos(I),W=Math.sin(I),R=(G,k,le)=>[v+P*G*F+k*W*M,y+L*G+le*M,_+P*G*W-k*F*M],V=b[w%b.length];for(let G of[-1,1]){o([471596,803384,V,S?11390943:4753516],R(.06,0,0),R(.52,G*.051,-.017),R(.78,G*.044,-.015),R(1,0,.01));for(let k=0;k<3;k++){let le=.26+k*.218;o([1063209,V,S&&k===2?15070463:6793870],R(le,0,.002),R(le+.22,0,0),R(le+.25,(.089-k*.013)*G,k*.014))}}S&&w%4===0&&o([7576251,13755373,15923967],R(.3,.035,.024),R(.6,-.032,.041),R(.92,0,.025))}for(let w=0;w<(S?6:3);w++){let I=w*2.39996;x(v+Math.sin(I)*.086*M,y+(.162+.02*(w%3))*M,_+Math.cos(I)*.082*M,.034*M,w===3)}}for(let[v,y,_]of[[24.16,-4.93,.83],[24.08,-5.97,.87],[26.08,-6.99,1.14],[25.314,-7.64,.66],[19.78,-8.34,.98],[19.4,-8.66,.73],[20.93,-11.028,.89],[19.12,-11.29,1.02],[14.713,-8.493,1.23],[14.88,-8.083,.74],[13.98,-8.627,.85],[12.18,-6.531,.83],[10.78,-1.82,.92],[10.03,-4.791,1.44],[8.57,-4.24,1.16],[9.2,-1.79,1.13],[4.14,-1.451,.97],[2.72,2.765,1.4],[2.909,-1.596,.73],[2.135,-2.048,1.21]])r(v,-.038,y,d()*u,_),p(0,0,0,1,!0),n(v,y,.57*_,.76,1),t(v,.162*_,y,.246*_,f,.56,0,.72);for(let[v,y,_,M,S]of[[22.115,1.754,-11.664,0,1.893],[18.94,1.811,-7.636,Math.PI,1.992],[20.087,1.773,-13.072,-1.571,1.516],[2.748,1.764,-4.849,1.571,1.417],[9.643,1.717,-4.494,0,1.313]]){r(v,y,_,M);for(let b=-11;b<=11;b++){let w=b/11,I=-.189*Math.abs(Math.sin(Math.PI*w)),P=w*S;if(b%2===0&&p(P,I-.063,0,.477,!1),b%3===0){let F=.082+d()*.12;s.push(...a(P,I,.051),...a(P,I-F,.051)),x(P,I-F,.051,.056,b%2===0),t(...a(P,I-F+.019,.105),.278,b%2?g:f,.76,1,.81)}let L=.041+.127*d()**2;c(P,0,-.059,.022,-L,.001,[5535384,8562884,12576511,6718361],4)}}function m(v,y,_,M,S,b){let w=v.map((P,L)=>P+(y[L]-P)*M);w[1]-=4*_*M*(1-M),r(...w,S,b);let I=.104+.058*Math.cos(7*M);if(s.push(...a(0,0,0),...a(0,-I,0)),M>.31&&M<.68){let P=L=>{let F=L*Math.PI/5,W=L%2?.047:.094;return[Math.sin(F)*W,-I-.089+Math.cos(F)*W,0]};for(let L=0;L<10;L++)o(L%2?16291363:16772502,[0,-I-.086,.035],P(L),P(L+1));t(...a(0,-I-.083,.017),.672,f,.61,.81,.93)}else x(0,-I-.038,0,.058),x(0,-I+.009,0,.025,!0),t(...a(.021,-I-.024,.031),.254,f,.61,.2,.72)}for(let[v,y,_,M,S]of[[[16.89,2.27,-7.532],[17.39,2.24,-12.984],.475,1.6,1.02],[[24.182,2.255,-11.711],[20.243,2.255,-11.711],.246,.56,.815],[[9.951,2.393,-4.625],[9.44,2.58,-.04],.471,1.32,1.02],[[13.46,2.44,-8.026],[11.863,2.24,-6.243],.271,2,.92],[[2.672,1.91,-6.357],[2.669,1.92,-3.317],.198,1.37,.63],[[23.592,1.72,-5.95],[19.24,2.25,-7.601],.34,.72,.651]])for(let b of[.19,.535,.807])m(v,y,_,b,M,S);l()}function Nh(i,e){let t=[],n=[],s=[],r=new Map,a=0,o=0,c=0,l=1,u=0,h=1;function d(y,_,M,S=0,b=1){a=y,o=_,c=M,l=b*Math.cos(S),u=b*Math.sin(S),h=b}function f(y,_,M){return[a+l*y+u*M,o+h*_,c+l*M-u*y]}function g(y,..._){let M=t.length/3;for(let S=0;S<_.length;S++){let b=Array.isArray(y)?y[S]:y,w=r.get(b);w||(w=new ze(b).toArray(),r.set(b,w)),t.push(...f(..._[S])),n.push(...w),S>=2&&s.push(M,M+S-1,M+S)}}function x(y,_,M,S,b,w){g(w,[y-S/2,_-b/2,M],[y+S/2,_-b/2,M],[y+S/2,_+b/2,M],[y-S/2,_+b/2,M])}function p(y,_,M,S,b,w,I,P=I,L=I){x(y,_,M+w/2,S,b,I),x(y,_,M-w/2,S,b,P);for(let W of[-1,1]){let R=y+S/2*W;g(P,[R,_-b/2,M-w/2],[R,_-b/2,M+w/2],[R,_+b/2,M+w/2],[R,_+b/2,M-w/2])}let F=_+b/2;g(L,[y-S/2,F,M-w/2],[y+S/2,F,M-w/2],[y+S/2,F,M+w/2],[y-S/2,F,M+w/2])}function m(y,_,M,S,b,w,I,P=6){for(let L=0;L<P;L++){let F=(V,G)=>[y+Math.sin(V)*G,_+(G===S?0:b),M+Math.cos(V)*G],W=L*2*Math.PI/P,R=(L+1)*2*Math.PI/P;g(I[L%I.length],F(W,S),F(R,S),F(R,w),F(W,w))}}function v(){let y=new Vt;y.setAttribute("position",new Tt(t,3)),y.setAttribute("color",new Tt(n,3)),y.setIndex(s);let _=new tn(y,new wn({vertexColors:!0,side:Zt,toneMapped:!1}));_.name=e,i.add(_)}return{frame:d,at:f,face:g,panel:x,block:p,prism:m,finish:v}}function qp(i,e,t){let{frame:n,at:s,face:r,panel:a,block:o,prism:c,finish:l}=Nh(i,"Village \u2022 candle windows and bell tower"),u=[1,.505,.107],h=[1,.76,.32],d=(y,_,M,S,b=1)=>e(...s(y,_,M),S,u,.85,0,b),f=315,g=()=>(f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296);function x(y,_,M,S,b,w=!0){a(y,_,M,S+.105,b+.14,2891308),a(y,_,M+.01,S,b,w?[16749354,16756549,16769432,16764793]:4220312),a(y,_,M+.014,S,.022,7681576),a(y,_,M+.017,.024,b,7681576),o(y,_-b*.5-.042,M,S+.16,.071,.11,9083594,6913715,13491950),w&&d(y,_,M+.055,S*3.95,.68)}function p(y,_,M,S,b,w){n(y,_,M,S,b);let I=[6566706,3163733,6304576,5715513][w%4],P=3153198,L=1.96,F=1.05,W=1.52;o(0,.75,0,W*2,2.4,F*2,I,3419205),r(I,[-W,L-.04,F],[W,L-.04,F],[0,L+1.12,F]),a(0,.928,F+.002,2.99,1.946,[2826032,3745594,I,I]);for(let R=0;R<19;R++){let V=.071+.099*R;a(0,V,F+.004,3,.009,2825773);for(let G of[-1,1])a(G*1.482,V,F+.088,.09,.072,R%2?6045759:4599345)}for(let R of[.224,1.592,1.808,1.922])o(0,R,F+.018,3.06,.046,.088,P,P,7622729);for(let R of[-1,1])a(R*.5,.967,F+.031,.085,1.83,P);a(0,1.865,F+.07,2.89,.046,11170643);for(let R=-12;R<=12;R++){let V=R*.137,G=1.936+(.86-.64*Math.abs(V)/1.8);r(3549504,[V-.052,G+.163,1.12],[V+.052,G+.163,1.12],[V+.052,G+.24,1.12],[V-.052,G+.24,1.12])}for(let R of[-1,1]){r(R===1?[13953535,8887755,7834559,11324900]:[11192044,5664166,6980536,10993919],[0,3.29,-1.32],[R*1.801,1.94,-1.32],[R*1.801,1.94,1.32],[0,3.29,1.32]),r(5792653,[0,3.29,1.32],[R*1.801,1.94,1.32],[R*1.801,1.8,1.32],[0,3.14,1.32]),r(P,[0,3.14,1.324],[R*1.801,1.8,1.324],[R*1.801,1.72,1.324],[0,3.06,1.324]);for(let G=0;G<9;G++){let k=R*(.06+G*.209),le=2.973-G*.154;d(k,le,1.332,.412,.94),G>0&&c(k,le+.132,1.326,.035,-(.087+.222*g()),.003,[7638966,10336989,14675967],4)}let V=.92*R;o(V,.582,F+.071,.839,.114,.174,5714486,P,8868160);for(let G=-3;G<=3;G++){let k=V+G*.112;r(G%2?1201479:1328700,[k-.124,.646,F+.187],[k+.109,.622,F+.187],[k,.508+g()*.072,F+.192]),G%2===0&&d(k,.595,F+.193,.264,.81)}for(let G=0;G<8;G++)d(R*(G*.188+.036),1.737-.117*Math.cos(G*.881),1.155,.34,.82);o(R*1.504,.9,0,.12,1.81,2.23,P),x(.92*R,1.01,F+.016,.542,.684,w!==2||R===1);for(let G of[-1,1]){let k=.92*R+G*.37;a(k,1.01,F+.02,.12,.764,2179660)}for(let G of[-.52,.52])o(R*1.535,1,G,.044,.55,.37,9983282,16498544),d(R*1.565,1,G,.89,.52)}o(0,.662,F+.006,.66,1.324,.044,P);for(let R of[-1,1])o(R*.305,.69,F+.05,.049,1.38,.06,8673337);o(0,.205,F+.16,.828,.172,.313,4403780,4403780,11652324),o(0,1.438,F+.16,1,.104,.401,6637624,P,11519962),o(0,1.516,F+.16,1.015,.064,.42,9677515,6716834,14019839),d(.394,1.146,1.177,.898),d(-.394,1.146,1.177,.898),x(0,.971,F+.044,.312,.366),x(0,2.224,F+.012,.404,.389),o(.895,2.71,-.59,.305,1.044,.34,5583945,3351612),o(.895,3.263,-.59,.415,.15,.43,7686987,3220292,11389163),o(.895,3.385,-.59,.422,.085,.44,9282248,5466260,15005439),t(y,M,3*b,.41)}[[8.89,-.12,-18.69,1.07,1.02,0],[3.98,-.13,-10.22,1.29,.86,1],[4.35,-.17,-14.95,.94,.91,2],[11.2,-.05,-20.93,.74,1.24,1],[4.07,-.13,6.02,2.39,1.06,3],[1.02,.11,7.66,2.03,.85,0],[8.39,-.09,7.89,2.73,1.03,1],[-3.42,.12,8.03,2.07,.97,2],[-8.52,-.13,5.45,1.34,1.08,0],[-12.28,-.03,.26,1.11,1.24,1],[-10.44,-.19,-4.09,1.17,.86,2],[-10.03,-.04,-8.48,.92,1.11,0]].forEach(y=>p(...y)),n(7.31,-.07,-12.31,1.19,.853),o(0,1.52,0,1.79,3.64,1.62,7947079,4076108);for(let y of[-1,1])o(.82*y,1.62,.818,.114,3.37,.14,4334899),x(.37*y,1.157,.821,.312,1.13);for(let y of[1.976,3.256]){o(0,y,0,1.99,.172,1.88,5317944,2826296),o(0,y+.109,0,2.05,.078,1.94,10267344,7176629,15266559);for(let _=-4;_<=4;_++)d(_*.223,y-.096,.95,.383)}for(let y of[-1,1]){for(let _=0;_<6;_++)d(y*(.158+_*.144),1.95-.14*Math.sin(_*Math.PI/5),.979,.34,.96);o(y*.789,2.646,.883,.062,1.132,.067,4861749),o(y*.65,2.646,.883,.043,1.132,.06,12223820);for(let _=0;_<6;_++)d(y*(1.119-_*.092),4.064+_*.075,.46,.4,.93)}let m=2.651;for(let y=0;y<24;y++){let _=y*Math.PI/12,M=_+Math.PI/12,S=(b,w,I)=>[Math.sin(w)*b,m+Math.cos(w)*b,I];r(16768915,[0,m,.85],S(.399,_,.85),S(.399,M,.85)),r(y%2?16163134:11888163,S(.39,_,.856),S(.485,_,.856),S(.485,M,.856),S(.39,M,.856)),y%2===0&&a(.333*Math.sin(_),m+.333*Math.cos(_),.861,.033,.047,5383475)}for(let[y,_]of[[-.89,.22],[.51,.31]])r(4462376,[-.03,m,.87],[.03,m,.87],[Math.sin(y)*_+.014,m+Math.cos(y)*_,.87],[Math.sin(y)*_-.014,m+Math.cos(y)*_,.87]);e(...s(0,m,.914),2.54,u,0,0,.58),o(0,3.622,0,1.26,.583,1.21,3547195);for(let y of[-1,1])x(.272*y,3.641,.621,.263,.32);o(0,3.95,0,1.866,.165,1.8,8602684,3415858,12114154);let v=[7376841,3427722,2310786,6654904,9086157,3955343,3560080,10142699];c(0,4.034,0,1.309,.41,.68,v,8),c(0,4.443,0,.691,1.31,.082,v,8),c(0,5.736,0,.108,.324,.007,[16761678,15768886]);for(let y=0;y<10;y++){let _=M=>{let S=M*.2*Math.PI,b=M%2?.128:.306;return[Math.sin(S)*b,6.131+Math.cos(S)*b,.058]};r(y%2?16761409:16773014,[0,6.131,.095],_(y),_(y+1))}e(...s(0,6.131,.104),2.61,h,1,1),l()}var er=Math.PI*2,mv=(i,e,t)=>i+(e-i)*t,gv=i=>Math.max(0,Math.min(1,i)),bv=new ze(2379657),xv=new ze(11323903),_v=new ze(16772040),vv=new ze(11389439);function yv(i,e){let s=new Uint8Array(1146880),r=new Si(s,640,448);r.magFilter=r.minFilter=kt,r.needsUpdate=!0;for(let o of i){if(!["Village | Snow surface","Village | Draped snow"].includes(o.name))continue;let c=o.onBeforeCompile,l=o.customProgramCacheKey();o.customProgramCacheKey=()=>l+"-candle-atlas",o.onBeforeCompile=function(u,h){c.call(this,u,h),u.uniforms.trailAtlas={value:r},u.uniforms.trailStrength=e,u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D trailAtlas;
        uniform float trailStrength;`).replace("#include <opaque_fragment>",`
        vec3 spill=texture2D(trailAtlas, (vWinterGround+vec2(5.,17.))/vec2(40.,28.)).rgb;
        // Moon-facing crystal planes and warmer light pools stay fixed as we move.
        // Sub-centimetre flake highlights fade before becoming undersampled.
        vec2 grainUV=vWinterGround*182.;
        float fade=1.-smoothstep(1.36,3.4,vViewPosition.z);
        float fleck=fract(52.982*fract(dot(floor(grainUV),vec2(.06711,.00584))));
        float crystal=step(.985,fleck)*fade*max(0.,1.-2.8*length(fract(grainUV)-.5));
        vec3 bright=outgoingLight*vec3(.58,.83,1.22);
        bright+=crystal*vec3(.21,.22,.21)*relief;
        bright+=spill.r*(vec3(.81,.325,.062)+outgoingLight*vec3(1.14,.51,.13));
        bright+=spill.b*vec3(.075,.15,.25);
        outgoingLight=mix(outgoingLight,bright*(1.-spill.g*.784),trailStrength);
        #include <opaque_fragment>`)}}function a(o,c,l,u,h=0,d=1){let f=(o+5)*16-.5,g=(c+17)*16-.5,x=16*l,p=x*d;for(let m=Math.max(0,Math.floor(f-x));m<=Math.min(639,f+x);m++)for(let v=Math.max(0,Math.floor(g-p));v<=Math.min(447,g+p);v++){let y=Math.max(0,1-((m-f)/x)**2-((v-g)/p)**2),_=(m+v*640)*4+h;s[_]=Math.min(255,s[_]+Math.round(u*255*y*y*y))}}return{dab:a,dispose:()=>r.dispose()}}function Fh(i,e,t,n){let s=new Vt;for(let[o,c,l]of[["position",0,3],["lens",3,4],["tint",7,3]])s.setAttribute(o,new Tt(i.flatMap(u=>u.slice(c,c+l)),l));let r=new pn({uniforms:{uTime:e,uPower:t,uHeight:{value:720},uCelebration:n},transparent:!0,depthWrite:!1,blending:Xs,toneMapped:!1,vertexShader:`
      attribute vec4 lens; attribute vec3 tint;
      uniform float uTime,uHeight,uPower,uCelebration;
      varying vec3 lightColor; varying float core; varying float ray;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        float z=-p.z;
        float projected=lens.x*uHeight*projectionMatrix[1][1]*.5/max(z,.15);
        float alpha=(1.-smoothstep(14.,32.,z))*smoothstep(.16,.62,z);
        core=lens.y;ray=lens.z;
        float shimmer=.89+.11*sin(3.*uTime+lens.w*1.82);
        float extra=lens.z>1.5 ? max(.35,1.+.85*uCelebration):1.;
        lightColor=tint*uPower*alpha*shimmer*extra;
        gl_PointSize=clamp(projected,4.,320.);
        p.xyz*=max(.15,1.-min(lens.x*.19,.28)/max(.2,z));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 lightColor; varying float core; varying float ray;
      void main(){
        vec2 q=abs(gl_PointCoord*2.-1.);
        float r=length(q);
        float soft=pow(max(0.,1.-r),3.);
        float bulb=1.-smoothstep(.035,.14,r);
        float crosslight=pow(max(0.,1.-min(q.x,q.y)*43.),3.)*soft;
        vec3 color=lightColor*(soft*.53+bulb*core*.79+min(ray,1.)*crosslight*.6);
        color+=vec3(1.,.78,.49)*bulb*core*lightColor.r*.72;
        gl_FragColor=vec4(color,1.);
      }`}),a=new pi(s,r);return a.frustumCulled=!1,a.renderOrder=3,a}function Xp({scene:i,models:e,materials:t}){let n=new Nn;n.name="Starlight trail",i.add(n);let s={value:0},r={value:1},a={value:0},o=yv(t,r),{dab:c}=o,l=Hp();n.add(l),Vp(i,n);let u=[],h=[],d=[1,.55,.17],f=[1,.42,.086],g=[1,.82,.48],x=[1,.075,.021],p=(B,oe,pe,be,Xe=d,We=1,Z=0,ge=1)=>u.push([B,oe,pe,be,We,Z,u.length,...Xe.map(we=>we*ge)]);function m(B,oe,pe,be,Xe=.38){let We;for(let Z=0;Z<=be;Z++){let ge=Z/be,we=B.map((Ve,Ue)=>mv(Ve,oe[Ue],ge));we[1]-=4*pe*ge*(1-ge),We&&h.push(...We,...we),Z%2===0&&p(we[0],we[1]-.019,we[2],Z%6?Xe:Xe*1.28,Z%8?d:g,1,Z%6?0:1),We=we}}let v=new Qn({vertexColors:!0,metalness:.07,roughness:.69});v.onBeforeCompile=B=>{B.vertexShader=`varying vec3 toyPoint;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      toyPoint=position;`),B.fragmentShader=`varying vec3 toyPoint;
`+B.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
      float sun=max(0.,dot(normal,normalize(vec3(-.44,.64,.7))));
      outgoingLight=outgoingLight*vec3(.64,.78,.93)
        +diffuseColor.rgb*(vec3(.55,.251,.097)*sun+.058)
        +vec3(.16,.101,.062)*edge;
      float gloss=pow(max(0.,dot(normal,normalize(vec3(.49,.61,.63)))),23.);
      float varnish=max(smoothstep(.36,.57,diffuseColor.r-diffuseColor.b),1.-smoothstep(.01,.03,diffuseColor.r));
      outgoingLight+=vec3(.19,.145,.097)*gloss*varnish;
      float grain=fract(sin(dot(floor(toyPoint*480.),vec3(13.3,27.1,41.3)))*1223.81);
      float wool=smoothstep(.28,.74,diffuseColor.r-diffuseColor.g);
      float rib=sin(toyPoint.y*521.0)*cos((toyPoint.x+toyPoint.z)*389.);
      outgoingLight*=1.+(grain-.5)*.129+wool*rib*.156;
      outgoingLight+=vec3(.41,.155,.035)*max(0.,-normal.x)*max(0.,.7-toyPoint.y);
      float lantern=smoothstep(.08,.3,diffuseColor.r)*smoothstep(.03,.17,diffuseColor.g)
        *(1.-smoothstep(.10,.21,diffuseColor.b));
      outgoingLight+=vec3(.09,.042,.004)*lantern;
      #include <opaque_fragment>`)};let y=new Map;e?.traverse(B=>{B.isMesh&&(y.set(B.name,B.geometry),B.material.dispose())});function _(B,oe,pe,be,Xe=0,We=1,Z=n){let ge=y.get(B),we=ge?new tn(ge,v):new Nn;return we.name=B,we.position.set(oe,pe,be),we.rotation.y=Xe,we.scale.setScalar(We),Z.add(we),we}function M(B,oe,pe,be,Xe=!1){let We=_(Xe?"TealBox":"Parcel",B,-.026,oe,pe,be),Z=_(Xe?"TealLid":"Lid",0,Xe?.433:.495,0,0,1,We);return c(B,oe,be*1.06,1.08,1),Z}function S(B,oe,pe=1,be=0){_("Lantern",B,-.019,oe,be,pe),c(B,oe,pe*1.51,.78),c(B,oe,pe*.49,1.12,1),c(B,oe,pe*.275,1,1),p(B,.288*pe,oe,1.53*pe,d,.77,0,1.18)}function b(B,oe,pe,be=!1){let Xe=_("Fir",B,.01,oe,0,pe),We=_("Topper",0,2.175,0,.85,1,Xe);c(B,oe,pe*1.72,.84,1),c(B,oe,1.95*pe,.51),p(B,2.185*pe,oe,1.28*pe,d,.65,be?2:1);for(let Z=0;Z<93;Z++){let ge=er*Z/22.6,we=.323+Z*.0184,Ve=.863-we*.363;p(B+Math.sin(ge)*Ve*pe,we*pe,oe+Math.cos(ge)*Ve*pe,(.28+(Z%5===0?.15:0))*pe,Z%7===2?x:Z%4?d:g,1,be?2:Z%12?0:1)}return We}let w=_("Greeter",24.404,-.07,-5.542,.927,1.012),I=_("Mitten",.304,.478,0,0,1,w);c(24.404,-5.542,1.09,1.26,1),c(24.61,-5.32,.52,.56,1),c(24.134,-5.55,.79,.47,1);let P=M(20.72,-10.593,.967,1.047);M(20.852,-11.197,1.15,.86,!0);let L=_("Postcard",15.131,.817,-8.125,2.037,.718),F=_("Hare",10.78,.029,-2.41,1.98,1.05);c(10.78,-2.41,.74,1.28,1);let W=_("Robin",4.112,.485,-.587,1.91,1.017),R=b(2.398,-2.184,.86,!0);b(19.722,-11.313,.977),b(11.863,-6.243,1.032),b(7.665,1.28,.88),M(12.394,-6.23,2.36,.72),M(12.086,-5.73,2.1,.92,!0),M(2.901,-1.803,1.11,.697,!0),M(2.397,-1.447,.54,.648);for(let[B,oe,pe,be]of[[24.732,-5.026,.665,.69],[21.25,-11.255,.81,.88],[15.091,-8.555,.663,2.06],[11.097,-2.11,.72,1.74],[4.134,-1.03,.818,.8],[1.887,-1.715,.71,1.22],[8.923,-4.06,.82,.14],[17.443,-7.76,.84,1.13],[24.92,-7.946,.75,.61]])S(B,oe,pe,be);for(let[B,oe,pe,be]of[[26.19,-6.911,.62,-.18],[25.28,-7.602,.55,.14],[14.665,-8.28,1.1,-.12],[11.628,-5.754,2.1,.18],[4.227,-1.227,2,.07],[2.044,-2.303,.78,.17]]){let Xe=_("Cane",B,0,oe,pe,.84);Xe.rotation.z=be,c(B,oe,.27,.48,1)}for(let[B,oe,pe]of[[4.1,-.587,.92],[15.131,-8.125,.62],[2.05,-2.1,1.42],[3.3,-1.46,.88],[24.76,-7.94,.43],[25.28,-7.602,.31],[23.6,-6.01,.48],[14.66,-8.28,.39],[10.33,-4.64,.88]])c(B,oe,pe,.74,1);for(let[B,oe,pe]of xs.lights)p(B,oe,pe,.34,g,.82);for(let[B,oe,pe]of xs.windows)p(B,oe,pe,3.34,f,0,0,.94),c(B,pe,2.6,.32);for(let[B,oe,pe]of[[24.47,1.08,-9.58],[19.39,1.08,-8.63],[23.594,1.15,-6.776],[19.788,1.15,-8.359],[16.134,1.15,-6.361],[10.48,1.36,-4.83],[2.74,1.15,2.819]])p(B,oe,pe,1.61,d,.78,.26),c(B,pe,.413,.771,1),c(B,pe,2.27,.556);p(2.42,1.32,-4.65,3.18,d,0,0,.5),c(2.65,-4.58,3.66,.7),c(.22,-2.4,2.64,.4),p(-.53,1.31,-2.942,2.48,d,0,0,.91),p(.02,1.42,-2.799,1.58,d,.25);for(let B=0;B<21;B++){let oe=er*B/21;p(1.53+Math.sin(oe)*.274,1.266+.318*Math.cos(oe),-2.873,.238,B%3?d:g,.98)}m([23.592,1.781,-5.947],[26.248,1.781,-7.545],.15,34,.237),m([23.592,1.72,-5.95],[19.24,2.25,-7.601],.34,38,.356),m([16.89,2.27,-7.532],[17.39,2.24,-12.984],.475,54,.451),m([24.182,2.255,-11.711],[20.243,2.255,-11.711],.246,42),m([21.041,2.25,-7.574],[16.8,2.26,-7.53],.351,40),m([17.01,2.19,-7.451],[13.43,2.51,-8.106],.289,34),m([13.46,2.44,-8.026],[11.863,2.24,-6.243],.271,22),m([10.65,1.849,-4.617],[8.635,1.96,-4.52],.19,20),m([9.951,2.393,-4.625],[9.44,2.58,-.04],.471,42,.41),m([2.672,1.91,-6.357],[2.669,1.92,-3.317],.198,32),m([2.59,1.94,-3.08],[2.398,1.927,-2.184],.158,10),m([-1.617,1.948,-2.759],[.485,3.171,-2.756],.065,24),m([.485,3.171,-2.756],[2.55,1.94,-2.756],.065,24);for(let B=0;B<42;B++){let oe=B/41;p(26.53-2.17*oe,.887+.063*Math.cos(6*Math.PI*oe),-5.839-3.302*oe,.185,B%3?d:x,.83)}qp(n,p,c),Wp(Nh,n,p,c,h);let V=new Vt;V.setAttribute("position",new Tt(h,3));let G=new Us(V,new ps({color:3679514,transparent:!0,opacity:.77}));n.add(G);let k=Fh(u,s,r,a);n.add(k);for(let[B,oe]of xs.steps)c(B,oe,.188,.85,1,1.16),c(B+.021,oe-.133,.121,.119,2,1.18);let le=[];for(let B of t){if(!B.color)continue;let oe=B.name,pe=/CabinWood|CabinTrim|DoorWood|pine planks|Spruce wood/i.test(oe)?[1.31,.906,.711]:/Draped snow|Snow caps/.test(oe)?[.73,.878,1.18]:/garland lamps|Honey window glass|Frosted lantern/.test(oe)?[2.31,1.51,.91]:/window interiors|behind linen/.test(oe)?[2.05,1.31,.83]:/Oxide red|Red mailbox|Crimson|Cranberry|ribbon|velvet/.test(oe)?[1.46,1.08,1.02]:/Green needles|Evergreen garland|Mat_FirSprig|Fir needles/.test(oe)?[.81,1.64,1.93]:/Footprint rim/.test(oe)?[.57,.78,1.06]:null;pe&&le.push([B.color,B.color.clone(),B.color.clone().multiply(new ze(...pe))])}let J=i.children.find(B=>B.isHemisphereLight),ie=i.children.find(B=>B.isDirectionalLight),ue=J.color.clone(),Te=J.groundColor.clone(),_e=ie.color.clone(),H=ie.intensity,he=J.intensity,fe=-1;function Me(B,oe){let pe=Math.sin(Math.PI*gv(oe)),be=Math.abs(Math.sin(oe*er))*pe;I.rotation.z=.12+(B===0?pe*(.42+Math.sin(oe*5*Math.PI)*.57):0),w.rotation.z=B===0?-.075*pe:0,P.position.y=.495+(B===1?.32*pe:0),P.rotation.z=B===1?pe*-.32:0,L.position.y=.817+(B===2?.674*pe:0),L.position.x=15.131+(B===2?.16*pe:0),L.rotation.z=B===2?pe*Math.sin(oe*er)*.36:-.08,F.position.y=.029+(B===3?.4*be:0),F.rotation.z=B===3?.168*pe*Math.sin(oe*er):0,F.rotation.x=B===3?-.18*pe:0,W.position.y=.485+(B===4?.31*be:0),W.rotation.y=1.91+(B===4?pe*Math.sin(oe*er)*1.2:0),R.rotation.y=.85+(B===5?er*oe:0),R.scale.setScalar(1+(B===5?.34*pe:0)),a.value=B===5?1.3*pe:0}return{animate:Me,render(B,oe,pe,be){if(r.value=B,n.visible=B>.001,fe!==B){for(let[Xe,We,Z]of le)Xe.lerpColors(We,Z,B);ie.color.lerpColors(_e,xv,B),ie.intensity=H*(1+.11*B),J.color.lerpColors(ue,vv,B),J.groundColor.lerpColors(Te,_v,.085*B),J.intensity=he*(1-.036*B),G.material.opacity=.73*B,fe=B}n.visible&&(l.position.setFromMatrixPosition(be.matrixWorld),i.fog.color.lerp(bv,B*.78),i.fog.density*=1-.32*B,s.value=oe,k.material.uniforms.uHeight.value=pe)},dispose(){o.dispose(),v.dispose()}}}var Sv=["entry","fence","square","sled","sidewall","porch","door"],oo=[["snowman","\u8DDF\u96EA\u4EBA\u63EE\u63EE\u624B",[24.404,.69,-5.542],.59,[24.57,1.392,-5.814]],["present","\u6253\u958B\u7DDE\u5E36\u79AE\u7269\u76D2",[20.72,.424,-10.593],.509,[20.72,1.025,-10.593]],["letter","\u8B93\u8056\u8A95\u4FE1\u98DB\u8D77\u4F86",[15.045,.829,-8.089],.446,[14.831,1.244,-8.345]],["bunny","\u8DDF\u96EA\u5154\u4E00\u8D77\u8DF3",[10.78,.58,-2.41],.538,[10.688,1.207,-2.678]],["robin","\u9017\u9017\u6234\u7D05\u5E3D\u7684\u77E5\u66F4\u9CE5",[4.112,.852,-.587],.417,[4.012,1.281,-.735]],["tree","\u9EDE\u4EAE\u8056\u8A95\u6A39",[2.398,1.113,-2.184],.708,[2.398,1.905,-2.184]]];function Mv(){let i;return{ring(e,t){try{if(document.hidden)return;let n=window.AudioContext||window.webkitAudioContext;if(!n)return;i??=new n,i.state!=="running"&&i.resume().catch(()=>{});let s=[523.25,659.25,783.99,880,783.99,1046.5][e];(e===5?[.5,.75,1,1.25,1.5]:t?[1,1.5]:[1]).forEach((a,o)=>{let c=i.currentTime+.008+.126*o;for(let[l,u,h]of[[1,.064,.71],[2.006,.019,.395],[3.011,.008,.256]]){let d=i.createOscillator(),f=i.createGain();d.frequency.value=s*a*l,f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(u*(t?1:.63),c+.012),f.gain.exponentialRampToValueAtTime(1e-5,c+h),d.connect(f),f.connect(i.destination),d.start(c),d.stop(c+h+.01),d.onended=()=>{d.disconnect(),f.disconnect()}}})}catch{}},dispose(){i&&i.state!=="closed"&&i.close().catch(()=>{}),i=null}}}function jp({scene:i,models:e,materials:t,redraw:n,hasIdle:s}){let r=Xp({scene:i,models:e,materials:t}),a=document.querySelector(".stage"),o=document.getElementById("scene-frame"),c=matchMedia("(prefers-reduced-motion: reduce)"),l=Mv(),u=(_e,H,he=a)=>{let fe=document.createElement(_e);return H&&(fe.id=H),he.appendChild(fe),fe},h=u("div","sky-lights");h.setAttribute("role","img");let d=oo.map((_e,H)=>{let he=u("i",null,h);return he.style.setProperty("--drop",[0,5,8,8,5,0][H]+"px"),he}),f=u("button","trail-wish");f.type="button";let g=u("i",null,f);g.setAttribute("aria-hidden","true");let x=u("div","trail-magic");x.setAttribute("aria-hidden","true");let p=0;function m(_e){clearTimeout(p),delete x.dataset.guide,S>=0&&S<6&&!document.hidden&&(p=setTimeout(()=>{S>=0&&S<6&&!document.hidden&&!F&&(x.dataset.guide="follow")},_e))}let v=Array.from({length:5},(_e,H)=>{let he=u("i",null,x);return he.className="boot-glint",he.style.setProperty("--delay",H*.31+"s"),he}),y=u("span","star-notice");y.className="sr-only",y.setAttribute("role","status");let _=new z,M="",S=-1,b=0,w="",I=-1,P=0,L=0,F=!1,W=-1,R=-1/0;function V(_e){b=_e,h.dataset.lit=String(_e),h.setAttribute("aria-label","\u96EA\u8DEF\u4E0A\u4EAE\u8D77\u4E86 "+_e+" \u9846\u661F\uFF0C\u5171\u516D\u9846"),d.forEach((H,he)=>H.classList.toggle("found",he<_e)),f.classList.toggle("found",_e>S)}function G(){P&&cancelAnimationFrame(P),P=0,I=-1,W=-1,r.animate(-1,0)}function k(){if(c.matches||typeof x.animate!="function")return;v.filter(H=>!H.hidden).forEach((H,he)=>{for(let fe=0;fe<5;fe++){let Me=u("i",null,x);Me.className="snow-puff",Me.style.left=H.style.left,Me.style.top=H.style.top;let B=(fe-2)*10,oe=-14-fe%2*14-he*3;Me.animate([{opacity:0,transform:"scale(.25)"},{opacity:.93,offset:.21},{opacity:0,transform:"translate("+B+"px,"+oe+"px) scale(.62)"}],{duration:485,delay:he*65+fe*22,easing:"ease-out",fill:"backwards"}).onfinish=()=>Me.remove()}})}function le(_e,H){_e==="walking"&&S===H&&H!=null?(P&&cancelAnimationFrame(P),P=0,k(),b<=H&&(l.ring(H,!1),J(),c.matches||(W=H,I=performance.now())),V(H+1)):G(),M=_e,S=Sv.indexOf(_e),w="",R=-1/0,S>=0&&(S===0?(V(0),y.textContent=""):V(S)),m(5e3),f.hidden=!0,h.hidden=S<0&&M!=="walking",h.classList.toggle("all-lit",b===6),S>=0&&S<6&&(f.dataset.sight=oo[S][0],f.setAttribute("aria-label",oo[S][1]));for(let fe of v)fe.hidden=!0;(S===0||S<0&&M!=="walking")&&x.querySelectorAll(".twinkle,.wish-flight,.snow-puff").forEach(fe=>fe.remove())}function J(){if(c.matches||typeof g.animate!="function")return;let _e=g.getBoundingClientRect(),H=d[S].getBoundingClientRect(),he=_e.left+_e.width*.5,fe=_e.top+_e.height*.5,Me=H.x+H.width/2-he,B=H.y+H.height/2-fe;for(let pe=0;pe<17;pe++){let be=pe*2.4,Xe=pe%5*.15+.52,We=Math.min(124,innerWidth*.19)*(.42+pe%4*.18),Z=u("i",null,x);Z.className="twinkle",Z.style.left=he+"px",Z.style.top=fe+"px",Z.animate([{transform:"scale(.2)",opacity:0},{opacity:1,offset:.17},{transform:"translate("+We*Math.cos(be)+"px,"+(We*Math.sin(be)+24)+"px) scale("+Xe+") rotate(135deg)",opacity:0}],{duration:680+50*(pe%6),easing:"ease-out"}).onfinish=()=>Z.remove()}let oe=u("i",null,x);oe.className="wish-flight",oe.style.left=he+"px",oe.style.top=fe+"px",oe.animate([{transform:"scale(1)",opacity:1},{transform:"translate("+Me*.57+"px,"+(B*.53-42)+"px) scale(1.3) rotate(105deg)",opacity:1},{transform:"translate("+Me+"px,"+B+"px) scale(.62) rotate(216deg)",opacity:.35}],{duration:725,easing:"ease-in-out"}).onfinish=()=>oe.remove()}function ie(_e){P=0,!(F||I<0||document.hidden)&&(!s()&&_e-L>31&&(L=_e,n()),I>=0&&(P=requestAnimationFrame(ie)))}f.addEventListener("click",()=>{f.hidden||S<0||S>=6||document.body.dataset.roadState!==M||document.body.dataset.visitState!=="exterior"||performance.now()-R<1320||(R=performance.now(),l.ring(S,!0),J(),V(S+1),m(850),y.textContent=oo[S][1]+"\uFF0C\u7B2C"+(S+1)+"\u9846\u661F\u4EAE\u4E86",!c.matches&&(W=S,I=performance.now(),P||(P=requestAnimationFrame(ie))))});function ue(){m(3e3),!document.hidden&&I>=0&&S>=0&&!P&&(P=requestAnimationFrame(ie))}document.addEventListener("visibilitychange",ue);function Te(_e){if(S<0||S>6)return;let H=[innerWidth,innerHeight,S,_e.projectionMatrix.elements[5],_e.projectionMatrix.elements[9]].join();if(w===H)return;w=H;let he=o.getBoundingClientRect(),fe=ut=>(_.set(...ut).project(_e),[he.x+(.5+_.x*.5)*he.width,he.y+(.5-_.y*.5)*he.height]);if(S===6){if(c.matches||typeof g.animate!="function"||h.dataset.complete)return;h.dataset.complete="true";let[ut,je]=fe([.846,.97,-3.018]);d.forEach((rt,ct)=>{let et=rt.getBoundingClientRect(),O=et.x+et.width/2,Et=et.y+et.height/2,Mt=u("i",null,x);Mt.className="wish-flight",Mt.style.left=O+"px",Mt.style.top=Et+"px",Mt.animate([{opacity:0,transform:"scale(.4)"},{opacity:1,transform:"scale(.65)",offset:.12},{opacity:1,transform:"translate("+((ut-O)*.75+32)+"px,"+(je-Et)*.38+"px) rotate(90deg) scale(.56)"},{opacity:0,transform:"translate("+(ut-O)+"px,"+(je-Et)+"px) rotate(220deg) scale(.2)"}],{duration:1e3,delay:ct*105,easing:"ease-in-out",fill:"backwards"}).onfinish=()=>Mt.remove()});return}delete h.dataset.complete;let[,,Me,B,oe]=oo[S],[pe,be]=fe(Me),[Xe,We]=fe(oe),Z=Math.abs(be-fe([Me[0],Me[1]+B,Me[2]])[1]),ge=Math.min(Math.max(60,innerWidth*.33),Math.max(68,Z*1.91,2*Math.abs(Xe-pe)+50)),we=Math.min(innerHeight-10,Math.max(66,Z+Math.max(be-We+28,Z))),Ve=Math.max(2,Math.min(innerWidth-ge-2,pe-ge/2)),Ue=Math.max(4,Math.min(innerHeight-we-4,be+Z-we));Object.assign(f.style,{left:Ve+"px",top:Ue+"px",width:ge+"px",height:we+"px"}),g.style.left=Math.max(24,Math.min(ge-24,Xe-Ve))+"px",g.style.top=Math.max(26,Math.min(we-22,We-Ue))+"px",f.hidden=!1,v.forEach((ut,je)=>{let[rt,ct]=xs.steps[S*9+je],[et,O]=fe([rt,.035,ct]);ut.style.setProperty("--step",je),ut.style.setProperty("--size",Math.max(18,Math.min(innerWidth*.095,Math.abs(et-fe([rt+.107,.035,ct-.069])[0])*.91))+"px"),ut.hidden=et<5||et>innerWidth-5||O>innerHeight-8||O<0,ut.style.left=et+"px",ut.style.top=O+"px"})}return{arrive:le,render(_e,H,he,fe,Me){if(I>=0){let B=Math.min(1,Math.max(0,(performance.now()-I)/1350));r.animate(W,B),B>=1&&(I=-1)}r.render(Me?_e:0,c.matches?0:H,he,fe),Me&&Te(fe)},dispose(){F=!0,clearTimeout(p),G(),l.dispose(),r.dispose(),document.removeEventListener("visibilitychange",ue),[f,h,x,y].forEach(_e=>_e.remove())}}}var ul={surface:[[2313,0,-1633,9865,106],[2314,0,-1416,9804,1373],[2315,0,-3,9997,-259],[2393,0,-1183,9878,1009],[2394,48,-1533,9881,-121],[2395,120,69,9973,-730],[2396,0,1790,9721,-1517],[2474,0,11,9843,1765],[2475,24,131,9988,-475],[2476,948,262,9815,-1896],[2477,0,-118,9951,-979],[2478,0,-12,1e4,-12],[2555,0,1255,9874,963],[2556,348,1950,9792,-569],[2557,1050,698,9930,-954],[2558,114,98,9953,-962],[2559,0,260,9996,-120],[2636,0,1945,9804,-299],[2637,203,1522,9877,355],[2638,942,855,9963,-64],[2639,31,447,9961,-760],[2640,0,255,9996,-87],[2717,0,-10,9993,-366],[2718,0,404,9978,531],[2719,13,512,9986,146],[2720,0,281,9987,-426],[2799,0,-434,9987,281],[2800,0,-101,9999,57],[2801,0,-34,9990,-435],[2879,0,-291,9993,222],[2880,206,-777,9962,402],[2881,245,-1139,9935,-57],[2882,0,-621,9959,-654],[2953,0,-1055,9920,691],[2954,0,-1700,9853,192],[2955,0,-1599,9865,-344],[2960,0,-668,9941,851],[2961,784,-1426,9839,1075],[2962,1050,-706,9947,-747],[2963,0,-70,9932,-1159],[2964,0,-100,9999,-65],[3030,0,1493,9880,-389],[3031,0,1833,9775,-1043],[3032,0,1430,9891,362],[3033,0,1197,9851,1233],[3034,1,381,9864,1597],[3035,1,-193,9978,632],[3036,0,1189,9841,-1318],[3041,0,-1006,9914,843],[3042,496,767,9970,103],[3043,967,762,9932,-886],[3044,129,42,9956,-938],[3045,0,-129,9999,-31],[3110,0,1344,9890,614],[3111,420,1089,9933,-386],[3112,217,-330,9994,-41],[3113,0,201,9997,-136],[3114,199,534,9885,1412],[3115,312,526,9786,1991],[3116,38,1419,9879,-628],[3117,0,2034,9588,-1982],[3122,0,1422,9868,-769],[3123,164,1306,9914,-41],[3124,1029,950,9952,-220],[3125,23,712,9961,-515],[3126,0,91,9999,99],[3159,0,107,9982,593],[3193,0,-214,9996,191],[3194,29,52,9988,487],[3195,136,148,9996,-220],[3196,0,-24,9993,-378],[3197,44,-98,9930,1179],[3198,1050,540,9878,1458],[3199,981,740,9915,-1070],[3200,0,-45,9947,-1031],[3201,0,-1,1e4,-1],[3205,0,442,9984,-361],[3206,0,278,9996,109],[3207,8,241,9994,-229],[3208,0,-147,9998,125],[3246,0,83,9999,91],[3280,0,323,9993,176],[3281,0,384,9993,-13],[3282,0,-61,9998,184],[3283,0,-23,9955,952],[3284,1016,545,9950,840],[3285,1050,588,9964,-613],[3286,28,155,9961,-866],[3287,0,-3,1e4,-8],[3292,0,-345,9986,413],[3293,0,-297,9995,-91],[3371,0,348,9993,154],[3372,2,553,9972,496],[3373,0,761,9948,678],[3374,476,538,9983,-209],[3375,71,91,9990,-436],[3376,0,201,9998,-79],[3738,0,-51,1e4,66],[3739,0,91,9993,357],[3740,0,44,9975,709],[3741,278,292,9995,-104],[3742,0,165,9992,-362],[3964,0,-887,9958,210],[3965,34,-383,9993,2],[3966,0,-708,9942,811],[3967,105,-906,9958,-106],[3968,0,-377,9976,-587],[4713,0,1314,9899,-528],[4714,0,197,9945,-1025],[4715,0,-215,9818,-1889],[4722,0,-1562,9877,-76],[4723,59,-977,9952,30],[4724,1050,-1084,9877,1130],[4725,1020,-610,9957,-698],[4726,0,-232,9945,-1017],[4727,0,-243,9997,24],[4728,0,169,9996,-244],[4729,0,144,9999,11],[4730,0,-161,9996,240],[4731,0,-95,1e4,-26],[4732,0,-18,9949,1011],[4768,0,-55,9999,-153],[4824,0,637,9957,679],[4825,138,-529,9931,-1049],[4830,0,473,9987,193],[4841,424,-80,9870,-1606],[4904,17,-281,9991,-325],[4922,504,821,9896,-1177],[4976,0,-154,9999,-60],[5010,0,-529,9975,-471],[5046,0,-581,9972,-473],[5061,246,-1384,9892,-475],[5109,0,1142,9926,401],[5110,209,-595,9929,1035],[5111,2,581,9943,-897],[5112,0,498,9970,-591],[5119,0,-413,9906,-1303],[5120,179,-2,1e4,-43],[5121,865,90,9964,840],[5122,1050,-187,9974,-696],[5123,255,-923,9941,-577],[5124,207,-1021,9944,-287],[5125,237,-982,9947,-303],[5126,304,-1080,9939,234],[5127,229,-1034,9944,223],[5128,106,-886,9958,-215],[5129,0,-442,9972,608],[5130,0,-131,9983,576],[5165,0,-265,9995,-156],[5222,411,1929,9729,-1278],[5422,434,-45,9950,-998],[5466,84,1065,9926,-580],[5607,425,542,9960,711],[5626,0,694,9940,-847],[5708,271,924,9748,2028],[5714,93,-166,9879,-1545],[5802,0,32,9996,292],[5803,269,1432,9895,-172],[5804,396,877,9880,-1273],[5806,0,44,9999,-124],[5813,0,563,9971,-518],[5814,31,1141,9796,-1654],[5815,189,223,9992,325],[5816,904,828,9947,605],[5817,1134,1040,9945,-105],[5818,1147,51,9998,171],[5819,1037,-210,9992,-330],[5820,1160,29,9992,-397],[5821,823,-1,9996,276],[5822,1012,87,1e4,44],[5823,847,221,9987,-454],[5824,391,-642,9960,617],[5825,0,-366,9993,1],[5878,237,1381,9777,1584],[5898,312,32,9941,-1082],[6029,50,1382,9742,1785],[6030,0,170,9998,-84],[6085,267,1088,9935,-338],[6110,0,-64,9990,-453],[6196,0,266,9992,-311],[6235,0,-42,9995,-313],[6257,0,-219,9995,244],[6278,0,-88,9995,-309],[6300,57,1206,9923,-286],[6317,0,-135,9997,-225],[6452,0,519,9969,-589],[6540,0,468,9989,-31],[6541,0,89,9999,-87],[6544,0,-3,1e4,-19],[6545,0,-224,9980,599],[6547,0,1336,9890,634],[6548,34,1986,9752,-973],[6549,601,759,9961,-446],[6550,444,727,9970,-253],[6551,117,1418,9898,-163],[6552,97,1049,9926,604],[6553,469,974,9945,379],[6554,676,1415,9884,-559],[6555,110,1131,9933,-220],[6556,84,1078,9940,182],[6557,46,1273,9919,6],[6558,85,-424,9929,1109],[6559,0,-892,9932,753],[6619,0,-72,9997,231],[6739,0,-961,9953,85],[6839,0,62,9999,125],[6877,0,37,9998,212],[6924,0,-19,9998,221],[6925,14,-619,9976,301],[7002,0,45,1e4,-53],[7140,201,-1192,9912,578],[7187,5,-255,9997,-39],[7238,0,-182,9973,708],[7239,321,-1292,9915,-178],[7240,6,-498,9986,151],[7241,0,398,9988,277],[7242,0,1310,9905,-420],[7243,13,837,9965,1],[7244,576,322,9995,71],[7245,168,-191,9995,-242],[7246,1,-829,9965,135],[7247,0,-467,9982,381],[7248,0,386,9989,-247],[7249,0,437,9983,-398],[7250,0,229,9997,-54],[7251,0,454,9990,-56],[7252,0,30,9938,1111],[7253,0,313,9915,1267],[7353,378,-1409,9849,1002],[7372,63,-578,9980,-243],[7425,370,-328,9761,2149],[7426,119,-579,9982,-125],[7430,81,199,9801,1974],[7431,200,-1643,9817,-960],[7435,0,-1255,9755,1805],[7437,44,-2249,9688,-1040],[7470,0,-315,9994,160],[7471,0,-1112,9867,1186],[7472,333,-498,9952,-843],[7473,168,-223,9986,-474],[7474,74,-214,9989,-418],[7475,0,-629,9971,440],[7476,0,-289,9994,174],[7477,407,-654,9966,496],[7478,563,-1034,9944,212],[7479,4,-978,9948,-282],[7480,0,-923,9943,-526],[7525,10,-581,9835,-1712],[7531,0,-351,9891,-1432],[7535,0,530,9971,-540],[7540,0,1126,9868,-1163],[7574,243,194,9965,-818],[7575,370,-294,9991,-310],[7576,551,-661,9978,78],[7577,25,-183,9996,-208],[7578,0,-267,9991,339],[7579,6,-842,9920,945],[7580,88,-405,9990,167],[7581,0,-859,9962,167],[7630,0,1416,9894,316],[7636,0,1043,9934,477],[7637,62,1748,9801,940],[7638,50,1469,9855,851],[7641,174,1621,9853,537],[7643,298,1005,9916,-812],[7644,1,851,9964,62],[7646,475,997,9940,-446],[7648,400,367,9986,-372],[7681,38,1469,9890,174],[7682,461,538,9970,566],[7683,245,20,9999,-148],[7684,316,27,9999,-102],[7685,104,-362,9993,84],[7686,243,-852,9924,888],[7687,0,298,9995,39],[7688,0,846,9962,184],[7733,453,185,9998,10],[7734,0,1387,9898,-327],[7737,459,287,9994,-176],[7739,263,766,9965,341],[7742,125,767,9970,139],[7745,0,2091,9774,321],[7747,164,428,9990,135],[7757,193,93,9990,438],[7783,101,93,9991,417],[7835,12,-666,9978,-67],[7878,0,-889,9952,397],[7903,0,1043,9945,-70],[7927,0,-1280,9918,-36],[7951,28,1446,9857,862],[8008,5,230,9991,349],[8009,567,996,9947,234],[8010,63,964,9953,24],[8011,71,997,9932,602],[8012,0,565,9973,463],[8013,5,197,9998,-23],[8014,0,31,9972,-752],[8059,0,61,9995,320],[8089,143,1063,9940,268],[8132,142,709,9937,863],[8133,0,-139,9996,260],[8153,0,784,9969,68],[8178,0,96,9999,135],[8179,0,-194,9998,15],[8180,0,-236,9996,-121],[8181,0,-711,9971,262],[8207,0,-323,9991,-275],[8208,0,1109,9931,385],[8236,0,-272,9996,-20],[8247,0,-631,9979,-164],[8248,153,468,9982,378],[8263,0,-258,9996,85],[8287,0,602,9980,-213],[8326,0,498,9987,-59],[8370,0,404,9990,182],[8421,0,489,9985,265],[8443,0,163,9996,-211],[8469,0,385,9982,452],[8480,0,524,9980,343],[8502,0,353,9978,553],[8567,0,706,9968,368],[11524,0,147,9851,1714],[11564,0,-54,9998,205],[11565,0,-514,9869,1530],[11611,0,-2113,9643,1598],[11614,224,-1042,9567,2719],[11621,0,-998,9936,529],[11624,641,-659,9706,2315],[11630,0,1151,9875,1078],[11634,679,337,9676,2503],[11681,0,-74,9907,1355],[11682,333,157,9859,1664],[11683,0,1548,9699,-1881],[11684,0,869,9878,-1289],[11780,0,2149,9766,-20],[11800,706,242,9690,2460],[11930,8,2363,9594,-1540],[11956,668,634,9855,1571],[12047,0,-259,9886,-1483],[12062,0,1302,9877,-862],[12072,766,1354,9747,1776],[12117,0,-1280,9918,-37],[12118,0,-1079,9872,-1173],[12121,0,64,9995,296],[12122,587,1931,9809,-210],[12123,0,2613,9610,-909],[12124,0,805,9962,-324],[12163,1,-2756,9611,-192],[12167,0,1916,9793,-647],[12168,462,1260,9882,874],[12169,39,-2632,9639,407],[12170,0,-408,9923,-1174],[12172,2,-1622,9841,-723],[12173,0,157,9995,-280],[12174,15,1765,9828,-538],[12175,0,-73,9940,-1089],[12178,0,-729,9864,-1476],[12180,0,162,9993,351],[12181,0,-185,9885,-1499],[12184,0,-287,9881,-1511],[12219,0,-108,9997,-233],[12220,0,-358,9992,170],[12221,184,-547,9780,-2013],[12224,0,317,9994,168],[12225,0,273,9986,448],[12268,0,-309,9876,-1537],[12274,0,-12,9900,-1409],[12331,0,-272,9863,-1629],[12351,30,152,9930,-1168],[12480,48,525,9952,-828],[12481,0,-222,9997,114],[12598,0,1614,9757,-1483],[12599,597,1163,9911,650],[12600,1,869,9959,239],[12601,0,-323,9875,-1543],[12627,0,84,9998,200],[12628,0,-195,9994,282],[12629,0,21,9998,-217],[12683,1,-366,9959,-829],[12703,146,-907,9958,157],[12733,0,-255,9996,-142],[12735,363,-331,9965,766],[12803,0,189,9998,19],[12821,408,91,9999,-75],[12983,0,1332,9863,-974],[12984,0,848,9939,704],[12985,0,915,9922,848],[12991,0,38,1e4,81],[12992,3,-141,9987,484],[12993,342,-154,9999,68],[12994,0,-306,9994,181],[13032,0,140,9999,-38],[13055,417,1654,9844,603],[13152,1,-328,9993,157],[13174,159,-688,9974,201],[13267,151,-966,9917,854],[13288,500,-644,9977,214],[13332,0,187,9997,153],[13426,411,-907,9887,1191],[13447,696,-819,9965,-141],[13484,0,71,9943,1063],[13485,0,-218,9896,1424],[13489,0,-15,9997,232],[13490,639,-919,9958,20],[13491,709,197,9997,-141],[13492,0,168,9990,409],[13630,516,-217,9911,1317],[13653,610,866,9945,-583],[13752,688,-155,9986,512],[13773,200,1369,9899,-377],[13797,0,-489,9900,-1325],[13924,718,872,9954,-384],[13960,17,-781,9963,361],[13974,0,8,9992,403],[13995,257,-2417,9387,-2457],[14010,0,584,9973,455],[14046,0,21,9972,750],[14081,0,-958,9935,614],[14082,439,-732,9938,840],[14083,0,-495,9937,1007],[14084,0,-480,9778,-2040],[14085,0,-377,9968,-711],[14088,619,1740,9844,-251],[14089,74,64,9999,106],[14090,0,-87,9996,272],[14092,0,-520,9985,149],[14093,0,-215,9996,-189],[14094,0,987,9951,-43],[14197,0,111,9983,565],[14228,417,1907,9813,-250],[14258,0,317,9992,245],[14260,281,-3382,9405,341],[14283,0,-345,9993,117],[14284,490,8,9674,-2532],[14306,0,-386,9993,27],[14328,0,-296,9996,-38],[14351,0,-149,9999,-42],[14371,0,834,9962,-240],[14392,417,-1348,9900,416],[14411,0,-80,9863,-1647],[14485,0,-230,9997,116],[14505,428,482,9977,480],[14523,415,-617,9738,-2189],[14631,0,-799,9958,446],[14632,3,-255,9987,446],[14633,0,529,9967,608],[14634,0,231,9760,-2165],[14635,0,-52,9990,-434],[14640,127,-718,9870,1438],[14641,0,-1070,9939,-285],[14642,0,-1765,9823,634],[14643,287,-669,9968,-442],[14644,417,253,9948,-988],[14645,0,-694,9964,479],[14701,0,-36,9997,253],[14724,220,598,9971,480],[14749,74,1022,9705,-2181],[14870,0,-234,9995,201],[14913,0,-1714,9800,1009],[14952,0,-88,9938,-1107],[15089,0,-497,9938,992],[15302,0,-68,9994,-352],[15303,0,855,9954,-421],[15310,0,-367,9818,1866],[15312,0,-1265,9913,-350],[15313,54,525,9799,-1925],[15314,3,72,1e4,-24],[15315,0,-879,9912,990],[15455,0,-390,9878,1506],[15583,0,442,9861,1602],[15584,0,-711,9775,1986],[15708,0,316,9883,1494],[15709,0,164,9698,2433],[15811,0,15,9998,215],[15812,10,165,9693,2455],[15814,0,516,9856,-1611],[15815,0,500,9799,-1930],[15816,0,-29,9973,736],[15856,0,-426,9605,2750],[15857,0,237,9890,1460],[15862,0,21,9779,2089],[15863,78,-306,9937,1075],[15867,0,1876,9795,736],[15868,259,250,9756,2183],[15873,0,3268,9353,1359],[15874,210,1448,9858,849],[15917,304,1748,9595,2209],[15918,97,1724,9680,1823],[15919,0,1134,9814,-1548],[15920,0,-243,9958,-883],[15922,0,354,9977,-571],[15923,0,-80,1e4,-53],[15958,100,1195,9928,102],[15960,0,416,9984,383],[15962,140,42,9880,1542],[15965,0,634,9917,1122],[15967,61,-602,9944,874],[15968,58,-116,9991,405],[15969,42,-82,9993,372],[15970,40,308,9759,2161],[15973,19,442,9968,-670],[15974,3,-371,9985,-406],[16018,0,130,9987,489],[16019,93,970,9775,1875],[16020,16,-503,9900,-1319],[16021,0,-862,9963,-32],[16022,0,-306,9994,-178],[16023,5,-458,9971,-611],[16024,0,-346,9990,-289],[16025,0,-807,9950,583],[16026,0,-574,9893,1341],[16057,0,-456,9986,-270],[16058,3,966,9642,2470],[16061,0,33,9995,314],[16062,0,610,9857,1570],[16064,0,-466,9969,630],[16065,0,508,9859,1596],[16068,0,-505,9980,387],[16069,0,698,9874,1419],[16071,0,-88,9992,-399],[16072,0,842,9881,1284],[16076,0,965,9896,1071],[16119,0,-228,9997,-41],[16122,0,1464,9772,1535],[16124,0,774,9964,-332],[16125,257,210,9994,277],[16126,93,-767,9968,-230],[16127,0,-669,9973,-303],[16128,323,-908,9937,654],[16129,0,587,9959,-684],[16130,0,1472,9874,-572],[16161,0,-243,9980,-576],[16168,0,724,9973,-126],[16169,0,-54,1e4,-44],[16198,22,-1041,9946,-30],[16199,0,-426,9948,929],[16251,0,-652,9924,1043],[16252,0,-243,9994,-240],[16272,0,-77,1e4,17],[16291,3,337,9925,-1175],[16292,0,-3,1e4,-6],[16312,0,-62,9791,2034],[16313,5,-58,9937,-1121],[16314,1,79,9999,-71],[16315,0,95,9994,-329],[16335,10,-107,9923,-1234],[16336,3,51,9999,-92],[16337,1,33,9996,-290],[16357,16,-306,9903,-1355],[16358,6,-103,9999,-92],[16359,2,-114,9997,-235],[16360,0,-195,9994,-293],[16417,100,-559,9982,-239],[16418,407,-787,9951,-603],[16425,0,-426,9981,-438],[16426,2,-347,9993,140],[16427,85,184,9997,-135],[16428,1,-233,9954,-932],[16429,0,-947,9946,-433],[16459,470,-1354,9908,69],[16460,25,-880,9857,-1437],[16461,11,-272,9996,-96],[16462,3,-275,9994,-192],[16463,1,-314,9993,-216],[16481,0,-67,9901,1406],[16482,0,-601,9970,-492],[16483,17,-413,9990,-147],[16484,6,-370,9991,-192],[16485,2,-331,9992,-220],[16486,0,-246,9996,-98],[16503,25,-812,9879,-1318],[16504,11,-302,9993,-241],[16505,4,-214,9993,-306],[16506,1,-85,9996,-253],[16523,16,-8,9998,-177],[16524,6,-20,9993,-378],[16525,2,25,9992,-387],[16542,23,-53,9948,-1021],[16543,10,82,9994,-343],[16544,3,30,9992,-402],[16545,1,1,9995,-326],[16561,14,-210,9976,-656],[16562,5,-53,9995,-305],[16563,1,-201,9995,-249],[16578,7,183,9978,-644],[16579,2,-535,9985,-66],[16591,1,-369,9993,91],[16600,0,1393,9896,358],[16601,516,-94,9999,-79],[16611,0,1011,9941,389],[16613,0,-469,9929,-1091],[16615,0,825,9961,-322],[16616,348,534,9930,-1049],[16618,15,1036,9936,-455],[16660,0,-27,9999,-101],[16661,83,183,9957,-903],[16663,0,79,1e4,8],[16671,0,1363,9845,1107],[16672,210,1600,9836,832],[16673,71,860,9956,363],[16674,202,782,9967,232],[16675,0,-1044,9934,485],[16706,129,709,9951,-688],[16710,5,238,9973,-694],[16712,195,876,9959,-225],[16744,389,674,9977,119],[16745,0,-1,9996,-298],[16761,0,874,9943,607],[16797,0,-367,9964,-758],[16817,311,877,9961,-108],[16818,15,1e3,9929,645],[16904,75,636,9964,553],[16905,25,685,9826,1725],[16970,0,-906,9922,-858],[16971,176,1196,9883,942],[16993,0,-763,9440,3209],[17051,0,-1265,9884,-836],[17057,0,138,9999,43],[17058,137,220,9988,430],[17059,688,238,9988,-420],[17060,57,214,9976,664],[17126,392,602,9969,508],[17151,0,586,9633,2621],[17161,569,639,9964,557],[17197,0,138,9999,-72],[17198,553,1206,9927,-84],[17224,0,-126,9993,364],[17256,0,-377,9983,441],[17317,329,1023,9916,-791],[17336,0,-210,9997,93],[17488,38,627,9979,-165],[17690,9,609,9981,15],[17691,328,261,9710,2376],[17692,0,1951,9744,1118],[17744,128,-137,9930,1177],[17842,0,26,9999,-116],[17895,0,74,9999,-86],[17931,507,596,9912,1182],[17951,0,-385,9993,33],[18003,0,-364,9993,-69],[18094,0,84,9995,-308],[18139,537,1062,9857,1306],[18179,0,157,9996,-221],[18330,524,2083,9759,655],[18523,299,2811,9596,121],[18725,32,1278,9913,327],[18726,66,474,9988,96],[18804,0,1732,9827,658],[18981,0,-253,9996,110],[19039,0,-203,9992,332],[19040,0,-144,9999,73],[19041,0,-13,9999,-149],[19042,0,119,9994,-329],[19043,0,148,9994,-299],[19740,5,-345,9994,-62],[19741,16,-275,9994,-206],[19744,0,-43,1e4,5],[19748,0,-270,9994,-231],[19749,0,-474,9988,-83],[19752,0,-276,9980,-576],[19753,0,-229,9997,-121],[19754,0,-328,9993,-179],[19780,0,-826,9958,-399],[19860,11,-1442,9893,-239],[19932,269,-2251,9732,467],[20038,652,-2826,9553,869],[20114,979,-1903,9815,185],[20134,0,-656,9976,241],[20172,1050,-2309,9692,-862],[20220,0,-1025,9947,-19],[20221,355,-525,9945,907],[20222,1013,-649,9967,498],[20223,124,-1165,9738,-1950],[20229,0,-172,9998,51],[20230,711,-948,9953,212],[20231,0,-1549,9863,560],[20233,0,154,9927,-1199],[20234,117,-614,9978,-265],[20235,25,-1171,9931,-50],[20236,0,-514,9968,-614],[20257,1031,-1683,9741,-1511],[20260,1058,-1343,9812,-1389],[20261,129,-361,9964,761],[20262,0,107,9962,-865],[20265,864,-680,9759,-2072],[20266,0,1767,9806,-853],[20267,663,-1360,9351,-3274],[20268,92,38,9954,961],[20270,385,-649,9757,-2091],[20271,380,641,9376,3416],[20272,0,48,9971,763],[20273,338,-298,9961,833],[20275,611,-146,9940,1082],[20276,0,-184,9963,-841],[20322,0,563,9979,-329],[20323,143,499,9954,821],[20324,1028,-466,9962,-737],[20325,659,-537,9792,-1957],[20326,0,-172,9998,-91],[20330,9,35,9958,911],[20331,343,-643,9956,684],[20332,0,-110,9997,235],[20334,0,49,9992,-409],[20335,1018,-987,9923,753],[20336,584,-909,9945,-514],[20337,0,-350,9931,-1116],[20358,798,-62,9792,2028],[20359,10,-1015,9754,-1958],[20361,0,368,9937,1056],[20362,181,-124,9957,915],[20363,782,823,9772,1959],[20364,0,-1115,9896,-906],[20365,817,552,9974,-469],[20367,0,-924,9895,-1110],[20368,918,-57,9942,-1077],[20369,0,336,9949,954],[20371,0,-864,9838,1571],[20372,940,-254,9953,-930],[20375,770,-121,9927,-1198],[20378,529,-159,9982,-585],[20425,0,153,9996,-234],[20426,0,335,9940,1044],[20427,545,961,9897,1061],[20428,303,-1054,9798,-1698],[20429,0,-907,9805,-1741],[20434,0,189,9852,1703],[20435,0,-152,9999,39],[20436,0,314,9988,-373],[20437,0,-814,9967,-56],[20438,0,-846,9964,5],[20439,1024,-354,9967,724],[20440,889,1,9960,-891],[20441,0,419,9904,-1314],[20442,0,100,9999,101],[20463,302,1012,9948,-71],[20465,129,-818,9845,1554],[20483,37,-1510,9791,-1363],[20512,0,103,9975,694],[20513,9,-862,9770,-1948],[20532,2,-529,9727,-2258],[20590,0,-546,9706,-2344],[20689,1,682,9955,658],[20800,0,612,9973,411],[20801,7,258,9916,1268],[20802,0,-825,9960,338],[20803,0,-469,9790,-1984],[20808,0,342,9816,1879],[20809,12,1080,9713,2121],[20810,272,-474,9970,609],[20811,0,-266,9996,-70],[20812,0,-454,9988,-201],[20813,501,418,9989,-231],[20814,822,810,9901,-1143],[20815,1,235,9959,-873],[20816,0,42,9995,316],[20913,75,752,9929,924],[20924,0,157,9960,882],[20926,0,-196,9925,-1204],[20929,0,-257,9709,-2381],[20930,40,-423,9958,809],[20931,0,46,9926,-1214],[20932,0,110,9944,1055],[20933,0,-585,9692,-2392],[20935,0,-34,9903,-1387],[20936,0,-1299,9914,162],[20983,0,183,9973,711],[20984,0,151,9826,1853],[20986,81,111,9763,-2163],[20993,0,-1009,9763,1915],[20994,175,-107,9996,273],[20995,0,725,9973,-67],[20996,0,579,9977,-366],[20997,5,841,9947,-589],[20998,46,130,9980,-620],[20999,0,-292,9979,-572],[21020,0,-750,9681,-2391],[21024,0,-126,9896,-1434],[21025,0,222,9710,-2379],[21026,0,183,9950,982],[21030,0,222,9930,-1164],[21031,0,1259,9767,-1739],[21032,1,1529,9826,-1058],[21082,0,1393,9845,-1070],[21131,0,677,9974,236],[21132,0,517,9835,-1731],[21140,0,419,9980,-480],[21141,0,1028,9933,-523],[21142,0,743,9967,-316],[21143,0,-286,9993,221],[21144,0,-139,9989,-438],[21145,0,-187,9979,-626],[21401,0,482,9950,870],[21530,0,-1598,9825,962],[21542,0,776,9948,661],[21618,0,-825,9910,1052],[21619,0,-887,9917,932],[21620,0,-505,9975,-497],[21626,444,-1195,9886,916],[21627,0,-465,9884,1445],[21628,5,523,9955,-795],[21629,5,-544,9984,169],[21630,0,-368,9993,58],[21631,317,-429,9983,384],[21632,161,-378,9972,-637],[21633,0,-397,9977,-557],[21695,489,-1670,9799,1093],[21748,0,-375,9969,-696],[21874,463,-86,9930,1179],[21935,19,-380,9986,370],[21936,0,-668,9728,-2219],[22004,341,-511,9891,1384],[22023,14,-836,9716,-2214],[22024,105,265,9991,331],[22082,0,-202,9978,636],[22083,50,-341,9917,1241],[22084,397,-733,9929,933],[22085,48,-416,9968,-683],[22086,0,-561,9792,-1951],[22087,0,-22,1e4,-87],[22090,0,-53,9996,267],[22091,469,-253,9971,724],[22092,179,1046,9940,329],[22093,613,-718,9974,72],[22094,521,-922,9957,-65],[22095,2,120,9991,-397],[22096,1052,-345,9968,721],[22097,758,-533,9968,-598],[22098,0,192,9933,-1137],[22099,0,436,9990,2],[22130,64,-584,9733,-2218],[22131,558,-1703,9759,1366],[22192,311,521,9981,331],[22214,0,-55,9977,-669],[22259,131,-899,9773,-1917],[22286,848,-1004,9912,863],[22357,10,-782,9881,-1322],[22380,488,-654,9975,255],[22408,164,191,9953,-946],[22467,965,-203,9734,2284],[22536,319,-2501,9512,-1806],[22568,180,794,9915,-1034],[22600,681,-457,9985,-302],[22693,0,-257,9968,760],[22694,301,-251,9890,1457],[22695,491,-393,9976,572],[22696,179,252,9929,-1162],[22697,730,91,9907,-1357],[22698,0,-239,9969,-743],[22700,42,-97,9999,126],[22701,42,-163,9987,493],[22702,882,-430,9989,181],[22703,610,-608,9954,747],[22704,979,3,9987,507],[22705,690,154,9971,-748],[22706,4,161,9994,-303],[22707,753,358,9959,826],[22708,1003,554,9934,-1001],[22709,4,554,9884,-1416],[22710,0,-6,9995,328],[22752,892,-179,9739,2262],[22776,752,-1568,9703,-1842],[22800,115,518,9933,-1036],[22843,794,58,9998,-176],[22907,874,-234,9828,1830],[22908,763,805,9857,-1478],[22933,264,691,9872,-1437],[22998,1,-380,9988,298],[22999,0,-347,9990,265],[23e3,0,-348,9990,267],[23011,831,-149,9999,-44],[23026,4,-260,9994,249],[23027,12,-204,9993,298],[23028,26,-241,9994,231],[23042,2,-306,9995,45],[23043,8,-128,9998,127],[23044,20,31,9997,224],[23045,37,112,9994,327],[23046,62,-119,9998,141],[23047,389,2430,9697,229],[23048,486,-670,9802,-1865],[23064,2,-382,9992,-146],[23065,9,-201,9998,-75],[23066,22,-21,1e4,82],[23067,43,101,9994,328],[23068,74,211,9980,603],[23069,829,-626,9786,1961],[23086,1,-455,9986,-261],[23087,5,-384,9990,-220],[23088,15,-280,9996,-75],[23089,33,-139,9998,175],[23090,59,12,9990,437],[23091,95,-606,9946,837],[23107,3,-385,9990,-246],[23108,10,-385,9991,-151],[23109,24,-310,9995,35],[23110,46,-149,9995,286],[23111,77,21,9986,524],[23129,1,-221,9996,-179],[23130,6,-303,9994,-144],[23131,16,-262,9996,-70],[23132,34,-129,9998,117],[23133,61,28,9993,368],[23134,96,595,9843,1662],[23153,3,-3,9999,-122],[23154,10,23,9999,-146],[23155,25,102,9999,-13],[23156,46,204,9995,253],[23157,77,579,9874,1470],[23179,1,364,9992,-135],[23180,6,376,9991,-172],[23181,17,418,9991,-68],[23182,34,420,9989,217],[23183,60,627,9895,1302],[23184,707,57,9999,145],[23185,5,881,9956,-324],[23186,510,-824,9854,-1492],[23209,3,469,9987,-203],[23210,11,488,9988,-68],[23211,25,489,9985,249],[23212,46,671,9913,1135],[23258,0,-1447,9824,1182],[23259,89,-1935,9671,1653],[23260,104,-1006,9946,245],[23261,475,-536,9634,-2626],[23262,0,582,9806,-1871],[23263,0,249,9990,-361],[23265,433,-152,9820,1882],[23266,702,26,9979,647],[23267,666,-352,9971,-674],[23268,546,408,9991,84],[23269,901,525,9967,-624],[23270,44,387,9984,-418],[23271,304,1114,9932,335],[23272,573,1270,9885,-825],[23273,0,202,9988,-451],[23315,1,225,9995,-214],[23316,7,264,9996,-106],[23317,17,353,9992,196],[23318,34,252,9947,999],[23329,921,166,9887,1488],[23350,4,-46,9998,-193],[23351,11,51,9998,191],[23382,2,-271,9992,-305],[23383,7,-286,9993,251],[23452,0,-84,9995,-298],[23470,402,-102,9714,-2374],[23471,0,75,9976,-687],[23506,572,-556,9984,-90],[23542,754,763,9817,1743],[23580,0,49,1e4,-29],[23624,297,316,9746,-2217],[23648,0,171,9863,-1641],[23694,411,-423,9983,393],[23715,482,1036,9755,1941],[23756,239,640,9909,-1183],[23778,0,483,9715,-2320],[23830,239,-905,9946,516],[23847,280,1028,9731,2061],[23893,0,-2626,9440,1997],[23894,0,-1323,9912,98],[23895,111,524,9915,-1191],[23896,98,1119,9657,-2343],[23897,0,-12,1e4,-46],[23900,96,486,9970,602],[23901,401,104,9809,1943],[23902,327,317,9930,-1136],[23903,387,615,9980,-162],[23904,198,311,9989,-341],[23905,0,166,9966,-812],[23906,0,682,9974,-246],[23907,0,548,9982,-253],[23943,190,816,9850,-1520],[23960,59,344,9666,-2540],[23978,0,400,9991,-148],[24015,0,-49,1e4,47],[24036,94,665,9972,-357],[24037,93,907,9691,-2296],[24059,0,-279,9995,173],[24060,100,85,9667,2558],[24082,0,-196,9997,127],[24083,69,273,9929,-1162],[24105,0,3,1e4,-21],[24127,0,14,9999,-119],[24156,0,76,9999,-133],[24206,24,765,9747,-2101],[24243,65,650,9966,497],[24279,10,37,9934,1145],[24280,7,1030,9860,-1309],[24334,0,266,9996,-90],[24393,1,1960,9374,-2879],[24406,0,268,9996,-92],[24456,0,259,9962,-837],[24478,17,5,9969,-786],[24479,0,-421,9897,1371],[24548,0,1897,9774,-930],[24549,0,973,9905,-968],[24550,0,868,9715,-2207],[24551,0,155,9998,-159],[24555,0,-13,1e4,-65],[24556,8,-120,9701,2423],[24557,13,363,9927,-1152],[24558,0,-83,9999,136],[24559,0,-107,9999,-114],[24625,0,774,9530,-2930],[24708,0,-273,9929,1162],[24709,0,118,9972,733],[24744,0,1005,9861,1326],[24808,0,719,9947,-732],[24809,0,182,9996,207],[24810,0,268,9991,-343],[24811,0,71,9978,-656],[24896,0,702,9975,13],[24897,0,-755,9939,800],[24898,0,150,9952,-964],[24899,0,1209,9812,-1506],[24908,0,-443,9990,-111],[24909,12,-804,9962,346],[24910,8,-407,9986,-351],[24911,0,-126,9974,-710],[25001,0,1614,9867,-170],[25002,94,-561,9736,2214],[25003,0,10,1e4,3],[25004,198,1080,9676,-2281],[25005,0,1634,9756,-1465],[25014,0,-547,9982,232],[25015,653,-470,9986,252],[25016,574,-652,9948,-784],[25017,0,300,9892,-1436],[25018,0,433,9991,-20],[25065,0,1,9993,375],[25107,0,914,9868,-1336],[25186,116,-1063,9371,-3326],[25208,0,-60,9998,198],[25236,506,-1405,9216,-3618],[25305,630,376,9692,-2432],[25306,0,171,9960,873],[25393,0,-282,9949,971],[25394,0,636,9865,1508],[25395,16,1536,9845,-844],[25396,484,-224,9935,-1116],[25397,0,-176,9945,-1035],[25401,0,-166,9999,21],[25402,0,-377,9993,10],[25403,11,-771,9968,220],[25406,0,816,9966,-95],[25407,739,244,9955,913],[25408,833,198,9930,-1167],[25409,8,-375,9880,-1495],[25410,0,-146,9999,21],[25454,500,1800,9733,-1424],[25474,93,-1209,9925,154],[25510,430,1793,9766,-1189],[25526,0,137,9989,448],[25541,447,2623,9643,-368],[25544,328,-1026,9933,527],[25545,341,3051,9523,82],[25549,231,1861,9800,-707],[25551,45,-989,9944,-375],[25552,191,-778,9945,695],[25553,296,2045,9705,-1280],[25557,357,1762,9843,-60],[25574,0,592,9800,-1901],[25589,440,645,9968,-472],[25630,0,-113,9856,-1687],[25631,91,-367,9961,801],[25632,298,1094,9918,666],[25633,477,195,9973,-704],[25634,108,1320,9869,-923],[25640,0,-381,9983,431],[25641,368,-987,9951,73],[25642,694,-957,9949,327],[25643,0,146,9969,776],[25645,0,280,9994,219],[25646,496,809,9942,715],[25647,792,659,9968,-442],[25648,31,174,9925,-1213],[25649,0,-441,9990,-28],[25672,378,-797,9966,225],[25720,631,-398,9909,-1289],[25721,0,1133,9897,-880],[25755,532,866,9961,173],[25836,7,101,9991,-423],[25863,536,1214,9923,231],[25864,570,-1403,9890,472],[25985,132,-212,9935,-1119],[26011,453,110,9999,95],[26063,750,361,9977,-566],[26137,352,-20,9861,-1662],[26138,482,-406,9878,1501],[26159,674,-799,9938,-772],[26264,503,-42,9944,-1054],[26280,813,42,9997,-230],[26335,214,-5,9822,1877],[26346,630,24,9957,-927],[26347,598,-296,9995,149],[26370,789,-1086,9850,1344],[26400,723,896,9935,-702],[26423,0,-75,9945,1042],[26424,591,-500,9987,-57],[26474,0,372,9934,-1081],[26475,558,1576,9863,-490],[26476,510,1011,9947,-173],[26477,787,524,9986,94],[26478,381,483,9956,-806],[26484,267,-228,9992,322],[26485,632,980,9939,-509],[26486,0,-213,9993,307],[26488,0,-384,9992,68],[26489,11,-29,9999,110],[26490,199,862,9948,-550],[26491,0,365,9992,-183],[26528,775,1419,9873,-721],[26530,0,29,1e4,-71],[26547,339,706,9947,-745],[26548,0,176,9998,-36],[26567,261,1897,9809,427],[26603,682,1358,9907,-24],[26604,0,-223,9993,297],[26659,12,1409,9893,-382],[26675,0,-898,9960,23],[26698,586,1435,9891,342],[26717,0,-615,9981,-9],[26741,174,273,9900,-1381],[26804,0,1393,9806,-1378],[26836,459,978,9951,119],[26983,285,935,9918,869],[27007,25,870,9926,-850],[27128,82,1375,9891,-523],[27149,0,-377,9984,430],[27281,0,-479,9980,423],[27282,18,1637,9856,-425],[27347,0,-145,9998,-116],[27350,1,-42,1e4,63],[27430,0,975,9931,-651],[27431,11,1353,9906,-180],[27432,32,412,9984,387],[27433,0,125,9999,56],[27437,0,-107,9999,87],[27438,0,-1164,9926,358],[27440,0,-273,9927,-1178],[27441,0,-887,9960,123],[27444,0,-852,9962,191],[27445,0,-505,9963,-694],[27446,0,-731,9955,-603],[27484,0,-260,9996,-97],[27522,2,-117,9999,-16],[27523,2,53,1e4,25],[27532,0,-373,9993,69],[27579,0,-212,9998,-23],[27580,0,-380,9987,-338],[27581,0,-491,9987,-107],[27582,0,-414,9991,97],[27583,0,-381,9991,207],[27633,51,-1559,9856,661],[27683,0,256,9996,-101],[27852,95,-1684,9827,766],[27853,0,390,9989,-266],[27953,0,-91,9997,-235],[27954,0,-256,9992,-313],[28015,94,-1373,9900,313],[28016,0,434,9989,-197],[28192,171,-1199,9927,-89],[28319,0,-654,9967,474],[28356,330,-1274,9918,111],[28517,425,-855,9958,342],[28518,89,-1244,9905,-583],[28591,0,32,1e4,-41],[28592,426,-640,9959,640],[28593,283,-940,9939,579],[28594,450,-1422,9893,331],[28595,0,-672,9950,734],[28749,446,-383,9926,1151],[28803,331,193,9997,-177],[28921,261,343,9854,1669],[28959,502,952,9954,-88],[29020,1,54,9939,1100],[29056,433,354,9981,495],[29072,0,-611,9973,397],[29088,251,191,9998,91],[29092,394,50,9990,-445],[29141,0,-433,9990,105],[29142,170,21,9919,1266],[29143,808,-194,9991,-377],[29144,499,487,9987,171],[29145,0,61,9984,570],[29177,839,-544,9985,60],[29180,1021,-430,9979,487],[29183,845,695,9882,1365],[29186,503,1559,9602,2318],[29189,69,1144,9827,1457],[29192,0,651,9979,-28],[29195,0,-7,9965,-834],[29243,2,467,9912,1236],[29244,939,802,9959,416],[29245,87,321,9995,44],[29246,0,-772,9914,1053],[29338,0,33,1e4,-19],[29339,0,397,9987,315],[29340,0,-955,9806,1714]],posts:[[25.717,.667,-7.974,.88],[23.117,.7277,-5.378,.96],[24.242,.614,-9.535,.81],[20.133,.6974,-7.985,.92],[18.196,.6898,-11.302,.91],[17.042,.6595,-10.994,.87],[13.961,.5761,-8.569,.76],[12.618,.6595,-5.488,.87],[11.134,.614,-6.814,.81],[10.221,.6974,-4.915,.92],[9.285,.7125,-1.383,.94],[7.977,.8869,-4.073,1.17],[4.914,.5912,.052,.78],[3.784,.6898,-2.785,.91],[2.252,.6367,2.338,.84],[-1.154,.7883,-3.006,1.04],[1.853,.6625,-2.93,.874]],stars:[[25.583000000000002,.26016,-7.243,.94],[20.508,.29332,-8.512,.88],[14.07,.265,-4.1,1],[10.911,.22756,-3.154,.79],[4.811,.26432,-1.948,.88],[1.7730000000000001,.25116,1.68,.94]]};var Kp=`// All inputs in hinge-local metres, with the outer face toward negative Y.
// The WebGL and offline renderers both store these display colours in sRGB.
float timberSeed(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(.1573,.1231,.3917));
    a+=dot(a,a.yzx+19.17);
    return fract((a.x+a.y)*a.z);
}
float timberNoise(vec2 p){
    vec2 a=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(timberSeed(a),timberSeed(a+vec2(1.,0.)),f.x),
            mix(timberSeed(a+vec2(0.,1.)),timberSeed(a+1.),f.x),f.y)-.5;
}
vec3 panel(vec3 P,vec3 N,vec3 V,float code,float occ,float swing){
    N=normalize(N);
    V=normalize(V);
    if(dot(N,V)<0.)N=-N;
    vec3 key=normalize(vec3(-.59,-.7,.79));
    vec3 L=normalize(mix(key,vec3(-.09,-.94,.89),swing));
    vec3 R=reflect(-V,N);
    float rim=pow(max(0.,1.-dot(V,N)),2.2);
    float diffuse=clamp(.48+.52*dot(L,N),0.,1.);
    float s=clamp(occ,.16,1.);
    vec2 d=P.xz-vec2(.055,1.41);
    float lantern=.21/(.21+dot(d,d));
    vec3 wash=vec3(.687,.654,.62)+vec3(.362,.319,.297)*diffuse;
    wash+=vec3(.238,.119,.018)*lantern+vec3(.069,.026,.004)*swing;
    vec3 c;
    if(code<48.5||abs(code-51.)<.5){
        float board=floor(P.x/.163);
        float crossbar=(abs(P.z-.711)<.04||P.z<.19||P.z>1.62)&&P.x>.08&&P.x<.744?1.:0.;
        vec2 a=mix(P.xz,P.zx,crossbar);
        float w=timberNoise(a*vec2(13.,3.3))+.27*timberNoise(a*vec2(44.,7.));
        float along=a.x+.0072*w+.0017*sin(a.y*12.+6.*sin(a.x*19.));
        float large=timberNoise(vec2(along*66.,a.y*3.1));
        float cut=sin(along*853.+large*6.);
        float fine=1.-smoothstep(.001,.007,fwidth(along));
        float grain=timberNoise(vec2(along*433.,a.y*42.));
        vec3 dye=code<47.5?vec3(.578,.281,.139):code<49.?vec3(.432,.182,.089):vec3(.224,.085,.048);
        c=dye*(1.+.233*w+.191*large+.033*cos(board*3.76)+fine*(.052*cut+.125*grain));
        c+=vec3(.16,.082,.039)*rim;
        c*=.76+.24*smoothstep(.021,.28,P.z);
        c*=1.-.21*exp(-abs(P.x-.414)*8.-abs(P.z-1.254)*12.);
        float catchlight=pow(clamp(dot(N,normalize(V+L)),0.,1.),38.);
        c+=vec3(.12,.088,.054)*catchlight;
    }else if(code>53.5){
        c=code<54.5?vec3(.068,.257,.241):vec3(.727,.036,.104);
        c+=vec3(.71,.56,.36)*pow(max(0.,dot(N,normalize(V+L))),24.);
    }else{
        float iron=abs(code-52.)<.5?1.:0.;
        float shine=pow(max(dot(N,normalize(L+V)),0.),47.);
        float soft=pow(max(0.,dot(N,normalize(V+vec3(.69,-.48,.62)))),12.);
        float stripe=pow(max(0.,1.-abs(R.z-.36-.21*R.x)),7.);
        float window=pow(max(0.,1.-abs(R.x-.64)),6.)*.6;
        float arch=pow(clamp(.48+.5*cos(7.6*R.z+3.*R.x),0.,1.),5.);
        vec3 bronze=code<49.5?vec3(.806,.506,.181):code>52.5?vec3(.861,.536,.178):vec3(.953,.728,.387);
        c=mix(bronze,vec3(.218,.171,.156),iron)*(.57+.36*diffuse+.20*arch);
        c+=vec3(.65,.404,.14)*(.31*rim+.36*stripe)*(1.-.75*iron);
        c+=vec3(.986,.852,.595)*(.9*shine+.36*soft+.12*arch)*(1.-.48*iron);
        c+=vec3(.262,.293,.328)*(window+.22*rim);
        c+=.027*timberNoise(P.xz*241.);
    }
    c*=wash*(.47+.53*s);
    c+=vec3(.017,.017,.026);
    c*=1.-.095*smoothstep(1.49,1.715,P.z);
    return clamp(c,vec3(.007),vec3(1.));
}`;var Tv=9,Jp=7,Yp=Tv*Jp;function Zp(){let i=new Vt,e=[],t=[];for(let[o,[c,l]]of xs.steps.entries())for(let u=0;u<Jp;u++)e.push(c,.045,l),t.push(u,2.399963*(o*7+u),.52+.47*Math.sin(o*58+u*1.367));i.setAttribute("position",new Tt(e,3)),i.setAttribute("seed",new Tt(t,3));let n={height:{value:768},glow:{value:1}},s=new pn({transparent:!0,blending:Xs,depthTest:!0,depthWrite:!1,toneMapped:!1,uniforms:n,vertexShader:`
      attribute vec3 seed;
      varying float intensity;
      varying float type;
      uniform float height,glow;
      void main(){
        vec3 pt=position;
        float range=length(cameraPosition.xz-position.xz);
        float arrive=1.-smoothstep(.43,2.89,range);
        float age=clamp((arrive-.3*seed.z)*1.43,0.,1.);
        float drift=.038+.082*age;
        float fade=smoothstep(.23,.91,range);
        type=seed.x;
        float sz=.39;
        if(type>.5){
          pt.xz+=drift*vec2(cos(seed.y),sin(seed.y));
          pt.y+=age*(.088+seed.z*.12)+.04*sin(age*3.14159);
          intensity=sin(age*3.14159)*(.37+seed.z*.83);
          sz=.023+.024*seed.z;
        }else{
          intensity=.42*arrive;
        }
        intensity*=fade*glow;
        vec4 p=modelViewMatrix*vec4(pt,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(sz*height*projectionMatrix[1][1]*.5/max(-p.z,.4),2.,146.);
        if(intensity<.001)gl_PointSize=1.;
      }`,fragmentShader:`
      varying float intensity;
      varying float type;
      void main(){
        vec2 q=abs(gl_PointCoord*2.-1.);
        float d=length(q);
        float w=max(0.,1.-d);
        float core=1.-smoothstep(.05,.36,d);
        float ray=w*w*(1.-smoothstep(.0,.15,min(q.x,q.y)));
        vec3 tint=type<.5 ? vec3(1.,.562,.217)*w*w :
          mix(vec3(1.,.721,.258),vec3(1.,.951,.72),core)*(.8*core+ray+.28*w*w);
        gl_FragColor=vec4(tint*max(0.,intensity),1.);
      }`}),r=new pi(i,s);r.frustumCulled=!1,r.renderOrder=4,r.visible=!1;let a=!1;return{snow:r,arrive(o,c){a=o==="walking"&&Number.isInteger(c)&&c>=0&&c<6,i.setDrawRange(a?c*Yp:0,a?Yp:0),r.visible=!1},render(o,c,l,u){r.visible=a&&c&&l>.01&&!u,n.height.value=o,n.glow.value=l},dispose(){i.dispose(),s.dispose()}}}async function $p(i){try{let[e,t]=await Promise.all([i.loadAsync("assets/v28-stardust/winter.glb"),new ks().loadAsync("assets/v28-stardust/shade.png")]);return t.flipY=!1,{wardrobe:e.scene,shade:t}}catch(e){return console.warn("Winter decorations unavailable",e),null}}function Ev(i){let e=new z;i.updateMatrixWorld(!0),i.traverse(t=>{if(t.name==="Hare"&&t.isMesh&&t.geometry.translate(0,.081,0),t.name==="Lantern"&&Math.abs(t.position.x-11.097)<.002&&(t.position.y=.104),t.isPoints&&t.geometry.getAttribute("lens")){let o=t.geometry.getAttribute("position");for(let c=0;c<o.count;c++)Math.abs(o.getX(c)-11.097)<.002&&Math.abs(o.getZ(c)+2.11)<.002&&(o.setY(c,o.getY(c)+.123),o.needsUpdate=!0)}let n=/^R(?:23|44|46|52)_Snowshoe/;if(n.test(t.name)&&!n.test(t.parent?.name||"")&&(t.position.x-=.145,t.position.z-=1.17,t.updateMatrix(),t.updateMatrixWorld(!0)),t.name==="Cabin_Door"&&(t.visible=!1),!t.isMesh)return;if(t.isInstancedMesh&&/^Filled_spruce_sector_2_1/.test(t.name)){let o=new st,c=t.matrixWorld.clone().invert();for(let l=0;l<t.count;l++)t.getMatrixAt(l,o),o.premultiply(t.matrixWorld),e.setFromMatrixPosition(o),!(Math.hypot(e.x-21.066,e.z+12.598)>.014)&&(o.setPosition(23.848,e.y,-16.73),t.setMatrixAt(l,o.premultiply(c)),t.instanceMatrix.needsUpdate=!0,t.boundingSphere=null,t.boundingBox=null)}if(/^(Brown[_ ]twigs[_ ]in[_ ]snow|R22_WinterGrasses|R44_FrostySeedHeads|R5_ShedBrush)/i.test(t.name)&&(t.visible=!1),/^(Cabin_SnowDetails|R52_FrontWreath)/.test(t.name)&&(t.visible=!1),/^R43_CottageWindowFir/.test(t.name)){let o=t.geometry.getAttribute("position"),c=t.matrixWorld.clone().invert();for(let l=0;l<o.count;l++)e.fromBufferAttribute(o,l).applyMatrix4(t.matrixWorld),!(e.y<=.994)&&(e.y=.994+.049*Math.tanh((e.y-.994)/.064),e.applyMatrix4(c),o.setXYZ(l,e.x,e.y,e.z));o.needsUpdate=!0}if(!/^R26_CabinFestive/.test(t.name))return;let{index:s,attributes:r}=t.geometry;if(!s)return;let a=[];for(let o=0;o<s.count;o+=3)e.fromBufferAttribute(r.position,s.getX(o)).applyMatrix4(t.matrixWorld),!(e.z>-3.06&&e.y<1.861&&e.x>1.164&&e.x<1.986)&&a.push(s.getX(o),s.getX(o+1),s.getX(o+2));a.length!==s.count&&t.geometry.setIndex(a)})}function Rv(i){let e=i.getObjectByName("Greeter")?.material;if(!e?.isMeshStandardMaterial)return;let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+"-stardust-keep",e.onBeforeCompile=function(s,r){t.call(this,s,r),s.fragmentShader=s.fragmentShader.replace("wool*rib*.156","wool*rib*.075").replace("#include <opaque_fragment>",`
      float closeUp=1.-smoothstep(1.7,4.8,length(vViewPosition));
      float softWhite=smoothstep(.35,.64,min(diffuseColor.g,diffuseColor.b));
      float satin=1.-smoothstep(.008,.028,diffuseColor.r+diffuseColor.g+diffuseColor.b);
      float window=pow(max(dot(normal,normalize(vec3(-.13,.29,.92))),0.),64.);
      float line=abs(dot(normal,normalize(vViewPosition)));
      float fibre=sin(265.*toyPoint.y+2.3*cos(toyPoint.x*112.+toyPoint.z*50.));
      outgoingLight*=1.+.036*closeUp*fibre*wool;
      outgoingLight+=vec3(.072,.093,.117)*softWhite*pow(max(0.,1.-line),1.6);
      outgoingLight+=vec3(.161,.091,.049)*wool*max(0.,1.-line);
      outgoingLight+=vec3(.66,.733,.801)*window*(satin+.094*softWhite);
      outgoingLight*=.919+.081*sun;
      #include <opaque_fragment>`)}}function Cv(i){let e=i.getObjectByName("SnowTerrain")?.geometry,t=e?.getAttribute("position"),n=e?.getAttribute("normal");if(!(!t||!n||t.count!==39999||e.userData.stardust)){for(let[s,r,a,o,c]of ul.surface)t.setY(s,t.getY(s)+r*1e-4),n.setXYZ(s,a*1e-4,o*1e-4,c*1e-4);t.needsUpdate=!0,n.needsUpdate=!0,e.computeBoundingBox(),e.computeBoundingSphere(),e.userData.stardust=!0}}function Pv(i){return new pn({side:Zt,vertexColors:!0,toneMapped:!1,uniforms:{starShade:{value:i}},vertexShader:`
      varying vec3 ink, pos, nrm;
      varying vec2 paint;
      void main(){
        ink=color.rgb;
        pos=(modelMatrix*vec4(position,1.)).xyz;
        nrm=mat3(modelMatrix)*normal;
        paint=uv;
        gl_Position=projectionMatrix*(viewMatrix*vec4(pos,1.));
      }`,fragmentShader:`
      varying vec3 ink, pos, nrm;
      varying vec2 paint;
      uniform sampler2D starShade;
      ${Kp}
      float glow(vec3 d,float r){return r/(dot(d,d)+r);}
      void main(){
        vec3 n=normalize(nrm);
        vec3 v=cameraPosition-pos;
        float d=length(v); v/=max(.001,d);
        float k=floor(paint.x+.5);
        vec3 a=pow(ink,vec3(2.2));
        float ao=clamp(paint.y,0.,1.);
        if(k>=47.){
          vec3 leaf=panel(vec3(pos.x-.145,-pos.z-3.16,pos.y),vec3(n.x,-n.z,n.y),vec3(v.x,-v.z,v.y),k,ao,0.);
          gl_FragColor=vec4(mix(leaf,vec3(.19,.32,.514),1.-exp(-.00085*max(0.,d-3.)*max(0.,d-3.))),1.);
          return;
        }
        float gold=float(k==26.||k==27.||k==39.);
        float silk=float(k==28.||k==29.||k==41.);
        float ice=float(k==35.);
        float enamel=float(k==30.||k==23.);
        vec3 light=normalize(vec3(.43,.78,.56));
        vec3 side=normalize(vec3(-.95,.38,.05));
        float l=clamp(.30+.70*dot(n,light),0.,1.);
        float edge=max(dot(n,side),0.);
        vec3 tint=vec3(.128,.192,.34)*(.81+.35*n.y)+l*vec3(.789,.74,.69);
        vec3 b=pos-vec3(.039,1.45,-2.807);
        float hot=glow(b,.24)+glow(pos-vec3(1.586,1.34,-2.62),.116)
          +glow(pos-vec3(-.54,1.09,-2.963),.10)+glow(pos-vec3(2.504,1.18,-4.69),.141);
        tint+=vec3(.69,.312,.117)*hot*(.78+.22*l);
        vec3 c=a*tint+edge*vec3(.12,.19,.33)*a;
        float rim=clamp(1.-abs(dot(n,v)),0.,1.);
        vec3 refl=reflect(-v,n);
        float shine=pow(max(.0,dot(refl,light)),44.);
        float stripe=smoothstep(.80,.995,dot(refl,normalize(vec3(-.63,.30,.66))));
        float gleam=shine+.75*stripe+.23*pow(rim,3.);
        c+=vec3(1.,.654,.31)*(gold*gleam*1.72+enamel*gleam*.21);
        c+=vec3(.51,.19,.135)*silk*(.38*pow(rim,2.)+.24*gleam);
        if(gold>.5){
          float lantern=pow(max(0.,dot(refl,normalize(vec3(-.65,.53,.33)))),17.);
          float sky=smoothstep(.1,.85,refl.y);
          c+=.172*sky*vec3(.386,.577,.805)+.45*lantern*vec3(1.,.642,.296);
          c+=vec3(.164,.053,.019)*pow(max(rim,0.),2.)*(.36+.64*l);
        }
        if(silk>.5 || enamel>.5){
          float thread=sin(dot(pos,vec3(422.,379.,402.)))*cos(dot(pos,vec3(387.,-290.,-420.)));
          c*=.951+.052*thread*(1.-smoothstep(.953,2.83,d));
          c+=silk*(.12*rim*rim+.139*shine)*vec3(.98,.421,.332);
          c+=vec3(.024,.002,.009)*silk*(1.-l);
        }
        if(ice>.5){
          float frost=fract(52.982*fract(dot(floor(pos.xz*142.+pos.y*3.),vec2(.06711,.00584))));
          float fleck=.042*frost+.23*step(.992,frost);
          c=mix(c*.77,vec3(.182,.257,.517)+l*vec3(.244,.248,.219),.67)
            +fleck*(1.-smoothstep(1.63,3.6,d))+vec3(.074,.149,.21)*rim;
        }
        if(k==21.||k==22.||k==34.){
          vec2 g=vec2(pos.x+pos.z,pos.y);
          float grain=sin(dot(g,vec2(198.,19.))+sin(dot(g,vec2(57.,19.)))*4.);
          c*=.92+.078*grain+.034*cos(pos.y*292.);
        }
        if(k==44.)c=vec3(.83,.222,.034)*(.51+.58*l);
        c*=.195+.805*ao*ao;
        // Keep the wind-packed foot of a drift blue instead of uniformly grey.
        if(ice>.5){
          float toe=1.-smoothstep(.016,.188,pos.y);
          c=mix(c,vec3(.147,.205,.391)*(.79+.33*l)*(.75+.25*ao),.73*toe);
          c+=hot*vec3(.137,.061,.021);
          vec4 field=texture2D(starShade,(vec2(pos.x,-pos.z)+5.)/vec2(34.,24.));
          float pool=1.-field.a;
          c+=vec3(.62,.284,.083)*pool*(1.-smoothstep(.064,.29,pos.y));
          c*=.91+.09*ao;
          float base=1.-smoothstep(.018,.268,pos.y);
          float wash=.59*field.r+.24*field.g;
          c*=1.-wash*base*.70;
          float farSide=1.-smoothstep(.32,.88,n.y);
          c+=vec3(.021,.034,.058)*(1.-wash)*farSide;
          c+=vec3(.055,.022,.005)*smoothstep(.32,.91,l);
        }else c*=mix(vec3(.452,.485,.592),vec3(1.),smoothstep(0.,.152,pos.y));
        if(k==45.){
          float pulp=fract(52.982*fract(dot(floor(pos.xy*180.),vec2(.06711,.00584))));
          c=mix(vec3(.492,.084,.031),vec3(1.19,.503,.119),.68*abs(dot(n,v))+.22*l);
          c*=.804+.084*pulp+.105*ao;
        }
        if(k==46.){
          float blue=.34+.46*l+.33*rim;
          c=mix(vec3(.12,.196,.37),vec3(.723,.873,.983),blue);
          c+=vec3(1.,.624,.21)*(.41*hot+.77*gleam);
        }
        if(k==36.){
          float fall=clamp((pos.y-.92)*1.49,0.,1.);
          vec3 candle=mix(vec3(1.48,.784,.208),vec3(.783,.209,.053),fall);
          c=(.73+.27*ao)*candle+vec3(1.,.59,.24)*hot*.29;
        }
        if(k==32.)c=vec3(1.3,1.,.53);
        c=mix(c,vec3(.034,.089,.234),1.-exp(-.00105*d*d));
        gl_FragColor=vec4(max(c,vec3(0.)),1.);
        #include <colorspace_fragment>
      }`})}function Iv(i,e){for(let t of i){let n=/CabinWood|CabinTrim|DoorWood|pine planks|Spruce wood|Village \| timber/i.test(t.name),s=/Village \| Snow surface|Feathered threshold snow/.test(t.name),r=/Green needles|Fir needles|Evergreen garland|Mat_FirSprig/.test(t.name);if(!n&&!s&&!r)continue;let a=t.onBeforeCompile,o=t.customProgramCacheKey();t.customProgramCacheKey=()=>o+"-stardust-"+(n?"mill":s?"drift":"cedar"),t.onBeforeCompile=function(c,l){a.call(this,c,l),c.uniforms.porchShade={value:e},c.vertexShader=`varying vec3 valleyP;
`+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        valleyP=(modelMatrix*vec4(transformed,1.)).xyz;`),c.fragmentShader=`uniform sampler2D porchShade; varying vec3 valleyP;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 dp=valleyP-vec3(.044,1.444,-2.897);
        vec3 dw=valleyP-vec3(1.56,1.33,-2.834);
        vec3 ds=valleyP-vec3(2.387,1.303,-4.662);
        vec3 dg=valleyP-vec3(-.53,1.19,-3.072);
        float glow=.21/(.13+dot(dp,dp))+.136/(.16+dot(dw,dw))+.32/(.32+dot(ds,ds))+.26/(.256+dot(dg,dg));
        ${n?`
          vec3 col=outgoingLight;
          vec3 rich=pow(max(col,vec3(.0)),vec3(1.12,1.133,1.151))*vec3(1.32,1.01,1.08);
          rich+=glow*(col*vec3(1.34,.55,.11)+vec3(.039,.012,.002));
          vec2 frame=abs(valleyP.xy-vec2(.566,.9));
          float shade=1.-smoothstep(.0,.102,abs(frame.x-.477));
          rich*=1.-.58*shade*(1.-smoothstep(.802,.98,frame.y))*(1.-smoothstep(.1,.42,abs(dp.z)));
          vec2 dist=valleyP.xy-vec2(1.55,1.33);
          float occlude=1.-smoothstep(.07,.231,abs(length(dist)-.29));
          rich*=1.-.53*occlude*(1.-smoothstep(.08,.46,abs(dw.z)));
          rich*=.53+.47*smoothstep(.012,.449,valleyP.y);
          float facade=(1.-smoothstep(.013,.086,abs(valleyP.z+3.129)))*
            (1.-smoothstep(1.75,2.,abs(valleyP.x-.42)));
          float contact=texture2D(porchShade,(valleyP.xy+vec2(1.6,.10))/vec2(4.,4.2)).b;
          rich*=1.-.81*contact*facade;
          float knots=sin(47.*valleyP.y+.62*sin(4.*valleyP.x-3.*valleyP.z));
          float lightLine=smoothstep(.24,.91,knots);
          rich*=.976+.043*lightLine;
          outgoingLight=rich;`:s?`
          vec2 b=valleyP.xz;
          float fold=sin(dot(b,vec2(5.,6.))+sin(b.x*3.7-b.y*2.2));
          float flurry=cos(dot(b,vec2(11.,-4.))+sin(b.x*6.+b.y*2.5)*1.1);
          float bank=clamp(.44*fold+.24*flurry,-.84,.71);
          outgoingLight=outgoingLight*vec3(.949,.96,1.075)*(1.+.071*bank)+vec3(.008,.005,.019);
          outgoingLight+=glow*vec3(.282,.117,.046);
          vec2 uvShade=(vec2(b.x,-b.y)+5.)/vec2(34.,24.);
          vec4 field=texture2D(porchShade,uvShade);
          vec2 cushion=field.rg*(1.-smoothstep(.08,.377,valleyP.y));
          outgoingLight*=1.-cushion.r*vec3(.615,.567,.503);
          outgoingLight*=1.-cushion.g*vec3(.308,.279,.223);
          outgoingLight+=vec3(.472,.206,.07)*(1.-field.a)*(1.-smoothstep(.016,.288,valleyP.y));
          vec2 dune=vec2(b.x+.17*b.y,b.y-.26*b.x);
          float drift=sin(9.47*dune.x+2.8*sin(1.44*dune.y))*.6+sin(18.74*dune.x+2.07*dune.y)*.29;
          outgoingLight*=1.+.037*drift+.012*cos(b.x*38.+b.y*19.+drift);
          outgoingLight+=.005*vec3(.47,.58,1.)*max(0.,drift);
          vec2 e=abs(b-vec2(.49,-3.135));
          outgoingLight*=.59+.41*smoothstep(.18,.91,max(e.x-1.52,e.y));`:`
          float crown=smoothstep(.62,3.35,valleyP.y);
          outgoingLight*=mix(vec3(.75,.963,1.08),vec3(1.,1.18,1.37),crown);
          outgoingLight+=vec3(.008,.026,.046)*crown*(.38+.3*sin(valleyP.y*11.));
          vec3 bough=valleyP*vec3(11.,19.,13.);
          float spray=sin(bough.y+bough.x*.84)*sin(bough.z+bough.x*.38);
          outgoingLight*=1.+.115*spray;
          outgoingLight+=glow*vec3(.084,.047,.015);
          outgoingLight+=vec3(.013,.043,.049)*max(0.,spray)*crown;`}
        #include <opaque_fragment>`)}}}function Qp(i){let{scene:e,wardrobe:t,materials:n,shade:s}=i,r=jp(i);if(!t)return r;let a=t.getObjectByName("Knocker");if(!a?.isMesh||!i.doorMeshes?.length)return r;i.doorMeshes.splice(0,i.doorMeshes.length,a),Ev(e),Cv(e),Iv(n,s),Rv(e);let o=matchMedia("(prefers-reduced-motion: reduce)"),c=Pv(s),l=new Set;t.traverse(p=>{p.isMesh&&(l.add(p.material),p.material=c,p.geometry.computeBoundingSphere())});for(let p of l)p.dispose();e.add(t);let u=[],h={value:0},d={value:1},f=(p,m,v,y,_,M=0,S=0)=>u.push([p,m,v,y,S,M,u.length,_,_*.5,_*.16]);for(let[p,m,v,y]of ul.stars)f(p,m,v,.48*y,.381,.03,.095),f(p,.054,v,.794*y,.255);for(let[p,m,v,y]of ul.posts)f(p,m,v,1.784*y,1.5,.25,.53),f(p,.059,v,1.86*y,.45);for(let p of[-1,1])f(-.53+.19*p,1.503,-3.062,.382,.87,.41,.43),f(-.53+.2*p,1.115,-3.043,.76,.765),f(2.453,1.168,-4.65-.185*p,.958,.936);f(25.045,2.702,-6.53,1.924,1.67,.69,.72);for(let p of[-1,1])f(25.025+.584*p,2.12,-6.52-.356*p,.834,1.01,.35,.21),f(14.989+.127*p,.97,-7.872-.219*p,.41,.672,.31,.32);f(.427,2.72,-2.828,1.71,1.55,.87,.726),f(.025,1.411,-2.771,.967,.795,.064,.25);for(let p=0;p<19;p++){let m=p*Math.PI*2/19;f(1.558+.293*Math.sin(m),1.359+.286*Math.cos(m),-2.761,.172,.928,.13,.954)}let g=Fh(u,h,d,{value:0}),x=Zp();return e.add(x.snow),t.add(g),{arrive(p,m){x.arrive(p,m),r.arrive(p,m)},render(p,m,v,y,_){r.render(p,m,v,y,_),x.render(v,_,p,o.matches),d.value=_?p:0,t.visible=_&&p>.001,h.value=o.matches?0:m,g.material.uniforms.uHeight.value=v},dispose(){e.remove(x.snow),x.dispose(),r.dispose(),e.remove(t),t.traverse(p=>p.geometry?.dispose()),c.dispose(),g.material.dispose(),s.dispose()}}}function em(i){let e=new Set;i.traverse(t=>{let n=t.material;if(!t.isMesh||!n?.isMeshStandardMaterial||e.has(n))return;if(e.add(n),/Glossy small eyes|pored nose/.test(n.name)){n.roughness=Math.min(n.roughness,.265),n.envMapIntensity*=1.16;return}if(/Sleigh_Cranberry|Burgundy_Ribbon/.test(n.name)){n.color.r*=1.19,n.color.b*=1.15;return}if(!/winter coat|velvet muzzle|Fur_Wool/.test(n.name))return;let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-stardust-coat",n.onBeforeCompile=function(a,o){s.call(this,a,o),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 nap=inverseTransformDirection(normal,viewMatrix);
        float outer=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.65);
        float amber=max(0.,dot(nap,normalize(vec3(.84,.51,-.28))));
        float cool=max(0.,dot(nap,normalize(vec3(-.522,.76,.17))));
        outgoingLight=outgoingLight*vec3(1.093,1.071,1.052)
          +diffuseColor.rgb*(vec3(.218,.146,.067)*amber+vec3(.079,.13,.197)*cool)
          +outer*(vec3(.093,.057,.032)*amber+vec3(.019,.036,.071)*cool);
        #include <opaque_fragment>`)}})}var Oh=[25e4,34e4,51e4];function tm({userAgent:i,platform:e,maxTouchPoints:t}){return/\biPad\b/.test(i)||t>1&&(e==="MacIntel"||/\bMacintosh\b/.test(i))}function nm(i,e,t){let n=Math.min(1,Math.sqrt(t/(i*e)));return[Math.max(1,Math.floor(i*n)),Math.max(1,Math.floor(e*n))]}function im(){let i=1,e=0,t=null,n=[];return{get pixels(){return Oh[i]},begin(){return t=null,n=[],Oh[i]},frame(s){if(t!==null&&n.length<400){let r=s-t;r>0&&r<150&&n.push(r)}t=s},resume(){t=null},finish(){if(n.length<24)return;let s=n.slice(5).sort((a,o)=>a-o),r=s[Math.floor((s.length-1)*.9)];r>35?(i=Math.max(0,i-1),e=0):r<25?(e+=1,e>=2&&(i=Math.min(Oh.length-1,i+1),e=0)):e=0}}}function Uh(i){let e=Math.max(0,Math.min(1,(i-.16)/.74));return 1-e*e*(3-2*e)}function sm(i){if(i)return im();let e=[1024*576,1280*720,1600*900],t=1,n=0,s=null,r=[];return{get pixels(){return e[t]},begin(){return s=null,r.length=0,e[t]},frame(a){if(s!==null&&r.length<512){let o=a-s;o>0&&o<150&&r.push(o)}s=a},resume(){s=null},finish(){if(r.length<30)return;let a=r.slice(5),o=a.filter(c=>c>25).length/a.length;o>.18?(t=Math.max(0,t-1),n=0):o<.05?++n>=2&&(t=Math.min(e.length-1,t+1),n=0):n=0}}}var Lv="assets/village-world-v7.glb?v=7",Dv="assets/village-world-v8-gray.glb?v=8-gray-1",Nv="assets/village-world-v8-look.glb?v=8-look-1",Fv="assets/village-world-v8-village.glb?v=8-village-1",Ov={video:"assets/visit-santa3d.mp4?v=7",timing:"assets/visit-santa3d.json?v=7",room:"assets/visit-santa3d-room.webp?v=7"},rm={world:"assets/v9-r3/village.glb",video:"assets/v9-r3/visit.mp4",timing:"assets/v9-r3/timing.json",room:"assets/v9-r3/room.webp"},Uv={world:"assets/v9-r6/village.glb",video:"assets/v9-r6/visit.mp4",timing:"assets/v9-r6/timing.json",room:"assets/v9-r6/room.webp"},am={world:"assets/v9-r7/village.glb",video:"assets/v9-r7/visit.mp4",timing:"assets/v9-r7/timing.json",room:"assets/v9-r7/room.webp"},kv=new Set(["sled","sidewall","porch"]),Bv=[["data-village-snowbound","v9-r48"],["data-village-winter-visit","v9-r47"],["data-village-santa-portraiture","v9-r42"],["data-village-santa-hearth","v9-r41"],["data-village-santa-whiskers","v9-r40"],["data-village-santa-workshop","v9-r39"],["data-village-santa-portrait","v9-r38"],["data-village-character-finish","v9-r28"],["data-village-house-metal","v9-r26"],["data-village-metalwork","v9-r25"],["data-village-proportions","v9-r21"],["data-village-greeting","v9-r20"],["data-village-portrait","v9-r19"],["data-village-tailoring","v9-r18"],["data-village-wardrobe","v9-r17"],["data-village-spruce","v9-r16"],["data-village-cabin","v9-r15"],["data-village-glasses","v9-r14"],["data-village-santa","v9-r13"]],zv=[["data-village-snowbound","v9-r48"],["data-village-winter-visit","v9-r47"],["data-village-snowlight","v9-r46"],["data-village-snow-craft","v9-r45"],["data-village-winter-trail","v9-r44"],["data-village-winter-walk","v9-r43"],["data-village-blue-hour","v9-r27"],["data-village-house-metal","v9-r26"],["data-village-metalwork","v9-r25"],["data-village-night-light","v9-r24"],["data-village-winter-details","v9-r23"],["data-village-landscape","v9-r22"]],Gv=[["data-village-sleigh","v9-r12"],["data-village-mailbox","v9-r11"],["data-village-cottages","v9-r10"],["data-village-lamplight","v9-r9"]],om=.09,cm=.59,hl=new Set([Qe.STARTING,Qe.REPLAY_PENDING,Qe.PLAYING]),Vv=["Porch_Check_Left","Porch_Check_Right","Porch_Check_Ring"],Hv=[{id:"first",fromStop:"entry",toStop:"bend",clipName:"SnowRoad_FirstWalk",hitNodeName:"FootprintsHit",ariaLabel:"\u8DDF\u8457\u96EA\u5730\u8173\u5370",startAnnouncement:"\u8DDF\u8457\u96EA\u5730\u8173\u5370\u5F80\u524D\u8D70",arriveAnnouncement:"\u7E5E\u904E\u677E\u6A39\u4F86\u5230\u8F49\u5F4E\u8655\uFF0C\u770B\u898B\u6728\u5C4B\u5074\u7246\u8207\u7B2C\u4E8C\u4E32\u96EA\u5730\u8173\u5370"},{id:"second",fromStop:"bend",toStop:"door",clipName:"SnowRoad_SecondWalk",hitNodeName:"FootprintsHit_Bend",ariaLabel:"\u8DDF\u8457\u7B2C\u4E8C\u4E32\u96EA\u5730\u8173\u5370",startAnnouncement:"\u8DDF\u8457\u7B2C\u4E8C\u4E32\u96EA\u5730\u8173\u5370\u5F80\u524D\u8D70",arriveAnnouncement:"\u4F86\u5230\u6728\u5C4B\u9580\u524D\uFF0C\u505C\u5728\u95DC\u597D\u7684\u6728\u9580\u5916"}],lm=[["entry","\u6751\u53E3"],["fence","\u6728\u6B04\u96EA\u71C8"],["square","\u5C0F\u5EE3\u5834\u90F5\u7BB1"],["sled","\u6797\u7DE3\u96EA\u6A47\u68DA"],["sidewall","\u677E\u5F8C\u5074\u7246"],["porch","\u67F4\u5806\u9580\u5ECA"],["door","\u6728\u5C4B\u9580\u524D"]],dl=lm.slice(0,-1).map(([i],e)=>{let t=e+1,[n,s]=lm[t];return{id:"gray-"+t,fromStop:i,toStop:n,clipName:"SnowRoad_Gray_"+t,hitNodeName:"FootprintsHit_Gray_"+t,ariaLabel:n==="door"?"\u8DDF\u8457\u8173\u5370\u8D70\u5230\u6728\u5C4B\u9580\u524D":`\u8DDF\u8457\u8173\u5370\u8D70\u5230${s}`,startAnnouncement:`\u8DDF\u8457\u8173\u5370\u5F80${s}\u8D70`,arriveAnnouncement:n==="door"?"\u5230\u4E86\u6728\u5C4B\u9580\u524D\uFF0C\u53EF\u4EE5\u6572\u9580":`\u5230\u4E86${s}\uFF0C\u627E\u627E\u4E0B\u4E00\u4E32\u8173\u5370`}}),kh=["Camera_Road","Camera_Inspect","Pine_Occluder","Fence_Near","Cabin_SideWall","Cabin_RoofEaves","Cabin_Door","SnowTerrain","SideWall_Witness"],um=[{name:"Light_Path",color:16757852,intensity:3.2,distance:8.5,decay:2},{name:"Light_Cabin",color:16755276,intensity:2.8,distance:9.5,decay:2},{name:"Light_Door",color:16757336,intensity:8,distance:4.8,decay:2},{name:"Light_Doorstep",color:16754766,intensity:2.2,distance:3.6,decay:2}],_s=16/9,hm=1600,dm=900,Wv=1.5,qv=1,Xv=.56,jv=.62,Kv=37,Yv=4,fl=72,fm=6e3,Jv=12,Zv="Pine_FirDetail",$v="Pine_FirDetail_Forest",Bh=0,zh=1,Qv=1714496,ey=2832718;function ty(i){let e=i;for(;e;){if(typeof e.name=="string"&&e.name.startsWith(Zv))return!0;e=e.parent}return!1}function pm(i){let e=i;for(;e;){if(e.visible===!1)return!1;e=e.parent}return!0}function ny(i,e,t){return!(i.right+t<=e.left||i.left-t>=e.right||i.bottom+t<=e.top||i.top-t>=e.bottom)}function iy(){let i=document.createElement("canvas");i.width=256,i.height=144;let e=i.getContext("2d");if(!e)return null;let t=e.createLinearGradient(0,0,0,i.height);t.addColorStop(0,"#111d30"),t.addColorStop(.3,"#192942"),t.addColorStop(.56,"#243650"),t.addColorStop(.78,"#2e3f57"),t.addColorStop(1,"#223044"),e.fillStyle=t,e.fillRect(0,0,i.width,i.height);let n=e.createRadialGradient(i.width*.26,i.height*.24,2,i.width*.26,i.height*.24,i.height*.5);n.addColorStop(0,"rgba(154, 184, 224, 0.12)"),n.addColorStop(.55,"rgba(128, 160, 206, 0.04)"),n.addColorStop(1,"rgba(128, 160, 206, 0)"),e.fillStyle=n,e.fillRect(0,0,i.width,i.height);let s=new wi(i);return s.colorSpace=Ut,s.minFilter=kt,s.magFilter=kt,s.generateMipmaps=!1,s.needsUpdate=!0,s}function sy(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");if(!e)return null;let t=e.createLinearGradient(0,0,0,i.height);t.addColorStop(0,"#ced9e6"),t.addColorStop(.35,"#7790af"),t.addColorStop(.52,"#3c485a"),t.addColorStop(.72,"#3c3737"),t.addColorStop(1,"#677282"),e.fillStyle=t,e.fillRect(0,0,i.width,i.height);let n=e.createRadialGradient(38,36,1,38,36,16);n.addColorStop(0,"rgba(255, 216, 163, 0.95)"),n.addColorStop(.37,"rgba(247, 189, 121, 0.74)"),n.addColorStop(1,"rgba(221, 167, 101, 0)"),e.fillStyle=n,e.fillRect(20,18,36,36);let s=new wi(i);return s.colorSpace=Ut,s.mapping=Hr,s.generateMipmaps=!1,s.minFilter=kt,s}function mm(i,e){let t=i?.userData?.r26Environment;!e||!i?.isMeshStandardMaterial||i.transparent||i.alphaTest!==0||i.opacity!==1||!Number.isFinite(t)||t<=0||t>4||(i.envMap=e,i.envMapIntensity=t)}function pl(i){return Array.isArray(i)&&i.length===3&&i.every(e=>typeof e=="number"&&Number.isFinite(e))}function gm(i){return!!i&&typeof i=="object"&&pl(i.amber)&&pl(i.sky)&&pl(i.lampWorld)&&pl(i.skyWorld)&&typeof i.amberPower=="number"&&Number.isFinite(i.amberPower)&&i.amberPower>0&&typeof i.skyPower=="number"&&Number.isFinite(i.skyPower)&&i.skyPower>0}function ry(i,e){i.customProgramCacheKey=()=>"v9-porch-angular-reflection",i.onBeforeCompile=t=>{t.uniforms.porchAmber={value:new z(...e.amber)},t.uniforms.porchSky={value:new z(...e.sky)},t.uniforms.porchLampWorld={value:new z(...e.lampWorld)},t.uniforms.porchSkyWorld={value:new z(...e.skyWorld)},t.uniforms.porchAmberPower={value:e.amberPower},t.uniforms.porchSkyPower={value:e.skyPower};let n=`varying vec3 porchPosition;
 varying vec3 porchNormal;`;t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+n).replace("#include <project_vertex>",`
        #include <project_vertex>
        porchPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;
        porchNormal = (normalMatrix * normal) * mat3(viewMatrix);
      `),t.fragmentShader=t.fragmentShader.replace("#include <common>",`
        #include <common>
        ${n}
        uniform vec3 porchAmber;
        uniform vec3 porchSky;
        uniform vec3 porchLampWorld;
        uniform vec3 porchSkyWorld;
        uniform float porchAmberPower;
        uniform float porchSkyPower;
      `).replace("#include <opaque_fragment>",`
        vec3 viewDir = normalize(cameraPosition - porchPosition);
        vec3 normalDir = normalize(porchNormal) * (gl_FrontFacing ? 1.0 : -1.0);
        vec3 lampDir = normalize(porchLampWorld - porchPosition);
        float warm = pow(max(0.0, dot(normalDir, normalize(viewDir + lampDir))), porchAmberPower);
        float cool = pow(max(0.0, dot(normalDir, normalize(viewDir + porchSkyWorld))), porchSkyPower);
        outgoingLight += porchAmber * warm + porchSky * cool;
        #include <opaque_fragment>
      `)}}function ay(i){let e=i?.dataset?.legOffsets;if(typeof e!="string"||e.trim()==="")return null;let t=e.split(",");if(t.length!==6)return null;let n=[];for(let s=0;s<6;s+=1){let r=t[s].trim();if(!r)return null;let a=Number(r);if(!Number.isFinite(a)||a<0)return null;n.push(a)}return n}function bm(){let i=document.body,e=i.dataset.villageArt==="v13",t=e&&i.hasAttribute("data-starlight"),n=null,s=D=>{t&&i.toggleAttribute("data-trail-camera",D)},r=document.getElementById("scene-frame"),a=document.getElementById("road-canvas"),o=document.getElementById("visit"),c=document.getElementById("visit-still-canvas"),l=document.getElementById("visit-room-still"),u=document.getElementById("footprint-hint"),h=document.getElementById("door-hint"),d=document.getElementById("knock-ripple"),f=document.getElementById("footprints"),g=document.getElementById("knock"),x=document.getElementById("loading-panel"),p=document.getElementById("lost-panel"),m=document.getElementById("error-panel"),v=document.getElementById("error-message"),y=document.getElementById("retry-load"),_=document.getElementById("steps"),M=document.getElementById("hud-bottom"),S=document.getElementById("visit-feedback"),b=document.getElementById("replay"),w=document.getElementById("reset-road"),I=document.getElementById("resume-visit"),P=document.getElementById("status"),L=document.getElementById("inspect-bar"),F=document.getElementById("inspect-tour"),W=document.getElementById("inspect-before"),R=document.getElementById("inspect-after"),V=document.getElementById("inspect-clay"),G=i.hasAttribute("data-village-gray"),k=i.hasAttribute("data-village-look"),le=i.hasAttribute("data-village-full"),J=i.hasAttribute("data-visit-porch-v9"),ie=i.hasAttribute("data-village-samples"),ue=i.hasAttribute("data-village-finished"),Te=i.hasAttribute("data-village-ipad"),_e=i.hasAttribute("data-village-porch-finish"),H=i.hasAttribute("data-village-steady"),he=i.hasAttribute("data-village-winter-weather"),fe=tm(navigator),Me=he?sm(fe):null,B=he?window.matchMedia("(prefers-reduced-motion: reduce)"):null,oe=i.getAttribute("data-village-reindeer"),pe=oe===""?"v9-r49":oe,be=pe?window.matchMedia("(prefers-reduced-motion: reduce)"):null,Xe=i.getAttribute("data-village-release"),We=Xe??Bv.find(([D])=>i.hasAttribute(D))?.[1],Z=i.getAttribute("data-visit-media")??We,ge=i.getAttribute("data-visit-media-version"),we=Xe??zv.find(([D])=>i.hasAttribute(D))?.[1],Ve=i.getAttribute("data-village-world-version"),Ue=Xe??pe??we??We??Gv.find(([D])=>i.hasAttribute(D))?.[1],ut=new URLSearchParams(window.location.search),je=ut.get("leg")==="4"?4:1,rt=We?{world:"assets/"+(we??"v9-r12")+"/village.glb"+(Ve?"?v="+encodeURIComponent(Ve):""),video:"assets/"+Z+"/visit.mp4"+(ge?"?v="+encodeURIComponent(ge):""),timing:"assets/"+Z+"/timing.json",room:"assets/"+(i.dataset.visitPortrait??We)+"/room.webp"}:Ue?{...am,world:"assets/"+Ue+"/village.glb"}:_e?am:Te?Uv:J?rm:Ov,ct=G||le,et=ct||k,O=k||le,Et={...dl[3],arriveAnnouncement:"\u5230\u4E86\u677E\u5F8C\u5074\u7246\uFF0C\u53EF\u4EE5\u770B\u770B\u6696\u7A97\uFF0C\u6216\u518D\u8D70\u4E00\u6B21"},Mt=ie?{...dl[je-1],arriveAnnouncement:je===1?"\u5230\u4E86\u6728\u6B04\u96EA\u71C8\uFF0C\u53EF\u4EE5\u518D\u8D70\u4E00\u6B21":"\u5230\u4E86\u677E\u5F8C\u5074\u7246\uFF0C\u53EF\u4EE5\u770B\u770B\u6696\u7A97\uFF0C\u6216\u518D\u8D70\u4E00\u6B21"}:null,ht=Mt?[Mt]:k?[Et]:ct?dl:Hv,Se=ht[0].fromStop,jt=ht[ht.length-1].toStop,Je=e?"assets/v13-village/village.glb":Te?rt.world:ue?"assets/v9-r5/village.glb":ie?"assets/v9-r4/village.glb":J?rm.world:O?le?Fv:Nv:G?Dv:Lv;for(let D of i.querySelectorAll("[data-route-sample]"))Number(D.dataset.routeSample)===je&&D.setAttribute("aria-current","page");let tt=Z!==We&&ct?"sidewall":["v9-r48","v9-r52"].includes(we)?"door":ct?"porch":"bend",C=["v9-r45","v9-r46","v9-r47","v9-r48","v9-r52"].includes(we)&&ht.length===6?ay(_):null;_&&(C?_.loop=!1:et&&(_.loop=!0));let A=ut,q=A.get("inspect")==="1",E=!et&&A.get("check")==="ipad",te=i.hasAttribute("data-motion-comparison"),se=et||te&&A.get("motion")!=="original",de=te?A.get("trial"):null,Q=(et||te)&&A.get("trace")==="1"?[]:null;Q&&(window.limeMotionTrace=Q);let re=Te?9600:2400,Ae=document.getElementById("village-report"),N=Te&&Q&&Ae?Op(Ae,Q,ht,rt,Ue??(H?"v9-r8":_e?"v9-r7":"v9-r6")):null;for(let D of i.querySelectorAll("[data-motion-mode]")){let ne=D.dataset.motionMode,Y=new URL(window.location.href);Y.searchParams.set("motion",ne),Y.searchParams.delete("trial"),D.href=Y.href,ne==="smooth"===se&&D.setAttribute("aria-current","page")}i.dataset.inspect=q?"true":"false";let ae=r?r.parentElement:i,$=E?Fp({stageEl:ae,videoEl:o,videoUrl:rt.video}):null,K="loading",ce="tour",ve=!1,Ce=Qe.EXTERIOR,lt="",xe=null,Ke=!1,at=!1,Pe=0,He=null,qe=null,zn=null,$e=null,_n=null,bi=null,hn=null,ii="unloaded",Yn=null,Pt=[],tr=null,At=null,xi=null,Ln=null,Gn=[],Li=[],Zr=[],nr=[],si=new Map,ir=new Map,ts=null,ns=null,ri=null,T=null,U=new z,ee=new Qt,X=new Ws,j=new Ws,Ee=new Ws;X.layers.set(zh),j.layers.set(Bh),Ee.layers.set(Bh);let ke=new z,Re=new z,Le=new z,Ge=new z,nt=new z,dt=new pt,Fe=new Pn,ft=1280,Ht=720,Rt=_s,Ct=!1,gt=!1,De=Se,Bt=0,_t=null,mn=0,Kt=null,ai=0,rn=!1,Vn=null,vt=!1,Jt=0,gn=!1,wt=!1,Xt=0,Tn=0,is=0,$r=null,vs=null,Qr=0,ea=null,co=null,ml=!1;function gl(){Qr&&window.cancelAnimationFrame(Qr),Qr=0,a.style.removeProperty("--porch-opacity")}function Gh(){Qr=0;let D=o.currentTime;if(D>=cm){gl(),s(!1);return}let ne=Math.max(0,(D-om)/(cm-om));a.style.setProperty("--porch-opacity",String(1-ne*ne*(3-2*ne))),Qr=window.requestAnimationFrame(Gh)}let zt=Ap({video:o,roomStillImg:l,stillCanvas:c,videoUrl:rt.video,timingUrl:rt.timing,roomStillUrl:rt.room,onStateChange(D){let ne=Ce;if(Ce=D,hn?.syncMotion(),_e&&(gl(),!gt&&ne===Qe.STARTING&&D===Qe.PLAYING&&Gh()),i.dataset.visitState=D,(D===Qe.EXTERIOR||D===Qe.RETRY)&&s(!0),(D===Qe.ENDED||D===Qe.REPLAY_PENDING)&&s(!1),D===Qe.PLAYING&&rs(),hl.has(D)?Te&&document.hidden&&zt.pauseForBackground():at=!1,N?.addVisit({previous:ne,state:D,mediaSec:o.currentTime}),$&&$.onVisitStateChange({prevVisitState:ne,visitState:D,roadState:K,feedbackMessage:lt,video:o,replayClickEvent:xe}),D===Qe.RETRY&&gt){De="door",Hn("lost");return}sa(),K==="door"&&ce==="tour"&&(D===Qe.EXTERIOR||D===Qe.RETRY)?(rn&&D===Qe.RETRY&&(ci(),nn()),aa(),lo(),D===Qe.RETRY&&ne!==D&&g&&!g.hidden&&g.focus({preventScroll:!0})):D===Qe.ENDED&&K==="door"&&ce==="tour"&&b&&!b.hidden&&b.focus({preventScroll:!0})},onFeedbackMessage(D){lt=D||"",sa()},onAnnounce(D){ss(D)}});function ss(D){P&&(P.textContent=D)}function bl(D){let ne=ht.findIndex(Y=>Y.fromStop===D);return ne<0?null:ne}function oi(D){return bl(D)!==null}function sr(D){return D===jt||oi(D)}function xl(D){return sr(D)||D==="walking"}function Vh(){return K!==Se&&sr(K)}function xm(){let D=bl(K);return D===null||!Pt[D]?null:Pt[D]}function Hn(D){(D==="loading"||D==="entry")&&s(!0),t&&K==="door"!=(D==="door")&&(rn=!0),K=D,i.dataset.roadState=D,n?.arrive(D,At),hn?.syncMotion(),sa(),$&&$.onRoadStateChange({roadState:D,activeLegId:At!==null&&Pt[At]?Pt[At].spec.id:null})}function Hh(D){ce=D,i.dataset.view=D,hn?.syncMotion(),_l()}function Wh(D){ve=!!D,i.dataset.clay=ve?"true":"false",_l()}function ys(){Xt&&(window.clearTimeout(Xt),Xt=0),u&&(u.classList.remove("is-visible"),u.hidden=!0)}function ta(){ys(),!(!oi(K)||ce!=="tour"||!u||f.hidden)&&(Xt=window.setTimeout(()=>{Xt=0,oi(K)&&ce==="tour"&&!f.hidden&&(u.hidden=!1,u.classList.add("is-visible"))},fm))}function Di(){Tn&&(window.clearTimeout(Tn),Tn=0),h&&(h.classList.remove("is-visible"),h.hidden=!0)}function lo(){Di(),!(K!=="door"||ce!=="tour"||!zt.canKnock()||!h||!g||g.hidden)&&(Tn=window.setTimeout(()=>{Tn=0,K==="door"&&ce==="tour"&&zt.canKnock()&&!g.hidden&&(h.hidden=!1,h.classList.add("is-visible"))},fm))}function rs(){is&&(window.clearTimeout(is),is=0),d&&(d.classList.remove("is-active"),d.hidden=!0)}function _m(){d&&(rs(),d.hidden=!1,d.offsetWidth,d.classList.add("is-active"),is=window.setTimeout(()=>{is=0,rs()},460))}function na(){Bt&&(window.cancelAnimationFrame(Bt),Bt=0),_t=null,mn=0,Kt=null,Vn=null,vt=!1,Jt=0}function qh(D=!1){if(_)try{_.volume=.5;let ne=C&&At!==null?C[At]:null;if(ne!==null){let me=D?ne+mn:ne;(!D||!Number.isFinite(_.currentTime)||Math.abs(_.currentTime-me)>.05)&&(_.currentTime=me)}else!D&&_.readyState>=1&&(_.currentTime=0);let Y=_.play();Y&&typeof Y.catch=="function"&&Y.catch(()=>{})}catch{}}function ia(){if(_)try{_.pause(),!C&&_.readyState>=1&&(_.currentTime=0)}catch{}}function _l(){!q||!L||(L.hidden=!xl(K),F&&F.setAttribute("aria-pressed",ce==="tour"?"true":"false"),W&&W.setAttribute("aria-pressed",ce==="before"?"true":"false"),R&&R.setAttribute("aria-pressed",ce==="after"?"true":"false"),V&&V.setAttribute("aria-pressed",ve?"true":"false"))}function rr(){if(!M||!w)return;let D=K!==Se&&oi(K)&&ce==="tour",ne=K==="door"&&ce==="tour"&&(Ce===Qe.EXTERIOR||Ce===Qe.RETRY);if(!D&&!ne||M.hidden||w.hidden){delete M.dataset.hudAlign;return}let Y=D?f:g;if(!Y||Y.hidden){M.dataset.hudAlign="end";return}let me=Y.getBoundingClientRect();if(me.width<=0||me.height<=0){M.dataset.hudAlign="end";return}let Ne=["center","end","start"];for(let Ie=0;Ie<Ne.length;Ie+=1){let ye=Ne[Ie];ye==="center"?delete M.dataset.hudAlign:M.dataset.hudAlign=ye;let Ze=w.getBoundingClientRect();if(!ny(Ze,me,Jv))return}M.dataset.hudAlign="end"}function sa(){x&&(x.hidden=K!=="loading"),p&&(p.hidden=K!=="lost"),m&&(m.hidden=K!=="error");let D=ce==="tour",ne=K==="door"&&D,Y=ne&&(Ce===Qe.EXTERIOR||Ce===Qe.RETRY),me=ne&&Ce===Qe.ENDED,Ne=Vh()&&!ne&&D||Y||me,Ie=me,ye=ne&&lt.length>0,Ze=ne&&at&&hl.has(Ce),Ot=Ne||Ie||Ze||ye;I&&(I.hidden=!Ze,I.disabled=!Ze),M&&(M.hidden=!Ot),S&&(S.hidden=!ye,S.textContent=ye?lt:""),b&&(b.hidden=!Ie,b.disabled=!Ie),w&&(w.hidden=!Ne,w.disabled=!Ne),(!oi(K)||!D)&&(ys(),f&&(f.hidden=!0,f.disabled=!0)),Y||(Di(),g&&(g.hidden=!0,g.disabled=!0)),rr(),_l()}function Xh(D,ne,Y){if(D&&D.isPerspectiveCamera)return D;let me=null;return D&&D.traverse(Ne=>{!me&&Ne.isPerspectiveCamera&&(me=Ne)}),!me&&Array.isArray(ne)&&(me=ne.find(Ne=>Ne&&Ne.isPerspectiveCamera&&Ne.name===Y)||null),me}function vm(D){let ne=[{alpha:!1,antialias:!(se&&de==="simple-aa"),powerPreference:"high-performance"},{alpha:!1,antialias:!1,powerPreference:"default"}];for(let Y=0;Y<ne.length;Y+=1)try{let me=D.getContext("webgl2",ne[Y]);if(me)return{gl:me,antialias:ne[Y].antialias}}catch{}return null}function ci(){let D=r.getBoundingClientRect();if(D.width<=0||D.height<=0)return;rn=!1,ft=D.width,Ht=D.height,Rt=H?_s:ft/Ht;let ne=!se&&gn&&K==="walking";wt=ne||!!(Me&&K==="walking"),jh();let Y=Ct||et?qv:Wv;ne&&(Y=Math.min(Y,Xv)),se&&(de==="low"||de==="forest")?Y=Math.min(Y,jv):se&&de==="simple-aa"&&(Y=Math.min(Y,1));let me=e?Math.min(1,window.innerWidth/ft):1,Ne=Math.min(window.devicePixelRatio||1,Y)*me,Ie=Math.max(1,Math.round(ft*Ne)),ye=Math.max(1,Math.round(Ht*Ne));if(Ie>hm||ye>dm){let Ze=Math.min(hm/Ie,dm/ye);Ie=Math.max(1,Math.floor(Ie*Ze)),ye=Math.max(1,Math.floor(ye*Ze))}Me&&wt&&([Ie,ye]=nm(Ie,ye,Me.pixels)),He&&(se?(a.width!==Ie||a.height!==ye)&&He.setSize(Ie,ye,!1):(He.setPixelRatio(1),He.setSize(Ie,ye,!1))),ra($e),ra(_n)}function ra(D){if(t&&D&&D===$e){D.aspect=_s,D.updateProjectionMatrix();let ne=Sm(),Y=ft/Ht/_s,me=Pt[At],Ne=me?Math.min(1,mn/me.duration):0,Ie=Wt=>{let vn=me?me.spec.toStop===Wt?Ne:me.spec.fromStop===Wt?1-Ne:0:+(K===Wt);return vn*vn*(3-2*vn)},ye=Ie("sidewall"),Ze=Ie("porch"),Ot=1-.044*ne-.121*ye-.064*Ze,It=D.projectionMatrix.elements;It[0]*=Ot/Math.max(1,Y),It[5]*=Ot*Math.min(1,Y),It[8]=-.237*ye+.137*Ze*Math.max(0,1-Y),It[9]=ne*(.231+.062*(1-Math.min(1,Y)))-.21*ye+.065*Ze,D.projectionMatrixInverse.copy(D.projectionMatrix).invert();return}!D||se&&D.aspect===Rt||(D.aspect=Rt,D.updateProjectionMatrix())}function jh(){if(!zn)return;let D=se?de!=="forest":wt;zn.visible=!D&&!ve}function ym(D){D.reset(),D.setLoop(Yc,1),D.clampWhenFinished=!0,D.setEffectiveWeight(1),D.setEffectiveTimeScale(1),D.play()}function ar(D,ne){let Y=Pt[D];if(!bi||!Y||!Y.action||!qe)return;let me=Y.action,Ne=Math.max(0,Math.min(Y.duration,ne)),Ie=tr;(!se||Ie!==me)&&ym(me),Ie&&Ie!==me&&(Ie.stop(),Ie.enabled=!1,Ie.setEffectiveWeight(0)),tr=me,se?(me.time=Ne,bi.update(0)):(bi.setTime(Ne),qe.updateMatrixWorld(!0))}function or(D){if(Pt.length<ht.length)return;if(D===Se){ar(0,0);return}let ne=ht.findIndex(Y=>Y.toStop===D);ne>=0&&ar(ne,Pt[ne].duration)}function vl(){return!He||!qe||gt||document.hidden||be?.matches||ce!=="tour"||Ce!==Qe.EXTERIOR?null:K==="walking"?At>=2?"walk":null:kv.has(K)?"idle":null}async function Kh(){if(!qe||ii==="ready"||ii==="loading")return;let D=qe,ne=null,Y=null;ii="loading",Yn=null;try{let Ne=await new io().setMeshoptDecoder(cl).loadAsync("assets/"+pe+"/reindeer.glb");if(ne=Ne.scene,qe!==D)return;em(ne),Y=Bp(Ne,{motionMode:vl,renderIdle:nn});let Ie=new Map;if(ne.traverse(ye=>{if(ye.isLight&&(ye.visible=!1),!ye.isMesh)return;let Ze=Array.isArray(ye.material)?ye.material:[ye.material];for(let Ot of Ze)mm(Ot,T);Ie.set(ye,ye.material)}),gt||await He.compileAsync(ne,$e,D),qe===D&&K==="walking"&&At<2&&await kp(i),qe!==D)return;for(let[ye,Ze]of Ie)si.set(ye,Ze);D.add(ne),hn=Y,ii="ready"}catch(me){qe===D&&(ii="error",Yn=me instanceof Error?me.message:String(me));return}finally{ne&&(!Y||hn!==Y)&&(Y?.dispose(),Al(ne))}ve&&yl(!0),Y.syncMotion(),!document.hidden&&K!=="loading"&&K!=="walking"&&Ce===Qe.EXTERIOR&&nn()}pe&&Q&&A.get("capture")==="1"&&(window.limeReindeerAudit=()=>({status:ii,ready:ii==="ready",error:Yn,mode:hn?vl():null,roadState:K,visitState:Ce,leg:At===null?null:At+1,reducedMotion:be.matches,idleScheduled:!1,frameCount:0,...hn?.audit(Jh())})),J&&Q&&(window.limeDoorFrameAudit=()=>{if(K!=="door"||Ce!==Qe.EXTERIOR||!He||gt)return null;let D=1920,ne=1080,Y=$e.aspect;try{He.setSize(D,ne,!1),$e.aspect=D/ne,$e.updateProjectionMatrix(),qe.updateMatrixWorld(!0),He.render(qe,$e);let me=Object.fromEntries(Vv.map(Ne=>{let Ie=qe.getObjectByName(Ne).getWorldPosition(new z).project($e);return[Ne,[(Ie.x+1)*D/2,(1-Ie.y)*ne/2]]}));return{cameraWorld:$e.matrixWorld.toArray(),projection:$e.projectionMatrix.toArray(),fov:$e.fov,aspect:$e.aspect,points:me,image:a.toDataURL("image/png")}}finally{$e.aspect=Y,$e.updateProjectionMatrix(),ci(),nn()}},["v9-r47","v9-r48","v9-r52"].includes(we)&&A.get("capture")==="1"&&(window.limeVisitExteriorFrame=({cameraWorld:D,fov:ne})=>{if(K!=="door"||Ce!==Qe.EXTERIOR||!He||gt)return null;if(!Array.isArray(D)||D.length!==16||!D.every(Number.isFinite)||!Number.isFinite(ne)||ne<=0||ne>=180)throw new TypeError("Expected a visit camera transform and vertical field of view");let Y=$e.clone();Y.matrix.fromArray(D).decompose(Y.position,Y.quaternion,Y.scale),Y.aspect=_s,Y.fov=ne,Y.updateProjectionMatrix();try{return He.setSize(1920,1080,!1),He.render(qe,Y),a.toDataURL("image/png")}finally{ci(),nn()}})),ue&&Q&&A.get("capture")==="1"&&(window.limeVillageStopFrame=()=>!sr(K)||ce!=="tour"||Ce!==Qe.EXTERIOR||!He||gt?null:(nn(),{stop:K,cameraWorld:$e.matrixWorld.toArray(),projection:$e.projectionMatrix.toArray(),draw:{...He.info.render},textures:He.info.memory.textures,image:a.toDataURL("image/png")})),(ie||he)&&Q&&A.get("capture")==="1"&&(window.limeVillageSampleFrame=(D,ne="image/png",Y="after")=>{let me=ie?0:Pt.findIndex(({spec:Ze})=>Ze.fromStop==="sled"),Ne=Pt[me];if(!Ne||K!==Ne.spec.fromStop||!He||gt)return null;let Ie=Math.min(Ne.duration,Math.max(0,D));ar(me,Ie),co=Ie,ml=Y==="before",nn();let ye={t:Ie,position:$e.matrixWorld.toArray(),projection:$e.projectionMatrix.toArray(),draw:{...He.info.render},textures:He.info.memory.textures,image:a.toDataURL(ne,.94)};return co=null,ml=!1,or(Ne.spec.fromStop),nn(),ye});function Yh(D){if(_n){if(_n.position.copy(U),_n.quaternion.copy(ee),D==="after"){let ne=ke.set(1,0,0).applyQuaternion(ee);_n.position.addScaledVector(ne,.5)}_n.aspect=Rt,_n.updateProjectionMatrix(),_n.updateMatrixWorld(!0)}}function Jh(){return ce==="tour"?$e:_n}function Sm(){let D=Pt[At];return K==="door"||Ce!==Qe.EXTERIOR?0:D?.spec.toStop==="door"?Uh(mn/D.duration):1}function nn(){if(!He||!qe||gt)return;let D=Jh();if(D){if(ra(D),se||qe.updateMatrixWorld(!0),ea){let ne=Pt[At],Y=ml||K==="door"||Ce!==Qe.EXTERIOR?0:ne?.spec.toStop==="door"?Uh(mn/ne.duration):1;ea.update(Y,co??performance.now()/1e3,a.height,ce==="tour"&&!ve),n&&(D.updateWorldMatrix(!0,!1),n.render(.52+.48*Y,performance.now()/1e3,a.height,D,ce==="tour"&&!ve))}He.render(qe,D),$&&$.onAfterRender({roadState:K,activeLegId:At!==null&&Pt[At]?Pt[At].spec.id:null,nowMs:performance.now(),renderInfo:He.info.render})}}function yl(D){for(let[ne,Y]of si.entries()){if(ir.has(ne)){ne.visible=D?!1:ir.get(ne);continue}if(!D){ne.material=Y;continue}Array.isArray(Y)?ne.material=Y.map(me=>me&&me.side===Zt?ns:ts):ne.material=Y&&Y.side===Zt?ns:ts}jh()}function Sl(D,ne,Y,me){Ge.copy(D).applyMatrix4(ne.matrixWorldInverse);let Ne=Ge.z<=-ne.near;return Ne||(Ge.z=-ne.near),nt.copy(Ge).applyMatrix4(ne.projectionMatrix),{x:(nt.x*.5+.5)*Y,y:(-nt.y*.5+.5)*me,inFront:Ne}}function Zh(D,ne,Y,me={}){let{includeNodeBox:Ne=!1,maxSamplesPerMesh:Ie=256}=me,ye=a.getBoundingClientRect();if(ye.width<=0||ye.height<=0||!$e||!qe)return null;qe.updateMatrixWorld(!0),$e.updateMatrixWorld(!0),t?ra($e):($e.aspect=_s,$e.updateProjectionMatrix());let Ze=1/0,Ot=-1/0,It=1/0,Wt=-1/0,vn=0,Ni=0,an=0,Wn=0;function dn(Ss){let yn=Sl(Ss,$e,ye.width,ye.height);!Number.isFinite(yn.x)||!Number.isFinite(yn.y)||(Ze=Math.min(Ze,yn.x),Ot=Math.max(Ot,yn.x),It=Math.min(It,yn.y),Wt=Math.max(Wt,yn.y),yn.inFront&&(vn+=Math.max(0,Math.min(ye.width,yn.x)),Ni+=Math.max(0,Math.min(ye.height,yn.y)),an+=1),Wn+=1)}for(let Ss=0;Ss<ne.length;Ss+=1){let yn=ne[Ss],Ms=yn.geometry&&yn.geometry.attributes&&yn.geometry.attributes.position;if(!Ms||Ms.count===0)continue;let la=Math.max(1,Math.floor(Ms.count/Ie));for(let ws=0;ws<Ms.count;ws+=la)ke.fromBufferAttribute(Ms,ws),Le.copy(ke).applyMatrix4(yn.matrixWorld),dn(Le)}if((Ne||Wn===0)&&D&&(Fe.setFromObject(D),!Fe.isEmpty())){let Ss=[Fe.min.x,Fe.max.x],yn=[Fe.min.y,Fe.max.y],Ms=[Fe.min.z,Fe.max.z];for(let la=0;la<2;la+=1)for(let ws=0;ws<2;ws+=1)for(let El=0;El<2;El+=1)Re.set(Ss[la],yn[ws],Ms[El]),dn(Re)}if(Wn===0||Ot<=0||Ze>=ye.width||Wt<=0||It>=ye.height)return null;let En=Math.max(0,Ze),Be=Math.min(ye.width,Ot),Dt=Math.max(0,It),qt=Math.min(ye.height,Wt),St=En-Y,Fi=Be+Y,Dn=Dt-Y,ad=qt+Y,oa=Math.max(fl,Fi-St),ca=Math.max(fl,ad-Dn),Um=(St+Fi)*.5,km=(Dn+ad)*.5;St=Um-oa*.5,Dn=km-ca*.5,ye.width>=fl?St=Math.max(0,Math.min(ye.width-oa,St)):(St=0,oa=ye.width),ye.height>=fl?Dn=Math.max(0,Math.min(ye.height-ca,Dn)):(Dn=0,ca=ye.height);let Bm=(En+Be)*.5,zm=(Dt+qt)*.5,Gm=an>0?vn/an:Bm,Vm=an>0?Ni/an:zm,Hm=Math.max(St,Math.min(St+oa,Gm)),Wm=Math.max(Dn,Math.min(Dn+ca,Vm));return{rect:ye,left:St,top:Dn,width:oa,height:ca,rawMinX:En,rawMaxX:Be,rawMinY:Dt,rawMaxY:qt,centerCss:{x:Hm,y:Wm}}}function $h(D,ne){D.style.left=`${ne.left.toFixed(2)}px`,D.style.top=`${ne.top.toFixed(2)}px`,D.style.width=`${ne.width.toFixed(2)}px`,D.style.height=`${ne.height.toFixed(2)}px`,D.hidden=!1,D.disabled=!1}function cr(){let D=xm();if(!D||ce!=="tour"||!$e||!qe||!f)return;f.setAttribute("aria-label",D.spec.ariaLabel);let ne=a.getBoundingClientRect(),Y=Math.max(12,Math.round(Math.min(ne.width,ne.height)*.025)),me=Zh(D.hitNode,D.hitMeshes,Y,{includeNodeBox:!0,maxSamplesPerMesh:256});if(!me){f.hidden=!0,f.disabled=!0,vs=null,ys(),rr();return}$h(f,me),vs=me.centerCss,u&&(u.style.left=`${me.centerCss.x.toFixed(2)}px`,u.style.top=`${me.centerCss.y.toFixed(2)}px`),rr()}function aa(){if(K!=="door"||ce!=="tour"||!zt.canKnock()||!$e||!qe||!g||!xi||Gn.length===0)return;let D=a.getBoundingClientRect(),ne=Math.max(6,Math.min(10,Math.round(Math.min(D.width,D.height)*.012))),Y=Zh(xi,Gn,ne,{includeNodeBox:!1,maxSamplesPerMesh:512});if(!Y){g.hidden=!0,g.disabled=!0,Di(),rr();return}$h(g,Y);let me=Y.rawMinX+(Y.rawMaxX-Y.rawMinX)*.5,Ne=Y.rawMinY+(Y.rawMaxY-Y.rawMinY)*.38;if(Ln){Fe.setFromObject(Ln),Fe.isEmpty()?Ln.getWorldPosition(Le):Fe.getCenter(Le);let Ie=Sl(Le,$e,Y.rect.width,Y.rect.height);Ie.inFront&&Number.isFinite(Ie.x)&&Number.isFinite(Ie.y)&&(me=Ie.x,Ne=Ie.y)}me=Math.max(0,Math.min(Y.rect.width,me)),Ne=Math.max(0,Math.min(Y.rect.height,Ne)),h&&(h.style.left=`${me.toFixed(2)}px`,h.style.top=`${Ne.toFixed(2)}px`),d&&(d.style.left=`${me.toFixed(2)}px`,d.style.top=`${Ne.toFixed(2)}px`),rr()}function Qh(D,ne,Y){if(!$e||!Y||Y.length===0)return{hit:!1,occluded:!1};dt.set(D,ne),X.setFromCamera(dt,$e);let me=X.intersectObjects(Y,!1);if(me.length===0)return{hit:!1,occluded:!1};let Ne=me[0].distance;j.setFromCamera(dt,$e);let Ie=j.intersectObjects(Zr,!1);if(Ie.length>0&&Ie[0].distance<Ne-.04)return{hit:!0,occluded:!0};let ye=j.intersectObjects(nr,!1);return ye.length>0&&ye[0].distance<Ne-.25?{hit:!0,occluded:!0}:{hit:!0,occluded:!1}}function uo(D,ne,Y){return{x:D/Y.width*2-1,y:-(ne/Y.height)*2+1}}function Mm(D,ne,Y){let me=a.getBoundingClientRect(),Ne=f.getBoundingClientRect();if(me.width<=0||me.height<=0)return!1;let Ie=D-me.left,ye=ne-me.top,Ze=uo(Ie,ye,me),Ot=Qh(Ze.x,Ze.y,Y);if(Ot.hit)return!Ot.occluded;let It=Ne.left-me.left,Wt=Ne.right-me.left,vn=Ne.top-me.top,Ni=Ne.bottom-me.top,an=[];vs&&(Math.min(Ne.width,Ne.height)<=84||Math.hypot(vs.x-Ie,vs.y-ye)<=44)&&an.push(vs);let Wn=[12,24,36];for(let dn=0;dn<Wn.length;dn+=1){let En=Wn[dn];for(let Be=0;Be<8;Be+=1){let Dt=Be*Math.PI/4,qt=Math.max(It,Math.min(Wt,Ie+Math.cos(Dt)*En)),St=Math.max(vn,Math.min(Ni,ye+Math.sin(Dt)*En));an.push({x:qt,y:St})}}for(let dn=0;dn<an.length;dn+=1){let En=uo(an[dn].x,an[dn].y,me),Be=Qh(En.x,En.y,Y);if(Be.hit&&!Be.occluded)return!0}return!1}function ed(D,ne){if(!$e||Gn.length===0)return{hit:!1,occluded:!1};$e.updateMatrixWorld(!0),t?ra($e):($e.aspect=_s,$e.updateProjectionMatrix()),dt.set(D,ne),Ee.setFromCamera(dt,$e);let Y=Ee.intersectObjects(Gn,!1),me=null;for(let ye=0;ye<Y.length;ye+=1)if(pm(Y[ye].object)){me=Y[ye];break}if(!me)return{hit:!1,occluded:!1};let Ne=me.distance,Ie=Ee.intersectObjects(Li,!1);for(let ye=0;ye<Ie.length;ye+=1)if(pm(Ie[ye].object)){if(Ie[ye].distance<Ne-.02)return{hit:!0,occluded:!0};break}return{hit:!0,occluded:!1}}function wm(D,ne){let Y=a.getBoundingClientRect(),me=g?g.getBoundingClientRect():null;if(Y.width<=0||Y.height<=0||!me)return!1;let Ne=D-Y.left,Ie=ne-Y.top,ye=uo(Ne,Ie,Y),Ze=ed(ye.x,ye.y);if(Ze.hit)return!Ze.occluded;let Ot=Math.max(0,me.left-Y.left),It=Math.min(Y.width,me.right-Y.left),Wt=Math.max(0,me.top-Y.top),vn=Math.min(Y.height,me.bottom-Y.top),Ni=[4,8];for(let an=0;an<Ni.length;an+=1){let Wn=Ni[an];for(let dn=0;dn<8;dn+=1){let En=dn*Math.PI/4,Be=Math.max(Ot,Math.min(It,Ne+Math.cos(En)*Wn)),Dt=Math.max(Wt,Math.min(vn,Ie+Math.sin(En)*Wn)),qt=uo(Be,Dt,Y),St=ed(qt.x,qt.y);if(St.hit&&!St.occluded)return!0}}return!1}function Am(D,ne){if(gn)return;if(Vn===null){Vn=D;return}let Y=D-Vn;if(Vn=D,!vt){vt=!0;return}Y>Kv?(Jt+=1,Jt>=Yv&&(gn=!0,ne&&!wt&&ci())):Jt=0}function td(D,ne,Y,me){if(!Q||!$e||!He)return;if(Q.length>=re){if(!Te||me==="walk")return;let It=Q.findIndex(Wt=>Wt.phase==="walk");It>=0&&Q.splice(It,1)}let{calls:Ne,triangles:Ie}=He.info.render,ye=It=>{let{x:Wt,y:vn}=Sl(It,$e,2,2);return[Wt-1,1-vn]},Ze=qe.getObjectByName("SideWall_Witness"),Ot=qe.getObjectByName("Fence_Witness");if(Q.push({leg:D.spec.id,elapsedSec:ne,rafMs:Y,renderedMs:performance.now(),phase:me,canvasWidth:a.width,canvasHeight:a.height,calls:Ne,triangles:Ie,position:$e.getWorldPosition(new z).toArray(),quaternion:$e.getWorldQuaternion(new Qt).toArray(),fence:ye(Ot?Ot.getWorldPosition(new z):new z(.98,.8,3.1)),witness:ye(Ze.getWorldPosition(new z))}),Te){let It=Q[Q.length-1];It.afterBackground=Ke,It.textures=He.info.memory.textures,Ke=!1,me==="end"&&N?.finishLeg(D.spec.id)}}function Tm(D){let ne=Pt[D];if(Me?.finish(),na(),At=null,!ne)return;ar(D,ne.duration);let Y=ne.spec.toStop;De=Y,Hn(Y),(wt||rn)&&ci(),(et||C||Y==="door")&&ia(),(Y===tt||Y==="door")&&zt.prefetchAtBend(),oi(Y)&&ce==="tour"?(cr(),ta()):Y==="door"&&ce==="tour"&&zt.canKnock()&&(aa(),lo()),nn(),pe&&(Y==="fence"||Y==="square")&&Kh(),ss(ne.spec.arriveAnnouncement),ce==="tour"&&(oi(Y)&&f&&!f.hidden?f.focus({preventScroll:!0}):Y==="door"&&g&&!g.hidden?g.focus({preventScroll:!0}):w&&!w.hidden&&w.focus({preventScroll:!0}))}function Ml(D){if(gt||K!=="walking"||At===null){Bt=0;return}let ne=Pt[At];if(!ne){Bt=0;return}_t===null&&(_t=D);let Y=Math.max(se?mn:0,(D-_t)/1e3);mn=Y,hn?.advanceWalk(D);let me=Y<ne.duration;se||Am(D,me),me?(Me?.frame(D),ar(At,Y),nn(),td(ne,Y,D,Y===0?"start":"walk"),Bt=window.requestAnimationFrame(Ml)):(Tm(At),td(ne,ne.duration,D,"end"))}function Em(D){let ne=Pt[D];ne&&(ys(),Di(),rs(),na(),f.disabled=!0,f.hidden=!0,At=D,Ke=!1,De=et?ne.spec.fromStop:ne.spec.toStop,Hn("walking"),ar(D,0),Me?.begin(),(Me||gn&&!wt)&&(ci(),nn()),qh(),ss(ne.spec.startAnnouncement),Bt=window.requestAnimationFrame(Ml))}function Rm(D){let ne=bl(K);if(ne===null||ce!=="tour"||gt)return;let Y=Pt[ne];Y&&(D.detail>0&&!Mm(D.clientX,D.clientY,Y.hitMeshes)||Em(ne))}function Cm(D){K!=="door"||ce!=="tour"||gt||!zt.canKnock()||D.detail>0&&!wm(D.clientX,D.clientY)||(Di(),ia(),g&&(g.disabled=!0),_m(),zt.startKnock())}function Pm(D){if(!(K!=="door"||ce!=="tour"||zt.getState()!==Qe.ENDED)){if($){xe=D||null;try{zt.startReplay()}finally{xe=null}return}zt.startReplay()}}function Im(){if(Vh()&&!(oi(K)&&gt)){if(na(),At=null,ys(),Di(),rs(),ia(),zt.reset(),N?.reset(),hn?.reset(),gt||!qe||Pt.length<ht.length){De=Se,Hn("lost");return}or(Se),De=Se,Hn(Se),rn&&ci(),cr(),nn(),ta(),ss(Se==="sled"?"\u56DE\u5230\u96EA\u6A47\u68DA\uFF0C\u53EF\u4EE5\u518D\u9EDE\u4E00\u6B21\u8173\u5370":"\u56DE\u5230\u6751\u53E3\uFF0C\u53EF\u4EE5\u91CD\u65B0\u8DDF\u8457\u96EA\u5730\u8173\u5370\u8D70"),f&&!f.hidden&&f.focus({preventScroll:!0})}}function wl(D){!q||!qe||gt||!xl(K)||(D!=="tour"&&(zt.isIndoorActive()||Ce===Qe.RETRY)&&(Di(),rs(),zt.reset()),Hh(D),rn&&K!=="walking"&&!zt.isIndoorActive()&&ci(),D==="before"||D==="after"?Yh(D):D==="tour"&&sr(K)&&or(K),sa(),D==="tour"&&oi(K)?(cr(),ta()):D==="tour"&&K==="door"&&zt.canKnock()&&(aa(),lo()),K!=="walking"&&nn())}function Lm(){!q||!qe||gt||!xl(K)||(Wh(!ve),yl(ve),K!=="walking"&&nn())}function Al(D){if(!D)return;let ne=new Set,Y=new Set,me=new Set,Ne=new Set,Ie=["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap","alphaMap"];function ye(Ze){if(!(!Ze||ne.has(Ze))){ne.add(Ze);for(let Ot of Ie){let It=Ze[Ot];It&&!Y.has(It)&&(Y.add(It),It.dispose())}Ze.dispose()}}D.traverse(Ze=>{Ze.geometry&&!me.has(Ze.geometry)&&(me.add(Ze.geometry),Ze.geometry.dispose()),Ze.skeleton&&!Ne.has(Ze.skeleton)&&(Ne.add(Ze.skeleton),Ze.skeleton.dispose()),Ze.isLight&&typeof Ze.dispose=="function"&&Ze.dispose();let Ot=si.get(Ze)??Ze.material,It=Array.isArray(Ot)?Ot:[Ot];for(let Wt of It)ye(Wt)})}function nd(){n?.dispose(),n=null,ea?.dispose(),ea=null,co=null,hn?.dispose(),hn=null,ii="unloaded",Yn=null,na(),ys(),Di(),rs(),ia(),zt.reset(),ai&&(window.cancelAnimationFrame(ai),ai=0),rn=!1,$r&&($r.disconnect(),$r=null),qe&&(Al(qe),qe.background=null,qe.fog=null),ri&&(ri.dispose(),ri=null),T?.dispose(),T=null,ts&&(ts.dispose(),ts=null),ns&&(ns.dispose(),ns=null),bi&&(bi.stopAllAction(),bi=null),He&&(He.dispose(),He=null),qe=null,$e=null,_n=null,Pt=[],tr=null,At=null,xi=null,Ln=null,Gn=[],Li=[],Zr=[],nr=[],si=new Map,ir=new Map,zn=null,wt=!1,vs=null}function Dm(D){ri&&(ri.dispose(),ri=null),ri=iy(),qe.background=ri||new ze(Qv),qe.fog=new Aa(ey,O?.044:.0115);let ne=new Ba(10993115,6706786,1.3);qe.add(ne);let Y=new Vs(12242926,O?1.1:.78);O?Y.position.set(12,8,7):Y.position.set(-8,14,10),Y.castShadow=!1,qe.add(Y);for(let me=0;me<um.length;me+=1){let Ne=um[me],Ie=D.getObjectByName(Ne.name);if(!Ie)continue;if(Ie.isPointLight){Ie.color.setHex(Ne.color),Ie.intensity=Ne.intensity,Ie.distance=Ne.distance,Ie.decay=Ne.decay,Ie.castShadow=!1;continue}if(Ie.isLight)continue;let ye=new zs(Ne.color,Ne.intensity,Ne.distance,Ne.decay);ye.castShadow=!1,Ie.add(ye)}}function Tl(){se?ai||(ai=window.requestAnimationFrame(()=>{ai=0,sd()})):sd()}async function id(){let D=await zt.resumeFromBackground();D===null||document.hidden||!hl.has(Ce)||(at=!D,sa(),at&&ss("\u9EDE\u4E00\u4E0B\u7E7C\u7E8C\u770B"))}function Nm(){hn?.syncMotion(),Te&&(N?.addVisibility({roadState:K,visitState:Ce,leg:Pt[At]?.spec.id??null,elapsedSec:K==="walking"?mn:null,mediaSec:o.currentTime}),document.hidden?zt.pauseForBackground():hl.has(Ce)&&id()),K==="walking"&&(document.hidden&&Kt===null?(Kt=performance.now(),window.cancelAnimationFrame(Bt),Bt=0,_&&_.pause()):!document.hidden&&Kt!==null&&(_t!==null&&(_t+=performance.now()-Kt),Me?.resume(),Kt=null,Ke=!0,_&&!_.ended&&qh(!0),Bt=window.requestAnimationFrame(Ml)))}function sd(){H&&(!t&&K==="walking"||K==="door"&&zt.isIndoorActive())?rn=!0:(ci(),oi(K)&&ce==="tour"?cr():K==="door"&&ce==="tour"&&(zt.canKnock()?aa():rr()),K!=="walking"&&!gt&&He&&qe&&(sr(K)&&or(K),nn())),N?.addRotation({roadState:K,visitState:Ce,leg:Pt[At]?.spec.id??null,elapsedSec:K==="walking"?mn:null,mediaSec:o.currentTime,...H?{drawingBuffer:[a.width,a.height],resizeDeferred:rn}:{}}),$&&$.onViewportCheck({roadState:K,visitState:Ce,video:o,nowMs:performance.now()})}function Fm(D){if(D.preventDefault(),gt=!0,hn?.syncMotion(),_e&&gl(),ys(),Di(),rs(),na(),wt=!1,ia(),K==="door"&&zt.isIndoorActive()){De="door";return}if(K==="walking"){let ne=At!==null?Pt[At]:null;et||(De=ne?ne.spec.toStop:"bend"),At=null}else sr(K)&&(De=K);Hn("lost")}function Om(){if(gt=!1,Ct=!0,H&&K==="door"&&zt.isIndoorActive()){rn=!0,Ce===Qe.STARTING&&nn();return}if(ci(),!qe||Pt.length<ht.length){K==="door"&&zt.isIndoorActive()||Hn("error");return}if(or(De),yl(ve),(ce==="before"||ce==="after")&&Yh(ce),K==="door"&&zt.isIndoorActive()){nn();return}Hn(De),oi(De)&&ce==="tour"?(cr(),ta()):De==="door"&&ce==="tour"&&zt.canKnock()&&(aa(),lo()),nn()}async function rd(){let D=++Pe;nd(),gt=!1,Ct=!1,gn=!1,wt=!1,De=Se,Wh(!1),Hh("tour"),Hn("loading");let ne=vm(a);if(!ne){v&&(v.textContent="\u76EE\u524D\u700F\u89BD\u5668\u672A\u555F\u7528 WebGL2\uFF0C\u8ACB\u91CD\u65B0\u5617\u8A66\u3002"),Hn("error"),ss("\u96EA\u5730\u756B\u9762\u8F09\u5165\u5931\u6557\uFF0C\u53EF\u4EE5\u518D\u8A66\u4E00\u6B21");return}try{if(He=new il({canvas:a,context:ne.gl,alpha:!1,antialias:ne.antialias,powerPreference:"high-performance"}),He.outputColorSpace=Ut,He.toneMapping=Wa,He.toneMappingExposure=1,!cl.supported)throw new Error("Meshopt decoding is unavailable");let Y=new io().setMeshoptDecoder(cl),me=t?$p(Y):null,Ne=t?Y.loadAsync("assets/v28-stardust/keepsakes.glb").catch(()=>null):null,Ie=await Y.loadAsync(Je);if(D!==Pe){Al(Ie.scene);return}let ye=Ie&&Ie.scene;if(!ye)throw new Error("Missing glTF scene");for(let Be=0;Be<kh.length;Be+=1)if(!ye.getObjectByName(kh[Be]))throw new Error(`Missing required GLB node: ${kh[Be]}`);let Ze=[];for(let Be=0;Be<ht.length;Be+=1){let Dt=ht[Be],qt=Zi.findByName(Ie.animations||[],Dt.clipName);if(!qt||!(qt.duration>0))throw new Error(`Missing or empty animation clip: ${Dt.clipName}`);Ze.push(qt)}let Ot=ye.getObjectByName("Camera_Road"),It=ye.getObjectByName("Camera_Inspect");$e=Xh(Ot,Ie.cameras,"Camera_Road");let Wt=Xh(It,Ie.cameras,"Camera_Inspect");if(!$e||!Wt)throw new Error("Missing PerspectiveCamera on Camera_Road or Camera_Inspect");$e.near=Math.max(.05,$e.near||.1),$e.far=Math.max(80,$e.far||200),qe=new Ta,qe.add(ye),zn=ye.getObjectByName($v)||null,Dm(ye);let vn=new Set;if(ie)for(let Be of dl)ye.getObjectByName(Be.hitNodeName)?.traverse(Dt=>{Dt.layers.set(zh),vn.add(Dt)});bi=new Hs(ye),Pt=[];for(let Be=0;Be<ht.length;Be+=1){let Dt=ht[Be],qt=ye.getObjectByName(Dt.hitNodeName);if(!qt)throw new Error(`Missing required GLB node: ${Dt.hitNodeName}`);let St=[];if(qt.traverse(Dn=>{vn.add(Dn),Dn.layers.set(zh),Dn.isMesh&&St.push(Dn)}),St.length===0)throw new Error(`${Dt.hitNodeName} contains no mesh geometry`);let Fi=bi.clipAction(Ze[Be]);Fi.enabled=!1,Fi.setEffectiveWeight(0),Pt.push({spec:Dt,action:Fi,duration:Ze[Be].duration,hitNode:qt,hitMeshes:St})}let Ni=ye.getObjectByName("SnowTerrain"),an=new Set;if(Ni.traverse(Be=>{an.add(Be)}),_e){let Be=ye.getObjectByName("R7_FeatheredPorchSnow");if(!Be?.isMesh||!Be.material.transparent)throw new Error("Missing the calibrated porch snow layer");an.add(Be),Be.material.polygonOffset=!0,Be.material.polygonOffsetFactor=-1,Be.material.polygonOffsetUnits=-1}xi=ye.getObjectByName("Cabin_Door"),Ln=ye.getObjectByName("Door_Witness")||null;let Wn=new Set;if(xi.traverse(Be=>{Be.isMesh&&Be!==Ln&&(Gn.push(Be),Wn.add(Be))}),Gn.length===0&&Ln&&Ln.isMesh&&(Gn.push(Ln),Wn.add(Ln)),Gn.length===0)throw new Error("Cabin_Door contains no mesh geometry");let dn=Ue==="v9-r25",En=["v9-r26","v9-r27","v9-r43","v9-r44","v9-r45","v9-r46","v9-r47","v9-r48","v9-r52"].includes(we??Ue);if(T=dn||En?sy():null,ye.traverse(Be=>{if(!Be.isMesh||vn.has(Be))return;if(Be.layers.set(Bh),Be.castShadow=!1,Be.receiveShadow=!1,J){let qt=Array.isArray(Be.material)?Be.material:[Be.material];for(let St of qt){St?.name.startsWith("V9 Porch |")&&(St.toneMapped=!1);let Fi=gm(St?.userData?.r26Reflection)?St.userData.r26Reflection:gm(St?.userData?.r25Reflection)?St.userData.r25Reflection:null;Fi&&!St.userData.porchReflectionActive&&(ry(St,Fi),St.userData.porchReflectionActive=!0),En?mm(St,T):dn&&T&&St?.isMeshStandardMaterial&&St.name.startsWith("R25 Metal |")&&(St.envMap=T,St.envMapIntensity=.92)}}si.set(Be,Be.material);let Dt=ty(Be);Dt&&ir.set(Be,Be.visible),!Wn.has(Be)&&Be!==Ln&&Li.push(Be),an.has(Be)?nr.push(Be):Dt||Zr.push(Be)}),he){let Be=new Set([...si.values()].flat().filter(Dt=>["Village | Snow surface","Village | Draped snow","Snow caps | wind-packed","R52 | Wind-sifted firewood snow and ice"].includes(Dt.name)));if(ea=Gp(qe,Be,B,fe,e),t){let[Dt,qt]=await Promise.all([Ne,me]);if(D!==Pe)return;n=Qp({scene:qe,doorMeshes:Gn,wardrobe:qt?.wardrobe,shade:qt?.shade,models:Dt?.scene,materials:new Set([...si.values()].flat().filter(Boolean)),redraw:nn,hasIdle:()=>!!(hn&&vl()==="idle")})}}if(ts=new Qn({color:13225686,roughness:.86,metalness:.04,side:ei}),ns=new Qn({color:13225686,roughness:.86,metalness:.04,side:Zt}),qe.updateMatrixWorld(!0),Wt.getWorldPosition(U),Wt.getWorldQuaternion(ee),_n=new on(Wt.fov||$e.fov||45,_s,Math.max(.05,Wt.near||.1),Math.max(80,Wt.far||200)),qe.add(_n),or(Se),ci(),ue&&!gt){let Be=new Set([...si.values()].flat()),Dt=new Set;for(let qt of Be)for(let St of Object.values(qt))St?.isTexture&&Dt.add(St);for(let qt of Dt)He.initTexture(qt);if(await Up(pe?Kh:null,()=>He.compileAsync(qe,$e)),D!==Pe)return}if(typeof ResizeObserver=="function"&&($r=new ResizeObserver(Tl),$r.observe(r)),gt){Hn("lost");return}Hn(Se),cr(),nn(),ta(),ss(Se==="sled"?"\u5230\u4E86\u96EA\u6A47\u68DA\uFF0C\u627E\u627E\u96EA\u5730\u8173\u5370":"\u4F86\u5230\u6751\u53E3\uFF0C\u53EF\u4EE5\u8DDF\u8457\u96EA\u5730\u8173\u5370\u5F80\u524D\u8D70")}catch{if(D!==Pe)return;nd(),v&&(v.textContent="\u96EA\u5730\u756B\u9762\u66AB\u6642\u7121\u6CD5\u986F\u793A\uFF0C\u8ACB\u518D\u8A66\u4E00\u6B21\u3002"),Hn("error"),ss("\u96EA\u5730\u756B\u9762\u8F09\u5165\u5931\u6557\uFF0C\u53EF\u4EE5\u518D\u8A66\u4E00\u6B21")}}a.addEventListener("webglcontextlost",Fm),a.addEventListener("webglcontextrestored",()=>{window.requestAnimationFrame(Om)}),window.addEventListener("resize",Tl),window.addEventListener("orientationchange",Tl),se&&document.addEventListener("visibilitychange",Nm),be?.addEventListener("change",()=>hn?.syncMotion()),f&&f.addEventListener("click",Rm),g&&g.addEventListener("click",Cm),b&&b.addEventListener("click",Pm),I&&I.addEventListener("click",id),w&&w.addEventListener("click",Im),y&&y.addEventListener("click",()=>{rd().catch(()=>{})}),q&&(F&&F.addEventListener("click",()=>wl("tour")),W&&W.addEventListener("click",()=>wl("before")),R&&R.addEventListener("click",()=>wl("after")),V&&V.addEventListener("click",Lm)),rd().catch(()=>{})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",bm,{once:!0}):bm();})();
