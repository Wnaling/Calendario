// Ventana de alarma de Windows. Solo dibuja y suena: qué avisa y qué hace cada botón lo decide app.js.
{
const nat=window.rachaNative,$=s=>document.querySelector(s);
const SUENA=60; // segundos de sonido como máximo; la ventana se queda hasta que se atiende
let items=[],lastRing=null,ctx=null,beepT=0,stopT=0;

function beep(){
 const t0=ctx.currentTime+.03;
 [[0,880],[.18,1109],[.36,1319]].forEach(([d,f])=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=t0+d;
  o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.4);
  o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.42)});
}
function quiet(){clearInterval(beepT);clearTimeout(stopT);beepT=0;document.body.classList.remove('suena');$('#calla').hidden=true}
function ring(){quiet();try{ctx??=new AudioContext();ctx.resume();beep();beepT=setInterval(beep,1500);stopT=setTimeout(quiet,SUENA*1000);document.body.classList.add('suena');$('#calla').hidden=false}catch{}}

function when(x){
 if(!x.at)return x.label;
 const m=Math.ceil((x.at-Date.now())/6e4);
 if(m>=60)return x.label;
 return (m>0?'En '+m+' min':m>-1?'Ahora':m>-60?'Hace '+-m+' min':'Antes')+' · '+x.label;
}
function draw(){
 const n=new Date();$('#hora').textContent=n.getHours()+':'+String(n.getMinutes()).padStart(2,'0');
 document.querySelectorAll('.c').forEach((e,i)=>{if(items[i])e.textContent=when(items[i])});
}
const size=()=>nat.alarmSize(Math.ceil($('header').getBoundingClientRect().height+[...$('#lista').children].reduce((n,l)=>n+l.getBoundingClientRect().height,0))+1);
function build(){
 $('#lista').replaceChildren(...items.map(x=>{
  const li=document.createElement('li'),c=document.createElement('div'),h=document.createElement('h2'),b=document.createElement('div');
  c.className='c';h.textContent=x.title;b.className='b';
  b.append(...[['done',x.done],['10','En 10 min'],['60','En 1 h'],['x','Cerrar']].map(([a,t])=>{const e=document.createElement('button');e.type='button';e.textContent=t;e.dataset.a=a;if(a==='done')e.className='ok';
   e.onclick=()=>{quiet();nat.alarmAct({a,id:x.id,d:x.d})};return e}));
  li.append(c,h,b);return li}));
 draw();size();
}
$('#calla').onclick=quiet;
nat.on('alarm',m=>{
 if(m.theme==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=m.theme;
 items=m.items;build();
 if(m.ring!==lastRing){lastRing=m.ring;m.sound?ring():quiet()}
});
document.fonts.addEventListener('loadingdone',()=>{if(items.length)size()});
setInterval(draw,5000);
}
