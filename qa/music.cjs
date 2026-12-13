// QA probes are injected by Playwright only. Capture the real Web Audio graph,
// including its final stereo output, without connecting a microphone.
const assert = require('node:assert/strict');

async function probe(page) {
  await page.addInitScript(() => {
    const S = window.AudioBufferSourceNode?.prototype;
    if (!S) return;
    const start = S.start;
    const connect = AudioNode.prototype.connect;
    const m = window.scoreAudit = { starts: 0, params: [] };
    S.start = function(...args) {
      if (this.loop && this.buffer?.duration > 60) {
        m.starts++;
        m.source = this;
        m.start = this.context.currentTime;
      }
      return start.apply(this, args);
    };
    AudioNode.prototype.connect = function(dest,...args) {
      if (this instanceof ChannelSplitterNode && dest instanceof GainNode) {
        m.params[args[0]] = dest.gain;
      }
      if (this instanceof ChannelMergerNode && dest === this.context.destination) {
        m.output = this.context.createAnalyser();
        m.output.fftSize = 4096;
        connect.call(this,m.output);
      }
      return connect.call(this, dest,...args);
    };
    window.readMusic = () => {
      const wave = new Float32Array(4096);
      m.output?.getFloatTimeDomainData(wave);
      return { starts:m.starts, state:m.source?.context.state,
        at:m.source ? +(m.source.context.currentTime-m.start).toFixed(2) : 0,
        loop:m.source?.loopEnd-m.source?.loopStart,
        gains:m.params.map(p=>+p.value.toFixed(4)),
        rms:Math.sqrt(wave.reduce((sum,x)=>sum+x*x,0)/wave.length) };
    };
  });
}
async function checkMusic(page,label,expected,paused=false) {
  try {
    await page.waitForFunction(({expected,paused})=>{
      const r=window.readMusic?.();
      return r && r.starts===1 && r.loop===72 && (paused ? r.state==='suspended' :
        r.state==='running' && r.rms>.00005) && expected.every((v,i)=>Math.abs(v-r.gains[i])<.006);
    },{expected,paused},{timeout:12000});
  } catch (e) {
    console.error('Audio mismatch',label,await page.evaluate(()=>window.readMusic?.()));
    throw e;
  }
  const r=await page.evaluate(()=>window.readMusic());
  console.log('Music',label,JSON.stringify(r));
  return r;
}
module.exports={probe,checkMusic};

if (require.main === module) {
  const pw = require(process.env.PLAYWRIGHT_MODULE||'playwright');
  const url = process.argv[2]||'http://127.0.0.1:34831/';
  const webkit = process.argv[3]==='webkit';
  (async()=>{
    const br=webkit ? await pw.webkit.launch({executablePath:process.env.WEBKIT_PATH}) :
      await pw.chromium.launch({channel:'chrome'});
    try {
      const p=await br.newPage({hasTouch:true,isMobile:true,viewport:{width:390,height:844}});
      await probe(p);
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      let downloads=0;
      // Exercise slow/failed delivery and interrupted playback in isolation.
      await p.route('**/sleigh.mp3',async r=>{
        downloads++;
        if(downloads===1)await new Promise(resolve=>setTimeout(resolve,680));
        if(downloads===2)return r.fulfill({status:503,body:'temporarily unavailable'});
        return r.continue();
      });
      await p.route(url,route=>route.fulfill({contentType:'text/html',body:`<meta name="viewport" content="width=device-width">
        <body data-visit-state="exterior" data-road-state="entry">
        <button id="footprints">Walk</button><button id="music-toggle" hidden>Music</button>
        <div id="santa-voice-panel" data-phase="idle"></div><dialog id="voice-notice"></dialog>
        <script type="module" src="assets/v19-music/score.js?v=1"></script>`}));
      const btn=p.locator('#music-toggle');
      await p.goto(url);
      const capable=await p.evaluate(()=>!!(window.AudioContext||window.webkitAudioContext));
      if (!capable && webkit) {
        await p.locator('#footprints').tap();
        assert.equal(await btn.isHidden(),true);
        assert.deepEqual(errors,[]);
        assert.equal(downloads,0);
        console.log('SKIP Web Audio playback. This WebKit build exposes no AudioContext. Graceful fallback checked.');
        return;
      }
      await btn.waitFor({state:'visible',timeout:4500});
      assert.equal(await p.evaluate(()=>window.readMusic().starts),0);
      await p.locator('#footprints').tap();
      await btn.tap();
      await p.waitForTimeout(1800);
      assert.equal(await btn.getAttribute('aria-pressed'),'false');
      await btn.tap();
      await checkMusic(p,'after slow decode',[.265,.208]);
      for(let i=0;i<8;i++) await btn.tap();
      await checkMusic(p,'rapid taps',[.265,.208]);
      await p.evaluate(()=>{document.body.dataset.visitState='playing'});
      await checkMusic(p,'story',[.106,.028]);
      await p.evaluate(()=>{document.body.dataset.visitState='ended'});
      await checkMusic(p,'room',[.17,.1]);
      await p.evaluate(()=>document.querySelector('#voice-notice').showModal());
      await checkMusic(p,'consent',[0,0],true);
      await p.evaluate(()=>{
        const panel=document.querySelector('#santa-voice-panel');
        panel.toggleAttribute('data-chat-active',true);
        panel.dataset.phase='recording';
        document.querySelector('#voice-notice').close();
      });
      await checkMusic(p,'capture state',[0,0],true);
      await p.evaluate(()=>{document.querySelector('#santa-voice-panel').dataset.phase='speaking'});
      await checkMusic(p,'reply state',[0,0],true);
      await p.evaluate(()=>{
        const panel=document.querySelector('#santa-voice-panel');
        panel.removeAttribute('data-chat-active');
        panel.dataset.phase='idle';
      });
      await checkMusic(p,'chat closed',[.17,.1]);
      await p.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true})));
      const frozen=await checkMusic(p,'cache suspension',[],true);
      await p.waitForTimeout(240);
      assert.equal(await p.evaluate(()=>window.readMusic().at),frozen.at,'background clock advanced');
      await p.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));
      await checkMusic(p,'cache restore',[.17,.1]);
      await btn.tap();
      await checkMusic(p,'manual off',[0,0],true);
      assert.equal(downloads,1);
      await p.reload();
      await p.locator('#footprints').tap();
      await p.waitForTimeout(500);
      assert.equal(downloads,1);
      assert.equal(await btn.getAttribute('aria-pressed'),'false');
      await btn.tap();
      await p.waitForSelector('[data-music="retry"]',{timeout:7000});
      await btn.tap();
      await checkMusic(p,'offline retry',[.265,.208]);
      assert.equal(downloads,3);
      assert.deepEqual(errors,[]);
      console.log('PASS',webkit?'WebKit':'Chrome');
    }finally{await br.close()}
  })().catch(e=>{console.error(e);process.exitCode=1});
}