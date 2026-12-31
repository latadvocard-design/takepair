const test=require('node:test');
const assert=require('node:assert/strict');
const {clock,span,ordered,report}=require('../dist/review.js');

test('timestamps roll over at the nearest tenth',()=>{
  assert.equal(clock(59.97),'01:00.0');
  assert.equal(clock(3661.13),'61:01.1');
  assert.equal(clock(-0.1),'00:00.0');
});
test('shortest duration controls playback in either order',()=>{
  assert.equal(span([5,7]),5);
  assert.equal(span([7,5]),5);
  assert.equal(span([13.4]),13.4);
  assert.equal(span([]),8);
});
test('sorting is stable and leaves the session untouched',()=>{
  const notes=[{at:2},{at:1,take:'B'},{at:1,take:'A'}];
  assert.deepEqual(ordered(notes),[notes[1],notes[2],notes[0]]);
  assert.equal(notes[0].at,2);
});
test('review includes the choice, both filenames and Unicode text',()=>{
  const text=report(['α.mp4','β.mp4'],7,[{at:3.4,take:'AB',text:'Кадр'},{at:1,take:'A',text:'Cut'}],'B',k=>k);
  assert.match(text,/α.mp4\nB · β.mp4/);
  assert.match(text,/best · B/);
  assert.ok(text.endsWith('00:01.0 [A] Cut\n00:03.4 [A+B] Кадр'));
});
test('empty review never implies a winner',()=>{
  assert.match(report(['A','B'],4,[],'',k=>k),/best · undecided/);
});
