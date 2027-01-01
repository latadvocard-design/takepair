const test=require('node:test');
const assert=require('node:assert/strict');
const {segment,layout,reorder,editPlan}=require('../dist/edit.js');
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
