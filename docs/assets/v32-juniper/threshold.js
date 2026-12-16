// Keep the actual snow, lights and facade around the keyed doorway while the
// original camera enters. The WebGL layer remains at the last exterior pose.
// No second WebGL pass, canvas readback, audio trigger or network request.
const body=document.body
const film=document.querySelector('#visit')
const frame=document.querySelector('#scene-frame')
const road=document.querySelector('#road-canvas')
const slim=matchMedia('(max-aspect-ratio: 2/3)')
// Finish the aperture move before the replay cue at 2.433 s.
const arrival=2.4
const lastEntryFrame=arrival-1/30
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const mask=CSS.supports('mask-image','linear-gradient(black, transparent)')||
           CSS.supports('-webkit-mask-image','linear-gradient(black, transparent)')
const nativeClock=typeof film.requestVideoFrameCallback==='function' &&
                  typeof film.cancelVideoFrameCallback==='function'
const applied=new Map()
let pending=null, generation=0, lastFrame=-1, waiting=false
let active=false, width=0, height=0, startAspect=0, released=false

// Only the dimensions, outer zoom, opacity and border belong to the stage.
function target(name){
  if(name==='--gate-ink'||name==='--gate-scale')return road||frame
  if(name==='--gate-light'||name==='--edge-feather'||name==='--rim')return film
  return frame
}
function put(name,value){
  if(applied.get(name)===value)return
  applied.set(name,value)
  target(name).style.setProperty(name,value)
}
function hearth(on){
  if(body.hasAttribute('data-by-hearth')===on)return
  if(on)body.setAttribute('data-by-hearth','')
  else body.removeAttribute('data-by-hearth')
}
function cancel(){
  ++generation
  if(pending===null)return
  if(nativeClock)film.cancelVideoFrameCallback(pending)
  else cancelAnimationFrame(pending)
  pending=null
}
function schedule(){
  if(pending!==null || !active || waiting || film.paused || film.seeking || document.hidden)return
  const token=generation
  function next(_,info){
    if(token!==generation)return
    pending=null
    paint(nativeClock?info.mediaTime:film.currentTime)
    schedule()
  }
  pending=nativeClock?film.requestVideoFrameCallback(next):requestAnimationFrame(next)
}

function ease(a,b,t){
  const f=Math.max(0,Math.min(1,(t-a)/(b-a)))
  return f*f*(3-2*f)
}
function size(){
  const x=frame.clientWidth,y=frame.clientHeight
  if(!(x>0&&y>0))return false
  width=x
  height=y
  const w=Math.min(width,height*16/9)
  put('--gate-w',w+'px')
  put('--gate-h',w*9/16+'px')
  return true
}

