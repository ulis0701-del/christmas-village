import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';

const docs = new URL('../docs/',import.meta.url);
const text = file => readFile(new URL(file,docs),'utf8');
const json = async file => JSON.parse(await text(file));
test('after the film the same costume and a registered mouth are ready for conversation',async()=>{
  const page=await text('index.html');
  const media=page.match(/data-visit-media="([^"]+)"/)[1];
  const portrait=page.match(/data-visit-portrait="([^"]+)"/)[1];
  const timing=await json('assets/'+media+'/timing.json');
  const track=new URL('assets/'+media+'/',docs);
  const room=new URL('assets/'+portrait+'/',docs);
  assert.equal(new URL(timing.poster,track).href,new URL('room.webp',room).href);
  assert.equal(portrait,'v28-stardust','reuse the identical final frame and speech atlas');
  const prior=await json('assets/v19-lumiere/timing.json');
  for(const field of ['captions','replayStartSec','frameCount','fps','durationSec']){
    assert.deepEqual(timing[field],prior[field]);
  }
  for (const name of [timing.video,'light.mp4']) assert((await stat(new URL(name,track))).size>1000);
  for (const name of ['room.webp','matte.png']) assert((await stat(new URL(name,room))).size>1000);
  assert.deepEqual(await readFile(new URL('frame.json',room)),await readFile(new URL('assets/v15-santa/frame.json',docs)));
  // The mouth must retain the framing contract while using the new beard.
  const poses=await readFile(new URL('poses.webp',room));
  assert.equal(createHash('sha256').update(poses).digest('hex'),'f678f9fde1b86cb2b6f97b47b0ac025a172efa36ae625f1f56821925e0cefdab');
  const meta=await json('assets/'+portrait+'/frame.json');
  assert.deepEqual(meta,{stage:[1920,1080],rect:[733,494,455,422]});
  assert.equal((await stat(new URL('movement.bin',room))).size,241*136*28);
  assert(page.includes('assets/'+portrait+'/presence.js?'));
  const live=await text('assets/'+portrait+'/presence.js');
  assert(live.includes('688.,259.') && live.includes('528.,220.'));
  assert(live.includes("asset('movement.bin')"));
});
test('Stardust has a clean Holly rollback, a light atlas, six batches of roadside ornaments and an independent door leaf',async()=>{
  const page=await text('santa-v28.html'),fallback=await text('santa-v27.html');
  assert(page.includes('v28-stardust/renderer.js?'));
  assert(page.includes('data-visit-media="v28-stardust"'));
  assert(fallback.includes('assets/v26-nocturne/renderer.js?'));
  assert(fallback.includes('data-visit-media="v27-holly"'));
  assert(!fallback.includes('v28-stardust'));
  const glb=await readFile(new URL('assets/v28-stardust/winter.glb',docs));
  assert.equal(glb.toString('ascii',0,4),'glTF');
  assert.equal(glb.readUInt32LE(8),glb.length);
  const gltf=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)));
  assert.deepEqual(gltf.nodes.map(n=>n.name),['Path1','Path2','Path3','Path4','Path5','Path6','Woodwork','Knocker']);
  for(const mesh of gltf.meshes){
    const primitive=mesh.primitives[0];
    for(const attr of ['POSITION','NORMAL','COLOR_0','TEXCOORD_0'])assert(attr in primitive.attributes);
    assert(gltf.accessors[primitive.indices].count>5000);
  }
  const png=await readFile(new URL('assets/v28-stardust/shade.png',docs));
  assert.equal(png.readUInt8(25),6,'RGBA includes the paper lantern pools');
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1152,816]);
});
test('Winterglove keeps the full Stardust rollback and one shared portrait',async()=>{
  const page=await text('santa-v29.html'),rollback=await text('santa-v28.html');
  assert(page.includes('v29-winterglove/renderer.js?'));
  assert(page.includes('data-visit-compact data-visit-media="v29-winterglove"'));
  assert(!rollback.includes('v29-winterglove'));
  const current=await json('assets/v29-winterglove/timing.json');
  const old=await json('assets/v28-stardust/timing.json');
  assert.deepEqual({...current,poster:old.poster},old);
  const [high,light,previous]=await Promise.all(['v29-winterglove/visit','v29-winterglove/light','v28-stardust/visit']
    .map(async file=>(await stat(new URL('assets/'+file+'.mp4',docs))).size));
  assert(high<previous*.74,'high resolution file budget');
  assert(light<previous*.29,'slow connection file budget');
});

test('Snowbell keeps the V29 restoration page and the voice and replay cues',async()=>{
  const page=await text('santa-v30.html'), prior=await text('santa-v29.html');
  assert.equal(page,prior.replace('v29-winterglove/renderer.js?v=2','v30-snowbell/renderer.js?v=1')
    .replace('data-visit-media="v29-winterglove"','data-visit-media="v30-snowbell"'));
  assert.deepEqual(await json('assets/v30-snowbell/timing.json'),await json('assets/v29-winterglove/timing.json'));
  for (const file of ['visit.mp4','light.mp4']){
    const [fresh,old]=await Promise.all(['v30-snowbell','v29-winterglove'].map(async v=>
      (await stat(new URL('assets/'+v+'/'+file,docs))).size));
    assert(fresh<old*(file==='light.mp4'?.99:1.02));
  }
});

test('Evergreen retains the complete Snowbell entrance and uses the same dialogue and portrait', async()=>{
  const [page,prior]=await Promise.all(['santa-v31.html','santa-v30.html'].map(text));
  assert.equal(page,prior.replaceAll('v30-snowbell','v31-evergreen'));
  const [now,old]=await Promise.all(['v31-evergreen','v30-snowbell'].map(v=>json('assets/'+v+'/timing.json')));
  assert.deepEqual(now,old);
  for (const [file,budget] of [['visit.mp4',28_100_000],['light.mp4',9_900_000]]) {
    const movie=await readFile(new URL('assets/v31-evergreen/'+file,docs));
    assert(movie.length<budget && movie.length>8_000_000);
    assert(movie.indexOf('moov')>0 && movie.indexOf('moov')<movie.indexOf('mdat'));
  }
});

test('Juniper keeps the V31 page, voice cues and replay point with a smaller first plateau',async()=>{
  const [page,prior]=await Promise.all(['index.html','santa-v31.html'].map(text));
  assert.equal(page,prior.replaceAll('v31-evergreen','v32-juniper')
    .replace('v28-stardust/threshold.js?v=2','v32-juniper/threshold.js?v=1'));
  const versions=['v32-juniper','v31-evergreen'];
  const [now,old]=await Promise.all(versions.map(v=>json('assets/'+v+'/timing.json')));
  assert.deepEqual(now,old);
  for(const file of ['light.mp4','visit.mp4']){
    const [fresh,before]=await Promise.all(versions.map(v=>readFile(new URL('assets/'+v+'/'+file,docs))));
    assert(fresh.length>8_000_000);
    assert(fresh.indexOf('moov')>0 && fresh.indexOf('moov')<fresh.indexOf('mdat'));
    assert(fresh.length<before.length*(file==='light.mp4'?.995:1.02));
  }
});
