// A tiny, deterministic pair of animated travel posters. No external assets.
function coast(canvas, night) {
  const c = canvas.getContext('2d');
  canvas.width = 800; canvas.height = 1000;
  c.scale(2,2);
  const ink = night ? '#151641' : '#092c48', dark = night ? '#323467' : '#125472';
  const coral = night ? '#fc6877' : '#e84d22';
  const white = night ? '#ffdfad' : '#fff4d8';
  function gradient(y,end,colors){
    let g=c.createLinearGradient(0,y,0,end);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
  }
  function box(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function path(color,d){c.fillStyle=color;c.fill(new Path2D(d))}
  function oval(color,x,y,w,h=w){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()}
  function draw(x,y,k,fn){c.save();c.translate(x,y);c.scale(k,k);fn();c.restore()}
  let seed=815;
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function cypress(x,y,k){
    draw(x,y,k,()=>{
      box(ink,-1,-18,2,20);
      path(ink,'M0 -93 Q-3 -89 -6 -62 Q-13 -6 0 -9 Q12 -8 6 -55 Q4 -85 0 -93');
      path(dark,'M0 -90 Q7 -50 4 -25 L1 -18 L2 -47 L0 -42 L1 -64 L-1 -59Z')
    })
  }
  function house(x,y,w,h,col){
    box(col,x,y,w,h);
    box(night?'#ae6489':'#cd7352',x,y,w*.24,h);
    path(coral,`M${x-2} ${y}l${w*.28} -6h${w*.55}l${w*.26} 6Z`);
    for(let i=4;i<h-3;i+=10) for(let j=w*.32;j<w-2;j+=7)box(night&&rand()<.5?'#ffeeab':ink,x+j,y+i,2.8,5);
  }
  function still(){
    box(gradient(0,295,night?['#5258a6','#bd89bc','#ff9a83','#ffcb93']:['#73bfd2','#a3dce0','#ffe7b6','#ffc286']),0,0,400,300);
    oval(night?'#ffdfaf':'#ff743a',240,159,71);
    for(let [x,y,w] of [[56,105,63],[96,112,76],[306,170,89],[328,165,33],[145,200,61],[31,151,44]]){
      oval('#fff6e253',x,y,w,1.3)
    }
    path(night?'#a56f9b':'#739faf','M0 178L35 176L91 193L102 208L127 218L159 241L179 243L202 251L222 254L265 275L400 286V300H0Z');
    path(night?'#765687':'#4889a0','M400 210L373 214L356 229L328 224L308 235L285 251L246 264L219 283H400Z');
    path(night?'#424479':'#236688','M400 230L376 246L355 252L321 268L287 277L267 285H400Z');
    box(gradient(284,500,night?['#a27aa5','#585eab','#253f85','#202659']:['#65c6ca','#2d9fbb','#056795','#003960']),0,284,400,216);
    path(dark,'M0 156L92 203L117 238L161 254L170 276L203 291L197 297L0 330Z');
    for(let i=0;i<360;i++)box('#fff2de28',rand()*400,284+rand()*215,rand()*28+.5,rand()*1.1+.2);
    for(let i=0;i<17;i++)cypress(i*9,204+i*4.9,.2+rand()*.63);
    const colors=night?['#d98089','#f1b098','#fbce9b','#ed9998']:['#ffa967','#ffdeb2','#fff0c5','#fa8051'];
    for(let i=0;i<3;i++)for(let j=0;j<6;j++){
      let x=-14+j*30+i*8;
      house(x,176+j*15+i*27+rand()*12,28+rand()*10,33+rand()*10,colors[Math.floor(rand()*4)]);
    }
    house(65,165,20,79,white);
    box(white,63,164,24,3);box(ink,73,171,5,11);oval(ink,75.5,171,2.5);
    path(night?'#bc5084':'#21827e','M65 164Q65 153 75 145Q85 153 85 164Z');box(ink,74.5,138,1,9);
    path(ink,'M0 232L20 244L27 256L68 272L83 288L117 292L122 306L156 313L166 325L193 329L208 337L180 344L166 357L0 363Z');
    path(dark,'M0 263L28 277L83 307L65 313L122 337L0 366Z');
    cypress(26,315,1.73);cypress(46,312,1.16);cypress(98,314,.52);
    path(ink,'M0 303Q60 344 117 340Q154 358 176 349L184 360H0Z');
  }
  still();
  const bg=document.createElement('canvas');bg.width=800;bg.height=1000;
  bg.getContext('2d').drawImage(canvas,0,0);
  // Print texture remains fixed to the paper.
  const grain=document.createElement('canvas');grain.width=800;grain.height=1000;
  let g=grain.getContext('2d'),pixels=g.createImageData(800,1000);
  for(let i=0;i<pixels.data.length;i+=4){
    let v=rand()>.5?255:0;pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=v;pixels.data[i+3]=rand()*19;
  }
  g.putImageData(pixels,0,0);
  const sparkles=Array.from({length:165},()=>[rand(),rand()-.5,rand(),rand()*7]);
  const leaves=Array.from({length:90},()=>[rand()*130,rand()*82,rand()*4,rand()]);
  return t=>{
    c.drawImage(bg,0,0,400,500);
    for(let [v,h,w,p] of sparkles){
      c.globalAlpha=(.64+.36*Math.sin(p+t*3))*(1-v*.7);
      box(white,236+h*(30+115*v)+Math.sin(p+t*2)*5,285+v*208,w*(v*22+10),1+v*2);
    }
    c.globalAlpha=1;
    draw(260+11*t,406+Math.sin(t*3)*1.7,1,()=>{
      oval('#172d5999',-3,3,46,2);
      path(ink,'M-37 -7L39 -8L26 0H-24Z');
      box(ink,-1,-96,1.5,90);
      path(white,'M-3 -91L-3 -13L-36 -13Q-13 -44 -3 -91');
      path(night?'#ff825e':'#fc5123','M2 -83 Q30 -52 32 -14H2Z');
      path(white,'M2 -78Q15 -58 18 -49L2 -49Z');
      path(coral,'M-1 -96L-16 -92L-1 -90Z');
      for(let j=0;j<7;j++)box(j%2?white:coral,Math.sin(j+t*5)*4-j,7+4*j,19-j*2,1.4);
    });
    for(let [x,y,k] of [[198,102,1],[166,82,.64],[155,124,.5],[226,77,.42]]){
      draw(x+t*16,y-4*t+4*Math.sin(t*2+k*6),k,()=>{
        let f=7+7*Math.cos(t*3+k*7);
        path(ink,`M-15 ${-f} Q-3 ${-f*.6} 0 0Q5 ${-f} 17 ${-f-2}Q5 ${-f*.5} 0 4Q-5 ${-f*.6} -15 ${-f}`);
      });
    }
    for(let [x,y,r,p] of leaves){
      draw(x,525-y+x*.25,1,()=>{
        c.rotate(p*2-1+.08*Math.sin(t*2));
        oval(ink,0,0,7+r,31+r*3);if(p<.32)oval(dark,2,1,4,24);
      });
    }
    for(let [x,y,r,p] of leaves.slice(0,43)){
      oval(p>.3?coral:'#ffb065',x*.86,501-y+x*.36,r+2);
    }
    c.drawImage(grain,0,0,400,500);
  }
}
