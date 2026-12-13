// Extra V15 checks. Use a real browser with a touch viewport and no microphone permission.
const pw = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const [url='http://127.0.0.1:34827/',tag='v15',mode='phone']=process.argv.slice(2);
const reduced=mode.includes('reduced');
(async()=>{
  const browser=process.env.QA_ENGINE==='webkit'
    ?await pw.webkit.launch({executablePath:process.env.WEBKIT_PATH})
    :await pw.chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:reduced?'reduce':'no-preference'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error'||m.text().includes('Shader Error'))errors.push(m.text().slice(0,360))});
    page.on('request',r=>{if(r.url().includes('workers.dev'))errors.push('early chat')});
    const state=s=>page.waitForFunction(s=>document.body.dataset.roadState===s,s,{timeout:59000});
    const shot=id=>page.screenshot({path:path.join(process.env.QA_OUT||require('node:os').tmpdir(),tag+'-'+id+'.jpg'),quality:94});
    await page.goto(url,{waitUntil:'domcontentloaded'});
    const stops=['entry','fence','square','sled','sidewall','porch','door'];
    const lights=page.locator('#sky-lights');
    for(let i=0;i<6;i++){
      await state(stops[i]);
      await page.waitForTimeout(350);
      const print=await page.locator('#footprints').boundingBox();
      assert.ok(print.width>=60&&print.height>=60);
      if(i===0){
        await page.waitForTimeout(5300);
        assert.equal(await page.locator('#trail-magic').getAttribute('data-guide'),'follow','no additional help for an idle child');
      }
      const pts=await page.evaluate(()=>Array.from(document.querySelectorAll('.boot-glint:not([hidden])'),n=>[parseFloat(n.style.left),parseFloat(n.style.top)]).filter(([x,y])=>x>=8&&y>=8&&x<innerWidth-8&&y<innerHeight-8));
      assert.ok(pts.length);
      if(i%2===0){
        await page.locator('#trail-wish').tap();
        assert.equal(await lights.getAttribute('data-lit'),String(i+1));
        await page.waitForTimeout(530);
        await shot(stops[i]+'-wish');
      }
      const [x,y]=pts[0];
      await page.touchscreen.tap(x,y);await state('walking');
      await page.touchscreen.tap(x,y);
      assert.equal(await lights.getAttribute('data-lit'),String(i+1));
      assert.equal(await page.locator('#trail-magic').getAttribute('data-guide'),null);
      if(reduced) assert.equal(await page.locator('.twinkle,.wish-flight,.snow-puff').count(),0);
      await page.waitForTimeout(550);
      if(i===0)await shot('moving');
    }
    await state('door');await page.waitForTimeout(2100);
    assert.equal(await lights.getAttribute('data-lit'),'6');
    await page.locator('#knock').tap();
    await page.waitForFunction(()=>document.body.hasAttribute('data-closeup')&&document.querySelector('#visit').currentTime>6);
    await shot('visit');
    const result=await page.evaluate(()=>{
      const v=document.querySelector('#visit').getBoundingClientRect(),sub=document.querySelector('#santa-subtitle').getBoundingClientRect();
      return [v.height/innerHeight,sub.x,sub.right,innerWidth];
    });
    assert.ok(result[0]>.43&&result[1]>=0&&result[2]<=result[3]+1,'portrait film or subtitle placement '+result);
    await page.locator('#visit').evaluate(v=>{v.currentTime=v.duration-.65});
    await page.waitForFunction(()=>document.body.dataset.visitState==='ended');
    await shot('idle');
    for(const id of ['#santa-mouth','#reset-road']){
      const el=page.locator(id);
      const ok=await el.evaluate(el=>{const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))});
      assert.ok(ok,id+' is covered');
    }
    await page.locator('#reset-road').tap();await state('entry');
    assert.equal(await lights.getAttribute('data-lit'),'0');assert.deepEqual(errors,[]);
    console.log('PASS',mode,'path hint, star/boot routes, rapid tap, portrait, mouth and reset');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
