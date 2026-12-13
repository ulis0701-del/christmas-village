const {chromium}=require(process.env.PLAYWRIGHT_MODULE||"playwright"), assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path")
const [ver="before",url="http://127.0.0.1:34829/",sizes="390,1366"]=process.argv.slice(2)
;(async()=>{const br=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{for(let w of sizes.split(',').map(Number)){
const p=await br.newPage({hasTouch:true,viewport:{width:w,height:w===390?844:768},isMobile:w===390})
const f=path.join(process.env.QA_OUT||require("node:os").tmpdir(),ver+'-'+w+'-')
await p.goto(url)
for(const s of ['entry','fence','square','sled','sidewall','porch','door']){
 await p.waitForFunction(k=>document.body.dataset.roadState===k,s,{timeout:82000})
 if(s!=='door')await p.locator('#footprints').tap()
}
await p.waitForTimeout(700)
await p.screenshot({path:f+'door.jpg',quality:95})
await p.evaluate(()=>{
 const v=document.querySelector('#visit'),r=document.querySelector('#road-canvas'),bb=document.body,frame=document.querySelector('#scene-frame')
 window.timing=[]
 let prior;
 const record=()=>{
  const view=k=>k.getBoundingClientRect(), rect=view(frame),t=v.currentTime
  const key=[bb.dataset.visitState,+bb.hasAttribute('data-trail-camera'),+bb.hasAttribute('data-closeup'),getComputedStyle(r).opacity,rect.x,rect.width,rect.height,view(v).width,view(r).width].map(n=>typeof n==='number'?Math.round(n*10)/10:n)
  if(prior!==String(key)||t-window.timing.at(-1)[0]>.115){window.timing.push([+t.toFixed(3),...key]);prior=String(key)}
  if(t<5.5)requestAnimationFrame(record)
 };record()
})
await p.locator('#knock').tap()
const tt=[]
for(const k of [.15,.46,.72,.92,1.23,1.6,1.96,2.4,2.8,3.2,3.43,3.6,3.86,4.16,4.6,5.3]){
 await p.waitForFunction(j=>document.querySelector('#visit').currentTime>=j,k,{timeout:35000})
 const t=await p.locator('#visit').evaluate(v=>v.currentTime)
 tt.push(+t.toFixed(2));await p.screenshot({path:f+Math.round(k*100)+'.jpg',quality:93})
}
const data=await p.evaluate(()=>window.timing)
console.log(w,tt.join(','),JSON.stringify(data.filter(([s],i,l)=>!i||l[i-1].slice(1,4).join()!=l[i].slice(1,4).join())))
fs.writeFileSync(f+'timing.json',JSON.stringify(data,null,1))
await p.close()
}}finally{await br.close()}})().catch(e=>{console.error(e);process.exitCode=1})