import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';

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
  for(const name of ['frame.json','poses.webp']){
    assert.deepEqual(await readFile(new URL(name,room)),await readFile(new URL('assets/v15-santa/'+name,docs)));
  }
});