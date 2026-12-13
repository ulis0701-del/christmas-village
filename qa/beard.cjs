// The live mouth layer must not paint the old collar across the new one.
const { chromium }=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try {
   const tab=await browser.newPage({viewport:{width:844,height:390}});
   const requests=[];
   tab.on('request',r=>requests.push(r.url()));
   await tab.goto(process.argv[2]||'http://127.0.0.1:34832/',{waitUntil:'domcontentloaded'});
   const patches=await tab.evaluate(async()=>{
     const source=performance.getEntriesByType('resource').find(r=>r.name.includes('/santa-mouth.js?')).name;
     const {createMouthAnimator}=await import(source);
     const ink=document.querySelector('#santa-mouth-motion');
     const animator=createMouthAnimator(ink,document.querySelector('#visit-room-still'));
     const atlas=await animator.prepare();
     const snap=document.createElement('canvas');
     snap.width=ink.width;snap.height=ink.height;
     const ctx=snap.getContext('2d',{willReadFrequently:true});
     const alpha=(x,y)=>ctx.getImageData(x,y,1,1).data[3];
     return Array.from({length:4},(_,j)=>{
       ctx.clearRect(0,0,455,422);
       ctx.drawImage(atlas,-455*j,0);
       return {left:alpha(34,309),right:alpha(421,304),lips:alpha(227,109),chin:alpha(230,209)};
     });
   });
   console.log(patches);
   assert(patches.every(v=>v.left===0 && v.right===0 && v.lips>=250 && v.chin>=250),'mouth layer paints lapels or clips the mouth');
   assert(!requests.some(url=>url.includes('workers.dev')));
 } finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});