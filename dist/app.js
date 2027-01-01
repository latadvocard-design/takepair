'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const words={
  title:['Сравнение дублей','Compare takes'],demo:['Пример','Demo'],files:['Выбрать два видео','Choose two videos'],
  export:['Экспорт','Export'],privacy:['Видео остаются на этом устройстве','Videos stay on this device'],
  notes:['Заметки','Notes'],add:['Добавить заметку','Add note'],best:['Выбор для монтажа','Editor’s pick'],
  takeA:['Дубль A','Take A'],takeB:['Дубль B','Take B'],undecided:['Не выбран','Undecided'],both:['Оба','Both'],
  day:['Ривьера · День','Riviera · Day'],night:['Ривьера · Вечер','Riviera · Dusk'],
  comment:['Что оставить или исправить?','What should stay or change?'],
  help:['Как пользоваться','How to use'],language:['Switch to English','Переключить на русский'],
  play:['Воспроизвести','Play'],pause:['Пауза','Pause'],next:['Вперёд на 0,1 с','Forward 0.1 s'],back:['Назад на 0,1 с','Back 0.1 s'],
  seek:['Позиция воспроизведения','Playback position'],sound:['Звук выключен. Нажми для выбора дубля','Muted. Click to select audio'],
  speed:['Изменить скорость','Change speed'],stamp:['Перейти к метке','Jump to timestamp'],close:['Закрыть','Close'],
  remove:['Удалить заметку','Remove note'],swap:['Заменить видео','Replace video'],range:['Общий отрезок','Shared duration'],
  text1:['Красный парус лучше виден на светлой воде.','The red sail stands out against the lighter water.'],
  text2:['Оставить тёплый свет в окнах.','Keep the warm light in the windows.'],
  help1:['Выбери сразу два видео или нажми на имя над кадром, чтобы заменить один дубль. Первый файл станет A. Для сравнения лучше взять два варианта одной сцены.','Choose two videos or tap a name on a preview to replace one take. The first file becomes A. Try two cuts of the same scene.'],
  help2:['Плеер остановится в конце более короткого видео. Пробел включает паузу, клавиши влево и вправо сдвигают оба видео на 0,1 с. Кнопка динамика переключает звук между A, B и тишиной. Пример без звука.','Playback stops at the end of the shorter clip. Space toggles play. Left and right step by 0.1 seconds. The speaker cycles through available takes and mute. The demo is silent.'],
  help3:['Поставь паузу, выбери A, B или оба и добавь заметку. Нажатие на время заметки вернёт к нужному моменту. Выбери дубль внизу и сохрани отчёт через Экспорт.','Pause, select A, B or both, and add a note. Tap a timestamp to return to it. Choose your preferred take below and export the report.'],
  help4:['Заметки хранятся до закрытия или перезагрузки страницы. Перед сменой видео сохрани отчёт. В отчёт попадут имена файлов и текст заметок.','Notes last until this page is closed or reloaded. Export before replacing a video. Reports include filenames and note text.'],
  invalid:['Выбери два видео, которые воспроизводятся в браузере. Попробуй MP4 (H.264).','Choose two playable videos. Try MP4 (H.264).'],
  retry:['Не удалось воспроизвести оба файла. Проверь формат и попробуй снова.','Playback failed. Check video compatibility and try again.'],
  reset:['Начать новое сравнение?','Start another comparison?'],
  discard:['Текущие заметки, выбранные фрагменты и выбор дубля будут сброшены. Сохрани отчёт и план монтажа, если они нужны.','This clears the current notes, segments and pick. Save the report and edit plan first if needed.'],
  ok:['Начать заново','Start over'],cancel:['Отмена','Cancel'],copy:['Скопировать','Copy'],download:['Скачать .txt','Save .txt'],
  copied:['Скопировано','Copied'],manual:['Выдели текст и скопируй вручную','Select the text and copy it manually'],
  silent:['В примере нет звука','The demo is silent'],soundOn:['Звук дубля','Audio from take'],
  wait:['Открываю видео…','Opening videos…'],limit:['Сравнение по длине короткого дубля','Using the shorter take’s duration'],
  noNotes:['Поставь видео на паузу и отметь нужный момент.','Pause to mark a moment.'],
  tryDemo:['Смотреть пример','View demo'],
  assembly:['Сборка ролика','Edit assembly'],markIn:['Начало','Set in'],markOut:['Конец','Set out'],
  addA:['+ Дубль A','+ Take A'],addB:['+ Дубль B','+ Take B'],
  editHint:['Поставь курсор в начало и конец удачного фрагмента, затем добавь его из A или B.','Set the playhead at the start and end of a good segment, then add it from A or B.'],
  emptyEdit:['Здесь появятся выбранные фрагменты.','Selected segments will appear here.'],
  invalidRange:['Конец фрагмента должен быть позже начала.','The end must be after the start.'],
  missingTake:['Сначала открой выбранный дубль.','Open the selected take first.'],
  undoEdit:['Отменить','Undo'],savePlan:['Скачать план монтажа','Save edit plan'],
  up:['Раньше','Move earlier'],down:['Позже','Move later'],removeClip:['Удалить фрагмент','Remove segment'],
  jumpClip:['К началу фрагмента','Jump to segment start'],timelineLabel:['Монтажная шкала','Assembly timeline']
};
const icons={
  help:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14M12 17h.01',
  export:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  folder:'M2 7V5h7l2 3h11l-2 12H4L2 7ZM4 12h16',
  film:'M3 4h18v16H3ZM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4M7 12h10',
  swap:'M3 8h17l-4-4M21 16H4l4 4',
  play:'M6 4L20 12L6 20Z',pause:'M7 5h3v14H7z M14 5h3v14h-3z',
  back:'M5 5v14 M19 5L9 12l10 7Z',next:'M19 5v14M5 5l10 7L5 19Z',
  mute:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5',
  audio:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
  lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  time:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 6v6l4 2',
  plus:'M12 5v14M5 12h14',close:'M6 6l12 12M18 6 6 18',
  trash:'M3 6h18M6 6l1 15h10l1-15M10 10v7m4-7v7M9 6V3h6v3'
};
function icon(id){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  svg.innerHTML='<path fill="'+(['play','pause'].includes(id)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" d="'+icons[id]+'"/>';
  return svg;
}
function el(name,text,cls){
  const e=document.createElement(name);if(text)e.textContent=text;if(cls)e.className=cls;return e;
}
function tip(e,label){e.title=label;e.setAttribute('aria-label',label)}
let en=0;
const t=k=>words[k][en];
const clips=$$('.panel').map((p,i)=>({p,draw:coast(p.querySelector('canvas'),i===1),v:p.querySelector('video'),url:'',name:''}));
let position=0,duration=8,running=false,rate=1,sound=-1,frame=0,last=0,session=0;
let segments=[],editHistory=[],inPoint=0,outPoint=8;
let notes=[],winner='',target='AB',dirty=false,opening=0;
const videos=()=>clips.filter(x=>x.url);
const nameOf=(clip,i)=>clip.name||t(i?'night':'day');
const comment=$('#comment'),seek=$('#seek'),modal=$('#modal');
function showDemoNotes(){
  notes=[{at:1.6,take:'A',key:'text1'},{at:5.2,take:'B',key:'text2'}];
}
function visibleNotes(){return notes.map(n=>({...n,text:n.key?t(n.key):n.text}))}
function render(){
  document.documentElement.lang=en?'en':'ru';
  $('#lang').textContent=en?'RU':'EN';
  $('#example').dataset.t=videos().length?'tryDemo':'demo';
  $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  $$('[data-i]').forEach(e=>{e.querySelector('svg')?.remove();e.prepend(icon(e.dataset.i))});
  $$('[data-tip]').forEach(e=>tip(e,t(e.dataset.tip)));
  comment.placeholder=t('comment');
  $('#viewer').classList.toggle('real',!!videos().length);
  clips.forEach((x,i)=>{
    x.p.querySelector('.pick span').textContent=nameOf(x,i);
    tip(x.p.querySelector('.pick'),t('swap')+' '+(i?'B':'A')+' · '+nameOf(x,i));
  });
  playbackIcon();speaker();renderNotes();renderEdit();paint();
}
function speaker(){
  const b=$('#sound');
  b.replaceChildren(icon(sound<0?'mute':'audio'));
  if(sound>=0)b.append(sound?'B':'A');
  clips.forEach((x,i)=>x.v.muted=i!==sound);
  tip(b,sound<0?t('sound'):t('soundOn')+' '+(sound?'B':'A'));
}
function playbackIcon(){
  const b=$('#play');b.replaceChildren(icon(running?'pause':'play'));tip(b,t(running?'pause':'play'));
}
function paint(){
  $('#now').textContent=$('#stamp span').textContent=clock(position);
  $('#end').textContent=clock(duration);seek.max=duration;seek.value=position;
  seek.style.setProperty('--p',(100*position/duration)+'%');
  for(const x of clips)if(!x.url)x.draw(position%8);
}
function stop(){
  running=false;session++;cancelAnimationFrame(frame);
  videos().forEach(x=>x.v.pause());playbackIcon();
}
function move(at){
  stop();position=Math.max(0,Math.min(at,duration));
  videos().forEach(x=>x.v.currentTime=position);paint();
}
function tick(now){
  if(!running)return;
  const [primary,other]=videos();
  position=primary?primary.v.currentTime:position+rate*(now-last)/1000;
  last=now;
  if(position>=duration||videos().some(x=>x.v.ended)){move(duration);return}
  if(other&&!other.v.seeking&&Math.abs(other.v.currentTime-position)>.08)other.v.currentTime=position;
  paint();frame=requestAnimationFrame(tick);
}
async function toggle(){
  if(running){move(position);return}
  if(position>=duration-.001)move(0);
  running=true;const id=++session;playbackIcon();
  try{
    await Promise.all(videos().map(x=>{x.v.playbackRate=rate;return x.v.play()}));
    if(id!==session)return;
    last=performance.now();frame=requestAnimationFrame(tick);
  }catch{if(id===session){stop();toast(t('retry'))}}
}
function select(group,value){
  for(const b of $$('#'+group+' button'))b.setAttribute('aria-pressed',String(b.dataset.v===value));
}
function renderNotes(){
  const list=$('#list'),markers=$('#markers');
  list.replaceChildren();markers.replaceChildren();$('#count').textContent=notes.length;
  if(!notes.length)list.append(el('p',t('noNotes'),'local'));
  for(const n of ordered(notes)){
    const item=el('div','','item'),row=el('div','','row'),jump=el('button',clock(n.at),'jump'),del=el('button','','icon');
    jump.onclick=()=>move(n.at);tip(jump,t('stamp')+' '+clock(n.at));
    del.append(icon('trash'));tip(del,t('remove'));
    del.onclick=()=>{notes=notes.filter(a=>a!==n);dirty=true;renderNotes()};
    row.append(jump,el('span',n.take==='AB'?t('both'):n.take,'tag'),el('div','','spacer'),del);
    item.append(row,el('p',n.key?t(n.key):n.text));list.append(item);
    const mark=el('i');mark.style.left=100*n.at/duration+'%';markers.append(mark);
  }
  select('target',target);select('winner',winner);
}
let timer;
function renderEdit(){
  $('#inPoint').textContent=clock(inPoint);
  $('#outPoint').textContent=clock(outPoint);
  $('#undoEdit').disabled=!editHistory.length;
  $('#savePlan').disabled=!segments.length;
  $('#addA').disabled=!!videos().length&&!clips[0].url;
  $('#addB').disabled=!!videos().length&&!clips[1].url;
  const items=TakepairEdit.layout(segments),total=items.at(-1)?.endMs||0;
  $('#editDuration').textContent=clock(total/1000);
  const rail=$('#sequence'),list=$('#segments');
  rail.replaceChildren();list.replaceChildren();rail.setAttribute('aria-label',t('timelineLabel'));
  if(!items.length){rail.append(el('span',t('emptyEdit'),'edit-empty'));return}
  for(const [idx,item] of items.entries()){
    const block=el('button',item.take,'segment-block take-'+item.take);
    block.style.flexGrow=String(item.outMs-item.inMs);
    tip(block,t('jumpClip')+' '+item.take+' '+clock(item.inMs/1000));
    block.onclick=()=>move(item.inMs/1000);rail.append(block);
    const row=el('div','','segment-row'),label=el('button',item.take+'  '+clock(item.inMs/1000)+' – '+clock(item.outMs/1000),'segment-label');
    label.onclick=()=>move(item.inMs/1000);tip(label,t('jumpClip')+' '+item.take+' '+clock(item.inMs/1000));
    const placed=el('span',clock(item.startMs/1000)+' – '+clock(item.endMs/1000),'segment-position');
    const up=action('↑',()=>changeEdit(TakepairEdit.reorder(segments,idx,-1)),'soft');
    const down=action('↓',()=>changeEdit(TakepairEdit.reorder(segments,idx,1)),'soft');
    const remove=el('button','','icon');remove.append(icon('trash'));remove.onclick=()=>changeEdit(segments.filter((_,i)=>i!==idx));
    tip(up,t('up'));tip(down,t('down'));tip(remove,t('removeClip'));up.disabled=idx===0;down.disabled=idx===items.length-1;
    row.append(label,placed,up,down,remove);list.append(row);
  }
}
function changeEdit(next){
  editHistory.push(segments);if(editHistory.length>50)editHistory.shift();
  segments=next;dirty=true;renderEdit();
}
function addSegment(take){
  if(videos().length&&!clips[take==='A'?0:1].url){toast(t('missingTake'));return}
  move(position);const item=TakepairEdit.segment(take,inPoint,outPoint,duration);
  if(!item){toast(t('invalidRange'));return}
  changeEdit([...segments,item]);
}
$('#markIn').onclick=()=>{move(position);inPoint=position;renderEdit()};
$('#markOut').onclick=()=>{move(position);outPoint=position;renderEdit()};
$('#addA').onclick=()=>addSegment('A');
$('#addB').onclick=()=>addSegment('B');
$('#undoEdit').onclick=()=>{if(editHistory.length){segments=editHistory.pop();dirty=true;renderEdit()}};
$('#savePlan').onclick=()=>{
  if(!segments.length)return;
  const data=TakepairEdit.editPlan(segments,clips.map(nameOf));
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const a=el('a');a.href=url;a.download='takepair-edit-plan.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
};
function toast(msg){const b=$('#toast');b.textContent=msg;b.hidden=false;clearTimeout(timer);timer=setTimeout(()=>b.hidden=true,3400)}
function dialog(title,...children){
  stop();$('#modal h2').textContent=title;$('#content').replaceChildren(...children);modal.showModal();
}
function action(label,run,cls='purple'){let b=el('button',label,cls);b.onclick=run;return b}
function confirmReset(run,cancel=()=>{}){
  if(!dirty&&!comment.value.trim()){run();return}
  let confirmed=false;
  const row=el('div','','row');
  row.append(action(t('cancel'),()=>modal.close(),'soft'),action(t('ok'),()=>{confirmed=true;modal.close()}));
  modal.addEventListener('close',()=>confirmed?run():cancel(),{once:true});
  dialog(t('reset'),el('p',t('discard')),row);
}
function removeSource(x){
  if(!x.url)return;
  x.v.pause();x.v.removeAttribute('src');x.v.load();URL.revokeObjectURL(x.url);x.url=x.name='';
  x.v.hidden=true;x.p.querySelector('canvas').hidden=false;
}
function reset(){
  stop();sound=-1;dirty=false;comment.value='';target='AB';winner='';notes=[];segments=[];editHistory=[];inPoint=0;
  duration=span(videos().map(x=>x.v.duration));outPoint=duration;
  if(!videos().length)showDemoNotes();
  if(videos().length===2&&Math.abs(clips[0].v.duration-clips[1].v.duration)>.1)toast(t('limit'));
  move(0);render();
}
function prepare(file,index){
  const url=URL.createObjectURL(file),v=el('video');
  v.muted=true;v.playsInline=true;v.preload='auto';
  return new Promise((resolve,reject)=>{
    const fail=()=>{finish();v.removeAttribute('src');URL.revokeObjectURL(url);reject()};
    const timeout=setTimeout(fail,20000);
    function finish(){clearTimeout(timeout);v.onerror=v.onloadedmetadata=null}
    v.onerror=fail;v.onloadedmetadata=()=>{
      if(!v.videoWidth||!Number.isFinite(v.duration)||v.duration<=0){fail();return}
      finish();resolve({url,v,index,name:file.name});
    };
    v.src=url;
  });
}
async function load(files,side=0){
  if(!files.length)return;
  stop();const request=++opening;toast(t('wait'));
  const results=await Promise.allSettled(files.map((f,i)=>prepare(f,i+side)));
  const ready=results.filter(r=>r.status==='fulfilled').map(r=>r.value);
  const discard=()=>ready.forEach(r=>{r.v.removeAttribute('src');URL.revokeObjectURL(r.url)});
  if(request!==opening){discard();return}
  $('#toast').hidden=true;
  if(ready.length!==files.length){discard();toast(t('invalid'));return}
  confirmReset(()=>{
    stop();
    for(const r of ready){
      const x=clips[r.index];removeSource(x);x.v.replaceWith(r.v);Object.assign(x,r);
      x.p.querySelector('canvas').hidden=true;
      x.v.onerror=()=>{if(x.v===r.v&&x.url){stop();toast(t('retry'))}};
    }
    reset();
  },discard);
}
$('#files').onclick=()=>{stop();$('#bothFiles').click()};
$('#bothFiles').onchange=e=>{
  const files=[...e.target.files];e.target.value='';
  if(files.length!==2){toast(t('invalid'));return}
  load(files);
};
clips.forEach((x,i)=>{
  const picker=x.p.querySelector('input');
  x.p.querySelector('.pick').onclick=()=>{stop();picker.click()};
  picker.onchange=()=>{const f=[...picker.files];picker.value='';load(f,i)};
  x.p.querySelector('.media').onclick=toggle;
});
$('#example').onclick=()=>{opening++;confirmReset(()=>{stop();clips.forEach(removeSource);reset()})};
$('#play').onclick=toggle;
$('#back').onclick=()=>move(position-.1);$('#next').onclick=()=>move(position+.1);
seek.oninput=()=>move(+seek.value);
$('#speed').onclick=()=>{
  rate=rate===1?.5:rate===.5?.25:1;
  videos().forEach(x=>x.v.playbackRate=rate);$('#speed').textContent=rate+'×';
};
$('#sound').onclick=()=>{
  if(!videos().length){toast(t('silent'));return}
  const options=[-1,...clips.map((x,i)=>x.url?i:-1).filter(i=>i>=0)];
  sound=options[(options.indexOf(sound)+1)%options.length];speaker();
};
$('#stamp').onclick=()=>{move(position);comment.focus()};
comment.onfocus=()=>move(position);
$('#form').onsubmit=e=>{
  e.preventDefault();move(position);
  if(!comment.value.trim()){comment.focus();return}
  notes.push({at:position,take:target,text:comment.value.trim()});comment.value='';comment.blur();dirty=true;
  renderNotes();const idx=ordered(notes).indexOf(notes.at(-1));const list=$('#list');
  list.scrollTop=list.children[idx].getBoundingClientRect().top-list.getBoundingClientRect().top+list.scrollTop;
};
$$('#target button').forEach(b=>b.onclick=()=>{target=b.dataset.v;select('target',target)});
$$('#winner button').forEach(b=>b.onclick=()=>{winner=b.dataset.v;dirty=true;select('winner',winner)});
$('#lang').onclick=()=>{en=1-en;render()};
$('#close').onclick=()=>modal.close();
$('#help').onclick=()=>dialog(t('help'),...[1,2,3,4].map(i=>el('p',t('help'+i))));
$('#export').onclick=()=>{
  const rows=visibleNotes();
  if(comment.value.trim())rows.push({at:position,take:target,text:comment.value.trim()});
  const area=el('textarea');area.readOnly=true;tip(area,t('export'));
  area.value=report(clips.map(nameOf),duration,rows,winner,t);
  const row=el('div','','row');
  const copy=action(t('copy'),async()=>{
    try{await navigator.clipboard.writeText(area.value);copy.textContent=t('copied')}
    catch{area.focus();area.select();copy.textContent=t('manual')}
  },'soft');
  row.append(copy,action(t('download'),()=>{
    const a=el('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',area.value],{type:'text/plain;charset=utf-8'}));
    a.download='Takepair-'+Date.now()+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }));
  dialog(t('export'),area,row);
};
document.onkeydown=e=>{
  if(modal.open||e.target.closest('textarea,input,button')||e.ctrlKey||e.altKey||e.metaKey)return;
  if(['Space','ArrowLeft','ArrowRight'].includes(e.code)){
    e.preventDefault();if(e.code==='Space')toggle();else move(position+(e.code==='ArrowLeft'?-.1:.1));
  }
};
document.onvisibilitychange=()=>{if(document.hidden&&running)move(position)};
showDemoNotes();render();
