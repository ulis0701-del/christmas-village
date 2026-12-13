// Pass the timing trace emitted by the six-step entrance capture.
const fs=require("node:fs"),assert=require("node:assert/strict");
for(const f of process.argv.slice(2)){
 const a=JSON.parse(fs.readFileSync(f,'utf8')),h=a[0][7],w=a[0][6];
 const opening=a.filter(a=>a[0]>=.05&&a[0]<1);
 const inRoom=a.filter(a=>a[0]>4.5);
 assert(opening.length>=3&&inRoom.length>=2,"Incomplete entrance");
 assert(opening.every(row=>Math.abs(row[7]-h)<2&&Math.abs(row[6]-w)<2),"Camera abruptly collapsed before door opened");
 assert(+opening.at(-1)[4]>.95,"The porch disappeared before the door swung");
 assert(inRoom.every(row=>row[3]===1&&+row[4]===0),"Exterior still in front of Santa");
 console.log("PASS",f,opening.length,"entrance samples");
}