// Run on an unmodified page. Video telemetry, DOM mutation counts and presentation
// callbacks are independent signals. The player clock, media URL and rate stay native.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [url,label='cadence',compare]=process.argv.slice(2);
(async()=>{
 const br=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await br.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[];
  p.on('request',r=>{if(r.url().includes('workers.dev'))errors.push(r.url())});
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:85000});
  for(const s of ['entry','fence','square','sled','sidewall','porch','door']){
   await p.waitForFunction(s=>document.body.dataset.roadState===s,s,{timeout:80000});
   if(s!=='door')await p.locator('#footprints').tap();
  }
  if(process.env.QA_CPU_RATE){
    const cdp=await p.context().newCDPSession(p);
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:Number(process.env.QA_CPU_RATE)});
  }
  await p.evaluate(()=>{
    const v=document.getElementById('visit'),scene=document.getElementById('scene-frame');
    const audit=window.cadence={ticks:[],frames:[],styleWrites:0,localWrites:0,stylesAfter:0,bodyWrites:0,wait:[],samples:[]};
    const cue=[0,1.85,2.65,3.35,4.95,6.6,8.06,10.5,12];
    let running=false;
    const observe=new MutationObserver(items=>{
       for(const it of items)if(it.target===scene){
          if(v.currentTime<2.65)audit.styleWrites++;else audit.stylesAfter++;
       }else if(it.target===document.body)audit.bodyWrites++;else audit.localWrites++;
    });
    observe.observe(scene,{attributes:true,attributeFilter:['style']});
    for(const layer of [v,document.getElementById('road-canvas')])observe.observe(layer,{attributes:true,attributeFilter:['style']});
    observe.observe(document.body,{attributes:true,attributeFilter:['data-entry-lens','data-by-hearth']});
    function vsync(t){ if(running){audit.ticks.push(t);requestAnimationFrame(vsync)} }
    function show(_,m){
      audit.frames.push([m.mediaTime,m.presentedFrames,m.expectedDisplayTime]);
      if(m.mediaTime<12.1)v.requestVideoFrameCallback(show);
    }
    function sample(){
       if(!cue.length||v.currentTime<cue[0])return;
       const q=v.getVideoPlaybackQuality();
       audit.samples.push({at:cue.shift(),time:v.currentTime,frames:q.totalVideoFrames,dropped:q.droppedVideoFrames});
       if(!cue.length)running=false;
    }
    v.addEventListener('playing',()=>{running=true;sample(); requestAnimationFrame(vsync)},{once:true});
    v.requestVideoFrameCallback(show);
    v.addEventListener('timeupdate',sample);
    v.addEventListener('waiting',()=>audit.wait.push(v.currentTime));
  });
  await p.locator('#knock').tap();
  await p.waitForFunction(()=>window.cadence.samples.length===9,undefined,{timeout:55000,polling:300});
  const raw=await p.evaluate(()=>{
   const v=document.getElementById('visit');
   return {...window.cadence,uri:v.currentSrc,rate:v.playbackRate,pixels:[v.videoWidth,v.videoHeight],
     entry:document.body.hasAttribute('data-entry-lens'),state:document.body.dataset.visitState,
     caption:document.querySelector('#santa-subtitle').textContent};
  });
  const dir=process.env.QA_OUT||require('node:os').tmpdir();
  fs.writeFileSync(path.join(dir,label+'.json'),JSON.stringify({raw,errors}));
  const {ticks,frames}=raw;
  const line=frames.filter(([t])=>t>=3.2&&t<8.8);
  const gaps=line.slice(1).map(([t],i)=>Math.round(30*(t-line[i][0]))-1);
  const summary={styleWrites:raw.styleWrites,localWrites:raw.localWrites,bodyWrites:raw.bodyWrites,cssAfter:raw.stylesAfter,
   hz:1000*(ticks.length-1)/(ticks.at(-1)-ticks[0]),callbacks:frames.length,gesture:line.length,
   gestureGaps:gaps.reduce((a,b)=>a+Math.max(0,b),0),last:raw.samples.at(-1),wait:raw.wait};
  console.log(label,JSON.stringify(summary));
  assert.deepEqual(errors,[]);
  assert.deepEqual(raw.pixels,[1920,1080]);
  assert.equal(raw.rate,1);
  assert.equal(raw.state,'playing');
  assert(!raw.entry&&raw.caption);
  if(compare!=='reference'){
    assert(raw.styleWrites<140&&raw.styleWrites+raw.localWrites<300,'too many doorway style changes');
    assert(raw.bodyWrites<10,'repeated body attribute changes');
    assert(raw.uri.includes('/v29-winterglove/visit.mp4'));
  }
 }finally{await br.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
