// Keep the actual snow, lights and facade around the keyed doorway while the
// original camera enters. The WebGL layer remains at the last exterior pose.
// No second WebGL pass, canvas readback, audio trigger or network request.
const body=document.body
const film=document.querySelector('#visit')
const frame=document.querySelector('#scene-frame')
const slim=matchMedia('(max-aspect-ratio: 2/3)')
// Finish the aperture move before the replay cue at 2.433 s.
const arrival=2.4
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const mask=CSS.supports('mask-image','linear-gradient(black, transparent)')||
           CSS.supports('-webkit-mask-image','linear-gradient(black, transparent)')
let raf=0, active=false, width=0, height=0, startAspect=0

function ease(a,b,t){
  const f=Math.max(0,Math.min(1,(t-a)/(b-a)))
  return f*f*(3-2*f)
}
function size(){
  width=frame.clientWidth
  height=frame.clientHeight
  const w=Math.min(width,height*16/9)
  frame.style.setProperty('--gate-w',w+'px')
  frame.style.setProperty('--gate-h',w*9/16+'px')
}

function clearEntry(){
  if(raf) cancelAnimationFrame(raf)
  raf=0
  if(!active)return
  active=false
  body.removeAttribute('data-entry-lens')
  for(const name of ['--gate-w','--gate-h','--gate-ink','--gate-scale','--gate-cover','--gate-light','--entry-zoom','--edge-feather','--rim-light']){
    frame.style.removeProperty(name)
  }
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
function paint(){
  raf=0
  const time=film.currentTime
  if(!active||body.dataset.visitState!=='playing')return clearEntry()
  if(time>1.73)body.setAttribute('data-by-hearth','')
  if(time>=arrival||film.ended)return clearEntry()
  // Both cameras project the same central 16:9 rectangle. The remaining
  // area can contain actual snow and the roof, especially on portrait phones.
  const w=Math.min(width,height*16/9),h=w*9/16
  const entry=ease(1.21,1.58,time)
  const dissolve=reduce.matches?ease(.86,1.13,time):ease(1.29,1.89,time)
  const door=ease(.15,.65,time)
  const [scale,ox,oy]=matchCamera(reduce.matches?0:Math.min(time,1.61))
  const dx=ox*w/960,dy=oy*h/540
  const ratio=(width/height)/startAspect
  const resized=ratio<.91||ratio>1.1
  const cover=resized?0:mask?1-dissolve:1-door
  // Grow the entire projection, rather than changing the CSS video box as
  // the roof disappears. Align to the final portrait scale BEFORE release.
  const portrait=height>width*.60
  const zoom=slim.matches ? 1+.32*ease(reduce.matches?1.26:.99,2.38,time) : 1
  const softness=portrait ? .102*ease(.66,1.37,time)*(1-ease(1.63,2.32,time)) : 0
  frame.style.setProperty('--entry-zoom',String(zoom))
  frame.style.setProperty('--edge-feather',(100*softness)+'%')
  frame.style.setProperty('--rim-light',String(portrait?ease(1.8,2.37,time):0))
  frame.style.setProperty('--gate-cover',String(cover))
  frame.style.setProperty('--gate-scale','translate('+dx+'px,'+dy+'px) scale('+scale+')')
  frame.style.setProperty('--gate-light',String(ease(.52,1.84,time)))
  if(mask&&!resized){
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
    frame.style.setProperty('--gate-ink',stops('right',left,right,band)+','+stops('bottom',top,bottom,yfade)+',linear-gradient('+shade+','+shade+')')
  }
  if(!film.paused)raf=requestAnimationFrame(paint)
}
function sync(){
  const state=body.dataset.visitState
  if(state!=='playing'){
    clearEntry()
    if(state==='exterior'||state==='retry'||state==='starting')body.removeAttribute('data-by-hearth')
    if(state==='ended')body.setAttribute('data-by-hearth','')
    return
  }
  if(film.currentTime>=arrival){
    body.setAttribute('data-by-hearth','')
    return clearEntry()
  }
  if(!active){
    active=true
    body.removeAttribute('data-by-hearth')
    body.setAttribute('data-entry-lens','')
    size()
    startAspect=width/height
  }
  if(!raf)paint()
}
new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['data-visit-state']})
for(const e of ['playing','seeked','pause','ended'])film.addEventListener(e,sync)
new ResizeObserver(()=>{if(active){size();if(!raf)paint()}}).observe(frame)
sync()
