// Capture the same instants at the original and current URLs. No chat permission.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const path=require('node:path'),assert=require('node:assert/strict');
const [origin='http://127.0.0.1:34832/',version='new']=process.argv.slice(2);
const folder=process.env.QA_OUT||require('node:os').tmpdir();
const old=version==='old';
const table=require('../docs/assets/v29-winterglove/timing.json');
const sequence=[
  ['gather',3.745],['raise',4.275],['offer',4.81],['fingers',5.61],['turn',6.043],['open',6.875],
  ['settle',7.47],['soften',8.745],['rest',9.88],['ear',17.81],['clap',36.31],['gift',69.345],
];
(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try{
    const p=await browser.newPage({viewport:{width:1366,height:768},hasTouch:true});
    const errors=[];
    p.on('request',r=>{if(r.url().includes('workers.dev'))errors.push('unexpected chat load')});
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
    await p.goto(new URL(old?'santa-v28.html':'./',origin).href,{waitUntil:'domcontentloaded',timeout:90000});
    for(const s of ['entry','fence','square','sled','sidewall','porch','door']){
      await p.waitForFunction(s=>document.body.dataset.roadState===s,s,{timeout:80000});
      if(s!=='door')await p.locator('#footprints').tap();
    }
    await p.locator('#knock').tap();
    await p.waitForFunction(()=>document.body.hasAttribute('data-closeup')&&document.querySelector('#visit').currentTime>5,null,{timeout:50000});
    const video=p.locator('#visit');
    const media=await video.evaluate(v=>{v.pause();return v.currentSrc});
    assert(media.includes(old?'v28-stardust/visit':'v29-winterglove/visit'),media);
    for(const [width,height] of [[1366,768],[390,844],...old?[]:[[320,568],[768,1024],[844,390],[568,320],[1024,768],[375,667]]]){
      await p.setViewportSize({width,height});
      // Let the playback watchdog observe real forward progress between sets.
      // A many-second artificial pause is treated as a stalled stream.
      await video.evaluate(async v=>{v.playbackRate=.6;await v.play()});
      await p.waitForTimeout(920);
      await video.evaluate(v=>v.pause());
      const beats=width===390||width===1366?sequence:[['raise',4.275],['offer',4.81],['fingers',5.61],['turn',6.043],['settle',7.47],['ear',17.81]];
      for(const [label,at] of beats){
        const caption=table.captions.find(c=>c.startSec<=at&&at<c.endSec).text;
        await video.evaluate((v,t)=>v.currentTime=t,at);
        await p.waitForFunction(([t,caption])=>{
          const v=document.getElementById('visit'),el=document.getElementById('santa-subtitle');
          return document.body.dataset.visitState==='playing'&&!el.hidden&&!v.seeking&&v.readyState>=2&&Math.abs(v.currentTime-t)<.01&&el.textContent===caption;
        },[at,caption],{timeout:25000});
        await p.waitForTimeout(105);
        const xy=await p.evaluate(()=>{
          const c=document.getElementById('santa-subtitle').getBoundingClientRect();
          const v=document.getElementById('visit').getBoundingClientRect();
          return [c.left,c.top,c.right,c.bottom,v.bottom,c.height];
        });
        assert(xy[0]>=-1&&xy[2]<=width+1&&xy[1]>0&&xy[3]<=height&&xy[5]>0,width+' '+label+' '+xy);
        if(!old)assert(xy[1]>=xy[4]-.5,width+' caption covers hands '+xy);
        await p.screenshot({path:path.join(folder,version+'-'+width+'-'+label+'.jpg'),quality:95});
      }
      console.log('PASS',version,width,height,beats.length,'poses');
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
