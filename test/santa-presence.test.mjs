import test from 'node:test';
import assert from 'node:assert/strict';
import { performanceAt, listeningPose } from '../docs/assets/v15-santa/acting.js';

test('all 25 cues have a live upper body without posing over the doorway or the cut to chat',()=>{
  const pose=t=>performanceAt(t);
  for(const t of [0,3.5,105.02])assert.ok(pose(t).every(x=>x===0));
  let previous=pose(3.55),still=0,longest=0,blinks=0,closed=false;
  for(let i=107;i<3151;i++){
    const q=pose(i/30);
    assert.equal(q.length,9);
    assert.ok(q.every(x=>Number.isFinite(x)&&x>=0&&x<=1));
    if(q[7]>.89&&!closed)blinks++;
    closed=q[7]>.89;
    const changes=q.map((x,k)=>Math.abs(x-previous[k]));
    assert.ok(Math.max(...changes.slice(0,7))<.21,'mechanical jump at '+i);
    still=Math.max(...changes.slice(0,6))<.0005?still+1:0;
    longest=Math.max(still,longest);previous=q;
  }
  assert.ok(blinks>=18&&blinks<38,'unnatural blink count '+blinks);
  assert.ok(longest<28,'frozen torso for '+longest+' frames');
  assert.ok(pose(22.95)[6]>.64);
  assert.ok(pose(17.1)[4]>.44);
  assert.ok(pose(97.8)[6]>.4);
});
test('Santa leans closer when listening, settles to smile and breathes when idle',()=>{
  const sample=phase=>listeningPose(2.52,phase,1.1,.68);
  assert.ok(sample('recording')[4]>sample('idle')[4]+.24);
  assert.ok(sample('speaking')[6]>sample('recording')[6]);
  assert.ok(sample('recognizing')[2]>sample('idle')[2]);
  assert.notDeepEqual(listeningPose(5,'idle',5,0),listeningPose(8,'idle',8,0));
  for(const k of ['idle','opening','recording','recognizing','waiting','speaking']){
    for(let t=0;t<80;t+=1/23)assert.ok(listeningPose(t,k,t,.5).every(x=>Number.isFinite(x)&&x>=0&&x<=1));
  }
});

test('speech gestures follow the real vowel strength and ignore closed-lip shapes', async()=>{
  const {vowelEnergy}=await import('../docs/santa-mouth.js');
  assert.equal(vowelEnergy([0,0,0,.9]),0);
  assert.equal(vowelEnergy([.91,.4,.33,0]),1);
  const quiet=vowelEnergy([.12,.04,.13,0]);
  const loud=vowelEnergy([.46,.19,.31,0]);
  assert.ok(loud>quiet&&quiet>0);
  const a=listeningPose(7,'speaking',.63,quiet),b=listeningPose(7,'speaking',.63,loud);
  assert.ok(b[2]>a[2]&&b[6]>a[6]);
});
