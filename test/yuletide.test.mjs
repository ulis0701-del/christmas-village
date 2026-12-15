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
  assert.equal(room.href,track.href,'the film and the waiting portrait must share the wardrobe');
  const prior=await json('assets/v19-lumiere/timing.json');
  for(const field of ['captions','replayStartSec','frameCount','fps','durationSec']){
    assert.deepEqual(timing[field],prior[field]);
  }
  for (const name of ['room.webp','matte.png',timing.video]) assert((await stat(new URL(name,room))).size>1000);
  assert.deepEqual(await readFile(new URL('frame.json',room)),await readFile(new URL('assets/v15-santa/frame.json',docs)));
  // The mouth must retain the framing contract while using the new beard.
  const poses=await readFile(new URL('poses.webp',room));
  assert.equal(createHash('sha256').update(poses).digest('hex'),'da0648b79829b36b50e319402a44660ef8c253eb305fbf9cbbc3e2410f43de40');
  const meta=await json('assets/'+media+'/frame.json');
  assert.deepEqual(meta,{stage:[1920,1080],rect:[733,494,455,422]});
  assert.equal((await stat(new URL('movement.bin',room))).size,241*136*28);
  assert(page.includes('assets/'+media+'/presence.js?'));
  const live=await text('assets/'+media+'/presence.js');
  assert(live.includes('688.,259.') && live.includes('528.,220.'));
  assert(live.includes("asset('movement.bin')"));
});
test('Holly reuses the verified Nocturne scenery, clean HTML rollback, and six batches of roadside ornaments and an independent door leaf',async()=>{
  const page=await text('index.html'),fallback=await text('santa-v26.html');
  assert(page.includes('v26-nocturne/renderer.js?'));
  assert(fallback.includes('data-visit-media="v26-nocturne"'));
  assert(!fallback.includes('v27-holly'));
  const glb=await readFile(new URL('assets/v26-nocturne/winter.glb',docs));
  assert.equal(glb.toString('ascii',0,4),'glTF');
  assert.equal(glb.readUInt32LE(8),glb.length);
  const gltf=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)));
  assert.deepEqual(gltf.nodes.map(n=>n.name),['Path1','Path2','Path3','Path4','Path5','Path6','Woodwork','Knocker']);
  for(const mesh of gltf.meshes){
    const primitive=mesh.primitives[0];
    for(const attr of ['POSITION','NORMAL','COLOR_0','TEXCOORD_0'])assert(attr in primitive.attributes);
    assert(gltf.accessors[primitive.indices].count>5000);
  }
  const png=await readFile(new URL('assets/v26-nocturne/shade.png',docs));
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1152,816]);
});