// Follow the visible boot glints, rotating mid-walk. No keyboard or hidden control shortcuts.
const assert=require('node:assert/strict');
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const path=require('node:path');
const [url='http://127.0.0.1:34817/',tag='turn']=process.argv.slice(2);
const stops=['entry','fence','square','sled','sidewall','porch','door'];
const dims=[[768,1024],[1024,768],[390,844],[844,390],[320,568],[1366,768],[768,1024]];
(async()=>{
  const b=await pw.chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try{
    const page=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:768,height:1024}});
    const state=s=>page.waitForFunction(s=>document.body.dataset.roadState===s,s,{timeout:38000});
    const snap=s=>page.screenshot({path:path.join(process.env.QA_OUT||require('node:os').tmpdir(),tag+'-'+s+'.jpg'),quality:92});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,400))});
    page.on('request',r=>{if(r.url().includes('workers.dev'))errors.push('unexpected voice request')});
    await page.goto(url,{waitUntil:'domcontentloaded',timeout:55000});
    for(let i=0;i<6;i++){
      await state(stops[i]);
      await page.waitForTimeout(300);
      const p=await page.evaluate(()=>{
        const glints=Array.from(document.querySelectorAll('.boot-glint:not([hidden])'),n=>[parseFloat(n.style.left),parseFloat(n.style.top)]);
        const visible=glints.filter(([x,y])=>x>12&&y>12&&x<innerWidth-12&&y<innerHeight-12);
        return {points:visible,controls:visible.map(([x,y])=>document.elementFromPoint(x,y)?.id)};
      });
      console.log(stops[i],p.controls);
      assert(p.points.length>=1);
      assert(p.controls.every(id=>id==='footprints'),stops[i]+' sparkle is outside the hit area');
      if(i===1||i===4)await page.locator('#trail-wish').tap();
      const [x,y]=p.points[i%2?p.points.length-1:0];
      await page.touchscreen.tap(x,y);await state('walking');
      await page.touchscreen.tap(x,y);
      await page.waitForTimeout(1000);
      const [width,height]=dims[i+1];
      await page.setViewportSize({width,height});
      await page.waitForTimeout(960);await snap('walk-'+i);
    }
    await state('door');
    assert.equal(await page.locator('#sky-lights').getAttribute('data-lit'),'6');
    await snap('door');
    await page.locator('#knock').tap();
    await page.waitForFunction(()=>document.body.dataset.visitState==='playing');
    await page.waitForTimeout(950);await snap('opening');
    await page.waitForFunction(()=>document.querySelector('#visit').currentTime>5);
    await snap('hello');
    assert(!await page.locator('#trail-wish').isVisible());
    assert.deepEqual(errors,[]);
    console.log('PASS: taps on projected boot impressions and six changes of orientation');
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
