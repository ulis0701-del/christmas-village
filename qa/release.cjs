// Run against the public site or a static server serving docs/ with byte ranges.
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const pw = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const timing = require('../docs/assets/v31-evergreen/timing.json');
const [tag = 'qa', url = 'https://ulis0701-del.github.io/christmas-village/', mode] = process.argv.slice(2);
const full = mode === 'full';
const dir = process.env.QA_OUT || require('node:os').tmpdir();
const webkit = process.env.QA_ENGINE === 'webkit';
const phone = process.env.QA_PHONE === '1';
const compact = process.env.QA_COMPACT === '1';
const rendition = compact ? 'light' : 'visit';
// Windows WebKit exposes the scaled presentation surface after playback
// starts. Check the intrinsic resolution on loadedmetadata, then verify the
// native 1920x1080 stage fit separately on that engine.
const expectedRoom = compact && !webkit ? [1024,576,1,false,true] : [1920,1080,1,false,true];
const music = webkit ? null : require('./music.cjs');
const states = ['entry', 'fence', 'square', 'sled', 'sidewall', 'porch', 'door'];

async function go() {
  const browser = webkit ? await pw.webkit.launch({ executablePath: process.env.WEBKIT_PATH }) :
    await pw.chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try {
    const p = await browser.newPage({
      viewport: phone ? { width: 390, height: 844 } : { width: 1366, height: 768 },
      hasTouch: true, isMobile: phone,
    });
    const errors = [], requests = [], stats = [];
    // An opt-in data-saving client exercises the compact asset with the same
    // door, captions, WebKit replay seek, chat guard and portrait handover.
    if (compact) await p.addInitScript(() => Object.defineProperty(navigator, 'connection',
      { configurable: true, value: { saveData: true } }));
    await p.addInitScript(() => {
      document.addEventListener('loadedmetadata', ({target:v}) => {
        if (v.id==='visit') window.visitNative=[v.videoWidth,v.videoHeight];
      },true);
    });
    if (music) await music.probe(p);
    async function audio(label, gains, suspended = false) {
      if (!music) return;
      const sample = await music.checkMusic(p, label, gains, suspended);
      stats.push({ label, music: sample });
      return sample;
    }
    p.on('pageerror', e => errors.push(e.message));
    p.on('console', m => {
      if (/THREE\.WebGLProgram: Shader Error|WebGL: INVALID_OPERATION|Winter decorations unavailable/.test(m.text())) {
        errors.push(m.text().slice(0,480));
      }
    });
    p.on('request', r => { if (r.url().startsWith('http')) requests.push(r.url()); });
    p.on('response', r => { if (r.status() >= 400) errors.push([r.status(), r.url()]); });
    const snap = name => p.screenshot({ path: path.join(dir, tag + '-' + name + '.jpg'), quality: 90 });
    const resize = async (width, height) => {
      await p.setViewportSize({ width, height });
      await p.waitForTimeout(500);
    };
    const road = s => p.waitForFunction(s => document.body.dataset.roadState === s, s, { timeout: 170000 });
    const visit = async (s, timeout = 165000) => {
      try {
        await p.waitForFunction(s => document.body.dataset.visitState === s, s, { timeout });
      } catch (error) {
        console.log('visit interrupted', await video.evaluate(v => ({
          currentTime: v.currentTime, seeking: v.seeking, ready: v.readyState, paused: v.paused,
          feedback: document.querySelector('#visit-feedback').innerText, error: v.error?.message,
        })).catch(() => 'page unavailable'));
        throw error;
      }
    };
    const video = p.locator('#visit');
    const seekEnd = () => video.evaluate(v => { v.currentTime = v.duration - 1.3; });
    const visibleTarget = async (selector, whole = false) => {
      const box = await p.locator(selector).boundingBox();
      const { width, height } = p.viewportSize();
      assert(box, selector + ' is missing');
      const { x, y, width: w, height: h } = box;
      assert(Math.min(width, x+w) - Math.max(0, x) >= 43.9 &&
        Math.min(height, y+h) - Math.max(0, y) >= 43.9, selector + ' has insufficient visible area');
      if (whole) assert(x >= 0 && y >= 0 && x+w <= width && y+h <= height, selector + ' is clipped');
      return box;
    };
    try {
      await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 170000 });
      for (const s of states) {
        await road(s);
        await p.waitForTimeout(250);
        const frame = await p.locator('#scene-frame').boundingBox();
        assert(Math.abs(frame.x + frame.width/2 - p.viewportSize().width/2) < 2, 'off-centre camera at ' + s);
        await snap(s);
        if (music && s === 'entry') {
          await visibleTarget('#music-toggle', true);
          assert.equal(await p.evaluate(() => window.readMusic().starts), 0);
        }
        if (music && s === 'fence') {
          await audio('trail', [.265,.208]);
          await p.locator('#music-toggle').tap();
          await audio('muted', [0,0], true);
          await p.locator('#music-toggle').tap();
          await audio('resumed', [.265,.208]);
          await road('fence');
        }
        if (s === 'door') await audio('porch', [.19,.09]);
        const target = s === 'door' ? '#knock' : '#footprints';
        const box = await visibleTarget(target);
        stats.push({ s, box });
        console.log(s, box);
        if (s === 'door') break;
        await p.locator(target).tap();
        // A second tap during the walk must not skip a stop.
        const { width, height } = p.viewportSize();
        await p.touchscreen.tap(Math.max(1, Math.min(width-1, box.x+box.width/2)),
          Math.min(height-1, box.y+box.height/2));
      }
      for(const asset of ['winter.glb','shade.png','renderer.js','keepsakes.glb']){
        assert(requests.some(u=>u.includes((asset==='renderer.js'?'/v31-evergreen/':'/v28-stardust/')+asset)),asset+' did not load');
      }
      await video.evaluate(v => {
        const subtitle = document.querySelector('#santa-subtitle');
        window.audit = { cues: [], overflow: [], starts: [], waiting: [], playback: [], intervals: [] };
        const ends = [2.4, 9.1, 30, 60, 90];
        v.addEventListener('timeupdate', () => {
          if (!ends.length || v.currentTime < ends[0]) return;
          const q = v.getVideoPlaybackQuality?.();
          window.audit.intervals.push({ at: ends.shift(), time: v.currentTime,
            frames: q?.totalVideoFrames, dropped: q?.droppedVideoFrames });
        });
        new MutationObserver(() => {
          if (subtitle.hidden || window.audit.cues.at(-1) === subtitle.textContent) return;
          window.audit.cues.push(subtitle.textContent);
          const r = subtitle.getBoundingClientRect();
          if (r.left < 0 || r.right > innerWidth) window.audit.overflow.push(subtitle.textContent);
        }).observe(subtitle, { attributes: true, childList: true });
        v.addEventListener('playing', () => window.audit.starts.push(v.currentTime));
        v.addEventListener('waiting', () => window.audit.waiting.push(v.currentTime));
        for (const type of ['playing','waiting','stalled','ended']) {
          v.addEventListener(type, () => {
            const quality = v.getVideoPlaybackQuality?.();
            window.audit.playback.push({type, time: v.currentTime, frames: quality?.totalVideoFrames,
              dropped: quality?.droppedVideoFrames});
          });
        }
      });
      await p.locator('#knock').tap();
      await visit('playing');
      await p.waitForFunction(() => document.querySelector('#visit').currentTime >= 5);
      const media = await video.evaluate(v => ({ muted: v.muted, duration: v.duration, src: v.currentSrc }));
      assert(media.src.includes('v31-evergreen/'+rendition+'.mp4') && !media.muted);
      const native = await p.evaluate(() => window.visitNative);
      console.log('intrinsic',native,'playing',media.src);
      assert.deepEqual(native,compact?[1024,576]:[1920,1080]);
      const inRoom = () => video.evaluate(v => [v.videoWidth, v.videoHeight, v.playbackRate,
        document.body.hasAttribute('data-entry-lens'), document.body.hasAttribute('data-by-hearth')]);
      assert.deepEqual(await inRoom(), expectedRoom);
      assert(Math.abs(media.duration - timing.durationSec) < .08);
      await snap('hello');
      await audio('greeting', [.106,.028]);
      await resize(390, 844);
      await snap('phone');
      if (full) {
        await p.waitForFunction(() => document.querySelector('#visit').currentTime >= 57, null, {timeout: 85000});
      } else {
        await video.evaluate(v => { v.currentTime = 57; });
        await p.waitForTimeout(600);
      }
      await snap('phone-mid');
      await resize(844, 390);
      await snap('landscape');
      await resize(390, 844);
      if (!full) await seekEnd();
      await visit('ended');
      await p.waitForTimeout(1100);
      await snap('end');
      const roomMusic = await audio('fireside', [.17,.10]);
      if (full && music) assert(roomMusic.at > 72, 'a complete music loop must have played');
      const actor=p.locator('#santa-presence');
      if(!webkit){
        await actor.waitFor({state:'visible',timeout:15000});
        const still=await p.locator('#visit-room-still').evaluate(elem=>elem.currentSrc||elem.src);
        assert(still.includes('/v28-stardust/room.webp'),still);
        assert(requests.some(path=>path.includes('/v28-stardust/matte.png')), 'stale coat cutout');
        for(const asset of ['eyes.webp','movement.bin','hearth.webp']){
          assert(requests.some(u=>u.includes('/v28-stardust/'+asset)),asset+' from an older face');
        }
        const before=await actor.screenshot();
        await p.waitForTimeout(1490);
        const after=await actor.screenshot();
        assert(!before.equals(after),'static body after the last caption');
        await p.emulateMedia({reducedMotion:'reduce'});
        await actor.waitFor({state:'hidden'});
        assert(await p.locator('#visit-room-still').isVisible());
        await p.emulateMedia({reducedMotion:'no-preference'});
        await actor.waitFor({state:'visible'});
      }
      console.log('live portrait active',await actor.isVisible());
      const audit = await p.evaluate(() => window.audit);
      console.log('first playback', media, audit.cues.length, 'cues, waiting at', audit.waiting);
      console.log('First run playback events', audit.playback);
      if (full) console.log('First run sampling points', audit.intervals);
      stats.push({ media, audit });
      if (full) assert.deepEqual(audit.cues, timing.captions.map(c => c.text));
      assert.deepEqual(audit.overflow, []);
      assert(await p.locator('#santa-subtitle').isHidden());
      assert(await p.locator('#replay').isVisible(), 'replay must be directly available');
      for (const [w,h] of [[320,568],[768,1024],[844,390],[1366,768],[640,640]]) {
        await resize(w,h);
        for (const id of ['#replay','#reset-road','#adult-chat','#santa-mouth']) await visibleTarget(id, true);
        await snap('menu'+w);
        if (music) await visibleTarget('#music-toggle', true);
        if (w === 320) {
          // Observe in the same event loop as the tap. A slow layout or a
          // WebKit round trip can outlast the entire 650 ms guard.
          await p.evaluate(() => {
            const consent = document.querySelector('#voice-consent');
            const notice = document.querySelector('#voice-notice');
            const guard = window.entryGuard = {};
            document.querySelector('#santa-mouth').addEventListener('click', () => {
              guard.tap = performance.now();
            }, { capture: true, once: true });
            const watch = new MutationObserver(() => {
              if (!notice.open) return;
              guard.disabledAtOpen ??= consent.disabled;
              if (!consent.disabled) {
                guard.ms = performance.now() - guard.tap;
                watch.disconnect();
              }
            });
            watch.observe(consent, { attributeFilter: ['disabled'] });
            watch.observe(notice, { attributeFilter: ['open'] });
          });
        }
        await p.locator('#santa-mouth').tap();
        await p.locator('#voice-notice[open]').waitFor({timeout: 5000});
        await visibleTarget('#voice-consent', true);
        if (w === 320) {
          await p.locator('#voice-consent:enabled').waitFor({ timeout: 3000 });
          const guard = await p.evaluate(() => window.entryGuard);
          console.log('rapid tap guard', guard);
          assert.equal(guard.disabledAtOpen, true, 'guard against a rapid second tap');
          assert(guard.ms >= 630, 'consent enabled too early: ' + guard.ms);
          stats.push({ guard });
          await snap('notice');
          await audio('notice', [0,0], true);
        }
        await p.locator('#voice-notice button[autofocus]').tap();
        assert(await p.locator('#voice-notice').isHidden());
      }
      await p.locator('#adult-chat').tap();
      await p.keyboard.press('Escape');
      await p.locator('#voice-notice').waitFor({state:'hidden', timeout: 4000});
      for (const [w,h] of [[1366,768],[390,844],[768,1024]]) {
        await resize(w,h);
        await video.evaluate(v => {
          // Timestamp the actual visible state change. A later automation
          // round trip can include an extra second of normal playback.
          window.audit.starts = [];
          window.audit.replayVisible = null;
          const observe = new MutationObserver(() => {
            if (document.body.dataset.visitState !== 'playing') return;
            window.audit.replayVisible = v.currentTime;
            observe.disconnect();
          });
          observe.observe(document.body, {attributes:true, attributeFilter:['data-visit-state']});
        });
        await p.locator('#replay').tap();
        await visit('playing', 25000);
        assert(await actor.isHidden(),'the portrait covers the replay');
        assert.deepEqual(await inRoom(), expectedRoom);
        const cue = await p.evaluate(() => window.audit.replayVisible);
        assert(cue >= 2.3 && cue <= 3.7, 'replay must become visible at the indoor cue: ' + cue);
        console.log('visible replay position', cue);
        await p.waitForFunction(() => document.querySelector('#visit').currentTime >= 4.9);
        await audio('replay'+w,[.106,.028]);
        assert(await p.locator('#santa-subtitle').isVisible());
        if (process.env.QA_CONTINUOUS) {
          await video.evaluate(v => { v.playbackRate = 3; });
        } else {
          await seekEnd();
        }
        await visit('ended', process.env.QA_CONTINUOUS ? 135000 : 25000);
        await video.evaluate(v => { v.playbackRate = 1; });
        console.log('replay', w, await p.evaluate(() => window.audit.starts));
      }
      await p.locator('#reset-road').tap();
      await road('entry');
      await visibleTarget('#footprints');
      assert(await p.locator('#santa-mouth').isHidden());
      await audio('returned',[.265,.208]);
      if (music) assert.equal(requests.filter(x => x.includes('sleigh.mp3')).length,1);
      assert(!requests.some(url => /voice-open-zh-v1|voice-open-worker|workers\.dev|\/poses\.webp/.test(url)),
        'unexpected chat traffic without consent');
      assert.deepEqual(errors, []);
      console.log('Returned to entry. No chat requests, HTTP errors or page exceptions.');
    } finally {
      const state = await p.evaluate(() => [document.body.dataset.roadState, document.body.dataset.visitState]).catch(() => null);
      console.log('final state', state, errors);
      fs.writeFileSync(path.join(dir,tag+'.json'), JSON.stringify({stats,requests,errors},null,2));
      if (state) await snap('last');
    }
  } finally { await browser.close(); }
}
go().catch(e => { console.error(e); process.exitCode = 1; });
