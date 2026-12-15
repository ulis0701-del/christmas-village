// Walk the actual six stops, including each optional surprise. No mic or chat.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const path=require('node:path');
const [tag='road',url='http://127.0.0.1:34845/',mode='desktop']=process.argv.slice(2);
const phone=mode.includes('phone'),old=mode.includes('old');
const out=process.env.QA_OUT||require('node:os').tmpdir();
(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try{
    const p=await browser.newPage({viewport:phone?{width:390,height:844}:{width:1366,height:768},isMobile:phone,hasTouch:true});
    const failures=[],assets=new Set();
    p.on('pageerror',e=>failures.push(e.message));
    p.on('console',m=>{if(m.type()==='error'||/decorations unavailable|GL_INVALID|WebGL: INVALID/.test(m.text()))failures.push(m.text().slice(0,384))});
    p.on('response',r=>{if(r.status()>=400 || r.url().includes('workers.dev'))failures.push(r.url());assets.add(new URL(r.url()).pathname.split('/').pop())});
    const snap=s=>p.screenshot({path:path.join(out,tag+'-'+s+'.jpg'),quality:95});
    await p.goto(new URL(old?'santa-v28.html':'./',url).href,{waitUntil:'domcontentloaded',timeout:90000});
    const itinerary=['entry','fence','square','sled','sidewall','porch','door'];
    const props=['snowman','present','letter','bunny','robin','tree'];
    for(const [i,s] of itinerary.entries()){
      await p.waitForFunction(s=>document.body.dataset.roadState===s,s,{timeout:90000});
      await p.waitForTimeout(i===6?1850:350);
      await snap(s);
      console.log(tag,s,failures.slice(0,1));
      if(s==='door')break;
      const prop=p.locator('#trail-wish');
      assert.equal(await prop.getAttribute('data-sight'),props[i]);
      await prop.tap({timeout:8000});
      await p.waitForFunction(i=>Number(document.querySelector('#sky-lights').dataset.lit)===i+1,i,{timeout:8000});
      await p.waitForTimeout(590);
      if(i===1||i===3||i===5)await snap(props[i]);
      await p.locator('#footprints').tap();
    }
    assert.deepEqual(failures,[]);
    if(!old)for(const f of ['renderer.js','winter.glb','shade.png','village.glb','keepsakes.glb'])assert(assets.has(f),f);
    const state=()=>p.evaluate(()=>{const v=document.querySelector('#visit');return [document.body.dataset.visitState,v.readyState,v.currentTime,v.currentSrc,v.error?.message,v.paused,document.querySelector('#knock').hidden]});
    console.log('knock ready',await state());
    await p.locator('#knock').tap();
    const video=p.locator('#visit');
    try{
      await p.waitForFunction(()=>document.querySelector('#visit').currentTime>.77,null,{timeout:15000});
    }catch(e){
      console.error('entry failed',await state(),failures);
      await snap('stuck');
      throw e;
    }
    assert((await video.evaluate(v=>v.currentSrc)).includes(old?'/v28-stardust/visit.mp4':'/v29-winterglove/visit.mp4'));
    for(const [t,caption] of [[.937,'ajar'],[1.225,'swing'],[1.58,'opening'],[2.46,'raise'],[2.67,'unfurl'],[2.91,'wave'],[3.102,'palm'],[4.228,'gather'],[4.533,'settle'],[4.922,'roll'],[5.613,'welcome'],[6.98,'eyes'],[7.36,'offer'],[16.012,'closed'],[9.8,'smile']]){
      await video.evaluate((v,at)=>{v.pause();v.currentTime=at},t);
      await p.waitForFunction(t=>{const v=document.querySelector('#visit');return !v.seeking&&Math.abs(v.currentTime-t)<.03&&v.readyState>=2},t,{timeout:18000});
      await p.waitForTimeout(172);
      await snap(caption);
      if(['opening','gather','roll','eyes'].includes(caption)){await video.evaluate(v=>v.play());await p.waitForTimeout(210)}
    }
    await video.evaluate(async v=>{v.currentTime=v.duration-1.21;await v.play()});
    await p.waitForFunction(()=>document.body.dataset.visitState==='ended'&&!document.querySelector('#santa-presence').hidden,null,{timeout:24000});
    await snap('end');
    if(!old)for(const f of ['eyes.webp','matte.png','hearth.webp','movement.bin'])assert(assets.has(f),f);
    assert.deepEqual(failures,[]);
    console.log('Six stars, door, wave, greeting, breathing portrait OK');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
