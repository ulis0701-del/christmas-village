// QA_OUT and PLAYWRIGHT_MODULE are optional. Run against a static preview or Pages.
const pw = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const [tag = 'stars', url = 'http://127.0.0.1:34817/', profile = 'desktop'] = process.argv.slice(2);
const phone = profile.includes('phone'), reduced = profile.includes('reduce');
const states = ['entry','fence','square','sled','sidewall','porch','door'];
const objects = ['snowman','present','letter','bunny','robin','tree'];
async function main(){
  const b = process.env.QA_ENGINE === 'webkit' ? await pw.webkit.launch() :
    await pw.chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const sizes = {desktop:[1366,768],tablet:[768,1024],phone:[390,844],compact:[568,320]};
    const [width,height]=sizes[profile.split('-')[0]];
    const p = await b.newPage({viewport:{width,height},hasTouch:true,isMobile:phone,
      reducedMotion:reduced?'reduce':'no-preference'});
    const errors = [];
    p.on('console', m=>{if(m.type()==='error'||m.type()==='warning'&&m.text().includes('Shader')) errors.push(m.text().slice(0,500));});
    p.on('pageerror',e=>errors.push(e.message));
    p.on('request',r=>{if(r.url().includes('workers.dev'))errors.push('unexpected voice request')});
    const snap = s=>p.screenshot({path:path.join(process.env.QA_OUT||require('node:os').tmpdir(),tag+'-'+s+'.jpg'), quality:93});
    const state = s=>p.waitForFunction(s=>document.body.dataset.roadState===s,s,{timeout:57000});
    const toy=p.locator('#trail-wish'), lights=p.locator('#sky-lights');
    try {
      await p.goto(url,{waitUntil:'domcontentloaded',timeout:65000});
      for(let i=0;i<7;i++){
        const s=states[i];
        await state(s);
        await p.waitForTimeout(430);
        await snap(s);
        const frame=await p.locator('#road-canvas').evaluate(c=>{
          const rect=c.getBoundingClientRect(), style=getComputedStyle(c);
          return [Math.round(rect.height),style.clipPath,Number(style.opacity)];
        });
        assert.deepEqual(frame,[height,'none',1],'a crop or a stale mask hides the scene at '+s);
        assert.equal(await lights.count(),1,'the six-star trail is missing');
        assert.equal(await lights.getAttribute('data-lit'),String(i));
        if(i===6)break;
        assert.equal(await toy.getAttribute('data-sight'),objects[i]);
        const box=await toy.boundingBox();
        assert(box && box.width>=44 && box.height>=44 && box.x>=-1 && box.y>=-1 &&
          box.x+box.width<=width+1 && box.y+box.height<=height+1, s+' '+JSON.stringify(box));
        console.log(s, [box.x,box.y,box.width,box.height].map(Math.round));
        if(!reduced || i%2===0){
          const star=await toy.locator('i').boundingBox();
          assert(star && star.y>=0 && star.x>=0 && star.x+star.width<=width+2 && star.y+star.height<=height+2,
            'star outside the play area at '+s+': '+JSON.stringify(star));
          await p.touchscreen.tap(star.x+star.width/2,star.y+star.height/2);
          await p.waitForTimeout(430);
          await snap(s+'-play');
          assert.equal(await lights.getAttribute('data-lit'),String(i+1));
          await p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
          assert.equal(await lights.getAttribute('data-lit'),String(i+1),'repeat tap added a star');
          assert.equal(await p.locator('body').getAttribute('data-road-state'),s);
        }
        await p.locator('#footprints').tap({timeout:5000});
        await state('walking');
        assert(!await toy.isVisible());
        if(!reduced) { await p.waitForTimeout(2370); await snap(s+'-walk'); }
      }
      assert(!await toy.isVisible());
      await p.locator('#knock').tap();
      await p.waitForFunction(()=>document.body.dataset.visitState==='playing'&&document.querySelector('#visit').currentTime>5);
      await snap('hello');
      assert(!await lights.isVisible());
      await p.locator('#visit').evaluate(v=>{v.currentTime=v.duration-1});
      await p.waitForFunction(()=>document.body.dataset.visitState==='ended');
      await p.locator('#reset-road').tap();
      await state('entry');
      assert.equal(await lights.getAttribute('data-lit'),'0');
      assert.equal(await toy.getAttribute('data-sight'),'snowman');
      assert.deepEqual(errors,[]);
      console.log('PASS',tag,'six scenes, repeat taps, door, film and reset');
    } catch(e){ console.error(errors,await p.locator('body').getAttribute('data-road-state'));
      await snap('failed'); throw e; }
  } finally { await b.close(); }
}
main().catch(e=>{console.error(e);process.exitCode=1});
