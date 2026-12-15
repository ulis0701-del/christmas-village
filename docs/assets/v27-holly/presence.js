import {currentVowel} from '../../santa-mouth.js?v=5';
import {listeningPose} from '../v15-santa/acting.js';

// Camera-space lattice baked from the finished head and the Cadenza shoulder rig, 8 px spacing.
// A live mouth tile is painted at its original UV before head/torso projection.
const room=document.getElementById('visit-room-still');
const lips=document.getElementById('santa-mouth-motion');
const stage=document.getElementById('santa-presence');
const controls=document.getElementById('santa-voice-panel');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const asset=name=>new URL(name,import.meta.url);
const NX=241,NY=136;
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec2 xy;
layout(location=1) in vec2 leftTurn;
layout(location=2) in vec2 rightTurn;
layout(location=3) in vec2 nod;
layout(location=4) in vec2 lift;
layout(location=5) in vec2 lean;
layout(location=6) in vec2 air;
layout(location=7) in vec2 smile;
uniform vec4 head;
uniform vec3 body;
out vec2 uv;
out vec2 backUV;
void main(){
  vec2 travel=leftTurn*head.x+rightTurn*head.y+nod*head.z+lift*head.w
             +lean*body.x+air*body.y+smile*body.z;
  // Pin the cut edge below his chest when the shoulders rise. Leave the
  // clavicles, shearling and hat fully free to move.
  travel.y*=1.-smoothstep(1026.,1080.,xy.y);
  travel.x*=smoothstep(0.,42.,min(xy.x,1920.-xy.x));
  uv=xy/vec2(1920.,1080.);
  backUV=(xy+travel/128.)/vec2(1920.,1080.);
  gl_Position=vec4(backUV*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`;
const fragment=`#version 300 es
precision highp float;
uniform sampler2D coat,wall,cutout,eyes,mouth;
uniform vec4 pose;
uniform float seconds;
vec3 hearth(vec2 point){
  vec3 room=texture(wall,point).rgb;
  vec2 xy=point*vec2(1920.,1080.);
  float t=seconds;
  if(xy.x<405.){
    // Match both candle wicks to the projection at the end of the approach.
    vec2 a=(xy-vec2(225.,402.))/vec2(89.,118.);
    vec2 b=(xy-vec2(65.,479.))/vec2(62.,91.);
    float flame=exp(-dot(a,a))*(.058*sin(8.4*t)+.055*sin(4.9*t))+
      exp(-dot(b,b))*(.086*sin(6.6*t)+.049*sin(8.8*t));
    room+=vec3(1.,.74,.32)*flame;
  }
  if(xy.x>1450. && xy.y>151. && room.b>room.r+.1){
    // Frost behind the mullions. No extra texture, draw, timer or hit target.
    float pane=smoothstep(.12,.31,room.b-room.r);
    vec2 p=xy/vec2(92.,138.);
    p.x+=.115*sin(p.y*1.26+t*.78)+.03*cos(t*1.3);
    p.y-=t*.372;
    vec2 cell=floor(p);
    vec3 seed=fract(vec3(cell.xyx)*vec3(.1031,.1127,.1567));
    seed+=dot(seed,seed.yzx+19.19);
    vec3 h=fract((seed.xxy+seed.yzz)*seed.zyx);
    vec2 r=(fract(p)-(.19+h.xy*.62))*vec2(.94,1.41);
    float mist=exp(-dot(r,r)*mix(840.,189.,h.z));
    room+=vec3(.21,.225,.26)*pane*mist*smoothstep(0.,.92,t);
  }
  return room;
}
in vec2 uv;
in vec2 backUV;
out vec4 pixel;
vec3 tile(vec2 p,float i){return texture(eyes,vec2((i+p.x)/6.,p.y)).rgb;}
void main(){
  vec2 p=uv*vec2(1920.,1080.);
  vec3 c=texture(coat,uv).rgb;
  vec2 pos=(p-vec2(733.,494.))/vec2(455.,422.);
  if(pose.z>.5&&min(pos.x,pos.y)>0.&&max(pos.x,pos.y)<1.){
    vec4 shape=texture(mouth,pos);
    vec2 lipEdge=min(pos,1.-pos)*vec2(455.,422.);
    c=mix(c,shape.rgb,shape.a*smoothstep(4.,25.,min(lipEdge.x,lipEdge.y)));
  }
  vec2 e=(p-vec2(688.,259.))/vec2(528.,220.);
  vec2 edge=min(e,1.-e)*vec2(528.,220.);
  float border=min(edge.x,edge.y);
  if(border>0.&&pose.x+pose.y+pose.w>.002){
    float k=pose.x*3.;
    float a=min(2.,floor(k));
    vec3 neutral=tile(e,0.);
    vec3 iris=mix(tile(e,a),tile(e,a+1.),k-a);
    iris+=((tile(e,4.)-neutral)*pose.y+(tile(e,5.)-neutral)*pose.w)*pow(max(0.,1.-pose.x),3.);
    c+=smoothstep(0.,17.,border)*(iris-neutral);
  }
  float cover=texture(cutout,uv).r;
  if(cover<.999)c=mix(hearth(backUV),c,cover);
  pixel=vec4(c,1.);
}`;

async function surface(){
  const gl=stage.getContext('webgl2',{alpha:false,depth:false,antialias:false,preserveDrawingBuffer:false});
  if(!gl)return null;
  const image=async name=>{
    const img=new Image();img.src=asset(name);await img.decode();return img;
  };
  // Match the coverage to the actual costume in this edition of the portrait.
  const matte=new URL('matte.png',room.currentSrc||room.src);
  const [grid,wall,alpha,eyes]=await Promise.all([
    fetch(asset('movement.bin')).then(r=>r.arrayBuffer()),image('hearth.webp'),image(matte),image('eyes.webp'),room.decode()
  ]);
  if(grid.byteLength!==NX*NY*28||room.naturalWidth!==1920||eyes.width!==3168||eyes.height!==220)throw Error('Missing portrait');
  const programs=gl.createProgram();
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,src);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(programs,shader);gl.deleteShader(shader);
  }
  gl.linkProgram(programs);
  if(!gl.getProgramParameter(programs,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(programs));
  gl.useProgram(programs);
  const uniform=name=>gl.getUniformLocation(programs,name);
  const head=uniform('head'),body=uniform('body'),pose=uniform('pose'),seconds=uniform('seconds');
  const coords=new Uint16Array(NX*NY*2),idx=new Uint16Array((NX-1)*(NY-1)*6);
  for(let v=0,j=0;v<NX*NY;v++){
    const x=v%NX,y=Math.floor(v/NX);
    coords[2*v]=x*8;coords[2*v+1]=y*8;
    if(x+1<NX&&y+1<NY){idx.set([v,v+NX,v+1,v+1,v+NX,v+NX+1],j);j+=6}
  }
  function buffer(target,data){
    gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,data,gl.STATIC_DRAW);
  }
  buffer(gl.ARRAY_BUFFER,coords);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.UNSIGNED_SHORT,false,0,0);
  buffer(gl.ARRAY_BUFFER,new Int16Array(grid));
  for(let j=0;j<7;j++){
    gl.enableVertexAttribArray(j+1);gl.vertexAttribPointer(j+1,2,gl.SHORT,false,28,j*4);
  }
  buffer(gl.ELEMENT_ARRAY_BUFFER,idx);
  const texture=(target)=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,target);
  const textures=[['coat',room],['wall',wall],['cutout',alpha],['eyes',eyes],['mouth',null]];
  textures.forEach(([key,img],i)=>{
    gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.uniform1i(uniform(key),i);
    for(const n of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,n,gl.CLAMP_TO_EDGE);
    for(const n of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,n,gl.LINEAR);
    if(img)texture(img);
    else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  });
  let dirty=true;
  new ResizeObserver(()=>{dirty=true}).observe(room);
  return (weights,lookTowardFire,elapsed)=>{
    if(gl.isContextLost())return false;
    if(dirty){
      const width=Math.max(768,Math.min(1920,room.getBoundingClientRect().width*Math.min(2,devicePixelRatio)));
      stage.width=Math.round(width/16)*16;stage.height=stage.width*9/16;
      gl.viewport(0,0,stage.width,stage.height);
      dirty=false;
    }
    const active=!lips.hidden&&lips.width===455;
    if(active)texture(lips);
    gl.uniform1f(seconds,elapsed);
    gl.uniform4f(head,weights[0],weights[1],weights[2],weights[3]);
    gl.uniform3f(body,weights[4],weights[5],weights[6]);
    gl.uniform4f(pose,weights[7],weights[8],+active,lookTowardFire);
    gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
    return true;
  };
}

let render,load,frame=0,last=0,origin=0,phase='',since=0,voice=0,failed=false;
const weight=new Float32Array(9);
const enabled=()=>document.body.dataset.visitState==='ended'&&!room.hidden&&!document.hidden&&!reduced.matches&&!failed;
function pause(){
  cancelAnimationFrame(frame);frame=0;stage.hidden=true;
  last=0;origin=0;weight.fill(0);phase='';voice=0;
}
function next(now){
  if(!enabled())return pause();
  if(!origin)origin=now;
  if(now-last>=32){
    const dt=Math.min(.08,(now-last)*.001);last=now;
    const state=controls.dataset.phase||'idle';
    if(state!==phase){phase=state;since=now}
    const level=lips.hidden?0:currentVowel(lips);
    voice+=(level-voice)*(1-Math.exp(-dt*(level>voice?12:6.8)));
    const p=listeningPose((now-origin)/1000,state,(now-since)/1000,voice);
    for(let i=0;i<9;i++){
      // A blink must finish on time even when a voice turn switches state.
      const speed=i===7?1:1-Math.exp(-dt*(i===2?11:i===8?13:5.7));
      weight[i]+=(p[i]-weight[i])*speed;
    }
    const cycle=(now-origin)/1000%26.19;
    const glance=state==='idle'?.41*Math.exp(-(((cycle-13.646)/.298)**2)):0;
    try{stage.hidden=!render(weight,glance,(now-origin)/1000)}catch{failed=true;return pause()}
  }
  frame=requestAnimationFrame(next);
}
function sync(){
  if(!enabled())return pause();
  if(render){if(!frame)frame=requestAnimationFrame(next);return}
  if(!room.complete||!room.naturalWidth||load)return;
  load=surface().then(draw=>{
    if(!draw){failed=true;return}
    render=draw;sync();
  }).catch(()=>{failed=true;pause()});
}
const visits=new MutationObserver(sync);
visits.observe(document.body,{attributes:true,attributeFilter:['data-visit-state']});
visits.observe(room,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',sync);
room.addEventListener('load',sync);
window.addEventListener('pagehide',pause);
window.addEventListener('pageshow',sync);
reduced.addEventListener('change',sync);
stage.addEventListener('webglcontextlost',e=>{e.preventDefault();pause()});
stage.addEventListener('webglcontextrestored',()=>{failed=false;render=load=null;sync()});
sync();