function clearEntry(){
  cancel()
  if(!active)return
  active=false
  lastFrame=-1
  body.removeAttribute('data-entry-lens')
  for(const name of applied.keys())target(name).style.removeProperty(name)
  applied.clear()
}
// Measured track of the window jamb and lantern in the wide Blender take.
// One row per two film frames from frame 26. Offsets are in a 960 x 540 gate.
const track=[
 [1,0,0],[1,0,0],[1.003,.19,.32],[1.0132,.91,1.4],[1.0344,2.28,3.65],
 [1.0698,4.53,7.3],[1.1227,7.63,12.65],[1.201,11.86,19.97],
 [1.301,15.71,29.68],[1.4448,20.33,41.72],[1.6461,25.86,57.98],
 [1.9161,30.48,76.77],[2.3123,36.67,107.62]
]
function matchCamera(t){
  const f=Math.max(0,Math.min(track.length-1,(30*t-26)/2))
  const i=Math.min(track.length-2,Math.floor(f))
  return track[i].map((a,j)=>a+(track[i+1][j]-a)*(f-i))
}
function paint(mediaTime){
  if(!active||body.dataset.visitState!=='playing')return clearEntry()
  // The entry has exactly 30 source frames/s. Use the displayed frame's PTS;
  // in older browsers visit each source frame at most once per resize.
  const i=Math.floor(mediaTime*30+.0001)
  if(i===lastFrame)return
  lastFrame=i
  const time=i/30
  hearth(time>1.73)
  if(time>=arrival||film.ended)return clearEntry()
  // Both cameras project the same central 16:9 rectangle. The remaining
  // area can contain actual snow and the roof, especially on portrait phones.
  const w=Math.min(width,height*16/9),h=w*9/16
  // On a slow connection the opening is coded for the door and Santa.
  // Keep the existing, aligned full-detail porch over the periphery until
  // the camera advances past the jamb. The video clock drives both layers.
  const compact=mask && !reduce.matches && /\/light\.mp4(?:[?#]|$)/.test(film.currentSrc||'')
  const entry=compact?ease(1.37,1.67,time):ease(1.01,1.35,time)
  const dissolve=reduce.matches?ease(.86,1.13,time):
    compact?ease(1.37,1.66,time):ease(1.09,1.62,time)
  const door=ease(.15,.65,time)
  const [scale,ox,oy]=matchCamera(reduce.matches?0:Math.min(time,1.61))
  const dx=ox*w/960,dy=oy*h/540
  const ratio=(width/height)/startAspect
  // The exterior canvas is frozen at knock time. After a change of
  // orientation stay on the matching film, even if the device turns back.
  if(ratio<.91||ratio>1.1)released=true
  const cover=released?0:mask?1-dissolve:1-door
  // Grow the entire projection, rather than changing the CSS video box as
  // the roof disappears. Align to the final portrait scale BEFORE release.
  const portrait=height>width*.60
  const zoom=slim.matches ? 1+.32*ease(reduce.matches?1.26:.99,lastEntryFrame,time) : 1
  const softness=portrait ? .048*ease(1.27,1.67,time)*(1-ease(1.63,2.32,time)) : 0
  put('--entry-zoom',String(zoom))
  // A solid video needs no intermediate mask texture before or after the fade.
  if(softness>0){
    if(applied.delete('--rim'))film.style.removeProperty('--rim')
    put('--edge-feather',(100*softness)+'%')
  }else put('--rim','none')
  put('--rim-light',String(portrait?ease(1.8,lastEntryFrame,time):0))
  put('--gate-cover',String(cover))
  put('--gate-light',String(ease(.52,1.84,time)))
  if(cover<=0)return
  put('--gate-scale','translate('+dx+'px,'+dy+'px) scale('+scale+')')
  if(mask){
    // Feather the inner edge on each jamb. The sideways camera move starts
    // after the door has swung, and only then opens out past the full image.
    const left=width/2-w*(.115+.289*entry)
    const right=width/2+w*(.116+.319*entry)
    const band=1.3+w*.004+w*.08*entry
    const top=height/2-Math.min(h*.451,(h*.50+dy)/scale)
    const bottom=height/2+Math.min(h*.354,(h*.50-dy)/scale)
    const yfade=1.+h*(.006+(portrait ? .106 : .043)*entry)
    const stops=(axis,a,b,f)=>'linear-gradient(to '+axis+', black '+(a-f)+'px, transparent '+(a+f)+'px, transparent '+(b-f)+'px, black '+(b+f)+'px)'
    const shade='rgba(0,0,0,'+(1-door)+')'
    put('--gate-ink',stops('right',left,right,band)+','+stops('bottom',top,bottom,yfade)+',linear-gradient('+shade+','+shade+')')
  }
}
// Some legacy video backends choose a fixed decode surface from the
// layout box each time playback starts. Use the film's native box
// and fit it optically, including on replay or return from background.
function fitSource(){
  if(nativeClock)return
  const scale=Math.min(frame.clientWidth/1920,frame.clientHeight/1080)
  if(scale<=0)return
  film.style.setProperty('--source-fit',String(scale))
  film.style.setProperty('--source-half',(540*scale)+'px')
  film.dataset.sourceSize=''
}
function sync(){
  cancel()
  const state=body.dataset.visitState
  if(state!=='playing'){
    clearEntry()
    if(state==='exterior'||state==='retry'||state==='starting'){
      waiting=false
      hearth(false)
    }
    if(state==='ended')hearth(true)
    return
  }
  if(film.currentTime>=arrival||film.ended){
    hearth(true)
    return clearEntry()
  }
  if(!active){
    if(!size())return
    released=false
    active=true
    body.setAttribute('data-entry-lens','')
    startAspect=width/height
  }
  paint(film.currentTime)
  schedule()
}
new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['data-visit-state']})
for(const e of ['waiting','seeking'])film.addEventListener(e,()=>{waiting=true;cancel()})
for(const e of ['playing','seeked'])film.addEventListener(e,()=>{waiting=false;sync()})
for(const e of ['pause','ended'])film.addEventListener(e,sync)
film.addEventListener('timeupdate',()=>{
  // Some WebKit builds suspend presentation callbacks while the tab is hidden.
  if(active && film.currentTime>=arrival)sync()
})
document.addEventListener('visibilitychange',()=>document.hidden?cancel():sync())
fitSource()
new ResizeObserver(()=>{
  fitSource()
  if(!active){
    if(body.dataset.visitState==='playing'&&film.currentTime<arrival)sync()
    return
  }
  if(size()){
    lastFrame=-1
    paint(film.currentTime)
  }
}).observe(frame)
sync()
