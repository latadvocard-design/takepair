// Pure review operations shared with the Node test suite.
function clock(seconds){
  const n=Math.round(Math.max(0, seconds)*10);
  return [Math.floor(n/600),Math.floor(n/10)%60].map(v=>String(v).padStart(2,'0')).join(':')+'.'+n%10;
}
function span(durations){
  const real=durations.filter(n=>Number.isFinite(n)&&n>0);
  return real.length ? Math.min(...real) : 8;
}
function ordered(notes){
  return [...notes].sort((a,b)=>a.at-b.at);
}
function numberedMark(number,at,take,text=''){
  return {number,at,take,text:text.trim()};
}
function report(names,duration,notes,choice,t,showChoice=true){
  return ['Takepair', 'A · '+names[0], 'B · '+names[1],t('range')+' · '+clock(duration),
    ...(showChoice?[t('best')+' · '+(choice||t('undecided'))]:[]),'',...ordered(notes).map(n=>(n.number?'#'+n.number+' ':'')+(clock(n.at)+(Number.isFinite(n.outMs)?' – '+clock(n.outMs/1000):''))+' ['+(n.take==='AB'?'A+B':n.take)+']'+(n.text?' '+n.text:''))].join('\n');
}
if(typeof module!=='undefined')module.exports={clock,span,ordered,numberedMark,report};
