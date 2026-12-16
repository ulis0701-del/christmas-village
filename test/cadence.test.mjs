import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('../docs/assets/v32-juniper/threshold.js',import.meta.url),'utf8');

function fixture({native=true,reduced=false,mask=true}={}){
  const pending=new Map(),style=new Map(),attrs=new Set(),events={};
  const counts={writes:0,toggles:0};
  let id=0;
  function enqueue(fn){pending.set(++id,fn);return id}
  const cancel=key=>pending.delete(key);
  const frame={clientWidth:390,clientHeight:844,style:{
    setProperty(k,v){counts.writes++;style.set(k,v)},
    removeProperty(k){style.delete(k)}
  }};
  const body={dataset:{visitState:'playing'},
    setAttribute(k){counts.toggles++;attrs.add(k)},
    hasAttribute(k){return attrs.has(k)},
    removeAttribute(k){if(attrs.delete(k))counts.toggles++}
  };
  const film={currentTime:0,paused:false,ended:false,seeking:false,readyState:0,
    dataset:{},style:{setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]}},
    addEventListener(k,fn){events[k]=fn}
  };
  if(native)Object.assign(film,{requestVideoFrameCallback:enqueue,cancelVideoFrameCallback:cancel});
  const road={style:{setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]}}};
  const doc={body,hidden:false,querySelector:s=>s==='#visit'?film:s==='#road-canvas'?road:frame,addEventListener(k,fn){events[k]=fn}};
  const observer=k=>class{constructor(fn){events[k]=fn}observe(){}};
  vm.runInNewContext(source,{document:doc,
    matchMedia:q=>({matches:q.includes('aspect')?true:reduced}),
    CSS:{supports:()=>mask},MutationObserver:observer('state'),ResizeObserver:observer('resize'),
    requestAnimationFrame:enqueue,cancelAnimationFrame:cancel});
  const step=(t,pts=t)=>{
    film.currentTime=t;
    const jobs=Array.from(pending.values());
    pending.clear();
    for(const fn of jobs)fn(1000*t,{mediaTime:pts});
    assert.ok(pending.size<=1);
  };
  return {film,road,style,frame,body,doc,counts,events,pending,attrs,step};
}

