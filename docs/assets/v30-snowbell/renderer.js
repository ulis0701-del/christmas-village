(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Jd=0,lu=1,Zd=2;var Ha=1,$d=2,zr=3,ei=0,xn=1,Zt=2,qs=0,Gr=1,Xs=2,uu=3,hu=4,Qd=5;var js=100,ef=101,tf=102,nf=103,sf=104,rf=200,af=201,of=202,cf=203,du=204,fu=205,lf=206,uf=207,hf=208,df=209,ff=210,pf=211,mf=212,gf=213,bf=214,Bo=0,zo=1,Go=2,wr=3,Vo=4,Ho=5,Wo=6,qo=7,pu=0,xf=1,_f=2,Ei=0,mu=1,gu=2,bu=3,Wa=4,xu=5,_u=6,vu=7,Ql="attached",vf="detached",yu=300,Ks=301,Vr=302,Hr=303,uc=304,yi=1e3,Zn=1001,Ar=1002,en=1003,hc=1004;var Ys=1005;var Bt=1006,Wr=1007;var kn=1008;var Bn=1009,Su=1010,Mu=1011,qr=1012,dc=1013,mi=1014,Kn=1015,gi=1016,fc=1017,pc=1018,Js=1020,wu=35902,Au=35899,Tu=1021,Eu=1022,ti=1023,Hi=1026,Qi=1027,mc=1028,gc=1029,gs=1030,bc=1031;var xc=1033,qa=33776,Xa=33777,ja=33778,Ka=33779,_c=35840,vc=35841,yc=35842,Sc=35843,Mc=36196,wc=37492,Ac=37496,Tc=37488,Ec=37489,Ya=37490,Rc=37491,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Nc=37813,Fc=37814,Oc=37815,Uc=37816,kc=37817,Bc=37818,zc=37819,Gc=37820,Vc=37821,Hc=36492,Wc=36494,qc=36495,Xc=36283,jc=36284,Ja=36285,Kc=36286,Yc=2200,yf=2201,Sf=2202,Ls=2300,Ds=2301,Uo=2302,eu=2303,Cs=2400,Ps=2401,ya=2402,Jc=2500,Mf=2501,Ru=0,Za=1,Xr=2,wf=3200;var Zc=0,Af=1,es="",kt="srgb",Cn="srgb-linear",Sa="linear",Lt="srgb";var ko=7680;var Tf=519,Ef=512,Rf=513,Cf=514,Cu=515,Pf=516,If=517,Pu=518,Iu=519,Lu=35044;var Du="300 es",$n=2e3,Tr=2001;function jm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=Er("canvas");return i.style.display="block",i}var cd={},Rr=null;function Ma(...i){let e="THREE."+i.shift();Rr?Rr("log",e,...i):console.log(e,...i)}function Df(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Df(i);let e="THREE."+i.shift();if(Rr)Rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Df(i);let e="THREE."+i.shift();if(Rr)Rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Is(...i){let e=i.join(" ");e in cd||(cd[e]=!0,Ye(...i))}function Nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ff={[Bo]:Bo,[Go]:Wo,[Vo]:Vo,[wr]:Ho,[zo]:zo,[Wo]:Go,[qo]:qo,[Ho]:wr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=1234567,_a=Math.PI/180,Ns=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Nu(i,e){return(i%e+e)%e}function Ym(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Jm(i,e,t){return i!==e?(t-i)/(e-i):0}function va(i,e,t){return(1-t)*i+t*e}function Zm(i,e,t,n){return va(i,e,1-Math.exp(-t*n))}function $m(i,e=1){return e-Math.abs(Nu(i,e*2)-e)}function Qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function e0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function t0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function n0(i,e){return i+Math.random()*(e-i)}function i0(i){return i*(.5-Math.random())}function s0(i){i!==void 0&&(ld=i);let e=ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function r0(i){return i*_a}function a0(i){return i*Ns}function o0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function c0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function l0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ou(i,e){if(e.constructor===Float32Array)return i;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Uu(i,e){if(e.constructor===Float32Array)return i;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Qc={DEG2RAD:_a,RAD2DEG:Ns,generateUUID:Ri,clamp:yt,euclideanModulo:Nu,mapLinear:Ym,inverseLerp:Jm,lerp:va,damp:Zm,pingpong:$m,smoothstep:Qm,smootherstep:e0,randInt:t0,randFloat:n0,randFloatSpread:i0,seededRandom:s0,degToRad:r0,radToDeg:a0,isPowerOfTwo:o0,ceilPowerOfTwo:c0,floorPowerOfTwo:Fu,setQuaternionFromProperEuler:l0,normalize:Uu,denormalize:Ou},pt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||c!==h||l!==f||u!==g){let p=c*h+l*f+u*g+d*v;p<0&&(h=-h,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);m=Math.sin(m*y)/S,o=Math.sin(o*y)/S,c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+v*o}else{c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+v*o;let y=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=y,l*=y,u*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new B,ud=new Qt,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],y=s[1],S=s[4],_=s[7],w=s[2],M=s[5],b=s[8];return r[0]=a*v+o*y+c*w,r[3]=a*p+o*S+c*M,r[6]=a*m+o*_+c*b,r[1]=l*v+u*y+d*w,r[4]=l*p+u*S+d*M,r[7]=l*m+u*_+d*b,r[2]=h*v+f*y+g*w,r[5]=h*p+f*S+g*M,r[8]=h*m+f*_+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*l-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new lt,hd=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u0(){let i={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cn]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:hd,fromXYZ:dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:hd,fromXYZ:dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var bt=u0();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Er("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h0=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var d0=0,Ll=new B,cn=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Bt,a=kn,o=ti,c=Bn,l=i.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ri(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=yu;cn.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(f+1)/2,w=(m+1)/2,M=(u+h)/4,b=(d+v)/4,A=(g+p)/4;return S>_&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=b/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=A/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-v)/y,this.z=(h-u)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wa=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,d,h,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,v,p)}set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ur.setFromMatrixColumn(e,0).length(),r=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,v=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,v=l*d;t[0]=h+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=v+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,v=l*d;t[0]=h-v*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,v=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+v,t[1]=c*d,t[5]=v*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+v,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f0,e,p0)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),as.crossVectors(n,qn),as.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),as.crossVectors(n,qn)),as.normalize(),ho.crossVectors(qn,as),s[0]=as.x,s[4]=ho.x,s[8]=qn.x,s[1]=as.y,s[5]=ho.y,s[9]=qn.y,s[2]=as.z,s[6]=ho.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],S=n[7],_=n[11],w=n[15],M=s[0],b=s[4],A=s[8],I=s[12],P=s[1],D=s[5],N=s[9],H=s[13],R=s[2],V=s[6],z=s[10],U=s[14],oe=s[3],$=s[7],ie=s[11],le=s[15];return r[0]=a*M+o*P+c*R+l*oe,r[4]=a*b+o*D+c*V+l*$,r[8]=a*A+o*N+c*z+l*ie,r[12]=a*I+o*H+c*U+l*le,r[1]=u*M+d*P+h*R+f*oe,r[5]=u*b+d*D+h*V+f*$,r[9]=u*A+d*N+h*z+f*ie,r[13]=u*I+d*H+h*U+f*le,r[2]=g*M+v*P+p*R+m*oe,r[6]=g*b+v*D+p*V+m*$,r[10]=g*A+v*N+p*z+m*ie,r[14]=g*I+v*H+p*U+m*le,r[3]=y*M+S*P+_*R+w*oe,r[7]=y*b+S*D+_*V+w*$,r[11]=y*A+S*N+_*z+w*ie,r[15]=y*I+S*H+_*U+w*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=c*f-l*h,S=o*f-l*d,_=o*h-c*d,w=a*f-l*u,M=a*h-c*u,b=a*d-o*u;return t*(v*y-p*S+m*_)-n*(g*y-p*w+m*M)+s*(g*S-v*w+m*b)-r*(g*_-v*M+p*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*o-n*a,S=t*c-s*a,_=t*l-r*a,w=n*c-s*o,M=n*l-r*o,b=s*l-r*c,A=u*v-d*g,I=u*p-h*g,P=u*m-f*g,D=d*p-h*v,N=d*m-f*v,H=h*m-f*p,R=y*H-S*N+_*D+w*P-M*I+b*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/R;return e[0]=(o*H-c*N+l*D)*V,e[1]=(s*N-n*H-r*D)*V,e[2]=(v*b-p*M+m*w)*V,e[3]=(h*M-d*b-f*w)*V,e[4]=(c*P-a*H-l*I)*V,e[5]=(t*H-s*P+r*I)*V,e[6]=(p*_-g*b-m*S)*V,e[7]=(u*b-h*_+f*S)*V,e[8]=(a*N-o*P+l*A)*V,e[9]=(n*P-t*N-r*A)*V,e[10]=(g*M-v*_+m*y)*V,e[11]=(d*_-u*M-f*y)*V,e[12]=(o*I-a*D-c*A)*V,e[13]=(t*D-n*I+s*A)*V,e[14]=(v*S-g*w-p*y)*V,e[15]=(u*w-d*S+h*y)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,v=a*u,p=a*d,m=o*d,y=c*l,S=c*u,_=c*d,w=n.x,M=n.y,b=n.z;return s[0]=(1-(v+m))*w,s[1]=(f+_)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(h+m))*M,s[6]=(p+y)*M,s[7]=0,s[8]=(g+S)*b,s[9]=(p-y)*b,s[10]=(1-(h+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),c=ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let l=1/a,u=1/o,d=1/c;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,t.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=$n,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===$n)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Tr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$n,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===$n)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Tr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new B,li=new ot,f0=new B(0,0,0),p0=new B(1,1,1),as=new B,ho=new B,qn=new B,fd=new ot,pd=new Qt,Wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},m0=0,md=new B,hr=new Qt,Oi=new ot,fo=new B,ua=new B,g0=new B,b0=new Qt,gd=new B(1,0,0),bd=new B(0,1,0),xd=new B(0,0,1),_d={type:"added"},x0={type:"removed"},dr={type:"childadded",child:null},Dl={type:"childremoved",child:null},Gt=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Wi,n=new Qt,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new lt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(gd,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return md.copy(e).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gd,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ua,fo,this.up):Oi.lookAt(fo,ua,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Oi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),dr.child=e,this.dispatchEvent(dr),dr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x0),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,g0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new B(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_0={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},po={h:0,s:0,l:0};function Nl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Nu(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Nl(a,r,e+1/3),this.g=Nl(a,r,e),this.b=Nl(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return bt.workingToColorSpace(Mn.copy(this),e),Math.round(yt(Mn.r*255,0,255))*65536+Math.round(yt(Mn.g*255,0,255))*256+Math.round(yt(Mn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=kt){bt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(po);let n=va(os.h,po.h,t),s=va(os.s,po.s,t),r=va(os.l,po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ge;Ge.NAMES=Of;var Aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ta=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new B,Ui=new B,Fl=new B,ki=new B,fr=new B,pr=new B,vd=new B,Ol=new B,Ul=new B,kl=new B,Bl=new Nt,zl=new Nt,Gl=new Nt,ds=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Ui.subVectors(n,t),Fl.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Ui),c=ui.dot(Fl),l=Ui.dot(Ui),u=Ui.dot(Fl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(a,ki.y),c.addScaledVector(o,ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Bl.setScalar(0),zl.setScalar(0),Gl.setScalar(0),Bl.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bl,r.x),a.addScaledVector(zl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Ui.subVectors(e,t),ui.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ui.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fr.subVectors(s,n),pr.subVectors(r,n),Ol.subVectors(e,n);let c=fr.dot(Ol),l=pr.dot(Ol);if(c<=0&&l<=0)return t.copy(n);Ul.subVectors(e,s);let u=fr.dot(Ul),d=pr.dot(Ul);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(fr,a);kl.subVectors(e,r);let f=fr.dot(kl),g=pr.dot(kl);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(pr,o);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return vd.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(vd,o);let m=1/(p+v+h);return a=v*m,o=h*m,t.copy(n).addScaledVector(fr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),go.subVectors(this.max,ha),mr.subVectors(e.a,ha),gr.subVectors(e.b,ha),br.subVectors(e.c,ha),cs.subVectors(gr,mr),ls.subVectors(br,gr),As.subVectors(mr,br);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-As.z,As.y,cs.z,0,-cs.x,ls.z,0,-ls.x,As.z,0,-As.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-As.y,As.x,0];return!Vl(t,mr,gr,br,go)||(t=[1,0,0,0,1,0,0,0,1],!Vl(t,mr,gr,br,go))?!1:(bo.crossVectors(cs,ls),t=[bo.x,bo.y,bo.z],Vl(t,mr,gr,br,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new B,new B,new B,new B,new B,new B,new B,new B],hi=new B,mo=new Pn,mr=new B,gr=new B,br=new B,cs=new B,ls=new B,As=new B,ha=new B,go=new B,bo=new B,Ts=new B;function Vl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=e.dot(Ts),l=t.dot(Ts),u=n.dot(Ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var sn=new B,xo=new pt,v0=0,bn=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?$c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ou(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uu(e,this.array)}};var Ea=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ra=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},y0=new Pn,da=new B,Hl=new B,Fn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):y0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Hl)),this.expandByPoint(da.copy(e.center).sub(Hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},S0=0,Jn=new ot,Wl=new Gt,xr=new B,Xn=new Pn,fa=new Pn,fn=new B,Vt=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jm(e)?Ra:Ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Xn.min,fa.min),Xn.expandByPoint(fn),fn.addVectors(Xn.max,fa.max),Xn.expandByPoint(fn)):(Xn.expandByPoint(fa.min),Xn.expandByPoint(fa.max))}Xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)fn.fromBufferAttribute(o,l),c&&(xr.fromBufferAttribute(e,l),fn.add(xr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new B,c[I]=new B;let u=new B,d=new B,h=new B,f=new pt,g=new pt,v=new pt,p=new B,m=new B;function y(I,P,D){l[I]=l[P]=l[D]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,D),d.sub(u),h.sub(u),g.sub(f),v.sub(f);let N=1/(g.x*v.y-v.x*g.y);isFinite(N)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(N),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(N),o[I].add(p),o[P].add(p),o[D].add(p),c[I].add(m),c[P].add(m),c[D].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,P=S.length;I<P;++I){let D=S[I],N=D.start,H=D.count;for(let R=N,V=N+H;R<V;R+=3)y(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new B,w=new B,M=new B,b=new B;function A(I){M.fromBufferAttribute(s,I),b.copy(M);let P=o[I];_.copy(P),_.sub(M.multiplyScalar(M.dot(P))).normalize(),w.crossVectors(b,P);let N=w.dot(c[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,N)}for(let I=0,P=n.count;I<P;++I)l[I]&&A(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,u=new B,d=new B;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new bn(h,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Rn=new B,Dr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$c(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ou(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uu(e,this.data.array)}},ql=new B,M0=new B,w0=new lt,di=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ql.subVectors(n,t).cross(M0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||w0.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},A0=0,On=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Gr,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=fu,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zi=new B,Xl=new B,_o=new B,vo=new B,fs=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xl.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(Xl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=vo.dot(this.direction),c=-vo.dot(_o),l=vo.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xl).addScaledVector(_o,h),f}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=n.x-a.x,y=n.y-a.y,S=n.z-a.z,_=Math.abs(c),w=Math.abs(l),M=Math.abs(u),b,A,I,P,D,N,H,R,V,z,U,oe;if(_>=w&&_>=M?(I=c,N=d,V=g,oe=m,c>=0?(b=l,A=u,P=h,D=f,H=v,R=p,z=y,U=S):(b=u,A=l,P=f,D=h,H=p,R=v,z=S,U=y)):w>=M?(I=l,N=h,V=v,oe=y,l>=0?(b=u,A=c,P=f,D=d,H=p,R=g,z=S,U=m):(b=c,A=u,P=d,D=f,H=g,R=p,z=m,U=S)):(I=u,N=f,V=p,oe=S,u>=0?(b=c,A=l,P=d,D=h,H=g,R=v,z=m,U=y):(b=l,A=c,P=h,D=d,H=v,R=g,z=y,U=m)),I===0)return null;let $=b/I,ie=A/I,le=1/I,Ee=P-$*N,me=D-ie*N,W=H-$*V,ce=R-ie*V,de=z-$*oe,be=U-ie*oe,k=de*ce-be*W,re=Ee*be-me*de,fe=W*me-ce*Ee;if(s){if(k<0||re<0||fe<0)return null}else if((k<0||re<0||fe<0)&&(k>0||re>0||fe>0))return null;let Me=k+re+fe;if(Me===0)return null;let Xe=le*(k*N+re*V+fe*oe);return(Me>0?Xe<0:Xe>0)?null:this.at(Xe/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sd=new ot,Es=new fs,yo=new Fn,Md=new B,So=new B,Mo=new B,wo=new B,jl=new B,Ao=new B,wd=new B,To=new B,tn=class extends Gt{constructor(e=new Vt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(jl.fromBufferAttribute(d,e),a?Ao.addScaledVector(jl,u):Ao.addScaledVector(jl.sub(t),u))}t.add(Ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(yo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(yo,Md)===null||Es.origin.distanceToSquared(Md)>(e.far-e.near)**2))&&(Sd.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Sd),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,w=S;_<w;_+=3){let M=o.getX(_),b=o.getX(_+1),A=o.getX(_+2);s=Eo(this,m,e,n,l,u,d,M,b,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=o.getX(p),S=o.getX(p+1),_=o.getX(p+2);s=Eo(this,a,e,n,l,u,d,y,S,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,w=S;_<w;_+=3){let M=_,b=_+1,A=_+2;s=Eo(this,m,e,n,l,u,d,M,b,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=p,S=p+1,_=p+2;s=Eo(this,a,e,n,l,u,d,y,S,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function T0(i,e,t,n,s,r,a,o){let c;if(e.side===xn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ei,o),c===null)return null;To.copy(o),To.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(To);return l<t.near||l>t.far?null:{distance:l,point:To.clone(),object:i}}function Eo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,So),i.getVertexPosition(c,Mo),i.getVertexPosition(l,wo);let u=T0(i,e,t,n,So,Mo,wo,wd);if(u){let d=new B;ds.getBarycoord(wd,So,Mo,wo,d),s&&(u.uv=ds.getInterpolatedAttribute(s,o,c,l,d,new pt)),r&&(u.uv1=ds.getInterpolatedAttribute(r,o,c,l,d,new pt)),a&&(u.normal=ds.getInterpolatedAttribute(a,o,c,l,d,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new B,materialIndex:0};ds.getNormal(So,Mo,wo,h.normal),u.face=h,u.barycoord=d}return u}var pa=new Nt,Ad=new Nt,Td=new Nt,E0=new Nt,Ed=new ot,Ro=new B,Kl=new Fn,Rd=new ot,Yl=new fs,Ca=class extends tn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ql,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kl.copy(this.boundingSphere),Kl.applyMatrix4(s),e.ray.intersectsSphere(Kl)!==!1&&(Rd.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(Rd),!(this.boundingBox!==null&&Yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ad.fromBufferAttribute(s.attributes.skinIndex,e),Td.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(pa.copy(t),t.set(0,0,0,0)):(pa.set(t.x,t.y,t.z,1),t.set(0,0,0)),pa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Td.getComponent(r);if(a!==0){let o=Ad.getComponent(r);Ed.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(E0.copy(pa).applyMatrix4(Ed),a)}}return t.isVector4&&(t.w=pa.w),t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Si=class extends cn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=en,u=en,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cd=new ot,R0=new ot,Pa=class i{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:R0;Cd.multiplyMatrices(o,t[r]),Cd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Si(t,e,e,ti,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ye("Skeleton: No bone found with UUID:",r),a=new Nr),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},qi=class extends bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new ot,Pd=new ot,Co=[],Id=new Pn,C0=new ot,ma=new tn,ga=new Fn,Fs=class extends tn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Id.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),ga.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),e.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Pd.multiplyMatrices(n,_r),ma.matrixWorld=Pd,ma.raycast(e,Co);for(let a=0,o=Co.length;a<o;a++){let c=Co[a];c.instanceId=r,c.object=this,t.push(c)}Co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,mc,Kn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rs=new Fn,P0=new pt(.5,.5),Po=new B,Mi=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],y=r[12],S=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-a,f-u,m-g,w-y).normalize(),s[1].setComponents(l+a,f+u,m+g,w+y).normalize(),s[2].setComponents(l+o,f+d,m+v,w+S).normalize(),s[3].setComponents(l-o,f-d,m-v,w-S).normalize(),n)s[4].setComponents(c,h,p,_).normalize(),s[5].setComponents(l-c,f-h,m-p,w-_).normalize();else if(s[4].setComponents(l-c,f-h,m-p,w-_).normalize(),t===$n)s[5].setComponents(l+c,f+h,m+p,w+_).normalize();else if(t===Tr)s[5].setComponents(c,h,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=P0.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new ot,Yo=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ps=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new B,Zo=new B,Dd=new ot,ba=new fs,Io=new Fn,Jl=new B,Nd=new B,Os=class extends Gt{constructor(e=new Vt,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Jo.fromBufferAttribute(t,s-1),Zo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Jo.distanceTo(Zo);e.setAttribute("lineDistance",new Et(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Dd.copy(s).invert(),ba.copy(e.ray).applyMatrix4(Dd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=l){let m=u.getX(v),y=u.getX(v+1),S=Lo(this,e,ba,c,m,y,v);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(f),m=Lo(this,e,ba,c,v,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=l){let m=Lo(this,e,ba,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Lo(this,e,ba,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Jo.fromBufferAttribute(o,s),Zo.fromBufferAttribute(o,r),t.distanceSqToSegment(Jo,Zo,Jl,Nd)>n)return;Jl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Jl);if(!(l<e.near||l>e.far))return{distance:l,point:Nd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Fd=new B,Od=new B,Us=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fd.fromBufferAttribute(t,s),Od.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fd.distanceTo(Od);e.setAttribute("lineDistance",new Et(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fr=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ud=new ot,tu=new fs,Do=new Fn,No=new B,pi=class extends Gt{constructor(e=new Vt,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;Ud.copy(s).invert(),tu.copy(e.ray).applyMatrix4(Ud);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,v=f;g<v;g++){let p=l.getX(g);No.fromBufferAttribute(d,p),kd(No,p,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,v=f;g<v;g++)No.fromBufferAttribute(d,g),kd(No,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kd(i,e,t,n,s,r,a){let o=tu.distanceSqToPoint(i);if(o<t){let c=new B;tu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var La=class extends cn{constructor(e=[],t=Ks,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wi=class extends cn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends cn{constructor(e,t,n=mi,s,r,a,o=en,c=en,l,u=Hi,d=1){if(u!==Hi&&u!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Da=class extends Xi{constructor(e,t=mi,n=Ks,s,r,a=en,o=en,c,l=Hi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Na=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Or=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(d,2));function g(v,p,m,y,S,_,w,M,b,A,I){let P=_/b,D=w/A,N=_/2,H=w/2,R=M/2,V=b+1,z=A+1,U=0,oe=0,$=new B;for(let ie=0;ie<z;ie++){let le=ie*D-H;for(let Ee=0;Ee<V;Ee++){let me=Ee*P-N;$[v]=me*y,$[p]=le*S,$[m]=R,l.push($.x,$.y,$.z),$[v]=0,$[p]=0,$[m]=M>0?1:-1,u.push($.x,$.y,$.z),d.push(Ee/b),d.push(1-ie/A),U+=1}}for(let ie=0;ie<A;ie++)for(let le=0;le<b;le++){let Ee=h+le+V*ie,me=h+le+V*(ie+1),W=h+(le+1)+V*(ie+1),ce=h+(le+1)+V*ie;c.push(Ee,me,ce),c.push(me,W,ce),oe+=6}o.addGroup(f,oe,I),f+=oe,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fa=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let y=m*h-a;for(let S=0;S<l;S++){let _=S*d-r;g.push(_,-y,0),v.push(0,0,1),p.push(S/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let S=y+l*m,_=y+l*(m+1),w=y+1+l*(m+1),M=y+1+l*m;f.push(S,_,M),f.push(_,w,M)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Oa=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new B,h=new B,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let y=[],S=m/n,_=a+S*o,w=e*Math.cos(_),M=Math.sqrt(e*e-w*w),b=0;m===0&&a===0?b=.5/t:m===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let I=A/t,P=s+I*r;d.x=-M*Math.cos(P),d.y=w,d.z=M*Math.sin(P),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(I+b,1-S),y.push(l++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let S=u[m][y+1],_=u[m][y],w=u[m+1][y],M=u[m+1][y+1];(m!==0||a>0)&&f.push(S,_,M),(m!==n-1||c<Math.PI)&&f.push(_,w,M)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bd(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function Bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function I0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ku(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Uf={clone:Zs,merge:An},L0=`void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
  gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=I0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$o=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qn=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends Qn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qo=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ec=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function N0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function zd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function F0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cs,endingEnd:Cs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ps:r=e,o=2*t-n;break;case ya:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ps:a=e,c=2*n-t;break;case ya:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,y=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,S=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+y*a[l+w]+S*a[c+w]+_*a[d+w];return r}},Ua=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},nc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ic=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[c+p]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[l+g],p=a[c+g],m=f*h+g*2,y=d[m],S=d[m+1],_=e*h+g*2,w=u[_],M=u[_+1],b=U0(n,t,y,w,s);r[g]=kf(b,v,S,M,p)}return r}};function kf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function O0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function U0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=kf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=O0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xa(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break;case eu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xa(this.settings)&&(Gd(this.settings.inTangents,e),Gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xa(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){at("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Km(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ds;var ji=class extends Un{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Ls;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="color";var Ki=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Ki.prototype.ValueTypeName="number";var sc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Qt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Yi=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};Yi.prototype.ValueTypeName="quaternion";Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Un{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ls;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ms.prototype.ValueTypeName="vector";var Zi=class{constructor(e="",t=-1,n=[],s=Jc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(B0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=N0(c);c=zd(c,1,u),l=zd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ki(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function k0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return ms;case"color":return ka;case"quaternion":return Yi;case"bool":case"boolean":return ji;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function B0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=k0(i.type);if(i.times===void 0){let n=[],s=[];F0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),xa(i.settings)&&(t.settings={inTangents:hs(i.settings.inTangents,Float32Array),outTangents:hs(i.settings.outTangents,Float32Array)}),t}var vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Hd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Hd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var rc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new rc,Ti=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},nu=class extends Error{constructor(e,t){super(e),this.response=t}},Ur=class extends Ti{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:s});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Gi[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,v=0,p=new ReadableStream({start(m){y();function y(){d.read().then(({done:S,value:_})=>{if(S)m.close();else{v+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let M=0,b=u.length;M<b;M++){let A=u[M];A.onProgress&&A.onProgress(w)}m.enqueue(_),y()}},S=>{m.error(S)})}}});return new Response(p)}else throw new nu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{vi.add(`file:${e}`,l);let u=Gi[e];delete Gi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Gi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Gi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=new WeakMap,ac=class extends Ti{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=vr.get(a);d===void 0&&(d=[],vr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Er("img");function c(){u(),t&&t(this);let d=vr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),vi.remove(`image:${e}`);let h=vr.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ks=class extends Ti{constructor(e){super(e)}load(e,t,n,s){let r=new cn,a=new ac(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Bs=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ba=class extends Bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zl=new ot,Wd=new B,qd=new B,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wd),qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new B,Oo=new Qt,_i=new B,za=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Oo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fo,Oo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new B,Xd=new pt,jd=new pt,on=class extends za{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,jd),t.subVectors(jd,Xd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},iu=class extends kr{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ns*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ga=class extends Bs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},su=class extends kr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},zs=class extends Bs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gs=class extends za{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ru=class extends kr{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var $l=new WeakMap,Va=class extends Ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{$l.has(a)===!0?(s&&s($l.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return vi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),$l.set(c,l),vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yr=-90,Sr=1,Br=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(yr,Sr,e,t);s.layers=this.layers,this.add(s);let r=new on(yr,Sr,e,t);r.layers=this.layers,this.add(r);let a=new on(yr,Sr,e,t);a.layers=this.layers,this.add(a);let o=new on(yr,Sr,e,t);o.layers=this.layers,this.add(o);let c=new on(yr,Sr,e,t);c.layers=this.layers,this.add(c);let l=new on(yr,Sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},oc=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Qt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Qt.multiplyQuaternionsFlat(e,a,e,t,e,n),Qt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Bu="\\[\\]\\.:\\/",z0=new RegExp("["+Bu+"]","g"),zu="[^"+Bu+"]",G0="[^"+Bu.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",zu),H0=/(WCOD+)?/.source.replace("WCOD",G0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),X0=new RegExp("^"+V0+H0+W0+q0+"$"),j0=["material","materials","bones","map"],au=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=X0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);j0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=au;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Cs,endingEnd:Cs};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=yf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Mf:for(let u=0,d=c.length;u!==d;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Jc:default:for(let u=0,d=c.length;u!==d;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Sf;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Yc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Ps,s.endingEnd=Ps):(e?s.endingStart=this.zeroSlopeAtStart?Ps:Cs:s.endingStart=ya,t?s.endingEnd=this.zeroSlopeAtEnd?Ps:Cs:s.endingEnd=ya)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},K0=new Float32Array(1),Hs=class extends fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let d=0;d!==r;++d){let h=s[d],f=h.name,g=u[f];if(g!==void 0)++g.referenceCount,a[d]=g;else{if(g=a[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let v=t&&t._propertyBindings[d].binding.parsedPath;g=new cc(Ft.create(n,f,v),h.ValueTypeName,h.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),a[d]=g}o[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,h=(e._localRoot||this._root).uuid;delete d[h],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ua(new Float32Array(2),new Float32Array(2),1,K0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Zi.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Jc),c!==void 0){let d=c.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new lc(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Zi.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=u,t[u]=d,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Kd=new ot,Ws=class{constructor(e,t,n=0,s=1/0){this.ray=new fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kd),this}intersectObject(e,t=!0,n=[]){return ou(e,this,n,t),n.sort(Yd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ou(e[s],this,n,t);return n.sort(Yd),n}};function Yd(i,e){return i.distance-e.distance}function ou(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ou(r[a],e,t,!0)}}var cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Gu(i,e,t,n){let s=Y0(n);switch(t){case Tu:return i*e;case mc:return i*e/s.components*s.byteLength;case gc:return i*e/s.components*s.byteLength;case gs:return i*e*2/s.components*s.byteLength;case bc:return i*e*2/s.components*s.byteLength;case Eu:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case xc:return i*e*4/s.components*s.byteLength;case qa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:case Sc:return Math.max(i,16)*Math.max(e,8)/4;case _c:case yc:return Math.max(i,8)*Math.max(e,8)/2;case Mc:case wc:case Tc:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Ya:case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Wc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ja:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y0(i){switch(i){case Bn:case Su:return{byteLength:1,components:1};case qr:case Mu:case gi:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case mi:case dc:case Kn:return{byteLength:4,components:1};case wu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function op(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Z0(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var $0=`#ifdef USE_ALPHAHASH
  if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q0=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
  diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
  uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
  diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
  if ( diffuseColor.a == 0.0 ) discard;
  #else
  if ( diffuseColor.a < alphaTest ) discard;
  #endif
#endif`,ig=`#ifdef USE_ALPHATEST
  uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
  uniform sampler2D aoMap;
  uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
  mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
  vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
  vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
  varying vec3 vClipPosition;
  uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
  varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
  vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
  diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
  varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
  varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
  uniform sampler2D displacementMap;
  uniform float displacementScale;
  uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
  transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
  vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
  #ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
    emissiveColor = sRGBTransferEOTF( emissiveColor );
  #endif
  totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
  uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
  return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
  return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
  return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
  uniform float envMapIntensity;
  uniform mat3 envMapRotation;
  uniform samplerCube envMap;
  #ifdef ENVMAP_TYPE_PMREM
    float roughnessToMip( const in float roughness ) {
      float r = clamp( roughness, 0.0, 1.0 );
      return ENVMAP_MAX_LOD * r * ( 2.0 - r );
    }
  #endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
  #if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
    #define ENV_WORLDPOS
  #endif
  #ifdef ENV_WORLDPOS

    varying vec3 vWorldPosition;
  #else
    varying vec3 vReflect;
    uniform float refractionRatio;
  #endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
  varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
  #endif
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
  uniform sampler2D lightMap;
  uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,Yg=`uniform sampler2D dfgLUT;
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
}`,Jg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
  #if defined( LAMBERT ) || defined( PHONG )
    irradiance += iblIrradiance;
  #endif
  RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
  RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  uniform float logDepthBufFC;
  varying float vFragDepth;
  varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
  varying float vFragDepth;
  varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
  vFragDepth = 1.0 + gl_Position.w;
  vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s1=`#ifdef USE_MAP
  vec4 sampledDiffuseColor = texture2D( map, vMapUv );
  #ifdef DECODE_VIDEO_TEXTURE
    sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
  #endif
  diffuseColor *= sampledDiffuseColor;
#endif`,r1=`#ifdef USE_MAP
  uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
  vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
  metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
  uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
  float morphTargetInfluences[ MORPHTARGETS_COUNT ];
  float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
  for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
    morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
  }
#endif`,h1=`#if defined( USE_MORPHCOLORS )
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
#endif`,d1=`#ifdef USE_MORPHNORMALS
  objectNormal *= morphTargetBaseInfluence;
  for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
    if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
  }
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,p1=`#ifdef USE_MORPHTARGETS
  transformed *= morphTargetBaseInfluence;
  for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
    if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
  }
#endif`,m1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b1=`#ifndef FLAT_SHADED
  varying vec3 vNormal;
  #ifdef USE_TANGENT
    varying vec3 vTangent;
    varying vec3 vBitangent;
  #endif
#endif`,x1=`#ifndef FLAT_SHADED
  varying vec3 vNormal;
  #ifdef USE_TANGENT
    varying vec3 vTangent;
    varying vec3 vBitangent;
  #endif
#endif`,_1=`#ifndef FLAT_SHADED
  vNormal = normalize( transformedNormal );
  #ifdef USE_TANGENT
    vTangent = normalize( transformedTangent );
    vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
    #ifdef FLIP_SIDED
      vBitangent = - vBitangent;
    #endif
  #endif
#endif`,v1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
  vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
  vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
  clearcoatMapN.xy *= clearcoatNormalScale;
  clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
  uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
  uniform sampler2D clearcoatNormalMap;
  uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
  uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
  uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
  uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
  gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
  mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C1=`#ifdef DITHERING
  gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
  vec3 dithering( vec3 color ) {
    float grid_position = rand( gl_FragCoord.xy );
    vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
    dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
    return color + dither_shift_RGB;
  }
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
  vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
  roughnessFactor *= texelRoughness.g;
#endif`,L1=`#ifdef USE_ROUGHNESSMAP
  uniform sampler2D roughnessMap;
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
  mat4 boneMatX = getBoneMatrix( skinIndex.x );
  mat4 boneMatY = getBoneMatrix( skinIndex.y );
  mat4 boneMatZ = getBoneMatrix( skinIndex.z );
  mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,B1=`#ifdef USE_SKINNING
  vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
  vec4 skinned = vec4( 0.0 );
  skinned += boneMatX * skinVertex * skinWeight.x;
  skinned += boneMatY * skinVertex * skinWeight.y;
  skinned += boneMatZ * skinVertex * skinWeight.z;
  skinned += boneMatW * skinVertex * skinWeight.w;
  transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
  vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
  specularStrength = texelSpecular.r;
#else
  specularStrength = 1.0;
#endif`,V1=`#ifdef USE_SPECULARMAP
  uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
  gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
  vec4 worldPosition = vec4( transformed, 1.0 );
  #ifdef USE_BATCHING
    worldPosition = batchingMatrix * worldPosition;
  #endif
  #ifdef USE_INSTANCING
    worldPosition = instanceMatrix * worldPosition;
  #endif
  worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
  vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
  gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
  vWorldDirection = transformDirection( position, modelMatrix );
  #include <begin_vertex>
  #include <project_vertex>
  gl_Position.z = gl_Position.w;
}`,eb=`uniform float backgroundBlurriness;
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
  vWorldDirection = transformDirection( position, modelMatrix );
  #include <begin_vertex>
  #include <project_vertex>
  gl_Position.z = gl_Position.w;
}`,nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
  vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
  gl_FragColor = texColor;
  gl_FragColor.a *= opacity;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ib=`#include <common>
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
}`,sb=`#if DEPTH_PACKING == 3200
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
}`,rb=`#define DISTANCE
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
}`,ab=`#define DISTANCE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
  vWorldDirection = transformDirection( position, modelMatrix );
  #include <begin_vertex>
  #include <project_vertex>
}`,cb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
  vec3 direction = normalize( vWorldDirection );
  vec2 sampleUV = equirectUv( direction );
  gl_FragColor = texture2D( tEquirect, sampleUV );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,lb=`uniform float scale;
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
}`,ub=`uniform vec3 diffuse;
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
}`,hb=`#include <common>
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
}`,db=`uniform vec3 diffuse;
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
}`,fb=`#define LAMBERT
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
}`,pb=`#define LAMBERT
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
}`,mb=`#define MATCAP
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
}`,gb=`#define MATCAP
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
}`,bb=`#define NORMAL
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
}`,xb=`#define NORMAL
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
}`,_b=`#define PHONG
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
}`,vb=`#define PHONG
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
}`,yb=`#define STANDARD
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
}`,Sb=`#define STANDARD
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
}`,Mb=`#define TOON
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
}`,wb=`#define TOON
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
}`,Ab=`uniform float size;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Eb=`#include <common>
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
}`,Rb=`uniform vec3 color;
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
}`,Cb=`uniform float rotation;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:$0,alphahash_pars_fragment:Q0,alphamap_fragment:eg,alphamap_pars_fragment:tg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:ag,batching_vertex:og,begin_vertex:cg,beginnormal_vertex:lg,bsdfs:ug,iridescence_fragment:hg,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:bg,color_pars_fragment:xg,color_pars_vertex:_g,color_vertex:vg,common:yg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:Mg,displacementmap_vertex:wg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Tg,colorspace_fragment:Eg,colorspace_pars_fragment:Rg,envmap_fragment:Cg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Ig,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Hg,envmap_vertex:Dg,fog_vertex:Ng,fog_pars_vertex:Fg,fog_fragment:Og,fog_pars_fragment:Ug,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Bg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Vg,lights_toon_fragment:Wg,lights_toon_pars_fragment:qg,lights_phong_fragment:Xg,lights_phong_pars_fragment:jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:Yg,lights_fragment_begin:Jg,lights_fragment_maps:Zg,lights_fragment_end:$g,lightprobes_pars_fragment:Qg,logdepthbuf_fragment:e1,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:n1,logdepthbuf_vertex:i1,map_fragment:s1,map_pars_fragment:r1,map_particle_fragment:a1,map_particle_pars_fragment:o1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:l1,morphinstance_vertex:u1,morphcolor_vertex:h1,morphnormal_vertex:d1,morphtarget_pars_vertex:f1,morphtarget_vertex:p1,normal_fragment_begin:m1,normal_fragment_maps:g1,normal_pars_fragment:b1,normal_pars_vertex:x1,normal_vertex:_1,normalmap_pars_fragment:v1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:w1,opaque_fragment:A1,packing:T1,premultiplied_alpha_fragment:E1,project_vertex:R1,dithering_fragment:C1,dithering_pars_fragment:P1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:L1,shadowmap_pars_fragment:D1,shadowmap_pars_vertex:N1,shadowmap_vertex:F1,shadowmask_pars_fragment:O1,skinbase_vertex:U1,skinning_pars_vertex:k1,skinning_vertex:B1,skinnormal_vertex:z1,specularmap_fragment:G1,specularmap_pars_fragment:V1,tonemapping_fragment:H1,tonemapping_pars_fragment:W1,transmission_fragment:q1,transmission_pars_fragment:X1,uv_pars_fragment:j1,uv_pars_vertex:K1,uv_vertex:Y1,worldpos_vertex:J1,background_vert:Z1,background_frag:$1,backgroundCube_vert:Q1,backgroundCube_frag:eb,cube_vert:tb,cube_frag:nb,depth_vert:ib,depth_frag:sb,distance_vert:rb,distance_frag:ab,equirect_vert:ob,equirect_frag:cb,linedashed_vert:lb,linedashed_frag:ub,meshbasic_vert:hb,meshbasic_frag:db,meshlambert_vert:fb,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:bb,meshnormal_frag:xb,meshphong_vert:_b,meshphong_frag:vb,meshphysical_vert:yb,meshphysical_frag:Sb,meshtoon_vert:Mb,meshtoon_frag:wb,points_vert:Ab,points_frag:Tb,shadow_vert:Eb,shadow_frag:Rb,sprite_vert:Cb,sprite_frag:Pb},Oe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Pi={basic:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:An([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:An([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:An([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:An([Oe.points,Oe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:An([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:An([Oe.common,Oe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:An([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:An([Oe.sprite,Oe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:An([Oe.common,Oe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:An([Oe.lights,Oe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Pi.physical={uniforms:An([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var el={r:0,b:0,g:0},Ib=new ot,cp=new lt;cp.set(-1,0,0,0,1,0,0,0,1);function Lb(i,e,t,n,s,r){let a=new Ge(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let _=y.backgroundBlurriness>0;S=e.get(S,_)}return S}function g(y){let S=!1,_=f(y);_===null?p(a,o):_&&_.isColor&&(p(_,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,S){let _=f(S);_&&_.isCubeTexture?(l===void 0&&(l=new tn(new Or(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Zs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ib.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cp),l.material.toneMapped=bt.getTransfer(_.colorSpace)!==Lt,(u!==_||d!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new tn(new Fa(2,2),new pn({name:"BackgroundMaterial",uniforms:Zs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=bt.getTransfer(_.colorSpace)!==Lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(el,ku(i)),t.buffers.color.setClear(el.r,el.g,el.b,S,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:v,dispose:m}}function Db(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(D,N,H,R,V){let z=!1,U=d(D,R,H,N);r!==U&&(r=U,l(r.object)),z=f(D,R,H,V),z&&g(D,R,H,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(D,N,H,R),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function d(D,N,H,R){let V=R.wireframe===!0,z=n[N.id];z===void 0&&(z={},n[N.id]=z);let U=D.isInstancedMesh===!0?D.id:0,oe=z[U];oe===void 0&&(oe={},z[U]=oe);let $=oe[H.id];$===void 0&&($={},oe[H.id]=$);let ie=$[V];return ie===void 0&&(ie=h(c()),$[V]=ie),ie}function h(D){let N=[],H=[],R=[];for(let V=0;V<t;V++)N[V]=0,H[V]=0,R[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:R,object:D,attributes:{},index:null}}function f(D,N,H,R){let V=r.attributes,z=N.attributes,U=0,oe=H.getAttributes();for(let $ in oe)if(oe[$].location>=0){let le=V[$],Ee=z[$];if(Ee===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Ee=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Ee=D.instanceColor)),le===void 0||le.attribute!==Ee||Ee&&le.data!==Ee.data)return!0;U++}return r.attributesNum!==U||r.index!==R}function g(D,N,H,R){let V={},z=N.attributes,U=0,oe=H.getAttributes();for(let $ in oe)if(oe[$].location>=0){let le=z[$];le===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(le=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(le=D.instanceColor));let Ee={};Ee.attribute=le,le&&le.data&&(Ee.data=le.data),V[$]=Ee,U++}r.attributes=V,r.attributesNum=U,r.index=R}function v(){let D=r.newAttributes;for(let N=0,H=D.length;N<H;N++)D[N]=0}function p(D){m(D,0)}function m(D,N){let H=r.newAttributes,R=r.enabledAttributes,V=r.attributeDivisors;H[D]=1,R[D]===0&&(i.enableVertexAttribArray(D),R[D]=1),V[D]!==N&&(i.vertexAttribDivisor(D,N),V[D]=N)}function y(){let D=r.newAttributes,N=r.enabledAttributes;for(let H=0,R=N.length;H<R;H++)N[H]!==D[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function S(D,N,H,R,V,z,U){U===!0?i.vertexAttribIPointer(D,N,H,V,z):i.vertexAttribPointer(D,N,H,R,V,z)}function _(D,N,H,R){v();let V=R.attributes,z=H.getAttributes(),U=N.defaultAttributeValues;for(let oe in z){let $=z[oe];if($.location>=0){let ie=V[oe];if(ie===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor)),ie!==void 0){let le=ie.normalized,Ee=ie.itemSize,me=e.get(ie);if(me===void 0)continue;let W=me.buffer,ce=me.type,de=me.bytesPerElement,be=ce===i.INT||ce===i.UNSIGNED_INT||ie.gpuType===dc;if(ie.isInterleavedBufferAttribute){let k=ie.data,re=k.isInterleavedBuffer===!0?k.stride:k.itemSize,fe=ie.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let Me=0;Me<$.locationSize;Me++)m($.location+Me,k.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Me=0;Me<$.locationSize;Me++)p($.location+Me);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Me=0;Me<$.locationSize;Me++)S($.location+Me,Ee/$.locationSize,ce,le,re*de,(fe+Ee/$.locationSize*Me)*de,be)}else{if(ie.isInstancedBufferAttribute){for(let k=0;k<$.locationSize;k++)m($.location+k,ie.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let k=0;k<$.locationSize;k++)p($.location+k);i.bindBuffer(i.ARRAY_BUFFER,W);for(let k=0;k<$.locationSize;k++)S($.location+k,Ee/$.locationSize,ce,le,Ee*de,Ee/$.locationSize*k*de,be)}}else if(U!==void 0){let le=U[oe];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv($.location,le);break;case 3:i.vertexAttrib3fv($.location,le);break;case 4:i.vertexAttrib4fv($.location,le);break;default:i.vertexAttrib1fv($.location,le)}}}}y()}function w(){I();for(let D in n){let N=n[D];for(let H in N){let R=N[H];for(let V in R){let z=R[V];for(let U in z)u(z[U].object),delete z[U];delete R[V]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let H in N){let R=N[H];for(let V in R){let z=R[V];for(let U in z)u(z[U].object),delete z[U];delete R[V]}}delete n[D.id]}function b(D){for(let N in n){let H=n[N];for(let R in H){let V=H[R];if(V[D.id]===void 0)continue;let z=V[D.id];for(let U in z)u(z[U].object),delete z[U];delete V[D.id]}}}function A(D){for(let N in n){let H=n[N],R=D.isInstancedMesh===!0?D.id:0,V=H[R];if(V!==void 0){for(let z in V){let U=V[z];for(let oe in U)u(U[oe].object),delete U[oe];delete V[z]}delete H[R],Object.keys(H).length===0&&delete n[N]}}}function I(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:A,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Nb(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==ti&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let A=b===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Bn&&b!==Kn&&!A&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ye("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:w,samples:M}}function Ob(i){let e=this,t=null,n=0,s=!1,r=!1,a=new di,o=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let y=r?0:n,S=y*4,_=m.clippingState||null;c.value=_,_=u(g,h,S,f);for(let w=0;w!==S;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=f+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,_=f;S!==v;++S,_+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var eo=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new La(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
      `},s=new Or(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:qs});r.uniforms.tEquirect.value=t;let a=new tn(s,r),o=t.minFilter;return t.minFilter===kn&&(t.minFilter=Bt),new Br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},zf=256,Ub=3,kb=20,lp=256,up=16,Bb=3,zb=new B,Gb=new Ge,nl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new tn(new Or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=zb}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Gb));let p=new Br(n,s,u);return p.position.copy(o),p.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zf,Fu(e))}_fromTexture(e,t){e.mapping===Ks||e.mapping===Vr?this._setSize(e.image.length===0?zf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gf(e,!1,!1),n=Math.log2(e)-Ub;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ks||e.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vb(),this._integrationMaterial=Hb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/up);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Bb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Gf(i,e,t){return new eo(i,{minFilter:kn,generateMipmaps:e,type:gi,colorSpace:Cn,depthBuffer:t})}function to(i,e,t){return new pn({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:xn,blending:qs,depthTest:!1,depthWrite:!1})}function Vb(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

    #define GGX_SAMPLES ${lp}u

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
  `)}function Hb(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
  `)}function Wb(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

    #define SAMPLES ${kb}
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
  `)}function Vf(){return to("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
  `)}function Hf(){return to("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

    varying vec3 vWorldDirection;

    uniform samplerCube envMap;
    uniform float flipEnvMap;

    void main() {

      gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

    }
  `)}function qb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Hr||f===uc)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new eo(g.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Hr||f===uc,v=f===Ks||f===Vr;if(g||v){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new nl(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let y=h.image;return g&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new nl(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===Hr?h.mapping=Ks:f===uc&&(h.mapping=Vr),h}function c(h){let f=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Xb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function jb(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function d(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=v!==null?v.array.length:p.array.length/3-1,S=p.count>=65535?Ra:Ea,_=new S(Math.ceil(y/3)*6,1),w=_.array;if(v!==null){let b=v.array;m=v.version;for(let A=0,I=0;A<y;A+=3){let P=b[A+0],D=b[A+1],N=b[A+2];w[I++]=P,w[I++]=D,w[I++]=D,w[I++]=N,w[I++]=N,w[I++]=P}}else{m=p.version;for(let b=0,A=0;b<y;b+=3){let I=b+0,P=b+1,D=b+2;w[A++]=I,w[A++]=P,w[A++]=P,w[A++]=D,w[A++]=D,w[A++]=I}}_.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,_)}function h(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function Kb(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Yb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Jb(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let I=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=o.attributes.position.count*S,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*w*4*d),b=new wa(M,_,w,d);b.type=Kn,b.needsUpdate=!0;let A=S*4;for(let P=0;P<d;P++){let D=p[P],N=m[P],H=y[P],R=_*w*4*P;for(let V=0;V<D.count;V++){let z=V*A;f===!0&&(s.fromBufferAttribute(D,V),M[R+z+0]=s.x,M[R+z+1]=s.y,M[R+z+2]=s.z,M[R+z+3]=0),g===!0&&(s.fromBufferAttribute(N,V),M[R+z+4]=s.x,M[R+z+5]=s.y,M[R+z+6]=s.z,M[R+z+7]=0),v===!0&&(s.fromBufferAttribute(H,V),M[R+z+8]=s.x,M[R+z+9]=s.y,M[R+z+10]=s.z,M[R+z+11]=H.itemSize===4?s.w:1)}}h={count:d,texture:b,size:new pt(_,w)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Zb(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var $b={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function Qb(i,e,t,n,s,r){let a=new jn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Vt;u.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Et([0,2,0,0,2,0],2));let d=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
      }`,depthTest:!1,depthWrite:!1}),h=new tn(u,d),f=new Gs(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,y=null,S=[],_=!1;this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),c!==null&&c.setSize(w,M);for(let b=0;b<S.length;b++){let A=S[b];A.setSize&&A.setSize(w,M)}},this.setEffects=function(w){S=w,_=S.length>0&&S[0].isRenderPass===!0;let M=a.width,b=a.height;S.length>0&&o===null&&(o=new jn(M,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}),c=new jn(M,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(I=>I.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&l===null&&(l=new Xi(M,b),r===!0&&(l.format=Qi,l.type=Js)),a.dispose(),a.depthTexture=A?l:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let I=0;I<S.length;I++){let P=S[I];P.setSize&&P.setSize(M,b),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(w,M){if(p||w.toneMapping===Ei&&S.length===0)return!1;if(y=M,M!==null){let b=M.width,A=M.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return _===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Ei,!0},this.hasRenderPass=function(){return _},this.end=function(w,M){w.toneMapping=m,p=!0;let b=a,A=o;for(let I=0;I<S.length;I++){let P=S[I];P.enabled!==!1&&(P.render(w,A,b,M),P.needsSwap!==!1&&(b=A,A=A===o?c:o))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,d.defines={},bt.getTransfer(g)===Lt&&(d.defines.SRGB_TRANSFER="");let I=$b[v];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,w.setRenderTarget(y),w.render(h,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var hp=new cn,dp=new Xi(1,1),fp=new Da(1),pp=new wa,mp=new Ko,gp=new La,Wf=[],qf=[],Xf=new Float32Array(16),jf=new Float32Array(9),Kf=new Float32Array(4);function Kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),un(t,n)}}function rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;jf.set(n),i.uniformMatrix3fv(this.addr,!1,jf),un(t,n)}}function ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),un(t,n)}}function ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function rl(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(dp):r=hp,t.setTexture2D(e||r,s)}function gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mp,s)}function bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(fp):r=gp,t.setTextureCube(e||r,s)}function xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pp,s)}function _x(i){switch(i){case 5126:return ex;case 35664:return tx;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return ux;case 5125:return hx;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return xx}}function vx(i,e){i.uniform1fv(this.addr,e)}function yx(i,e){let t=Kr(e,this.size,2);i.uniform2fv(this.addr,t)}function Sx(i,e){let t=Kr(e,this.size,3);i.uniform3fv(this.addr,t)}function Mx(i,e){let t=Kr(e,this.size,4);i.uniform4fv(this.addr,t)}function wx(i,e){let t=Kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ax(i,e){let t=Kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tx(i,e){let t=Kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ex(i,e){i.uniform1iv(this.addr,e)}function Rx(i,e){i.uniform2iv(this.addr,e)}function Cx(i,e){i.uniform3iv(this.addr,e)}function Px(i,e){i.uniform4iv(this.addr,e)}function Ix(i,e){i.uniform1uiv(this.addr,e)}function Lx(i,e){i.uniform2uiv(this.addr,e)}function Dx(i,e){i.uniform3uiv(this.addr,e)}function Nx(i,e){i.uniform4uiv(this.addr,e)}function Fx(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rl(dp):a=hp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ox(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mp,r[a])}function Ux(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rl(fp):a=gp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function kx(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pp,r[a])}function Bx(i){switch(i){case 5126:return vx;case 35664:return yx;case 35665:return Sx;case 35666:return Mx;case 35674:return wx;case 35675:return Ax;case 35676:return Tx;case 5124:case 35670:return Ex;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Ix;case 36294:return Lx;case 36295:return Dx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return kx}}var Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_x(t.type)}},qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bx(t.type)}},Xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function Yf(i,e){i.seq.push(e),i.map[e.id]=e}function zx(i,e,t){let n=i.name,s=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),a=Vu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Yf(t,l===void 0?new Wu(o,i,e):new qu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Xu(o),Yf(t,d)),t=d}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);zx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Jf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gx=37297,Vx=0;function Hx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zf=new lt;function Wx(i){bt._getMatrix(Zf,bt.workingColorSpace,i);let e=`mat3( ${Zf.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $f(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hx(i.getShaderSource(e),o)}else return r}function qx(i,e){let t=Wx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xx={[mu]:"Linear",[gu]:"Reinhard",[bu]:"Cineon",[Wa]:"ACESFilmic",[_u]:"AgX",[vu]:"Neutral",[xu]:"Custom"};function jx(i,e){let t=Xx[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new B;function Kx(){bt.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function Jx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qa(i){return i!==""}function Qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $x=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace($x,Qx)}function Qx(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ju(t)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(e_,t_)}function t_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function np(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var n_={[Ha]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function i_(i){return n_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s_={[Vr]:"ENVMAP_MODE_REFRACTION"};function r_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":s_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a_={[pu]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[_f]:"ENVMAP_BLENDING_ADD"};function o_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a_[i.combine]||"ENVMAP_BLENDING_NONE"}function c_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=i_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=r_(t),d=o_(t),h=Yx(t),f=Jx(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qa).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qa).join(`
`),p.length>0&&(p+=`
`)):(v=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),p=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?mt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),a=ju(a),a=Qf(a,t),a=ep(a,t),o=ju(o),o=Qf(o,t),o=ep(o,t),a=tp(a),o=tp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+v+a,S=m+p+o,_=Jf(s,s.VERTEX_SHADER,y),w=Jf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,_),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(w)||"",R=D.trim(),V=N.trim(),z=H.trim(),U=!0,oe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,w);else{let $=$f(s,_,"vertex"),ie=$f(s,w,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+$+`
`+ie)}else R!==""?Ye("WebGLProgram: Program Info Log:",R):(V===""||z==="")&&(oe=!1);oe&&(P.diagnostics={runnable:U,programLog:R,vertexShader:{log:V,prefix:v},fragmentShader:{log:z,prefix:p}})}s.deleteShader(_),s.deleteShader(w),b=new jr(s,g),A=Zx(s,g)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Gx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}var l_=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yu(e),t.set(e,n)),n}},Yu=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function u_(i){return i===gs||i===Ya||i===Ja}function h_(i,e,t,n,s,r){let a=new Pr,o=new Ku,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,A,I,P,D,N){let H=P.fog,R=D.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,U=e.get(b.envMap||V,z),oe=h[b.type],$=n.precision;b.precision!==null&&($=n.getMaxPrecision(b.precision),$!==b.precision&&Ye("WebGLProgram.getParameters:",b.precision,"not supported, using",$,"instead."));let ie=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,le=ie!==void 0?ie.length:0,Ee=0;R.morphAttributes.position!==void 0&&(Ee=1),R.morphAttributes.normal!==void 0&&(Ee=2),R.morphAttributes.color!==void 0&&(Ee=3);let me,W,ce,de;if(oe){let Pe=Pi[oe];me=Pe.vertexShader,W=Pe.fragmentShader}else{me=b.vertexShader,W=b.fragmentShader;let Pe=o.getVertexShaderStage(b),Ve=o.getFragmentShaderStage(b);o.update(b,Pe,Ve),ce=Pe.id,de=Ve.id}let be=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),re=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,Me=!!b.map,Xe=!!b.matcap,Ke=!!U,J=Ke&&U.isPMREMTexture===!0,_e=!!b.aoMap,ye=!!b.lightMap,He=!!b.bumpMap&&b.wireframe===!1,ke=!!b.normalMap,ut=!!b.displacementMap,je=!!b.emissiveMap,st=!!b.metalnessMap,ct=!!b.roughnessMap,tt=b.anisotropy>0,F=b.clearcoat>0,wt=b.diffuseRoughness>0,Mt=b.dispersion>0,ft=b.retroreflectivity>0,Se=b.iridescence>0,Xt=b.sheen>0,Je=b.transmission>0,nt=tt&&!!b.anisotropyMap,C=F&&!!b.clearcoatMap,T=F&&!!b.clearcoatNormalMap,X=F&&!!b.clearcoatRoughnessMap,xe=wt&&!!b.diffuseRoughnessMap,ae=Se&&!!b.iridescenceMap,he=Se&&!!b.iridescenceThicknessMap,we=Xt&&!!b.sheenColorMap,ee=Xt&&!!b.sheenRoughnessMap,se=!!b.specularMap,Te=!!b.specularColorMap,x=!!b.specularIntensityMap,j=Je&&!!b.transmissionMap,G=Je&&!!b.thicknessMap,q=!!b.gradientMap,ne=!!b.alphaMap,ge=b.alphaTest>0,Ae=!!b.alphaHash,$e=!!b.extensions,ue=Ei;b.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ue=J?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,it={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:me,fragmentShader:W,defines:b.defines,customVertexShaderID:ce,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:$,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:re,instancingColor:re&&D.instanceColor!==null,instancingMorph:re&&D.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Me,matcap:Xe,envMap:Ke,envMapMode:Ke&&U.mapping,envMapPMREM:J,envMapMaxLod:J?Ue.length-1:null,envMapSize:J?Ue[0].width:null,aoMap:_e,lightMap:ye,bumpMap:He,normalMap:ke,displacementMap:ut,emissiveMap:je,normalMapObjectSpace:ke&&b.normalMapType===Af,normalMapTangentSpace:ke&&b.normalMapType===Zc,packedNormalMap:ke&&b.normalMapType===Zc&&u_(b.normalMap.format),metalnessMap:st,roughnessMap:ct,anisotropy:tt,anisotropyMap:nt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:wt,diffuseRoughnessMap:xe,dispersion:Mt,retroreflection:ft,iridescence:Se,iridescenceMap:ae,iridescenceThicknessMap:he,sheen:Xt,sheenColorMap:we,sheenRoughnessMap:ee,specularMap:se,specularColorMap:Te,specularIntensityMap:x,transmission:Je,transmissionMap:j,thicknessMap:G,gradientMap:q,opaque:b.transparent===!1&&b.blending===Gr&&b.alphaToCoverage===!1,alphaMap:ne,alphaTest:ge,alphaHash:Ae,combine:b.combine,mapUv:Me&&f(b.map.channel),aoMapUv:_e&&f(b.aoMap.channel),lightMapUv:ye&&f(b.lightMap.channel),bumpMapUv:He&&f(b.bumpMap.channel),normalMapUv:ke&&f(b.normalMap.channel),displacementMapUv:ut&&f(b.displacementMap.channel),emissiveMapUv:je&&f(b.emissiveMap.channel),metalnessMapUv:st&&f(b.metalnessMap.channel),roughnessMapUv:ct&&f(b.roughnessMap.channel),anisotropyMapUv:nt&&f(b.anisotropyMap.channel),clearcoatMapUv:C&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(b.sheenRoughnessMap.channel),specularMapUv:se&&f(b.specularMap.channel),specularColorMapUv:Te&&f(b.specularColorMap.channel),specularIntensityMapUv:x&&f(b.specularIntensityMap.channel),transmissionMapUv:j&&f(b.transmissionMap.channel),thicknessMapUv:G&&f(b.thicknessMap.channel),alphaMapUv:ne&&f(b.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ke||tt),vertexNormals:!!R.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(Me||ne),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||R.attributes.normal===void 0&&ke===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ee,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:N.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Me&&b.map.isVideoTexture===!0&&bt.getTransfer(b.map.colorSpace)===Lt,decodeVideoTextureEmissive:je&&b.emissiveMap.isVideoTexture===!0&&bt.getTransfer(b.emissiveMap.colorSpace)===Lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Zt,flipSided:b.side===xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$e&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&b.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function v(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)A.push(I),A.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(p(A,b),m(A,b),A.push(i.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function p(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapPMREM),b.push(A.envMapMaxLod),b.push(A.envMapSize),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.diffuseRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.numSunLights),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numSunLightShadows),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.numLightProbeGrids),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function m(b,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function y(b){let A=h[b.type],I;if(A){let P=Pi[A];I=Uf.clone(P.uniforms)}else I=b.uniforms;return I}function S(b,A){let I=u.get(A);return I!==void 0?++I.usedTimes:(I=new c_(i,A,b,s),l.push(I),u.set(A,I)),I}function _(b){if(--b.usedTimes===0){let A=l.indexOf(b);l[A]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:w,programs:l,dispose:M}}function d_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,v,p,m){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},i[e]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=g,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=p,y.group=m),e++,y}function c(h,f,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);let S=o(h,f,g,v,p,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(h,f,g,v,p,m){let y=o(h,f,g,v,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,f){t.length>1&&t.sort(h||f_),n.length>1&&n.sort(f||ip),s.length>1&&s.sort(f||ip)}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function p_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sp,i.set(n,[a])):s>=r.length?(a=new sp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function m_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ge};break;case"SpotLight":t={position:new B,direction:new B,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function g_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b_=0;function x_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function __(i){let e=new m_,t=g_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new ot,a=new ot;function o(l){let u=0,d=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,S=0,_=0,w=0,M=0,b=0,A=0,I=0,P=0;l.sort(x_);for(let N=0,H=l.length;N<H;N++){let R=l[N],V=R.color,z=R.intensity,U=R.distance,oe=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===gs?oe=R.shadow.map.texture:oe=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=V.r*z,d+=V.g*z,h+=V.b*z;else if(R.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(R.sh.coefficients[$],z);P++}else if(R.isSunLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,le=t.get(R);le.shadowIntensity=ie.intensity,le.shadowBias=ie.bias,le.shadowNormalBias=ie.normalBias,le.shadowRadius=ie.radius,le.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[g]=le,n.sunShadowMap[g]=oe;let Ee=ie.getViewportCount();for(let me=0;me<Ee;me++)n.sunShadowMatrix[v+me]=ie.getMatrix(me),n.sunShadowCascade[v+me]=ie._cascadeData[me];v+=Ee,g++}n.sun[f]=$,f++}else if(R.isDirectionalLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,le=t.get(R);le.shadowIntensity=ie.intensity,le.shadowBias=ie.bias,le.shadowNormalBias=ie.normalBias,le.shadowRadius=ie.radius,le.shadowMapSize=ie.mapSize,n.directionalShadow[p]=le,n.directionalShadowMap[p]=oe,n.directionalShadowMatrix[p]=R.shadow.matrix,w++}n.directional[p]=$,p++}else if(R.isSpotLight){let $=e.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(V).multiplyScalar(z),$.distance=U,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,n.spot[y]=$;let ie=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,ie.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[y]=ie.matrix,R.castShadow){let le=t.get(R);le.shadowIntensity=ie.intensity,le.shadowBias=ie.bias,le.shadowNormalBias=ie.normalBias,le.shadowRadius=ie.radius,le.shadowMapSize=ie.mapSize,n.spotShadow[y]=le,n.spotShadowMap[y]=oe,b++}y++}else if(R.isRectAreaLight){let $=e.get(R);$.color.copy(V).multiplyScalar(z),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=$,S++}else if(R.isPointLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),$.distance=R.distance,$.decay=R.decay,R.castShadow){let ie=R.shadow,le=t.get(R);le.shadowIntensity=ie.intensity,le.shadowBias=ie.bias,le.shadowNormalBias=ie.normalBias,le.shadowRadius=ie.radius,le.shadowMapSize=ie.mapSize,le.shadowCameraNear=ie.camera.near,le.shadowCameraFar=ie.camera.far,n.pointShadow[m]=le,n.pointShadowMap[m]=oe,n.pointShadowMatrix[m]=R.shadow.matrix,M++}n.point[m]=$,m++}else if(R.isHemisphereLight){let $=e.get(R);$.skyColor.copy(R.color).multiplyScalar(z),$.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[_]=$,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==y||D.rectAreaLength!==S||D.hemiLength!==_||D.numSunShadows!==g||D.numDirectionalShadows!==w||D.numPointShadows!==M||D.numSpotShadows!==b||D.numSpotMaps!==A||D.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=S,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+A-I,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=y,D.rectAreaLength=S,D.hemiLength=_,D.numSunShadows=g,D.numDirectionalShadows=w,D.numPointShadows=M,D.numSpotShadows=b,D.numSpotMaps=A,D.numLightProbes=P,n.version=b_++)}function c(l,u){let d=0,h=0,f=0,g=0,v=0,p=0,m=u.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let _=l[y];if(_.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(_.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function rp(i){let e=new __(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function v_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rp(i),e.set(s,[o])):r>=a.length?(o=new rp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var y_=`void main() {
  gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`,M_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],w_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ap=new ot,$a=new B,Hu=new B;function A_(i,e,t){let n=new Mi,s=new pt,r=new pt,a=new Nt,o=new Qo,c=new ec,l={},u=t.maxTextureSize,d={[ei]:xn,[xn]:ei,[Zt]:Zt},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:y_,fragmentShader:S_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tn(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let m=this.type;this.render=function(M,b,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===$d&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(qs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=m!==this.type;H&&b.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(V=>V.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,V=M.length;R<V;R++){let z=M[R],U=z.shadow;if(U===void 0){Ye("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let oe=U.getFrameExtents();s.multiply(oe),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,U.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=$,U.map===null||H===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===zr){if(z.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new jn(s.x,s.y,{format:gs,type:gi,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new Xi(s.x,s.y,Kn),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=Hi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=en,U.map.depthTexture.magFilter=en}else z.isPointLight?(U.map=new eo(s.x),U.map.depthTexture=new Da(s.x,mi)):(U.map=new jn(s.x,s.y),U.map.depthTexture=new Xi(s.x,s.y,mi)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=Hi,this.type===Ha?(U.map.depthTexture.compareFunction=$?Pu:Cu,U.map.depthTexture.minFilter=Bt,U.map.depthTexture.magFilter=Bt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=en,U.map.depthTexture.magFilter=en);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let ie=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();z.isPointLight!==!0&&U.updateMatrices(z,A);let le=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:A.layers;for(let Ee=0;Ee<ie;Ee++){let me=U.getCamera(Ee);if(z.isPointLight){let W=U.camera,ce=U.matrix,de=z.distance||W.far;de!==W.far&&(W.far=de,W.updateProjectionMatrix()),$a.setFromMatrixPosition(z.matrixWorld),W.position.copy($a),Hu.copy(W.position),Hu.add(M_[Ee]),W.up.copy(w_[Ee]),W.lookAt(Hu),W.updateMatrixWorld(),ce.makeTranslation(-$a.x,-$a.y,-$a.z),ap.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ap,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(U.map),i.clear());let W=U.getViewport(Ee);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),N.viewport(a)}n=U.getFrustum(Ee),_(b,A,me,z,le,this.type)}U.isPointLightShadow!==!0&&this.type===zr&&y(U,A),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,P,D)};function y(M,b){let A=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new jn(s.x,s.y,{format:gs,type:gi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,A,h,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,A,f,v,null)}function S(M,b,A,I){let P=null,D=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)P=D;else if(P=A.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=P.uuid,H=b.uuid,R=l[N];R===void 0&&(R={},l[N]=R);let V=R[H];V===void 0&&(V=P.clone(),R[H]=V,b.addEventListener("dispose",w)),P=V}if(P.visible=b.visible,P.wireframe=b.wireframe,I===zr?P.side=b.shadowSide!==null?b.shadowSide:b.side:P.side=b.shadowSide!==null?b.shadowSide:d[b.side],P.alphaMap=b.alphaMap,P.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,P.map=b.map,P.clipShadows=b.clipShadows,P.clippingPlanes=b.clippingPlanes,P.clipIntersection=b.clipIntersection,P.displacementMap=b.displacementMap,P.displacementScale=b.displacementScale,P.displacementBias=b.displacementBias,P.wireframeLinewidth=b.wireframeLinewidth,P.linewidth=b.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=A}return P}function _(M,b,A,I,P,D){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===zr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let R=e.update(M),V=M.material;if(Array.isArray(V)){let z=R.groups;for(let U=0,oe=z.length;U<oe;U++){let $=z[U],ie=V[$.materialIndex];if(ie&&ie.visible){let le=S(M,ie,I,D);M.onBeforeShadow(i,M,b,A,R,le,$),i.renderBufferDirect(A,null,R,le,M,$),M.onAfterShadow(i,M,b,A,R,le,$)}}}else if(V.visible){let z=S(M,V,I,D);M.onBeforeShadow(i,M,b,A,R,z,null),i.renderBufferDirect(A,null,R,z,M,null),M.onAfterShadow(i,M,b,A,R,z,null)}}let H=M.children;for(let R=0,V=H.length;R<V;R++)_(H[R],b,A,I,P,D)}function w(M){M.target.removeEventListener("dispose",w);for(let A in l){let I=l[A],P=M.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function T_(i,e){function t(){let x=!1,j=new Nt,G=null,q=new Nt(0,0,0,0);return{setMask:function(ne){G!==ne&&!x&&(i.colorMask(ne,ne,ne,ne),G=ne)},setLocked:function(ne){x=ne},setClear:function(ne,ge,Ae,$e,ue){ue===!0&&(ne*=$e,ge*=$e,Ae*=$e),j.set(ne,ge,Ae,$e),q.equals(j)===!1&&(i.clearColor(ne,ge,Ae,$e),q.copy(j))},reset:function(){x=!1,G=null,q.set(-1,0,0,0)}}}function n(){let x=!1,j=!1,G=null,q=null,ne=null;return{setReversed:function(ge){if(j!==ge){let Ae=e.get("EXT_clip_control");ge?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),j=ge;let $e=ne;ne=null,this.setClear($e)}},getReversed:function(){return j},setTest:function(ge){ge?k(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(ge){G!==ge&&!x&&(i.depthMask(ge),G=ge)},setFunc:function(ge){if(j&&(ge=Ff[ge]),q!==ge){switch(ge){case Bo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=ge}},setLocked:function(ge){x=ge},setClear:function(ge){ne!==ge&&(ne=ge,j&&(ge=1-ge),i.clearDepth(ge))},reset:function(){x=!1,G=null,q=null,ne=null,j=!1}}}function s(){let x=!1,j=null,G=null,q=null,ne=null,ge=null,Ae=null,$e=null,ue=null;return{setTest:function(Ue){x||(Ue?k(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(Ue){j!==Ue&&!x&&(i.stencilMask(Ue),j=Ue)},setFunc:function(Ue,it,Pe){(G!==Ue||q!==it||ne!==Pe)&&(i.stencilFunc(Ue,it,Pe),G=Ue,q=it,ne=Pe)},setOp:function(Ue,it,Pe){(ge!==Ue||Ae!==it||$e!==Pe)&&(i.stencilOp(Ue,it,Pe),ge=Ue,Ae=it,$e=Pe)},setLocked:function(Ue){x=Ue},setClear:function(Ue){ue!==Ue&&(i.clearStencil(Ue),ue=Ue)},reset:function(){x=!1,j=null,G=null,q=null,ne=null,ge=null,Ae=null,$e=null,ue=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,S=null,_=null,w=null,M=null,b=null,A=new Ge(0,0,0),I=0,P=!1,D=null,N=null,H=null,R=null,V=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,oe=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),U=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),U=oe>=2);let ie=null,le={},Ee=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),W=new Nt().fromArray(Ee),ce=new Nt().fromArray(me);function de(x,j,G,q){let ne=new Uint8Array(4),ge=i.createTexture();i.bindTexture(x,ge),i.texParameteri(x,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(x,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<G;Ae++)x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(j+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return ge}let be={};be[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(i.DEPTH_TEST),a.setFunc(wr),He(!1),ke(lu),k(i.CULL_FACE),_e(qs);function k(x){u[x]!==!0&&(i.enable(x),u[x]=!0)}function re(x){u[x]!==!1&&(i.disable(x),u[x]=!1)}function fe(x,j){return h[x]!==j?(i.bindFramebuffer(x,j),h[x]=j,x===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=j),x===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Me(x,j){let G=g,q=!1;if(x){G=f.get(j),G===void 0&&(G=[],f.set(j,G));let ne=x.textures;if(G.length!==ne.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ae=ne.length;ge<Ae;ge++)G[ge]=i.COLOR_ATTACHMENT0+ge;G.length=ne.length,q=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,q=!0);q&&i.drawBuffers(G)}function Xe(x){return v!==x?(i.useProgram(x),v=x,!0):!1}let Ke={[js]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};Ke[nf]=i.MIN,Ke[sf]=i.MAX;let J={[rf]:i.ZERO,[af]:i.ONE,[of]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[fu]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[pf]:i.CONSTANT_COLOR,[mf]:i.ONE_MINUS_CONSTANT_COLOR,[gf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(x,j,G,q,ne,ge,Ae,$e,ue,Ue){if(x===qs){p===!0&&(re(i.BLEND),p=!1);return}if(p===!1&&(k(i.BLEND),p=!0),x!==Qd){if(x!==m||Ue!==P){if((y!==js||w!==js)&&(i.blendEquation(i.FUNC_ADD),y=js,w=js),Ue)switch(x){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",x);break}else switch(x){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",x);break}S=null,_=null,M=null,b=null,A.set(0,0,0),I=0,m=x,P=Ue}return}ne=ne||j,ge=ge||G,Ae=Ae||q,(j!==y||ne!==w)&&(i.blendEquationSeparate(Ke[j],Ke[ne]),y=j,w=ne),(G!==S||q!==_||ge!==M||Ae!==b)&&(i.blendFuncSeparate(J[G],J[q],J[ge],J[Ae]),S=G,_=q,M=ge,b=Ae),($e.equals(A)===!1||ue!==I)&&(i.blendColor($e.r,$e.g,$e.b,ue),A.copy($e),I=ue),m=x,P=!1}function ye(x,j){x.side===Zt?re(i.CULL_FACE):k(i.CULL_FACE);let G=x.side===xn;j&&(G=!G),He(G),x.blending===Gr&&x.transparent===!1?_e(qs):_e(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),a.setFunc(x.depthFunc),a.setTest(x.depthTest),a.setMask(x.depthWrite),r.setMask(x.colorWrite);let q=x.stencilWrite;o.setTest(q),q&&(o.setMask(x.stencilWriteMask),o.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),o.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),je(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(x){D!==x&&(x?i.frontFace(i.CW):i.frontFace(i.CCW),D=x)}function ke(x){x!==Jd?(k(i.CULL_FACE),x!==N&&(x===lu?i.cullFace(i.BACK):x===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),N=x}function ut(x){x!==H&&(U&&i.lineWidth(x),H=x)}function je(x,j,G){x?(k(i.POLYGON_OFFSET_FILL),(R!==j||V!==G)&&(R=j,V=G,a.getReversed()&&(j=-j,G=-G),i.polygonOffset(j,G))):re(i.POLYGON_OFFSET_FILL)}function st(x){x?k(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function ct(x){x===void 0&&(x=i.TEXTURE0+z-1),ie!==x&&(i.activeTexture(x),ie=x)}function tt(x,j,G){G===void 0&&(ie===null?G=i.TEXTURE0+z-1:G=ie);let q=le[G];q===void 0&&(q={type:void 0,texture:void 0},le[G]=q),(q.type!==x||q.texture!==j)&&(ie!==G&&(i.activeTexture(G),ie=G),i.bindTexture(x,j||be[x]),q.type=x,q.texture=j)}function F(){let x=le[ie];x!==void 0&&x.type!==void 0&&(i.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(x){at("WebGLState:",x)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(x){at("WebGLState:",x)}}function ft(){try{i.texSubImage2D(...arguments)}catch(x){at("WebGLState:",x)}}function Se(){try{i.texSubImage3D(...arguments)}catch(x){at("WebGLState:",x)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(x){at("WebGLState:",x)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(x){at("WebGLState:",x)}}function nt(){try{i.texStorage2D(...arguments)}catch(x){at("WebGLState:",x)}}function C(){try{i.texStorage3D(...arguments)}catch(x){at("WebGLState:",x)}}function T(){try{i.texImage2D(...arguments)}catch(x){at("WebGLState:",x)}}function X(){try{i.texImage3D(...arguments)}catch(x){at("WebGLState:",x)}}function xe(x){return d[x]!==void 0?d[x]:i.getParameter(x)}function ae(x,j){d[x]!==j&&(i.pixelStorei(x,j),d[x]=j)}function he(x){W.equals(x)===!1&&(i.scissor(x.x,x.y,x.z,x.w),W.copy(x))}function we(x){ce.equals(x)===!1&&(i.viewport(x.x,x.y,x.z,x.w),ce.copy(x))}function ee(x,j){let G=l.get(j);G===void 0&&(G=new WeakMap,l.set(j,G));let q=G.get(x);q===void 0&&(q=i.getUniformBlockIndex(j,x.name),i.uniformBlockBinding(j,q,q),G.set(x,q))}function se(x,j,G){let ne=l.get(j).get(x);c[ne]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,ne,G),c[ne]=G)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,le={},h={},c={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,S=null,_=null,w=null,M=null,b=null,A=new Ge(0,0,0),I=0,P=!1,D=null,N=null,H=null,R=null,V=null,W.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:re,bindFramebuffer:fe,drawBuffers:Me,useProgram:Xe,setBlending:_e,setMaterial:ye,setFlipSided:He,setCullFace:ke,setLineWidth:ut,setPolygonOffset:je,setScissorTest:st,activeTexture:ct,bindTexture:tt,unbindTexture:F,compressedTexImage2D:wt,compressedTexImage3D:Mt,texImage2D:T,texImage3D:X,pixelStorei:ae,getParameter:xe,updateUBOMapping:ee,uniformBlockBinding:se,texStorage2D:nt,texStorage3D:C,texSubImage2D:ft,texSubImage3D:Se,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Je,scissor:he,viewport:we,reset:Te}}function E_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return p?new OffscreenCanvas(C,T):Er("canvas")}function y(C,T,X){let xe=1,ae=nt(C);if((ae.width>X||ae.height>X)&&(xe=X/Math.max(ae.width,ae.height)),xe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(xe*ae.width),we=Math.floor(xe*ae.height);h===void 0&&(h=m(he,we));let ee=T?m(he,we):h;return ee.width=he,ee.height=we,ee.getContext("2d").drawImage(C,0,0,he,we),Ye("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+he+"x"+we+")."),ee}else return"data"in C&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function S(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,T,X,xe,ae,he=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let we;xe&&(we=e.get("EXT_texture_norm16"),we||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===i.RED&&(X===i.FLOAT&&(ee=i.R32F),X===i.HALF_FLOAT&&(ee=i.R16F),X===i.UNSIGNED_BYTE&&(ee=i.R8),X===i.UNSIGNED_SHORT&&we&&(ee=we.R16_EXT),X===i.SHORT&&we&&(ee=we.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.R8UI),X===i.UNSIGNED_SHORT&&(ee=i.R16UI),X===i.UNSIGNED_INT&&(ee=i.R32UI),X===i.BYTE&&(ee=i.R8I),X===i.SHORT&&(ee=i.R16I),X===i.INT&&(ee=i.R32I)),T===i.RG&&(X===i.FLOAT&&(ee=i.RG32F),X===i.HALF_FLOAT&&(ee=i.RG16F),X===i.UNSIGNED_BYTE&&(ee=i.RG8),X===i.UNSIGNED_SHORT&&we&&(ee=we.RG16_EXT),X===i.SHORT&&we&&(ee=we.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RG8UI),X===i.UNSIGNED_SHORT&&(ee=i.RG16UI),X===i.UNSIGNED_INT&&(ee=i.RG32UI),X===i.BYTE&&(ee=i.RG8I),X===i.SHORT&&(ee=i.RG16I),X===i.INT&&(ee=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),X===i.UNSIGNED_INT&&(ee=i.RGB32UI),X===i.BYTE&&(ee=i.RGB8I),X===i.SHORT&&(ee=i.RGB16I),X===i.INT&&(ee=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),X===i.UNSIGNED_INT&&(ee=i.RGBA32UI),X===i.BYTE&&(ee=i.RGBA8I),X===i.SHORT&&(ee=i.RGBA16I),X===i.INT&&(ee=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&we&&(ee=we.RGB16_EXT),X===i.SHORT&&we&&(ee=we.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),T===i.RGBA){let se=he?Sa:bt.getTransfer(ae);X===i.FLOAT&&(ee=i.RGBA32F),X===i.HALF_FLOAT&&(ee=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ee=se===Lt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&we&&(ee=we.RGBA16_EXT),X===i.SHORT&&we&&(ee=we.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(C,T){let X;return C?T===null||T===mi||T===Js?X=i.DEPTH24_STENCIL8:T===Kn?X=i.DEPTH32F_STENCIL8:T===qr&&(X=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mi||T===Js?X=i.DEPTH_COMPONENT24:T===Kn?X=i.DEPTH_COMPONENT32F:T===qr&&(X=i.DEPTH_COMPONENT16),X}function A(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==en&&C.minFilter!==Bt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function I(C){let T=new WeakRef(C);n.get(C).__ref=T,g.add(T),v.register(C,T,T)}function P(C){let T=n.get(C).__ref;T!==void 0&&(g.delete(T),v.unregister(T))}function D(C){H(C.target)}function N(C){R(C.target)}function H(C){C.removeEventListener("dispose",D),P(C),z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function R(C){C.removeEventListener("dispose",N),P(C),oe(C)}function V(){for(let C of g){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):H(T))}g.clear(),d.clear()}function z(C){let T=n.get(C);if(T.__webglInit===void 0)return;let X=C.source,xe=f.get(X);if(xe){let ae=xe[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&U(C),Object.keys(xe).length===0&&f.delete(X)}n.remove(C)}function U(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let X=C.source,xe=f.get(X);delete xe[T.__cacheKey],a.memory.textures--}function oe(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&H(X),C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let he=0;he<T.__webglFramebuffer[ae].length;he++)i.deleteFramebuffer(T.__webglFramebuffer[ae][he]);else i.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[ae]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let xe=C.textures;for(let ae=0,he=xe.length;ae<he;ae++){let we=n.get(xe[ae]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(xe[ae])}n.remove(C)}let $=0;function ie(){$=0}function le(){return $}function Ee(C){$=C}function me(){let C=$;return C>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,C}function W(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ce(C,T){let X=n.get(C);if(C.isVideoTexture&&Xt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let xe=C.image;if(xe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(X,C,T);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function de(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ye(X,C,T);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function be(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ye(X,C,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function k(C,T){let X=n.get(C);if(C.version>0&&X.__version!==C.version){He(X,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let re={[yi]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},fe={[en]:i.NEAREST,[hc]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},Me={[Ef]:i.NEVER,[Iu]:i.ALWAYS,[Rf]:i.LESS,[Cu]:i.LEQUAL,[Cf]:i.EQUAL,[Pu]:i.GEQUAL,[Pf]:i.GREATER,[If]:i.NOTEQUAL};function Xe(C,T){if(T.type===Kn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Bt||T.magFilter===Wr||T.magFilter===Ys||T.magFilter===kn||T.minFilter===Bt||T.minFilter===Wr||T.minFilter===Ys||T.minFilter===kn)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,re[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,re[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,re[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,fe[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==Ys&&T.minFilter!==kn||T.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),I(T));let xe=T.source,ae=f.get(xe);ae===void 0&&(ae={},f.set(xe,ae));let he=W(T);if(he!==C.__cacheKey){ae[he]===void 0&&(ae[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ae[he].usedTimes++;let we=ae[C.__cacheKey];we!==void 0&&(ae[C.__cacheKey].usedTimes--,we.usedTimes===0&&U(T)),C.__cacheKey=he,C.__webglTexture=ae[he].texture}return X}function J(C,T,X){return Math.floor(Math.floor(C/X)/T)}function _e(C,T,X,xe){let he=C.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,xe,T.data);else{he.sort((x,j)=>x.start-j.start);let we=0;for(let x=1;x<he.length;x++){let j=he[we],G=he[x],q=j.start+j.count,ne=J(G.start,T.width,4),ge=J(j.start,T.width,4);G.start<=q+1&&ne===ge&&J(G.start+G.count-1,T.width,4)===ne?j.count=Math.max(j.count,G.start+G.count-j.start):(++we,he[we]=G)}he.length=we+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let x=0,j=he.length;x<j;x++){let G=he[x],q=Math.floor(G.start/4),ne=Math.ceil(G.count/4),ge=q%T.width,Ae=Math.floor(q/T.width),$e=ne,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,ge,Ae,$e,ue,X,xe,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function ye(C,T,X){let xe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=i.TEXTURE_3D);let ae=Ke(C,T),he=T.source;t.bindTexture(xe,C.__webglTexture,i.TEXTURE0+X);let we=n.get(he);if(he.version!==we.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ue=bt.getPrimaries(bt.workingColorSpace),Ue=T.colorSpace===es?null:bt.getPrimaries(T.colorSpace),it=T.colorSpace===es||ue===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=y(T.image,!1,s.maxTextureSize);se=Je(T,se);let Te=r.convert(T.format,T.colorSpace),x=r.convert(T.type),j=M(T.internalFormat,Te,x,T.normalized,T.colorSpace,T.isVideoTexture);Xe(xe,T);let G,q=T.mipmaps,ne=T.isVideoTexture!==!0,ge=we.__version===void 0||ae===!0,Ae=he.dataReady,$e=A(T,se);if(T.isDepthTexture)j=b(T.format===Qi,T.type),ge&&(ne?t.texStorage2D(i.TEXTURE_2D,1,j,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,j,se.width,se.height,0,Te,x,null));else if(T.isDataTexture)if(q.length>0){ne&&ge&&t.texStorage2D(i.TEXTURE_2D,$e,j,q[0].width,q[0].height);for(let ue=0,Ue=q.length;ue<Ue;ue++)G=q[ue],ne?Ae&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,G.width,G.height,Te,x,G.data):t.texImage2D(i.TEXTURE_2D,ue,j,G.width,G.height,0,Te,x,G.data);T.generateMipmaps=!1}else ne?(ge&&t.texStorage2D(i.TEXTURE_2D,$e,j,se.width,se.height),Ae&&_e(T,se,Te,x)):t.texImage2D(i.TEXTURE_2D,0,j,se.width,se.height,0,Te,x,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ne&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,j,q[0].width,q[0].height,se.depth);for(let ue=0,Ue=q.length;ue<Ue;ue++)if(G=q[ue],T.format!==ti)if(Te!==null)if(ne){if(Ae)if(T.layerUpdates.size>0){let it=Gu(G.width,G.height,T.format,T.type);for(let Pe of T.layerUpdates){let Ve=G.data.subarray(Pe*it/G.data.BYTES_PER_ELEMENT,(Pe+1)*it/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Pe,G.width,G.height,1,Te,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,G.width,G.height,se.depth,Te,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,j,G.width,G.height,se.depth,0,G.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,G.width,G.height,se.depth,Te,x,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,j,G.width,G.height,se.depth,0,Te,x,G.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ne&&ge&&t.texStorage2D(i.TEXTURE_2D,$e,j,q[0].width,q[0].height);for(let ue=0,Ue=q.length;ue<Ue;ue++)G=q[ue],T.format!==ti?Te!==null?ne?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,G.width,G.height,Te,G.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,j,G.width,G.height,0,G.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Ae&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,G.width,G.height,Te,x,G.data):t.texImage2D(i.TEXTURE_2D,ue,j,G.width,G.height,0,Te,x,G.data)}else if(T.isDataArrayTexture)if(ne){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,j,se.width,se.height,se.depth),Ae)if(T.layerUpdates.size>0){let ue=Gu(se.width,se.height,T.format,T.type);for(let Ue of T.layerUpdates){let it=se.data.subarray(Ue*ue/se.data.BYTES_PER_ELEMENT,(Ue+1)*ue/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,se.width,se.height,1,Te,x,it)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Te,x,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,j,se.width,se.height,se.depth,0,Te,x,se.data);else if(T.isData3DTexture)ne?(ge&&t.texStorage3D(i.TEXTURE_3D,$e,j,se.width,se.height,se.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Te,x,se.data)):t.texImage3D(i.TEXTURE_3D,0,j,se.width,se.height,se.depth,0,Te,x,se.data);else if(T.isFramebufferTexture){if(ge)if(ne)t.texStorage2D(i.TEXTURE_2D,$e,j,se.width,se.height);else{let ue=se.width,Ue=se.height;for(let it=0;it<$e;it++)t.texImage2D(i.TEXTURE_2D,it,j,ue,Ue,0,Te,x,null),ue>>=1,Ue>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),se.parentNode!==ue){ue.appendChild(se),d.add(T),ue.onpaint=Ue=>{let it=Ue.changedElements;for(let Pe of d)it.includes(Pe.image)&&(Pe.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let it=i.RGBA,Pe=i.RGBA,Ve=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,Pe,Ve,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(q.length>0){if(ne&&ge){let ue=nt(q[0]);t.texStorage2D(i.TEXTURE_2D,$e,j,ue.width,ue.height)}for(let ue=0,Ue=q.length;ue<Ue;ue++)G=q[ue],ne?Ae&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Te,x,G):t.texImage2D(i.TEXTURE_2D,ue,j,Te,x,G);T.generateMipmaps=!1}else if(ne){if(ge){let ue=nt(se);t.texStorage2D(i.TEXTURE_2D,$e,j,ue.width,ue.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,x,se)}else t.texImage2D(i.TEXTURE_2D,0,j,Te,x,se);S(T)&&T.mipmapsAutoUpdate===!0&&_(xe),we.__version=he.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function He(C,T,X){if(T.image.length!==6)return;let xe=Ke(C,T),ae=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let he=n.get(ae);if(ae.version!==he.__version||xe===!0){t.activeTexture(i.TEXTURE0+X);let we=bt.getPrimaries(bt.workingColorSpace),ee=T.colorSpace===es?null:bt.getPrimaries(T.colorSpace),se=T.colorSpace===es||we===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Te=T.isCompressedTexture||T.image[0].isCompressedTexture,x=T.image[0]&&T.image[0].isDataTexture,j=[];for(let Pe=0;Pe<6;Pe++)!Te&&!x?j[Pe]=y(T.image[Pe],!0,s.maxCubemapSize):j[Pe]=x?T.image[Pe].image:T.image[Pe],j[Pe]=Je(T,j[Pe]);let G=j[0],q=r.convert(T.format,T.colorSpace),ne=r.convert(T.type),ge=M(T.internalFormat,q,ne,T.normalized,T.colorSpace),Ae=T.isVideoTexture!==!0,$e=he.__version===void 0||xe===!0,ue=ae.dataReady,Ue=A(T,G);Xe(i.TEXTURE_CUBE_MAP,T);let it;if(T.isDepthTexture){if(ge=b(T.format===Qi,T.type),$e)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,G.width,G.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ge,G.width,G.height,0,q,ne,null)}else if(Te){Ae&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ge,G.width,G.height);for(let Pe=0;Pe<6;Pe++){it=j[Pe].mipmaps;for(let Ve=0;Ve<it.length;Ve++){let qe=it[Ve];T.format!==ti?q!==null?Ae?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve,0,0,qe.width,qe.height,q,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve,ge,qe.width,qe.height,0,qe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve,0,0,qe.width,qe.height,q,ne,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve,ge,qe.width,qe.height,0,q,ne,qe.data)}}}else{if(it=T.mipmaps,Ae&&$e){it.length>0&&Ue++;let Pe=nt(j[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ge,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(x){Ae?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,j[Pe].width,j[Pe].height,q,ne,j[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ge,j[Pe].width,j[Pe].height,0,q,ne,j[Pe].data);for(let Ve=0;Ve<it.length;Ve++){let zn=it[Ve].image[Pe].image;Ae?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve+1,0,0,zn.width,zn.height,q,ne,zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve+1,ge,zn.width,zn.height,0,q,ne,zn.data)}}else{Ae?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,q,ne,j[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ge,q,ne,j[Pe]);for(let Ve=0;Ve<it.length;Ve++){let qe=it[Ve];Ae?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve+1,0,0,q,ne,qe.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve+1,ge,q,ne,qe.image[Pe])}}}S(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),he.__version=ae.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ke(C,T,X,xe,ae,he){let we=r.convert(X.format,X.colorSpace),ee=r.convert(X.type),se=M(X.internalFormat,we,ee,X.normalized,X.colorSpace),Te=n.get(T),x=n.get(X);if(x.__renderTarget=T,!Te.__hasExternalTextures){let j=Math.max(1,T.width>>he),G=Math.max(1,T.height>>he);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,he,se,j,G,T.depth,0,we,ee,null):t.texImage2D(ae,he,se,j,G,0,we,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ae,x.__webglTexture,0,ft(T)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,ae,x.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let xe=T.depthTexture,ae=xe&&xe.isDepthTexture?xe.type:null,he=b(T.stencilBuffer,ae),we=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(T),he,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(T),he,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,he,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,C)}else{let xe=T.textures;for(let ae=0;ae<xe.length;ae++){let he=xe[ae],we=r.convert(he.format,he.colorSpace),ee=r.convert(he.type),se=M(he.internalFormat,we,ee,he.normalized,he.colorSpace);Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(T),se,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(C,T,X){let xe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(T.depthTexture);ae.__renderTarget=T;let he=xe?T.depthTexture.image[0]:T.depthTexture.image;(!ae.__webglTexture||he.width!==T.width||he.height!==T.height)&&(he.width=T.width,he.height=T.height,T.depthTexture.needsUpdate=!0),xe?k(T.depthTexture,0):ce(T.depthTexture,0);let we=ae.__webglTexture,ee=ft(T),se=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Te=T.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Hi)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,se,we,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Te,se,we,0);else if(T.depthTexture.format===Qi)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,se,we,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Te,se,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(C){let T=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let xe=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){let ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",ae)};xe.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=xe}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let xe=0;xe<6;xe++)je(T.__webglFramebuffer[xe],C,xe);else C.texture.mipmaps.length>0?je(T.__webglFramebuffer[0],C,0):je(T.__webglFramebuffer,C,0);else if(X){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=i.createRenderbuffer(),ut(T.__webglDepthbuffer[xe],C,!1);else{let ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,he)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ut(T.__webglDepthbuffer,C,!1);else{let ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(C,T,X){let xe=n.get(C);T!==void 0&&ke(xe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&st(C)}function tt(C){let T=C.texture,X=n.get(C),xe=n.get(T);C.addEventListener("dispose",N),I(C);let ae=C.textures,he=C.isWebGLCubeRenderTarget===!0,we=ae.length>1;if(we||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=T.version,a.memory.textures++),he){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let se=0;se<T.mipmaps.length;se++)X.__webglFramebuffer[ee][se]=i.createFramebuffer()}else X.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)X.__webglFramebuffer[ee]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(we)for(let ee=0,se=ae.length;ee<se;ee++){let Te=n.get(ae[ee]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Se(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<ae.length;ee++){let se=ae[ee];X.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);let Te=r.convert(se.format,se.colorSpace),x=r.convert(se.type),j=M(se.internalFormat,Te,x,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),G=ft(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,j,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)ke(X.__webglFramebuffer[ee][se],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,se);else ke(X.__webglFramebuffer[ee],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);S(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ee=0,se=ae.length;ee<se;ee++){let Te=ae[ee],x=n.get(Te),j=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,x.__webglTexture),Xe(j,Te),ke(X.__webglFramebuffer,C,Te,i.COLOR_ATTACHMENT0+ee,j,0),S(Te)&&_(j)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,xe.__webglTexture),Xe(ee,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)ke(X.__webglFramebuffer[se],C,T,i.COLOR_ATTACHMENT0,ee,se);else ke(X.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,ee,0);S(T)?_(ee):T.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&st(C)}function F(C){let T=C.textures;for(let X=0,xe=T.length;X<xe;X++){let ae=T[X];if(S(ae)&&ae.mipmapsAutoUpdate===!0){let he=w(C),we=n.get(ae).__webglTexture;t.bindTexture(he,we),_(he),t.unbindTexture()}}}let wt=[];function Mt(C){if(C.samples>0){if(Se(C)===!1){let T=C.textures,X=C.width,xe=C.height,ae=i.COLOR_BUFFER_BIT,he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(C),ee=T.length>1;if(ee)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let x=n.get(T[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,x,0)}i.blitFramebuffer(0,0,X,xe,0,0,X,xe,ae,i.NEAREST),c===!0&&(wt.length=0,wt.push(i.COLOR_ATTACHMENT0+Te),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&wt.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let x=n.get(T[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,x,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ft(C){return Math.min(s.maxSamples,C.samples)}function Se(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Xt(C){let T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Je(C,T){let X=C.colorSpace,xe=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Cn&&X!==es&&(bt.getTransfer(X)===Lt?(xe!==ti||ae!==Bn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",X)),T}function nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=me,this.resetTextureUnits=ie,this.getTextureUnits=le,this.setTextureUnits=Ee,this.setTexture2D=ce,this.setTexture2DArray=de,this.setTexture3D=be,this.setTextureCube=k,this.rebindTextures=ct,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Se,this.dispose=V}function R_(i,e){function t(n,s=es){let r,a=bt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return i.BYTE;if(n===Mu)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Eu)return i.RGB;if(n===ti)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===gs)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===qa||n===Xa||n===ja||n===Ka)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===vc||n===yc||n===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===wc||n===Ac||n===Tc||n===Ec||n===Ya||n===Rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===wc)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tc)return r.COMPRESSED_R11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Fc||n===Oc||n===Uc||n===kc||n===Bc||n===zc||n===Gc||n===Vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===Wc||n===qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===jc||n===Ja||n===Kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var C_=`
void main() {

  gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:C_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new Fa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new Ju,m={},y=t.getContextAttributes(),S=null,_=null,w=[],M=[],b=new pt,A=null,I=null,P=new on;P.viewport=new Nt;let D=new on;D.viewport=new Nt;let N=[P,D],H=new oc,R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ce=w[W];return ce===void 0&&(ce=new Ir,w[W]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(W){let ce=w[W];return ce===void 0&&(ce=new Ir,w[W]=ce),ce.getGripSpace()},this.getHand=function(W){let ce=w[W];return ce===void 0&&(ce=new Ir,w[W]=ce),ce.getHandSpace()};function z(W){let ce=M.indexOf(W.inputSource);if(ce===-1)return;let de=w[ce];de!==void 0&&(de.update(W.inputSource,W.frame,l||a),de.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",oe);for(let W=0;W<w.length;W++){let ce=M[W];ce!==null&&(M[W]=null,w[W].disconnect(ce))}R=null,V=null,p.reset();for(let W in m)delete m[W];if(e.setRenderTarget(S),f=null,h=null,d=null,s=null,_=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),I!==null){let W=I.camera;W.fov=I.fov,W.zoom=I.zoom,W.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,be=null,k=null;y.depth&&(k=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?Qi:Hi,be=y.stencil?Js:mi);let re={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(re),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new jn(h.textureWidth,h.textureHeight,{format:ti,type:Bn,depthTexture:new Xi(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new jn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function oe(W){for(let ce=0;ce<W.removed.length;ce++){let de=W.removed[ce],be=M.indexOf(de);be>=0&&(M[be]=null,w[be].disconnect(de))}for(let ce=0;ce<W.added.length;ce++){let de=W.added[ce],be=M.indexOf(de);if(be===-1){for(let re=0;re<w.length;re++)if(re>=M.length){M.push(de),be=re;break}else if(M[re]===null){M[re]=de,be=re;break}if(be===-1)break}let k=w[be];k&&k.connect(de)}}function $(W,ce){ce===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ce.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ce=W.near,de=W.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(de=p.depthFar)),H.near=D.near=P.near=ce,H.far=D.far=P.far=de,(R!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),R=H.near,V=H.far),H.layers.mask=W.layers.mask|6,P.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let be=W.parent,k=H.cameras;$(H,be);for(let re=0;re<k.length;re++)$(k[re],be);H.projectionMatrix.copy(P.projectionMatrix),H.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&W.isPerspectiveCamera&&(I={camera:W,fov:W.fov,zoom:W.zoom}),ie(W,H,be)};function ie(W,ce,de){de===null?W.matrix.copy(ce.matrixWorld):(W.matrix.copy(de.matrixWorld),W.matrix.invert(),W.matrix.multiply(ce.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ce.projectionMatrix),W.projectionMatrixInverse.copy(ce.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ns*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(W){c=W,h!==null&&(h.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(W){return m[W]};let le=null;function Ee(W,ce){if(u=ce.getViewerPose(l||a),g=ce,u!==null){let de=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let be=!1;de.length!==H.cameras.length&&(H.cameras.length=0,be=!0);for(let Me=0;Me<de.length;Me++){let Xe=de[Me],Ke=null;if(f!==null)Ke=f.getViewport(Xe);else{let _e=d.getViewSubImage(h,Xe);Ke=_e.viewport,Me===0&&(e.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(_))}let J=N[Me];J===void 0&&(J=new on,J.layers.enable(Me),J.viewport=new Nt,N[Me]=J),J.matrix.fromArray(Xe.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Xe.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Me===0&&(H.matrix.copy(J.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),be===!0&&H.cameras.push(J)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Me=d.getDepthInformation(de[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,s.renderState)}if(k&&k.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Me=0;Me<de.length;Me++){let Xe=de[Me].camera;if(Xe){let Ke=m[Xe];Ke||(Ke=new Na,m[Xe]=Ke);let J=d.getCameraImage(Xe);Ke.sourceTexture=J}}}}for(let de=0;de<w.length;de++){let be=M[de],k=w[de];be!==null&&k!==void 0&&k.update(be,ce,l||a)}le&&le(W,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let me=new op;me.setAnimationLoop(Ee),this.setAnimationLoop=function(W){le=W},this.dispose=function(){}}},I_=new ot,bp=new lt;bp.set(-1,0,0,0,1,0,0,0,1);function L_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ku(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,S,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,y,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),S=y.envMap,_=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D_(i,e,t,n){let s={},r={};function a(y,S){let _=S.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,S){let _=s[y.id];_===void 0&&(g(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",p));let w=S.program;n.updateUBOMapping(y,w);let M=e.render.frame;r[y.id]!==M&&(l(y),r[y.id]=M)}function c(y){let S=i.createBuffer(),_=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,b=_.length;M<b;M++){let A=_[M];if(Array.isArray(A))for(let I=0,P=A.length;I<P;I++)u(A[I],M,I,w);else u(A,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,S,_,w){if(h(y,S,_,w)===!0){let M=y.__offset,b=y.value;if(Array.isArray(b)){let A=0;for(let I=0;I<b.length;I++){let P=b[I],D=v(P,!0);d(P,y.__data,A),A+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function d(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function h(y,S,_,w){let M=y.value,b=S+"_"+_;if(Array.isArray(M)){w[b]===void 0&&(w[b]=[]);let A=w[b],I=!1;for(let P=0;P<M.length;P++)f(M[P],A,P)===!0&&(I=!0);return I}return f(M,w,b)}function f(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let w=S[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let S=y.uniforms,_=0,w=16;for(let b=0,A=S.length;b<A;b++){let I=Array.isArray(S[b])?S[b]:[S[b]];for(let P=0,D=I.length;P<D;P++){let N=I[P],H=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(S[b])||Array.isArray(N.value),V=_;for(let U=0,oe=H.length;U<oe;U++){let $=H[U],ie=v($,R),le=_%w,Ee=le%ie.boundary,me=le+Ee;_+=Ee,me!==0&&w-me<ie.storage&&(_+=w-me),U===0&&(V=_),_+=ie.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((_-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let M=_%w;return M>0&&(_+=w-M),y.__size=_,y.__cache={},this}function v(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let S=y.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var N_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function F_(){return Ci===null&&(Ci=new Si(N_,16,16,gs,gi),Ci.name="DFG_LUT",Ci.minFilter=Bt,Ci.magFilter=Bt,Ci.wrapS=Zn,Ci.wrapT=Zn,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var il=class{constructor(e={}){let{canvas:t=Lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Bn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,p=new Set([xc,bc,gc]),m=new Set([Bn,mi,qr,Js,fc,pc]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,M=null,b=[],A=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,N=null,H=null,R=null,V=null;this._outputColorSpace=kt;let z=0,U=0,oe=null,$=-1,ie=null,le=new Nt,Ee=new Nt,me=null,W=new Ge(0),ce=0,de=t.width,be=t.height,k=1,re=null,fe=null,Me=new Nt(0,0,de,be),Xe=new Nt(0,0,de,be),Ke=!1,J=new Mi,_e=new Yo,ye=!1,He=!1,ke=new ot,ut=new B,je=new Nt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function tt(){return oe===null?k:1}let F=n;function wt(E,O){return t.getContext(E,O)}let Mt,ft,Se,Xt,Je,nt,C,T,X,xe,ae,he,we,ee,se,Te,x,j,G,q,ne,ge,Ae;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),F===null){let O="webgl2";if(F=wt(O,E),F===null)throw wt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(E){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),at("WebGLRenderer: "+E.message),E}function $e(){Mt=new Xb(F),Mt.init(),ne=new R_(F,Mt),ft=new Fb(F,Mt,e,ne),Se=new T_(F,Mt),ft.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),H=F.createFramebuffer(),R=F.createFramebuffer(),V=F.createFramebuffer(),Xt=new Yb(F),Je=new d_,nt=new E_(F,Mt,Se,Je,ft,ne,Xt),C=new qb(P),T=new Z0(F),ge=new Db(F,T),X=new jb(F,T,Xt,ge),xe=new Zb(F,X,T,ge,Xt),j=new Jb(F,ft,nt),se=new Ob(Je),ae=new h_(P,C,Mt,ft,ge,se),he=new L_(P,Je),we=new p_,ee=new v_(Mt),x=new Lb(P,C,Se,xe,g,c),Te=new A_(P,xe,ft),Ae=new D_(F,Xt,ft,Se),G=new Nb(F,Mt,Xt),q=new Kb(F,Mt,Xt),Xt.programs=ae.programs,P.capabilities=ft,P.extensions=Mt,P.properties=Je,P.renderLists=we,P.shadowMap=Te,P.state=Se,P.info=Xt}v!==Bn&&(I=new Qb(v,t.width,t.height,o,s,r));let ue=new Zu(P,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(de,be,!1))},this.getSize=function(E){return E.set(de,be)},this.setSize=function(E,O,Q=!0){if(ue.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}de=E,be=O,t.width=Math.floor(E*k),t.height=Math.floor(O*k),Q===!0&&(t.style.width=E+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(de*k,be*k).floor()},this.setDrawingBufferSize=function(E,O,Q){de=E,be=O,k=Q,t.width=Math.floor(E*Q),t.height=Math.floor(O*Q),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(v===Bn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(le)},this.getViewport=function(E){return E.copy(Me)},this.setViewport=function(E,O,Q,K){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,O,Q,K),Se.viewport(le.copy(Me).multiplyScalar(tt()).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,O,Q,K){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,O,Q,K),Se.scissor(Ee.copy(Xe).multiplyScalar(tt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(E){Se.setScissorTest(Ke=E)},this.setOpaqueSort=function(E){re=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(x.getClearColor())},this.setClearColor=function(){x.setClearColor(...arguments)},this.getClearAlpha=function(){return x.getClearAlpha()},this.setClearAlpha=function(){x.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Q=!0){let K=0;if(E){let Y=!1;if(oe!==null){let Re=oe.texture.format;Y=p.has(Re)}if(Y){let Re=oe.texture.type,Be=m.has(Re),Ce=x.getClearColor(),Le=x.getClearAlpha(),We=Ce.r,rt=Ce.g,ht=Ce.b;Be?(y[0]=We,y[1]=rt,y[2]=ht,y[3]=Le,F.clearBufferuiv(F.COLOR,0,y)):(S[0]=We,S[1]=rt,S[2]=ht,S[3]=Le,F.clearBufferiv(F.COLOR,0,S))}else K|=F.COLOR_BUFFER_BIT}O&&(K|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),x.dispose(),we.dispose(),ee.dispose(),nt.dispose(),Je.dispose(),C.dispose(),xe.dispose(),X.dispose(),ge.dispose(),Ae.dispose(),ae.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",hn),ue.removeEventListener("sessionend",ii),Yn.stop()};function Ue(E){E.preventDefault(),Ma("WebGLRenderer: Context Lost."),D=!0}function it(){Ma("WebGLRenderer: Context Restored."),D=!1;let E=Xt.autoReset,O=Te.enabled,Q=Te.autoUpdate,K=Te.needsUpdate,Y=Te.type;$e(),Xt.autoReset=E,Te.enabled=O,Te.autoUpdate=Q,Te.needsUpdate=K,Te.type=Y}function Pe(E){at("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ve(E){let O=E.target;O.removeEventListener("dispose",Ve),qe(O)}function qe(E){zn(E),Je.remove(E)}function zn(E){let O=Je.get(E).programs;O!==void 0&&(O.forEach(function(Q){ae.releaseProgram(Q)}),E.isShaderMaterial&&ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Q,K,Y,Re){O===null&&(O=st);let Be=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ce=ir(E,O,Q,K,Y);Se.setMaterial(K,Be);let Le=Q.index,We=1;if(K.wireframe===!0){if(Le=X.getWireframeAttribute(Q),Le===void 0)return;We=2}let rt=Q.drawRange,ht=Q.attributes.position,Fe=rt.start*We,dt=(rt.start+rt.count)*We;Re!==null&&(Fe=Math.max(Fe,Re.start*We),dt=Math.min(dt,(Re.start+Re.count)*We)),Le!==null?(Fe=Math.max(Fe,0),dt=Math.min(dt,Le.count)):ht!=null&&(Fe=Math.max(Fe,0),dt=Math.min(dt,ht.count));let Ht=dt-Fe;if(Ht<0||Ht===1/0)return;ge.setup(Y,K,Ce,Q,Le);let Rt,Ct=G;if(Le!==null&&(Rt=T.get(Le),Ct=q,Ct.setIndex(Rt)),Y.isMesh)K.wireframe===!0?(Se.setLineWidth(K.wireframeLinewidth*tt()),Ct.setMode(F.LINES)):Ct.setMode(F.TRIANGLES);else if(Y.isLine){let gt=K.linewidth;gt===void 0&&(gt=1),Se.setLineWidth(gt*tt()),Y.isLineSegments?Ct.setMode(F.LINES):Y.isLineLoop?Ct.setMode(F.LINE_LOOP):Ct.setMode(F.LINE_STRIP)}else Y.isPoints?Ct.setMode(F.POINTS):Y.isSprite&&Ct.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let gt=Y._multiDrawStarts,De=Y._multiDrawCounts,zt=Y._multiDrawCount,_t=Le?T.get(Le).bytesPerElement:1,mn=Je.get(K).currentProgram.getUniforms();for(let Kt=0;Kt<zt;Kt++)mn.setValue(F,"_gl_DrawID",Kt),Ct.render(gt[Kt]/_t,De[Kt])}else if(Y.isInstancedMesh)Ct.renderInstances(Fe,Ht,Y.count);else if(Q.isInstancedBufferGeometry){let gt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,De=Math.min(Q.instanceCount,gt);Ct.renderInstances(Fe,Ht,De)}else Ct.render(Fe,Ht)};function et(E,O,Q,K){N!==null&&E.isNodeMaterial&&N.setObject(K,E),ye===!0&&se.setState(E,Q,!1),E.transparent===!0&&E.side===Zt&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,Li(E,O,K),E.side=ei,E.needsUpdate=!0,Li(E,O,K),E.side=Zt):Li(E,O,K)}this.compile=function(E,O,Q=null){Q===null&&(Q=E),N!==null&&N.renderStart(E,O,Q),M=ee.get(Q),M.init(O),A.push(M),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),E!==Q&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),He=this.localClippingEnabled,ye=se.init(this.clippingPlanes,He),ye===!0&&se.setGlobalState(this.clippingPlanes,O),N!==null&&Te.render(M.state.shadowsArray,Q,O);let K=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Re=Y.material;if(Re)if(Array.isArray(Re))for(let Be=0;Be<Re.length;Be++){let Ce=Re[Be];et(Ce,Q,O,Y),K.add(Ce)}else et(Re,Q,O,Y),K.add(Re)}),M=A.pop(),N!==null&&N.renderEnd(),K},this.compileAsync=function(E,O,Q=null){let K=this.compile(E,O,Q);return new Promise(Y=>{function Re(){if(K.forEach(function(Be){let Le=Je.get(Be).currentProgram;(Le===void 0||Le.isReady())&&K.delete(Be)}),K.size===0){Y(E);return}setTimeout(Re,10)}Mt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let _n=null;function bi(E){_n&&_n(E)}function hn(){Yn.stop()}function ii(){Yn.start()}let Yn=new op;Yn.setAnimationLoop(bi),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(E){_n=E,ue.setAnimationLoop(E),E===null?Yn.stop():Yn.start()},ue.addEventListener("sessionstart",hn),ue.addEventListener("sessionend",ii),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(E,O);let Q=ue.enabled===!0&&ue.isPresenting===!0,K=I!==null&&(oe===null||Q)&&I.begin(P,oe);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,O,oe),M=ee.get(E,A.length),M.init(O),M.state.textureUnits=nt.getTextureUnits(),A.push(M),ke.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?_e.setFromArrayCamera(O):J.setFromProjectionMatrix(ke,$n,O.reversedDepth),He=this.localClippingEnabled,ye=se.init(this.clippingPlanes,He),w=we.get(E,b.length),w.init(),b.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Be=P.xr.getDepthSensingMesh();Be!==null&&Pt(Be,O,-1/0,P.sortObjects)}Pt(E,O,0,P.sortObjects),w.finish(),N!==null&&N.updateLights(M.state.lightsArray),P.sortObjects===!0&&w.sort(re,fe),ct=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ct&&x.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ye===!0&&se.beginShadows();let Y=M.state.shadowsArray;if(Te.render(Y,E,O),ye===!0&&se.endShadows(),(K&&I.hasRenderPass())===!1){let Be=w.opaque,Ce=w.transmissive;if(M.setupLights(),O.isArrayCamera){let Le=O.cameras;if(Ce.length>0)for(let We=0,rt=Le.length;We<rt;We++){let ht=Le[We];Tt(Be,Ce,E,ht)}ct&&x.render(E);for(let We=0,rt=Le.length;We<rt;We++){let ht=Le[We];tr(w,E,ht,ht.viewport)}}else Ce.length>0&&Tt(Be,Ce,E,O),ct&&x.render(E),tr(w,E,O)}oe!==null&&U===0&&(nt.updateMultisampleRenderTarget(oe),nt.updateRenderTargetMipmap(oe)),K&&I.end(P),E.isScene===!0&&E.onAfterRender(P,E,O),ge.resetDefaultState(),$=-1,ie=null,A.pop(),A.length>0?(M=A[A.length-1],nt.setTextureUnits(M.state.textureUnits),ye===!0&&se.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,N!==null&&N.renderEnd()};function Pt(E,O,Q,K){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Be=O.isArrayCamera?_e:J;if(!E.frustumCulled||E.intersectsFrustum(Be)){K&&je.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ke);let Ce=xe.update(E),Le=E.material;Le.visible&&w.push(E,Ce,Le,Q,je.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Be=O.isArrayCamera?_e:J;if(!E.frustumCulled||E.intersectsFrustum(Be)){let Ce=xe.update(E),Le=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),je.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),je.copy(Ce.boundingSphere.center)),je.applyMatrix4(E.matrixWorld).applyMatrix4(ke)),Array.isArray(Le)){let We=Ce.groups;for(let rt=0,ht=We.length;rt<ht;rt++){let Fe=We[rt],dt=Le[Fe.materialIndex];dt&&dt.visible&&w.push(E,Ce,dt,Q,je.z,Fe,O)}}else Le.visible&&w.push(E,Ce,Le,Q,je.z,null,O)}}}let Re=E.children;for(let Be=0,Ce=Re.length;Be<Ce;Be++)Pt(Re[Be],O,Q,K)}function tr(E,O,Q,K){let{opaque:Y,transmissive:Re,transparent:Be}=E;M.setupLightsView(Q),ye===!0&&se.setGlobalState(P.clippingPlanes,Q),K&&Se.viewport(le.copy(K)),Y.length>0&&xi(Y,O,Q),Re.length>0&&xi(Re,O,Q),Be.length>0&&xi(Be,O,Q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Tt(E,O,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let Fe=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new jn(1,1,{generateMipmaps:!0,type:Fe?gi:Bn,minFilter:kn,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Re=M.state.transmissionRenderTarget[K.id],Be=K.viewport||le;Re.setSize(Be.z*P.transmissionResolutionScale,Be.w*P.transmissionResolutionScale);let Ce=P.getRenderTarget(),Le=P.getActiveCubeFace(),We=P.getActiveMipmapLevel();P.setRenderTarget(Re),P.getClearColor(W),ce=P.getClearAlpha(),ce<1&&P.setClearColor(16777215,.5),P.clear(),ct&&x.render(Q);let rt=P.toneMapping;P.toneMapping=Ei;let ht=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),ye===!0&&se.setGlobalState(P.clippingPlanes,K),xi(E,Q,K),nt.updateMultisampleRenderTarget(Re),nt.updateRenderTargetMipmap(Re),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let dt=0,Ht=O.length;dt<Ht;dt++){let Rt=O[dt],{object:Ct,geometry:gt,material:De,group:zt}=Rt;if(De.side===Zt&&Ct.layers.test(K.layers)){let _t=De.side;De.side=xn,De.needsUpdate=!0,Ln(Ct,Q,K,gt,De,zt),De.side=_t,De.needsUpdate=!0,Fe=!0}}Fe===!0&&(nt.updateMultisampleRenderTarget(Re),nt.updateRenderTargetMipmap(Re))}P.setRenderTarget(Ce,Le,We),P.setClearColor(W,ce),ht!==void 0&&(K.viewport=ht),P.toneMapping=rt}function xi(E,O,Q){let K=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Re=E.length;Y<Re;Y++){let Be=E[Y],{object:Ce,geometry:Le,group:We}=Be,rt=Be.material;rt.allowOverride===!0&&K!==null&&(rt=K),Ce.layers.test(Q.layers)&&Ln(Ce,O,Q,Le,rt,We)}}function Ln(E,O,Q,K,Y,Re){N!==null&&Y.isNodeMaterial&&N.setObject(E,Y),E.onBeforeRender(P,O,Q,K,Y,Re),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(P,O,Q,K,E,Re),Y.transparent===!0&&Y.side===Zt&&Y.forceSinglePass===!1?(Y.side=xn,Y.needsUpdate=!0,P.renderBufferDirect(Q,O,K,Y,E,Re),Y.side=ei,Y.needsUpdate=!0,P.renderBufferDirect(Q,O,K,Y,E,Re),Y.side=Zt):P.renderBufferDirect(Q,O,K,Y,E,Re),E.onAfterRender(P,O,Q,K,Y,Re)}function Gn(E){let O=0;for(let Q of E)Q.texture!==null&&O++;return O}function Li(E,O,Q){O.isScene!==!0&&(O=st);let K=Je.get(E),Y=M.state.lights,Re=M.state.shadowsArray,Be=Y.state.version,Ce=ae.getParameters(E,Y.state,Re,O,Q,M.state.lightProbeGridArray),Le=ae.getProgramCacheKey(Ce),We=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let rt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=C.get(E.envMap||K.environment,rt),K.envMapRotation=K.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",Ve),We=new Map,K.programs=We,K.programVariants=new Map);let ht=We.get(Le);if(ht!==void 0){if(K.currentProgram===ht&&K.lightsStateVersion===Be)return si(E,Ce),ht}else Ce.uniforms=ae.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Q,Ce),E.onBeforeCompile(Ce,P),ht=ae.acquireProgram(Ce,Le),We.set(Le,ht),K.uniforms=Ce.uniforms;let Fe=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=se.uniform),si(E,Ce),K.needsLights=ns(E),K.lightsStateVersion=Be,K.needsLights&&(Fe.ambientLightColor.value=Y.state.ambient,Fe.lightProbe.value=Y.state.probe,Fe.sunLights.value=Y.state.sun,Fe.sunLightShadows.value=Y.state.sunShadow,Fe.directionalLights.value=Y.state.directional,Fe.directionalLightShadows.value=Y.state.directionalShadow,Fe.spotLights.value=Y.state.spot,Fe.spotLightShadows.value=Y.state.spotShadow,Fe.rectAreaLights.value=Y.state.rectArea,Fe.ltc_1.value=Y.state.rectAreaLTC1,Fe.ltc_2.value=Y.state.rectAreaLTC2,Fe.pointLights.value=Y.state.point,Fe.pointLightShadows.value=Y.state.pointShadow,Fe.hemisphereLights.value=Y.state.hemi,Fe.sunShadowMatrix.value=Y.state.sunShadowMatrix,Fe.sunShadowCascade.value=Y.state.sunShadowCascade,Fe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Fe.spotLightMatrix.value=Y.state.spotLightMatrix,Fe.spotLightMap.value=Y.state.spotLightMap,Fe.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.numLightProbeGrids=Gn(M.state.lightProbeGridArray),K.currentProgram=ht,K.uniformsList=null,ht}function Zr(E,O,Q,K,Y){let Re=Je.get(E),Be=Re.currentProgram.id+","+K+","+Y,Ce=Re.programVariants.get(Be);return Ce===void 0?(Ce=Li(E,O,Q),Re.programVariants.set(Be,Ce)):(Re.currentProgram=Ce,Re.uniformsList=null,Re.outputColorSpace=K,Re.toneMapping=Y),Ce}function nr(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=jr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function si(E,O){let Q=Je.get(E);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function ir(E,O,Q,K,Y){O.isScene!==!0&&(O=st),nt.resetTextureUnits();let Re=O.fog,Be=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,Ce=oe===null?P.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:bt.workingColorSpace,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,We=C.get(K.envMap||Be,Le),rt=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ht=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Fe=!!Q.morphAttributes.position,dt=!!Q.morphAttributes.normal,Ht=!!Q.morphAttributes.color,Rt=Ei;K.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let Ct=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,gt=Ct!==void 0?Ct.length:0,De=Je.get(K),zt=M.state.lights;if(ye===!0&&(He===!0||E!==ie)){let At=E===ie&&K.id===$;se.setState(K,E,At)}let _t=!1,mn=!1;K.version===De.__version?De.needsLights&&De.lightsStateVersion!==zt.state.version||Y.isBatchedMesh&&De.batching===!1||!Y.isBatchedMesh&&De.batching===!0||Y.isBatchedMesh&&De.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&De.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&De.instancing===!1||!Y.isInstancedMesh&&De.instancing===!0||Y.isSkinnedMesh&&De.skinning===!1||!Y.isSkinnedMesh&&De.skinning===!0||Y.isInstancedMesh&&De.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&De.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&De.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&De.instancingMorph===!1&&Y.morphTexture!==null||De.envMap!==We||K.fog===!0&&De.fog!==Re||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==se.numPlanes||De.numIntersection!==se.numIntersection)||De.vertexAlphas!==rt||De.vertexTangents!==ht||De.morphTargets!==Fe||De.morphNormals!==dt||De.morphColors!==Ht||De.morphTargetsCount!==gt||De.numLightProbeGrids!==Gn(M.state.lightProbeGridArray)?_t=!0:(De.outputColorSpace!==Ce||De.toneMapping!==Rt)&&(mn=!0):(_t=!0,De.__version=K.version);let Kt=De.currentProgram;(_t===!0||mn===!0)&&(Kt=mn===!0?Zr(K,O,Y,Ce,Rt):Li(K,O,Y),N&&K.isNodeMaterial&&N.onUpdateProgram(K,Kt,De));let ai=!1,rn=!1,Vn=!1,vt=Kt.getUniforms(),Jt=De.uniforms;if(Se.useProgram(Kt.program)&&(ai=!0,rn=!0,Vn=!0),K.id!==$&&($=K.id,rn=!0),ai||ie!==E){Se.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(F,"projectionMatrix",E.projectionMatrix),vt.setValue(F,"viewMatrix",E.matrixWorldInverse);let jt=vt.map.cameraPosition;jt!==void 0&&jt.setValue(F,ut.setFromMatrixPosition(E.matrixWorld)),ft.logarithmicDepthBuffer&&vt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&vt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),ie!==E&&(ie=E,rn=!0,Vn=!0)}if(De.needsLights&&(zt.state.sunShadowMap.length>0&&vt.setValue(F,"sunShadowMap",zt.state.sunShadowMap,nt),zt.state.directionalShadowMap.length>0&&vt.setValue(F,"directionalShadowMap",zt.state.directionalShadowMap,nt),zt.state.spotShadowMap.length>0&&vt.setValue(F,"spotShadowMap",zt.state.spotShadowMap,nt),zt.state.pointShadowMap.length>0&&vt.setValue(F,"pointShadowMap",zt.state.pointShadowMap,nt)),Y.isSkinnedMesh){vt.setOptional(F,Y,"bindMatrix"),vt.setOptional(F,Y,"bindMatrixInverse");let At=Y.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),vt.setValue(F,"boneTexture",At.boneTexture,nt))}Y.isBatchedMesh&&(vt.setOptional(F,Y,"batchingTexture"),vt.setValue(F,"batchingTexture",Y._matricesTexture,nt),vt.setOptional(F,Y,"batchingIdTexture"),vt.setValue(F,"batchingIdTexture",Y._indirectTexture,nt),vt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&vt.setValue(F,"batchingColorTexture",Y._colorsTexture,nt));let gn=Q.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&j.update(Y,Q,Kt),(rn||De.receiveShadow!==Y.receiveShadow)&&(De.receiveShadow=Y.receiveShadow,vt.setValue(F,"receiveShadow",Y.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null&&(Jt.envMapIntensity.value=O.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=F_()),rn){if(vt.setValue(F,"toneMappingExposure",P.toneMappingExposure),De.needsLights&&ts(Jt,Vn),Re&&K.fog===!0&&he.refreshFogUniforms(Jt,Re),he.refreshMaterialUniforms(Jt,K,k,be,M.state.transmissionRenderTarget[E.id]),De.needsLights&&De.numLightProbeGrids>0){let At=_,jt=0;for(let Tn of M.state.lightProbeGridArray)Tn.texture!==null&&(At.textures[jt]=Tn.texture,At.min[jt]=Tn.boundingBox.min,At.max[jt]=Tn.boundingBox.max,At.resolution[jt]=Tn.resolution,jt++);for(let Tn in At)At[Tn].length=jt;Jt.probesSH.value=At.textures,Jt.probesMin.value=At.min,Jt.probesMax.value=At.max,Jt.probesResolution.value=At.resolution}jr.upload(F,nr(De),Jt,nt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(jr.upload(F,nr(De),Jt,nt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&vt.setValue(F,"center",Y.center),vt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),vt.setValue(F,"normalMatrix",Y.normalMatrix),vt.setValue(F,"modelMatrix",Y.matrixWorld),K.uniformsGroups!==void 0){let At=K.uniformsGroups;for(let jt=0,Tn=At.length;jt<Tn;jt++){let is=At[jt];Ae.update(is,Kt),Ae.bind(is,Kt)}}return Kt}function ts(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function ns(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(E,O,Q){let K=Je.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Je.get(E.texture).__webglTexture=O,Je.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Q=Je.get(E);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Q=0){oe=E,z=O,U=Q;let K=null,Y=!1,Re=!1;if(E){let Ce=Je.get(E);if(Ce.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(F.FRAMEBUFFER,Ce.__webglFramebuffer),le.copy(E.viewport),Ee.copy(E.scissor),me=E.scissorTest,Se.viewport(le),Se.scissor(Ee),Se.setScissorTest(me),$=-1;return}else if(Ce.__webglFramebuffer===void 0)nt.setupRenderTarget(E);else if(Ce.__hasExternalTextures)nt.rebindTextures(E,Je.get(E.texture).__webglTexture,Je.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let rt=E.depthTexture;if(Ce.__boundDepthTexture!==rt){if(rt!==null&&Je.has(rt)&&(E.width!==rt.image.width||E.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(E)}}let Le=E.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Re=!0);let We=Je.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[O])?K=We[O][Q]:K=We[O],Y=!0):E.samples>0&&nt.useMultisampledRTT(E)===!1?K=Je.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?K=We[Q]:K=We,le.copy(E.viewport),Ee.copy(E.scissor),me=E.scissorTest}else le.copy(Me).multiplyScalar(k).floor(),Ee.copy(Xe).multiplyScalar(k).floor(),me=Ke;if(Q!==0&&(K=H),Se.bindFramebuffer(F.FRAMEBUFFER,K)&&Se.drawBuffers(E,K),Se.viewport(le),Se.scissor(Ee),Se.setScissorTest(me),Y){let Ce=Je.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,Q)}else if(Re){let Ce=O;for(let Le=0;Le<E.textures.length;Le++){let We=Je.get(E.textures[Le]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Le,We.__webglTexture,Q,Ce)}}else if(E!==null&&Q!==0){let Ce=Je.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,Q)}$=-1};function ri(E){let O=Je.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=ft.textureFormatReadable(E.format),O.__typeReadable=ft.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Q,K,Y,Re,Be,Ce=0){if(!(E&&E.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be],Array.isArray(Le)&&(Le=Le[0])),Le){Se.bindFramebuffer(F.FRAMEBUFFER,Le);try{let We=E.textures[Ce],rt=We.format,ht=We.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let Fe=ri(We);if(Fe.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-K&&Q>=0&&Q<=E.height-Y&&F.readPixels(O,Q,K,Y,ne.convert(rt),ne.convert(ht),Re)}finally{let We=oe!==null?Je.get(oe).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(E,O,Q,K,Y,Re,Be,Ce=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be],Array.isArray(Le)&&(Le=Le[0])),Le)if(O>=0&&O<=E.width-K&&Q>=0&&Q<=E.height-Y){Se.bindFramebuffer(F.FRAMEBUFFER,Le);let We=E.textures[Ce],rt=We.format,ht=We.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let Fe=ri(We);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,dt),F.bufferData(F.PIXEL_PACK_BUFFER,Re.byteLength,F.STREAM_READ),F.readPixels(O,Q,K,Y,ne.convert(rt),ne.convert(ht),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ht=oe!==null?Je.get(oe).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,Ht);let Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nf(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,dt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Re),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(dt),F.deleteSync(Rt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Q=0){let K=Math.pow(2,-Q),Y=Math.floor(E.image.width*K),Re=Math.floor(E.image.height*K),Be=O!==null?O.x:0,Ce=O!==null?O.y:0;nt.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Be,Ce,Y,Re),Se.unbindTexture()},this.copyTextureToTexture=function(E,O,Q=null,K=null,Y=0,Re=0){let Be,Ce,Le,We,rt,ht,Fe,dt,Ht,Rt=E.isCompressedTexture?E.mipmaps[Re]:E.image;if(Q!==null)Be=Q.max.x-Q.min.x,Ce=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,We=Q.min.x,rt=Q.min.y,ht=Q.isBox3?Q.min.z:0;else{let vt=Math.pow(2,-Y);Be=Math.floor(Rt.width*vt),Ce=Math.floor(Rt.height*vt),E.isDataArrayTexture?Le=Rt.depth:E.isData3DTexture?Le=Math.floor(Rt.depth*vt):Le=1,We=0,rt=0,ht=0}K!==null?(Fe=K.x,dt=K.y,Ht=K.z):(Fe=0,dt=0,Ht=0);let Ct=ne.convert(O.format),gt=ne.convert(O.type),De;O.isData3DTexture?(nt.setTexture3D(O,0),De=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(nt.setTexture2DArray(O,0),De=F.TEXTURE_2D_ARRAY):(nt.setTexture2D(O,0),De=F.TEXTURE_2D),Se.activeTexture(F.TEXTURE0),Se.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),Se.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Se.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let zt=Se.getParameter(F.UNPACK_ROW_LENGTH),_t=Se.getParameter(F.UNPACK_IMAGE_HEIGHT),mn=Se.getParameter(F.UNPACK_SKIP_PIXELS),Kt=Se.getParameter(F.UNPACK_SKIP_ROWS),ai=Se.getParameter(F.UNPACK_SKIP_IMAGES);Se.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),Se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),Se.pixelStorei(F.UNPACK_SKIP_PIXELS,We),Se.pixelStorei(F.UNPACK_SKIP_ROWS,rt),Se.pixelStorei(F.UNPACK_SKIP_IMAGES,ht);let rn=E.isDataArrayTexture||E.isData3DTexture,Vn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let vt=Je.get(E),Jt=Je.get(O),gn=Je.get(vt.__renderTarget),At=Je.get(Jt.__renderTarget);Se.bindFramebuffer(F.READ_FRAMEBUFFER,gn.__webglFramebuffer),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let jt=0;jt<Le;jt++)rn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Je.get(E).__webglTexture,Y,ht+jt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Je.get(O).__webglTexture,Re,Ht+jt)),F.blitFramebuffer(We,rt,We+Be,rt+Ce,Fe,dt,Fe+Be,dt+Ce,F.DEPTH_BUFFER_BIT,F.NEAREST);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Je.has(E)){let vt=Je.get(E),Jt=Je.get(O);Se.bindFramebuffer(F.READ_FRAMEBUFFER,R),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let gn=0;gn<Le;gn++)rn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,Y,ht+gn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,Y),Vn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.__webglTexture,Re,Ht+gn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jt.__webglTexture,Re),Y!==0?F.blitFramebuffer(We,rt,We+Be,rt+Ce,Fe,dt,Fe+Be,dt+Ce,F.COLOR_BUFFER_BIT,F.NEAREST):Vn?F.copyTexSubImage3D(De,Re,Fe,dt,Ht+gn,We,rt,Be,Ce):F.copyTexSubImage2D(De,Re,Fe,dt,We,rt,Be,Ce);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Vn?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(De,Re,Fe,dt,Ht,Be,Ce,Le,Ct,gt,Rt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(De,Re,Fe,dt,Ht,Be,Ce,Le,Ct,Rt.data):F.texSubImage3D(De,Re,Fe,dt,Ht,Be,Ce,Le,Ct,gt,Rt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Re,Fe,dt,Be,Ce,Ct,gt,Rt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Re,Fe,dt,Rt.width,Rt.height,Ct,Rt.data):F.texSubImage2D(F.TEXTURE_2D,Re,Fe,dt,Be,Ce,Ct,gt,Rt);Se.pixelStorei(F.UNPACK_ROW_LENGTH,zt),Se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t),Se.pixelStorei(F.UNPACK_SKIP_PIXELS,mn),Se.pixelStorei(F.UNPACK_SKIP_ROWS,Kt),Se.pixelStorei(F.UNPACK_SKIP_IMAGES,ai),Re===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(De),Se.unbindTexture()},this.initRenderTarget=function(E){Je.get(E).__webglFramebuffer===void 0&&nt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?nt.setTextureCube(E,0):E.isData3DTexture?nt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?nt.setTexture2DArray(E,0):nt.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){z=0,U=0,oe=null,Se.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function $u(i,e){if(e===Ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xr||e===Za){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function xp(i){let e=new Map,t=new Map,n=i.clone();return _p(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function _p(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)_p(i.children[n],e.children[n],t)}var io=class extends Ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new al(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new al(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new _h(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=$i.extractUrlBase(e);a=$i.resolveURL(l,this.path)}else a=$i.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ur(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===wp){try{a[xt.KHR_BINARY_GLTF]=new vh(e)}catch(d){s&&s(d);return}r=JSON.parse(a[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Eh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case xt.KHR_MATERIALS_UNLIT:a[d]=new ih;break;case xt.KHR_DRACO_MESH_COMPRESSION:a[d]=new yh(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:a[d]=new Sh;break;case xt.KHR_MESH_QUANTIZATION:a[d]=new Mh;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function O_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Yt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nh=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ge(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Cn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Vs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new zs(u),l.distance=d;break;case"spot":l=new Ga(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},ih=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return wn}extendParams(e,t,n){let s=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Cn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},sh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},rh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pt(r,r)}return Promise.all(s)}},ah=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},oh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Cn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],Cn),Promise.all(s)}},dh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},fh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],Cn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},mh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},bh=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},xh=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},al=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},_h=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ni.TRIANGLES&&l.mode!==ni.TRIANGLE_STRIP&&l.mode!==ni.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let g of d){let v=new ot,p=new B,m=new Qt,y=new B(1,1,1),S=new Fs(g.geometry,g.material,h);for(let w=0;w<h;w++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&y.fromBufferAttribute(c.SCALE,w),S.setMatrixAt(w,v.compose(p,m,y));let _=null;for(let w in c)if(w==="_COLOR_0"){let M=c[w];S.instanceColor=new qi(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(_===null){let b=S.geometry;_=new Vt,_.name=b.name;for(let A in b.attributes)_.setAttribute(A,b.attributes[A]);for(let A in b.morphAttributes)_.morphAttributes[A]=b.morphAttributes[A];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let A of b.groups)_.addGroup(A.start,A.count,A.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),S.geometry=_}let M=c[w];_.setAttribute(w,new qi(M.array,M.itemSize,M.normalized))}Gt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},wp="glTF",no=12,vp={JSON:1313821514,BIN:5130562},vh=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,no),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-no,r=new DataView(e,no),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===vp.JSON){let l=new Uint8Array(e,no+a,o);this.content=n.decode(l)}else if(c===vp.BIN){let l=no+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let d=Ah[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=Ah[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],f=Yr[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let v=f.attributes[g],p=c[g];p!==void 0&&(v.normalized=p)}d(f)},o,l,Cn,h)})})}},Sh=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Mh=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},ol=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,g=e*l,v=g-l,p=-2*f+3*h,m=f-h,y=1-p,S=m-h+d;for(let _=0;_!==o;_++){let w=a[v+_+o],M=a[v+_+c]*u,b=a[g+_+o],A=a[g+_]*u;r[_]=y*w+S*M+p*b+m*A}return r}},U_=new Qt,wh=class extends ol{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return U_.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yp={9728:en,9729:Bt,9984:hc,9985:Wr,9986:Ys,9987:kn},Sp={33071:Zn,33648:Ar,10497:yi},Qu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},k_={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},eh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function B_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function $s(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function G_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function V_(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+th(t.attributes):e=i.indices+":"+th(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+th(i.targets[n]);return e}function th(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Th(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function H_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var W_=new ot,Eh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new O_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new ks(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Va(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ur(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $s(r,o,s),Ii(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load($i.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Qu[s.type],o=Yr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new bn(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Qu[s.type],l=Yr[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,p;if(f&&f!==d){let m=Math.floor(h/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(y);S||(v=new l(o,m*f,s.count*f/u),S=new Lr(v,f/u),t.cache.add(y,S)),p=new Dr(S,c,h%f/u,g)}else o===null?v=new l(s.count*c):v=new l(o,h,s.count*c),p=new bn(v,c,g);if(s.sparse!==void 0){let m=Qu.SCALAR,y=Yr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new y(a[1],S,s.sparse.count*m),M=new l(a[2],_,s.sparse.count*c);o!==null&&(p=new bn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let b=0,A=w.length;b<A;b++){let I=w[b];if(p.setX(I,M[b*c]),c>=2&&p.setY(I,M[b*c+1]),c>=3&&p.setZ(I,M[b*c+2]),c>=4&&p.setW(I,M[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=yp[h.magFilter]||Bt,u.minFilter=yp[h.minFilter]||kn,u.wrapS=Sp[h.wrapS]||yi,u.wrapT=Sp[h.wrapT]||yi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==Bt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(f,g){t.parse(h,f,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,g){let v=f;t.isImageBitmapLoader===!0&&(v=function(p){let m=new cn(p);m.needsUpdate=!0,f(m)}),t.load($i.resolveURL(h,r.path),v,void 0,g)})})}let d=u.then(function(h){return l===!0&&o.revokeObjectURL(c),Ii(h,a),h.userData.mimeType=a.mimeType||H_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Fr,On.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ps,On.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let d=s[xt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Cn),o.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,kt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);let u=r.alphaMode||eh.OPAQUE;if(u===eh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===eh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new pt(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==wn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wn){let d=r.emissiveFactor;o.emissive=new Ge().setRGB(d[0],d[1],d[2],Cn)}return r.emissiveTexture!==void 0&&a!==wn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Ii(d,r),t.associations.set(d,{materials:e}),r.extensions&&$s(s,d,r),d})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Mp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=V_(l),d=s[u];if(d)a.push(d.promise);else{let h;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Mp(new Vt,l,t),l.mode===ni.TRIANGLE_STRIP?h=h.then(f=>$u(f,Za)):l.mode===ni.TRIANGLE_FAN&&(h=h.then(f=>$u(f,Xr))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?B_(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let v=u[f],p=a[f],m,y=l[f];if(p.mode===ni.TRIANGLES||p.mode===ni.TRIANGLE_STRIP||p.mode===ni.TRIANGLE_FAN||p.mode===void 0){let S=r.isSkinnedMesh===!0,_=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");S&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&_?new Ca(v,y):new tn(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===ni.LINES)m=new Us(v,y);else if(p.mode===ni.LINE_STRIP)m=new Os(v,y);else if(p.mode===ni.LINE_LOOP)m=new Ia(v,y);else if(p.mode===ni.POINTS)m=new pi(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&G_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ii(m,r),p.extensions&&$s(s,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&$s(s,d[0],r),d[0];let h=new Nn;r.extensions&&$s(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(Qc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Gs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){o.push(d);let h=new ot;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Pa(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],g=s.samplers[f.sampler],v=f.target,p=v.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],v=d[3],p=d[4],m=[];for(let S=0,_=h.length;S<_;S++){let w=h[S],M=f[S],b=g[S],A=v[S],I=p[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let P=n._createAnimationTracks(w,M,b,A,I);if(P)for(let D=0;D<P.length;D++)m.push(P[D])}let y=new Zi(r,void 0,m);return Ii(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,W_)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,g=d[0];u.pivot=new B().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Nr:l.length>1?u=new Nn:l.length===1?u=l[0]:u=new Gt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Ii(u,r),r.extensions&&$s(n,u,r),r.matrix!==void 0){let d=new ot;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Nn;n.name&&(r.name=s.createUniqueName(n.name)),Ii(r,n),n.extensions&&$s(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){let h=c[u];h.parent!==null?r.add(xp(h)):r.add(h)}let l=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof On||h instanceof cn)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}bs[r.path]===bs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(bs[r.path]){case bs.weights:u=Ki;break;case bs.rotation:u=Yi;break;case bs.translation:case bs.scale:u=ms;break;default:n.itemSize===1?u=Ki:u=ms;break}let d=s.interpolation!==void 0?k_[s.interpolation]:Ds,h=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let v=new u(c[f]+"."+bs[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Th(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Yi?wh:ol;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function q_(i,e,t){let n=e.attributes,s=new Pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new B(c[0],c[1],c[2]),new B(l[0],l[1],l[2])),o.normalized){let u=Th(Yr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new B,c=new B;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let v=Th(Yr[h.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Fn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Mp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Ah[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return bt.workingColorSpace!==Cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),Ii(i,e),q_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?z_(i,e.targets,t):i})}var cl=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var y=new Uint8Array(m.length),S=0;S<m.length;++S){var _=m.charCodeAt(S);y[S]=_>96?_-97:_>64?_-39:_+4}for(var w=0,S=0;S<m.length;++S)y[w++]=y[S]<60?n[y[S]]:(y[S]-60)*64+y[++S];return y.buffer.slice(0,w)}function c(m,y,S,_,w,M,b){var A=m.exports.sbrk,I=_+3&-4,P=A(I*w),D=A(M.length),N=new Uint8Array(m.exports.memory.buffer);N.set(M,D);var H=y(P,_,w,D,M.length);if(H==0&&b&&b(P,I,w),S.set(N.subarray(P,P+_*w)),A(P-A(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function f(m){var y={object:new Worker(m),pending:0,requests:{}};return y.object.onmessage=function(S){var _=S.data;y.pending-=_.count,y.requests[_.id][_.action](_.value),delete y.requests[_.id]},y}function g(m){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),S=new Blob([y],{type:"text/javascript"}),_=URL.createObjectURL(S),w=d.length;w<m;++w)d[w]=f(_);for(var w=m;w<d.length;++w)d[w].object.postMessage({});d.length=m,URL.revokeObjectURL(_)}function v(m,y,S,_,w){for(var M=d[0],b=1;b<d.length;++b)d[b].pending<M.pending&&(M=d[b]);return new Promise(function(A,I){var P=new Uint8Array(S),D=++h;M.pending+=m,M.requests[D]={resolve:A,reject:I},M.object.postMessage({id:D,count:m,size:y,source:P,mode:_,filter:w},[P.buffer])})}function p(m){var y=m.data;self.ready.then(function(S){if(!y.id)return self.close();try{var _=new Uint8Array(y.count*y.size);c(S,S.exports[y.mode],_,y.count,y.size,y.source,S.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:_},[_.buffer])}catch(w){self.postMessage({id:y.id,count:y.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,y,S,_,w){c(r,r.exports.meshopt_decodeVertexBuffer,m,y,S,_,r.exports[l[w]])},decodeIndexBuffer:function(m,y,S,_){c(r,r.exports.meshopt_decodeIndexBuffer,m,y,S,_)},decodeIndexSequence:function(m,y,S,_){c(r,r.exports.meshopt_decodeIndexSequence,m,y,S,_)},decodeGltfBuffer:function(m,y,S,_,w,M){c(r,r.exports[u[w]],m,y,S,_,r.exports[l[M]])},decodeGltfBufferAsync:function(m,y,S,_,w){return d.length>0?v(m,y,S,u[_],l[w]):a.then(function(){var M=new Uint8Array(m*y);return c(r,r.exports[u[_]],M,m,y,S,r.exports[l[w]]),M})}}})();var Ze=Object.freeze({EXTERIOR:"exterior",STARTING:"starting",REPLAY_PENDING:"replay-pending",PLAYING:"playing",ENDED:"ended",RETRY:"retry"});function X_(i){if(!i||typeof i!="object")return null;let e=typeof i.replayStartSec=="number"&&Number.isFinite(i.replayStartSec)&&i.replayStartSec>=0?i.replayStartSec:null,t=typeof i.durationSec=="number"?i.durationSec:i.duration,n=typeof t=="number"&&Number.isFinite(t)&&t>0?t:null;return e===null||n!==null&&e>=n?null:{replayStartSec:e,durationSec:n}}function Ap(i,e){let t=i+1.25;return Number.isFinite(e)&&e>0?Math.min(Math.max(i+.1,e-.02),t):t}function j_(i,e){return Number.isFinite(i)&&Number.isFinite(e)&&i>=0&&e>=0&&Math.abs(i-e)<=.12}function K_(i,e,t=NaN){if(!Number.isFinite(i)||!Number.isFinite(e)||i<0||e<0)return!1;let n=e<=.05?0:Math.max(.05,e-.12),s=Math.min(e+.6,Ap(e,t));return i>=n&&i<=s}function so(i,e,t){if(!Number.isFinite(i)||!Number.isFinite(e))return!1;let n=e<=.05?0:Math.max(.05,e-.12),s=Ap(e,t);return i>=n&&i<=s}function Tp({video:i,roomStillImg:e,stillCanvas:t,videoUrl:n,delivery:s,timingUrl:r,roomStillUrl:a,onStateChange:o,onFeedbackMessage:c,onAnnounce:l}){let u=Ze.EXTERIOR,d=0,h=null,f=null,g=0,v=!1,p=!1,m=!1,y=!1,S=!1,_=null,w=null,M=null,b=0,A=0,I=!1,P=0,D=null;function N(x){u=x,typeof o=="function"&&o(x)}function H(x){typeof c=="function"&&c(x||"")}function R(x){typeof l=="function"&&x&&l(x)}function V(){let x=y&&p,j=y&&!p&&m;e&&(e.hidden=!x),t&&(t.hidden=!j)}function z(x){y=!!x,V()}function U(){if(!(!t||!i||i.readyState<2||i.videoWidth<=0||i.videoHeight<=0))try{t.width=i.videoWidth,t.height=i.videoHeight;let x=t.getContext("2d");x&&(x.drawImage(i,0,0,t.width,t.height),m=!0,y&&V())}catch{}}function oe(){b&&(window.clearTimeout(b),b=0)}function $(){A&&(window.clearTimeout(A),A=0,H(""))}function ie(x){if(A||I)return;let j=i.currentTime;A=window.setTimeout(()=>{if(!(x!==h||I)){if(x.handoverCommitted){if(i.readyState>=3||Math.abs(i.currentTime-j)>=.01||i.ended){$();return}if(!i.paused&&!i.seeking){let G=s?.relieve(i);G&&le(x,G)}}H(x.mode==="knock"&&!x.handoverCommitted?"\u6B63\u5728\u958B\u9580\uFF0C\u8ACB\u7A0D\u5019\u2026":"\u5F71\u7247\u7DE9\u885D\u4E2D\uFF0C\u8ACB\u7A0D\u5019\u2026")}},750)}function le(x,j){let G=x.restoreSec=g=i.currentTime,q=++P,ne=()=>{q!==P||x!==h||(S=!0,x.mode==="replay"?ce("\u8ACB\u518D\u6309\u4E00\u6B21\u91CD\u64AD",{keepRoomStill:!0}):W("\u518D\u6572\u4E00\u4E0B\uFF0C\u7E7C\u7E8C\u807D\u795D\u798F"))};try{if(t&&i.readyState>=2&&(U(),m))try{i.poster=t.toDataURL("image/jpeg",.9)}catch{}f=j,i.src=j,i.load();try{i.currentTime=G}catch{}be(x.gen),i.play()?.catch(ne)}catch{ne()}}function Ee(x){if(x){if(x.reserveTimer&&(window.clearTimeout(x.reserveTimer),x.reserveTimer=0),x.vfcId&&typeof i.cancelVideoFrameCallback=="function"){try{i.cancelVideoFrameCallback(x.vfcId)}catch{}x.vfcId=0}x.rafId&&(window.cancelAnimationFrame(x.rafId),x.rafId=0),x.waitingForFrame=!1}}function me(){d+=1,P+=1,I=!1,oe(),$(),h&&(h.cancelled=!0,Ee(h),h=null),D=null}function W(x){s&&h?.handoverCommitted&&(g=h.restoreSec??i.currentTime,g>0&&(x="\u9023\u7DDA\u4E2D\u65B7\uFF0C\u518D\u6572\u4E00\u4E0B\u5C31\u80FD\u7E7C\u7E8C\u807D")),me();try{i.pause()}catch{}z(!1),H(x),N(Ze.RETRY),R(x)}function ce(x,{keepRoomStill:j=!0}={}){me();try{i.pause()}catch{}z(j),H(x||""),N(Ze.ENDED),R(x||"\u756B\u9762\u770B\u5B8C\u4E86\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3")}function de(x){if(!(x!==d||!h||h.gen!==x||h.cancelled)){if(S=!0,h.mode==="replay"){ce("\u5F71\u7247\u9023\u7DDA\u4E0D\u7A69\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0});return}W("\u5F71\u7247\u9023\u7DDA\u4E0D\u7A69\uFF0C\u8ACB\u518D\u6572\u4E00\u6B21")}}function be(x){oe(),!(x!==d||I)&&(b=window.setTimeout(()=>{b=0,de(x)},h?.handoverCommitted?12e3:6500))}function k(){if(_)return Promise.resolve(_);if(w)return w;let x=typeof AbortController=="function"?new AbortController:null,j=!1,G=0,q=null,ne=null,ge=()=>{G&&(window.clearTimeout(G),G=0),w===q&&(w=null),M===ne&&(M=null)};return q=new Promise(Ae=>{let $e=Ue=>{j||(j=!0,ge(),Ae(Ue))};ne=()=>{if(x)try{x.abort()}catch{}$e(null)},M=ne,G=window.setTimeout(()=>{G=0,ne()},12e3);let ue;try{ue=x?fetch(r,{signal:x.signal}):fetch(r)}catch{$e(null);return}Promise.resolve(ue).then(Ue=>{if(!Ue||!Ue.ok)throw new Error(`HTTP ${Ue?Ue.status:"unknown"}`);return Ue.json()}).then(Ue=>{let it=X_(Ue);if(!it)throw new Error("Invalid visit timing payload");j||(_=it),$e(it)}).catch(()=>{$e(null)})}),w=q,q}function re(){e&&e.naturalWidth>0&&(p=!0,y&&V())}function fe(){p=!1,y&&V()}function Me(x="door"){let j=u===Ze.EXTERIOR?s?.select(i,x)??n:f??n;if(f!==j&&i){f=j,S=!1,i.preload="auto",i.src=j;try{i.load()}catch{}}e&&a&&!v&&(v=!0,e.addEventListener("load",re,{once:!0}),e.addEventListener("error",fe,{once:!0}),e.src=a)}function Xe(x="walk"){u===Ze.EXTERIOR&&(Me(x),k())}function Ke(x){!x||x.gen!==d||x.cancelled||x.handoverCommitted||I||i.paused||i.readyState<2||i.seeking||x.mode==="replay"&&(!x.seekVerified||!so(i.currentTime,x.targetSec,i.duration))||(Ee(x),x.handoverCommitted=!0,D=i.currentTime,be(x.gen),$(),z(!1),H(""),N(Ze.PLAYING),R(x.mode==="replay"?"\u518D\u770B\u4E00\u6B21\u8056\u8A95\u8001\u516C\u516C":"\u8056\u8A95\u8001\u516C\u516C\u6253\u958B\u9580"))}function J(){let x=h;if(!x||x.gen!==d||x.cancelled||x.handoverCommitted||x.waitingForFrame||I||!x.playingFired||i.paused||i.ended||i.readyState<2||i.seeking||x.mode==="replay"&&(!x.seekVerified||!so(i.currentTime,x.targetSec,i.duration)))return;x.waitingForFrame=!0;let j=typeof i.requestVideoFrameCallback=="function",G=q=>{x.rafId=window.requestAnimationFrame(()=>{if(x.rafId=0,!(x.gen!==d||x.cancelled||x.handoverCommitted)){if(q>1){G(q-1);return}if(i.paused||i.ended||i.readyState<2||i.seeking||x.mode==="replay"&&(!x.seekVerified||!so(i.currentTime,x.targetSec,i.duration))){Ee(x);return}Ke(x)}})};j?(x.vfcId=i.requestVideoFrameCallback(()=>{if(x.vfcId=0,!(x.gen!==d||x.cancelled||x.handoverCommitted)){if(i.paused||i.ended||i.seeking||i.readyState<2||x.mode==="replay"&&(!x.seekVerified||!so(i.currentTime,x.targetSec,i.duration))){Ee(x),J();return}Ke(x)}}),G(2)):G(1)}function _e(x,j,G){return{gen:x,mode:j,targetSec:G,playingFired:!1,seekRequested:!1,seekVerified:j==="knock",seekFallbackRetried:!1,waitingForFrame:!1,handoverCommitted:!1,cancelled:!1,vfcId:0,rafId:0}}function ye(x){return!x||x.mode!=="replay"||!x.seekRequested?!1:x.seekVerified?so(i.currentTime,x.targetSec,i.duration):K_(i.currentTime,x.targetSec,i.duration)}function He(){ce("\u5F71\u7247\u8DF3\u8F49\u5931\u6557\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0})}function ke(x){if(!(x.targetSec<=3&&i.currentTime<x.targetSec&&(i.currentTime<.1||x.seekFallbackRetried&&!i.paused))){if(!x.seekFallbackRetried&&i.readyState>=1){x.seekFallbackRetried=!0;try{i.currentTime=x.targetSec;return}catch{}}He()}}function ut(x){return x.mode==="replay"&&i.readyState>=1&&Number.isFinite(i.duration)&&i.duration>0&&x.targetSec>=i.duration-.05?(ce("\u66AB\u6642\u7121\u6CD5\u91CD\u64AD\u9019\u6BB5\u756B\u9762\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0}),!0):!1}function je(){if(!_)return null;let x=_.replayStartSec;return Number.isFinite(i.duration)&&i.duration>0&&x>=i.duration-.05?null:x}function st(){if(u!==Ze.EXTERIOR&&u!==Ze.RETRY)return!1;Me(),_||k(),me();let j=_e(d,"knock",g);if(g>0&&(j.restoreSec=g),h=j,z(!1),H(""),N(Ze.STARTING),R("\u6B63\u5728\u6572\u9580"),S||i.error){S=!1;try{i.load()}catch{}}if(g>0||i.readyState>=1&&i.currentTime>.05)try{i.currentTime=g}catch{}if(ie(j),s&&!g&&i.buffered&&(i.networkState===2||i.networkState===3)&&ct()<14&&!tt()&&i.duration!==0){try{i.play()?.catch(()=>{}),i.pause()}catch{return wt(j),!0}F(j)}else wt(j);return!0}function ct(){let x=i.buffered;return x.length&&x.start(0)<=.12?x.end(0):0}function tt(){return i.readyState===4&&i.buffered.length===0}function F(x){let j=performance.now(),G=ct(),q=G,ne=j;x.prefilling=!0,oe();let ge=()=>{if(x.reserveTimer=0,x!==h||x.cancelled||I)return;let Ae=performance.now(),$e=(Ae-j)/1e3,ue=ct();ue>q+.05&&(ne=Ae,q=ue);let Ue=(ue-G)/Math.max(.1,$e),it=i.readyState>=3&&Ae-ne<430&&s.coversOpening?.(ue,Ue),Pe=$e>=1&&(it||ue>=7&&Ue>4||ue>=8.5&&Ue>=1.15),Ve=$e>=3&&tt();if(ue>=14||Pe||Ve||$e>=18||i.networkState===1&&Ae-ne>950||Ae-ne>=6e3){x.prefilling=!1,wt(x);return}x.reserveTimer=window.setTimeout(ge,200)};ge()}function wt(x){be(x.gen);let j=P;try{let G=i.play();G&&typeof G.then=="function"&&G.then(()=>{j===P&&!i.paused&&i.readyState>=2&&(x.playingFired=!0,J())},()=>{j===P&&W("\u9580\u66AB\u6642\u6C92\u6709\u56DE\u61C9\uFF0C\u518D\u6572\u4E00\u6B21")})}catch{j===P&&W("\u9580\u66AB\u6642\u6C92\u6709\u56DE\u61C9\uFF0C\u518D\u6572\u4E00\u6B21")}}function Mt(){if(u!==Ze.ENDED)return!1;Me();let x=je();if(x===null)return k(),U(),z(p||m),H("\u66AB\u6642\u9084\u6C92\u6E96\u5099\u597D\u91CD\u64AD\uFF0C\u8ACB\u518D\u770B\u4E00\u6B21"),N(Ze.ENDED),R("\u66AB\u6642\u9084\u6C92\u6E96\u5099\u597D\u91CD\u64AD\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3"),!1;g=0,U(),me();let j=d,G=_e(j,"replay",x);if(h=G,z(!0),H(""),N(Ze.REPLAY_PENDING),R("\u518D\u770B\u4E00\u6B21"),S||i.error){S=!1;try{i.load()}catch{}}try{i.currentTime=x,i.readyState>=1&&(G.seekRequested=!0)}catch{}G.seekRequested&&i.readyState>=1&&!i.seeking&&ye(G)&&(G.seekVerified=!0),be(j),ie(G);let q=P;try{let ne=i.play();ne&&typeof ne.then=="function"&&ne.then(()=>{q===P&&!i.paused&&i.readyState>=2&&(G.playingFired=!0,G.mode==="replay"&&G.seekRequested&&!G.seekVerified&&!i.seeking&&ye(G)&&(G.seekVerified=!0),J())},()=>{q===P&&ce("\u66AB\u6642\u7121\u6CD5\u64AD\u653E\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0})})}catch{q===P&&ce("\u66AB\u6642\u7121\u6CD5\u64AD\u653E\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0})}return!0}function ft(){h&&(P+=1,I=!0,oe(),$(),Ee(h),i.pause())}async function Se(){if(!I||!h)return!0;let x=h,j=++P;if(I=!1,D=i.currentTime,x.prefilling)return ie(x),F(x),!0;be(x.gen),ie(x);try{return i.paused&&await i.play(),j!==P||x!==h?null:(x.handoverCommitted||(!i.paused&&i.readyState>=2&&(x.playingFired=!0),J()),!0)}catch{return j!==P||x!==h?null:(I=!0,oe(),$(),!1)}}function Xt(){g=0,s&&i.removeAttribute?.("poster"),me();try{i.pause()}catch{}if(i.readyState>=1)try{i.currentTime=0}catch{}z(!1),H(""),N(Ze.EXTERIOR)}function Je(x){if(x.mode!=="replay"||x.seekVerified||x.seekRequested||i.readyState<1)return!1;if(ut(x))return!0;if(j_(i.currentTime,x.targetSec))x.seekRequested=!0,i.seeking||(x.seekVerified=!0);else try{i.currentTime=x.targetSec,x.seekRequested=!0}catch{}return!1}function nt(x){return x.seekRequested?!0:i.readyState<1||Je(x)?!1:x.seekVerified}function C(){let x=h;if(x?.restoreSec!=null&&!x.cancelled){if(Math.abs(i.currentTime-x.restoreSec)>.08)try{i.currentTime=x.restoreSec}catch{ee()}return}if(!(!x||x.gen!==d||x.cancelled||x.handoverCommitted)){if(x.mode==="replay"){if(ut(x))return;Je(x)}else if(i.currentTime>.75&&i.readyState>=1)try{i.currentTime=0}catch{}}}function T(){let x=h;if(!(!x||x.gen!==d||x.cancelled||x.handoverCommitted)){if(x.mode==="replay"){if(i.seeking||!nt(x))return;ye(x)?(x.seekVerified=!0,J()):ke(x);return}J()}}function X(){let x=h;if(!(!x||x.gen!==d||x.cancelled||x.handoverCommitted)){if(x.mode==="replay"){if(!nt(x))return;!x.seekVerified&&!i.seeking&&ye(x)&&(x.seekVerified=!0)}J()}}function xe(){let x=h;if(!(!x||x.gen!==d||x.cancelled)&&!x.prefilling){if(x.restoreSec!=null){if(i.currentTime+.08<x.restoreSec){try{i.currentTime=x.restoreSec}catch{ee()}return}x.restoreSec=null,i.removeAttribute?.("poster"),g=0}if(x.handoverCommitted){D=i.currentTime,be(x.gen),$();return}if(x.playingFired=!0,x.mode==="replay"&&!i.seeking){if(!nt(x))return;if(!ye(x)){ke(x);return}x.seekVerified=!0}J()}}function ae(){let x=h;if(!(!x||x.gen!==d||x.cancelled)){if(u===Ze.REPLAY_PENDING){if(!i.seeking){if(!nt(x))return;if(!ye(x)){ke(x);return}x.playingFired&&(x.seekVerified=!0,J())}return}if(u===Ze.STARTING){J();return}u===Ze.PLAYING&&!i.paused&&(D===null||Math.abs(i.currentTime-D)>=.01)&&(D=i.currentTime,be(x.gen),(i.readyState>=3||s&&x.restoreSec==null)&&$())}}function he(){let x=h;!x||x.gen!==d||x.cancelled||x.prefilling||((!x.handoverCommitted||i.readyState<3)&&ie(x),b||be(x.gen))}function we(){let x=h;if(!(!x||x.gen!==d||x.cancelled)){if(!x.handoverCommitted){x.mode==="replay"?He():(S=!0,W("\u5F71\u7247\u66AB\u6642\u7121\u6CD5\u64AD\u653E\uFF0C\u518D\u6572\u4E00\u6B21"));return}U(),me(),z(!1),H(""),N(Ze.ENDED),R("\u756B\u9762\u770B\u5B8C\u4E86\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3"),_||k()}}function ee(){S=!0;let x=h;if(!(!x||x.gen!==d||x.cancelled)){if(x.mode==="replay"){ce("\u5F71\u7247\u8F09\u5165\u5931\u6557\uFF0C\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u6216\u56DE\u6751\u53E3",{keepRoomStill:!0});return}W("\u5F71\u7247\u8F09\u5165\u5931\u6557\uFF0C\u518D\u6572\u4E00\u6B21")}}let se=[["loadedmetadata",C],["seeked",T],["loadeddata",X],["canplay",X],["playing",xe],["timeupdate",ae],["waiting",he],["stalled",he],["ended",we],["error",ee]];for(let x=0;x<se.length;x+=1){let[j,G]=se[x];i.addEventListener(j,G)}function Te(){Xt(),M&&M(),e&&(e.removeEventListener("load",re),e.removeEventListener("error",fe));for(let x=0;x<se.length;x+=1){let[j,G]=se[x];i.removeEventListener(j,G)}}return{prefetchAtBend:Xe,startKnock:st,startReplay:Mt,pauseForBackground:ft,resumeFromBackground:Se,reset:Xt,dispose:Te,getState:()=>u,canKnock:()=>u===Ze.EXTERIOR||u===Ze.RETRY,isIndoorActive:()=>u===Ze.STARTING||u===Ze.REPLAY_PENDING||u===Ze.PLAYING||u===Ze.ENDED}}function Y_(i){let e=0,t=0;for(let n of i.getEntriesByType?.("resource")??[])n.transferSize>0&&n.encodedBodySize>=25e4&&n.responseEnd-n.responseStart>=20&&(e+=n.encodedBodySize,t+=n.responseEnd-n.responseStart);return t?e*8/(t*1e3):null}function J_(i){let e=i.buffered;return!e?.length||e.start(0)>.12?0:e.end(0)}function Ep(i,e,t=globalThis.navigator?.connection,n=globalThis.performance){let s=i,r;return{select(a,o){if(s===e)return s;let c=n.now(),l=J_(a);if(r){if(l<42){let u=(c-r.now)*.001,d=(l-r.end)/Math.max(u,.01),h=a.networkState===2||l>r.end;o==="door"?l<3&&u>=3&&(s=e):u>=3.25&&h&&d<(r.end<5?.62:.9)&&(s=e)}}else{let u=Y_(n);(t?.saveData||/^(slow-2g|2g)$/.test(t?.effectiveType)||u!==null&&u<3.05||u===null&&(t?.effectiveType==="3g"||t?.downlink>0&&t.downlink<1.1))&&(s=e)}return r={now:c,end:l},s},coversOpening(a,o){return s===e&&o>=1&&a>=3.55&&a+6*Math.min(o,1.4)>=11.2},relieve(a){return s===e||a.duration-a.currentTime<4?null:(s=e,s)}}}var Rp=Object.freeze(["\u9806\u66A2","\u6709\u505C\u9813\u6216\u756B\u9762\u8DF3\u52D5","\u5C1A\u672A\u5207\u63DB"]),Rh=200,Z_=12,$_=16,Cp=64,Pp=32,Ip="assets/visit-santa3d.mp4",Q_=864e5,ev=6e4;function Qs(i,e=2){if(typeof i!="number"||!Number.isFinite(i))return null;let t=10**e;return Math.round(i*t)/t}function Ch(i,e,t=3){return typeof i!="number"||!Number.isFinite(i)||i<0||i>e?null:Qs(i,t)}function Lp(i,e){return typeof i!="string"?"":i.trim().replace(/[\x00-\x1f\x7f]/g,"").slice(0,e)}function ro(i,e,t){for(i.push(e);i.length>t;)i.shift()}function ao(i){if(!Array.isArray(i)||i.length===0)return null;let e=i.filter(n=>typeof n=="number"&&Number.isFinite(n)).sort((n,s)=>n-s);if(e.length===0)return null;let t=Math.floor(e.length/2);return e.length%2===1?e[t]:(e[t-1]+e[t])*.5}function Ih(i,e){return typeof i=="number"&&typeof e=="number"&&i>e?"landscape":"portrait"}function Ph(i){if(typeof i!="string"||!i)return"";let e=i.indexOf("assets/");return e>=0?i.slice(e).split(/[?#]/)[0]:i.split(/[?#]/)[0]}function tv(i){if(!/^(?:0|[1-9]\d{0,2})$/.test(i))return!1;let e=Number(i);return e>=0&&e<=255}function nv(i){if(typeof i!="string"||!i)return!1;if(i==="127.0.0.1")return!0;let e=i.split(".");if(e.length!==4||!e.every(tv))return!1;let t=Number(e[0]),n=Number(e[1]);return t===10||t===172&&n>=16&&n<=31||t===192&&n===168}function iv(i){if(!i||typeof i.href!="string")return null;let e,t;try{e=new URL(i.href),t=new URL("ipad-check",e)}catch{return null}return e.protocol!=="http:"&&e.protocol!=="https:"||!nv(e.hostname)||t.origin!==e.origin||!/^\/[A-Za-z0-9_-]{24}\/(?:prototype\/)?ipad-check$/.test(t.pathname)?null:t.href}function sv(i){let e=typeof window<"u"&&typeof window.Event=="function"?window.Event:typeof Event=="function"?Event:null;return!!(e&&i instanceof e&&i.type==="click"&&i.isTrusted===!0)}function Lh(i=typeof navigator<"u"?navigator:null,e=typeof window<"u"?window:null){let t=i&&typeof i.userAgent=="string"?i.userAgent:"",n=i&&typeof i.platform=="string"?i.platform:"",s=i&&typeof i.maxTouchPoints=="number"&&Number.isFinite(i.maxTouchPoints)?Math.max(0,Math.min(20,Math.trunc(i.maxTouchPoints))):0,r=!1;if(e&&typeof e.matchMedia=="function")try{r=!!e.matchMedia("(pointer: coarse)").matches}catch{r=!1}let a=s>0||r||!!(e&&"ontouchstart"in e),o=/Safari\//i.test(t)&&!/CriOS|FxiOS|EdgiOS|OPiOS|Chrome|Chromium|Edg|OPR|Firefox|Fennec|SamsungBrowser|UCBrowser|DuckDuckGo/i.test(t),c=/\biPad\b/i.test(t)||n==="iPad"||(/Macintosh/i.test(t)||n==="MacIntel")&&s>1,l=e&&typeof e.devicePixelRatio=="number"&&Number.isFinite(e.devicePixelRatio)?e.devicePixelRatio:1,u=Math.max(.25,Math.min(8,Qs(l,2)||1)),d="desktop-or-other";return c&&a&&(d=o?"safari-ipad-like-touch":"ipad-like-touch-non-safari"),{hasTouch:a,maxTouchPoints:s,isSafari:o,isAppleTabletLike:c,devicePixelRatio:u,environmentHint:d}}function Dp(){let i=typeof window<"u"&&typeof window.innerWidth=="number"&&window.innerWidth>0?Math.round(window.innerWidth):1,e=typeof window<"u"&&typeof window.innerHeight=="number"&&window.innerHeight>0?Math.round(window.innerHeight):1;return{width:Math.max(1,Math.min(16384,i)),height:Math.max(1,Math.min(16384,e)),orientation:Ih(i,e)}}function Np(){return{walkCount:0,completedCount:0,frameDeltasMs:[],renderCalls:[],renderTriangles:[]}}function Fp(i){let e=i.frameDeltasMs.filter(r=>typeof r=="number"&&Number.isFinite(r)&&r>0),t=ao(e),n=t!==null&&t>0?Qs(t,2):null,s=n!==null&&n>0?Qs(1e3/n,2):null;return{walkCount:i.walkCount,completedCount:i.completedCount,sampleCount:i.frameDeltasMs.length,frameDeltasMs:i.frameDeltasMs.slice(),medianDeltaMs:n,medianFps:s,...i.renderCalls.length?{callsMed:ao(i.renderCalls),callsMax:Math.max(...i.renderCalls),trisMed:ao(i.renderTriangles),trisMax:Math.max(...i.renderTriangles)}:{}}}function Op(i){return i.medianFps===null?i.walkCount>0?`\u5DF2\u8D70 ${i.walkCount} \u6B21\uFF08\u7121\u6709\u6548\u5E40\u9593\u9694\uFF09`:"\u5C1A\u672A\u6B65\u884C":`${i.medianFps} fps\uFF08\u4E2D\u4F4D delta ${i.medianDeltaMs} ms\uFF0C${i.sampleCount} \u5E40\uFF0C\u5B8C\u6210 ${i.completedCount} \u6B21\uFF09`}function Jr(i){return typeof i=="number"&&Number.isFinite(i)?`${i.toFixed(2)}s`:"\u2014"}function rv(i){return i.environmentHint==="safari-ipad-like-touch"?"Safari \u985E iPad \u89F8\u63A7\u7279\u5FB5\uFF08\u50C5\u4F9D\u700F\u89BD\u5668\u7279\u5FB5\u5224\u65B7\uFF0C\u975E\u5BE6\u6A5F\u8B49\u660E\uFF09":i.environmentHint==="ipad-like-touch-non-safari"?"\u975E Safari \u985E iPad \u89F8\u63A7\u7279\u5FB5\uFF08\u50C5\u4F9D\u700F\u89BD\u5668\u7279\u5FB5\u5224\u65B7\uFF0C\u975E\u5BE6\u6A5F\u8B49\u660E\uFF09":"\u684C\u9762\u6216\u5176\u4ED6\u700F\u89BD\u5668\u8A3A\u65B7\u74B0\u5883"}function av({name:i,legendText:e,options:t,fieldAttr:n,onChange:s}){let r=document.createElement("fieldset");r.className="ipad-check-fieldset",r.dataset.ipadField=n;let a=document.createElement("legend");a.className="ipad-check-legend",a.textContent=e,r.appendChild(a);let o=document.createElement("div");o.className="ipad-check-choices";let c=[];for(let l=0;l<t.length;l+=1){let u=t[l],d=document.createElement("label");d.className="ipad-check-choice";let h=document.createElement("input");h.type="radio",h.name=i,h.value=u,h.required=!0,h.addEventListener("change",()=>{h.checked&&s(u)});let f=document.createElement("span");f.textContent=u,d.appendChild(h),d.appendChild(f),o.appendChild(d),c.push(h)}return r.appendChild(o),{fieldset:r,inputs:c}}function Up({stageEl:i,videoEl:e,videoUrl:t=Ip,nowFn:n=()=>performance.now()}){let s=Dp(),r=Ph(t)||Ip,a=!1,o=!1,c=null,l=!1,u="loading",d="exterior",h=null,f=null,g={first:Np(),second:Np()},v={videoAsset:r,routeCount:0,initialStarts:0,initialCompletes:0,replayStarts:0,replayEnds:0,replayCompletes:0,currentConsecutiveReplays:0,maxConsecutiveReplays:0,threeConsecutiveReplaysAchieved:!1,sameVideoVerified:!1,lastInitial:null,replays:[]},p=null,m="",y={initialOrientation:s.orientation,initialWidth:s.width,initialHeight:s.height,currentOrientation:s.orientation,currentWidth:s.width,currentHeight:s.height,transitionCount:0,transitions:[]},S={ipadModel:"",ipadosVersion:""},_={rotationImpression:""},w=!1,M=!1,b=null,A=null,I=null,P=null,D=null,N=null,H=null,R=null,V=null,z=null,U=Object.create(null);function oe(){return n()}function $(J){if(e&&J!==e)return!1;let _e=Ph(J&&(J.currentSrc||J.src)||r);return!!_e&&_e===(m||r)}function ie(J){return!J||typeof J.currentTime!="number"?null:Ch(J.currentTime,3600,3)}function le(J){return!J||typeof J.duration!="number"||J.duration<=0?null:Ch(J.duration,3600,3)}function Ee(){let J=Fp(g.first),_e=Fp(g.second),ye=Lh();return{schemaVersion:1,recordedAtIso:new Date().toISOString(),navigationToEntryMs:c,walkLegs:{first:J,second:_e},visit:{videoAsset:v.videoAsset,routeCount:v.routeCount,initialStarts:v.initialStarts,initialCompletes:v.initialCompletes,replayStarts:v.replayStarts,replayEnds:v.replayEnds,replayCompletes:v.replayCompletes,currentConsecutiveReplays:v.currentConsecutiveReplays,maxConsecutiveReplays:v.maxConsecutiveReplays,threeConsecutiveReplaysAchieved:v.threeConsecutiveReplaysAchieved,sameVideoVerified:v.sameVideoVerified,lastInitial:v.lastInitial?{...v.lastInitial}:null,replays:v.replays.map(He=>({...He}))},viewport:{initialOrientation:y.initialOrientation,initialWidth:y.initialWidth,initialHeight:y.initialHeight,currentOrientation:y.currentOrientation,currentWidth:y.currentWidth,currentHeight:y.currentHeight,transitionCount:y.transitionCount,transitions:y.transitions.map(He=>({...He}))},clientCapabilities:ye,manualInfo:{ipadModel:Lp(S.ipadModel,Cp),ipadosVersion:Lp(S.ipadosVersion,Pp)},subjective:{rotationImpression:_.rotationImpression}}}function me(J,_e){H&&(H.dataset.statusKind=J,H.textContent=_e)}function W(){if(!M||!a)return;let J=Ee();if(U.navToEntry&&(U.navToEntry.textContent=J.navigationToEntryMs!==null?`${J.navigationToEntryMs} ms`:"\u5C1A\u672A\u5B8C\u6210"),U.legFirstFps&&(U.legFirstFps.textContent=Op(J.walkLegs.first)),U.legSecondFps&&(U.legSecondFps.textContent=Op(J.walkLegs.second)),U.routeCount&&(U.routeCount.textContent=`${J.visit.routeCount} \u6B21`),U.replayProgress){let _e=Math.min(J.visit.currentConsecutiveReplays,3),ye=J.visit.threeConsecutiveReplaysAchieved?`\uFF08\u5DF2\u9054\u6210\u5BA4\u5167\u9023\u7E8C\u5B8C\u6574\u91CD\u64AD 3 \u6B21\uFF0C\u6700\u9AD8\u9023\u7E8C ${J.visit.maxConsecutiveReplays} \u6B21\uFF09`:"\uFF08\u9700\u65BC\u5BA4\u5167\u9023\u7E8C\u5B8C\u6574\u91CD\u64AD 3 \u6B21\uFF09";U.replayProgress.textContent=`${_e}/3${ye}`}if(U.replaySummary){let _e=J.visit.replayStarts===0?"\u5C1A\u672A\u91CD\u64AD":J.visit.sameVideoVerified?"\u662F":"\u5426";U.replaySummary.textContent=`\u958B\u59CB ${J.visit.replayStarts} \u6B21\uFF0F\u5B8C\u6574 ${J.visit.replayCompletes} \u6B21\uFF0F\u7D50\u675F ${J.visit.replayEnds} \u6B21\uFF08\u540C\u652F\u5F71\u7247\uFF1A${_e}\uFF09`}if(U.videoTimes){let _e=J.visit.lastInitial?`\u521D\u59CB ${Jr(J.visit.lastInitial.playTimeSec)} \u2192 ${Jr(J.visit.lastInitial.endTimeSec)}\uFF08\u5168\u9577 ${Jr(J.visit.lastInitial.durationSec)}\uFF09`:"\u521D\u59CB \u2014",ye=J.visit.replays.length>0?J.visit.replays[J.visit.replays.length-1]:null,He=ye?`\u6700\u8FD1\u91CD\u64AD #${ye.index}\uFF08${ye.status}\uFF09${Jr(ye.playTimeSec)} \u2192 ${Jr(ye.endTimeSec)}`:"\u91CD\u64AD \u2014";U.videoTimes.textContent=`${_e}\uFF1B${He}`}if(U.orientationSummary&&(U.orientationSummary.textContent=`\u521D\u59CB ${J.viewport.initialOrientation}\uFF08${J.viewport.initialWidth}\xD7${J.viewport.initialHeight}\uFF09\uFF5C\u76EE\u524D ${J.viewport.currentOrientation}\uFF08${J.viewport.currentWidth}\xD7${J.viewport.currentHeight}\uFF09\uFF5C\u5207\u63DB ${J.viewport.transitionCount} \u6B21`),U.orientationList)if(U.orientationList.textContent="",J.viewport.transitions.length===0){let _e=document.createElement("li");_e.textContent="\u76EE\u524D\u5C1A\u672A\u5207\u63DB\u6A6B\u76F4\u5411",U.orientationList.appendChild(_e)}else for(let _e=0;_e<J.viewport.transitions.length;_e+=1){let ye=J.viewport.transitions[_e],He=document.createElement("li");He.textContent=`#${_e+1} ${ye.fromOrientation} \u2192 ${ye.toOrientation}\uFF08${ye.viewportWidth}\xD7${ye.viewportHeight}\uFF09\uFF5C${ye.roadState}/${ye.visitState}\uFF5C\u7247\u6642 ${Jr(ye.videoCurrentTimeSec)}`,U.orientationList.appendChild(He)}if(U.capabilities){let _e=J.clientCapabilities;U.capabilities.textContent=`${rv(_e)}\uFF5C\u89F8\u63A7\uFF1A${_e.hasTouch?"\u6709":"\u7121"}\uFF08${_e.maxTouchPoints} \u9EDE\uFF09\uFF5CSafari\uFF1A${_e.isSafari?"\u662F":"\u5426"}\uFF5C\u985E Apple \u5E73\u677F\uFF1A${_e.isAppleTabletLike?"\u662F":"\u5426"}\uFF5CDPR ${_e.devicePixelRatio}`}V&&(V.textContent=JSON.stringify(J,null,2))}function ce(J){!M||!a||(o=!!J,I.hidden=!o,A.setAttribute("aria-expanded",o?"true":"false"),o?(W(),P&&P.focus({preventScroll:!0})):A&&A.focus({preventScroll:!0}))}async function de(J){if(J&&typeof J.preventDefault=="function"&&J.preventDefault(),w)return;if(!Rp.includes(_.rotationImpression)){me("validation","\u8ACB\u5148\u9078\u64C7\u300C\u6A6B\u76F4\u5411\u5207\u63DB\u756B\u9762\u9AD4\u611F\u300D\u3002"),z&&z.inputs[0]&&z.inputs[0].focus({preventScroll:!0});return}let _e=Ee(),ye=JSON.stringify(_e);V&&(V.textContent=JSON.stringify(_e,null,2));let He=typeof window<"u"?iv(window.location):null;if(!He){R&&(R.open=!0),me("error","\u76EE\u524D\u975E\u672C\u6A5F\u9810\u89BD\u4F3A\u670D\u5668\u9023\u7DDA\uFF0C\u7121\u6CD5\u5132\u5B58\u6A94\u6848\uFF1B\u4ECD\u53EF\u76F4\u63A5\u95B1\u8B80\u4E0B\u65B9\u700F\u89BD\u5668\u91CF\u6E2C\u7D50\u679C\u3002");return}w=!0,N&&(N.disabled=!0),me("pending","\u6B63\u5728\u5132\u5B58\u672C\u6A5F\u7D50\u679C\u2026");try{let ke=await fetch(He,{method:"POST",headers:{"Content-Type":"application/json"},body:ye,credentials:"omit"});ke.status===204?me("success","\u5DF2\u5132\u5B58\u672C\u6A5F\u9A57\u6536\u7D50\u679C\uFF08204\uFF09\u3002"):ke.status===404?(R&&(R.open=!0),me("disabled","\u4F3A\u670D\u5668\u672A\u555F\u7528\u672C\u6A5F\u5132\u5B58\u7AEF\u9EDE\uFF08404\uFF0C\u9700\u8A2D\u5B9A\u7D55\u5C0D\u8DEF\u5F91\u74B0\u5883\u8B8A\u6578 LIME_IPAD_REPORT_FILE\uFF09\uFF1B\u4ECD\u53EF\u76F4\u63A5\u95B1\u8B80\u4E0B\u65B9\u700F\u89BD\u5668\u91CF\u6E2C\u7D50\u679C\u3002")):(R&&(R.open=!0),me("error",`\u672C\u6A5F\u5132\u5B58\u5931\u6557\uFF08HTTP ${ke.status}\uFF09\uFF1B\u4ECD\u53EF\u76F4\u63A5\u95B1\u8B80\u4E0B\u65B9\u700F\u89BD\u5668\u91CF\u6E2C\u7D50\u679C\u3002`))}catch{R&&(R.open=!0),me("error","\u7121\u6CD5\u9023\u7DDA\u81F3\u672C\u6A5F\u5132\u5B58\u7AEF\u9EDE\uFF1B\u4ECD\u53EF\u76F4\u63A5\u95B1\u8B80\u4E0B\u65B9\u700F\u89BD\u5668\u91CF\u6E2C\u7D50\u679C\u3002")}finally{w=!1,N&&(N.disabled=!1)}}function be(J,_e,ye,He,ke=!1){let ut=document.createElement("div");ut.className="ipad-check-row";let je=document.createElement("dt");je.className="ipad-check-dt",je.textContent=_e;let st=document.createElement("dd");if(st.className="ipad-check-dd",ke){let ct=document.createElement("ul");ct.className="ipad-check-transition-list",ct.dataset.ipadField=ye,st.appendChild(ct),U[He]=ct}else st.dataset.ipadField=ye,U[He]=st;ut.appendChild(je),ut.appendChild(st),J.appendChild(ut)}function k(){if(M||typeof document>"u")return;let J=i||document.body;if(!J)return;M=!0,b=document.createElement("div"),b.id="ipad-check-root",b.className="ipad-check-root",b.hidden=!0,A=document.createElement("button"),A.type="button",A.id="ipad-check-toggle",A.className="ipad-check-toggle",A.textContent="\u8A18\u9304\u771F\u6A5F\u9A57\u6536",A.setAttribute("aria-expanded","false"),A.setAttribute("aria-controls","ipad-check-panel"),A.addEventListener("click",()=>{ce(!o)}),I=document.createElement("section"),I.id="ipad-check-panel",I.className="ipad-check-panel",I.hidden=!0,I.setAttribute("role","region"),I.setAttribute("aria-labelledby","ipad-check-title");let _e=document.createElement("div");_e.className="ipad-check-header";let ye=document.createElement("h2");ye.id="ipad-check-title",ye.className="ipad-check-title",ye.textContent="\u771F\u6A5F\u9A57\u6536\u7D00\u9304\uFF08\u6210\u4EBA\u7528\uFF09",P=document.createElement("button"),P.type="button",P.className="ipad-check-close",P.textContent="\u6536\u5408",P.setAttribute("aria-label","\u6536\u5408\u771F\u6A5F\u9A57\u6536\u9762\u677F"),P.addEventListener("click",()=>{ce(!1)}),_e.appendChild(ye),_e.appendChild(P),I.appendChild(_e);let He=document.createElement("dl");He.className="ipad-check-dl",be(He,"\u5C0E\u89BD\u81F3\u6751\u53E3\u8017\u6642","nav-to-entry","navToEntry"),be(He,"\u7B2C\u4E00\u6BB5\u6B65\u884C FPS","leg-first-fps","legFirstFps"),be(He,"\u7B2C\u4E8C\u6BB5\u6B65\u884C FPS","leg-second-fps","legSecondFps"),be(He,"\u5B8C\u6574\u9020\u8A2A\u6B21\u6578\uFF08\u4E0D\u542B\u91CD\u64AD\uFF09","route-count","routeCount"),be(He,"\u5BA4\u5167\u9023\u7E8C\u91CD\u64AD\u9032\u5EA6","replay-progress","replayProgress"),be(He,"\u91CD\u64AD\u7D00\u9304\uFF0F\u540C\u652F\u5F71\u7247","replay-summary","replaySummary"),be(He,"\u5F71\u7247\u6642\u9593\uFF08\u521D\u59CB\uFF0F\u91CD\u64AD\uFF09","video-times","videoTimes"),be(He,"\u6A6B\u76F4\u5411\u72C0\u614B","orientation-summary","orientationSummary"),be(He,"\u6A6B\u76F4\u5411\u5207\u63DB\u660E\u7D30","orientation-list","orientationList",!0),be(He,"\u88DD\u7F6E\u8207\u700F\u89BD\u5668\u7279\u5FB5","capabilities","capabilities"),I.appendChild(He),D=document.createElement("form"),D.className="ipad-check-form",D.noValidate=!0,D.addEventListener("submit",wt=>{wt.preventDefault()});let ke=document.createElement("div");ke.className="ipad-check-inputs";let ut=document.createElement("label");ut.className="ipad-check-input-label",ut.textContent="iPad \u6A5F\u578B\uFF08\u9078\u586B\uFF09";let je=document.createElement("input");je.type="text",je.name="ipadModel",je.className="ipad-check-text-input",je.maxLength=Cp,je.placeholder="\u4F8B\u5982 iPad Air 5",je.autocomplete="off",je.addEventListener("input",()=>{S.ipadModel=je.value,V&&(V.textContent=JSON.stringify(Ee(),null,2))}),ut.appendChild(je);let st=document.createElement("label");st.className="ipad-check-input-label",st.textContent="iPadOS \u7248\u672C\uFF08\u9078\u586B\uFF09";let ct=document.createElement("input");ct.type="text",ct.name="ipadosVersion",ct.className="ipad-check-text-input",ct.maxLength=Pp,ct.placeholder="\u4F8B\u5982 18.3",ct.autocomplete="off",ct.addEventListener("input",()=>{S.ipadosVersion=ct.value,V&&(V.textContent=JSON.stringify(Ee(),null,2))}),st.appendChild(ct),ke.appendChild(ut),ke.appendChild(st),D.appendChild(ke),z=av({name:"rotationImpression",legendText:"\u6A6B\u76F4\u5411\u5207\u63DB\u756B\u9762\u9AD4\u611F\uFF08\u5FC5\u9078\uFF09",options:Rp,fieldAttr:"rotation-impression",onChange:wt=>{_.rotationImpression=wt,V&&(V.textContent=JSON.stringify(Ee(),null,2))}}),D.appendChild(z.fieldset);let tt=document.createElement("div");tt.className="ipad-check-actions",N=document.createElement("button"),N.type="button",N.id="ipad-check-save",N.className="ipad-check-save",N.textContent="\u5132\u5B58\u672C\u6A5F\u7D50\u679C",N.addEventListener("click",de),tt.appendChild(N),H=document.createElement("p"),H.className="ipad-check-status",H.setAttribute("role","status"),H.setAttribute("aria-live","polite"),H.dataset.ipadField="save-status",D.appendChild(tt),D.appendChild(H),I.appendChild(D),R=document.createElement("details"),R.className="ipad-check-details",R.dataset.ipadField="report-details";let F=document.createElement("summary");F.textContent="\u6AA2\u8996\u700F\u89BD\u5668 JSON \u7D50\u679C",R.appendChild(F),V=document.createElement("pre"),V.className="ipad-check-json",V.dataset.ipadField="report-json",R.appendChild(V),I.appendChild(R),I.addEventListener("keydown",wt=>{wt.key==="Escape"&&o&&(wt.stopPropagation(),ce(!1))}),b.appendChild(A),b.appendChild(I),J.appendChild(b)}function re(){a||(a=!0),k(),b&&(b.hidden=!1),o&&W()}function fe({roadState:J,activeLegId:_e}){u=J,J==="entry"&&c===null&&(c=Qs(oe(),1),l=!0),J==="walking"&&(_e==="first"||_e==="second")?h!==_e&&(h=_e,g[_e].walkCount+=1,f=null):h!==null&&((h==="first"&&J==="bend"||h==="second"&&J==="door")&&(g[h].completedCount+=1),h=null,f=null),a&&o&&W()}function Me({roadState:J,activeLegId:_e,nowMs:ye=oe(),renderInfo:He}){if(l&&J==="entry"){c=Qs(ye,1),l=!1,a&&o&&W();return}if(J!=="walking")return;let ke=_e==="first"||_e==="second"?_e:h;if(!ke||!g[ke])return;let ut=g[ke];if(Number.isSafeInteger(He?.calls)&&Number.isSafeInteger(He?.triangles)&&(ro(ut.renderCalls,He.calls,Rh),ro(ut.renderTriangles,He.triangles,Rh)),f!==null){let je=ye-f;if(Number.isFinite(je)&&je>=0&&je<=ev){let st=Qs(je,2);st!==null&&ro(g[ke].frameDeltasMs,st,Rh)}}f=ye}function Xe({prevVisitState:J,visitState:_e,roadState:ye,feedbackMessage:He,video:ke,replayClickEvent:ut}){d=_e,u=ye;let je=ie(ke),st=le(ke),ct=Ph(ke&&(ke.currentSrc||ke.src)||r);if(_e==="starting")!m&&ct&&(m=ct),v.initialStarts+=1,v.lastInitial={startTimeSec:je,playTimeSec:null,endTimeSec:null,durationSec:st},p={mode:"initial"};else if(_e==="replay-pending")if(!sv(ut))p=null,v.currentConsecutiveReplays=0;else{v.replayStarts+=1;let tt=$(ke),F={index:v.replayStarts,startTimeSec:je,playTimeSec:null,endTimeSec:null,durationSec:st,status:"playing",sameVideo:tt};ro(v.replays,F,Z_),v.sameVideoVerified=v.replays.length>0&&v.replays.every(wt=>wt.sameVideo),p={mode:"replay",record:F}}else if(_e==="playing"){if(p&&p.mode==="initial"&&v.lastInitial)!m&&ct&&(m=ct),v.lastInitial.playTimeSec=je,v.lastInitial.durationSec=st??v.lastInitial.durationSec;else if(p&&p.mode==="replay"){let tt=p.record;tt.playTimeSec=je,tt.durationSec=st??tt.durationSec,tt.sameVideo=tt.sameVideo&&$(ke),v.sameVideoVerified=v.replays.length>0&&v.replays.every(F=>F.sameVideo)}}else if(_e==="ended"){let tt=J==="playing"&&!He;if(p&&p.mode==="initial")v.lastInitial&&(v.lastInitial.endTimeSec=je,v.lastInitial.durationSec=st??v.lastInitial.durationSec),p=null,tt&&(v.initialCompletes+=1,v.routeCount+=1,v.currentConsecutiveReplays=0,re());else if(p&&p.mode==="replay"){let F=p.record;F.endTimeSec=je,F.durationSec=st??F.durationSec,F.sameVideo=F.sameVideo&&$(ke),v.replayEnds+=1,tt?(F.status="completed",v.replayCompletes+=1,F.sameVideo?(v.currentConsecutiveReplays+=1,v.currentConsecutiveReplays>v.maxConsecutiveReplays&&(v.maxConsecutiveReplays=v.currentConsecutiveReplays),v.threeConsecutiveReplaysAchieved=v.maxConsecutiveReplays>=3):v.currentConsecutiveReplays=0):(F.status="failed",v.currentConsecutiveReplays=0),v.sameVideoVerified=v.replays.length>0&&v.replays.every(wt=>wt.sameVideo),p=null}}else if(_e==="exterior"||_e==="retry"){if(p&&p.mode==="replay"){let tt=p.record;tt.endTimeSec=je,tt.status="reset",v.replayEnds+=1}p=null,v.currentConsecutiveReplays=0}a&&o&&W()}function Ke({roadState:J,visitState:_e,video:ye,nowMs:He=oe()}){u=J||u,d=_e||d;let ke=Dp(),ut=y.currentOrientation;if(ke.orientation!==ut){y.transitionCount+=1;let je=Ch(He,Q_,1)??0;ro(y.transitions,{tMs:je,fromOrientation:ut,toOrientation:ke.orientation,viewportWidth:ke.width,viewportHeight:ke.height,roadState:u,visitState:d,videoCurrentTimeSec:ie(ye),layoutOrientation:ke.orientation},$_)}y.currentOrientation=ke.orientation,y.currentWidth=ke.width,y.currentHeight=ke.height,a&&o&&W()}return{onRoadStateChange:fe,onAfterRender:Me,onVisitStateChange:Xe,onViewportCheck:Ke,getSnapshot:Ee,isUnlocked:()=>a}}function ov(i,e){let t=i.reduce((n,s,r)=>n+s*e[r],0);return 2*Math.acos(Math.min(1,Math.abs(t)))*180/Math.PI}function cv(i,e){let t=new Map(e.map(({id:n})=>[n,[]]));for(let n of i){let s=t.get(n.leg);s&&(n.phase==="start"&&(s.length=0),s.push(n))}return e.map(({id:n,fromStop:s,toStop:r})=>{let a=t.get(n),o=a[0],c=a[a.length-1],l=[],u=null;for(let f=1;f<a.length;f++){let g=a[f-1],v=a[f];if(v.afterBackground)continue;let p=v.rafMs-g.rafMs;p>0&&l.push(Math.round(p*1e3)/1e3);let m=v.elapsedSec-g.elapsedSec;if(m<=0)continue;let y=ov(g.quaternion,v.quaternion)/m;(u===null||y>u.degreesPerSec)&&(u={atSec:v.elapsedSec,degreesPerSec:y})}let d=[...l].sort((f,g)=>f-g),h=ao(l);return{id:n,fromStop:s,toStop:r,complete:o?.phase==="start"&&c?.phase==="end",start:o??null,end:c?.phase==="end"?c:null,frameCount:a.length,frameIntervalsMs:l,medianFps:h>0?1e3/h:null,p95Ms:d[Math.ceil(d.length*.95)-1]??null,maxMs:d[d.length-1]??null,gapsOver100Ms:l.filter(f=>f>100).length,sharpestCameraTurn:u}})}function ll(){let i=window.innerWidth,e=window.innerHeight;return{width:i,height:e,orientation:Ih(i,e)}}function lv(i){let e=new Blob([JSON.stringify(i,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download="lime-v9-ipad-"+i.exportedAt.replace(/[:.]/g,"-")+".json",document.body.append(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),3e4)}function kp(i,e,t,n,s){let r=i.querySelector("#village-report-toggle"),a=i.querySelector("#village-report-panel"),o=a.querySelector("form"),c=i.querySelector("#village-report-download"),l=i.querySelector("#village-report-status"),u=new Set,d=ll(),h=d,f=[],g=[],v=[];i.hidden=!1;function p(y){a.hidden=!y,r.setAttribute("aria-expanded",String(y))}function m(){c.disabled=u.size!==t.length,l.textContent=u.size===t.length?"\u516D\u6BB5\u5DF2\u8D70\u5B8C\uFF0C\u53EF\u4EE5\u4E0B\u8F09\u3002":`\u5DF2\u8D70\u5B8C ${u.size} / ${t.length} \u6BB5\u3002`}return r.addEventListener("click",()=>p(a.hidden)),o.addEventListener("submit",y=>{y.preventDefault();let S=cv(e,t);if(!S.every(M=>M.complete)){l.textContent="\u9019\u8D9F\u7684\u884C\u8D70\u7D00\u9304\u7F3A\u5C11\u8D77\u9EDE\u6216\u7D42\u9EDE\u3002";return}let _=new FormData(o),w=M=>String(_.get(M)??"").trim()||null;lv({schemaVersion:1,release:s,exportedAt:new Date().toISOString(),distanceMetres:36,nominalWalkSeconds:32.4,expectedReplayStartSec:2.6,assets:n,client:{...Lh(),deviceVerification:"manual",deviceModel:w("model"),iPadOSVersion:w("ipados"),parentObservations:w("observations")},initialViewport:d,finalViewport:ll(),rotations:f,visibility:g,visit:v,legs:S}),l.textContent="\u5DF2\u532F\u51FA\u9019\u4E00\u8D9F\u7684\u7D00\u9304\u3002"}),m(),{finishLeg(y){u.add(y),m()},addRotation(y){let S=ll();h.orientation!==S.orientation&&f.push({from:h,to:S,...y,atMs:performance.now()}),h=S},addVisibility(y){g.push({...y,hidden:document.hidden,atMs:performance.now()})},addVisit(y){v.push({...y,atMs:performance.now()})},reset(){d=ll(),h=d,e.length=0,f=[],g=[],v=[],u.clear(),o.elements.namedItem("observations").value="",p(!1),m()}}}async function Bp(i,e,t=900){let n=i?.();if(await e(),!n)return;let s;try{await Promise.race([n,new Promise(r=>{s=setTimeout(r,t)})])}finally{clearTimeout(s)}}function zp(i,e=globalThis.MutationObserver){return i.dataset.roadState!=="walking"?Promise.resolve():new Promise(t=>{let n=new e(()=>{i.dataset.roadState!=="walking"&&(n.disconnect(),t())});n.observe(i,{attributeFilter:["data-road-state"]})})}var Dh=1e3/24,uv=2/24,hv={rig:"Rig",head:"Head",earL:"EarL",earR:"EarR",neck:"Neck",tail:"Tail"};function Gp(i,{motionMode:e,renderIdle:t}){let n=i.scene,[s]=i.animations;if(!n?.getObjectByName("R49_ReindeerTeam")||i.animations.length!==1||!Number.isFinite(s?.duration)||s.duration<12||!s.tracks.length)throw new Error("Missing the R49 reindeer team or its looping animation");n.traverse(p=>{p.isSkinnedMesh&&p.material?.userData?.reindeerFrustumCulled===!1&&(p.frustumCulled=!1)});let r=new Hs(n),a=r.clipAction(s).play();r.update(0);let o=0,c=null,l=0,u=0,d=!1;function h(p){return c===null?(c=p,l=p+Dh,!1):p+.25<l?!1:(r.update(Math.min(uv,(p-c)/1e3)),c=p,l+=Dh,l<=p&&(l=p+Dh),u+=1,!0)}function f(p){o=0,!d&&e()==="idle"&&h(p)&&t(),g()}function g(){let p=d?null:e();p||(c=null),p==="idle"?o||(o=window.requestAnimationFrame(f)):o&&(window.cancelAnimationFrame(o),o=0)}function v(p){let m=new B,y=new Qt,S=Array.from({length:4},(M,b)=>Object.fromEntries(Object.entries(hv).map(([A,I])=>{let P=n.getObjectByName(`R49_Deer${b+1}_${I}`);return[A,P?{name:P.name,position:P.getWorldPosition(m).toArray(),quaternion:P.getWorldQuaternion(y).toArray()}:null]})));n.updateWorldMatrix(!0,!0),p?.updateWorldMatrix(!0,!1);let _=p?new Mi().setFromProjectionMatrix(new ot().multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),p.coordinateSystem):null,w={meshCount:0,skinnedMeshCount:0,frustumMeshCount:0,frustumSkinnedMeshCount:0};return n.traverseVisible(M=>{M.isMesh&&(w.meshCount+=1,M.isSkinnedMesh&&(w.skinnedMeshCount+=1),_&&p.layers.test(M.layers)&&(!M.frustumCulled||_.intersectsObject(M))&&(w.frustumMeshCount+=1,M.isSkinnedMesh&&(w.frustumSkinnedMeshCount+=1)))}),{clipName:s.name,duration:s.duration,clipTime:a.time,idleScheduled:!!o,frameCount:u,deer:S,geometry:w}}return{syncMotion:g,advanceWalk(p){!d&&e()==="walk"&&h(p)},reset(){c=null,u=0,a.reset().play(),r.update(0)},dispose(){d=!0,g(),r.stopAllAction(),r.uncacheRoot(n)},audit:v}}var $t=128,dv=Math.PI*2,fv=new Ge(4741484);function Vp(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Nh(i,e){let t=Float32Array.from({length:i*i},e);return(n,s)=>{let r=n*i,a=s*i,o=Math.floor(r),c=Math.floor(a),l=r-o,u=a-c,d=l*l*(3-2*l),h=u*u*(3-2*u),f=o%i,g=c%i*i,v=(f+1)%i,p=(c+1)%i*i,m=t[g+f]*(1-d)+t[g+v]*d,y=t[p+f]*(1-d)+t[p+v]*d;return m*(1-h)+y*h}}function pv(){let i=Vp(418721),e=Nh(5,i),t=Nh(19,i),n=Nh(57,i),s=new Float32Array($t**2),r=new Uint8ClampedArray($t**2*4);for(let o=0;o<$t;o++)for(let c=0;c<$t;c++){let l=c/$t,u=o/$t,d=e(l,u),h=t(l,u),f=n(l,u),v=(.5+.5*Math.sin(dv*(l*2+u*8+d*1.3+h*.15)))**2.1*(.28+d*.72),p=o*$t+c;s[p]=d*.3+h*.27+f*.1+v*.33,r[p*4+2]=(d*.44+h*.22+v*.34)*255,r[p*4+3]=f*255}for(let o=0;o<$t;o++)for(let c=0;c<$t;c++){let l=o*$t+c,u=o*$t+(c+1)%$t,d=o*$t+(c+$t-1)%$t,h=(o+1)%$t*$t+c,f=(o+$t-1)%$t*$t+c;r[l*4]=128-(s[u]-s[d])*930,r[l*4+1]=128-(s[h]-s[f])*930}let a=new Si(new Uint8Array(r.buffer),$t,$t);return a.wrapS=a.wrapT=yi,a.magFilter=Bt,a.minFilter=kn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function mv(i,e,t){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.customProgramCacheKey=()=>s+"|wind-sculpted-snow",i.onBeforeCompile=function(r,a){n.call(this,r,a),r.uniforms.uWinterSurface={value:e},r.uniforms.uWinterRelief=t,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},i.needsUpdate=!0}function gv(i,e,t){let n=Vp(864384),s=new Vt;s.setAttribute("position",new Et(Float32Array.from({length:i*3},n),3));let r=new pn({defines:t?{LAYERED_SNOW:1}:{},uniforms:{uAmount:e,uTime:{value:0},uPixels:{value:720}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),a=new pi(s,r);return a.name="Wind-carried powder",a.frustumCulled=!1,a}function Hp(i,e,t,n,s=!1){let r=pv(),a={value:1};for(let f of e)mv(f,r,a);let o=i.fog.color.clone(),c=i.fog.density,l=i.backgroundIntensity,u=s?new Ge(5465984):fv,d=s?.0025:.011,h=gv(n?510:740,a,s);return i.add(h),{update(f,g,v,p){a.value=p?f:0,i.fog.color.lerpColors(o,u,a.value*.82),i.fog.density=c+a.value*d,i.backgroundIntensity=l*(1+a.value*.95),h.visible=a.value>.01&&!t.matches,h.material.uniforms.uTime.value=g,h.material.uniforms.uPixels.value=v},dispose(){r.dispose(),h.removeFromParent(),h.geometry.dispose(),h.material.dispose()}}}var xs={steps:[[25.572,-5.322],[25.606,-5.847],[25.164,-5.965],[25.171,-6.557],[24.778,-6.707],[24.78,-7.398],[24.296,-7.515],[24.26,-8.106],[23.634,-8.145],[21.978,-9.292],[21.477,-9.057],[21.102,-9.501],[20.697,-9.318],[20.208,-9.736],[19.782,-9.48],[19.243,-9.845],[18.682,-9.432],[18.108,-9.708],[16.469,-8.375],[15.959,-8.161],[16.01,-7.736],[15.464,-7.434],[15.538,-6.974],[15.034,-6.62],[15.028,-5.895],[14.339,-5.602],[14.23,-4.949],[12.019,-4.31],[11.61,-3.984],[11.21,-4.23],[10.768,-3.713],[10.349,-3.903],[10.017,-3.55],[9.433,-3.723],[8.9,-3.277],[8.224,-3.427],[6.147,-1.716],[5.88,-1.388],[6.015,-.954],[5.743,-.633],[5.914,-.07],[5.565,.39],[5.681,1.004],[5.154,1.483],[5.205,2.025],[3.522,1.561],[2.976,1.616],[2.735,1.124],[2.146,1.186],[2.006,.724],[1.372,.7],[1.267,.169],[.704,.149],[.711,-.315]],windows:[[21.109,1.211,-15.685],[23.008,1.211,-15.264],[19.762,1.211,-12.856],[20.417,1.211,-14.263],[23.008,1.211,-11.849],[21.158,1.211,-11.848],[24.091,1.211,-14.331],[24.091,1.211,-12.781],[17.896,1.211,-7.469],[19.946,1.211,-7.469],[16.713,1.211,-4.687],[16.713,1.211,-6.437],[19.946,1.211,-3.654],[17.896,1.211,-3.654],[21.128,1.211,-6.437],[21.129,1.211,-4.687],[18.05,1.211,-16.768],[19.75,1.211,-16.768],[17.042,1.211,-14.195],[17.042,1.211,-15.805],[19.519,.911,-13.277],[18.05,1.211,-13.232],[20.713,.911,-16.151],[20.713,.911,-13.964],[-4.235,1.211,-10.508],[-2.565,1.211,-10.508],[-5.228,1.211,-8.025],[-5.228,1.211,-9.575],[-2.565,1.211,-7.092],[-4.235,1.211,-7.092],[-1.572,1.211,-9.575],[-1.572,1.211,-8.025]],lights:[[20.021,1.787,-14.423],[19.993,1.725,-14.058],[19.985,1.691,-13.693],[19.982,1.696,-13.328],[20.003,1.738,-12.963],[20.022,1.805,-12.598],[24.146,1.787,-12.689],[24.174,1.725,-13.054],[24.181,1.691,-13.419],[24.184,1.696,-13.784],[24.164,1.738,-14.149],[24.144,1.805,-14.514],[22.714,.734,-11.747],[23.032,.707,-11.724],[16.66,1.813,-6.561],[16.634,1.751,-6.198],[16.625,1.711,-5.834],[16.617,1.703,-5.471],[16.631,1.728,-5.107],[16.644,1.78,-4.744],[21.182,1.813,-4.562],[21.208,1.751,-4.926],[21.217,1.711,-5.289],[21.225,1.703,-5.653],[21.211,1.728,-6.016],[21.198,1.78,-6.38],[17.721,.734,-3.552],[18.039,.707,-3.529],[19.643,.734,-3.552],[19.962,.707,-3.529],[16.988,1.782,-15.907],[16.961,1.711,-15.545],[16.953,1.67,-15.181],[16.948,1.67,-14.819],[16.966,1.711,-14.455],[16.983,1.782,-14.093],[20.812,1.782,-14.093],[20.839,1.711,-14.455],[20.847,1.67,-14.819],[20.852,1.67,-15.181],[20.834,1.711,-15.545],[20.817,1.782,-15.907],[17.861,.734,-13.131],[18.179,.707,-13.107],[19.462,.734,-13.131],[19.78,.707,-13.107],[-5.282,1.802,-9.667],[-5.311,1.724,-9.302],[-5.318,1.681,-8.937],[-5.321,1.687,-8.572],[-5.301,1.741,-8.207],[-5.281,1.825,-7.842],[-1.518,1.802,-7.933],[-1.489,1.724,-8.298],[-1.482,1.681,-8.663],[-1.479,1.687,-9.028],[-1.499,1.741,-9.393],[-1.519,1.825,-9.758],[-4.425,.734,-6.991],[-4.107,.707,-6.967],[-2.852,.734,-6.991],[-2.534,.707,-6.967],[9.184,1.646,-4.643],[9.567,1.591,-4.611],[9.95,1.611,-4.625],[-.105,2.343,-2.944],[.265,2.328,-2.912],[.635,2.328,-2.917],[1.005,2.343,-2.939],[2.505,1.767,-4.259],[2.535,1.729,-4.65],[2.505,1.767,-5.041]]};function xv(i){let e=document.createElement("canvas");e.width=256,e.height=640;let t=e.getContext("2d");t.lineCap="round",t.lineJoin="round";let n=(r,a,o,c,l,u)=>{t.lineWidth=l,t.strokeStyle=u,t.beginPath(),t.moveTo(r,a),t.lineTo(o,c),t.stroke()};n(128,633,128,87,9,"#27394f"),n(128,112,128,9,3,"#30475e");for(let r=0;r<64;r++){let a=1-r/65,o=12+a*527,c=(108*a**.82+7)*(.46+i()*.54),l=r%5===0?"#18324d":"#253b55";for(let u of[-1,1]){let d=c*(.88+i()*.12),h=.3+.36*i(),f=o+i()*15;n(128,f,128+u*d,f+d*h,2.9,l);for(let g=0;g<29;g++){let v=d*g/29,p=128+v*u,m=f+h*v,y=(.54+i()*.74)*(6+Math.min(d*.32,23))*(1-g*.021);n(p,m,p+u*y*.61,m+y,2+i()*4,l),n(p,m,p+u*y*.83,m-y*.44,2+i()*3,"#304961"),r%3!==0&&i()>.13&&n(p,m-2,p+u*y*.6,m-y*.32,1.2+i()*3.6,r%2?"#6686a2":"#93afc6")}}}let s=new wi(e);return s.colorSpace=kt,s}function Wp(i,e){let t=[],n=[],s=[],r=[],a=311,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296);for(let h=0;h<3;h++){let f=h*Math.PI/3,g=.194*Math.cos(f),v=.194*Math.sin(f),p=4*h;t.push(-g,0,-v,g,0,v,g,1,v,-g,1,-v),n.push(0,0,1,0,1,1,0,1),s.push(p,p+1,p+2,p,p+2,p+3)}let c=new Vt;c.setAttribute("position",new Et(t,3)),c.setAttribute("uv",new Et(n,2)),c.setIndex(s);let l=new B;i.updateMatrixWorld(!0),i.traverse(h=>{/^Ridge[ _]spruce/.test(h.name)&&(h.getWorldPosition(l),h.isMesh&&Math.hypot(l.x,l.z)>.1&&!r.some(([f,g])=>Math.hypot(l.x-f,l.z-g)<.2)&&r.push([l.x,l.z,4.4+o()*2.4]),h.visible=!1),(h.name==="R22_SpruceTreeline"||h.name==="R26_DistantBlueSpruce")&&(h.visible=!1)});for(let h=0;h<126;h++){let f=h*Math.PI*2/126,g=19+o()*7,v=12+Math.cos(f)*(g+6),p=-5+Math.sin(f)*g;r.push([v,p,4+o()*5.4])}let u=new Fs(c,new wn({map:xv(o),alphaTest:.34,alphaToCoverage:!0,toneMapped:!1,side:Zt}),r.length),d=new Gt;r.forEach(([h,f,g],v)=>{d.position.set(h,-.32,f),d.rotation.set(.022*o(),o()*6.28,.024*(o()-.5));let p=g*(.81+o()*.48);d.scale.set(p,g,p),d.updateMatrix(),u.setMatrixAt(v,d.matrix),u.setColorAt(v,new Ge(11192803).lerp(new Ge(16777215),o()))}),u.name="Winter ridge",e.add(u)}function qp(){let i=document.createElement("canvas");i.width=2048,i.height=512;let e=i.getContext("2d"),t=Math.PI*2,n=948;function s(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}let r=e.createLinearGradient(0,0,0,512);for(let[d,h]of[[0,"#020720"],[.46,"#051234"],[.707,"#0c2054"],[.842,"#123975"],[.903,"#265995"],[.951,"#8676ad"],[.97,"#f39e8d"],[1,"#365089"]])r.addColorStop(d,h);e.fillStyle=r,e.fillRect(0,0,2048,512),e.globalCompositeOperation="lighter";for(let d=0;d<3;d++)for(let h=0;h<2048;h++){let f=t*h/2048,g=f+Math.sin(f*7+.6)*.066+Math.cos(21*f)*.008,v=[448,390,465][d]+[19,39,11][d]*Math.sin(4*g+d)+8*Math.cos(13*g+d)+4*Math.sin(26*g+d),p=[117,158,78][d]*(.81+.19*Math.cos(9*g+1)),m=e.createLinearGradient(0,v-p,0,v+14);m.addColorStop(0,"#264a9b00"),m.addColorStop(.4,d===1?"#b744df40":"#2e6bc936"),m.addColorStop(.78,d===1?"#6545bb87":"#06c7b990"),m.addColorStop(.872,d===1?"#626dd694":"#30f7bfbd"),m.addColorStop(.915,d===1?"#313dc73f":"#28eb9d55"),m.addColorStop(1,"#245fbd00"),e.fillStyle=m,e.globalAlpha=(.58+.16*Math.cos(133*g)+.16*s()+.08*Math.sin(47*g))*(.65+.35*Math.sin(g*7+d))*(d===2?.48:.91),e.fillRect(h,v-p,1,p+15)}for(let d=0;d<3150;d++){let h=s()*2048,f=72+s()**.69*412,g=.19+s()**8*1.05,v=d%9===0;if(e.fillStyle=v?"#ffdc92":"#d3eaff",e.globalAlpha=.38+s()*.56,e.beginPath(),e.ellipse(h,f,g,g*.76,0,0,t),e.fill(),g>1.04){let p=e.createRadialGradient(h,f,0,h,f,8);p.addColorStop(0,v?"#ffd888cc":"#c5edffca"),p.addColorStop(.25,"#60aaff66"),p.addColorStop(1,"#295dff00"),e.fillStyle=p,e.fillRect(h-8,f-8,16,16),g>1.2&&(e.fillStyle="#deefff85",e.fillRect(h-3,f-.34,6,.68),e.fillRect(h-.34,f-4,.68,8))}}let a=1476,o=374,c=e.createRadialGradient(a,o,6,a,o,62);c.addColorStop(0,"#ffdfa4ac"),c.addColorStop(.28,"#85d9ff54"),c.addColorStop(1,"#72c8ff00"),e.globalAlpha=1,e.fillStyle=c,e.fillRect(a-62,o-62,124,124),e.fillStyle="#fff0ce",e.beginPath(),e.arc(a,o,10,0,t),e.fill(),e.globalCompositeOperation="source-over";for(let d=0;d<2;d++){let h=f=>{let g=f*t/2048;return 466+d*14+10*Math.sin(14*g+d)-10*Math.abs(Math.cos(31*g+d))+2*Math.cos(122*g)+1.06*Math.sin(244*g)};e.globalAlpha=d?.92:.7;for(let f=0;f<2048;f++){let g=h(f)+s()*1.5;e.fillStyle=d?"#3e6196":"#667cb4",e.fillRect(f,g,1,512-g),e.fillStyle=d?"#83a3c9":"#d4c0dc";let v=Math.max(0,h(f+4)-g+1)*(.38+s()*1.19);e.fillRect(f,g,1,v)}}let l=new wi(i);l.colorSpace=kt;let u=new tn(new Oa(68,80,26,0,t,0,Math.PI*.515),new wn({map:l,side:xn,fog:!1,toneMapped:!1,depthWrite:!1}));return u.renderOrder=-100,u}function Xp(i,e,t,n,s){let{frame:r,at:a,face:o,prism:c,finish:l}=i(e,"Holly, bells and frosted threshold"),u=2*Math.PI,d=7712,h=()=>(d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296),f=[1,.72,.28],g=[1,.097,.012];function v(y,S,_,w,M=!1){let b=M?[10900762,16230455,16768385,16562241,16761423,15500333]:[8523553,15280695,16737877,12914719,10753067,15082790];c(y,S,_,w,.75*w,w*.63,b),c(y,S,_,w,-.84*w,w*.44,M?[8405536,10961672,14515987]:[5641002,7737370,11735332]),c(y,S+w*.745,_,w*.631,.27*w,0,b)}function p(y,S,_,w,M){let b=[1197630,1005639,2255696,2259299,1462085,3179360];for(let A=0;A<(M?10:7);A++){let I=A*2.39996,P=w*(.172+h()*.174),D=w*(.086+.17*h()),N=Math.cos(I),H=Math.sin(I),R=(z,U,oe)=>[y+P*z*N+U*H*w,S+D*z+oe*w,_+P*z*H-U*N*w],V=b[A%b.length];for(let z of[-1,1]){o([471596,803384,V,M?11390943:4753516],R(.06,0,0),R(.52,z*.051,-.017),R(.78,z*.044,-.015),R(1,0,.01));for(let U=0;U<3;U++){let oe=.26+U*.218;o([1063209,V,M&&U===2?15070463:6793870],R(oe,0,.002),R(oe+.22,0,0),R(oe+.25,(.089-U*.013)*z,U*.014))}}M&&A%4===0&&o([7576251,13755373,15923967],R(.3,.035,.024),R(.6,-.032,.041),R(.92,0,.025))}for(let A=0;A<(M?6:3);A++){let I=A*2.39996;v(y+Math.sin(I)*.086*w,S+(.162+.02*(A%3))*w,_+Math.cos(I)*.082*w,.034*w,A===3)}}for(let[y,S,_]of[[24.16,-4.93,.83],[24.08,-5.97,.87],[26.08,-6.99,1.14],[25.314,-7.64,.66],[19.78,-8.34,.98],[19.4,-8.66,.73],[20.93,-11.028,.89],[19.12,-11.29,1.02],[14.713,-8.493,1.23],[14.88,-8.083,.74],[13.98,-8.627,.85],[12.18,-6.531,.83],[10.78,-1.82,.92],[10.03,-4.791,1.44],[8.57,-4.24,1.16],[9.2,-1.79,1.13],[4.14,-1.451,.97],[2.72,2.765,1.4],[2.909,-1.596,.73],[2.135,-2.048,1.21]])r(y,-.038,S,h()*u,_),p(0,0,0,1,!0),n(y,S,.57*_,.76,1),t(y,.162*_,S,.246*_,f,.56,0,.72);for(let[y,S,_,w,M]of[[22.115,1.754,-11.664,0,1.893],[18.94,1.811,-7.636,Math.PI,1.992],[20.087,1.773,-13.072,-1.571,1.516],[2.748,1.764,-4.849,1.571,1.417],[9.643,1.717,-4.494,0,1.313]]){r(y,S,_,w);for(let b=-11;b<=11;b++){let A=b/11,I=-.189*Math.abs(Math.sin(Math.PI*A)),P=A*M;if(b%2===0&&p(P,I-.063,0,.477,!1),b%3===0){let N=.082+h()*.12;s.push(...a(P,I,.051),...a(P,I-N,.051)),v(P,I-N,.051,.056,b%2===0),t(...a(P,I-N+.019,.105),.278,b%2?g:f,.76,1,.81)}let D=.041+.127*h()**2;c(P,0,-.059,.022,-D,.001,[5535384,8562884,12576511,6718361],4)}}function m(y,S,_,w,M,b){let A=y.map((P,D)=>P+(S[D]-P)*w);A[1]-=4*_*w*(1-w),r(...A,M,b);let I=.104+.058*Math.cos(7*w);if(s.push(...a(0,0,0),...a(0,-I,0)),w>.31&&w<.68){let P=D=>{let N=D*Math.PI/5,H=D%2?.047:.094;return[Math.sin(N)*H,-I-.089+Math.cos(N)*H,0]};for(let D=0;D<10;D++)o(D%2?16291363:16772502,[0,-I-.086,.035],P(D),P(D+1));t(...a(0,-I-.083,.017),.672,f,.61,.81,.93)}else v(0,-I-.038,0,.058),v(0,-I+.009,0,.025,!0),t(...a(.021,-I-.024,.031),.254,f,.61,.2,.72)}for(let[y,S,_,w,M]of[[[16.89,2.27,-7.532],[17.39,2.24,-12.984],.475,1.6,1.02],[[24.182,2.255,-11.711],[20.243,2.255,-11.711],.246,.56,.815],[[9.951,2.393,-4.625],[9.44,2.58,-.04],.471,1.32,1.02],[[13.46,2.44,-8.026],[11.863,2.24,-6.243],.271,2,.92],[[2.672,1.91,-6.357],[2.669,1.92,-3.317],.198,1.37,.63],[[23.592,1.72,-5.95],[19.24,2.25,-7.601],.34,.72,.651]])for(let b of[.19,.535,.807])m(y,S,_,b,w,M);l()}function Fh(i,e){let t=[],n=[],s=[],r=new Map,a=0,o=0,c=0,l=1,u=0,d=1;function h(S,_,w,M=0,b=1){a=S,o=_,c=w,l=b*Math.cos(M),u=b*Math.sin(M),d=b}function f(S,_,w){return[a+l*S+u*w,o+d*_,c+l*w-u*S]}function g(S,..._){let w=t.length/3;for(let M=0;M<_.length;M++){let b=Array.isArray(S)?S[M]:S,A=r.get(b);A||(A=new Ge(b).toArray(),r.set(b,A)),t.push(...f(..._[M])),n.push(...A),M>=2&&s.push(w,w+M-1,w+M)}}function v(S,_,w,M,b,A){g(A,[S-M/2,_-b/2,w],[S+M/2,_-b/2,w],[S+M/2,_+b/2,w],[S-M/2,_+b/2,w])}function p(S,_,w,M,b,A,I,P=I,D=I){v(S,_,w+A/2,M,b,I),v(S,_,w-A/2,M,b,P);for(let H of[-1,1]){let R=S+M/2*H;g(P,[R,_-b/2,w-A/2],[R,_-b/2,w+A/2],[R,_+b/2,w+A/2],[R,_+b/2,w-A/2])}let N=_+b/2;g(D,[S-M/2,N,w-A/2],[S+M/2,N,w-A/2],[S+M/2,N,w+A/2],[S-M/2,N,w+A/2])}function m(S,_,w,M,b,A,I,P=6){for(let D=0;D<P;D++){let N=(V,z)=>[S+Math.sin(V)*z,_+(z===M?0:b),w+Math.cos(V)*z],H=D*2*Math.PI/P,R=(D+1)*2*Math.PI/P;g(I[D%I.length],N(H,M),N(R,M),N(R,A),N(H,A))}}function y(){let S=new Vt;S.setAttribute("position",new Et(t,3)),S.setAttribute("color",new Et(n,3)),S.setIndex(s);let _=new tn(S,new wn({vertexColors:!0,side:Zt,toneMapped:!1}));_.name=e,i.add(_)}return{frame:h,at:f,face:g,panel:v,block:p,prism:m,finish:y}}function jp(i,e,t){let{frame:n,at:s,face:r,panel:a,block:o,prism:c,finish:l}=Fh(i,"Village \u2022 candle windows and bell tower"),u=[1,.505,.107],d=[1,.76,.32],h=(S,_,w,M,b=1)=>e(...s(S,_,w),M,u,.85,0,b),f=315,g=()=>(f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296);function v(S,_,w,M,b,A=!0){a(S,_,w,M+.105,b+.14,2891308),a(S,_,w+.01,M,b,A?[16749354,16756549,16769432,16764793]:4220312),a(S,_,w+.014,M,.022,7681576),a(S,_,w+.017,.024,b,7681576),o(S,_-b*.5-.042,w,M+.16,.071,.11,9083594,6913715,13491950),A&&h(S,_,w+.055,M*3.95,.68)}function p(S,_,w,M,b,A){n(S,_,w,M,b);let I=[6566706,3163733,6304576,5715513][A%4],P=3153198,D=1.96,N=1.05,H=1.52;o(0,.75,0,H*2,2.4,N*2,I,3419205),r(I,[-H,D-.04,N],[H,D-.04,N],[0,D+1.12,N]),a(0,.928,N+.002,2.99,1.946,[2826032,3745594,I,I]);for(let R=0;R<19;R++){let V=.071+.099*R;a(0,V,N+.004,3,.009,2825773);for(let z of[-1,1])a(z*1.482,V,N+.088,.09,.072,R%2?6045759:4599345)}for(let R of[.224,1.592,1.808,1.922])o(0,R,N+.018,3.06,.046,.088,P,P,7622729);for(let R of[-1,1])a(R*.5,.967,N+.031,.085,1.83,P);a(0,1.865,N+.07,2.89,.046,11170643);for(let R=-12;R<=12;R++){let V=R*.137,z=1.936+(.86-.64*Math.abs(V)/1.8);r(3549504,[V-.052,z+.163,1.12],[V+.052,z+.163,1.12],[V+.052,z+.24,1.12],[V-.052,z+.24,1.12])}for(let R of[-1,1]){r(R===1?[13953535,8887755,7834559,11324900]:[11192044,5664166,6980536,10993919],[0,3.29,-1.32],[R*1.801,1.94,-1.32],[R*1.801,1.94,1.32],[0,3.29,1.32]),r(5792653,[0,3.29,1.32],[R*1.801,1.94,1.32],[R*1.801,1.8,1.32],[0,3.14,1.32]),r(P,[0,3.14,1.324],[R*1.801,1.8,1.324],[R*1.801,1.72,1.324],[0,3.06,1.324]);for(let z=0;z<9;z++){let U=R*(.06+z*.209),oe=2.973-z*.154;h(U,oe,1.332,.412,.94),z>0&&c(U,oe+.132,1.326,.035,-(.087+.222*g()),.003,[7638966,10336989,14675967],4)}let V=.92*R;o(V,.582,N+.071,.839,.114,.174,5714486,P,8868160);for(let z=-3;z<=3;z++){let U=V+z*.112;r(z%2?1201479:1328700,[U-.124,.646,N+.187],[U+.109,.622,N+.187],[U,.508+g()*.072,N+.192]),z%2===0&&h(U,.595,N+.193,.264,.81)}for(let z=0;z<8;z++)h(R*(z*.188+.036),1.737-.117*Math.cos(z*.881),1.155,.34,.82);o(R*1.504,.9,0,.12,1.81,2.23,P),v(.92*R,1.01,N+.016,.542,.684,A!==2||R===1);for(let z of[-1,1]){let U=.92*R+z*.37;a(U,1.01,N+.02,.12,.764,2179660)}for(let z of[-.52,.52])o(R*1.535,1,z,.044,.55,.37,9983282,16498544),h(R*1.565,1,z,.89,.52)}o(0,.662,N+.006,.66,1.324,.044,P);for(let R of[-1,1])o(R*.305,.69,N+.05,.049,1.38,.06,8673337);o(0,.205,N+.16,.828,.172,.313,4403780,4403780,11652324),o(0,1.438,N+.16,1,.104,.401,6637624,P,11519962),o(0,1.516,N+.16,1.015,.064,.42,9677515,6716834,14019839),h(.394,1.146,1.177,.898),h(-.394,1.146,1.177,.898),v(0,.971,N+.044,.312,.366),v(0,2.224,N+.012,.404,.389),o(.895,2.71,-.59,.305,1.044,.34,5583945,3351612),o(.895,3.263,-.59,.415,.15,.43,7686987,3220292,11389163),o(.895,3.385,-.59,.422,.085,.44,9282248,5466260,15005439),t(S,w,3*b,.41)}[[8.89,-.12,-18.69,1.07,1.02,0],[3.98,-.13,-10.22,1.29,.86,1],[4.35,-.17,-14.95,.94,.91,2],[11.2,-.05,-20.93,.74,1.24,1],[4.07,-.13,6.02,2.39,1.06,3],[1.02,.11,7.66,2.03,.85,0],[8.39,-.09,7.89,2.73,1.03,1],[-3.42,.12,8.03,2.07,.97,2],[-8.52,-.13,5.45,1.34,1.08,0],[-12.28,-.03,.26,1.11,1.24,1],[-10.44,-.19,-4.09,1.17,.86,2],[-10.03,-.04,-8.48,.92,1.11,0]].forEach(S=>p(...S)),n(7.31,-.07,-12.31,1.19,.853),o(0,1.52,0,1.79,3.64,1.62,7947079,4076108);for(let S of[-1,1])o(.82*S,1.62,.818,.114,3.37,.14,4334899),v(.37*S,1.157,.821,.312,1.13);for(let S of[1.976,3.256]){o(0,S,0,1.99,.172,1.88,5317944,2826296),o(0,S+.109,0,2.05,.078,1.94,10267344,7176629,15266559);for(let _=-4;_<=4;_++)h(_*.223,S-.096,.95,.383)}for(let S of[-1,1]){for(let _=0;_<6;_++)h(S*(.158+_*.144),1.95-.14*Math.sin(_*Math.PI/5),.979,.34,.96);o(S*.789,2.646,.883,.062,1.132,.067,4861749),o(S*.65,2.646,.883,.043,1.132,.06,12223820);for(let _=0;_<6;_++)h(S*(1.119-_*.092),4.064+_*.075,.46,.4,.93)}let m=2.651;for(let S=0;S<24;S++){let _=S*Math.PI/12,w=_+Math.PI/12,M=(b,A,I)=>[Math.sin(A)*b,m+Math.cos(A)*b,I];r(16768915,[0,m,.85],M(.399,_,.85),M(.399,w,.85)),r(S%2?16163134:11888163,M(.39,_,.856),M(.485,_,.856),M(.485,w,.856),M(.39,w,.856)),S%2===0&&a(.333*Math.sin(_),m+.333*Math.cos(_),.861,.033,.047,5383475)}for(let[S,_]of[[-.89,.22],[.51,.31]])r(4462376,[-.03,m,.87],[.03,m,.87],[Math.sin(S)*_+.014,m+Math.cos(S)*_,.87],[Math.sin(S)*_-.014,m+Math.cos(S)*_,.87]);e(...s(0,m,.914),2.54,u,0,0,.58),o(0,3.622,0,1.26,.583,1.21,3547195);for(let S of[-1,1])v(.272*S,3.641,.621,.263,.32);o(0,3.95,0,1.866,.165,1.8,8602684,3415858,12114154);let y=[7376841,3427722,2310786,6654904,9086157,3955343,3560080,10142699];c(0,4.034,0,1.309,.41,.68,y,8),c(0,4.443,0,.691,1.31,.082,y,8),c(0,5.736,0,.108,.324,.007,[16761678,15768886]);for(let S=0;S<10;S++){let _=w=>{let M=w*.2*Math.PI,b=w%2?.128:.306;return[Math.sin(M)*b,6.131+Math.cos(M)*b,.058]};r(S%2?16761409:16773014,[0,6.131,.095],_(S),_(S+1))}e(...s(0,6.131,.104),2.61,d,1,1),l()}var er=Math.PI*2,_v=(i,e,t)=>i+(e-i)*t,vv=i=>Math.max(0,Math.min(1,i)),yv=new Ge(2379657),Sv=new Ge(11323903),Mv=new Ge(16772040),wv=new Ge(11389439);function Av(i,e){let s=new Uint8Array(1146880),r=new Si(s,640,448);r.magFilter=r.minFilter=Bt,r.needsUpdate=!0;for(let o of i){if(!["Village | Snow surface","Village | Draped snow"].includes(o.name))continue;let c=o.onBeforeCompile,l=o.customProgramCacheKey();o.customProgramCacheKey=()=>l+"-candle-atlas",o.onBeforeCompile=function(u,d){c.call(this,u,d),u.uniforms.trailAtlas={value:r},u.uniforms.trailStrength=e,u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)}}function a(o,c,l,u,d=0,h=1){let f=(o+5)*16-.5,g=(c+17)*16-.5,v=16*l,p=v*h;for(let m=Math.max(0,Math.floor(f-v));m<=Math.min(639,f+v);m++)for(let y=Math.max(0,Math.floor(g-p));y<=Math.min(447,g+p);y++){let S=Math.max(0,1-((m-f)/v)**2-((y-g)/p)**2),_=(m+y*640)*4+d;s[_]=Math.min(255,s[_]+Math.round(u*255*S*S*S))}}return{dab:a,dispose:()=>r.dispose()}}function Oh(i,e,t,n){let s=new Vt;for(let[o,c,l]of[["position",0,3],["lens",3,4],["tint",7,3]])s.setAttribute(o,new Et(i.flatMap(u=>u.slice(c,c+l)),l));let r=new pn({uniforms:{uTime:e,uPower:t,uHeight:{value:720},uCelebration:n},transparent:!0,depthWrite:!1,blending:Xs,toneMapped:!1,vertexShader:`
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
      }`}),a=new pi(s,r);return a.frustumCulled=!1,a.renderOrder=3,a}function Kp({scene:i,models:e,materials:t}){let n=new Nn;n.name="Starlight trail",i.add(n);let s={value:0},r={value:1},a={value:0},o=Av(t,r),{dab:c}=o,l=qp();n.add(l),Wp(i,n);let u=[],d=[],h=[1,.55,.17],f=[1,.42,.086],g=[1,.82,.48],v=[1,.075,.021],p=(k,re,fe,Me,Xe=h,Ke=1,J=0,_e=1)=>u.push([k,re,fe,Me,Ke,J,u.length,...Xe.map(ye=>ye*_e)]);function m(k,re,fe,Me,Xe=.38){let Ke;for(let J=0;J<=Me;J++){let _e=J/Me,ye=k.map((He,ke)=>_v(He,re[ke],_e));ye[1]-=4*fe*_e*(1-_e),Ke&&d.push(...Ke,...ye),J%2===0&&p(ye[0],ye[1]-.019,ye[2],J%6?Xe:Xe*1.28,J%8?h:g,1,J%6?0:1),Ke=ye}}let y=new Qn({vertexColors:!0,metalness:.07,roughness:.69});y.onBeforeCompile=k=>{k.vertexShader=`varying vec3 toyPoint;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      toyPoint=position;`),k.fragmentShader=`varying vec3 toyPoint;
`+k.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)};let S=new Map;e?.traverse(k=>{k.isMesh&&(S.set(k.name,k.geometry),k.material.dispose())});function _(k,re,fe,Me,Xe=0,Ke=1,J=n){let _e=S.get(k),ye=_e?new tn(_e,y):new Nn;return ye.name=k,ye.position.set(re,fe,Me),ye.rotation.y=Xe,ye.scale.setScalar(Ke),J.add(ye),ye}function w(k,re,fe,Me,Xe=!1){let Ke=_(Xe?"TealBox":"Parcel",k,-.026,re,fe,Me),J=_(Xe?"TealLid":"Lid",0,Xe?.433:.495,0,0,1,Ke);return c(k,re,Me*1.06,1.08,1),J}function M(k,re,fe=1,Me=0){_("Lantern",k,-.019,re,Me,fe),c(k,re,fe*1.51,.78),c(k,re,fe*.49,1.12,1),c(k,re,fe*.275,1,1),p(k,.288*fe,re,1.53*fe,h,.77,0,1.18)}function b(k,re,fe,Me=!1){let Xe=_("Fir",k,.01,re,0,fe),Ke=_("Topper",0,2.175,0,.85,1,Xe);c(k,re,fe*1.72,.84,1),c(k,re,1.95*fe,.51),p(k,2.185*fe,re,1.28*fe,h,.65,Me?2:1);for(let J=0;J<93;J++){let _e=er*J/22.6,ye=.323+J*.0184,He=.863-ye*.363;p(k+Math.sin(_e)*He*fe,ye*fe,re+Math.cos(_e)*He*fe,(.28+(J%5===0?.15:0))*fe,J%7===2?v:J%4?h:g,1,Me?2:J%12?0:1)}return Ke}let A=_("Greeter",24.404,-.07,-5.542,.927,1.012),I=_("Mitten",.304,.478,0,0,1,A);c(24.404,-5.542,1.09,1.26,1),c(24.61,-5.32,.52,.56,1),c(24.134,-5.55,.79,.47,1);let P=w(20.72,-10.593,.967,1.047);w(20.852,-11.197,1.15,.86,!0);let D=_("Postcard",15.131,.817,-8.125,2.037,.718),N=_("Hare",10.78,.029,-2.41,1.98,1.05);c(10.78,-2.41,.74,1.28,1);let H=_("Robin",4.112,.485,-.587,1.91,1.017),R=b(2.398,-2.184,.86,!0);b(19.722,-11.313,.977),b(11.863,-6.243,1.032),b(7.665,1.28,.88),w(12.394,-6.23,2.36,.72),w(12.086,-5.73,2.1,.92,!0),w(2.901,-1.803,1.11,.697,!0),w(2.397,-1.447,.54,.648);for(let[k,re,fe,Me]of[[24.732,-5.026,.665,.69],[21.25,-11.255,.81,.88],[15.091,-8.555,.663,2.06],[11.097,-2.11,.72,1.74],[4.134,-1.03,.818,.8],[1.887,-1.715,.71,1.22],[8.923,-4.06,.82,.14],[17.443,-7.76,.84,1.13],[24.92,-7.946,.75,.61]])M(k,re,fe,Me);for(let[k,re,fe,Me]of[[26.19,-6.911,.62,-.18],[25.28,-7.602,.55,.14],[14.665,-8.28,1.1,-.12],[11.628,-5.754,2.1,.18],[4.227,-1.227,2,.07],[2.044,-2.303,.78,.17]]){let Xe=_("Cane",k,0,re,fe,.84);Xe.rotation.z=Me,c(k,re,.27,.48,1)}for(let[k,re,fe]of[[4.1,-.587,.92],[15.131,-8.125,.62],[2.05,-2.1,1.42],[3.3,-1.46,.88],[24.76,-7.94,.43],[25.28,-7.602,.31],[23.6,-6.01,.48],[14.66,-8.28,.39],[10.33,-4.64,.88]])c(k,re,fe,.74,1);for(let[k,re,fe]of xs.lights)p(k,re,fe,.34,g,.82);for(let[k,re,fe]of xs.windows)p(k,re,fe,3.34,f,0,0,.94),c(k,fe,2.6,.32);for(let[k,re,fe]of[[24.47,1.08,-9.58],[19.39,1.08,-8.63],[23.594,1.15,-6.776],[19.788,1.15,-8.359],[16.134,1.15,-6.361],[10.48,1.36,-4.83],[2.74,1.15,2.819]])p(k,re,fe,1.61,h,.78,.26),c(k,fe,.413,.771,1),c(k,fe,2.27,.556);p(2.42,1.32,-4.65,3.18,h,0,0,.5),c(2.65,-4.58,3.66,.7),c(.22,-2.4,2.64,.4),p(-.53,1.31,-2.942,2.48,h,0,0,.91),p(.02,1.42,-2.799,1.58,h,.25);for(let k=0;k<21;k++){let re=er*k/21;p(1.53+Math.sin(re)*.274,1.266+.318*Math.cos(re),-2.873,.238,k%3?h:g,.98)}m([23.592,1.781,-5.947],[26.248,1.781,-7.545],.15,34,.237),m([23.592,1.72,-5.95],[19.24,2.25,-7.601],.34,38,.356),m([16.89,2.27,-7.532],[17.39,2.24,-12.984],.475,54,.451),m([24.182,2.255,-11.711],[20.243,2.255,-11.711],.246,42),m([21.041,2.25,-7.574],[16.8,2.26,-7.53],.351,40),m([17.01,2.19,-7.451],[13.43,2.51,-8.106],.289,34),m([13.46,2.44,-8.026],[11.863,2.24,-6.243],.271,22),m([10.65,1.849,-4.617],[8.635,1.96,-4.52],.19,20),m([9.951,2.393,-4.625],[9.44,2.58,-.04],.471,42,.41),m([2.672,1.91,-6.357],[2.669,1.92,-3.317],.198,32),m([2.59,1.94,-3.08],[2.398,1.927,-2.184],.158,10),m([-1.617,1.948,-2.759],[.485,3.171,-2.756],.065,24),m([.485,3.171,-2.756],[2.55,1.94,-2.756],.065,24);for(let k=0;k<42;k++){let re=k/41;p(26.53-2.17*re,.887+.063*Math.cos(6*Math.PI*re),-5.839-3.302*re,.185,k%3?h:v,.83)}jp(n,p,c),Xp(Fh,n,p,c,d);let V=new Vt;V.setAttribute("position",new Et(d,3));let z=new Us(V,new ps({color:3679514,transparent:!0,opacity:.77}));n.add(z);let U=Oh(u,s,r,a);n.add(U);for(let[k,re]of xs.steps)c(k,re,.188,.85,1,1.16),c(k+.021,re-.133,.121,.119,2,1.18);let oe=[];for(let k of t){if(!k.color)continue;let re=k.name,fe=/CabinWood|CabinTrim|DoorWood|pine planks|Spruce wood/i.test(re)?[1.31,.906,.711]:/Draped snow|Snow caps/.test(re)?[.73,.878,1.18]:/garland lamps|Honey window glass|Frosted lantern/.test(re)?[2.31,1.51,.91]:/window interiors|behind linen/.test(re)?[2.05,1.31,.83]:/Oxide red|Red mailbox|Crimson|Cranberry|ribbon|velvet/.test(re)?[1.46,1.08,1.02]:/Green needles|Evergreen garland|Mat_FirSprig|Fir needles/.test(re)?[.81,1.64,1.93]:/Footprint rim/.test(re)?[.57,.78,1.06]:null;fe&&oe.push([k.color,k.color.clone(),k.color.clone().multiply(new Ge(...fe))])}let $=i.children.find(k=>k.isHemisphereLight),ie=i.children.find(k=>k.isDirectionalLight),le=$.color.clone(),Ee=$.groundColor.clone(),me=ie.color.clone(),W=ie.intensity,ce=$.intensity,de=-1;function be(k,re){let fe=Math.sin(Math.PI*vv(re)),Me=Math.abs(Math.sin(re*er))*fe;I.rotation.z=.12+(k===0?fe*(.42+Math.sin(re*5*Math.PI)*.57):0),A.rotation.z=k===0?-.075*fe:0,P.position.y=.495+(k===1?.32*fe:0),P.rotation.z=k===1?fe*-.32:0,D.position.y=.817+(k===2?.674*fe:0),D.position.x=15.131+(k===2?.16*fe:0),D.rotation.z=k===2?fe*Math.sin(re*er)*.36:-.08,N.position.y=.029+(k===3?.4*Me:0),N.rotation.z=k===3?.168*fe*Math.sin(re*er):0,N.rotation.x=k===3?-.18*fe:0,H.position.y=.485+(k===4?.31*Me:0),H.rotation.y=1.91+(k===4?fe*Math.sin(re*er)*1.2:0),R.rotation.y=.85+(k===5?er*re:0),R.scale.setScalar(1+(k===5?.34*fe:0)),a.value=k===5?1.3*fe:0}return{animate:be,render(k,re,fe,Me){if(r.value=k,n.visible=k>.001,de!==k){for(let[Xe,Ke,J]of oe)Xe.lerpColors(Ke,J,k);ie.color.lerpColors(me,Sv,k),ie.intensity=W*(1+.11*k),$.color.lerpColors(le,wv,k),$.groundColor.lerpColors(Ee,Mv,.085*k),$.intensity=ce*(1-.036*k),z.material.opacity=.73*k,de=k}n.visible&&(l.position.setFromMatrixPosition(Me.matrixWorld),i.fog.color.lerp(yv,k*.78),i.fog.density*=1-.32*k,s.value=re,U.material.uniforms.uHeight.value=fe)},dispose(){o.dispose(),y.dispose()}}}var Tv=["entry","fence","square","sled","sidewall","porch","door"],oo=[["snowman","\u8DDF\u96EA\u4EBA\u63EE\u63EE\u624B",[24.404,.69,-5.542],.59,[24.57,1.392,-5.814]],["present","\u6253\u958B\u7DDE\u5E36\u79AE\u7269\u76D2",[20.72,.424,-10.593],.509,[20.72,1.025,-10.593]],["letter","\u8B93\u8056\u8A95\u4FE1\u98DB\u8D77\u4F86",[15.045,.829,-8.089],.446,[14.831,1.244,-8.345]],["bunny","\u8DDF\u96EA\u5154\u4E00\u8D77\u8DF3",[10.78,.58,-2.41],.538,[10.688,1.207,-2.678]],["robin","\u9017\u9017\u6234\u7D05\u5E3D\u7684\u77E5\u66F4\u9CE5",[4.112,.852,-.587],.417,[4.012,1.281,-.735]],["tree","\u9EDE\u4EAE\u8056\u8A95\u6A39",[2.398,1.113,-2.184],.708,[2.398,1.905,-2.184]]];function Ev(){let i;return{ring(e,t){try{if(document.hidden)return;let n=window.AudioContext||window.webkitAudioContext;if(!n)return;i??=new n,i.state!=="running"&&i.resume().catch(()=>{});let s=[523.25,659.25,783.99,880,783.99,1046.5][e];(e===5?[.5,.75,1,1.25,1.5]:t?[1,1.5]:[1]).forEach((a,o)=>{let c=i.currentTime+.008+.126*o;for(let[l,u,d]of[[1,.064,.71],[2.006,.019,.395],[3.011,.008,.256]]){let h=i.createOscillator(),f=i.createGain();h.frequency.value=s*a*l,f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(u*(t?1:.63),c+.012),f.gain.exponentialRampToValueAtTime(1e-5,c+d),h.connect(f),f.connect(i.destination),h.start(c),h.stop(c+d+.01),h.onended=()=>{h.disconnect(),f.disconnect()}}})}catch{}},dispose(){i&&i.state!=="closed"&&i.close().catch(()=>{}),i=null}}}function Yp({scene:i,models:e,materials:t,redraw:n,hasIdle:s}){let r=Kp({scene:i,models:e,materials:t}),a=document.querySelector(".stage"),o=document.getElementById("scene-frame"),c=matchMedia("(prefers-reduced-motion: reduce)"),l=Ev(),u=(me,W,ce=a)=>{let de=document.createElement(me);return W&&(de.id=W),ce.appendChild(de),de},d=u("div","sky-lights");d.setAttribute("role","img");let h=oo.map((me,W)=>{let ce=u("i",null,d);return ce.style.setProperty("--drop",[0,5,8,8,5,0][W]+"px"),ce}),f=u("button","trail-wish");f.type="button";let g=u("i",null,f);g.setAttribute("aria-hidden","true");let v=u("div","trail-magic");v.setAttribute("aria-hidden","true");let p=0;function m(me){clearTimeout(p),delete v.dataset.guide,M>=0&&M<6&&!document.hidden&&(p=setTimeout(()=>{M>=0&&M<6&&!document.hidden&&!N&&(v.dataset.guide="follow")},me))}let y=Array.from({length:5},(me,W)=>{let ce=u("i",null,v);return ce.className="boot-glint",ce.style.setProperty("--delay",W*.31+"s"),ce}),S=u("span","star-notice");S.className="sr-only",S.setAttribute("role","status");let _=new B,w="",M=-1,b=0,A="",I=-1,P=0,D=0,N=!1,H=-1,R=-1/0;function V(me){b=me,d.dataset.lit=String(me),d.setAttribute("aria-label","\u96EA\u8DEF\u4E0A\u4EAE\u8D77\u4E86 "+me+" \u9846\u661F\uFF0C\u5171\u516D\u9846"),h.forEach((W,ce)=>W.classList.toggle("found",ce<me)),f.classList.toggle("found",me>M)}function z(){P&&cancelAnimationFrame(P),P=0,I=-1,H=-1,r.animate(-1,0)}function U(){if(c.matches||typeof v.animate!="function")return;y.filter(W=>!W.hidden).forEach((W,ce)=>{for(let de=0;de<5;de++){let be=u("i",null,v);be.className="snow-puff",be.style.left=W.style.left,be.style.top=W.style.top;let k=(de-2)*10,re=-14-de%2*14-ce*3;be.animate([{opacity:0,transform:"scale(.25)"},{opacity:.93,offset:.21},{opacity:0,transform:"translate("+k+"px,"+re+"px) scale(.62)"}],{duration:485,delay:ce*65+de*22,easing:"ease-out",fill:"backwards"}).onfinish=()=>be.remove()}})}function oe(me,W){me==="walking"&&M===W&&W!=null?(P&&cancelAnimationFrame(P),P=0,U(),b<=W&&(l.ring(W,!1),$(),c.matches||(H=W,I=performance.now())),V(W+1)):z(),w=me,M=Tv.indexOf(me),A="",R=-1/0,M>=0&&(M===0?(V(0),S.textContent=""):V(M)),m(5e3),f.hidden=!0,d.hidden=M<0&&w!=="walking",d.classList.toggle("all-lit",b===6),M>=0&&M<6&&(f.dataset.sight=oo[M][0],f.setAttribute("aria-label",oo[M][1]));for(let de of y)de.hidden=!0;(M===0||M<0&&w!=="walking")&&v.querySelectorAll(".twinkle,.wish-flight,.snow-puff").forEach(de=>de.remove())}function $(){if(c.matches||typeof g.animate!="function")return;let me=g.getBoundingClientRect(),W=h[M].getBoundingClientRect(),ce=me.left+me.width*.5,de=me.top+me.height*.5,be=W.x+W.width/2-ce,k=W.y+W.height/2-de;for(let fe=0;fe<17;fe++){let Me=fe*2.4,Xe=fe%5*.15+.52,Ke=Math.min(124,innerWidth*.19)*(.42+fe%4*.18),J=u("i",null,v);J.className="twinkle",J.style.left=ce+"px",J.style.top=de+"px",J.animate([{transform:"scale(.2)",opacity:0},{opacity:1,offset:.17},{transform:"translate("+Ke*Math.cos(Me)+"px,"+(Ke*Math.sin(Me)+24)+"px) scale("+Xe+") rotate(135deg)",opacity:0}],{duration:680+50*(fe%6),easing:"ease-out"}).onfinish=()=>J.remove()}let re=u("i",null,v);re.className="wish-flight",re.style.left=ce+"px",re.style.top=de+"px",re.animate([{transform:"scale(1)",opacity:1},{transform:"translate("+be*.57+"px,"+(k*.53-42)+"px) scale(1.3) rotate(105deg)",opacity:1},{transform:"translate("+be+"px,"+k+"px) scale(.62) rotate(216deg)",opacity:.35}],{duration:725,easing:"ease-in-out"}).onfinish=()=>re.remove()}function ie(me){P=0,!(N||I<0||document.hidden)&&(!s()&&me-D>31&&(D=me,n()),I>=0&&(P=requestAnimationFrame(ie)))}f.addEventListener("click",()=>{f.hidden||M<0||M>=6||document.body.dataset.roadState!==w||document.body.dataset.visitState!=="exterior"||performance.now()-R<1320||(R=performance.now(),l.ring(M,!0),$(),V(M+1),m(850),S.textContent=oo[M][1]+"\uFF0C\u7B2C"+(M+1)+"\u9846\u661F\u4EAE\u4E86",!c.matches&&(H=M,I=performance.now(),P||(P=requestAnimationFrame(ie))))});function le(){m(3e3),!document.hidden&&I>=0&&M>=0&&!P&&(P=requestAnimationFrame(ie))}document.addEventListener("visibilitychange",le);function Ee(me){if(M<0||M>6)return;let W=[innerWidth,innerHeight,M,me.projectionMatrix.elements[5],me.projectionMatrix.elements[9]].join();if(A===W)return;A=W;let ce=o.getBoundingClientRect(),de=ut=>(_.set(...ut).project(me),[ce.x+(.5+_.x*.5)*ce.width,ce.y+(.5-_.y*.5)*ce.height]);if(M===6){if(c.matches||typeof g.animate!="function"||d.dataset.complete)return;d.dataset.complete="true";let[ut,je]=de([.846,.97,-3.018]);h.forEach((st,ct)=>{let tt=st.getBoundingClientRect(),F=tt.x+tt.width/2,wt=tt.y+tt.height/2,Mt=u("i",null,v);Mt.className="wish-flight",Mt.style.left=F+"px",Mt.style.top=wt+"px",Mt.animate([{opacity:0,transform:"scale(.4)"},{opacity:1,transform:"scale(.65)",offset:.12},{opacity:1,transform:"translate("+((ut-F)*.75+32)+"px,"+(je-wt)*.38+"px) rotate(90deg) scale(.56)"},{opacity:0,transform:"translate("+(ut-F)+"px,"+(je-wt)+"px) rotate(220deg) scale(.2)"}],{duration:1e3,delay:ct*105,easing:"ease-in-out",fill:"backwards"}).onfinish=()=>Mt.remove()});return}delete d.dataset.complete;let[,,be,k,re]=oo[M],[fe,Me]=de(be),[Xe,Ke]=de(re),J=Math.abs(Me-de([be[0],be[1]+k,be[2]])[1]),_e=Math.min(Math.max(60,innerWidth*.33),Math.max(68,J*1.91,2*Math.abs(Xe-fe)+50)),ye=Math.min(innerHeight-10,Math.max(66,J+Math.max(Me-Ke+28,J))),He=Math.max(2,Math.min(innerWidth-_e-2,fe-_e/2)),ke=Math.max(4,Math.min(innerHeight-ye-4,Me+J-ye));Object.assign(f.style,{left:He+"px",top:ke+"px",width:_e+"px",height:ye+"px"}),g.style.left=Math.max(24,Math.min(_e-24,Xe-He))+"px",g.style.top=Math.max(26,Math.min(ye-22,Ke-ke))+"px",f.hidden=!1,y.forEach((ut,je)=>{let[st,ct]=xs.steps[M*9+je],[tt,F]=de([st,.035,ct]);ut.style.setProperty("--step",je),ut.style.setProperty("--size",Math.max(18,Math.min(innerWidth*.095,Math.abs(tt-de([st+.107,.035,ct-.069])[0])*.91))+"px"),ut.hidden=tt<5||tt>innerWidth-5||F>innerHeight-8||F<0,ut.style.left=tt+"px",ut.style.top=F+"px"})}return{arrive:oe,render(me,W,ce,de,be){if(I>=0){let k=Math.min(1,Math.max(0,(performance.now()-I)/1350));r.animate(H,k),k>=1&&(I=-1)}r.render(be?me:0,c.matches?0:W,ce,de),be&&Ee(de)},dispose(){N=!0,clearTimeout(p),z(),l.dispose(),r.dispose(),document.removeEventListener("visibilitychange",le),[f,d,v,S].forEach(me=>me.remove())}}}var ul={surface:[[2313,0,-1633,9865,106],[2314,0,-1416,9804,1373],[2315,0,-3,9997,-259],[2393,0,-1183,9878,1009],[2394,48,-1533,9881,-121],[2395,120,69,9973,-730],[2396,0,1790,9721,-1517],[2474,0,11,9843,1765],[2475,24,131,9988,-475],[2476,948,262,9815,-1896],[2477,0,-118,9951,-979],[2478,0,-12,1e4,-12],[2555,0,1255,9874,963],[2556,348,1950,9792,-569],[2557,1050,698,9930,-954],[2558,114,98,9953,-962],[2559,0,260,9996,-120],[2636,0,1945,9804,-299],[2637,203,1522,9877,355],[2638,942,855,9963,-64],[2639,31,447,9961,-760],[2640,0,255,9996,-87],[2717,0,-10,9993,-366],[2718,0,404,9978,531],[2719,13,512,9986,146],[2720,0,281,9987,-426],[2799,0,-434,9987,281],[2800,0,-101,9999,57],[2801,0,-34,9990,-435],[2879,0,-291,9993,222],[2880,206,-777,9962,402],[2881,245,-1139,9935,-57],[2882,0,-621,9959,-654],[2953,0,-1055,9920,691],[2954,0,-1700,9853,192],[2955,0,-1599,9865,-344],[2960,0,-668,9941,851],[2961,784,-1426,9839,1075],[2962,1050,-706,9947,-747],[2963,0,-70,9932,-1159],[2964,0,-100,9999,-65],[3030,0,1493,9880,-389],[3031,0,1833,9775,-1043],[3032,0,1430,9891,362],[3033,0,1197,9851,1233],[3034,1,381,9864,1597],[3035,1,-193,9978,632],[3036,0,1189,9841,-1318],[3041,0,-1006,9914,843],[3042,496,767,9970,103],[3043,967,762,9932,-886],[3044,129,42,9956,-938],[3045,0,-129,9999,-31],[3110,0,1344,9890,614],[3111,420,1089,9933,-386],[3112,217,-330,9994,-41],[3113,0,201,9997,-136],[3114,199,534,9885,1412],[3115,312,526,9786,1991],[3116,38,1419,9879,-628],[3117,0,2034,9588,-1982],[3122,0,1422,9868,-769],[3123,164,1306,9914,-41],[3124,1029,950,9952,-220],[3125,23,712,9961,-515],[3126,0,91,9999,99],[3159,0,107,9982,593],[3193,0,-214,9996,191],[3194,29,52,9988,487],[3195,136,148,9996,-220],[3196,0,-24,9993,-378],[3197,44,-98,9930,1179],[3198,1050,540,9878,1458],[3199,981,740,9915,-1070],[3200,0,-45,9947,-1031],[3201,0,-1,1e4,-1],[3205,0,442,9984,-361],[3206,0,278,9996,109],[3207,8,241,9994,-229],[3208,0,-147,9998,125],[3246,0,83,9999,91],[3280,0,323,9993,176],[3281,0,384,9993,-13],[3282,0,-61,9998,184],[3283,0,-23,9955,952],[3284,1016,545,9950,840],[3285,1050,588,9964,-613],[3286,28,155,9961,-866],[3287,0,-3,1e4,-8],[3292,0,-345,9986,413],[3293,0,-297,9995,-91],[3371,0,348,9993,154],[3372,2,553,9972,496],[3373,0,761,9948,678],[3374,476,538,9983,-209],[3375,71,91,9990,-436],[3376,0,201,9998,-79],[3738,0,-51,1e4,66],[3739,0,91,9993,357],[3740,0,44,9975,709],[3741,278,292,9995,-104],[3742,0,165,9992,-362],[3964,0,-887,9958,210],[3965,34,-383,9993,2],[3966,0,-708,9942,811],[3967,105,-906,9958,-106],[3968,0,-377,9976,-587],[4713,0,1314,9899,-528],[4714,0,197,9945,-1025],[4715,0,-215,9818,-1889],[4722,0,-1562,9877,-76],[4723,59,-977,9952,30],[4724,1050,-1084,9877,1130],[4725,1020,-610,9957,-698],[4726,0,-232,9945,-1017],[4727,0,-243,9997,24],[4728,0,169,9996,-244],[4729,0,144,9999,11],[4730,0,-161,9996,240],[4731,0,-95,1e4,-26],[4732,0,-18,9949,1011],[4768,0,-55,9999,-153],[4824,0,637,9957,679],[4825,138,-529,9931,-1049],[4830,0,473,9987,193],[4841,424,-80,9870,-1606],[4904,17,-281,9991,-325],[4922,504,821,9896,-1177],[4976,0,-154,9999,-60],[5010,0,-529,9975,-471],[5046,0,-581,9972,-473],[5061,246,-1384,9892,-475],[5109,0,1142,9926,401],[5110,209,-595,9929,1035],[5111,2,581,9943,-897],[5112,0,498,9970,-591],[5119,0,-413,9906,-1303],[5120,179,-2,1e4,-43],[5121,865,90,9964,840],[5122,1050,-187,9974,-696],[5123,255,-923,9941,-577],[5124,207,-1021,9944,-287],[5125,237,-982,9947,-303],[5126,304,-1080,9939,234],[5127,229,-1034,9944,223],[5128,106,-886,9958,-215],[5129,0,-442,9972,608],[5130,0,-131,9983,576],[5165,0,-265,9995,-156],[5222,411,1929,9729,-1278],[5422,434,-45,9950,-998],[5466,84,1065,9926,-580],[5607,425,542,9960,711],[5626,0,694,9940,-847],[5708,271,924,9748,2028],[5714,93,-166,9879,-1545],[5802,0,32,9996,292],[5803,269,1432,9895,-172],[5804,396,877,9880,-1273],[5806,0,44,9999,-124],[5813,0,563,9971,-518],[5814,31,1141,9796,-1654],[5815,189,223,9992,325],[5816,904,828,9947,605],[5817,1134,1040,9945,-105],[5818,1147,51,9998,171],[5819,1037,-210,9992,-330],[5820,1160,29,9992,-397],[5821,823,-1,9996,276],[5822,1012,87,1e4,44],[5823,847,221,9987,-454],[5824,391,-642,9960,617],[5825,0,-366,9993,1],[5878,237,1381,9777,1584],[5898,312,32,9941,-1082],[6029,50,1382,9742,1785],[6030,0,170,9998,-84],[6085,267,1088,9935,-338],[6110,0,-64,9990,-453],[6196,0,266,9992,-311],[6235,0,-42,9995,-313],[6257,0,-219,9995,244],[6278,0,-88,9995,-309],[6300,57,1206,9923,-286],[6317,0,-135,9997,-225],[6452,0,519,9969,-589],[6540,0,468,9989,-31],[6541,0,89,9999,-87],[6544,0,-3,1e4,-19],[6545,0,-224,9980,599],[6547,0,1336,9890,634],[6548,34,1986,9752,-973],[6549,601,759,9961,-446],[6550,444,727,9970,-253],[6551,117,1418,9898,-163],[6552,97,1049,9926,604],[6553,469,974,9945,379],[6554,676,1415,9884,-559],[6555,110,1131,9933,-220],[6556,84,1078,9940,182],[6557,46,1273,9919,6],[6558,85,-424,9929,1109],[6559,0,-892,9932,753],[6619,0,-72,9997,231],[6739,0,-961,9953,85],[6839,0,62,9999,125],[6877,0,37,9998,212],[6924,0,-19,9998,221],[6925,14,-619,9976,301],[7002,0,45,1e4,-53],[7140,201,-1192,9912,578],[7187,5,-255,9997,-39],[7238,0,-182,9973,708],[7239,321,-1292,9915,-178],[7240,6,-498,9986,151],[7241,0,398,9988,277],[7242,0,1310,9905,-420],[7243,13,837,9965,1],[7244,576,322,9995,71],[7245,168,-191,9995,-242],[7246,1,-829,9965,135],[7247,0,-467,9982,381],[7248,0,386,9989,-247],[7249,0,437,9983,-398],[7250,0,229,9997,-54],[7251,0,454,9990,-56],[7252,0,30,9938,1111],[7253,0,313,9915,1267],[7353,378,-1409,9849,1002],[7372,63,-578,9980,-243],[7425,370,-328,9761,2149],[7426,119,-579,9982,-125],[7430,81,199,9801,1974],[7431,200,-1643,9817,-960],[7435,0,-1255,9755,1805],[7437,44,-2249,9688,-1040],[7470,0,-315,9994,160],[7471,0,-1112,9867,1186],[7472,333,-498,9952,-843],[7473,168,-223,9986,-474],[7474,74,-214,9989,-418],[7475,0,-629,9971,440],[7476,0,-289,9994,174],[7477,407,-654,9966,496],[7478,563,-1034,9944,212],[7479,4,-978,9948,-282],[7480,0,-923,9943,-526],[7525,10,-581,9835,-1712],[7531,0,-351,9891,-1432],[7535,0,530,9971,-540],[7540,0,1126,9868,-1163],[7574,243,194,9965,-818],[7575,370,-294,9991,-310],[7576,551,-661,9978,78],[7577,25,-183,9996,-208],[7578,0,-267,9991,339],[7579,6,-842,9920,945],[7580,88,-405,9990,167],[7581,0,-859,9962,167],[7630,0,1416,9894,316],[7636,0,1043,9934,477],[7637,62,1748,9801,940],[7638,50,1469,9855,851],[7641,174,1621,9853,537],[7643,298,1005,9916,-812],[7644,1,851,9964,62],[7646,475,997,9940,-446],[7648,400,367,9986,-372],[7681,38,1469,9890,174],[7682,461,538,9970,566],[7683,245,20,9999,-148],[7684,316,27,9999,-102],[7685,104,-362,9993,84],[7686,243,-852,9924,888],[7687,0,298,9995,39],[7688,0,846,9962,184],[7733,453,185,9998,10],[7734,0,1387,9898,-327],[7737,459,287,9994,-176],[7739,263,766,9965,341],[7742,125,767,9970,139],[7745,0,2091,9774,321],[7747,164,428,9990,135],[7757,193,93,9990,438],[7783,101,93,9991,417],[7835,12,-666,9978,-67],[7878,0,-889,9952,397],[7903,0,1043,9945,-70],[7927,0,-1280,9918,-36],[7951,28,1446,9857,862],[8008,5,230,9991,349],[8009,567,996,9947,234],[8010,63,964,9953,24],[8011,71,997,9932,602],[8012,0,565,9973,463],[8013,5,197,9998,-23],[8014,0,31,9972,-752],[8059,0,61,9995,320],[8089,143,1063,9940,268],[8132,142,709,9937,863],[8133,0,-139,9996,260],[8153,0,784,9969,68],[8178,0,96,9999,135],[8179,0,-194,9998,15],[8180,0,-236,9996,-121],[8181,0,-711,9971,262],[8207,0,-323,9991,-275],[8208,0,1109,9931,385],[8236,0,-272,9996,-20],[8247,0,-631,9979,-164],[8248,153,468,9982,378],[8263,0,-258,9996,85],[8287,0,602,9980,-213],[8326,0,498,9987,-59],[8370,0,404,9990,182],[8421,0,489,9985,265],[8443,0,163,9996,-211],[8469,0,385,9982,452],[8480,0,524,9980,343],[8502,0,353,9978,553],[8567,0,706,9968,368],[11524,0,147,9851,1714],[11564,0,-54,9998,205],[11565,0,-514,9869,1530],[11611,0,-2113,9643,1598],[11614,224,-1042,9567,2719],[11621,0,-998,9936,529],[11624,641,-659,9706,2315],[11630,0,1151,9875,1078],[11634,679,337,9676,2503],[11681,0,-74,9907,1355],[11682,333,157,9859,1664],[11683,0,1548,9699,-1881],[11684,0,869,9878,-1289],[11780,0,2149,9766,-20],[11800,706,242,9690,2460],[11930,8,2363,9594,-1540],[11956,668,634,9855,1571],[12047,0,-259,9886,-1483],[12062,0,1302,9877,-862],[12072,766,1354,9747,1776],[12117,0,-1280,9918,-37],[12118,0,-1079,9872,-1173],[12121,0,64,9995,296],[12122,587,1931,9809,-210],[12123,0,2613,9610,-909],[12124,0,805,9962,-324],[12163,1,-2756,9611,-192],[12167,0,1916,9793,-647],[12168,462,1260,9882,874],[12169,39,-2632,9639,407],[12170,0,-408,9923,-1174],[12172,2,-1622,9841,-723],[12173,0,157,9995,-280],[12174,15,1765,9828,-538],[12175,0,-73,9940,-1089],[12178,0,-729,9864,-1476],[12180,0,162,9993,351],[12181,0,-185,9885,-1499],[12184,0,-287,9881,-1511],[12219,0,-108,9997,-233],[12220,0,-358,9992,170],[12221,184,-547,9780,-2013],[12224,0,317,9994,168],[12225,0,273,9986,448],[12268,0,-309,9876,-1537],[12274,0,-12,9900,-1409],[12331,0,-272,9863,-1629],[12351,30,152,9930,-1168],[12480,48,525,9952,-828],[12481,0,-222,9997,114],[12598,0,1614,9757,-1483],[12599,597,1163,9911,650],[12600,1,869,9959,239],[12601,0,-323,9875,-1543],[12627,0,84,9998,200],[12628,0,-195,9994,282],[12629,0,21,9998,-217],[12683,1,-366,9959,-829],[12703,146,-907,9958,157],[12733,0,-255,9996,-142],[12735,363,-331,9965,766],[12803,0,189,9998,19],[12821,408,91,9999,-75],[12983,0,1332,9863,-974],[12984,0,848,9939,704],[12985,0,915,9922,848],[12991,0,38,1e4,81],[12992,3,-141,9987,484],[12993,342,-154,9999,68],[12994,0,-306,9994,181],[13032,0,140,9999,-38],[13055,417,1654,9844,603],[13152,1,-328,9993,157],[13174,159,-688,9974,201],[13267,151,-966,9917,854],[13288,500,-644,9977,214],[13332,0,187,9997,153],[13426,411,-907,9887,1191],[13447,696,-819,9965,-141],[13484,0,71,9943,1063],[13485,0,-218,9896,1424],[13489,0,-15,9997,232],[13490,639,-919,9958,20],[13491,709,197,9997,-141],[13492,0,168,9990,409],[13630,516,-217,9911,1317],[13653,610,866,9945,-583],[13752,688,-155,9986,512],[13773,200,1369,9899,-377],[13797,0,-489,9900,-1325],[13924,718,872,9954,-384],[13960,17,-781,9963,361],[13974,0,8,9992,403],[13995,257,-2417,9387,-2457],[14010,0,584,9973,455],[14046,0,21,9972,750],[14081,0,-958,9935,614],[14082,439,-732,9938,840],[14083,0,-495,9937,1007],[14084,0,-480,9778,-2040],[14085,0,-377,9968,-711],[14088,619,1740,9844,-251],[14089,74,64,9999,106],[14090,0,-87,9996,272],[14092,0,-520,9985,149],[14093,0,-215,9996,-189],[14094,0,987,9951,-43],[14197,0,111,9983,565],[14228,417,1907,9813,-250],[14258,0,317,9992,245],[14260,281,-3382,9405,341],[14283,0,-345,9993,117],[14284,490,8,9674,-2532],[14306,0,-386,9993,27],[14328,0,-296,9996,-38],[14351,0,-149,9999,-42],[14371,0,834,9962,-240],[14392,417,-1348,9900,416],[14411,0,-80,9863,-1647],[14485,0,-230,9997,116],[14505,428,482,9977,480],[14523,415,-617,9738,-2189],[14631,0,-799,9958,446],[14632,3,-255,9987,446],[14633,0,529,9967,608],[14634,0,231,9760,-2165],[14635,0,-52,9990,-434],[14640,127,-718,9870,1438],[14641,0,-1070,9939,-285],[14642,0,-1765,9823,634],[14643,287,-669,9968,-442],[14644,417,253,9948,-988],[14645,0,-694,9964,479],[14701,0,-36,9997,253],[14724,220,598,9971,480],[14749,74,1022,9705,-2181],[14870,0,-234,9995,201],[14913,0,-1714,9800,1009],[14952,0,-88,9938,-1107],[15089,0,-497,9938,992],[15302,0,-68,9994,-352],[15303,0,855,9954,-421],[15310,0,-367,9818,1866],[15312,0,-1265,9913,-350],[15313,54,525,9799,-1925],[15314,3,72,1e4,-24],[15315,0,-879,9912,990],[15455,0,-390,9878,1506],[15583,0,442,9861,1602],[15584,0,-711,9775,1986],[15708,0,316,9883,1494],[15709,0,164,9698,2433],[15811,0,15,9998,215],[15812,10,165,9693,2455],[15814,0,516,9856,-1611],[15815,0,500,9799,-1930],[15816,0,-29,9973,736],[15856,0,-426,9605,2750],[15857,0,237,9890,1460],[15862,0,21,9779,2089],[15863,78,-306,9937,1075],[15867,0,1876,9795,736],[15868,259,250,9756,2183],[15873,0,3268,9353,1359],[15874,210,1448,9858,849],[15917,304,1748,9595,2209],[15918,97,1724,9680,1823],[15919,0,1134,9814,-1548],[15920,0,-243,9958,-883],[15922,0,354,9977,-571],[15923,0,-80,1e4,-53],[15958,100,1195,9928,102],[15960,0,416,9984,383],[15962,140,42,9880,1542],[15965,0,634,9917,1122],[15967,61,-602,9944,874],[15968,58,-116,9991,405],[15969,42,-82,9993,372],[15970,40,308,9759,2161],[15973,19,442,9968,-670],[15974,3,-371,9985,-406],[16018,0,130,9987,489],[16019,93,970,9775,1875],[16020,16,-503,9900,-1319],[16021,0,-862,9963,-32],[16022,0,-306,9994,-178],[16023,5,-458,9971,-611],[16024,0,-346,9990,-289],[16025,0,-807,9950,583],[16026,0,-574,9893,1341],[16057,0,-456,9986,-270],[16058,3,966,9642,2470],[16061,0,33,9995,314],[16062,0,610,9857,1570],[16064,0,-466,9969,630],[16065,0,508,9859,1596],[16068,0,-505,9980,387],[16069,0,698,9874,1419],[16071,0,-88,9992,-399],[16072,0,842,9881,1284],[16076,0,965,9896,1071],[16119,0,-228,9997,-41],[16122,0,1464,9772,1535],[16124,0,774,9964,-332],[16125,257,210,9994,277],[16126,93,-767,9968,-230],[16127,0,-669,9973,-303],[16128,323,-908,9937,654],[16129,0,587,9959,-684],[16130,0,1472,9874,-572],[16161,0,-243,9980,-576],[16168,0,724,9973,-126],[16169,0,-54,1e4,-44],[16198,22,-1041,9946,-30],[16199,0,-426,9948,929],[16251,0,-652,9924,1043],[16252,0,-243,9994,-240],[16272,0,-77,1e4,17],[16291,3,337,9925,-1175],[16292,0,-3,1e4,-6],[16312,0,-62,9791,2034],[16313,5,-58,9937,-1121],[16314,1,79,9999,-71],[16315,0,95,9994,-329],[16335,10,-107,9923,-1234],[16336,3,51,9999,-92],[16337,1,33,9996,-290],[16357,16,-306,9903,-1355],[16358,6,-103,9999,-92],[16359,2,-114,9997,-235],[16360,0,-195,9994,-293],[16417,100,-559,9982,-239],[16418,407,-787,9951,-603],[16425,0,-426,9981,-438],[16426,2,-347,9993,140],[16427,85,184,9997,-135],[16428,1,-233,9954,-932],[16429,0,-947,9946,-433],[16459,470,-1354,9908,69],[16460,25,-880,9857,-1437],[16461,11,-272,9996,-96],[16462,3,-275,9994,-192],[16463,1,-314,9993,-216],[16481,0,-67,9901,1406],[16482,0,-601,9970,-492],[16483,17,-413,9990,-147],[16484,6,-370,9991,-192],[16485,2,-331,9992,-220],[16486,0,-246,9996,-98],[16503,25,-812,9879,-1318],[16504,11,-302,9993,-241],[16505,4,-214,9993,-306],[16506,1,-85,9996,-253],[16523,16,-8,9998,-177],[16524,6,-20,9993,-378],[16525,2,25,9992,-387],[16542,23,-53,9948,-1021],[16543,10,82,9994,-343],[16544,3,30,9992,-402],[16545,1,1,9995,-326],[16561,14,-210,9976,-656],[16562,5,-53,9995,-305],[16563,1,-201,9995,-249],[16578,7,183,9978,-644],[16579,2,-535,9985,-66],[16591,1,-369,9993,91],[16600,0,1393,9896,358],[16601,516,-94,9999,-79],[16611,0,1011,9941,389],[16613,0,-469,9929,-1091],[16615,0,825,9961,-322],[16616,348,534,9930,-1049],[16618,15,1036,9936,-455],[16660,0,-27,9999,-101],[16661,83,183,9957,-903],[16663,0,79,1e4,8],[16671,0,1363,9845,1107],[16672,210,1600,9836,832],[16673,71,860,9956,363],[16674,202,782,9967,232],[16675,0,-1044,9934,485],[16706,129,709,9951,-688],[16710,5,238,9973,-694],[16712,195,876,9959,-225],[16744,389,674,9977,119],[16745,0,-1,9996,-298],[16761,0,874,9943,607],[16797,0,-367,9964,-758],[16817,311,877,9961,-108],[16818,15,1e3,9929,645],[16904,75,636,9964,553],[16905,25,685,9826,1725],[16970,0,-906,9922,-858],[16971,176,1196,9883,942],[16993,0,-763,9440,3209],[17051,0,-1265,9884,-836],[17057,0,138,9999,43],[17058,137,220,9988,430],[17059,688,238,9988,-420],[17060,57,214,9976,664],[17126,392,602,9969,508],[17151,0,586,9633,2621],[17161,569,639,9964,557],[17197,0,138,9999,-72],[17198,553,1206,9927,-84],[17224,0,-126,9993,364],[17256,0,-377,9983,441],[17317,329,1023,9916,-791],[17336,0,-210,9997,93],[17488,38,627,9979,-165],[17690,9,609,9981,15],[17691,328,261,9710,2376],[17692,0,1951,9744,1118],[17744,128,-137,9930,1177],[17842,0,26,9999,-116],[17895,0,74,9999,-86],[17931,507,596,9912,1182],[17951,0,-385,9993,33],[18003,0,-364,9993,-69],[18094,0,84,9995,-308],[18139,537,1062,9857,1306],[18179,0,157,9996,-221],[18330,524,2083,9759,655],[18523,299,2811,9596,121],[18725,32,1278,9913,327],[18726,66,474,9988,96],[18804,0,1732,9827,658],[18981,0,-253,9996,110],[19039,0,-203,9992,332],[19040,0,-144,9999,73],[19041,0,-13,9999,-149],[19042,0,119,9994,-329],[19043,0,148,9994,-299],[19740,5,-345,9994,-62],[19741,16,-275,9994,-206],[19744,0,-43,1e4,5],[19748,0,-270,9994,-231],[19749,0,-474,9988,-83],[19752,0,-276,9980,-576],[19753,0,-229,9997,-121],[19754,0,-328,9993,-179],[19780,0,-826,9958,-399],[19860,11,-1442,9893,-239],[19932,269,-2251,9732,467],[20038,652,-2826,9553,869],[20114,979,-1903,9815,185],[20134,0,-656,9976,241],[20172,1050,-2309,9692,-862],[20220,0,-1025,9947,-19],[20221,355,-525,9945,907],[20222,1013,-649,9967,498],[20223,124,-1165,9738,-1950],[20229,0,-172,9998,51],[20230,711,-948,9953,212],[20231,0,-1549,9863,560],[20233,0,154,9927,-1199],[20234,117,-614,9978,-265],[20235,25,-1171,9931,-50],[20236,0,-514,9968,-614],[20257,1031,-1683,9741,-1511],[20260,1058,-1343,9812,-1389],[20261,129,-361,9964,761],[20262,0,107,9962,-865],[20265,864,-680,9759,-2072],[20266,0,1767,9806,-853],[20267,663,-1360,9351,-3274],[20268,92,38,9954,961],[20270,385,-649,9757,-2091],[20271,380,641,9376,3416],[20272,0,48,9971,763],[20273,338,-298,9961,833],[20275,611,-146,9940,1082],[20276,0,-184,9963,-841],[20322,0,563,9979,-329],[20323,143,499,9954,821],[20324,1028,-466,9962,-737],[20325,659,-537,9792,-1957],[20326,0,-172,9998,-91],[20330,9,35,9958,911],[20331,343,-643,9956,684],[20332,0,-110,9997,235],[20334,0,49,9992,-409],[20335,1018,-987,9923,753],[20336,584,-909,9945,-514],[20337,0,-350,9931,-1116],[20358,798,-62,9792,2028],[20359,10,-1015,9754,-1958],[20361,0,368,9937,1056],[20362,181,-124,9957,915],[20363,782,823,9772,1959],[20364,0,-1115,9896,-906],[20365,817,552,9974,-469],[20367,0,-924,9895,-1110],[20368,918,-57,9942,-1077],[20369,0,336,9949,954],[20371,0,-864,9838,1571],[20372,940,-254,9953,-930],[20375,770,-121,9927,-1198],[20378,529,-159,9982,-585],[20425,0,153,9996,-234],[20426,0,335,9940,1044],[20427,545,961,9897,1061],[20428,303,-1054,9798,-1698],[20429,0,-907,9805,-1741],[20434,0,189,9852,1703],[20435,0,-152,9999,39],[20436,0,314,9988,-373],[20437,0,-814,9967,-56],[20438,0,-846,9964,5],[20439,1024,-354,9967,724],[20440,889,1,9960,-891],[20441,0,419,9904,-1314],[20442,0,100,9999,101],[20463,302,1012,9948,-71],[20465,129,-818,9845,1554],[20483,37,-1510,9791,-1363],[20512,0,103,9975,694],[20513,9,-862,9770,-1948],[20532,2,-529,9727,-2258],[20590,0,-546,9706,-2344],[20689,1,682,9955,658],[20800,0,612,9973,411],[20801,7,258,9916,1268],[20802,0,-825,9960,338],[20803,0,-469,9790,-1984],[20808,0,342,9816,1879],[20809,12,1080,9713,2121],[20810,272,-474,9970,609],[20811,0,-266,9996,-70],[20812,0,-454,9988,-201],[20813,501,418,9989,-231],[20814,822,810,9901,-1143],[20815,1,235,9959,-873],[20816,0,42,9995,316],[20913,75,752,9929,924],[20924,0,157,9960,882],[20926,0,-196,9925,-1204],[20929,0,-257,9709,-2381],[20930,40,-423,9958,809],[20931,0,46,9926,-1214],[20932,0,110,9944,1055],[20933,0,-585,9692,-2392],[20935,0,-34,9903,-1387],[20936,0,-1299,9914,162],[20983,0,183,9973,711],[20984,0,151,9826,1853],[20986,81,111,9763,-2163],[20993,0,-1009,9763,1915],[20994,175,-107,9996,273],[20995,0,725,9973,-67],[20996,0,579,9977,-366],[20997,5,841,9947,-589],[20998,46,130,9980,-620],[20999,0,-292,9979,-572],[21020,0,-750,9681,-2391],[21024,0,-126,9896,-1434],[21025,0,222,9710,-2379],[21026,0,183,9950,982],[21030,0,222,9930,-1164],[21031,0,1259,9767,-1739],[21032,1,1529,9826,-1058],[21082,0,1393,9845,-1070],[21131,0,677,9974,236],[21132,0,517,9835,-1731],[21140,0,419,9980,-480],[21141,0,1028,9933,-523],[21142,0,743,9967,-316],[21143,0,-286,9993,221],[21144,0,-139,9989,-438],[21145,0,-187,9979,-626],[21401,0,482,9950,870],[21530,0,-1598,9825,962],[21542,0,776,9948,661],[21618,0,-825,9910,1052],[21619,0,-887,9917,932],[21620,0,-505,9975,-497],[21626,444,-1195,9886,916],[21627,0,-465,9884,1445],[21628,5,523,9955,-795],[21629,5,-544,9984,169],[21630,0,-368,9993,58],[21631,317,-429,9983,384],[21632,161,-378,9972,-637],[21633,0,-397,9977,-557],[21695,489,-1670,9799,1093],[21748,0,-375,9969,-696],[21874,463,-86,9930,1179],[21935,19,-380,9986,370],[21936,0,-668,9728,-2219],[22004,341,-511,9891,1384],[22023,14,-836,9716,-2214],[22024,105,265,9991,331],[22082,0,-202,9978,636],[22083,50,-341,9917,1241],[22084,397,-733,9929,933],[22085,48,-416,9968,-683],[22086,0,-561,9792,-1951],[22087,0,-22,1e4,-87],[22090,0,-53,9996,267],[22091,469,-253,9971,724],[22092,179,1046,9940,329],[22093,613,-718,9974,72],[22094,521,-922,9957,-65],[22095,2,120,9991,-397],[22096,1052,-345,9968,721],[22097,758,-533,9968,-598],[22098,0,192,9933,-1137],[22099,0,436,9990,2],[22130,64,-584,9733,-2218],[22131,558,-1703,9759,1366],[22192,311,521,9981,331],[22214,0,-55,9977,-669],[22259,131,-899,9773,-1917],[22286,848,-1004,9912,863],[22357,10,-782,9881,-1322],[22380,488,-654,9975,255],[22408,164,191,9953,-946],[22467,965,-203,9734,2284],[22536,319,-2501,9512,-1806],[22568,180,794,9915,-1034],[22600,681,-457,9985,-302],[22693,0,-257,9968,760],[22694,301,-251,9890,1457],[22695,491,-393,9976,572],[22696,179,252,9929,-1162],[22697,730,91,9907,-1357],[22698,0,-239,9969,-743],[22700,42,-97,9999,126],[22701,42,-163,9987,493],[22702,882,-430,9989,181],[22703,610,-608,9954,747],[22704,979,3,9987,507],[22705,690,154,9971,-748],[22706,4,161,9994,-303],[22707,753,358,9959,826],[22708,1003,554,9934,-1001],[22709,4,554,9884,-1416],[22710,0,-6,9995,328],[22752,892,-179,9739,2262],[22776,752,-1568,9703,-1842],[22800,115,518,9933,-1036],[22843,794,58,9998,-176],[22907,874,-234,9828,1830],[22908,763,805,9857,-1478],[22933,264,691,9872,-1437],[22998,1,-380,9988,298],[22999,0,-347,9990,265],[23e3,0,-348,9990,267],[23011,831,-149,9999,-44],[23026,4,-260,9994,249],[23027,12,-204,9993,298],[23028,26,-241,9994,231],[23042,2,-306,9995,45],[23043,8,-128,9998,127],[23044,20,31,9997,224],[23045,37,112,9994,327],[23046,62,-119,9998,141],[23047,389,2430,9697,229],[23048,486,-670,9802,-1865],[23064,2,-382,9992,-146],[23065,9,-201,9998,-75],[23066,22,-21,1e4,82],[23067,43,101,9994,328],[23068,74,211,9980,603],[23069,829,-626,9786,1961],[23086,1,-455,9986,-261],[23087,5,-384,9990,-220],[23088,15,-280,9996,-75],[23089,33,-139,9998,175],[23090,59,12,9990,437],[23091,95,-606,9946,837],[23107,3,-385,9990,-246],[23108,10,-385,9991,-151],[23109,24,-310,9995,35],[23110,46,-149,9995,286],[23111,77,21,9986,524],[23129,1,-221,9996,-179],[23130,6,-303,9994,-144],[23131,16,-262,9996,-70],[23132,34,-129,9998,117],[23133,61,28,9993,368],[23134,96,595,9843,1662],[23153,3,-3,9999,-122],[23154,10,23,9999,-146],[23155,25,102,9999,-13],[23156,46,204,9995,253],[23157,77,579,9874,1470],[23179,1,364,9992,-135],[23180,6,376,9991,-172],[23181,17,418,9991,-68],[23182,34,420,9989,217],[23183,60,627,9895,1302],[23184,707,57,9999,145],[23185,5,881,9956,-324],[23186,510,-824,9854,-1492],[23209,3,469,9987,-203],[23210,11,488,9988,-68],[23211,25,489,9985,249],[23212,46,671,9913,1135],[23258,0,-1447,9824,1182],[23259,89,-1935,9671,1653],[23260,104,-1006,9946,245],[23261,475,-536,9634,-2626],[23262,0,582,9806,-1871],[23263,0,249,9990,-361],[23265,433,-152,9820,1882],[23266,702,26,9979,647],[23267,666,-352,9971,-674],[23268,546,408,9991,84],[23269,901,525,9967,-624],[23270,44,387,9984,-418],[23271,304,1114,9932,335],[23272,573,1270,9885,-825],[23273,0,202,9988,-451],[23315,1,225,9995,-214],[23316,7,264,9996,-106],[23317,17,353,9992,196],[23318,34,252,9947,999],[23329,921,166,9887,1488],[23350,4,-46,9998,-193],[23351,11,51,9998,191],[23382,2,-271,9992,-305],[23383,7,-286,9993,251],[23452,0,-84,9995,-298],[23470,402,-102,9714,-2374],[23471,0,75,9976,-687],[23506,572,-556,9984,-90],[23542,754,763,9817,1743],[23580,0,49,1e4,-29],[23624,297,316,9746,-2217],[23648,0,171,9863,-1641],[23694,411,-423,9983,393],[23715,482,1036,9755,1941],[23756,239,640,9909,-1183],[23778,0,483,9715,-2320],[23830,239,-905,9946,516],[23847,280,1028,9731,2061],[23893,0,-2626,9440,1997],[23894,0,-1323,9912,98],[23895,111,524,9915,-1191],[23896,98,1119,9657,-2343],[23897,0,-12,1e4,-46],[23900,96,486,9970,602],[23901,401,104,9809,1943],[23902,327,317,9930,-1136],[23903,387,615,9980,-162],[23904,198,311,9989,-341],[23905,0,166,9966,-812],[23906,0,682,9974,-246],[23907,0,548,9982,-253],[23943,190,816,9850,-1520],[23960,59,344,9666,-2540],[23978,0,400,9991,-148],[24015,0,-49,1e4,47],[24036,94,665,9972,-357],[24037,93,907,9691,-2296],[24059,0,-279,9995,173],[24060,100,85,9667,2558],[24082,0,-196,9997,127],[24083,69,273,9929,-1162],[24105,0,3,1e4,-21],[24127,0,14,9999,-119],[24156,0,76,9999,-133],[24206,24,765,9747,-2101],[24243,65,650,9966,497],[24279,10,37,9934,1145],[24280,7,1030,9860,-1309],[24334,0,266,9996,-90],[24393,1,1960,9374,-2879],[24406,0,268,9996,-92],[24456,0,259,9962,-837],[24478,17,5,9969,-786],[24479,0,-421,9897,1371],[24548,0,1897,9774,-930],[24549,0,973,9905,-968],[24550,0,868,9715,-2207],[24551,0,155,9998,-159],[24555,0,-13,1e4,-65],[24556,8,-120,9701,2423],[24557,13,363,9927,-1152],[24558,0,-83,9999,136],[24559,0,-107,9999,-114],[24625,0,774,9530,-2930],[24708,0,-273,9929,1162],[24709,0,118,9972,733],[24744,0,1005,9861,1326],[24808,0,719,9947,-732],[24809,0,182,9996,207],[24810,0,268,9991,-343],[24811,0,71,9978,-656],[24896,0,702,9975,13],[24897,0,-755,9939,800],[24898,0,150,9952,-964],[24899,0,1209,9812,-1506],[24908,0,-443,9990,-111],[24909,12,-804,9962,346],[24910,8,-407,9986,-351],[24911,0,-126,9974,-710],[25001,0,1614,9867,-170],[25002,94,-561,9736,2214],[25003,0,10,1e4,3],[25004,198,1080,9676,-2281],[25005,0,1634,9756,-1465],[25014,0,-547,9982,232],[25015,653,-470,9986,252],[25016,574,-652,9948,-784],[25017,0,300,9892,-1436],[25018,0,433,9991,-20],[25065,0,1,9993,375],[25107,0,914,9868,-1336],[25186,116,-1063,9371,-3326],[25208,0,-60,9998,198],[25236,506,-1405,9216,-3618],[25305,630,376,9692,-2432],[25306,0,171,9960,873],[25393,0,-282,9949,971],[25394,0,636,9865,1508],[25395,16,1536,9845,-844],[25396,484,-224,9935,-1116],[25397,0,-176,9945,-1035],[25401,0,-166,9999,21],[25402,0,-377,9993,10],[25403,11,-771,9968,220],[25406,0,816,9966,-95],[25407,739,244,9955,913],[25408,833,198,9930,-1167],[25409,8,-375,9880,-1495],[25410,0,-146,9999,21],[25454,500,1800,9733,-1424],[25474,93,-1209,9925,154],[25510,430,1793,9766,-1189],[25526,0,137,9989,448],[25541,447,2623,9643,-368],[25544,328,-1026,9933,527],[25545,341,3051,9523,82],[25549,231,1861,9800,-707],[25551,45,-989,9944,-375],[25552,191,-778,9945,695],[25553,296,2045,9705,-1280],[25557,357,1762,9843,-60],[25574,0,592,9800,-1901],[25589,440,645,9968,-472],[25630,0,-113,9856,-1687],[25631,91,-367,9961,801],[25632,298,1094,9918,666],[25633,477,195,9973,-704],[25634,108,1320,9869,-923],[25640,0,-381,9983,431],[25641,368,-987,9951,73],[25642,694,-957,9949,327],[25643,0,146,9969,776],[25645,0,280,9994,219],[25646,496,809,9942,715],[25647,792,659,9968,-442],[25648,31,174,9925,-1213],[25649,0,-441,9990,-28],[25672,378,-797,9966,225],[25720,631,-398,9909,-1289],[25721,0,1133,9897,-880],[25755,532,866,9961,173],[25836,7,101,9991,-423],[25863,536,1214,9923,231],[25864,570,-1403,9890,472],[25985,132,-212,9935,-1119],[26011,453,110,9999,95],[26063,750,361,9977,-566],[26137,352,-20,9861,-1662],[26138,482,-406,9878,1501],[26159,674,-799,9938,-772],[26264,503,-42,9944,-1054],[26280,813,42,9997,-230],[26335,214,-5,9822,1877],[26346,630,24,9957,-927],[26347,598,-296,9995,149],[26370,789,-1086,9850,1344],[26400,723,896,9935,-702],[26423,0,-75,9945,1042],[26424,591,-500,9987,-57],[26474,0,372,9934,-1081],[26475,558,1576,9863,-490],[26476,510,1011,9947,-173],[26477,787,524,9986,94],[26478,381,483,9956,-806],[26484,267,-228,9992,322],[26485,632,980,9939,-509],[26486,0,-213,9993,307],[26488,0,-384,9992,68],[26489,11,-29,9999,110],[26490,199,862,9948,-550],[26491,0,365,9992,-183],[26528,775,1419,9873,-721],[26530,0,29,1e4,-71],[26547,339,706,9947,-745],[26548,0,176,9998,-36],[26567,261,1897,9809,427],[26603,682,1358,9907,-24],[26604,0,-223,9993,297],[26659,12,1409,9893,-382],[26675,0,-898,9960,23],[26698,586,1435,9891,342],[26717,0,-615,9981,-9],[26741,174,273,9900,-1381],[26804,0,1393,9806,-1378],[26836,459,978,9951,119],[26983,285,935,9918,869],[27007,25,870,9926,-850],[27128,82,1375,9891,-523],[27149,0,-377,9984,430],[27281,0,-479,9980,423],[27282,18,1637,9856,-425],[27347,0,-145,9998,-116],[27350,1,-42,1e4,63],[27430,0,975,9931,-651],[27431,11,1353,9906,-180],[27432,32,412,9984,387],[27433,0,125,9999,56],[27437,0,-107,9999,87],[27438,0,-1164,9926,358],[27440,0,-273,9927,-1178],[27441,0,-887,9960,123],[27444,0,-852,9962,191],[27445,0,-505,9963,-694],[27446,0,-731,9955,-603],[27484,0,-260,9996,-97],[27522,2,-117,9999,-16],[27523,2,53,1e4,25],[27532,0,-373,9993,69],[27579,0,-212,9998,-23],[27580,0,-380,9987,-338],[27581,0,-491,9987,-107],[27582,0,-414,9991,97],[27583,0,-381,9991,207],[27633,51,-1559,9856,661],[27683,0,256,9996,-101],[27852,95,-1684,9827,766],[27853,0,390,9989,-266],[27953,0,-91,9997,-235],[27954,0,-256,9992,-313],[28015,94,-1373,9900,313],[28016,0,434,9989,-197],[28192,171,-1199,9927,-89],[28319,0,-654,9967,474],[28356,330,-1274,9918,111],[28517,425,-855,9958,342],[28518,89,-1244,9905,-583],[28591,0,32,1e4,-41],[28592,426,-640,9959,640],[28593,283,-940,9939,579],[28594,450,-1422,9893,331],[28595,0,-672,9950,734],[28749,446,-383,9926,1151],[28803,331,193,9997,-177],[28921,261,343,9854,1669],[28959,502,952,9954,-88],[29020,1,54,9939,1100],[29056,433,354,9981,495],[29072,0,-611,9973,397],[29088,251,191,9998,91],[29092,394,50,9990,-445],[29141,0,-433,9990,105],[29142,170,21,9919,1266],[29143,808,-194,9991,-377],[29144,499,487,9987,171],[29145,0,61,9984,570],[29177,839,-544,9985,60],[29180,1021,-430,9979,487],[29183,845,695,9882,1365],[29186,503,1559,9602,2318],[29189,69,1144,9827,1457],[29192,0,651,9979,-28],[29195,0,-7,9965,-834],[29243,2,467,9912,1236],[29244,939,802,9959,416],[29245,87,321,9995,44],[29246,0,-772,9914,1053],[29338,0,33,1e4,-19],[29339,0,397,9987,315],[29340,0,-955,9806,1714]],posts:[[25.717,.667,-7.974,.88],[23.117,.7277,-5.378,.96],[24.242,.614,-9.535,.81],[20.133,.6974,-7.985,.92],[18.196,.6898,-11.302,.91],[17.042,.6595,-10.994,.87],[13.961,.5761,-8.569,.76],[12.618,.6595,-5.488,.87],[11.134,.614,-6.814,.81],[10.221,.6974,-4.915,.92],[9.285,.7125,-1.383,.94],[7.977,.8869,-4.073,1.17],[4.914,.5912,.052,.78],[3.784,.6898,-2.785,.91],[2.252,.6367,2.338,.84],[-1.154,.7883,-3.006,1.04],[1.853,.6625,-2.93,.874]],stars:[[25.583000000000002,.26016,-7.243,.94],[20.508,.29332,-8.512,.88],[14.07,.265,-4.1,1],[10.911,.22756,-3.154,.79],[4.811,.26432,-1.948,.88],[1.7730000000000001,.25116,1.68,.94]]};var Jp=`// All inputs in hinge-local metres, with the outer face toward negative Y.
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
}`;var Pv=9,$p=7,Zp=Pv*$p;function Qp(){let i=new Vt,e=[],t=[];for(let[o,[c,l]]of xs.steps.entries())for(let u=0;u<$p;u++)e.push(c,.045,l),t.push(u,2.399963*(o*7+u),.52+.47*Math.sin(o*58+u*1.367));i.setAttribute("position",new Et(e,3)),i.setAttribute("seed",new Et(t,3));let n={height:{value:768},glow:{value:1}},s=new pn({transparent:!0,blending:Xs,depthTest:!0,depthWrite:!1,toneMapped:!1,uniforms:n,vertexShader:`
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
      }`}),r=new pi(i,s);r.frustumCulled=!1,r.renderOrder=4,r.visible=!1;let a=!1;return{snow:r,arrive(o,c){a=o==="walking"&&Number.isInteger(c)&&c>=0&&c<6,i.setDrawRange(a?c*Zp:0,a?Zp:0),r.visible=!1},render(o,c,l,u){r.visible=a&&c&&l>.01&&!u,n.height.value=o,n.glow.value=l},dispose(){i.dispose(),s.dispose()}}}async function em(i){try{let[e,t]=await Promise.all([i.loadAsync("assets/v28-stardust/winter.glb"),new ks().loadAsync("assets/v28-stardust/shade.png")]);return t.flipY=!1,{wardrobe:e.scene,shade:t}}catch(e){return console.warn("Winter decorations unavailable",e),null}}function Iv(i){let e=new B;i.updateMatrixWorld(!0),i.traverse(t=>{if(t.name==="Hare"&&t.isMesh&&t.geometry.translate(0,.081,0),t.name==="Lantern"&&Math.abs(t.position.x-11.097)<.002&&(t.position.y=.104),t.isPoints&&t.geometry.getAttribute("lens")){let o=t.geometry.getAttribute("position");for(let c=0;c<o.count;c++)Math.abs(o.getX(c)-11.097)<.002&&Math.abs(o.getZ(c)+2.11)<.002&&(o.setY(c,o.getY(c)+.123),o.needsUpdate=!0)}let n=/^R(?:23|44|46|52)_Snowshoe/;if(n.test(t.name)&&!n.test(t.parent?.name||"")&&(t.position.x-=.145,t.position.z-=1.17,t.updateMatrix(),t.updateMatrixWorld(!0)),t.name==="Cabin_Door"&&(t.visible=!1),!t.isMesh)return;if(t.isInstancedMesh&&/^Filled_spruce_sector_2_1/.test(t.name)){let o=new ot,c=t.matrixWorld.clone().invert();for(let l=0;l<t.count;l++)t.getMatrixAt(l,o),o.premultiply(t.matrixWorld),e.setFromMatrixPosition(o),!(Math.hypot(e.x-21.066,e.z+12.598)>.014)&&(o.setPosition(23.848,e.y,-16.73),t.setMatrixAt(l,o.premultiply(c)),t.instanceMatrix.needsUpdate=!0,t.boundingSphere=null,t.boundingBox=null)}if(/^(Brown[_ ]twigs[_ ]in[_ ]snow|R22_WinterGrasses|R44_FrostySeedHeads|R5_ShedBrush)/i.test(t.name)&&(t.visible=!1),/^(Cabin_SnowDetails|R52_FrontWreath)/.test(t.name)&&(t.visible=!1),/^R43_CottageWindowFir/.test(t.name)){let o=t.geometry.getAttribute("position"),c=t.matrixWorld.clone().invert();for(let l=0;l<o.count;l++)e.fromBufferAttribute(o,l).applyMatrix4(t.matrixWorld),!(e.y<=.994)&&(e.y=.994+.049*Math.tanh((e.y-.994)/.064),e.applyMatrix4(c),o.setXYZ(l,e.x,e.y,e.z));o.needsUpdate=!0}if(!/^R26_CabinFestive/.test(t.name))return;let{index:s,attributes:r}=t.geometry;if(!s)return;let a=[];for(let o=0;o<s.count;o+=3)e.fromBufferAttribute(r.position,s.getX(o)).applyMatrix4(t.matrixWorld),!(e.z>-3.06&&e.y<1.861&&e.x>1.164&&e.x<1.986)&&a.push(s.getX(o),s.getX(o+1),s.getX(o+2));a.length!==s.count&&t.geometry.setIndex(a)})}function Lv(i){let e=i.getObjectByName("Greeter")?.material;if(!e?.isMeshStandardMaterial)return;let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+"-stardust-keep",e.onBeforeCompile=function(s,r){t.call(this,s,r),s.fragmentShader=s.fragmentShader.replace("wool*rib*.156","wool*rib*.075").replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)}}function Dv(i){let e=i.getObjectByName("SnowTerrain")?.geometry,t=e?.getAttribute("position"),n=e?.getAttribute("normal");if(!(!t||!n||t.count!==39999||e.userData.stardust)){for(let[s,r,a,o,c]of ul.surface)t.setY(s,t.getY(s)+r*1e-4),n.setXYZ(s,a*1e-4,o*1e-4,c*1e-4);t.needsUpdate=!0,n.needsUpdate=!0,e.computeBoundingBox(),e.computeBoundingSphere(),e.userData.stardust=!0}}function Nv(i){return new pn({side:Zt,vertexColors:!0,toneMapped:!1,uniforms:{starShade:{value:i}},vertexShader:`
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
      ${Jp}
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
      }`})}function Fv(i,e){for(let t of i){let n=/CabinWood|CabinTrim|DoorWood|pine planks|Spruce wood|Village \| timber/i.test(t.name),s=/Village \| Snow surface|Feathered threshold snow/.test(t.name),r=/Green needles|Fir needles|Evergreen garland|Mat_FirSprig/.test(t.name);if(!n&&!s&&!r)continue;let a=t.onBeforeCompile,o=t.customProgramCacheKey();t.customProgramCacheKey=()=>o+"-stardust-"+(n?"mill":s?"drift":"cedar"),t.onBeforeCompile=function(c,l){a.call(this,c,l),c.uniforms.porchShade={value:e},c.vertexShader=`varying vec3 valleyP;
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
        #include <opaque_fragment>`)}}}function tm(i){let{scene:e,wardrobe:t,materials:n,shade:s}=i,r=Yp(i);if(!t)return r;let a=t.getObjectByName("Knocker");if(!a?.isMesh||!i.doorMeshes?.length)return r;i.doorMeshes.splice(0,i.doorMeshes.length,a),Iv(e),Dv(e),Fv(n,s),Lv(e);let o=matchMedia("(prefers-reduced-motion: reduce)"),c=Nv(s),l=new Set;t.traverse(p=>{p.isMesh&&(l.add(p.material),p.material=c,p.geometry.computeBoundingSphere())});for(let p of l)p.dispose();e.add(t);let u=[],d={value:0},h={value:1},f=(p,m,y,S,_,w=0,M=0)=>u.push([p,m,y,S,M,w,u.length,_,_*.5,_*.16]);for(let[p,m,y,S]of ul.stars)f(p,m,y,.48*S,.381,.03,.095),f(p,.054,y,.794*S,.255);for(let[p,m,y,S]of ul.posts)f(p,m,y,1.784*S,1.5,.25,.53),f(p,.059,y,1.86*S,.45);for(let p of[-1,1])f(-.53+.19*p,1.503,-3.062,.382,.87,.41,.43),f(-.53+.2*p,1.115,-3.043,.76,.765),f(2.453,1.168,-4.65-.185*p,.958,.936);f(25.045,2.702,-6.53,1.924,1.67,.69,.72);for(let p of[-1,1])f(25.025+.584*p,2.12,-6.52-.356*p,.834,1.01,.35,.21),f(14.989+.127*p,.97,-7.872-.219*p,.41,.672,.31,.32);f(.427,2.72,-2.828,1.71,1.55,.87,.726),f(.025,1.411,-2.771,.967,.795,.064,.25);for(let p=0;p<19;p++){let m=p*Math.PI*2/19;f(1.558+.293*Math.sin(m),1.359+.286*Math.cos(m),-2.761,.172,.928,.13,.954)}let g=Oh(u,d,h,{value:0}),v=Qp();return e.add(v.snow),t.add(g),{arrive(p,m){v.arrive(p,m),r.arrive(p,m)},render(p,m,y,S,_){r.render(p,m,y,S,_),v.render(y,_,p,o.matches),h.value=_?p:0,t.visible=_&&p>.001,d.value=o.matches?0:m,g.material.uniforms.uHeight.value=y},dispose(){e.remove(v.snow),v.dispose(),r.dispose(),e.remove(t),t.traverse(p=>p.geometry?.dispose()),c.dispose(),g.material.dispose(),s.dispose()}}}function nm(i){let e=new Set;i.traverse(t=>{let n=t.material;if(!t.isMesh||!n?.isMeshStandardMaterial||e.has(n))return;if(e.add(n),/Glossy small eyes|pored nose/.test(n.name)){n.roughness=Math.min(n.roughness,.265),n.envMapIntensity*=1.16;return}if(/Sleigh_Cranberry|Burgundy_Ribbon/.test(n.name)){n.color.r*=1.19,n.color.b*=1.15;return}if(!/winter coat|velvet muzzle|Fur_Wool/.test(n.name))return;let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-stardust-coat",n.onBeforeCompile=function(a,o){s.call(this,a,o),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 nap=inverseTransformDirection(normal,viewMatrix);
        float outer=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.65);
        float amber=max(0.,dot(nap,normalize(vec3(.84,.51,-.28))));
        float cool=max(0.,dot(nap,normalize(vec3(-.522,.76,.17))));
        outgoingLight=outgoingLight*vec3(1.093,1.071,1.052)
          +diffuseColor.rgb*(vec3(.218,.146,.067)*amber+vec3(.079,.13,.197)*cool)
          +outer*(vec3(.093,.057,.032)*amber+vec3(.019,.036,.071)*cool);
        #include <opaque_fragment>`)}})}var Uh=[25e4,34e4,51e4];function im({userAgent:i,platform:e,maxTouchPoints:t}){return/\biPad\b/.test(i)||t>1&&(e==="MacIntel"||/\bMacintosh\b/.test(i))}function sm(i,e,t){let n=Math.min(1,Math.sqrt(t/(i*e)));return[Math.max(1,Math.floor(i*n)),Math.max(1,Math.floor(e*n))]}function rm(){let i=1,e=0,t=null,n=[];return{get pixels(){return Uh[i]},begin(){return t=null,n=[],Uh[i]},frame(s){if(t!==null&&n.length<400){let r=s-t;r>0&&r<150&&n.push(r)}t=s},resume(){t=null},finish(){if(n.length<24)return;let s=n.slice(5).sort((a,o)=>a-o),r=s[Math.floor((s.length-1)*.9)];r>35?(i=Math.max(0,i-1),e=0):r<25?(e+=1,e>=2&&(i=Math.min(Uh.length-1,i+1),e=0)):e=0}}}function kh(i){let e=Math.max(0,Math.min(1,(i-.16)/.74));return 1-e*e*(3-2*e)}function am(i){if(i)return rm();let e=[1024*576,1280*720,1600*900],t=1,n=0,s=null,r=[];return{get pixels(){return e[t]},begin(){return s=null,r.length=0,e[t]},frame(a){if(s!==null&&r.length<512){let o=a-s;o>0&&o<150&&r.push(o)}s=a},resume(){s=null},finish(){if(r.length<30)return;let a=r.slice(5),o=a.filter(c=>c>25).length/a.length;o>.18?(t=Math.max(0,t-1),n=0):o<.05?++n>=2&&(t=Math.min(e.length-1,t+1),n=0):n=0}}}var Ov="assets/village-world-v7.glb?v=7",Uv="assets/village-world-v8-gray.glb?v=8-gray-1",kv="assets/village-world-v8-look.glb?v=8-look-1",Bv="assets/village-world-v8-village.glb?v=8-village-1",zv={video:"assets/visit-santa3d.mp4?v=7",timing:"assets/visit-santa3d.json?v=7",room:"assets/visit-santa3d-room.webp?v=7"},om={world:"assets/v9-r3/village.glb",video:"assets/v9-r3/visit.mp4",timing:"assets/v9-r3/timing.json",room:"assets/v9-r3/room.webp"},Gv={world:"assets/v9-r6/village.glb",video:"assets/v9-r6/visit.mp4",timing:"assets/v9-r6/timing.json",room:"assets/v9-r6/room.webp"},cm={world:"assets/v9-r7/village.glb",video:"assets/v9-r7/visit.mp4",timing:"assets/v9-r7/timing.json",room:"assets/v9-r7/room.webp"},Vv=new Set(["sled","sidewall","porch"]),Hv=[["data-village-snowbound","v9-r48"],["data-village-winter-visit","v9-r47"],["data-village-santa-portraiture","v9-r42"],["data-village-santa-hearth","v9-r41"],["data-village-santa-whiskers","v9-r40"],["data-village-santa-workshop","v9-r39"],["data-village-santa-portrait","v9-r38"],["data-village-character-finish","v9-r28"],["data-village-house-metal","v9-r26"],["data-village-metalwork","v9-r25"],["data-village-proportions","v9-r21"],["data-village-greeting","v9-r20"],["data-village-portrait","v9-r19"],["data-village-tailoring","v9-r18"],["data-village-wardrobe","v9-r17"],["data-village-spruce","v9-r16"],["data-village-cabin","v9-r15"],["data-village-glasses","v9-r14"],["data-village-santa","v9-r13"]],Wv=[["data-village-snowbound","v9-r48"],["data-village-winter-visit","v9-r47"],["data-village-snowlight","v9-r46"],["data-village-snow-craft","v9-r45"],["data-village-winter-trail","v9-r44"],["data-village-winter-walk","v9-r43"],["data-village-blue-hour","v9-r27"],["data-village-house-metal","v9-r26"],["data-village-metalwork","v9-r25"],["data-village-night-light","v9-r24"],["data-village-winter-details","v9-r23"],["data-village-landscape","v9-r22"]],qv=[["data-village-sleigh","v9-r12"],["data-village-mailbox","v9-r11"],["data-village-cottages","v9-r10"],["data-village-lamplight","v9-r9"]],lm=.09,um=.59,hl=new Set([Ze.STARTING,Ze.REPLAY_PENDING,Ze.PLAYING]),Xv=["Porch_Check_Left","Porch_Check_Right","Porch_Check_Ring"],jv=[{id:"first",fromStop:"entry",toStop:"bend",clipName:"SnowRoad_FirstWalk",hitNodeName:"FootprintsHit",ariaLabel:"\u8DDF\u8457\u96EA\u5730\u8173\u5370",startAnnouncement:"\u8DDF\u8457\u96EA\u5730\u8173\u5370\u5F80\u524D\u8D70",arriveAnnouncement:"\u7E5E\u904E\u677E\u6A39\u4F86\u5230\u8F49\u5F4E\u8655\uFF0C\u770B\u898B\u6728\u5C4B\u5074\u7246\u8207\u7B2C\u4E8C\u4E32\u96EA\u5730\u8173\u5370"},{id:"second",fromStop:"bend",toStop:"door",clipName:"SnowRoad_SecondWalk",hitNodeName:"FootprintsHit_Bend",ariaLabel:"\u8DDF\u8457\u7B2C\u4E8C\u4E32\u96EA\u5730\u8173\u5370",startAnnouncement:"\u8DDF\u8457\u7B2C\u4E8C\u4E32\u96EA\u5730\u8173\u5370\u5F80\u524D\u8D70",arriveAnnouncement:"\u4F86\u5230\u6728\u5C4B\u9580\u524D\uFF0C\u505C\u5728\u95DC\u597D\u7684\u6728\u9580\u5916"}],hm=[["entry","\u6751\u53E3"],["fence","\u6728\u6B04\u96EA\u71C8"],["square","\u5C0F\u5EE3\u5834\u90F5\u7BB1"],["sled","\u6797\u7DE3\u96EA\u6A47\u68DA"],["sidewall","\u677E\u5F8C\u5074\u7246"],["porch","\u67F4\u5806\u9580\u5ECA"],["door","\u6728\u5C4B\u9580\u524D"]],dl=hm.slice(0,-1).map(([i],e)=>{let t=e+1,[n,s]=hm[t];return{id:"gray-"+t,fromStop:i,toStop:n,clipName:"SnowRoad_Gray_"+t,hitNodeName:"FootprintsHit_Gray_"+t,ariaLabel:n==="door"?"\u8DDF\u8457\u8173\u5370\u8D70\u5230\u6728\u5C4B\u9580\u524D":`\u8DDF\u8457\u8173\u5370\u8D70\u5230${s}`,startAnnouncement:`\u8DDF\u8457\u8173\u5370\u5F80${s}\u8D70`,arriveAnnouncement:n==="door"?"\u5230\u4E86\u6728\u5C4B\u9580\u524D\uFF0C\u53EF\u4EE5\u6572\u9580":`\u5230\u4E86${s}\uFF0C\u627E\u627E\u4E0B\u4E00\u4E32\u8173\u5370`}}),Bh=["Camera_Road","Camera_Inspect","Pine_Occluder","Fence_Near","Cabin_SideWall","Cabin_RoofEaves","Cabin_Door","SnowTerrain","SideWall_Witness"],dm=[{name:"Light_Path",color:16757852,intensity:3.2,distance:8.5,decay:2},{name:"Light_Cabin",color:16755276,intensity:2.8,distance:9.5,decay:2},{name:"Light_Door",color:16757336,intensity:8,distance:4.8,decay:2},{name:"Light_Doorstep",color:16754766,intensity:2.2,distance:3.6,decay:2}],_s=16/9,fm=1600,pm=900,Kv=1.5,Yv=1,Jv=.56,Zv=.62,$v=37,Qv=4,fl=72,mm=6e3,ey=12,ty="Pine_FirDetail",ny="Pine_FirDetail_Forest",zh=0,Gh=1,iy=1714496,sy=2832718;function ry(i){let e=i;for(;e;){if(typeof e.name=="string"&&e.name.startsWith(ty))return!0;e=e.parent}return!1}function gm(i){let e=i;for(;e;){if(e.visible===!1)return!1;e=e.parent}return!0}function ay(i,e,t){return!(i.right+t<=e.left||i.left-t>=e.right||i.bottom+t<=e.top||i.top-t>=e.bottom)}function oy(){let i=document.createElement("canvas");i.width=256,i.height=144;let e=i.getContext("2d");if(!e)return null;let t=e.createLinearGradient(0,0,0,i.height);t.addColorStop(0,"#111d30"),t.addColorStop(.3,"#192942"),t.addColorStop(.56,"#243650"),t.addColorStop(.78,"#2e3f57"),t.addColorStop(1,"#223044"),e.fillStyle=t,e.fillRect(0,0,i.width,i.height);let n=e.createRadialGradient(i.width*.26,i.height*.24,2,i.width*.26,i.height*.24,i.height*.5);n.addColorStop(0,"rgba(154, 184, 224, 0.12)"),n.addColorStop(.55,"rgba(128, 160, 206, 0.04)"),n.addColorStop(1,"rgba(128, 160, 206, 0)"),e.fillStyle=n,e.fillRect(0,0,i.width,i.height);let s=new wi(i);return s.colorSpace=kt,s.minFilter=Bt,s.magFilter=Bt,s.generateMipmaps=!1,s.needsUpdate=!0,s}function cy(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");if(!e)return null;let t=e.createLinearGradient(0,0,0,i.height);t.addColorStop(0,"#ced9e6"),t.addColorStop(.35,"#7790af"),t.addColorStop(.52,"#3c485a"),t.addColorStop(.72,"#3c3737"),t.addColorStop(1,"#677282"),e.fillStyle=t,e.fillRect(0,0,i.width,i.height);let n=e.createRadialGradient(38,36,1,38,36,16);n.addColorStop(0,"rgba(255, 216, 163, 0.95)"),n.addColorStop(.37,"rgba(247, 189, 121, 0.74)"),n.addColorStop(1,"rgba(221, 167, 101, 0)"),e.fillStyle=n,e.fillRect(20,18,36,36);let s=new wi(i);return s.colorSpace=kt,s.mapping=Hr,s.generateMipmaps=!1,s.minFilter=Bt,s}function bm(i,e){let t=i?.userData?.r26Environment;!e||!i?.isMeshStandardMaterial||i.transparent||i.alphaTest!==0||i.opacity!==1||!Number.isFinite(t)||t<=0||t>4||(i.envMap=e,i.envMapIntensity=t)}function pl(i){return Array.isArray(i)&&i.length===3&&i.every(e=>typeof e=="number"&&Number.isFinite(e))}function xm(i){return!!i&&typeof i=="object"&&pl(i.amber)&&pl(i.sky)&&pl(i.lampWorld)&&pl(i.skyWorld)&&typeof i.amberPower=="number"&&Number.isFinite(i.amberPower)&&i.amberPower>0&&typeof i.skyPower=="number"&&Number.isFinite(i.skyPower)&&i.skyPower>0}function ly(i,e){i.customProgramCacheKey=()=>"v9-porch-angular-reflection",i.onBeforeCompile=t=>{t.uniforms.porchAmber={value:new B(...e.amber)},t.uniforms.porchSky={value:new B(...e.sky)},t.uniforms.porchLampWorld={value:new B(...e.lampWorld)},t.uniforms.porchSkyWorld={value:new B(...e.skyWorld)},t.uniforms.porchAmberPower={value:e.amberPower},t.uniforms.porchSkyPower={value:e.skyPower};let n=`varying vec3 porchPosition;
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
      `)}}function uy(i){let e=i?.dataset?.legOffsets;if(typeof e!="string"||e.trim()==="")return null;let t=e.split(",");if(t.length!==6)return null;let n=[];for(let s=0;s<6;s+=1){let r=t[s].trim();if(!r)return null;let a=Number(r);if(!Number.isFinite(a)||a<0)return null;n.push(a)}return n}function _m(){let i=document.body,e=i.dataset.villageArt==="v13",t=e&&i.hasAttribute("data-starlight"),n=null,s=L=>{t&&i.toggleAttribute("data-trail-camera",L)},r=document.getElementById("scene-frame"),a=document.getElementById("road-canvas"),o=document.getElementById("visit"),c=document.getElementById("visit-still-canvas"),l=document.getElementById("visit-room-still"),u=document.getElementById("footprint-hint"),d=document.getElementById("door-hint"),h=document.getElementById("knock-ripple"),f=document.getElementById("footprints"),g=document.getElementById("knock"),v=document.getElementById("loading-panel"),p=document.getElementById("lost-panel"),m=document.getElementById("error-panel"),y=document.getElementById("error-message"),S=document.getElementById("retry-load"),_=document.getElementById("steps"),w=document.getElementById("hud-bottom"),M=document.getElementById("visit-feedback"),b=document.getElementById("replay"),A=document.getElementById("reset-road"),I=document.getElementById("resume-visit"),P=document.getElementById("status"),D=document.getElementById("inspect-bar"),N=document.getElementById("inspect-tour"),H=document.getElementById("inspect-before"),R=document.getElementById("inspect-after"),V=document.getElementById("inspect-clay"),z=i.hasAttribute("data-village-gray"),U=i.hasAttribute("data-village-look"),oe=i.hasAttribute("data-village-full"),$=i.hasAttribute("data-visit-porch-v9"),ie=i.hasAttribute("data-village-samples"),le=i.hasAttribute("data-village-finished"),Ee=i.hasAttribute("data-village-ipad"),me=i.hasAttribute("data-village-porch-finish"),W=i.hasAttribute("data-village-steady"),ce=i.hasAttribute("data-village-winter-weather"),de=im(navigator),be=ce?am(de):null,k=ce?window.matchMedia("(prefers-reduced-motion: reduce)"):null,re=i.getAttribute("data-village-reindeer"),fe=re===""?"v9-r49":re,Me=fe?window.matchMedia("(prefers-reduced-motion: reduce)"):null,Xe=i.getAttribute("data-village-release"),Ke=Xe??Hv.find(([L])=>i.hasAttribute(L))?.[1],J=i.getAttribute("data-visit-media")??Ke,_e=i.getAttribute("data-visit-media-version"),ye=Xe??Wv.find(([L])=>i.hasAttribute(L))?.[1],He=i.getAttribute("data-village-world-version"),ke=Xe??fe??ye??Ke??qv.find(([L])=>i.hasAttribute(L))?.[1],ut=new URLSearchParams(window.location.search),je=ut.get("leg")==="4"?4:1,st=Ke?{world:"assets/"+(ye??"v9-r12")+"/village.glb"+(He?"?v="+encodeURIComponent(He):""),video:"assets/"+J+"/visit.mp4"+(_e?"?v="+encodeURIComponent(_e):""),timing:"assets/"+J+"/timing.json",room:"assets/"+(i.dataset.visitPortrait??Ke)+"/room.webp"}:ke?{...cm,world:"assets/"+ke+"/village.glb"}:me?cm:Ee?Gv:$?om:zv,ct=z||oe,tt=ct||U,F=U||oe,wt={...dl[3],arriveAnnouncement:"\u5230\u4E86\u677E\u5F8C\u5074\u7246\uFF0C\u53EF\u4EE5\u770B\u770B\u6696\u7A97\uFF0C\u6216\u518D\u8D70\u4E00\u6B21"},Mt=ie?{...dl[je-1],arriveAnnouncement:je===1?"\u5230\u4E86\u6728\u6B04\u96EA\u71C8\uFF0C\u53EF\u4EE5\u518D\u8D70\u4E00\u6B21":"\u5230\u4E86\u677E\u5F8C\u5074\u7246\uFF0C\u53EF\u4EE5\u770B\u770B\u6696\u7A97\uFF0C\u6216\u518D\u8D70\u4E00\u6B21"}:null,ft=Mt?[Mt]:U?[wt]:ct?dl:jv,Se=ft[0].fromStop,Xt=ft[ft.length-1].toStop,Je=e?"assets/v13-village/village.glb":Ee?st.world:le?"assets/v9-r5/village.glb":ie?"assets/v9-r4/village.glb":$?om.world:F?oe?Bv:kv:z?Uv:Ov;for(let L of i.querySelectorAll("[data-route-sample]"))Number(L.dataset.routeSample)===je&&L.setAttribute("aria-current","page");let nt=J!==Ke&&ct?"sidewall":["v9-r48","v9-r52"].includes(ye)?"door":ct?"porch":"bend",C=["v9-r45","v9-r46","v9-r47","v9-r48","v9-r52"].includes(ye)&&ft.length===6?uy(_):null;_&&(C?_.loop=!1:tt&&(_.loop=!0));let T=ut,X=T.get("inspect")==="1",xe=!tt&&T.get("check")==="ipad",ae=i.hasAttribute("data-motion-comparison"),he=tt||ae&&T.get("motion")!=="original",we=ae?T.get("trial"):null,ee=(tt||ae)&&T.get("trace")==="1"?[]:null;ee&&(window.limeMotionTrace=ee);let se=Ee?9600:2400,Te=document.getElementById("village-report"),x=Ee&&ee&&Te?kp(Te,ee,ft,st,ke??(W?"v9-r8":me?"v9-r7":"v9-r6")):null;for(let L of i.querySelectorAll("[data-motion-mode]")){let te=L.dataset.motionMode,Z=new URL(window.location.href);Z.searchParams.set("motion",te),Z.searchParams.delete("trial"),L.href=Z.href,te==="smooth"===he&&L.setAttribute("aria-current","page")}i.dataset.inspect=X?"true":"false";let j=r?r.parentElement:i,G=xe?Up({stageEl:j,videoEl:o,videoUrl:st.video}):null,q="loading",ne="tour",ge=!1,Ae=Ze.EXTERIOR,$e="",ue=null,Ue=!1,it=!1,Pe=0,Ve=null,qe=null,zn=null,et=null,_n=null,bi=null,hn=null,ii="unloaded",Yn=null,Pt=[],tr=null,Tt=null,xi=null,Ln=null,Gn=[],Li=[],Zr=[],nr=[],si=new Map,ir=new Map,ts=null,ns=null,ri=null,E=null,O=new B,Q=new Qt,K=new Ws,Y=new Ws,Re=new Ws;K.layers.set(Gh),Y.layers.set(zh),Re.layers.set(zh);let Be=new B,Ce=new B,Le=new B,We=new B,rt=new B,ht=new pt,Fe=new Pn,dt=1280,Ht=720,Rt=_s,Ct=!1,gt=!1,De=Se,zt=0,_t=null,mn=0,Kt=null,ai=0,rn=!1,Vn=null,vt=!1,Jt=0,gn=!1,At=!1,jt=0,Tn=0,is=0,$r=null,vs=null,Qr=0,ea=null,co=null,ml=!1;function gl(){Qr&&window.cancelAnimationFrame(Qr),Qr=0,a.style.removeProperty("--porch-opacity")}function Vh(){Qr=0;let L=o.currentTime;if(L>=um){gl(),s(!1);return}let te=Math.max(0,(L-lm)/(um-lm));a.style.setProperty("--porch-opacity",String(1-te*te*(3-2*te))),Qr=window.requestAnimationFrame(Vh)}let bl=i.hasAttribute("data-visit-compact")?Ep(st.video,st.video.replace("/visit.mp4","/light.mp4")):null,Ot=Tp({delivery:bl,video:o,roomStillImg:l,stillCanvas:c,videoUrl:st.video,timingUrl:st.timing,roomStillUrl:st.room,onStateChange(L){let te=Ae;if(Ae=L,hn?.syncMotion(),me&&(gl(),!gt&&te===Ze.STARTING&&L===Ze.PLAYING&&Vh()),i.dataset.visitState=L,(L===Ze.EXTERIOR||L===Ze.RETRY)&&s(!0),(L===Ze.ENDED||L===Ze.REPLAY_PENDING)&&s(!1),L===Ze.PLAYING&&rs(),hl.has(L)?Ee&&document.hidden&&Ot.pauseForBackground():it=!1,x?.addVisit({previous:te,state:L,mediaSec:o.currentTime}),G&&G.onVisitStateChange({prevVisitState:te,visitState:L,roadState:q,feedbackMessage:$e,video:o,replayClickEvent:ue}),L===Ze.RETRY&&gt){De="door",Hn("lost");return}sa(),q==="door"&&ne==="tour"&&(L===Ze.EXTERIOR||L===Ze.RETRY)?(rn&&L===Ze.RETRY&&(ci(),nn()),aa(),lo(),L===Ze.RETRY&&te!==L&&g&&!g.hidden&&g.focus({preventScroll:!0})):L===Ze.ENDED&&q==="door"&&ne==="tour"&&b&&!b.hidden&&b.focus({preventScroll:!0})},onFeedbackMessage(L){$e=L||"",sa()},onAnnounce(L){ss(L)}});function ss(L){P&&(P.textContent=L)}function xl(L){let te=ft.findIndex(Z=>Z.fromStop===L);return te<0?null:te}function oi(L){return xl(L)!==null}function sr(L){return L===Xt||oi(L)}function _l(L){return sr(L)||L==="walking"}function Hh(){return q!==Se&&sr(q)}function vm(){let L=xl(q);return L===null||!Pt[L]?null:Pt[L]}function Hn(L){(L==="loading"||L==="entry")&&s(!0),t&&q==="door"!=(L==="door")&&(rn=!0),q=L,i.dataset.roadState=L,n?.arrive(L,Tt),hn?.syncMotion(),sa(),G&&G.onRoadStateChange({roadState:L,activeLegId:Tt!==null&&Pt[Tt]?Pt[Tt].spec.id:null})}function Wh(L){ne=L,i.dataset.view=L,hn?.syncMotion(),vl()}function qh(L){ge=!!L,i.dataset.clay=ge?"true":"false",vl()}function ys(){jt&&(window.clearTimeout(jt),jt=0),u&&(u.classList.remove("is-visible"),u.hidden=!0)}function ta(){ys(),!(!oi(q)||ne!=="tour"||!u||f.hidden)&&(jt=window.setTimeout(()=>{jt=0,oi(q)&&ne==="tour"&&!f.hidden&&(u.hidden=!1,u.classList.add("is-visible"))},mm))}function Di(){Tn&&(window.clearTimeout(Tn),Tn=0),d&&(d.classList.remove("is-visible"),d.hidden=!0)}function lo(){Di(),!(q!=="door"||ne!=="tour"||!Ot.canKnock()||!d||!g||g.hidden)&&(Tn=window.setTimeout(()=>{Tn=0,q==="door"&&ne==="tour"&&Ot.canKnock()&&!g.hidden&&(d.hidden=!1,d.classList.add("is-visible"))},mm))}function rs(){is&&(window.clearTimeout(is),is=0),h&&(h.classList.remove("is-active"),h.hidden=!0)}function ym(){h&&(rs(),h.hidden=!1,h.offsetWidth,h.classList.add("is-active"),is=window.setTimeout(()=>{is=0,rs()},460))}function na(){zt&&(window.cancelAnimationFrame(zt),zt=0),_t=null,mn=0,Kt=null,Vn=null,vt=!1,Jt=0}function Xh(L=!1){if(_)try{_.volume=.5;let te=C&&Tt!==null?C[Tt]:null;if(te!==null){let pe=L?te+mn:te;(!L||!Number.isFinite(_.currentTime)||Math.abs(_.currentTime-pe)>.05)&&(_.currentTime=pe)}else!L&&_.readyState>=1&&(_.currentTime=0);let Z=_.play();Z&&typeof Z.catch=="function"&&Z.catch(()=>{})}catch{}}function ia(){if(_)try{_.pause(),!C&&_.readyState>=1&&(_.currentTime=0)}catch{}}function vl(){!X||!D||(D.hidden=!_l(q),N&&N.setAttribute("aria-pressed",ne==="tour"?"true":"false"),H&&H.setAttribute("aria-pressed",ne==="before"?"true":"false"),R&&R.setAttribute("aria-pressed",ne==="after"?"true":"false"),V&&V.setAttribute("aria-pressed",ge?"true":"false"))}function rr(){if(!w||!A)return;let L=q!==Se&&oi(q)&&ne==="tour",te=q==="door"&&ne==="tour"&&(Ae===Ze.EXTERIOR||Ae===Ze.RETRY);if(!L&&!te||w.hidden||A.hidden){delete w.dataset.hudAlign;return}let Z=L?f:g;if(!Z||Z.hidden){w.dataset.hudAlign="end";return}let pe=Z.getBoundingClientRect();if(pe.width<=0||pe.height<=0){w.dataset.hudAlign="end";return}let Ne=["center","end","start"];for(let Ie=0;Ie<Ne.length;Ie+=1){let ve=Ne[Ie];ve==="center"?delete w.dataset.hudAlign:w.dataset.hudAlign=ve;let Qe=A.getBoundingClientRect();if(!ay(Qe,pe,ey))return}w.dataset.hudAlign="end"}function sa(){v&&(v.hidden=q!=="loading"),p&&(p.hidden=q!=="lost"),m&&(m.hidden=q!=="error");let L=ne==="tour",te=q==="door"&&L,Z=te&&(Ae===Ze.EXTERIOR||Ae===Ze.RETRY),pe=te&&Ae===Ze.ENDED,Ne=Hh()&&!te&&L||Z||pe,Ie=pe,ve=te&&$e.length>0,Qe=te&&it&&hl.has(Ae),Ut=Ne||Ie||Qe||ve;I&&(I.hidden=!Qe,I.disabled=!Qe),w&&(w.hidden=!Ut),M&&(M.hidden=!ve,M.textContent=ve?$e:""),b&&(b.hidden=!Ie,b.disabled=!Ie),A&&(A.hidden=!Ne,A.disabled=!Ne),(!oi(q)||!L)&&(ys(),f&&(f.hidden=!0,f.disabled=!0)),Z||(Di(),g&&(g.hidden=!0,g.disabled=!0)),rr(),vl()}function jh(L,te,Z){if(L&&L.isPerspectiveCamera)return L;let pe=null;return L&&L.traverse(Ne=>{!pe&&Ne.isPerspectiveCamera&&(pe=Ne)}),!pe&&Array.isArray(te)&&(pe=te.find(Ne=>Ne&&Ne.isPerspectiveCamera&&Ne.name===Z)||null),pe}function Sm(L){let te=[{alpha:!1,antialias:!(he&&we==="simple-aa"),powerPreference:"high-performance"},{alpha:!1,antialias:!1,powerPreference:"default"}];for(let Z=0;Z<te.length;Z+=1)try{let pe=L.getContext("webgl2",te[Z]);if(pe)return{gl:pe,antialias:te[Z].antialias}}catch{}return null}function ci(){let L=r.getBoundingClientRect();if(L.width<=0||L.height<=0)return;rn=!1,dt=L.width,Ht=L.height,Rt=W?_s:dt/Ht;let te=!he&&gn&&q==="walking";At=te||!!(be&&q==="walking"),Kh();let Z=Ct||tt?Yv:Kv;te&&(Z=Math.min(Z,Jv)),he&&(we==="low"||we==="forest")?Z=Math.min(Z,Zv):he&&we==="simple-aa"&&(Z=Math.min(Z,1));let pe=e?Math.min(1,window.innerWidth/dt):1,Ne=Math.min(window.devicePixelRatio||1,Z)*pe,Ie=Math.max(1,Math.round(dt*Ne)),ve=Math.max(1,Math.round(Ht*Ne));if(Ie>fm||ve>pm){let Qe=Math.min(fm/Ie,pm/ve);Ie=Math.max(1,Math.floor(Ie*Qe)),ve=Math.max(1,Math.floor(ve*Qe))}be&&At&&([Ie,ve]=sm(Ie,ve,be.pixels)),Ve&&(he?(a.width!==Ie||a.height!==ve)&&Ve.setSize(Ie,ve,!1):(Ve.setPixelRatio(1),Ve.setSize(Ie,ve,!1))),ra(et),ra(_n)}function ra(L){if(t&&L&&L===et){L.aspect=_s,L.updateProjectionMatrix();let te=wm(),Z=dt/Ht/_s,pe=Pt[Tt],Ne=pe?Math.min(1,mn/pe.duration):0,Ie=Wt=>{let vn=pe?pe.spec.toStop===Wt?Ne:pe.spec.fromStop===Wt?1-Ne:0:+(q===Wt);return vn*vn*(3-2*vn)},ve=Ie("sidewall"),Qe=Ie("porch"),Ut=1-.044*te-.121*ve-.064*Qe,It=L.projectionMatrix.elements;It[0]*=Ut/Math.max(1,Z),It[5]*=Ut*Math.min(1,Z),It[8]=-.237*ve+.137*Qe*Math.max(0,1-Z),It[9]=te*(.231+.062*(1-Math.min(1,Z)))-.21*ve+.065*Qe,L.projectionMatrixInverse.copy(L.projectionMatrix).invert();return}!L||he&&L.aspect===Rt||(L.aspect=Rt,L.updateProjectionMatrix())}function Kh(){if(!zn)return;let L=he?we!=="forest":At;zn.visible=!L&&!ge}function Mm(L){L.reset(),L.setLoop(Yc,1),L.clampWhenFinished=!0,L.setEffectiveWeight(1),L.setEffectiveTimeScale(1),L.play()}function ar(L,te){let Z=Pt[L];if(!bi||!Z||!Z.action||!qe)return;let pe=Z.action,Ne=Math.max(0,Math.min(Z.duration,te)),Ie=tr;(!he||Ie!==pe)&&Mm(pe),Ie&&Ie!==pe&&(Ie.stop(),Ie.enabled=!1,Ie.setEffectiveWeight(0)),tr=pe,he?(pe.time=Ne,bi.update(0)):(bi.setTime(Ne),qe.updateMatrixWorld(!0))}function or(L){if(Pt.length<ft.length)return;if(L===Se){ar(0,0);return}let te=ft.findIndex(Z=>Z.toStop===L);te>=0&&ar(te,Pt[te].duration)}function yl(){return!Ve||!qe||gt||document.hidden||Me?.matches||ne!=="tour"||Ae!==Ze.EXTERIOR?null:q==="walking"?Tt>=2?"walk":null:Vv.has(q)?"idle":null}async function Yh(){if(!qe||ii==="ready"||ii==="loading")return;let L=qe,te=null,Z=null;ii="loading",Yn=null;try{let Ne=await new io().setMeshoptDecoder(cl).loadAsync("assets/"+fe+"/reindeer.glb");if(te=Ne.scene,qe!==L)return;nm(te),Z=Gp(Ne,{motionMode:yl,renderIdle:nn});let Ie=new Map;if(te.traverse(ve=>{if(ve.isLight&&(ve.visible=!1),!ve.isMesh)return;let Qe=Array.isArray(ve.material)?ve.material:[ve.material];for(let Ut of Qe)bm(Ut,E);Ie.set(ve,ve.material)}),gt||await Ve.compileAsync(te,et,L),qe===L&&q==="walking"&&Tt<2&&await zp(i),qe!==L)return;for(let[ve,Qe]of Ie)si.set(ve,Qe);L.add(te),hn=Z,ii="ready"}catch(pe){qe===L&&(ii="error",Yn=pe instanceof Error?pe.message:String(pe));return}finally{te&&(!Z||hn!==Z)&&(Z?.dispose(),Tl(te))}ge&&Sl(!0),Z.syncMotion(),!document.hidden&&q!=="loading"&&q!=="walking"&&Ae===Ze.EXTERIOR&&nn()}fe&&ee&&T.get("capture")==="1"&&(window.limeReindeerAudit=()=>({status:ii,ready:ii==="ready",error:Yn,mode:hn?yl():null,roadState:q,visitState:Ae,leg:Tt===null?null:Tt+1,reducedMotion:Me.matches,idleScheduled:!1,frameCount:0,...hn?.audit(Zh())})),$&&ee&&(window.limeDoorFrameAudit=()=>{if(q!=="door"||Ae!==Ze.EXTERIOR||!Ve||gt)return null;let L=1920,te=1080,Z=et.aspect;try{Ve.setSize(L,te,!1),et.aspect=L/te,et.updateProjectionMatrix(),qe.updateMatrixWorld(!0),Ve.render(qe,et);let pe=Object.fromEntries(Xv.map(Ne=>{let Ie=qe.getObjectByName(Ne).getWorldPosition(new B).project(et);return[Ne,[(Ie.x+1)*L/2,(1-Ie.y)*te/2]]}));return{cameraWorld:et.matrixWorld.toArray(),projection:et.projectionMatrix.toArray(),fov:et.fov,aspect:et.aspect,points:pe,image:a.toDataURL("image/png")}}finally{et.aspect=Z,et.updateProjectionMatrix(),ci(),nn()}},["v9-r47","v9-r48","v9-r52"].includes(ye)&&T.get("capture")==="1"&&(window.limeVisitExteriorFrame=({cameraWorld:L,fov:te})=>{if(q!=="door"||Ae!==Ze.EXTERIOR||!Ve||gt)return null;if(!Array.isArray(L)||L.length!==16||!L.every(Number.isFinite)||!Number.isFinite(te)||te<=0||te>=180)throw new TypeError("Expected a visit camera transform and vertical field of view");let Z=et.clone();Z.matrix.fromArray(L).decompose(Z.position,Z.quaternion,Z.scale),Z.aspect=_s,Z.fov=te,Z.updateProjectionMatrix();try{return Ve.setSize(1920,1080,!1),Ve.render(qe,Z),a.toDataURL("image/png")}finally{ci(),nn()}})),le&&ee&&T.get("capture")==="1"&&(window.limeVillageStopFrame=()=>!sr(q)||ne!=="tour"||Ae!==Ze.EXTERIOR||!Ve||gt?null:(nn(),{stop:q,cameraWorld:et.matrixWorld.toArray(),projection:et.projectionMatrix.toArray(),draw:{...Ve.info.render},textures:Ve.info.memory.textures,image:a.toDataURL("image/png")})),(ie||ce)&&ee&&T.get("capture")==="1"&&(window.limeVillageSampleFrame=(L,te="image/png",Z="after")=>{let pe=ie?0:Pt.findIndex(({spec:Qe})=>Qe.fromStop==="sled"),Ne=Pt[pe];if(!Ne||q!==Ne.spec.fromStop||!Ve||gt)return null;let Ie=Math.min(Ne.duration,Math.max(0,L));ar(pe,Ie),co=Ie,ml=Z==="before",nn();let ve={t:Ie,position:et.matrixWorld.toArray(),projection:et.projectionMatrix.toArray(),draw:{...Ve.info.render},textures:Ve.info.memory.textures,image:a.toDataURL(te,.94)};return co=null,ml=!1,or(Ne.spec.fromStop),nn(),ve});function Jh(L){if(_n){if(_n.position.copy(O),_n.quaternion.copy(Q),L==="after"){let te=Be.set(1,0,0).applyQuaternion(Q);_n.position.addScaledVector(te,.5)}_n.aspect=Rt,_n.updateProjectionMatrix(),_n.updateMatrixWorld(!0)}}function Zh(){return ne==="tour"?et:_n}function wm(){let L=Pt[Tt];return q==="door"||Ae!==Ze.EXTERIOR?0:L?.spec.toStop==="door"?kh(mn/L.duration):1}function nn(){if(!Ve||!qe||gt)return;let L=Zh();if(L){if(ra(L),he||qe.updateMatrixWorld(!0),ea){let te=Pt[Tt],Z=ml||q==="door"||Ae!==Ze.EXTERIOR?0:te?.spec.toStop==="door"?kh(mn/te.duration):1;ea.update(Z,co??performance.now()/1e3,a.height,ne==="tour"&&!ge),n&&(L.updateWorldMatrix(!0,!1),n.render(.52+.48*Z,performance.now()/1e3,a.height,L,ne==="tour"&&!ge))}Ve.render(qe,L),G&&G.onAfterRender({roadState:q,activeLegId:Tt!==null&&Pt[Tt]?Pt[Tt].spec.id:null,nowMs:performance.now(),renderInfo:Ve.info.render})}}function Sl(L){for(let[te,Z]of si.entries()){if(ir.has(te)){te.visible=L?!1:ir.get(te);continue}if(!L){te.material=Z;continue}Array.isArray(Z)?te.material=Z.map(pe=>pe&&pe.side===Zt?ns:ts):te.material=Z&&Z.side===Zt?ns:ts}Kh()}function Ml(L,te,Z,pe){We.copy(L).applyMatrix4(te.matrixWorldInverse);let Ne=We.z<=-te.near;return Ne||(We.z=-te.near),rt.copy(We).applyMatrix4(te.projectionMatrix),{x:(rt.x*.5+.5)*Z,y:(-rt.y*.5+.5)*pe,inFront:Ne}}function $h(L,te,Z,pe={}){let{includeNodeBox:Ne=!1,maxSamplesPerMesh:Ie=256}=pe,ve=a.getBoundingClientRect();if(ve.width<=0||ve.height<=0||!et||!qe)return null;qe.updateMatrixWorld(!0),et.updateMatrixWorld(!0),t?ra(et):(et.aspect=_s,et.updateProjectionMatrix());let Qe=1/0,Ut=-1/0,It=1/0,Wt=-1/0,vn=0,Ni=0,an=0,Wn=0;function dn(Ss){let yn=Ml(Ss,et,ve.width,ve.height);!Number.isFinite(yn.x)||!Number.isFinite(yn.y)||(Qe=Math.min(Qe,yn.x),Ut=Math.max(Ut,yn.x),It=Math.min(It,yn.y),Wt=Math.max(Wt,yn.y),yn.inFront&&(vn+=Math.max(0,Math.min(ve.width,yn.x)),Ni+=Math.max(0,Math.min(ve.height,yn.y)),an+=1),Wn+=1)}for(let Ss=0;Ss<te.length;Ss+=1){let yn=te[Ss],Ms=yn.geometry&&yn.geometry.attributes&&yn.geometry.attributes.position;if(!Ms||Ms.count===0)continue;let la=Math.max(1,Math.floor(Ms.count/Ie));for(let ws=0;ws<Ms.count;ws+=la)Be.fromBufferAttribute(Ms,ws),Le.copy(Be).applyMatrix4(yn.matrixWorld),dn(Le)}if((Ne||Wn===0)&&L&&(Fe.setFromObject(L),!Fe.isEmpty())){let Ss=[Fe.min.x,Fe.max.x],yn=[Fe.min.y,Fe.max.y],Ms=[Fe.min.z,Fe.max.z];for(let la=0;la<2;la+=1)for(let ws=0;ws<2;ws+=1)for(let Rl=0;Rl<2;Rl+=1)Ce.set(Ss[la],yn[ws],Ms[Rl]),dn(Ce)}if(Wn===0||Ut<=0||Qe>=ve.width||Wt<=0||It>=ve.height)return null;let En=Math.max(0,Qe),ze=Math.min(ve.width,Ut),Dt=Math.max(0,It),qt=Math.min(ve.height,Wt),St=En-Z,Fi=ze+Z,Dn=Dt-Z,od=qt+Z,oa=Math.max(fl,Fi-St),ca=Math.max(fl,od-Dn),Bm=(St+Fi)*.5,zm=(Dn+od)*.5;St=Bm-oa*.5,Dn=zm-ca*.5,ve.width>=fl?St=Math.max(0,Math.min(ve.width-oa,St)):(St=0,oa=ve.width),ve.height>=fl?Dn=Math.max(0,Math.min(ve.height-ca,Dn)):(Dn=0,ca=ve.height);let Gm=(En+ze)*.5,Vm=(Dt+qt)*.5,Hm=an>0?vn/an:Gm,Wm=an>0?Ni/an:Vm,qm=Math.max(St,Math.min(St+oa,Hm)),Xm=Math.max(Dn,Math.min(Dn+ca,Wm));return{rect:ve,left:St,top:Dn,width:oa,height:ca,rawMinX:En,rawMaxX:ze,rawMinY:Dt,rawMaxY:qt,centerCss:{x:qm,y:Xm}}}function Qh(L,te){L.style.left=`${te.left.toFixed(2)}px`,L.style.top=`${te.top.toFixed(2)}px`,L.style.width=`${te.width.toFixed(2)}px`,L.style.height=`${te.height.toFixed(2)}px`,L.hidden=!1,L.disabled=!1}function cr(){let L=vm();if(!L||ne!=="tour"||!et||!qe||!f)return;f.setAttribute("aria-label",L.spec.ariaLabel);let te=a.getBoundingClientRect(),Z=Math.max(12,Math.round(Math.min(te.width,te.height)*.025)),pe=$h(L.hitNode,L.hitMeshes,Z,{includeNodeBox:!0,maxSamplesPerMesh:256});if(!pe){f.hidden=!0,f.disabled=!0,vs=null,ys(),rr();return}Qh(f,pe),vs=pe.centerCss,u&&(u.style.left=`${pe.centerCss.x.toFixed(2)}px`,u.style.top=`${pe.centerCss.y.toFixed(2)}px`),rr()}function aa(){if(q!=="door"||ne!=="tour"||!Ot.canKnock()||!et||!qe||!g||!xi||Gn.length===0)return;let L=a.getBoundingClientRect(),te=Math.max(6,Math.min(10,Math.round(Math.min(L.width,L.height)*.012))),Z=$h(xi,Gn,te,{includeNodeBox:!1,maxSamplesPerMesh:512});if(!Z){g.hidden=!0,g.disabled=!0,Di(),rr();return}Qh(g,Z);let pe=Z.rawMinX+(Z.rawMaxX-Z.rawMinX)*.5,Ne=Z.rawMinY+(Z.rawMaxY-Z.rawMinY)*.38;if(Ln){Fe.setFromObject(Ln),Fe.isEmpty()?Ln.getWorldPosition(Le):Fe.getCenter(Le);let Ie=Ml(Le,et,Z.rect.width,Z.rect.height);Ie.inFront&&Number.isFinite(Ie.x)&&Number.isFinite(Ie.y)&&(pe=Ie.x,Ne=Ie.y)}pe=Math.max(0,Math.min(Z.rect.width,pe)),Ne=Math.max(0,Math.min(Z.rect.height,Ne)),d&&(d.style.left=`${pe.toFixed(2)}px`,d.style.top=`${Ne.toFixed(2)}px`),h&&(h.style.left=`${pe.toFixed(2)}px`,h.style.top=`${Ne.toFixed(2)}px`),rr()}function ed(L,te,Z){if(!et||!Z||Z.length===0)return{hit:!1,occluded:!1};ht.set(L,te),K.setFromCamera(ht,et);let pe=K.intersectObjects(Z,!1);if(pe.length===0)return{hit:!1,occluded:!1};let Ne=pe[0].distance;Y.setFromCamera(ht,et);let Ie=Y.intersectObjects(Zr,!1);if(Ie.length>0&&Ie[0].distance<Ne-.04)return{hit:!0,occluded:!0};let ve=Y.intersectObjects(nr,!1);return ve.length>0&&ve[0].distance<Ne-.25?{hit:!0,occluded:!0}:{hit:!0,occluded:!1}}function uo(L,te,Z){return{x:L/Z.width*2-1,y:-(te/Z.height)*2+1}}function Am(L,te,Z){let pe=a.getBoundingClientRect(),Ne=f.getBoundingClientRect();if(pe.width<=0||pe.height<=0)return!1;let Ie=L-pe.left,ve=te-pe.top,Qe=uo(Ie,ve,pe),Ut=ed(Qe.x,Qe.y,Z);if(Ut.hit)return!Ut.occluded;let It=Ne.left-pe.left,Wt=Ne.right-pe.left,vn=Ne.top-pe.top,Ni=Ne.bottom-pe.top,an=[];vs&&(Math.min(Ne.width,Ne.height)<=84||Math.hypot(vs.x-Ie,vs.y-ve)<=44)&&an.push(vs);let Wn=[12,24,36];for(let dn=0;dn<Wn.length;dn+=1){let En=Wn[dn];for(let ze=0;ze<8;ze+=1){let Dt=ze*Math.PI/4,qt=Math.max(It,Math.min(Wt,Ie+Math.cos(Dt)*En)),St=Math.max(vn,Math.min(Ni,ve+Math.sin(Dt)*En));an.push({x:qt,y:St})}}for(let dn=0;dn<an.length;dn+=1){let En=uo(an[dn].x,an[dn].y,pe),ze=ed(En.x,En.y,Z);if(ze.hit&&!ze.occluded)return!0}return!1}function td(L,te){if(!et||Gn.length===0)return{hit:!1,occluded:!1};et.updateMatrixWorld(!0),t?ra(et):(et.aspect=_s,et.updateProjectionMatrix()),ht.set(L,te),Re.setFromCamera(ht,et);let Z=Re.intersectObjects(Gn,!1),pe=null;for(let ve=0;ve<Z.length;ve+=1)if(gm(Z[ve].object)){pe=Z[ve];break}if(!pe)return{hit:!1,occluded:!1};let Ne=pe.distance,Ie=Re.intersectObjects(Li,!1);for(let ve=0;ve<Ie.length;ve+=1)if(gm(Ie[ve].object)){if(Ie[ve].distance<Ne-.02)return{hit:!0,occluded:!0};break}return{hit:!0,occluded:!1}}function Tm(L,te){let Z=a.getBoundingClientRect(),pe=g?g.getBoundingClientRect():null;if(Z.width<=0||Z.height<=0||!pe)return!1;let Ne=L-Z.left,Ie=te-Z.top,ve=uo(Ne,Ie,Z),Qe=td(ve.x,ve.y);if(Qe.hit)return!Qe.occluded;let Ut=Math.max(0,pe.left-Z.left),It=Math.min(Z.width,pe.right-Z.left),Wt=Math.max(0,pe.top-Z.top),vn=Math.min(Z.height,pe.bottom-Z.top),Ni=[4,8];for(let an=0;an<Ni.length;an+=1){let Wn=Ni[an];for(let dn=0;dn<8;dn+=1){let En=dn*Math.PI/4,ze=Math.max(Ut,Math.min(It,Ne+Math.cos(En)*Wn)),Dt=Math.max(Wt,Math.min(vn,Ie+Math.sin(En)*Wn)),qt=uo(ze,Dt,Z),St=td(qt.x,qt.y);if(St.hit&&!St.occluded)return!0}}return!1}function Em(L,te){if(gn)return;if(Vn===null){Vn=L;return}let Z=L-Vn;if(Vn=L,!vt){vt=!0;return}Z>$v?(Jt+=1,Jt>=Qv&&(gn=!0,te&&!At&&ci())):Jt=0}function nd(L,te,Z,pe){if(!ee||!et||!Ve)return;if(ee.length>=se){if(!Ee||pe==="walk")return;let It=ee.findIndex(Wt=>Wt.phase==="walk");It>=0&&ee.splice(It,1)}let{calls:Ne,triangles:Ie}=Ve.info.render,ve=It=>{let{x:Wt,y:vn}=Ml(It,et,2,2);return[Wt-1,1-vn]},Qe=qe.getObjectByName("SideWall_Witness"),Ut=qe.getObjectByName("Fence_Witness");if(ee.push({leg:L.spec.id,elapsedSec:te,rafMs:Z,renderedMs:performance.now(),phase:pe,canvasWidth:a.width,canvasHeight:a.height,calls:Ne,triangles:Ie,position:et.getWorldPosition(new B).toArray(),quaternion:et.getWorldQuaternion(new Qt).toArray(),fence:ve(Ut?Ut.getWorldPosition(new B):new B(.98,.8,3.1)),witness:ve(Qe.getWorldPosition(new B))}),Ee){let It=ee[ee.length-1];It.afterBackground=Ue,It.textures=Ve.info.memory.textures,Ue=!1,pe==="end"&&x?.finishLeg(L.spec.id)}}function Rm(L){let te=Pt[L];if(be?.finish(),na(),Tt=null,!te)return;ar(L,te.duration);let Z=te.spec.toStop;De=Z,Hn(Z),(At||rn)&&ci(),(tt||C||Z==="door")&&ia(),(bl||Z===nt||Z==="door")&&Ot.prefetchAtBend(Z==="door"||Z==="porch"?"door":"walk"),oi(Z)&&ne==="tour"?(cr(),ta()):Z==="door"&&ne==="tour"&&Ot.canKnock()&&(aa(),lo()),nn(),fe&&(Z==="fence"||Z==="square")&&Yh(),ss(te.spec.arriveAnnouncement),ne==="tour"&&(oi(Z)&&f&&!f.hidden?f.focus({preventScroll:!0}):Z==="door"&&g&&!g.hidden?g.focus({preventScroll:!0}):A&&!A.hidden&&A.focus({preventScroll:!0}))}function wl(L){if(gt||q!=="walking"||Tt===null){zt=0;return}let te=Pt[Tt];if(!te){zt=0;return}_t===null&&(_t=L);let Z=Math.max(he?mn:0,(L-_t)/1e3);mn=Z,hn?.advanceWalk(L);let pe=Z<te.duration;he||Em(L,pe),pe?(be?.frame(L),ar(Tt,Z),nn(),nd(te,Z,L,Z===0?"start":"walk"),zt=window.requestAnimationFrame(wl)):(Rm(Tt),nd(te,te.duration,L,"end"))}function Cm(L){let te=Pt[L];te&&(ys(),Di(),rs(),na(),f.disabled=!0,f.hidden=!0,Tt=L,bl&&L===0&&Ot.prefetchAtBend(),Ue=!1,De=tt?te.spec.fromStop:te.spec.toStop,Hn("walking"),ar(L,0),be?.begin(),(be||gn&&!At)&&(ci(),nn()),Xh(),ss(te.spec.startAnnouncement),zt=window.requestAnimationFrame(wl))}function Pm(L){let te=xl(q);if(te===null||ne!=="tour"||gt)return;let Z=Pt[te];Z&&(L.detail>0&&!Am(L.clientX,L.clientY,Z.hitMeshes)||Cm(te))}function Im(L){q!=="door"||ne!=="tour"||gt||!Ot.canKnock()||L.detail>0&&!Tm(L.clientX,L.clientY)||(Di(),ia(),g&&(g.disabled=!0),ym(),Ot.startKnock())}function Lm(L){if(!(q!=="door"||ne!=="tour"||Ot.getState()!==Ze.ENDED)){if(G){ue=L||null;try{Ot.startReplay()}finally{ue=null}return}Ot.startReplay()}}function Dm(){if(Hh()&&!(oi(q)&&gt)){if(na(),Tt=null,ys(),Di(),rs(),ia(),Ot.reset(),x?.reset(),hn?.reset(),gt||!qe||Pt.length<ft.length){De=Se,Hn("lost");return}or(Se),De=Se,Hn(Se),rn&&ci(),cr(),nn(),ta(),ss(Se==="sled"?"\u56DE\u5230\u96EA\u6A47\u68DA\uFF0C\u53EF\u4EE5\u518D\u9EDE\u4E00\u6B21\u8173\u5370":"\u56DE\u5230\u6751\u53E3\uFF0C\u53EF\u4EE5\u91CD\u65B0\u8DDF\u8457\u96EA\u5730\u8173\u5370\u8D70"),f&&!f.hidden&&f.focus({preventScroll:!0})}}function Al(L){!X||!qe||gt||!_l(q)||(L!=="tour"&&(Ot.isIndoorActive()||Ae===Ze.RETRY)&&(Di(),rs(),Ot.reset()),Wh(L),rn&&q!=="walking"&&!Ot.isIndoorActive()&&ci(),L==="before"||L==="after"?Jh(L):L==="tour"&&sr(q)&&or(q),sa(),L==="tour"&&oi(q)?(cr(),ta()):L==="tour"&&q==="door"&&Ot.canKnock()&&(aa(),lo()),q!=="walking"&&nn())}function Nm(){!X||!qe||gt||!_l(q)||(qh(!ge),Sl(ge),q!=="walking"&&nn())}function Tl(L){if(!L)return;let te=new Set,Z=new Set,pe=new Set,Ne=new Set,Ie=["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap","alphaMap"];function ve(Qe){if(!(!Qe||te.has(Qe))){te.add(Qe);for(let Ut of Ie){let It=Qe[Ut];It&&!Z.has(It)&&(Z.add(It),It.dispose())}Qe.dispose()}}L.traverse(Qe=>{Qe.geometry&&!pe.has(Qe.geometry)&&(pe.add(Qe.geometry),Qe.geometry.dispose()),Qe.skeleton&&!Ne.has(Qe.skeleton)&&(Ne.add(Qe.skeleton),Qe.skeleton.dispose()),Qe.isLight&&typeof Qe.dispose=="function"&&Qe.dispose();let Ut=si.get(Qe)??Qe.material,It=Array.isArray(Ut)?Ut:[Ut];for(let Wt of It)ve(Wt)})}function id(){n?.dispose(),n=null,ea?.dispose(),ea=null,co=null,hn?.dispose(),hn=null,ii="unloaded",Yn=null,na(),ys(),Di(),rs(),ia(),Ot.reset(),ai&&(window.cancelAnimationFrame(ai),ai=0),rn=!1,$r&&($r.disconnect(),$r=null),qe&&(Tl(qe),qe.background=null,qe.fog=null),ri&&(ri.dispose(),ri=null),E?.dispose(),E=null,ts&&(ts.dispose(),ts=null),ns&&(ns.dispose(),ns=null),bi&&(bi.stopAllAction(),bi=null),Ve&&(Ve.dispose(),Ve=null),qe=null,et=null,_n=null,Pt=[],tr=null,Tt=null,xi=null,Ln=null,Gn=[],Li=[],Zr=[],nr=[],si=new Map,ir=new Map,zn=null,At=!1,vs=null}function Fm(L){ri&&(ri.dispose(),ri=null),ri=oy(),qe.background=ri||new Ge(iy),qe.fog=new Aa(sy,F?.044:.0115);let te=new Ba(10993115,6706786,1.3);qe.add(te);let Z=new Vs(12242926,F?1.1:.78);F?Z.position.set(12,8,7):Z.position.set(-8,14,10),Z.castShadow=!1,qe.add(Z);for(let pe=0;pe<dm.length;pe+=1){let Ne=dm[pe],Ie=L.getObjectByName(Ne.name);if(!Ie)continue;if(Ie.isPointLight){Ie.color.setHex(Ne.color),Ie.intensity=Ne.intensity,Ie.distance=Ne.distance,Ie.decay=Ne.decay,Ie.castShadow=!1;continue}if(Ie.isLight)continue;let ve=new zs(Ne.color,Ne.intensity,Ne.distance,Ne.decay);ve.castShadow=!1,Ie.add(ve)}}function El(){he?ai||(ai=window.requestAnimationFrame(()=>{ai=0,rd()})):rd()}async function sd(){let L=await Ot.resumeFromBackground();L===null||document.hidden||!hl.has(Ae)||(it=!L,sa(),it&&ss("\u9EDE\u4E00\u4E0B\u7E7C\u7E8C\u770B"))}function Om(){hn?.syncMotion(),Ee&&(x?.addVisibility({roadState:q,visitState:Ae,leg:Pt[Tt]?.spec.id??null,elapsedSec:q==="walking"?mn:null,mediaSec:o.currentTime}),document.hidden?Ot.pauseForBackground():hl.has(Ae)&&sd()),q==="walking"&&(document.hidden&&Kt===null?(Kt=performance.now(),window.cancelAnimationFrame(zt),zt=0,_&&_.pause()):!document.hidden&&Kt!==null&&(_t!==null&&(_t+=performance.now()-Kt),be?.resume(),Kt=null,Ue=!0,_&&!_.ended&&Xh(!0),zt=window.requestAnimationFrame(wl)))}function rd(){W&&(!t&&q==="walking"||q==="door"&&Ot.isIndoorActive())?rn=!0:(ci(),oi(q)&&ne==="tour"?cr():q==="door"&&ne==="tour"&&(Ot.canKnock()?aa():rr()),q!=="walking"&&!gt&&Ve&&qe&&(sr(q)&&or(q),nn())),x?.addRotation({roadState:q,visitState:Ae,leg:Pt[Tt]?.spec.id??null,elapsedSec:q==="walking"?mn:null,mediaSec:o.currentTime,...W?{drawingBuffer:[a.width,a.height],resizeDeferred:rn}:{}}),G&&G.onViewportCheck({roadState:q,visitState:Ae,video:o,nowMs:performance.now()})}function Um(L){if(L.preventDefault(),gt=!0,hn?.syncMotion(),me&&gl(),ys(),Di(),rs(),na(),At=!1,ia(),q==="door"&&Ot.isIndoorActive()){De="door";return}if(q==="walking"){let te=Tt!==null?Pt[Tt]:null;tt||(De=te?te.spec.toStop:"bend"),Tt=null}else sr(q)&&(De=q);Hn("lost")}function km(){if(gt=!1,Ct=!0,W&&q==="door"&&Ot.isIndoorActive()){rn=!0,Ae===Ze.STARTING&&nn();return}if(ci(),!qe||Pt.length<ft.length){q==="door"&&Ot.isIndoorActive()||Hn("error");return}if(or(De),Sl(ge),(ne==="before"||ne==="after")&&Jh(ne),q==="door"&&Ot.isIndoorActive()){nn();return}Hn(De),oi(De)&&ne==="tour"?(cr(),ta()):De==="door"&&ne==="tour"&&Ot.canKnock()&&(aa(),lo()),nn()}async function ad(){let L=++Pe;id(),gt=!1,Ct=!1,gn=!1,At=!1,De=Se,qh(!1),Wh("tour"),Hn("loading");let te=Sm(a);if(!te){y&&(y.textContent="\u76EE\u524D\u700F\u89BD\u5668\u672A\u555F\u7528 WebGL2\uFF0C\u8ACB\u91CD\u65B0\u5617\u8A66\u3002"),Hn("error"),ss("\u96EA\u5730\u756B\u9762\u8F09\u5165\u5931\u6557\uFF0C\u53EF\u4EE5\u518D\u8A66\u4E00\u6B21");return}try{if(Ve=new il({canvas:a,context:te.gl,alpha:!1,antialias:te.antialias,powerPreference:"high-performance"}),Ve.outputColorSpace=kt,Ve.toneMapping=Wa,Ve.toneMappingExposure=1,!cl.supported)throw new Error("Meshopt decoding is unavailable");let Z=new io().setMeshoptDecoder(cl),pe=t?em(Z):null,Ne=t?Z.loadAsync("assets/v28-stardust/keepsakes.glb").catch(()=>null):null,Ie=await Z.loadAsync(Je);if(L!==Pe){Tl(Ie.scene);return}let ve=Ie&&Ie.scene;if(!ve)throw new Error("Missing glTF scene");for(let ze=0;ze<Bh.length;ze+=1)if(!ve.getObjectByName(Bh[ze]))throw new Error(`Missing required GLB node: ${Bh[ze]}`);let Qe=[];for(let ze=0;ze<ft.length;ze+=1){let Dt=ft[ze],qt=Zi.findByName(Ie.animations||[],Dt.clipName);if(!qt||!(qt.duration>0))throw new Error(`Missing or empty animation clip: ${Dt.clipName}`);Qe.push(qt)}let Ut=ve.getObjectByName("Camera_Road"),It=ve.getObjectByName("Camera_Inspect");et=jh(Ut,Ie.cameras,"Camera_Road");let Wt=jh(It,Ie.cameras,"Camera_Inspect");if(!et||!Wt)throw new Error("Missing PerspectiveCamera on Camera_Road or Camera_Inspect");et.near=Math.max(.05,et.near||.1),et.far=Math.max(80,et.far||200),qe=new Ta,qe.add(ve),zn=ve.getObjectByName(ny)||null,Fm(ve);let vn=new Set;if(ie)for(let ze of dl)ve.getObjectByName(ze.hitNodeName)?.traverse(Dt=>{Dt.layers.set(Gh),vn.add(Dt)});bi=new Hs(ve),Pt=[];for(let ze=0;ze<ft.length;ze+=1){let Dt=ft[ze],qt=ve.getObjectByName(Dt.hitNodeName);if(!qt)throw new Error(`Missing required GLB node: ${Dt.hitNodeName}`);let St=[];if(qt.traverse(Dn=>{vn.add(Dn),Dn.layers.set(Gh),Dn.isMesh&&St.push(Dn)}),St.length===0)throw new Error(`${Dt.hitNodeName} contains no mesh geometry`);let Fi=bi.clipAction(Qe[ze]);Fi.enabled=!1,Fi.setEffectiveWeight(0),Pt.push({spec:Dt,action:Fi,duration:Qe[ze].duration,hitNode:qt,hitMeshes:St})}let Ni=ve.getObjectByName("SnowTerrain"),an=new Set;if(Ni.traverse(ze=>{an.add(ze)}),me){let ze=ve.getObjectByName("R7_FeatheredPorchSnow");if(!ze?.isMesh||!ze.material.transparent)throw new Error("Missing the calibrated porch snow layer");an.add(ze),ze.material.polygonOffset=!0,ze.material.polygonOffsetFactor=-1,ze.material.polygonOffsetUnits=-1}xi=ve.getObjectByName("Cabin_Door"),Ln=ve.getObjectByName("Door_Witness")||null;let Wn=new Set;if(xi.traverse(ze=>{ze.isMesh&&ze!==Ln&&(Gn.push(ze),Wn.add(ze))}),Gn.length===0&&Ln&&Ln.isMesh&&(Gn.push(Ln),Wn.add(Ln)),Gn.length===0)throw new Error("Cabin_Door contains no mesh geometry");let dn=ke==="v9-r25",En=["v9-r26","v9-r27","v9-r43","v9-r44","v9-r45","v9-r46","v9-r47","v9-r48","v9-r52"].includes(ye??ke);if(E=dn||En?cy():null,ve.traverse(ze=>{if(!ze.isMesh||vn.has(ze))return;if(ze.layers.set(zh),ze.castShadow=!1,ze.receiveShadow=!1,$){let qt=Array.isArray(ze.material)?ze.material:[ze.material];for(let St of qt){St?.name.startsWith("V9 Porch |")&&(St.toneMapped=!1);let Fi=xm(St?.userData?.r26Reflection)?St.userData.r26Reflection:xm(St?.userData?.r25Reflection)?St.userData.r25Reflection:null;Fi&&!St.userData.porchReflectionActive&&(ly(St,Fi),St.userData.porchReflectionActive=!0),En?bm(St,E):dn&&E&&St?.isMeshStandardMaterial&&St.name.startsWith("R25 Metal |")&&(St.envMap=E,St.envMapIntensity=.92)}}si.set(ze,ze.material);let Dt=ry(ze);Dt&&ir.set(ze,ze.visible),!Wn.has(ze)&&ze!==Ln&&Li.push(ze),an.has(ze)?nr.push(ze):Dt||Zr.push(ze)}),ce){let ze=new Set([...si.values()].flat().filter(Dt=>["Village | Snow surface","Village | Draped snow","Snow caps | wind-packed","R52 | Wind-sifted firewood snow and ice"].includes(Dt.name)));if(ea=Hp(qe,ze,k,de,e),t){let[Dt,qt]=await Promise.all([Ne,pe]);if(L!==Pe)return;n=tm({scene:qe,doorMeshes:Gn,wardrobe:qt?.wardrobe,shade:qt?.shade,models:Dt?.scene,materials:new Set([...si.values()].flat().filter(Boolean)),redraw:nn,hasIdle:()=>!!(hn&&yl()==="idle")})}}if(ts=new Qn({color:13225686,roughness:.86,metalness:.04,side:ei}),ns=new Qn({color:13225686,roughness:.86,metalness:.04,side:Zt}),qe.updateMatrixWorld(!0),Wt.getWorldPosition(O),Wt.getWorldQuaternion(Q),_n=new on(Wt.fov||et.fov||45,_s,Math.max(.05,Wt.near||.1),Math.max(80,Wt.far||200)),qe.add(_n),or(Se),ci(),le&&!gt){let ze=new Set([...si.values()].flat()),Dt=new Set;for(let qt of ze)for(let St of Object.values(qt))St?.isTexture&&Dt.add(St);for(let qt of Dt)Ve.initTexture(qt);if(await Bp(fe?Yh:null,()=>Ve.compileAsync(qe,et)),L!==Pe)return}if(typeof ResizeObserver=="function"&&($r=new ResizeObserver(El),$r.observe(r)),gt){Hn("lost");return}Hn(Se),cr(),nn(),ta(),ss(Se==="sled"?"\u5230\u4E86\u96EA\u6A47\u68DA\uFF0C\u627E\u627E\u96EA\u5730\u8173\u5370":"\u4F86\u5230\u6751\u53E3\uFF0C\u53EF\u4EE5\u8DDF\u8457\u96EA\u5730\u8173\u5370\u5F80\u524D\u8D70")}catch{if(L!==Pe)return;id(),y&&(y.textContent="\u96EA\u5730\u756B\u9762\u66AB\u6642\u7121\u6CD5\u986F\u793A\uFF0C\u8ACB\u518D\u8A66\u4E00\u6B21\u3002"),Hn("error"),ss("\u96EA\u5730\u756B\u9762\u8F09\u5165\u5931\u6557\uFF0C\u53EF\u4EE5\u518D\u8A66\u4E00\u6B21")}}a.addEventListener("webglcontextlost",Um),a.addEventListener("webglcontextrestored",()=>{window.requestAnimationFrame(km)}),window.addEventListener("resize",El),window.addEventListener("orientationchange",El),he&&document.addEventListener("visibilitychange",Om),Me?.addEventListener("change",()=>hn?.syncMotion()),f&&f.addEventListener("click",Pm),g&&g.addEventListener("click",Im),b&&b.addEventListener("click",Lm),I&&I.addEventListener("click",sd),A&&A.addEventListener("click",Dm),S&&S.addEventListener("click",()=>{ad().catch(()=>{})}),X&&(N&&N.addEventListener("click",()=>Al("tour")),H&&H.addEventListener("click",()=>Al("before")),R&&R.addEventListener("click",()=>Al("after")),V&&V.addEventListener("click",Nm)),ad().catch(()=>{})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_m,{once:!0}):_m();})();
