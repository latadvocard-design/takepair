// The edit plan uses integer milliseconds; output positions are derived, not stored.
(function(root){
  'use strict';
  const toMs = seconds => Math.round(seconds * 1000);
  function segment(take, start, end, duration) {
    if(!['A','B'].includes(take) || ![start,end,duration].every(Number.isFinite)) return null;
    const inMs=toMs(start),outMs=toMs(end);
    if(inMs<0 || outMs>toMs(duration) || outMs<=inMs) return null;
    return {take,inMs,outMs};
  }
  function layout(items) {
    let at=0;
    return items.map(item=>{
      const startMs=at; at+=item.outMs-item.inMs;
      return {...item,startMs,endMs:at};
    });
  }
  // A cut belongs to the following segment, except the final endpoint.
  function locate(items, positionMs) {
    if(!items.length || !Number.isFinite(positionMs)) return null;
    const end=items.at(-1).endMs,at=Math.max(0,Math.min(positionMs,end));
    const index=at===end?items.length-1:items.findIndex(item=>at<item.endMs);
    const item=items[index];
    return {index,atMs:at,sourceMs:item.inMs+at-item.startMs};
  }
  function reorder(items,index,delta) {
    const next=index+delta;
    if(!Number.isInteger(index)||![-1,1].includes(delta)||index<0||index>=items.length||next<0||next>=items.length) return items.slice();
    const result=items.slice();
    [result[index],result[next]]=[result[next],result[index]];
    return result;
  }
  // Drop before a boundary in the original list, allowing insertion at either end.
  function moveTo(items,index,boundary) {
    if(!Number.isInteger(index)||!Number.isInteger(boundary)||index<0||index>=items.length||boundary<0||boundary>items.length)return items.slice();
    const result=items.slice(),[item]=result.splice(index,1);
    result.splice(boundary>index?boundary-1:boundary,0,item);
    return result;
  }
  function alternatives(take,start,end,duration,number,text=''){
    return (take==='AB'?['A','B']:[take]).map(t=>segment(t,start,end,duration)).filter(Boolean)
      .map(s=>({...s,number,at:s.inMs/1000,text:text.trim()}));
  }
  function frameStep(at,direction,fps) {
    if(!Number.isFinite(fps)||fps<=0)fps=30;
    return Math.max(0,(Math.round(at*fps)+direction)/fps);
  }
  function editPlan(items,sources) {
    const clips=layout(items);
    return {format:'takepair-edit-plan',version:1,timeUnit:'ms',sources:{A:sources[0],B:sources[1]},durationMs:clips.at(-1)?.endMs||0,clips};
  }
  const api={segment,layout,locate,reorder,moveTo,alternatives,frameStep,editPlan};
  if(typeof module!=='undefined')module.exports=api;
  else root.TakepairEdit=api;
})(typeof globalThis!=='undefined'?globalThis:this);
