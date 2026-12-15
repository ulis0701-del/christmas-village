import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const base = new URL('../docs/',import.meta.url);
const player = () => import('../docs/assets/v19-music/score.js');
test('a single accessible music control is independent of steps and the film', async () => {
  const html=await readFile(new URL('index.html',base),'utf8');
  assert.equal(html.match(/id="music-toggle"/g)?.length??0,1);
  assert.ok(/<button[^>]*id="music-toggle"[^>]*aria-pressed="false"[^>]*aria-label="背景音樂"/.test(html));
  assert.ok(html.includes('assets/v19-music/score.js'));
  const motion=html.match(/src="(assets\/[^"]+\/threshold\.js)\?/g);
  assert.deepEqual(motion,['src="assets/v25-radiance/threshold.js?']);
  assert.ok(html.includes('snow-steps.m4a'));
});
test('the door and replay lower both layers before any words', async () => {
  const {mix}=await player();
  const path=mix('exterior','entry','idle',false,false);
  const walk=mix('exterior','walking','idle',false,false);
  assert.ok(walk[0]>0&&walk[0]<path[0]&&walk[1]<path[1]);
  assert.ok(mix('exterior','door')[1]<walk[1]);
  for (const state of ['starting','playing','replay-pending','retry']){
    const v=mix(state,'door','idle');
    assert.ok(v[0]>0&&v[0]<path[0]*.42);
    assert.ok(v[1]>=0&&v[1]<=path[1]*.15);
    assert.deepEqual(v,mix('playing','door'));
  }
  const room=mix('ended','door');
  assert.ok(room[0]>mix('playing','door')[0]&&room[1]<path[1]);
});
test('no music under microphone capture, reply playback, or the consent dialog', async () => {
  const {mix}=await player();
  for (const phase of ['checking','opening','loading','recording','recognizing','waiting','speaking']){
    assert.deepEqual(mix('ended','door',phase,false,false),[0,0]);
  }
  assert.deepEqual(mix('ended','door','idle',true,false),[0,0]);
  assert.deepEqual(mix('ended','door','idle',false,true),[0,0]);
  assert.ok(mix('exterior','entry','idle')[1]>0);
});
test('compressed score can be streamed from Pages without increasing the film size', async()=>{
  const data=await readFile(new URL('assets/v19-music/sleigh.mp3',base));
  assert.ok(data.length>320000&&data.length<1500000);
});