test('door aligns to the displayed frame, ignores duplicates and finishes the zoom',()=>{
  const f=fixture();
  f.step(1.42,1.37);
  const count=f.counts.writes;
  f.step(1.46,1.37);
  assert.equal(f.counts.writes,count);
  const g=fixture();
  g.step(1.37);
  assert.deepEqual(f.style,g.style);
  f.step(1.8);
  assert.ok(f.attrs.has('data-by-hearth'));
  f.step(2.39);
  assert.equal(f.style.get('--gate-cover'),'0');
  assert.equal(f.style.get('--entry-zoom'),'1.32');
  f.step(2.4);
  assert.equal(f.style.size,0);
  assert.equal(f.pending.size,0);
  assert.deepEqual([...f.attrs],['data-by-hearth']);
});
test('legacy initial surface uses the source size without changing the camera fit',()=>{
  const f=fixture({native:false});
  f.body.dataset.visitState='exterior'; f.events.state();
  assert.equal(f.film.dataset.sourceSize,'');
  assert.equal(+f.film.style['--source-fit'],390/1920);
  f.frame.clientWidth=1920;f.frame.clientHeight=540;f.events.resize();
  assert.equal(+f.film.style['--source-fit'],.5);
  f.body.dataset.visitState='playing';f.events.state();
  f.step(.45);
  assert.equal(f.film.dataset.sourceSize,'');
  f.step(2.5);
  f.body.dataset.visitState='ended';f.events.state();
  f.frame.clientWidth=1366;f.frame.clientHeight=768;f.events.resize();
  f.body.dataset.visitState='replay-pending';f.events.state();
  f.film.currentTime=2.433;f.body.dataset.visitState='playing';f.events.state();
  assert.equal(f.film.dataset.sourceSize,'');
  assert.equal(+f.film.style['--source-fit'],768/1080);
  assert.equal(f.film.style['--source-half'],'384px');
  assert.equal(f.pending.size,0);
  const g=fixture();
  g.body.dataset.visitState='exterior';g.events.state();
  assert.equal(g.film.dataset.sourceSize,undefined);
});
for(const hz of [56.47,60,120]){
  test('fallback limits writes at '+hz+' Hz',()=>{
    const f=fixture({native:false});
    for(let i=1;i<=hz*3;i++)f.step(i/hz);
    assert.equal(f.pending.size,0);
    assert.ok(f.counts.writes<235);
    assert.equal(f.counts.toggles,3);
    assert.equal(f.style.size,0);
  });
}
test('pause, seek, replay and stale callbacks cannot restart the entry',()=>{
  const f=fixture();
  const late=Array.from(f.pending.values())[0];
  f.film.paused=true; f.events.pause();
  assert.equal(f.pending.size,0);
  f.film.paused=false; f.film.currentTime=2.433;
  f.events.seeked(); f.events.playing();
  assert.equal(f.pending.size,0);
  f.body.dataset.visitState='exterior';f.events.state();
  assert.equal(f.attrs.size,0);
  f.film.currentTime=0;f.body.dataset.visitState='playing';f.events.state();
  late(2500,{mediaTime:2.5});
  assert.equal(f.pending.size,1);
  assert.deepEqual([...f.attrs],['data-entry-lens']);
  f.events.waiting();assert.equal(f.pending.size,0);
  f.events.playing();assert.equal(f.pending.size,1);
  f.doc.hidden=true; f.events.visibilitychange();assert.equal(f.pending.size,0);
  f.doc.hidden=false;f.events.visibilitychange();assert.equal(f.pending.size,1);
  f.film.currentTime=2.6; f.events.timeupdate();
  assert.equal(f.pending.size,0);
  assert.deepEqual([...f.attrs],['data-by-hearth']);
});
test('rotate repaints even when paused, reduced motion and unmasked paths finish early',()=>{
  const f=fixture();
  f.step(1.1);f.film.paused=true;f.events.pause();
  f.frame.clientWidth=844;f.frame.clientHeight=390;f.events.resize();
  assert.equal(f.style.get('--gate-cover'),'0');
  const g=fixture({reduced:true});g.step(1.15);
  assert.equal(g.style.get('--gate-cover'),'0');
  const h=fixture({mask:false});h.step(.67);
  assert.equal(h.style.get('--gate-cover'),'0');
  assert.equal(h.road.style['--gate-ink'],undefined);
});
test('during the knock, rotating back must not flash the old outdoor canvas',()=>{
  const f=fixture(); f.step(.82);
  f.frame.clientWidth=844; f.frame.clientHeight=390; f.events.resize();
  assert.equal(f.style.get('--gate-cover'),'0');
  f.frame.clientWidth=390; f.frame.clientHeight=844; f.events.resize();
  f.step(.98);
  assert.equal(f.style.get('--gate-cover'),'0');
  f.body.dataset.visitState='exterior'; f.events.state();
  f.film.currentTime=0; f.body.dataset.visitState='playing'; f.events.state();
  assert.equal(f.style.get('--gate-cover'),'1');
});
test('transient zero size must not collapse the doorway or poison its projection',()=>{
  const f=fixture(); f.step(.82);
  const before=new Map(f.style);
  f.frame.clientWidth=0; f.frame.clientHeight=0; f.events.resize();
  assert.deepEqual(f.style,before);
  f.frame.clientWidth=390; f.frame.clientHeight=844; f.events.resize();
  assert.deepEqual(f.style,before);
});

test('jamb, scale and film shading remain local and release at the indoor cue',()=>{
  const f=fixture();
  f.step(1.15);
  assert.match(f.road.style['--gate-ink'],/linear-gradient/);
  assert.match(f.road.style['--gate-scale'],/translate/);
  assert(+f.film.style['--gate-light']>0);
  assert.equal(f.film.style['--rim'],'none');
  f.step(1.55);
  assert.equal(f.film.style['--rim'],undefined);
  assert(parseFloat(f.film.style['--edge-feather'])>0);
  for(const k of ['--gate-scale','--gate-ink','--gate-light','--edge-feather'])assert(!f.style.has(k));
  f.step(2.39);
  assert.equal(f.film.style['--rim'],'none');
  f.step(2.43);
  for(const layer of [f.road,f.film])assert.equal(Object.keys(layer.style).filter(k=>k.startsWith('--')).length,0);
  assert.equal(f.style.size,0);
});

test('compact entry retains the real facade until the dolly and releases it on rotation',()=>{
  const light=fixture(), hd=fixture();
  light.film.currentSrc='https://example.test/assets/v32-juniper/light.mp4?v=1';
  hd.film.currentSrc='https://example.test/assets/v32-juniper/visit.mp4?v=1';
  light.step(1.37);hd.step(1.37);
  assert(+light.style.get('--gate-cover') > .97);
  assert(+hd.style.get('--gate-cover') < .6);
  light.step(1.50);
  assert(+light.style.get('--gate-cover') < .85);
  assert(+light.style.get('--gate-cover') > .2);
  light.frame.clientWidth=844;light.frame.clientHeight=390;light.events.resize();
  assert.equal(light.style.get('--gate-cover'),'0');
  const g=fixture({native:false});
  g.film.currentSrc=light.film.currentSrc;g.step(1.72);
  assert.equal(g.style.get('--gate-cover'),'0');
});
