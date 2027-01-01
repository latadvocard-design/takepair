const test=require('node:test');
const assert=require('node:assert/strict');
const {segment,layout,locate,reorder,editPlan}=require('../dist/edit.js');
test('segment uses integer milliseconds and validates input',()=>{
  assert.deepEqual(segment('A',0.001,1.2345,8),{take:'A',inMs:1,outMs:1235});
  for(const args of [['A',2,1,8],['A',1,1,8],['A',-1,2,8],['B',0,9,8],['C',0,1,8],['A',NaN,1,8]]) assert.equal(segment(...args),null);
});
test('sequence positions are contiguous after removing one',()=>{
  const a=segment('A',1,3,8),b=segment('B',3,4,8),c=segment('A',4,8,8);
  assert.deepEqual(layout([a,b,c]).map(x=>[x.startMs,x.endMs]),[[0,2000],[2000,3000],[3000,7000]]);
  assert.deepEqual(layout([a,c]).map(x=>[x.startMs,x.endMs]),[[0,2000],[2000,6000]]);
});
test('reorder is non-mutating and respects boundaries',()=>{
  const parts=[{take:'A'},{take:'B'}];
  assert.deepEqual(reorder(parts,0,1),[parts[1],parts[0]]);
  assert.deepEqual(reorder(parts,0,-1),parts);
  assert.deepEqual(parts.map(x=>x.take),['A','B']);
});
test('edit plan is versioned and keeps source offsets separate from timeline offsets',()=>{
  const plan=editPlan([segment('B',2,3,8),segment('A',0,0.5,8)],['a.mp4','b.mp4']);
  assert.equal(plan.version,1);assert.equal(plan.durationMs,1500);assert.equal(plan.timeUnit,'ms');
  assert.deepEqual(plan.sources,{A:'a.mp4',B:'b.mp4'});
  assert.deepEqual(plan.clips[0],{take:'B',inMs:2000,outMs:3000,startMs:0,endMs:1000});
  assert.equal(editPlan([],['a','b']).durationMs,0);
});

test('assembly maps output positions across A/B cuts to their source time',()=>{
  const l=layout([segment('A',2,4,8),segment('B',5,6,8),segment('A',1,2,8)]);
  assert.deepEqual(locate(l,0),{index:0,atMs:0,sourceMs:2000});
  assert.deepEqual(locate(l,1999),{index:0,atMs:1999,sourceMs:3999});
  assert.deepEqual(locate(l,2000),{index:1,atMs:2000,sourceMs:5000});
  assert.deepEqual(locate(l,3000),{index:2,atMs:3000,sourceMs:1000});
  assert.deepEqual(locate(l,4000),{index:2,atMs:4000,sourceMs:2000});
  assert.deepEqual(locate(l,5000),locate(l,4000));
  assert.deepEqual(locate(l,-50),locate(l,0));
  assert.equal(locate([],0),null);
  assert.equal(locate(l,NaN),null);
});
test('preview uses the reordered timeline, not original segment order',()=>{
  const l=layout(reorder([segment('A',2,4,8),segment('B',5,6,8)],0,1));
  assert.deepEqual(locate(l,0),{index:0,atMs:0,sourceMs:5000});
  assert.deepEqual(locate(l,1000),{index:1,atMs:1000,sourceMs:2000});
});
test('both creates two alternative excerpts, not an automatically assembled pair',()=>{
  const {alternatives}=require('../dist/edit.js');
  const a=alternatives('AB',5,6,8,7);
  assert.deepEqual(a.map(x=>[x.number,x.take,x.inMs,x.outMs,x.text]),[[7,'A',5000,6000,''],[7,'B',5000,6000,'']]);
  assert.deepEqual(alternatives('A',6,5,8,8),[]);
});
test('drag inserts at the intended boundary without changing input',()=>{
  const {moveTo}=require('../dist/edit.js');
  assert.deepEqual(moveTo(['A','B','C'],0,3),['B','C','A']);
  assert.deepEqual(moveTo(['A','B','C'],2,0),['C','A','B']);
  assert.deepEqual(moveTo(['A','B','C'],1,2),['A','B','C']);
});
test('frame stepping uses the selected rate, rather than a tenth of a second',()=>{
  const {frameStep}=require('../dist/edit.js');
  assert.equal(frameStep(1,1,25),1.04);
  assert.equal(frameStep(1,-1,25),.96);
  assert.equal(frameStep(0,-1,30),0);
});
