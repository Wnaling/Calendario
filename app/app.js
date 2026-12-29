{
/* ---------- utilidades ---------- */
const host=window.host,nat=host.native,isPost=host.role==='postit';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nid=()=>'t'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const p2=n=>String(n).padStart(2,'0');
const ds=x=>{const d=x instanceof Date?x:new Date(x);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ds(d)};
const diffD=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const dow=s=>pd(s).getDay();
const wkStart=s=>addD(s,-((dow(s)+6)%7));
const dim=s=>{const d=pd(s);return new Date(d.getFullYear(),d.getMonth()+1,0).getDate()};
const todayS=()=>ds(new Date());
const hmNow=()=>{const d=new Date();return p2(d.getHours())+':'+p2(d.getMinutes())};
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const DC=['D','L','M','X','J','V','S'];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const fmtLong=s=>{const d=pd(s);return cap(DIA[d.getDay()])+', '+d.getDate()+' de '+MES[d.getMonth()]};
const fmtShort=s=>{const t=todayS();if(s===t)return'Hoy';if(s===addD(t,1))return'Mañana';if(s===addD(t,-1))return'Ayer';const d=pd(s);return d.getDate()+' '+MES[d.getMonth()].slice(0,3)+(d.getFullYear()!==new Date().getFullYear()?' '+d.getFullYear():'')};
const lsGet=(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v)}catch{return f}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};

const I={
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.3-2.2-5.4-3.5-7.3-.5 2-1.6 3-2.7 3.4.4-3.5-1.3-6.8-4.3-9.4.3 3.6-1.5 5.9-3 8C4.4 11.5 5 13 5 15.3 5 19.3 8 22 12 22z"/>',
repeat:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
sun:'<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
half:'<path d="M12 3.5a8.5 8.5 0 1 0 0 17zM12 3.500a8.5 8.5 0 0 1 0 17"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5"/>',
week:'<path d="M4 6h16M4 12h16M4 18h10"/>',inbox:'<path d="M4 13l2.5-8h11L20 13v6H4zM4 13h5l1.2 2.500h3.600L15 13h5"/>',prog:'<path d="M5 20v-6M12 20V5M19 20v-9"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
gear:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9M16 4.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M8 14.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5"/>',
trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
left:'<path d="M15 18l-6-6 6-6"/>',right:'<path d="M9 18l6-6-6-6"/>',snow:'<path d="M12 2v20M4.9 7l14.2 10M4.9 17L19.1 7M9 4l3 2 3-2M9 20l3-2 3 2"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',note:'<path d="M4 4h16v11l-5 5H4z"/><path d="M15 20v-5h5"/>',
expand:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',list:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
x:'<path d="M18 6L6 18M6 6l12 12"/>',sub:'<path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
flag:'<path d="M5 22V4M5 4h12l-2 4 2 4H5"/>',down:'<path d="M6 9l6 6 6-6"/>',
download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* ---------- aspecto: se elige en cada dispositivo ---------- */
const THEMES=[['light','Día','#fff','#FF7A4D','#17181D','#5D606C','sun'],['medio','Medio','#545C70','#FF8F66','#FAFAFC','#D3D7E1','half'],['dark','Noche','#191B21','#FF7A4D','#F1F1F4','#A3A6B3','moon'],['auto','Automático','linear-gradient(100deg,#fff 50%,#191B21 50%)','#FF7A4D','#8b8e99','#8b8e99']];
const FL='M12.6 1.6c.7 3.4-.6 5.1-2.3 7-.5-1-.8-1.9-.8-2.9C6.3 8.3 4.2 11.3 4.2 14.6 4.2 19 7.7 22.4 12 22.4s7.8-3.4 7.8-7.8c0-5.5-3.9-10-7.2-13z',FLI='M12.2 12.4c.2 1.7-2.9 2.9-2.9 5.5 0 1.7 1.2 2.9 2.8 2.9s2.9-1.2 2.9-2.9c0-2.2-1.7-3.9-2.8-5.5z';
const flame=(w,c='var(--ac)',inn)=>`<svg class="fla" width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true"><path d="${FL}" fill="${c}"/>${inn?`<path d="${FLI}" fill="${inn}"/>`:''}</svg>`;
const narrow=()=>window.matchMedia('(max-width:760px)').matches;
const curTheme=()=>{const t=lsGet('racha.tema','auto');return THEMES.some(x=>x[0]===t)?t:'auto'};
function applyTheme(){const t=curTheme(),r=document.documentElement;if(t==='auto')delete r.dataset.theme;else r.dataset.theme=t;if(!isPost)host.setTheme(t)}
applyTheme();window.addEventListener('storage',e=>{if(e.key==='racha.tema')applyTheme()});

/* ---------- estado ---------- */
const LCOL=['#0B8A6C','#2F62E0','#A8439C','#e4572e','#9b51e0','#f2a900','#0aa3b5','#d6336c','#5f6b66'];
const PCOL=['#ffd6e0','#fff1a8','#c9f2dc','#cfe3ff'];
const defMeta=()=>({lists:[{id:'personal',name:'Personal',color:'#0B8A6C'},{id:'uni',name:'Uni',color:'#2F62E0'},{id:'casa',name:'Casa',color:'#A8439C'}],
 settings:{rule:'must',pct:80,nag:30,quietFrom:'23:00',quietTo:'08:00',morning:'09:00',evening:'21:00',shortcut:true,alarm:true,alarmSound:true,postit:'#ffd6e0'},
 seen:[],planned:{},focus:0,created:todayS()});
const normMeta=m=>{const d=defMeta();m=m&&typeof m==='object'?JSON.parse(JSON.stringify(m)):{};delete m.kind;return{...d,...m,settings:{...d.settings,...(m.settings||{})},lists:Array.isArray(m.lists)&&m.lists.length?m.lists:d.lists,seen:m.seen||[],planned:m.planned||{}}};
const saved=lsGet('racha.v1',null);
const S={tasks:saved?.tasks||{},meta:normMeta(saved?.meta)};
if(!saved&&!isPost)lsSet('racha.v1',{tasks:{},meta:S.meta});
const ui={user:null,upd:null,view:'hoy',day:null,sec:null,cal:lsGet('racha.cal','semana'),calD:todayS(),q:'',mode:isPost?'postit':'app',showDone:true,qo:{},fold:{},tls:null};
const A=()=>Object.values(S.tasks);
const isEv=t=>t.tp==='ev';
const T=()=>A().filter(t=>!isEv(t));
const listOf=id=>S.meta.lists.find(l=>l.id===id)||S.meta.lists[0];

/* ---------- repetición ---------- */
function occurs(t,d){
 if(!t.repeat)return t.date===d;
 if(!t.date||d<t.date)return false;
 if(t.end&&d>t.end)return false;
 if(t.skips&&t.skips.includes(d))return false;
 const r=t.repeat,w=dow(d);
 switch(r.type){
  case'daily':return true;
  case'weekdays':return w>=1&&w<=5;
  case'weekly':return(r.days||[]).includes(w)&&((r.every||1)<2||Math.round(diffD(wkStart(t.date),wkStart(d))/7)%r.every===0);
  case'interval':return diffD(t.date,d)%Math.max(1,r.n|0)===0;
  case'monthly':return +d.slice(8)===Math.min(r.day||+t.date.slice(8),dim(d));
  case'perweek':{if(t.comp?.[d])return true;const ws=wkStart(d);let c=0;for(let i=0;i<7;i++){const x=addD(ws,i);if(x!==d&&t.comp?.[x])c++}return c<(r.n||1)}
 }return false;
}
const isDone=(t,d)=>t.repeat?!!t.comp?.[d]:!!t.done;
const doneTs=(t,d)=>t.repeat?t.comp?.[d]:t.doneAt;
function itemsOn(d){return T().filter(t=>occurs(t,d)).map(t=>({t,d}))}
const allOn=d=>A().filter(t=>occurs(t,d)&&(t.repeat?.type!=='perweek'||d===todayS()||t.comp?.[d])).map(t=>({t,d}));
const evOn=d=>byTime(A().filter(t=>isEv(t)&&occurs(t,d)).map(t=>({t,d})));
const byTime=a=>a.sort((x,y)=>(x.t.time||'')<(y.t.time||'')?-1:(x.t.time||'')>(y.t.time||'')?1:isEv(y.t)-isEv(x.t));
const mins=hm=>{const[h,m]=hm.split(':').map(Number);return h*60+m};
const hmOf=m=>{m=((Math.round(m)%1440)+1440)%1440;return p2(Math.floor(m/60))+':'+p2(m%60)};
const tm=t=>t.time?t.time+(t.dur?'–'+hmOf(mins(t.time)+t.dur):''):'';
const atMs=(d,hm)=>{const x=pd(d);x.setMinutes(mins(hm));return x.getTime()};
const isPast=(t,d)=>isEv(t)&&!!d&&(t.time?atMs(d,t.time)+(t.dur||60)*6e4<Date.now():d<todayS());
/* una repetitiva semanal, mensual o cada N días que no se hizo sigue pendiente hasta que vuelva a tocar */
function missed(t){
 if(!t.repeat||!['weekly','interval','monthly'].includes(t.repeat.type)||!t.date)return null;
 if(t.repeat.type==='weekly'&&(t.repeat.days||[]).length>4)return null;
 const td=todayS();if(occurs(t,td))return null;const from=t.created&&ds(t.created)>t.date?ds(t.created):t.date;
 for(let d=addD(td,-1),k=0;k<370&&d>=from;k++,d=addD(d,-1))if(occurs(t,d))return t.comp?.[d]||t.omit?.[d]?null:d;
 return null}
function nextOcc(t){let d=todayS();if(t.date>d)d=t.date;for(let k=0;k<800;k++,d=addD(d,1)){if(t.end&&d>t.end)return null;if(occurs(t,d)&&!t.comp?.[d])return d}return null}
const subOn=(t,s,d)=>t.repeat?!!t.sc?.[d]?.[s.id]:!!s.done;
function toggleSub(id,sid,d){const o=S.tasks[id];if(!o)return;const t=clean(o);if(t.repeat){if(!d)return;t.sc={...(t.sc||{})};const x={...(t.sc[d]||{})};x[sid]?delete x[sid]:x[sid]=1;t.sc[d]=x;const lim=addD(todayS(),-40);for(const k in t.sc)if(k<lim)delete t.sc[k]}else{const s=(t.subs||[]).find(s=>s.id===sid);if(s)s.done=!s.done}
 saveTask(t);if(!isDone(t,d)&&t.subs.every(s=>subOn(t,s,d)))toast('Todas las subtareas hechas. Ya puedes completar «'+t.title+'».')}
const leftTxt=d=>{const n=diffD(todayS(),d);return n<=0?'Hoy':n===1?'Mañana':n+' días'};
const countdowns=()=>A().filter(t=>t.cd&&!t.repeat&&t.date&&t.date>=todayS()&&!t.done&&!isPast(t,t.date)).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
function overdue(){const td=todayS(),r=[];for(const t of T()){if(t.repeat){const d=missed(t);if(d)r.push({t,d,over:true})}else if(t.date&&t.date<td&&!t.done)r.push({t,d:t.date,over:true})}return r}
function sortItems(a){return a.sort((x,y)=>(isDone(x.t,x.d)-isDone(y.t,y.d))||((y.t.must?1:0)-(x.t.must?1:0))||((x.t.time||'99')<(y.t.time||'99')?-1:(x.t.time||'99')>(y.t.time||'99')?1:0)||((y.t.diff||1)-(x.t.diff||1))||(x.t.created-y.t.created))}
function todayItems(){return sortItems([...overdue(),...itemsOn(todayS())])}
function describeRep(r,t){if(!r)return'';switch(r.type){case'daily':return'Cada día';case'weekdays':return'Entre semana';case'weekly':return(r.every>1?'Cada '+r.every+' semanas: ':'Cada ')+[1,2,3,4,5,6,0].filter(x=>(r.days||[]).includes(x)).map(x=>DIA[x].slice(0,3)).join(', ');case'interval':return'Cada '+r.n+' días';case'monthly':return'Cada mes, día '+(r.day||(t&&+t.date.slice(8)));case'perweek':return r.n+' veces por semana'}return''}

/* ---------- rachas, rangos y estadísticas ---------- */
/* un evento completado suma como una tarea hecha; uno sin completar no resta */
function dayEval(d){
 const its=[];for(const t of A())if(isEv(t)&&isDone(t,d)&&occurs(t,d))its.push(t);for(const t of T()){if(t.repeat?.type==='perweek')continue;if(t.created&&ds(t.created)>d)continue;if(occurs(t,d))its.push(t)}
 if(!its.length)return null;
 const ok=t=>isEv(t)||(t.repeat?!!t.comp?.[d]:(t.done&&t.doneAt&&ds(t.doneAt)<=d));
 const done=its.filter(ok);const st=S.meta.settings;let res;
 if(st.rule==='pct')res=done.length/its.length*100>=st.pct;
 else{const m=its.filter(t=>t.must);res=m.length?m.every(ok):done.length>0}
 const all=done.length===its.length;
 let morning=false;if(all){morning=done.some(t=>!isEv(t))&&done.every(t=>{const ts=t.repeat?t.comp[d]:t.doneAt;return typeof ts==='number'&&ds(ts)===d&&new Date(ts).getHours()<12})}
 return{ok:res,total:its.length,done:done.length,morning};
}
function habitStreak(t){
 if(!t.repeat)return 0;const td=todayS();
 if(t.repeat.type==='perweek'){let n=0,ws=wkStart(td);const cnt=w=>{let c=0;for(let i=0;i<7;i++)if(t.comp?.[addD(w,i)])c++;return c};if(cnt(ws)>=t.repeat.n)n++;ws=addD(ws,-7);for(let k=0;k<104&&ws>=wkStart(t.date);k++,ws=addD(ws,-7)){if(cnt(ws)>=t.repeat.n)n++;else break}return n}
 let n=0,d=td;if(occurs(t,d)){if(t.comp?.[d])n++}d=addD(d,-1);
 for(let k=0;k<800&&d>=t.date;k++,d=addD(d,-1)){if(!occurs(t,d))continue;if(t.comp?.[d])n++;else break}
 return n;
}
let memo=null;
function stats(){
 if(memo)return memo;
 const td=todayS(),y=addD(td,-1);let streak=0,best=0,fr=0,used=0,morning=0;const frozen=new Set(),okDays=new Set();
 let d=S.meta.created||td;if(diffD(d,td)>1100)d=addD(td,-1100);
 for(;d<=y;d=addD(d,1)){const r=dayEval(d);if(!r)continue;if(r.morning)morning++;
  if(r.ok){streak++;okDays.add(d);if(streak>best)best=streak;if(streak%7===0)fr=Math.min(3,fr+1)}
  else if(fr>0){fr--;used++;frozen.add(d)}else streak=0}
 const tr=dayEval(td);const okT=!!tr?.ok;if(tr?.morning)morning++;if(okT)okDays.add(td);
 const cur=streak+(okT?1:0);best=Math.max(best,cur);
 let total=0,hard=0,hb=0;const per={};
 for(const t of A()){
  if(t.repeat){for(const k in t.comp||{}){total++;per[k]=(per[k]||0)+1;if(t.diff===3)hard++}const h=isEv(t)?0:habitStreak(t);if(h>hb)hb=h}
  else if(t.done){total++;if(t.diff===3)hard++;const k=ds(t.doneAt||Date.now());per[k]=(per[k]||0)+1}}
 let wk=0;for(const k in per){if(dow(k)===6){const n=per[k]+(per[addD(k,1)]||0);if(n>wk)wk=n}else if(dow(k)===0&&!per[addD(k,-1)]){if(per[k]>wk)wk=per[k]}}
 memo={streak:cur,best,fr,used,frozen,okDays,okT,today:tr,atRisk:!!tr&&!okT,total,hard,habitBest:hb,per,morning,weekendMax:wk,planned:Object.keys(S.meta.planned||{}).length,focus:S.meta.focus||0};
 return memo;
}
const ACH=[
 ['primer','Primer paso','Completa tu primera tarea',s=>s.total>=1],['hab21','Hábito formado','21 seguidas en una tarea repetitiva',s=>s.habitBest>=21],
 ['madr','Madrugador','Termina todo el día antes de las 12',s=>s.morning>=1],['madr10','Alondra','10 días terminados antes de las 12',s=>s.morning>=10],
 ['finde','Fin de semana activo','5 tareas en un mismo fin de semana',s=>s.weekendMax>=5],['plan5','Planificador','Planifica tu día 5 veces',s=>s.planned>=5],
 ['foco1','Concentrado','Termina una sesión de foco',s=>s.focus>=1],['foco25','Modo monje','25 sesiones de foco',s=>s.focus>=25],
 ['comod','Salvado por la campana','Un comodín salva tu racha',s=>s.used>=1],['dur','Sin miedo','Completa 10 tareas difíciles',s=>s.hard>=10]];
/* rangos: nombre y colores de la medalla */
const RK=[['Madera','#5E3A1E','#9A6437','#C4905A','#FFF3E2'],['Hierro','#3B4048','#6B727D','#9AA2AE','#FFFFFF'],['Bronce','#7A3F17','#C0703A','#E7A06C','#4A2206'],['Plata','#7C8694','#B9C2CE','#EEF2F7','#3C4552'],['Oro','#A86F00','#F2B51D','#FFE08A','#5E3D00'],['Platino','#3F7F8C','#8FD0D8','#DDF7F8','#164650'],['Diamante','#1F66C9','#5FB2FF','#CFEAFF','#0B3A80'],['Rubí','#8E0B2B','#DB1F48','#FF8DA1','#FFFFFF']];
const LV={dias:[3,7,14,30,60,100,200,365],tareas:[10,50,100,250,500,1000,2500,5000]};
const nf=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.');
const rankCalc=(k,s)=>LV[k].filter(x=>(k==='dias'?s.best:s.total)>=x).length-1;
/* un rango ganado no se pierde, aunque luego se borren tareas */
const rankOf=(k,s)=>{let i=rankCalc(k,s);for(let j=RK.length-1;j>i;j--)if(S.meta.seen.includes('rk-'+k+'-'+j))i=j;return i};
const medal=(k,i,on,w)=>{const m=RK[i],d=k==='dias';return `<svg class="medal ${on?'':'off'}" width="${w}" height="${Math.round(w*52/48)}" viewBox="0 0 48 52" aria-hidden="true"><path d="M24 1l22 12.5v25L24 51 2 38.5v-25z" fill="${m[1]}"/><path d="M24 7l17 9.5v19L24 45 7 35.5v-19z" fill="${m[2]}"/><path d="M24 7l17 9.5L7 35.5v-19z" fill="${m[3]}" opacity=".6"/><path d="${d?FL:'M5 12.5l4.5 4.5L19 7.5'}" transform="translate(13.2 15) scale(.9)" fill="${d?m[4]:'none'}" stroke="${d?'none':m[4]}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
function openRank(k,i){const n=LV[k][i],nx=RK[i+1],u=k==='dias'?' días':' tareas';
 modal(`<div class="win">${medal(k,i,true,148)}<span>Nuevo rango</span><h2>${RK[i][0]}</h2><p>${k==='dias'?'Llevas '+nf(n)+' días de racha.':'Has completado '+nf(n)+' tareas.'} ${nx?'El siguiente es '+nx[0]+', a '+(k==='dias'?'los ':'las ')+nf(LV[k][i+1])+u+'.':'Es el rango más alto.'}</p><button type="button" class="btn" autofocus>Seguir</button></div>`,(m,close)=>{m.querySelector('.btn').onclick=close})}

/* ---------- añadir rápido en lenguaje natural ---------- */
const WD={domingo:0,domingos:0,lunes:1,martes:2,'miércoles':3,miercoles:3,jueves:4,viernes:5,'sábado':6,sabado:6,'sábados':6,sabados:6};
const WDR='lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bados?|domingos?';
function parseQuick(txt,base){
 let s=' '+txt+' ';const o={date:null,time:'',dur:0,pre:null,repeat:null,must:false,list:null,diff:1,tp:null,cd:false};const td=todayS();
 const NUM={dos:2,tres:3,cuatro:4};let every=0;
 const take=(re,fn)=>{s=s.replace(re,(...m)=>{fn(m);return' '})};
 take(/\s#([^\s#]+)(?=\s)/,m=>{const k=m[1].toLowerCase();const l=S.meta.lists.find(l=>l.name.toLowerCase()===k||l.name.toLowerCase().startsWith(k));if(l)o.list=l.id});
 take(/\s!{1,3}(?=\s)/,()=>o.must=true);
 take(/\s(dif[ií]cil)(?=\s)/i,()=>o.diff=3);
 take(/\s(cada d[ií]a|todos los d[ií]as|diariamente|a diario)(?=\s)/i,()=>o.repeat={type:'daily'});
 take(/\s(entre semana|d[ií]as laborables|de lunes a viernes)(?=\s)/i,()=>o.repeat={type:'weekdays'});
 take(/\s(?:av[ií]same|avisar|aviso)\s(\d+)\s?(min(?:utos)?|h(?:oras?)?|d[ií]as?)\santes(?=\s)/i,m=>o.pre=+m[1]*(/^m/i.test(m[2])?1:/^h/i.test(m[2])?60:1440));
 s=s.replace(new RegExp('\\s(?:de|desde las)\\s(\\d{1,2})(?::(\\d{2}))?h?\\s(?:a|hasta las)\\s(\\d{1,2})(?::(\\d{2}))?h?(\\sde la (?:tarde|noche|mañana))?(?=\\s)(?!\\sde (?:'+MES.join('|')+'))','i'),(all,a,am,b,bm,q)=>{let x=+a,y=+b;if(x>23||y>24||+(am||0)>59||+(bm||0)>59)return all;const pm=/tarde|noche/i.test(q||'');if(pm){if(x<12)x+=12;if(y<12)y+=12}else if(!q&&x>=1&&x<=7){x+=12;if(y<=12)y+=12}else if(y<x&&y<12)y+=12;const i=x*60+ +(am||0),j=y*60+ +(bm||0);if(j<=i)return all;o.time=hmOf(i);o.dur=j-i;return' '});
 take(/\sdurante (\d+|una|media|dos|tres) ?(horas?|h|min(?:utos)?)( y media)?(?=\s)/i,m=>{const n=m[1].toLowerCase()==='una'?1:m[1].toLowerCase()==='media'?.5:NUM[m[1].toLowerCase()]||+m[1];o.dur=Math.round(n*(/^h/i.test(m[2])?60:1)+(m[3]?30:0))});
 take(/\scada (\d+|dos|tres|cuatro) semanas(?=\s)/i,m=>every=NUM[m[1].toLowerCase()]||+m[1]);
 take(/\ssemanas alternas(?=\s)/i,()=>every=2);
 take(/\scada (\d+) d[ií]as(?=\s)/i,m=>o.repeat={type:'interval',n:+m[1]});
 take(/\s(\d+) veces (?:por|a la|cada) semana(?=\s)/i,m=>o.repeat={type:'perweek',n:+m[1]});
 take(/\s(cada mes|mensualmente|todos los meses)(?=\s)/i,()=>o.repeat={type:'monthly'});
 take(new RegExp('\\s(?:cada|todos los|los) ((?:'+WDR+')(?:\\s*(?:,|y)\\s*(?:'+WDR+'))*)(?=\\s)','i'),m=>{const days=[...new Set(m[1].toLowerCase().split(/\s*(?:,|y)\s*/).map(w=>WD[w]).filter(x=>x!=null))];o.repeat={type:'weekly',days}});
 take(/\s(?:a las\s)?(\d{1,2})[:.](\d{2})\s?(h|pm|am)?(?=\s)/i,m=>{let h=+m[1];if(m[3]&&m[3].toLowerCase()==='pm'&&h<12)h+=12;if(h<24&&+m[2]<60)o.time=p2(h)+':'+m[2]});
 take(/\sa las (\d{1,2})(?:\s(de la tarde|de la noche|de la mañana|pm|am))?(?=\s)/i,m=>{let h=+m[1];const q=(m[2]||'').toLowerCase();if((q.includes('tarde')||q.includes('noche')||q==='pm')&&h<12)h+=12;if(!q&&h>=1&&h<=7)h+=12;if(h<24)o.time=p2(h)+':00'});
 take(/\s(\d{1,2})h(?=\s)/i,m=>{if(+m[1]<24)o.time=p2(+m[1])+':00'});
 take(/\spasado mañana(?=\s)/i,()=>o.date=addD(td,2));
 take(/\smañana(?=\s)/i,()=>o.date=addD(td,1));
 take(/\shoy(?=\s)/i,()=>o.date=td);
 take(/\sen (\d+) d[ií]as(?=\s)/i,m=>o.date=addD(td,+m[1]));
 take(/\s(?:la )?semana que viene(?=\s)/i,()=>o.date=addD(wkStart(td),7));
 take(new RegExp('\\s(?:el\\s)?(?:pr[oó]ximo\\s)?('+WDR+')(?=\\s)','i'),m=>{const w=WD[m[1].toLowerCase()];const t0=dow(td);o.date=addD(td,((w-t0+7)%7)||7)});
 take(/\s(?:el\s)?(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?(?=\s)/,m=>{let y=m[3]?+m[3]:new Date().getFullYear();if(y<100)y+=2000;const c=y+'-'+p2(+m[2])+'-'+p2(+m[1]);o.date=(!m[3]&&c<td)?(y+1)+c.slice(4):c});
 take(new RegExp('\\s(?:el\\s)?(?:d[ií]a\\s)?(\\d{1,2}) de ('+MES.join('|')+')(?: de (\\d{4}))?(?=\\s)','i'),m=>{let y=m[3]?+m[3]:new Date().getFullYear();const c=y+'-'+p2(MES.indexOf(m[2].toLowerCase())+1)+'-'+p2(+m[1]);o.date=(!m[3]&&c<td)?(y+1)+c.slice(4):c});
 o.title=s.replace(/\s+/g,' ').replace(/\s,/g,',').trim();
 if(every>0){if(o.repeat?.type==='weekly')o.repeat.every=every;else o.repeat={type:'weekly',days:[dow(o.date||base||td)],every}}
 if(o.repeat?.type==='weekly'&&!o.date){let d=base||td;for(let i=0;i<7&&!o.repeat.days.includes(dow(d));i++)d=addD(d,1);o.date=d}
 if(!o.date)o.date=o.repeat?(base||td):base;
 if(!o.date&&o.time)o.date=td;
 if(o.repeat?.type==='monthly')o.repeat.day=+o.date.slice(8);
 if(/^(clase|laboratorio|examen|parcial|reuni[oó]n|cita|seminario|tutor[ií]a|cumple(años)?|concierto|partido|evento|viaje)(\s|$)/i.test(o.title))o.tp='ev';
 if(/^(examen|parcial|entrega|entregar)(\s|$)/i.test(o.title))o.cd=true;
 if(ui.qo.tp!=null)o.tp=ui.qo.tp||null;if(ui.qo.cd!=null)o.cd=ui.qo.cd;
 if(!o.date){o.tp=null;o.cd=false}if(o.repeat)o.cd=false;if(o.tp==='ev'){o.must=false;o.diff=1}
 return o;
}
function chipsFor(o){const c=[];if(o.date)c.push(ic('cal')+esc(fmtShort(o.date)));if(o.time)c.push(ic('clock')+tm(o));if(o.pre>0)c.push(ic('bell')+preTxt(o.pre));if(o.repeat)c.push(ic('repeat')+esc(describeRep(o.repeat,{date:o.date||todayS()})));if(o.list)c.push('<i class="dot" style="--c:'+esc(listOf(o.list).color)+'"></i>'+esc(listOf(o.list).name));if(o.must)c.push('Imprescindible');if(o.diff===3)c.push('Difícil');const b=o.date?`<button type="button" class="chip" data-a="qtp" title="Pulsa para cambiar entre tarea y evento">${ic(o.tp?'cal':'check')}${o.tp?'Evento':'Tarea'}</button>`:'';
 const e=o.date&&!o.repeat&&(o.cd||o.date>addD(todayS(),1))?`<button type="button" class="chip ${o.cd?'':'off'}" data-a="qcd" aria-pressed="${!!o.cd}">${ic('flag')}${o.cd?'Con cuenta atrás':'Añadir cuenta atrás'}</button>`:'';
 return b+c.map(x=>'<span class="chip">'+x+'</span>').join('')+e}
const PRE=[[0,'A la hora'],[10,'10 minutos antes'],[30,'30 minutos antes'],[60,'1 hora antes'],[1440,'1 día antes'],[-1,'Sin aviso']];
const preTxt=n=>PRE.find(p=>p[0]===n)?.[1]||(n%1440===0?n/1440+' días antes':n%60===0?n/60+' horas antes':n+' minutos antes');
const preOf=t=>t.pre??(isEv(t)?10:0);

/* ---------- guardado: en el dispositivo y en tu nube ---------- */
let col=null,synced=false,syncState='local',metaTimer=0,lastSnap=null;const pend=new Map();
const clean=o=>JSON.parse(JSON.stringify(o));
function persist(){if(!isPost)lsSet('racha.v1',{tasks:S.tasks,meta:S.meta})}
/* el post-it no guarda nada: pasa el cambio a la ventana principal */
const relay=m=>{if(isPost)host.peer.send(m);return isPost};
function shareState(){if(host.peer&&!isPost)host.peer.send({op:'state',tasks:S.tasks,meta:S.meta,alerts})}
function qw(id,fn){if(!col)return;pend.set(id,(pend.get(id)||0)+1);fn();setTimeout(()=>{pend.set(id,pend.get(id)-1);if(lastSnap&&!pend.get(id))merge()},500)}
function saveTask(t,quiet){t.upd=Date.now();S.tasks[t.id]=t;if(!relay({op:'save',t:clean(t)})){persist();qw(t.id,()=>col.set(t.id,clean({...t,kind:'task'})))}changed(quiet)}
function removeTask(id){delete S.tasks[id];if(!relay({op:'remove',id})){persist();qw(id,()=>col.remove(id))}changed()}
let metaDirty=false;
const pushMeta=()=>{clearTimeout(metaTimer);if(!metaDirty||!col)return;metaDirty=false;qw('meta',()=>col.set('meta',clean({...S.meta,kind:'meta'})))};
function saveMeta(quiet){if(!relay({op:'meta',meta:clean(S.meta)})){persist();if(col){clearTimeout(metaTimer);metaDirty=true;metaTimer=setTimeout(pushMeta,500)}}changed(quiet)}
function merge(){
 const remote={};let rmeta=null;for(const k in lastSnap.docs){const v=lastSnap.docs[k];if(k==='meta')rmeta=v;else if(v.kind==='task')remote[k]=v}
 const last=lsGet('racha.lastSync',0);
 if(!synced){synced=true;
  for(const t of A())if(!remote[t.id]&&(t.upd||0)>last)qw(t.id,()=>col.set(t.id,clean({...t,kind:'task'})));
  if(!rmeta)qw('meta',()=>col.set('meta',clean({...S.meta,kind:'meta'})));
 }
 let ch=false;
 for(const k in remote){if(pend.get(k))continue;const v={...remote[k]};delete v.kind;if(!same(S.tasks[k],v)){S.tasks[k]=clean(v);ch=true}}
 for(const k of Object.keys(S.tasks)){if(!remote[k]&&!pend.get(k)&&(S.tasks[k].upd||0)<=last){delete S.tasks[k];ch=true}}
 if(rmeta&&!pend.get('meta')&&!metaDirty){const m=normMeta(rmeta);if(!same(m,S.meta)){S.meta=m;ch=true}}
 persist();if(ch)changed(true,true);
}
const sortKeys=v=>Array.isArray(v)?v.map(sortKeys):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,sortKeys(v[k])])):v;
const same=(a,b)=>JSON.stringify(sortKeys(a))===JSON.stringify(sortKeys(b));
function initDb(){
 col=host.cloud.items(ui.user.uid,e=>{console.error(e);syncState=e?.code==='permission-denied'?'denied':'err';drawSync()});
 syncState='wait';drawSync();
 col.listen(s=>{
  if(s.offline){syncState=synced||lsGet('racha.lastSync',0)?'slow':'wait';drawSync();return}
  lastSnap=s;merge();lsSet('racha.lastSync',Date.now());syncState='ok';drawSync();
 });
}
function drawSync(){const tx={local:'Guardado en este dispositivo',wait:'Conectando con tu nube…',slow:'Sin conexión: se sincronizará al volver',ok:'Guardado y sincronizado',err:'No se pudo sincronizar: guardado en este dispositivo',denied:'Tu nube rechaza el acceso: revisa las reglas de Firestore'}[syncState];document.querySelectorAll('#sync,#sync2').forEach(e=>e.textContent=tx)}

/* ---------- cuenta ---------- */
function openLogin(){
 modal(`<h2>Entra en tu nube</h2><form class="acc" id="a-f"><p class="hint" style="margin:0">Usa el correo y la contraseña del usuario que creaste en Firebase. Solo se piden la primera vez.</p>
 <label class="fld"><span>Correo</span><input type="email" id="a-e" autocomplete="username" required autofocus></label><label class="fld"><span>Contraseña</span><input type="password" id="a-p" autocomplete="current-password" required></label>
 <p class="err" id="a-err" role="alert"></p><button type="button" class="lnk" id="a-r">He olvidado la contraseña</button>
 <div class="acts" style="margin:0"><button type="button" class="btn ghost" id="a-c">Ahora no</button><button type="submit" class="btn" id="a-ok">Entrar</button></div></form>`,(m,close)=>{
  const g=s=>m.querySelector(s);g('#a-c').onclick=()=>{lsSet('racha.nologin',1);close();renderMain()};
  g('#a-r').onclick=async()=>{const e=g('#a-e').value;if(!e){g('#a-err').textContent='Escribe primero tu correo.';return}try{await host.cloud.reset(e);g('#a-err').textContent='Si ese usuario existe, te llegará un correo para cambiarla.'}catch(x){g('#a-err').textContent=host.errText(x)}};
  g('#a-f').addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();const b=g('#a-ok');b.disabled=true;b.textContent='Entrando…';g('#a-err').textContent='';
   try{await host.cloud.signIn(g('#a-e').value,g('#a-p').value);close();toast('Sesión iniciada')}catch(x){g('#a-err').textContent=host.errText(x);b.disabled=false;b.textContent='Entrar'}})})}
async function logout(){
 const c=await ask('Cerrar sesión','Las tareas se quitan de este dispositivo y siguen en tu nube.',[['ok','Cerrar sesión']]);if(!c)return;
 pushMeta();if(!await host.cloud.signOut()){toast('Hay cambios sin subir. Conéctate a internet y prueba otra vez.');return}
 for(const k of ['racha.v1','racha.lastSync','racha.uid','racha.alerts','racha.notified'])localStorage.removeItem(k);location.reload()}
function onUser(u){
 ui.user=u;
 if(u&&!col){const prev=lsGet('racha.uid',null);
  if(prev&&prev!==u.uid){for(const k of ['racha.v1','racha.lastSync','racha.alerts','racha.notified'])localStorage.removeItem(k);lsSet('racha.uid',u.uid);location.reload();return}
  lsSet('racha.uid',u.uid);initDb()}
 if(!u&&!lsGet('racha.nologin',0)&&!$('#a-f'))openLogin();
 renderMain();drawSync()}
const hostBanner=()=>isPost?'':(ui.upd?`<div class="banner"><p>${ui.upd.url?'Hay una versión nueva de Racha ('+esc(ui.upd.version)+').':'La versión nueva de Racha está lista.'}</p>${ui.upd.url?`<a class="btn sm" href="${esc(ui.upd.url)}" target="_blank" rel="noopener">Descargar</a>`:'<button type="button" class="btn sm" data-a="restart">Reiniciar y actualizar</button>'}</div>`:'')
 +(host.mobile&&ui.nperm&&ui.nperm!=='granted'?`<div class="banner"><p>Activa los avisos para que Racha te recuerde las tareas aunque esté cerrada.</p><button type="button" class="btn sm" data-a="mperm">Activar</button></div>`:'')
 +(ui.authReady&&!ui.user?`<div class="banner"><p>Entra con tu cuenta para tener lo mismo en el PC y en el móvil.</p><button type="button" class="btn sm" data-a="login">Entrar</button></div>`:'');

/* ---------- acciones ---------- */
function changed(quiet,remote){memo=null;shareState();planMobile();
 const ae=document.activeElement;const typing=remote&&ae&&ae.closest&&ae.closest('#main,#layer')&&ae.id!=='qi'&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName);
 if(isPost){}else if(!typing)render();else{ae.addEventListener('blur',()=>render(),{once:true})}
 renderPostit();updTray();if(!isPost)checkAch(quiet);
}
function toggle(id,d){
 const t=S.tasks[id];if(!t||(t.repeat&&(!d||(!occurs(t,d)&&!t.comp?.[d]))))return;const before=clean(t);const wasOk=stats().okT;
 if(t.repeat){t.comp={...(t.comp||{})};if(t.comp[d])delete t.comp[d];else t.comp[d]=Date.now()}
 else{t.done=!t.done;t.doneAt=t.done?Date.now():null}
 alerts=alerts.filter(x=>!(x.id===id&&(!t.repeat||x.d===d)));saveAlerts();
 saveTask(t);
 const s=stats();
 if(isDone(t,d)){
  if(!wasOk&&s.okT){toast('Día completado. Racha: '+s.streak+(s.streak===1?' día':' días'),()=>saveTask(before));notify('Día completado. Tu racha sube a '+s.streak+'.');pulse()}
  else toast(isEv(t)?'Evento completado':'Tarea hecha',()=>saveTask(before));
 }
}
function pulse(){document.querySelectorAll('.stk .fla,.pill .fla,.ph .fl').forEach(e=>{e.classList.remove('pulse');void e.offsetWidth;e.classList.add('pulse')})}
function addQuick(txt,base){
 const o=parseQuick(txt,base);if(!o.title){toast('Escribe un título para la tarea.');return null}
 let list=o.list;if(!list&&ui.view.startsWith('lista:'))list=ui.view.slice(6);
 const t={id:nid(),title:o.title,notes:'',list:list||S.meta.lists[0].id,date:o.date||null,time:o.time,must:o.must,diff:o.diff,repeat:o.repeat,dur:o.dur||0,pre:o.pre,tp:o.tp,cd:o.cd,subs:[],comp:{},skips:[],done:false,doneAt:null,created:Date.now(),post:0};
 ui.qo={};saveTask(t);toast((o.tp?'Evento añadido':'Tarea añadida')+(t.date?forDay(t.date):''),()=>removeTask(t.id));return t;
}
function postpone(id){const t=S.tasks[id];if(!t||t.repeat)return;const before=clean(t);const nd=addD(todayS()>t.date?todayS():t.date,1);t.date=nd;t.post=(t.post||0)+1;saveTask(t);toast('Movida a '+fmtShort(nd).toLowerCase(),()=>saveTask(before))}
function checkAch(quiet){const s=stats(),seen=S.meta.seen,nw=ACH.filter(a=>a[3](s)&&!seen.includes(a[0])),add=nw.map(a=>a[0]),ups=[];
 for(const k in LV){const i=rankCalc(k,s);let up=false;for(let j=0;j<=i;j++)if(!seen.includes('rk-'+k+'-'+j)){add.push('rk-'+k+'-'+j);up=j===i}if(up)ups.push([k,i])}
 if(!add.length)return;S.meta.seen=[...seen,...add];
 if(!quiet){nw.slice(0,3).forEach(a=>{toast('Logro desbloqueado: '+a[1]);notify('Logro desbloqueado: '+a[1]+'. '+a[2]+'.')});
  ups.forEach(([k,i])=>{openRank(k,i);notify('Nuevo rango: '+RK[i][0]+'.')})}
 saveMeta(true);
}

/* ---------- toasts y modales ---------- */
function toast(msg,undo){const el=document.createElement('div');el.className='toast';el.innerHTML='<span></span>'+(undo?'<button type="button">Deshacer</button>':'');el.firstChild.textContent=msg;
 if(undo)el.querySelector('button').onclick=()=>{undo();el.remove()};$('#toasts').appendChild(el);setTimeout(()=>el.remove(),undo?6000:3500);
 const ts=$('#toasts');while(ts.children.length>2)ts.firstChild.remove()}
function modal(html,onMount,cls){const ov=document.createElement('div');ov.className='ov '+(cls||'');ov.innerHTML='<div class="mod" role="dialog" aria-modal="true">'+html+'</div>';
 ov.addEventListener('mousedown',e=>{if(e.target===ov)close()});const close=()=>{ov.remove();document.removeEventListener('keydown',k)};const k=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',k);
 $('#toasts').replaceChildren();$('#layer').appendChild(ov);onMount&&onMount(ov.firstChild,close);const f=ov.querySelector('[autofocus]');f&&f.focus();return close}
function ask(title,text,opts){return new Promise(res=>{modal('<h2>'+esc(title)+'</h2><p>'+esc(text)+'</p><div class="acts">'+opts.map((o,i)=>'<button type="button" class="btn '+(o[2]||'alt')+'" data-i="'+i+'">'+esc(o[1])+'</button>').join('')+'<button type="button" class="btn ghost" data-i="-1">Cancelar</button></div>',(m,close)=>{m.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;close();res(i<0?null:opts[i][0])})})})}

/* ---------- editor de tareas y eventos ---------- */
const single=(t,occ,extra)=>{const was=t.comp?.[occ];return{...clean(t),id:nid(),repeat:null,end:null,comp:{},skips:[],omit:{},sc:{},date:occ,done:!!was,doneAt:was||null,post:0,subs:(t.subs||[]).map(s=>({...s,done:subOn(t,s,occ)})),...extra}};
function detach(t0,occ,nt){const base=clean(t0);base.skips=[...(base.skips||[]),occ];if(base.comp)delete base.comp[occ];saveTask(base,true);saveTask(nt)}
function moveTo(id,occ,o){const t0=S.tasks[id];if(!t0)return;const before=clean(t0);const when=x=>fmtShort(x.date).toLowerCase()+(x.time?' · '+tm(x):'');
 if(t0.repeat){const nt=single(t0,occ,o);detach(t0,occ,nt);toast('Solo este día: '+when(nt),()=>{removeTask(nt.id);saveTask(before)});return}
 const t={...clean(t0),...o};if(!isEv(t)&&t0.date&&t.date>t0.date)t.post=(t.post||0)+1;saveTask(t);toast((isEv(t)?'Movido a ':'Movida a ')+when(t),()=>saveTask(before))}
/* horas: tiras que se deslizan y, además, escribir. fs: [[clave, etiqueta]]; v: valores 'HH:MM' o ''; set cambia v; done avisa al cerrar */
const readHm=t=>{const m=t.trim().match(/^(\d{1,2})(?:\s*[:.h]\s*(\d{0,2})|(\d{2}))?$/i);if(!m)return null;const h=+m[1],n=+(m[2]||m[3]||0);return h<24&&n<60?h*60+n:null};
function timeFields(el,fs,v,set,{done,must,start}={}){
 let open=null,ix=[0,0],timers=[];
 el.innerHTML=`<div class="tfg">${fs.map(([k,l])=>`<div><div class="lab">${l}</div><div class="tf" data-f="${k}"><input type="text" inputmode="numeric" autocomplete="off" placeholder="Sin hora" aria-label="${l}, escribe la hora"><button type="button" aria-expanded="false" aria-label="${l}, elegir la hora en tiras">${ic('down')}</button></div></div>`).join('')}</div><div class="tm" hidden></div>`;
 const menu=el.querySelector('.tm'),cur=()=>v[open]?mins(v[open]):0;
 const align=()=>menu.querySelectorAll('.wc').forEach((w,n)=>{if(Math.round(w.scrollTop/44)!==ix[n])w.scrollTop=ix[n]*44});
 const draw=()=>{el.querySelectorAll('.tf').forEach(f=>{const i=f.firstChild,k=f.dataset.f;f.classList.toggle('on',k===open);f.lastChild.setAttribute('aria-expanded',k===open);if(document.activeElement!==i||!i.dataset.typing)i.value=v[k]||''});
  menu.hidden=!open;if(!open)return;const c=cur();ix=[Math.floor(c/60),Math.min(11,Math.round(c%60/5))];
  menu.querySelectorAll('.wc').forEach((w,n)=>w.querySelectorAll('button').forEach((b,i)=>{const on=i===ix[n];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=p2(n?on?c%60:i*5:i)}));align()};
 const pick=(n,i)=>{const c=cur();set(open,hmOf(n?Math.floor(c/60)*60+i*5:i*60+c%60));draw()};
 const shut=()=>{const k=open;open=null;draw();if(k)done?.(k)};
 const show=k=>{if(open===k)return;const was=open;open=k;if(!v[k])set(k,start?start(k):'09:00');
  if(!was)menu.innerHTML=`<div class="tfg"><span class="lab">Hora</span><span class="lab">Minutos</span></div><div class="wh"><i></i><b>:</b><div class="tfg">${[24,12].map((c,n)=>`<div class="wc" data-w="${n}" role="group" aria-label="${n?'Minutos':'Hora'}">${[...Array(c)].map((_,i)=>`<button type="button" data-i="${i}"></button>`).join('')}</div>`).join('')}</div></div><div class="ft">${must?'':'<button type="button" class="chipb no">Sin hora</button>'}<button type="button" class="chipb ok">Listo</button></div>`;
  draw();if(!was){menu.querySelectorAll('.wc').forEach((w,n)=>w.onscroll=()=>{clearTimeout(timers[n]);timers[n]=setTimeout(()=>{if(!open||!w.isConnected)return;const i=Math.max(0,Math.min(n?11:23,Math.round(w.scrollTop/44)));if(i!==ix[n])pick(n,i)},90)});menu.scrollIntoView({block:'nearest'})}};
 menu.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i)pick(+b.parentNode.dataset.w,+b.dataset.i);else{if(b.classList.contains('no'))set(open,'');shut()}};
 el.querySelectorAll('.tf').forEach(f=>{const k=f.dataset.f,i=f.firstChild;f.lastChild.onclick=()=>open===k?shut():show(k);
  i.onclick=()=>{if(!narrow())show(k)};i.onfocus=()=>i.select();
  i.oninput=()=>{i.dataset.typing=1;const m=readHm(i.value);if(m!=null)set(k,hmOf(m));else if(!i.value.trim()&&!must)set(k,'');draw()};
  i.onblur=()=>{const ty=i.dataset.typing;delete i.dataset.typing;i.value=v[k]||'';if(ty&&!open)done?.(k)};
  i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();i.blur();shut()}}});
 draw();return{draw,close:shut}}

function openEditor(id,occ,preset){
 const t0=id?S.tasks[id]:{id:null,title:'',notes:'',list:(ui.view.startsWith('lista:')?ui.view.slice(6):S.meta.lists[0].id),date:todayS(),time:'',must:false,diff:1,repeat:null,subs:[],comp:{},skips:[],...preset};
 if(!t0)return;const t=clean(t0);let r=t.repeat||{type:'none'};let days=r.days?[...r.days]:[dow(t.date||todayS())];
 let tp=t.tp||'',tpSet=!!id||!!t.tp;let subs=clean(t.subs||[]).map(s=>({...s,done:subOn(t,s,occ)}));const p0=t.pre;
 let date=t.date||null,list=listOf(t.list).id,cal=false,cm=null;const hv={a:t.time||'',b:t.time&&t.dur?hmOf(mins(t.time)+t.dur):''};
 const sel=(i,l,o)=>`<label class="opl"><span>${l}</span><select id="${i}">${o.map(([v,x,a])=>`<option value="${v}" ${a||''}>${esc(x)}</option>`).join('')}</select></label>`;
 const html=`<div class="edf"><div class="edh"><h2 id="e-h"></h2><button type="button" class="rnd" id="e-can" aria-label="Cerrar">${ic('x')}</button></div>
 <input type="text" id="e-title" value="${esc(t.title)}" aria-label="Título" placeholder="¿Qué tienes que hacer?" ${id?'':'autofocus'}>
 <button type="button" class="sug" id="e-sug" hidden></button>
 ${t.repeat&&occ?`<p class="hint">Has abierto la del ${esc(fmtLong(occ).toLowerCase())}. Al guardar eliges si cambias solo ese día o toda la serie.</p>`:''}
 <div class="seg typ" role="group" aria-label="Tipo"><button type="button" data-tp="">Tarea</button><button type="button" data-tp="ev">Evento</button></div>
 <div id="e-day"></div><div id="e-tm"></div><div id="e-ls"></div>
 <div><label class="tg" data-task><span>Imprescindible<small>Cuenta para mantener la racha</small></span><input type="checkbox" id="e-must" ${t.must?'checked':''}></label>
 <label class="tg" id="e-cdl"><span>Cuenta atrás<small>Muestra en Hoy los días que faltan</small></span><input type="checkbox" id="e-cd" ${t.cd?'checked':''}></label></div>
 <div class="opt">${`<div>${sel('e-rep','Repetir',[['none','Nunca'],['daily','Cada día'],['weekdays','De lunes a viernes'],['weekly','Por semanas'],['interval','Cada varios días'],['monthly','Cada mes'],['perweek','Veces por semana','data-task']])}<div id="e-repx"></div></div>`}
 ${sel('e-pre','Aviso',[...PRE,...(p0>0&&!PRE.some(p=>p[0]===p0)?[[p0,preTxt(p0)]]:[])])}
 <div data-task>${sel('e-diff','Dificultad',[[1,'Fácil'],[2,'Media'],[3,'Difícil']])}</div>
 <div class="bx" data-task><span style="font-weight:600">Subtareas</span><ul class="subs" id="e-subs"></ul><input type="text" id="e-subn" placeholder="Añadir subtarea" enterkeyhint="done" aria-label="Añadir subtarea"></div>
 <label class="bx"><span style="font-weight:600">Notas</span><textarea id="e-notes" placeholder="Añadir notas">${esc(t.notes||'')}</textarea></label></div></div>
 <div class="edb">${id?`<button type="button" class="btn danger" id="e-del">Eliminar</button><button type="button" class="btn alt" id="e-foc" data-task aria-label="Empezar foco">${ic('timer')}Foco</button>`:''}<button type="button" class="btn" id="e-ok">Guardar</button></div>`;
 modal(html,(m,close)=>{
  const g=s=>m.querySelector(s);g('#e-diff').value=String(t.diff||1);g('#e-rep').value=r.type||'none';g('#e-pre').value=String(preOf(t));let preTouched=p0!=null;g('#e-pre').onchange=()=>preTouched=true;
  const drawTp=()=>{m.querySelectorAll('[data-tp]').forEach(b=>{b.classList.toggle('on',b.dataset.tp===tp);b.setAttribute('aria-pressed',b.dataset.tp===tp)});m.querySelectorAll('[data-task]').forEach(e=>e.hidden=tp==='ev');
   g('#e-h').textContent=id?(tp?'Evento':'Tarea'):(tp?'Nuevo evento':'Nueva tarea');
   if(!preTouched)g('#e-pre').value=tp==='ev'?'10':'0';if(tp==='ev'&&g('#e-rep').value==='perweek'){g('#e-rep').value='weekly';repx()}drawDay()};
  const setDate=d=>{date=d;if(!r.days&&d){days=[dow(d)];if(g('#e-rep').value==='weekly')repx()}cal=false;cm=null;drawDay()};
  const drawDay=()=>{const td=todayS(),rep=g('#e-rep').value!=='none',op=[[td,'Hoy'],[addD(td,1),'Mañana'],...(tp||rep?[]:[['','Sin fecha']])],oth=!!date&&!op.some(o=>o[0]===date);let h=`<div class="lab">${rep?'Desde el día':'Día'}</div><div class="cw">${op.map(([k,l])=>`<button type="button" class="chipb ${(date||'')===k?'on':''}" data-dd="${k}" aria-pressed="${(date||'')===k}">${l}</button>`).join('')}<button type="button" class="chipb ${oth?'on':''}" data-dcal aria-expanded="${cal}">${ic('cal')}${oth?esc(fmtLong(date))+(date.slice(0,4)!==td.slice(0,4)?' de '+date.slice(0,4):''):'Otro día'}</button></div>`;
   if(cal){const f=cm||(date||td).slice(0,8)+'01',st=wkStart(f),n=Math.ceil((diffD(st,f)+dim(f))/7)*7;h+=`<div class="dp"><div class="hd"><button type="button" class="rnd" data-dm="-1" aria-label="Mes anterior">${ic('left')}</button><b>${cap(MES[+f.slice(5,7)-1])} ${f.slice(0,4)}</b><button type="button" class="rnd" data-dm="1" aria-label="Mes siguiente">${ic('right')}</button></div><div class="dpg">${['L','M','X','J','V','S','D'].map(x=>`<span>${x}</span>`).join('')}${[...Array(n)].map((_,i)=>{const x=addD(st,i);return `<button type="button" data-dd="${x}" class="${x===date?'on':''} ${x===td?'tod':''} ${x.slice(0,7)!==f.slice(0,7)?'out':''}" aria-label="${esc(fmtLong(x))}" aria-pressed="${x===date}">${+x.slice(8)}</button>`}).join('')}</div></div>`}
   g('#e-day').innerHTML=h};
  g('#e-day').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.dm){const x=pd(cm||(date||todayS()).slice(0,8)+'01');x.setMonth(x.getMonth()+ +b.dataset.dm);cm=ds(x);drawDay()}else if(b.dataset.dd!=null)setDate(b.dataset.dd||null);else{cal=!cal;cm=null;drawDay()}};
  const drawLs=()=>{g('#e-ls').innerHTML=`<div class="lab">Lista</div><div class="cw">${S.meta.lists.map(l=>`<button type="button" class="chipb ${l.id===list?'on':''}" data-l="${esc(l.id)}" aria-pressed="${l.id===list}"><i class="dot" style="--c:${esc(l.color)}"></i>${esc(l.name)}</button>`).join('')}</div>`};drawLs();
  g('#e-ls').onclick=e=>{const b=e.target.closest('[data-l]');if(b){list=b.dataset.l;drawLs()}};
  const setT=(k,x)=>{if(k==='b'){hv.b=x;if(x&&!hv.a)hv.a=hmOf(mins(x)-60);return}const len=hv.a&&hv.b?(mins(hv.b)-mins(hv.a)+1440)%1440:tp==='ev'?60:0;hv.a=x;hv.b=x&&len?hmOf(mins(x)+len):''};
  const tf=timeFields(g('#e-tm'),[['a','Empieza'],['b','Termina']],hv,setT,{start:k=>k==='b'&&hv.a?hmOf(mins(hv.a)+60):'09:00'});
  g('.typ').onclick=e=>{const b=e.target.closest('[data-tp]');if(b){tp=b.dataset.tp;tpSet=true;drawTp()}};
  let sug=null;g('#e-title').addEventListener('input',e=>{ui.qo={};const o=parseQuick(e.target.value,date);
   if(!tpSet&&(o.tp||'')!==tp){tp=o.tp||'';drawTp()}if(!tpSet&&o.cd&&g('#e-rep').value==='none')g('#e-cd').checked=true;
   sug=!id&&o.title&&o.title!==e.target.value.replace(/\s+/g,' ').trim()?o:null;g('#e-sug').hidden=!sug;if(sug)g('#e-sug').innerHTML='<b>Rellenar:</b> '+esc([o.title,o.date&&fmtShort(o.date),tm(o),o.repeat&&describeRep(o.repeat,{date:o.date||todayS()}),o.list&&listOf(o.list).name,o.must&&'Imprescindible',o.pre>0&&'Aviso '+preTxt(o.pre)].filter(Boolean).join(' · '))});
  g('#e-sug').onclick=()=>{const o=sug;if(!o)return;g('#e-title').value=o.title;g('#e-sug').hidden=true;sug=null;if(o.time){hv.a=o.time;hv.b=o.dur?hmOf(mins(o.time)+o.dur):tp==='ev'?hmOf(mins(o.time)+60):''}if(o.list){list=o.list;drawLs()}if(o.must)g('#e-must').checked=true;if(o.diff>1)g('#e-diff').value=o.diff;
   if(o.pre!=null){preTouched=true;if(![...g('#e-pre').options].some(x=>+x.value===o.pre))g('#e-pre').add(new Option(preTxt(o.pre),o.pre));g('#e-pre').value=o.pre}
   if(o.repeat){r=o.repeat;if(r.days)days=[...r.days];if(r.type==='perweek'&&tp)r={type:'none'};g('#e-rep').value=r.type}date=o.date;repx();tf.draw();drawDay()};
  const repx=()=>{const v=g('#e-rep').value;const x=g('#e-repx');g('#e-cdl').hidden=v!=='none';if(v!=='none'&&!date)date=todayS();
   if(v==='weekly'){x.innerHTML='<label class="fld"><span>Frecuencia</span><select id="e-ev">'+[1,2,3,4].map(n=>`<option value="${n}" ${(r.every||1)===n?'selected':''}>${n===1?'Todas las semanas':'Cada '+n+' semanas'}</option>`).join('')+(r.every>4?`<option value="${+r.every}" selected>Cada ${+r.every} semanas</option>`:'')+'</select></label><div class="days">'+[1,2,3,4,5,6,0].map(i=>`<button type="button" data-d="${i}" class="${days.includes(i)?'on':''}" aria-label="${DIA[i]}" aria-pressed="${days.includes(i)}">${DC[i]}</button>`).join('')+'</div>'}
   else if(v==='interval')x.innerHTML=`<label class="fld"><span>Cada cuántos días</span><input type="number" id="e-n" min="2" max="365" value="${r.type==='interval'?r.n:2}"></label>`;
   else if(v==='perweek')x.innerHTML=`<label class="fld"><span>Veces por semana</span><input type="number" id="e-n" min="1" max="7" value="${r.type==='perweek'?r.n:3}"></label><p class="hint">Aparece cada día hasta que la completes esas veces en la semana.</p>`;
   else if(v==='monthly')x.innerHTML='<p class="hint">Se repite el mismo día del mes que la fecha de inicio.</p>';
   else x.innerHTML='';
   if(v!=='none')x.insertAdjacentHTML('beforeend',`<label class="fld"><span>Hasta (opcional)</span><input type="date" id="e-end" value="${esc(t.end||'')}"></label>`)};
  repx();drawTp();g('#e-rep').onchange=()=>{repx();drawDay()};
  g('#e-repx').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const d=+b.dataset.d;days=days.includes(d)?days.filter(x=>x!==d):[...days,d];b.classList.toggle('on');b.setAttribute('aria-pressed',days.includes(d))});
  const drawSubs=()=>{g('#e-subs').innerHTML=subs.map((s,i)=>`<li><input type="checkbox" data-si="${i}" ${s.done?'checked':''} aria-label="Hecha"><input type="text" data-st="${i}" value="${esc(s.t)}" aria-label="Subtarea"><button type="button" class="ib" data-sx="${i}" aria-label="Quitar">${ic('x')}</button></li>`).join('')};drawSubs();
  g('#e-subs').addEventListener('input',e=>{const i=e.target.dataset.st;if(i!=null)subs[i].t=e.target.value});
  g('#e-subs').addEventListener('change',e=>{const i=e.target.dataset.si;if(i!=null)subs[i].done=e.target.checked});
  g('#e-subs').addEventListener('click',e=>{const b=e.target.closest('[data-sx]');if(b){subs.splice(+b.dataset.sx,1);drawSubs()}});
  const addSub=()=>{const i=g('#e-subn');if(i.value.trim()){subs.push({id:nid(),t:i.value.trim(),done:false});i.value='';drawSubs()}};
  g('#e-subn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addSub()}});
  g('#e-title').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(sug)g('#e-sug').click();g('#e-ok').click()}});
  g('#e-can').onclick=close;
  if(id){g('#e-foc').onclick=()=>{close();openFocus(id)};
   g('#e-del').onclick=async()=>{close();const before=clean(t0);const noun=isEv(t0)?'evento':'tarea';
    if(t0.repeat&&occ){const c=await ask('Eliminar '+noun,'Se repite. ¿Qué quieres eliminar?',[['one','Solo este día'],['next','Este y los siguientes'],['all','Toda la serie','danger']]);if(!c)return;
     if(c==='one'){const x=clean(t0);x.skips=[...(x.skips||[]),occ];if(x.comp)delete x.comp[occ];saveTask(x)}
     else if(c==='next'&&occ>t0.date){const x=clean(t0);x.end=addD(occ,-1);for(const k in x.comp||{})if(k>=occ)delete x.comp[k];saveTask(x)}
     else removeTask(id)}
    else removeTask(id);toast(isEv(t0)?'Evento eliminado':'Tarea eliminada',()=>saveTask(before))}}
  g('#e-ok').onclick=async()=>{
   addSub();const title=g('#e-title').value.trim();if(!title){g('#e-title').focus();return}
   const v=g('#e-rep').value,ev=tp==='ev';let rep=null;
   if(v==='weekly'){if(!days.length){toast('Elige al menos un día.');return}rep={type:'weekly',days:[...days].sort()};const n=+g('#e-ev').value;if(n>1)rep.every=n}
   else if(v==='interval')rep={type:'interval',n:Math.max(2,+g('#e-n').value||2)};
   else if(v==='perweek')rep={type:'perweek',n:Math.min(7,Math.max(1,+g('#e-n').value||3))};
   else if(v!=='none')rep={type:v};
   const time=hv.a,fin=hv.b;if((rep||ev||time)&&!date)date=todayS();
   if(rep?.type==='monthly')rep.day=+date.slice(8);
   const dur=time&&fin&&fin!==time?((mins(fin)-mins(time))+1440)%1440:0;
   const list1=subs.filter(s=>s.t.trim());
   const nt={...t,tp:tp||null,title,notes:g('#e-notes').value,list,date,time,dur,pre:preTouched?+g('#e-pre').value:null,must:!ev&&g('#e-must').checked,cd:!rep&&!!date&&g('#e-cd').checked,diff:ev?1:+g('#e-diff').value,repeat:rep,subs:list1,end:rep?(g('#e-end')?.value||null):null};
   const added=()=>toast((ev?'Evento añadido':'Tarea añadida')+(date?forDay(date):''),()=>removeTask(nt.id));
   if(!id){nt.id=nid();nt.created=Date.now();nt.comp={};nt.skips=[];nt.done=false;nt.post=0;if(rep)nt.subs=list1.map(s=>({...s,done:false}));saveTask(nt);close();added();return}
   if(!ev&&!t0.repeat&&t0.date&&date&&date>t0.date)nt.post=(t0.post||0)+1;
   const dayS=rep?{...(t0.sc||{}),...(occ?{[occ]:Object.fromEntries(list1.filter(s=>s.done).map(s=>[s.id,1]))}:{})}:{};
   const repChanged=JSON.stringify(t0.repeat)!==JSON.stringify(rep);
   const K=['date','time','title','must','diff','list'],sched=K.some(k=>t0[k]!==nt[k])||(t0.dur||0)!==dur||(t0.tp||null)!==nt.tp||(t0.notes||'')!==nt.notes||preOf(t0)!==preOf(nt);
   const whole=()=>{const x={...nt};if(rep){x.sc=dayS;x.subs=list1.map(s=>({...s,done:false}))}else x.sc={};if(!rep&&t0.repeat)x.comp={};if(rep&&!t0.repeat){x.comp={};x.done=false}saveTask(x)};
   if(t0.repeat&&occ&&sched&&!repChanged){
    const c=await ask('Se repite','¿A qué días aplicas el cambio?',[['one','Solo el '+fmtShort(occ).toLowerCase()],['next','Ese y los siguientes',''],['all','Toda la serie']]);if(!c)return;close();
    if(c==='one'){detach(t0,occ,{...single(t0,occ),...nt,id:nid(),repeat:null,date:date===t0.date?occ:date,end:null,comp:{},skips:[],omit:{},sc:{},done:!!t0.comp?.[occ],doneAt:t0.comp?.[occ]||null,created:t0.created,post:0});return}
    if(c==='all'||occ<=t0.date){whole();return}
    const old=clean(t0);old.end=addD(occ,-1);const moved={};for(const k in old.comp||{})if(k>=occ){moved[k]=old.comp[k];delete old.comp[k]}saveTask(old,true);
    saveTask({...nt,id:nid(),date:date===t0.date?occ:date,comp:moved,sc:dayS,subs:list1.map(s=>({...s,done:false})),skips:(t0.skips||[]).filter(k=>k>=occ),created:t0.created});return}
   close();whole();
  };
 },'ed');
}
/* botón «Nueva tarea»: usa el día o la lista que se está viendo */
function newTask(){const v=ui.view;if(v==='cal'&&!ui.q)openEditor(null,null,{date:ui.calD,tp:'ev'});else openEditor(null,null,{date:v==='sinfecha'||v.startsWith('lista:')?null:v==='hoy'?ui.day||todayS():todayS()})}

/* ---------- foco ---------- */
let focusT=null;
function openFocus(id){
 const t=S.tasks[id];let mins=25,left=mins*60,run=false,end=0;
 const close=modal(`<h2>Foco</h2><p style="font-weight:600;margin-bottom:16px">${t?esc(t.title):'Sesión libre'}</p><div class="seg" id="f-seg">${[15,25,50].map(n=>`<button type="button" data-m="${n}" class="${n===25?'on':''}">${n} min</button>`).join('')}</div><div class="timer" id="f-t" role="timer">25:00</div><div class="acts" style="justify-content:center"><button type="button" class="btn" id="f-go">Empezar</button><button type="button" class="btn ghost" id="f-re">Reiniciar</button><button type="button" class="btn ghost" id="f-cl">Cerrar</button></div>`,(m,cl)=>{
  const g=s=>m.querySelector(s);const draw=()=>{const s=Math.max(0,Math.round(left));g('#f-t').textContent=p2(Math.floor(s/60))+':'+p2(s%60)};
  const stop=()=>{clearInterval(focusT);focusT=null};
  g('#f-seg').onclick=e=>{const b=e.target.closest('[data-m]');if(!b||run)return;mins=+b.dataset.m;left=mins*60;m.querySelectorAll('#f-seg button').forEach(x=>x.classList.toggle('on',x===b));draw()};
  g('#f-go').onclick=()=>{if(run){run=false;stop();left=(end-Date.now())/1000;g('#f-go').textContent='Seguir';return}
   run=true;end=Date.now()+left*1000;g('#f-go').textContent='Pausar';
   focusT=setInterval(()=>{left=(end-Date.now())/1000;draw();if(left<=0){stop();run=false;S.meta.focus=(S.meta.focus||0)+1;saveMeta();notify('Sesión de foco terminada'+(t?': '+t.title:'')+'. Tómate 5 minutos.');
    g('#f-t').textContent='Hecho';g('#f-go').textContent='Otra sesión';left=mins*60;
    if(t&&!isDone(t,todayS()))g('.acts').insertAdjacentHTML('afterbegin','<button type="button" class="btn alt" id="f-dn">Marcar tarea como hecha</button>'),g('#f-dn').onclick=()=>{toggle(t.id,t.repeat?todayS():t.date);cl()}}},250)};
  g('#f-re').onclick=()=>{stop();run=false;left=mins*60;g('#f-go').textContent='Empezar';draw()};
  g('#f-cl').onclick=()=>{stop();cl()};
 });
}

/* ---------- planificar el día ---------- */
function openPlan(){
 const td=todayS();const od=overdue().map(x=>x.t).filter(t=>!t.repeat);const nod=T().filter(t=>!t.repeat&&!t.date&&!t.done);const soon=T().filter(t=>!t.repeat&&!t.done&&t.date>td&&t.date<=addD(td,3));
 const sec=(h,arr,chk)=>arr.length?`<h4>${h}</h4>`+arr.map(t=>`<label><input type="checkbox" value="${esc(t.id)}" ${chk?'checked':''}> <span>${esc(t.title)}${t.date?' <small class="hint">· '+esc(fmtShort(t.date))+'</small>':''}</span></label>`).join(''):'';
 const body=sec('Atrasadas: pásalas a hoy',od,true)+sec('Sin fecha',nod,false)+sec('Próximos días: adelántalas',soon,false);
 modal(`<h2>Planifica tu día</h2><p class="hint">Un minuto para elegir qué haces hoy. Marca lo que quieras traer a hoy.</p><div class="pl">${body||'<p>No tienes nada pendiente fuera de hoy. Todo listo.</p>'}</div><div class="acts"><button type="button" class="btn ghost" id="p-s">Ahora no</button><button type="button" class="btn" id="p-ok" autofocus>Listo</button></div>`,(m,close)=>{
  m.querySelector('#p-s').onclick=close;
  m.querySelector('#p-ok').onclick=()=>{m.querySelectorAll('.pl input:checked').forEach(i=>{const t=S.tasks[i.value];if(t){if(t.date&&t.date<td)t.post=(t.post||0)+1;t.date=td;saveTask(t,true)}});S.meta.planned={...S.meta.planned,[td]:true};saveMeta();close();toast('Día planificado')};
 });
}

/* ---------- render ---------- */
const subsHTML=(t,d)=>`<ul class="rsub">${t.subs.map(s=>{const k=subOn(t,s,d);return `<li><button type="button" class="${k?'d':''}" data-a="ts" data-id="${esc(t.id)}" data-s="${esc(s.id)}" data-d="${esc(d||'')}" aria-pressed="${k}"><i>${ic('check')}</i>${esc(s.t)}</button></li>`}).join('')}</ul>`;
const forDay=s=>{const x=fmtShort(s);return ' para '+(/^\d/.test(x)?'el '+x:x.toLowerCase())};
const nice=s=>{const x=fmtShort(s);return /^\d/.test(x)?cap(DIA[dow(s)]).slice(0,3)+', '+x:x};
function rowHTML(it,opt={}){
 const t=it.t,d=it.d,ev=isEv(t),dn=isDone(t,d),l=listOf(t.list),h=t.repeat&&!ev?habitStreak(t):0,sd=(t.subs||[]).filter(s=>subOn(t,s,d)).length;
 const off=t.repeat&&!d,open=!dn&&!off&&!ui.fold[t.id],nx=off?nextOcc(t):null,meta=[];
 if(it.over)meta.push('<span class="must">Atrasada, '+esc(fmtShort(d).toLowerCase())+'</span>');
 else if(nx)meta.push('<span>Próxima: '+esc(nice(nx).toLowerCase())+'</span>');
 else if(opt.showDate&&(d||t.date))meta.push('<span>'+esc(nice(d||t.date))+'</span>');
 if(t.must&&!dn)meta.push('<span class="must">Imprescindible</span>');
 meta.push('<span><i class="dot"></i>'+esc(l.name)+'</span>');
 if(ev)meta.push('<span>Evento</span>');
 if(t.cd&&!dn&&(d||t.date)>todayS())meta.push('<span>'+ic('flag')+esc(leftTxt(d||t.date))+'</span>');
 if(t.repeat)meta.push('<span>'+ic('repeat')+esc(describeRep(t.repeat,t))+'</span>');
 if(h>=2)meta.push('<span>'+flame(15)+h+(t.repeat.type==='perweek'?' sem.':'')+'</span>');
 if(t.subs?.length&&!ev)meta.push(off?'<span>'+t.subs.length+' subtareas</span>':`<button type="button" class="sbt" data-a="fold" data-id="${esc(t.id)}" aria-expanded="${open}" aria-label="Subtareas: ${sd} de ${t.subs.length} hechas">${sd} de ${t.subs.length} pasos${dn?'':ic(open?'down':'right')}</button>`);
 if(t.diff===3)meta.push('<span>Difícil</span>');
 if(t.ex)meta.push('<span>Ejemplo</span>');
 const k=`data-id="${esc(t.id)}" data-d="${esc(d||'')}"`;
 return `<li class="row ${dn?'done':''} ${ev?'ev':''} ${it.over?'over':''} ${isPast(t,d)?'past':''}" style="--c:${esc(l.color)}"><button type="button" class="ck" data-a="tg" ${k} ${off?'disabled title="Hoy no toca"':''} aria-pressed="${dn}" aria-label="${dn?'Desmarcar':'Completar'}: ${esc(t.title)}"><span>${ic('check')}</span></button>
 <div class="rb" data-a="ed" ${k}><div class="rl"><button type="button" class="rt">${esc(t.title)}</button><div class="rm">${meta.join('')}</div>${t.subs?.length&&open&&!ev?subsHTML(t,d):''}</div>${t.time?`<span class="rtm">${esc(narrow()?t.time:tm(t).replace('–',' – '))}</span>`:''}</div>
 <div class="ra">${it.over&&t.repeat?`<button type="button" class="ib" data-a="om" ${k} title="Omitir esta vez" aria-label="Omitir esta vez">${ic('x')}</button>`:''}${!t.repeat&&!dn&&t.date?`<button type="button" class="ib" data-a="pp" data-id="${esc(t.id)}" title="Pasar a mañana" aria-label="Pasar a mañana">${ic('arrow')}</button>`:''}${!dn&&!ev&&!it.over?`<button type="button" class="ib" data-a="fo" data-id="${esc(t.id)}" title="Foco" aria-label="Empezar foco">${ic('timer')}</button>`:''}</div></li>`;
}
const qaHTML=(ph,base)=>`<div class="desk"><form class="qa" id="qa" data-base="${esc(base||'')}">${ic('plus')}<input id="qi" type="text" autocomplete="off" placeholder="${esc(ph)}" aria-label="Añadir tarea"><button class="btn" type="submit">Añadir</button></form><div class="chips" id="qc"></div></div>`;
const grp=(title,rows,o={})=>`<section class="grp"><h3 class="${o.warn?'warn':''}">${o.fold?`<button type="button" data-a="sd" aria-expanded="${ui.showDone}">${title} <span>${rows.length}</span>${ic(ui.showDone?'down':'right')}</button>`:title+(o.note?` <span>${esc(o.note)}</span>`:'')}</h3>${o.fold&&!ui.showDone?'':rows.length?`<ul class="tl">${rows.map(x=>rowHTML(x,o)).join('')}</ul>`:`<p>${o.empty||''}</p>`}</section>`;
const top=(h,sub,extra='')=>`<header class="top"><div><h1>${h}</h1>${sub?`<div class="sub">${sub}</div>`:''}</div>${extra}</header>`;
const searchBox=c=>`<label class="search ${c||'desk'}">${ic('search')}<input type="text" id="sq" placeholder="Buscar" value="${esc(ui.q)}" aria-label="Buscar tareas"></label>`;
const pill=()=>{const n=stats().streak;return `<button type="button" class="pill" data-a="nav" data-v="progreso" aria-label="${n} ${n===1?'día':'días'} de racha, ver progreso">${flame(22)}${n}</button>`};

function render(){const v=ui.q?'q':ui.view;$('#app').className='app v-'+(v.startsWith('lista:')?'lista':v);renderSide();renderMain();renderRight()}
const listN=l=>{const td=todayS();return T().filter(t=>t.list===l.id&&!t.done&&!(t.repeat&&t.end&&t.end<td)).length||''};
const listNav=()=>S.meta.lists.map(l=>`<button type="button" class="nav ${ui.view==='lista:'+l.id?'on':''}" data-a="nav" data-v="lista:${esc(l.id)}"><i class="dot" style="--c:${esc(l.color)}"></i><span>${esc(l.name)}</span><span class="n">${listN(l)}</span></button>`).join('');
const noDate=()=>T().filter(t=>!t.date&&!t.done).length||'';
function renderSide(){
 const nT=todayAll().filter(x=>!isDone(x.t,x.d)).length;
 const nav=(v,i,l,n)=>`<button type="button" class="nav ${ui.view===v?'on':''}" data-a="nav" data-v="${v}" ${ui.view===v?'aria-current="page"':''}>${ic(i)}<span>${l}</span>${n?`<span class="n">${n}</span>`:''}</button>`;
 $('#side').innerHTML=`<div class="brand">${flame(30,'var(--ac)','var(--bg)')}<span>Racha</span></div>
 <button type="button" class="btn new" data-a="new">${ic('plus')}${ui.view==='cal'?'Nuevo evento':'Nueva tarea'}</button>
 ${nav('hoy','sun','Hoy',nT)}${nav('semana','week','Próximos 7 días')}${nav('cal','cal','Calendario')}${nav('sinfecha','inbox','Sin fecha',noDate())}${nav('progreso','prog','Progreso')}${nav('ajustes','gear','Ajustes')}
 <div class="sh"><span>Listas</span><button type="button" class="ib" data-a="nlist" aria-label="Nueva lista">${ic('plus')}</button></div>${listNav()}
 <div class="sidefoot">${nat?`<button type="button" class="btn alt sm" data-a="postit">${ic('note')}Post-it de hoy</button>`:''}<div class="modes" role="group" aria-label="Aspecto">${THEMES.slice(0,3).map(([k,n,,,,,i])=>`<button type="button" data-a="tema" data-t="${k}" class="${curTheme()===k?'on':''}" aria-pressed="${curTheme()===k}">${ic(i)}${n}</button>`).join('')}</div><div class="sync" id="sync"></div></div>`;
 const tab=['hoy','sinfecha','cal','progreso'].includes(ui.view)?ui.view:'ajustes',nf0=noDate(),tb=(v,i,l,n)=>`<button type="button" data-a="nav" data-v="${v}" class="${tab===v?'on':''}" ${tab===v?'aria-current="page"':''}>${ic(i)}<span>${l}</span>${n?`<b>${n}</b>`:''}</button>`;
 $('#tabs').innerHTML=tb('hoy','sun','Hoy')+tb('sinfecha','inbox','Sin fecha',nf0)+tb('cal','cal','Calendario')+tb('progreso','prog','Progreso')+tb('ajustes','menu','Más')+`<button type="button" class="plus" data-a="new" aria-label="${ui.view==='cal'?'Nuevo evento':'Nueva tarea'}"><span>${ic('plus')}</span></button>`;
 drawSync();
}
function keepQA(fn){const qi=$('#qi');const v=qi?qi.value:'';const f=document.activeElement===qi;fn();const n=$('#qi');if(n){n.value=v;if(f){n.focus();}updChips()}}
function renderMain(){keepQA(()=>{const v=ui.view;let h='';
 if(ui.q)h=vSearch();else if(v==='hoy')h=vHoy();else if(v==='semana')h=vSemana();else if(v==='cal')h=vCal();else if(v==='sinfecha')h=vSinFecha();else if(v==='progreso')h=vProg();else if(v==='ajustes')h=vAjustes();else if(v.startsWith('lista:'))h=vLista(v.slice(6));
 $('#main').innerHTML='<div class="in">'+hostBanner()+alertsHTML()+h+'</div>';mountTl();if(v==='ajustes'&&!ui.q)mountAjustes()})}

/* ---------- hoy ---------- */
const dayAll=d=>byTime(allOn(d));
const todayAll=()=>[...overdue(),...dayAll(todayS())];
/* reparte un día en mañana, tarde, sin hora y hechas */
function dayGroups(d,note){const a=dayAll(d),p=a.filter(x=>!isDone(x.t,x.d)),dn=a.filter(x=>isDone(x.t,x.d)),g=[];
 const am=p.filter(x=>x.t.time&&x.t.time<'14:00'),pm=p.filter(x=>x.t.time>='14:00'),no=sortItems(p.filter(x=>!x.t.time)),od=d===todayS()?overdue():[];
 const add=(t,r,o={})=>{g.push(grp(t,r,{...o,note:g.length?o.note:note||o.note}))};
 if(od.length)add('Atrasadas',od,{warn:true});if(am.length)add('Por la mañana',am);if(pm.length)add('Por la tarde',pm);if(no.length)add('A cualquier hora',no);
 if(!p.length&&!od.length)add('Pendientes',[],{empty:a.length?'Todo hecho. Buen trabajo.':'No hay nada para este día.'});
 if(dn.length)g.push(grp('Hechas',dn,{fold:true}));return g.join('')}
/* tarjeta con lo que toca ahora o lo siguiente */
function nowHTML(){if(ui.day)return'';const td=todayS(),n=mins(hmNow()),a=dayAll(td).filter(x=>x.t.time&&!isDone(x.t,td)),end=t=>mins(t.time)+(t.dur||(isEv(t)?60:0));
 const cur=a.filter(x=>mins(x.t.time)<=n&&end(x.t)>n).pop(),x=cur||a.find(x=>mins(x.t.time)>n);if(!x)return'';
 const t=x.t,s=mins(t.time),m=cur?end(t)-n:s-n,tx=m>=60?Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''):m+' min',k=`data-id="${esc(t.id)}" data-d="${td}"`;
 return `<section class="now-c" aria-label="Ahora"><div><div class="w">${cur?'Ahora, de '+t.time+' a '+hmOf(end(t)):'Lo siguiente, a las '+t.time}</div><h2>${esc(t.title)}</h2>${cur?`<div class="bar8"><i style="width:${Math.round((n-s)/(end(t)-s)*100)}%"></i></div>`:''}<div class="l">${cur?(m===1?'Queda ':'Quedan ')+tx:'Empieza en '+tx}</div></div><div class="bs"><button type="button" data-a="tg" ${k}>${ic('check')}${isEv(t)?'Completado':'Hecha'}</button><button type="button" data-a="ed" ${k}>Abrir</button></div></section>`}
const soonHTML=c=>{const a=countdowns().slice(0,4);return a.length?`<section class="${c||''}"><h2 class="h2">Se acerca</h2><div class="soon">${a.map(t=>{const n=diffD(todayS(),t.date);return `<button type="button" class="tile" data-a="ed" data-id="${esc(t.id)}" data-d="${esc(t.date)}" style="--c:${esc(listOf(t.list).color)}"><span class="q">${n?`<b>${n}</b>${n===1?'día':'días'}`:'Hoy'}</span><span><b>${esc(t.title)}</b><small>${esc(fmtLong(t.date))}${t.time?', '+esc(t.time):''}</small></span></button>`}).join('')}</div></section>`:''};
function vHoy(){
 const td=todayS(),d=ui.day||td,isT=d===td,s=stats(),ws=wkStart(d),hr=new Date().getHours(),nm={[td]:'Hoy',[addD(td,1)]:'Mañana',[addD(td,-1)]:'Ayer'}[d]||cap(DIA[dow(d)]);
 let h=top(nm,esc(fmtLong(d)),pill()+searchBox());
 h+=`<div><div class="wkbar"><b>${cap(MES[+d.slice(5,7)-1])} ${d.slice(0,4)}</b>${isT?'':'<button type="button" class="chipb soft" data-a="goday">Hoy</button>'}<button type="button" class="rnd" data-a="wprev" aria-label="Semana anterior">${ic('left')}</button><button type="button" class="rnd" data-a="wnext" aria-label="Semana siguiente">${ic('right')}</button></div>
 <div class="strip" role="group" aria-label="Días de la semana">${[0,1,2,3,4,5,6].map(i=>{const x=addD(ws,i),lit=s.okDays.has(x)&&x<=td,p=lit?[]:allOn(x).filter(o=>!isDone(o.t,x)).slice(0,3);return `<button type="button" class="sd ${x===d?'on':''} ${x===td?'tod':''}" data-a="day" data-d="${x}" aria-label="${esc(fmtLong(x))}" aria-pressed="${x===d}"><small>${DC[dow(x)]}</small><b>${+x.slice(8)}</b><span>${lit?flame(15):s.frozen.has(x)?ic('snow').replace('class="i','style="width:14px;height:14px" class="i'):p.map(o=>`<i style="--c:${esc(listOf(o.t.list).color)}"></i>`).join('')}</span></button>`}).join('')}</div></div>`;
 if(isT){h+=`<div id="nowc">${nowHTML()}</div>`;
  if(s.atRisk&&hr>=18)h+=`<div class="banner"><p>${s.streak>0?'Tu racha de '+s.streak+(s.streak===1?' día':' días')+' sigue viva si terminas lo de hoy.':'Completa lo de hoy para empezar una racha.'}</p></div>`;
  if(!S.meta.planned?.[td]&&hr>=5&&T().length)h+=`<div class="banner"><p>Planifica tu día: elige qué haces hoy.</p><button type="button" class="btn sm" data-a="plan">Planificar</button><button type="button" class="btn ghost sm" data-a="noplan">Ahora no</button></div>`}
 h+=qaHTML('Añade algo, por ejemplo «dentista mañana a las 10»',d);
 if(!A().length)return h+`<div class="empty"><h3>Empieza con tu primera tarea</h3><p>Escribe lo que tienes que hacer con palabras normales: la fecha, la hora y cada cuánto se repite.</p><button type="button" class="btn alt" data-a="examples">Cargar tareas de ejemplo</button></div>`;
 return h+`<div class="grps">${dayGroups(d)}</div>`+(isT?soonHTML('main-soon'):'')
}
function vSemana(){const td=todayS(),we=addD(td,6);let h=top('Próximos 7 días','Del '+(+td.slice(8))+' de '+MES[+td.slice(5,7)-1]+' al '+(+we.slice(8))+' de '+MES[+we.slice(5,7)-1],searchBox())+qaHTML('Añade algo, por ejemplo «dentista el viernes a las 10»',td)+'<div class="grps">';
 for(let i=0;i<7;i++){const d=addD(td,i);h+=grp(i===0?'Hoy':i===1?'Mañana':cap(DIA[dow(d)]),dayAll(d).filter(x=>!isDone(x.t,d)),{note:+d.slice(8)+' de '+MES[+d.slice(5,7)-1],empty:'Nada previsto'})}
 return h+'</div>'}
function vSinFecha(){const it=T().filter(t=>!t.date&&!t.repeat).sort((a,b)=>a.created-b.created).map(t=>({t,d:null})),dn=it.filter(x=>x.t.done);
 return top('Sin fecha','Ideas y cosas para algún día',searchBox())+qaHTML('Añade una idea sin fecha','')+`<div class="grps">${grp('Pendientes',it.filter(x=>!x.t.done),{empty:'Nada por aquí.'})}${dn.length?grp('Hechas',dn,{fold:true}):''}</div>`}
function vLista(id){const l=listOf(id),td=todayS();const ts=T().filter(t=>t.list===l.id);
 const rec=ts.filter(t=>t.repeat&&!(t.end&&t.end<td&&!missed(t))).map(t=>{const m=missed(t);return{t,d:occurs(t,td)?td:m,over:!!m}});
 const evs=A().filter(t=>isEv(t)&&!t.done&&t.list===l.id&&(t.repeat?nextOcc(t):t.date>=td)).sort((a,b)=>(a.repeat?nextOcc(a):a.date)<(b.repeat?nextOcc(b):b.date)?-1:1).map(t=>({t,d:t.repeat?null:t.date}));
 const one=ts.filter(t=>!t.repeat&&!t.done).sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:1).map(t=>({t,d:t.date,over:!!t.date&&t.date<td}));
 const dn=ts.filter(t=>!t.repeat&&t.done).sort((a,b)=>(b.doneAt||0)-(a.doneAt||0)).slice(0,60).map(t=>({t,d:t.date})),o={showDate:true};
 return top(`<span style="display:flex;gap:14px;align-items:center"><i class="dot" style="--c:${esc(l.color)};width:22px;height:22px;border-radius:7px"></i>${esc(l.name)}</span>`,one.length+(one.length===1?' pendiente':' pendientes'),searchBox())+qaHTML('Añade algo a '+l.name,'')+`<div class="grps">${grp('Pendientes',one,{...o,empty:'Nada pendiente.'})}${evs.length?grp('Eventos',evs,o):''}${rec.length?grp('Se repiten',rec,o):''}${dn.length?grp('Hechas',dn,{...o,fold:true}):''}</div>`}
function vSearch(){const q=ui.q.toLowerCase();const it=A().filter(t=>(t.title+' '+(t.notes||'')).toLowerCase().includes(q)).map(t=>({t,d:t.repeat?(occurs(t,todayS())?todayS():null):t.date}));
 return top('Buscar',it.length+(it.length===1?' resultado':' resultados'),searchBox('all'))+grp('Resultados',it,{showDate:true,empty:'No hay ninguna tarea con ese texto.'})}

/* ---------- calendario ---------- */
function vCal(){
 const m=ui.cal,d=ui.calD,td=todayS(),dd=pd(d);let title=cap(MES[dd.getMonth()])+' '+dd.getFullYear(),sub='Pulsa un hueco para añadir un evento',body='';
 if(m==='mes'){const first=d.slice(0,8)+'01',start=wkStart(first),n=Math.ceil((diffD(start,first)+dim(first))/7)*7;if(narrow())sub='Elige un día y pulsa + para añadir';
  body='<div><div class="mgrid">'+['L','M','X','J','V','S','D'].map(x=>`<div class="wd">${x}</div>`).join('');
  for(let i=0;i<n;i++){const x=addD(start,i),it=byTime(allOn(x));
   body+=`<div class="cell ${x.slice(5,7)!==d.slice(5,7)?'out':''} ${x===td?'tod':''} ${x===d?'sel':''}" data-a="mcell" data-d="${x}" data-drop="${x}"><div class="hd"><button type="button" class="dn" data-a="cday" data-d="${x}" aria-label="${esc(fmtLong(x))}">${+x.slice(8)}</button>${x<=td&&stats().okDays.has(x)?flame(16):''}</div>${it.slice(0,3).map(o=>`<div class="cc ${isDone(o.t,x)?'dn2':''}" style="--c:${esc(listOf(o.t.list).color)}" ${!o.t.repeat?`draggable="true" data-drag="${esc(o.t.id)}"`:''} data-a="ed" data-id="${esc(o.t.id)}" data-d="${x}">${esc(o.t.title)}</div>`).join('')}${it.length>3?`<span class="more">y ${it.length-3} más</span>`:''}<div class="mdots">${it.slice(0,3).map(o=>`<i style="--c:${esc(listOf(o.t.list).color)}"></i>`).join('')}</div></div>`}
  body+=`</div></div><div class="phone grps">${dayGroups(d,fmtLong(d))}</div>`}
 else if(m==='semana')body=tlHTML([0,1,2,3,4,5,6].map(i=>addD(wkStart(d),i)));
 else if(m==='dia'){title=fmtLong(d);const it=sortItems(allOn(d).filter(x=>!x.t.time));if(d===td)it.unshift(...overdue());
  body=qaHTML('Añade algo para este día',d)+`<div class="dayg">${it.length?grp('A cualquier hora',it):''}${tlHTML([d])}</div>`}
 else{title=String(dd.getFullYear());sub='Más color, más tareas hechas ese día';const y=dd.getFullYear();const s=stats();
  body='<div class="ygrid">'+MES.map((mn,mi)=>{const f=y+'-'+p2(mi+1)+'-01';const off=(dow(f)+6)%7;const n=dim(f);let c='';for(let k=0;k<off;k++)c+='<b class="e"></b>';
   for(let k=1;k<=n;k++){const x=y+'-'+p2(mi+1)+'-'+p2(k);let lv='';if(x<=td){const p=s.per[x]||0;lv=p>=5?'l3':p>=3?'l2':p>=1?'l1':''}else lv=allOn(x).length?'l1':'';c+=`<b class="${lv} ${x===td?'t':''}" data-a="yday" data-d="${x}" title="${esc(fmtLong(x))}">${k}</b>`}
   return `<div class="ym"><h4>${cap(mn)}</h4><div class="yd">${['L','M','X','J','V','S','D'].map(z=>`<b class="e">${z}</b>`).join('')}${c}</div></div>`}).join('')+'</div>'}
 const now=m==='mes'?d.slice(0,7)===td.slice(0,7)&&(!narrow()||d===td):m==='semana'?wkStart(d)===wkStart(td):m==='dia'?d===td:d.slice(0,4)===td.slice(0,4);
 return top(esc(title),sub,`<div class="calbar">${now?'':'<button type="button" class="chipb soft" data-a="ctoday">Hoy</button>'}<button type="button" class="rnd" data-a="cprev" aria-label="Anterior">${ic('left')}</button><button type="button" class="rnd" data-a="cnext" aria-label="Siguiente">${ic('right')}</button>
 <div class="seg" role="group" aria-label="Vista del calendario">${[['dia','Día'],['semana','Semana'],['mes','Mes'],['ano','Año']].map(([k,l])=>`<button type="button" class="${m===k?'on':''}" data-a="cmode" data-m="${k}" aria-pressed="${m===k}">${l}</button>`).join('')}</div></div>`)+body;
}
/* horario por horas */
const HP=48;
function tlHTML(ds7){const td=todayS(),one=ds7.length===1,nowY=mins(hmNow())/60*HP;
 const chip=(o,x)=>`<div class="cc ${isEv(o.t)?'ev':''} ${isDone(o.t,x)?'dn2':''}" style="--c:${esc(listOf(o.t.list).color)}" ${!o.t.repeat?`draggable="true" data-drag="${esc(o.t.id)}"`:''} data-a="ed" data-id="${esc(o.t.id)}" data-d="${x}">${esc(o.t.title)}</div>`;
 const col=x=>{const it=byTime(allOn(x).filter(o=>o.t.time)).map(o=>{const a=mins(o.t.time);return{...o,a,b:Math.min(1440,a+Math.max(30,o.t.dur||(isEv(o.t)?60:30)))}});
  let grp=[],end=-1;const flush=()=>{const n=Math.max(1,...grp.map(g=>g.c+1));grp.forEach(g=>g.n=n);grp=[]};
  for(const o of it){if(o.a>=end){flush();end=-1}const used=new Set(grp.filter(g=>g.b>o.a).map(g=>g.c));o.c=0;while(used.has(o.c))o.c++;grp.push(o);end=Math.max(end,o.b)}flush();
  return it.map(o=>{const t=o.t,dn=isDone(t,x),e=isEv(t),h=(o.b-o.a)/60*HP-4;return `<div class="bk ${e?'ev':''} ${h<38?'sh':''} ${dn?'dn2':''}" style="--c:${esc(listOf(t.list).color)};top:${o.a/60*HP+2}px;height:${h}px;left:calc(${o.c/o.n*100}% + 4px);width:calc(${100/o.n}% - 8px)" data-bl data-a="ed" data-id="${esc(t.id)}" data-d="${x}" title="${esc(t.title+' · '+tm(t))}"><button type="button" class="bc" data-a="tg" data-id="${esc(t.id)}" data-d="${x}" aria-label="${dn?'Desmarcar':'Completar'}: ${esc(t.title)}"></button><div class="bt">${esc(t.title)}${h>58?`<small>${esc(tm(t))}</small>`:''}</div><div class="rz" data-rz></div></div>`}).join('')};
 return `<div class="tw" id="tw"><div class="tg7 thd" style="--n:${ds7.length};--mw:${one?0:88}px"><span></span>${ds7.map(x=>`<button type="button" class="dh ${x===td?'tod':''}" data-a="cday" data-d="${x}" aria-label="${esc(fmtLong(x))}">${cap(DIA[dow(x)]).slice(0,one?9:3)}<b>${+x.slice(8)}</b></button>`).join('')}${one?'':`<span class="adl">Sin hora</span>${ds7.map(x=>`<div class="ad" data-drop="${x}" data-allday="${x}" data-a="newd" data-d="${x}">${byTime(allOn(x).filter(o=>!o.t.time)).map(o=>chip(o,x)).join('')}</div>`).join('')}`}
 ${one&&evOn(ds7[0]).some(o=>!o.t.time)?`<span class="adl">Todo el día</span><div class="ad">${evOn(ds7[0]).filter(o=>!o.t.time).map(o=>chip(o,ds7[0])).join('')}</div>`:''}</div>
 <div class="tg7" style="--n:${ds7.length};--mw:${one?0:88}px"><div class="hrs">${[...Array(23)].map((_,i)=>`<span style="top:${(i+1)*HP}px">${i+1}:00</span>`).join('')}</div>${ds7.map(x=>`<div class="tcol ${x===td?'tod':''}" data-tl="${x}" data-a="slot">${col(x)}${x===td?`<div class="now" style="top:${nowY}px"></div>`:''}</div>`).join('')}</div></div>
 <p class="hint">Pulsa o arrastra sobre un hueco para crear algo a esa hora. Arrastra un bloque para moverlo y su borde inferior para alargarlo.</p>`}
function mountTl(){const w=$('#tw');if(!w)return;w.scrollTop=ui.tls??Math.max(0,Math.min(8,new Date().getHours()-1)*HP-10);w.onscroll=()=>{ui.tls=w.scrollTop}}
const colMin=(c,y,r=15)=>Math.max(0,Math.min(1440-r,Math.floor((y-c.getBoundingClientRect().top)/HP*60/r)*r));
let dg=null,noClick=false;
document.addEventListener('pointerdown',e=>{noClick=false;if(e.button||e.pointerType==='touch')return;const c=e.target.closest?.('[data-tl]');if(!c||e.target.closest('button'))return;const b=e.target.closest('[data-bl]');
 const t=b&&S.tasks[b.dataset.id];if(b&&!t)return;const a=t?mins(t.time):colMin(c,e.clientY);
 dg={k:!b?'new':e.target.closest('[data-rz]')?'size':'move',b,t,occ:b?.dataset.d,x:e.clientX,y:e.clientY,col:c,a,dur:t?(t.dur||(isEv(t)?60:30)):30,off:t?colMin(c,e.clientY,1)-a:0,on:false,gh:null}});
document.addEventListener('pointermove',e=>{if(!dg)return;if(!dg.on){if(Math.hypot(e.clientX-dg.x,e.clientY-dg.y)<5)return;dg.on=true;dg.gh=document.createElement('div');dg.gh.className='gh';dg.b?.classList.add('drg');document.body.style.userSelect='none'}
 const el=document.elementFromPoint(e.clientX,e.clientY);dg.all=dg.k==='move'?el?.closest?.('[data-allday]')?.dataset.allday||null:null;
 if(dg.k==='move'){const c=el?.closest?.('[data-tl]');if(c)dg.col=c;dg.na=Math.max(0,Math.min(1425,Math.round((colMin(dg.col,e.clientY,1)-dg.off)/15)*15));dg.nd=dg.dur}
 else{const m=Math.round(Math.max(0,Math.min(1440,(e.clientY-dg.col.getBoundingClientRect().top)/HP*60))/15)*15;if(dg.k==='size'){dg.na=dg.a;dg.nd=Math.max(15,m-dg.a)}else{dg.na=Math.min(dg.a,m);dg.nd=Math.max(15,Math.abs(m-dg.a))}}
 if(dg.all){dg.gh.remove();return}dg.col.appendChild(dg.gh);dg.gh.style.top=dg.na/60*HP+'px';dg.gh.style.height=Math.max(22,Math.min(dg.nd,1440-dg.na)/60*HP)+'px';dg.gh.textContent=hmOf(dg.na)+'–'+hmOf(dg.na+dg.nd)});
const endDrag=()=>{const g=dg;dg=null;document.body.style.userSelect='';g?.gh?.remove();g?.b?.classList.remove('drg');return g};
document.addEventListener('pointercancel',endDrag);
document.addEventListener('pointerup',()=>{const g=endDrag();if(!g?.on)return;noClick=true;setTimeout(()=>noClick=false,50);const d=g.col.dataset.tl;
 if(g.k==='new')openEditor(null,null,{date:d,time:hmOf(g.na),dur:g.nd,tp:'ev'});
 else if(g.all)moveTo(g.t.id,g.occ,{date:g.all,time:'',dur:0});
 else if(g.k==='size')moveTo(g.t.id,g.occ,{date:g.occ,dur:g.nd});
 else if(d!==g.occ||g.na!==g.a)moveTo(g.t.id,g.occ,{date:d,time:hmOf(g.na)})});
document.addEventListener('click',e=>{if(noClick){noClick=false;e.stopPropagation();e.preventDefault()}},true);

/* ---------- progreso ---------- */
function streakMsg(s){if(!s.today)return'Hoy no tienes nada pendiente: la racha se mantiene.';if(s.okT)return'Hoy ya cuenta. Enhorabuena.';const st=S.meta.settings;
 if(st.rule==='pct')return'Completa el '+st.pct+' % de lo de hoy y sumas otro día.';const m=itemsOn(todayS()).filter(x=>x.t.must&&!isDone(x.t,x.d));
 return m.length===1?'Termina «'+m[0].t.title+'» y hoy sumas otro.':m.length?'Termina las '+m.length+' imprescindibles y hoy sumas otro.':'Completa una tarea y hoy sumas otro.'}
const frzHTML=s=>`<div class="frz" role="img" aria-label="${s.fr} de 3 comodines">${[0,1,2].map(i=>`<span class="${i<s.fr?'on':''}">${ic('snow')}</span>`).join('')}</div>`;
function rankCard(k,s){const i=rankOf(k,s),v=k==='dias'?s.streak:s.total,nx=LV[k][i+1],u=k==='dias'?['día','días']:['tarea','tareas'],n=nx?Math.max(1,nx-v):0;
 return `<section class="card w"><div class="rkh">${medal(k,Math.max(0,i),i>=0,76)}<div><small>${k==='dias'?'Días de racha':'Tareas completadas'}</small><h2>${i<0?'Sin rango todavía':RK[i][0]}</h2><div class="h">${k==='dias'?'Tu mejor racha: '+s.best+(s.best===1?' día':' días'):nf(s.total)+(s.total===1?' tarea completada':' tareas completadas')}</div></div>
 <div class="p"><div class="two"><span>${nx?'Siguiente: '+RK[i+1][0]:'Rango máximo'}</span><span>${nx?(n===1?'Falta 1 '+u[0]:'Faltan '+nf(n)+' '+u[1]):''}</span></div><div class="bar12"><i style="width:${nx?Math.min(100,Math.round(v/nx*100)):100}%"></i></div></div></div>
 <div class="rks">${RK.map((r,j)=>`<div class="${j<=i?'on':''}">${medal(k,j,j<=i,48)}<b>${r[0]}</b><span>${nf(LV[k][j])} ${u[1]}</span></div>`).join('')}</div></section>`}
function vProg(){
 const s=stats(),td=todayS();
 let heat='';const start=addD(wkStart(td),-52*7);for(let i=0;i<53*7;i++){const x=addD(start,i);if(x>td){heat+='<i style="visibility:hidden"></i>';continue}const p=s.per[x]||0;heat+=`<i class="${p>=5?'l3':p>=3?'l2':p>=1?'l1':''}" title="${esc(fmtShort(x))}: ${p}"></i>`}
 const l7=[...Array(7)].map((_,i)=>addD(td,i-6)).map(x=>[DC[dow(x)],s.per[x]||0,x===td]),byW=[0,0,0,0,0,0,0];for(const k in s.per)byW[(dow(k)+6)%7]+=s.per[k];const bw=byW.indexOf(Math.max(...byW));
 const vb=a=>{const mx=Math.max(1,...a.map(x=>x[1]));return `<div class="vb">${a.map(([l,n,t])=>`<div class="${t?'t':''}"><span>${n}</span><i style="height:${Math.max(6,Math.round(n/mx*104))}px"></i><span>${l}</span></div>`).join('')}</div>`};
 const post=T().filter(t=>t.post>0&&!t.done).sort((a,b)=>b.post-a.post).slice(0,5);
 const habits=T().filter(t=>t.repeat&&!(t.end&&t.end<td)).map(t=>[t,habitStreak(t)]).sort((a,b)=>b[1]-a[1]);
 const c=(h,b,w)=>`<section class="card ${w||''}"><h2 class="h2">${h}</h2>${b}</section>`;
 return top('Progreso','Lo que llevas conseguido')+`<div class="pg">
 <section class="hero w"><div>${flame(92,'var(--aci)','var(--ac)')}<div><b>${s.streak}</b><span>${s.streak===1?'día':'días'} de racha</span></div></div><p>${esc(streakMsg(s))}${s.best?' Tu mejor racha es de '+s.best+(s.best===1?' día':' días')+'.':''}</p></section>
 ${rankCard('dias',s)}${rankCard('tareas',s)}
 ${c('Últimos 7 días',vb(l7))}${c('Comodines',frzHTML(s)+'<p class="hint" style="margin-top:12px;font-size:15px">Salvan la racha si fallas un día. Ganas uno por cada 7 días de racha, hasta tres.</p>')}
 ${c('Tu año',`<div class="heat" role="img" aria-label="Tareas hechas cada día">${heat}</div>`,'w')}
 ${s.total?c('Tu mejor día es el '+DIA[(bw+1)%7],vb(byW.map((n,i)=>['LMXJVSD'[i],n,i===bw])),habits.length?'':'w'):''}
 ${habits.length?c('Rachas de tus hábitos',`<div class="hb">${habits.slice(0,8).map(([t,n])=>`<div><span>${esc(t.title)}</span><span>${n}${t.repeat.type==='perweek'?' sem.':''}</span><div class="bar12"><i style="width:${Math.min(100,n/30*100)}%"></i></div></div>`).join('')}</div>`,s.total?'':'w'):''}
 ${post.length?c('Lo que más pospones',`<ul class="tl">${post.map(t=>`<li class="row" style="--c:${esc(listOf(t.list).color)}"><div class="rb" data-a="ed" data-id="${esc(t.id)}" style="padding-left:10px"><button type="button" class="rt">${esc(t.title)}</button><span class="rtm" style="margin-left:auto">${t.post} ${t.post===1?'vez':'veces'}</span></div></li>`).join('')}</ul>`,'w'):''}
 <section class="w"><h2 class="h2">Logros especiales, ${ACH.filter(a=>a[3](s)).length} de ${ACH.length}</h2><div class="achs">${ACH.map(a=>`<div class="ach ${a[3](s)?'on':''}"><span>${ic('trophy')}</span><div><b>${esc(a[1])}</b><small>${esc(a[2])}</small></div></div>`).join('')}</div></section></div>`;
}

/* ---------- ajustes ---------- */
function vAjustes(){const st=S.meta.settings,sec=(k,t,d,b)=>`<div class="ac ${ui.sec===k?'open':''}"><button type="button" data-a="sec" data-v="${k}" aria-expanded="${ui.sec===k}"><span><b>${t}</b><small>${d}</small></span>${ic('right')}</button>${ui.sec===k?`<div class="set">${b()}</div>`:''}</div>`;
 const op=(a,v)=>a.map(([k,l])=>`<option value="${k}" ${+v===k?'selected':''}>${l}</option>`).join('');
 return top(narrow()?'Más':'Ajustes','')+searchBox('phone')+`<div class="mnav phone"><button type="button" class="nav" data-a="nav" data-v="semana">${ic('week')}<span>7 días</span></button>${listNav()}</div>
 <section><h2 class="h2">Aspecto</h2><div class="looks" role="group" aria-label="Aspecto">${THEMES.map(([k,n,bg,a,i,m])=>`<button type="button" data-a="tema" data-t="${k}" class="${curTheme()===k?'on':''}" aria-pressed="${curTheme()===k}"><span style="background:${bg}"><i style="background:${a}"></i><i style="background:${i}"></i><i style="background:${m}"></i></span>${n}</button>`).join('')}</div><p class="hint" style="margin-top:10px">Automático sigue el modo claro u oscuro de ${nat?'Windows':'tu dispositivo'}. Se elige por separado en cada dispositivo.</p></section>
 <section>
 ${sec('racha','Racha','Cuándo cuenta un día',()=>`<label class="radio"><input type="radio" name="rule" value="must" ${st.rule==='must'?'checked':''}><div><b>Completar todas las imprescindibles</b><p class="hint">Si un día no tiene ninguna marcada, basta con completar una tarea.</p></div></label>
 <label class="radio"><input type="radio" name="rule" value="pct" ${st.rule==='pct'?'checked':''}><div><b>Completar un porcentaje de las tareas del día</b><div style="display:flex;gap:12px;align-items:center"><input type="range" id="s-pct" min="50" max="100" step="5" value="${st.pct}" aria-label="Porcentaje"><b id="s-pctv">${st.pct}%</b></div></div></label>
 <p class="hint">Los días sin tareas no rompen la racha. Los eventos suman si los completas y no restan si no. Cada 7 días seguidos ganas un comodín, hasta tres: si fallas un día, se gasta solo y la racha sigue.</p>`)}
 ${sec('avisos','Avisos','Recordatorios de tareas y eventos',()=>`<label class="fld"><span>Recordatorio mientras queden tareas de hoy</span><select id="s-nag">${op([[0,'Desactivado'],[15,'Cada 15 minutos'],[30,'Cada 30 minutos'],[45,'Cada 45 minutos'],[60,'Cada hora'],[90,'Cada hora y media'],[120,'Cada 2 horas']],st.nag)}</select></label>
 ${nat?`<label class="tg"><span>Alarma en el escritorio<small>A la hora del aviso sale una ventana por encima de todo. Si la quitas, llega una notificación de Windows</small></span><input type="checkbox" id="s-al" ${st.alarm?'checked':''}></label>
 <label class="tg"><span>Sonido de la alarma<small>Suena hasta un minuto o hasta que la atiendas</small></span><input type="checkbox" id="s-as" ${st.alarmSound?'checked':''}></label>
 <button type="button" class="btn ghost sm" style="align-self:flex-start" data-a="alarmtest">Probar la alarma</button>`:''}
 <div id="s-t1"></div><div id="s-t2"></div>
 <p class="hint">El aviso de cada tarea o evento se elige al editarlo. ${host.mobile?'En el móvil los avisos llegan aunque la app esté cerrada. El recordatorio repetido solo funciona en el PC.':'En el PC, Racha avisa mientras está abierta o junto al reloj, aunque cierres la ventana.'}</p>`)}
 ${sec('listas','Listas','Nombres y colores',()=>`<div id="s-lists">${S.meta.lists.map(l=>`<div class="lrow"><input type="color" data-lc="${esc(l.id)}" value="${esc(l.color)}" aria-label="Color de ${esc(l.name)}"><input type="text" data-ln="${esc(l.id)}" value="${esc(l.name)}" aria-label="Nombre de la lista"><button type="button" class="ib" data-a="dlist" data-id="${esc(l.id)}" aria-label="Eliminar lista ${esc(l.name)}">${ic('x')}</button></div>`).join('')}</div><button type="button" class="btn ghost" data-a="nlist">${ic('plus')}Nueva lista</button>`)}
 ${sec('cuenta','Cuenta y nube','Sincroniza el ordenador y el móvil',()=>`${ui.user?`<p style="margin:0">Has entrado como <b>${esc(ui.user.email)}</b>.</p>`:'<p style="margin:0">No has entrado. Las tareas se guardan solo en este dispositivo.</p>'}<p class="hint" id="sync2"></p><button type="button" class="btn alt" data-a="${ui.user?'logout':'login'}">${ui.user?'Cerrar sesión':'Entrar'}</button>`)}
 ${sec('equipo',nat?'Este ordenador':'Este móvil',nat?'Inicio con Windows, atajos y post-it':'Permiso de avisos y versión',()=>`<div id="s-desk" class="set" style="padding:0"></div>
 ${nat?`<label class="tg"><span>Atajos desde cualquier sitio<small>Alt+Mayús+T añade una tarea. Alt+Mayús+P muestra u oculta el post-it</small></span><input type="checkbox" id="s-sc" ${st.shortcut?'checked':''}></label>
 <div><div class="lab">Color del post-it</div><div class="pcol">${PCOL.map(c=>`<button type="button" data-a="pcol" data-c="${c}" class="${st.postit===c?'on':''}" style="background:${c}" aria-label="Color ${c}" aria-pressed="${st.postit===c}"></button>`).join('')}</div></div>`:''}`)}
 ${sec('datos','Datos','Copia de seguridad e importar de Google Tasks',()=>`<h4 style="margin-top:0">Copia de seguridad</h4><p class="hint">Tus tareas se guardan solas.${nat?' En este PC se guarda además una copia cada día.':''} También puedes copiarlas a mano o traer aquí las de tu Racha de Claude.</p>
 <div class="inl"><button type="button" class="btn alt" data-a="exp">${ic('download')}Copiar copia</button><label class="btn alt" style="cursor:pointer">Restaurar desde archivo<input type="file" id="s-imp" accept=".json,application/json" hidden></label></div>
 <label class="fld"><span>O pega aquí una copia</span><textarea id="s-paste" placeholder='{"tasks":…}'></textarea></label><button type="button" class="btn ghost" data-a="imppaste">Restaurar lo pegado</button>
 <h4>Traer tareas de Google Tasks</h4><ol class="hint" style="padding-left:20px"><li>Entra en <a href="https://takeout.google.com" target="_blank" rel="noopener" style="color:var(--act)">takeout.google.com</a>, desmarca todo y deja solo «Tasks».</li><li>Pide la exportación y descarga el archivo .zip que te manda Google.</li><li>Elígelo aquí, sin descomprimir. Verás qué hay antes de importar nada.</li></ol>
 <label class="btn alt" style="cursor:pointer">${ic('download')}Elegir archivo de Google<input type="file" id="s-gt" accept=".zip,.json,application/json,application/zip" hidden></label>
 <h4>Ejemplos y borrado</h4><div class="inl"><button type="button" class="btn alt" data-a="examples">Cargar ejemplos</button><button type="button" class="btn alt" data-a="noex">Quitar ejemplos</button><button type="button" class="btn danger" data-a="wipe">Borrar todo</button></div>`)}
 </section>`}
function mountAjustes(){
 const st=S.meta.settings,m=$('#main'),on=(s,k,f)=>{const e=$(s);if(e)e[k]=f};
 const set=(k,v)=>{st[k]=v;saveMeta(true)};
 m.querySelectorAll('input[name=rule]').forEach(r=>r.onchange=()=>set('rule',r.value));
 on('#s-pct','oninput',e=>{$('#s-pctv').textContent=e.target.value+'%'});on('#s-pct','onchange',e=>set('pct',+e.target.value));
 on('#s-nag','onchange',e=>set('nag',+e.target.value));
 [['#s-t1',[['morning','Resumen de la mañana'],['evening','Aviso de la noche']]],['#s-t2',[['quietFrom','Silencio desde'],['quietTo','Hasta']]]].forEach(([s,f])=>{const el=$(s);if(!el)return;const v={};f.forEach(([k])=>v[k]=st[k]);timeFields(el,f,v,(k,x)=>{v[k]=x},{must:true,done:k=>{if(v[k]&&v[k]!==S.meta.settings[k])set(k,v[k])}})});
 on('#s-al','onchange',e=>set('alarm',e.target.checked));on('#s-as','onchange',e=>set('alarmSound',e.target.checked));
 on('#s-sc','onchange',e=>{set('shortcut',e.target.checked);setupShortcut()});
 m.querySelectorAll('[data-ln]').forEach(i=>i.onchange=()=>{const l=S.meta.lists.find(x=>x.id===i.dataset.ln);if(l&&i.value.trim()){l.name=i.value.trim();saveMeta(true);renderSide()}});
 m.querySelectorAll('[data-lc]').forEach(i=>i.onchange=()=>{const l=S.meta.lists.find(x=>x.id===i.dataset.lc);if(l){l.color=i.value;saveMeta(true);renderSide()}});
 on('#s-imp','onchange',async e=>{const f=e.target.files[0];if(f)importData(await f.text())});
 on('#s-gt','onchange',e=>{const f=e.target.files[0];e.target.value='';if(f)importGoogle(f)});
 drawDeskSettings();drawSync();
}
async function unzipJson(buf){const v=new DataView(buf),u=new Uint8Array(buf);let e=u.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw 0;
 let p=v.getUint32(e+16,true);const n=v.getUint16(e+10,true),out=[];
 for(let i=0;i<n&&v.getUint32(p,true)===0x02014b50;i++){const m=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),h=v.getUint32(p+42,true),name=new TextDecoder().decode(u.subarray(p+46,p+46+nl));
  if(/\.json$/i.test(name)){const st=h+30+v.getUint16(h+26,true)+v.getUint16(h+28,true),raw=u.slice(st,st+cs);out.push(m===0?new TextDecoder().decode(raw):await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text())}
  p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true)}return out}
async function importGoogle(f){let ls=[];try{const buf=await f.arrayBuffer();const u=new Uint8Array(buf);const txts=u[0]===80&&u[1]===75?await unzipJson(buf):[new TextDecoder().decode(u)];
  for(const x of txts){let o;try{o=JSON.parse(x)}catch{continue}if(Array.isArray(o?.items)&&o.items.some(l=>/task/i.test(l?.kind||'')||Array.isArray(l?.items)))ls.push(...o.items)}}catch{}
 const have=new Set(A().map(t=>t.gid).filter(Boolean));
 ls=ls.map(l=>{const all=(l.items||[]).filter(t=>t&&t.id&&String(t.title||'').trim());return{name:String(l.title||'Google'),all,main:all.filter(t=>t.status!=='completed'&&!t.deleted&&!(t.parent&&all.some(p=>p.id===t.parent))&&!have.has(t.id))}});
 if(!ls.length){toast('No encuentro tareas de Google en ese archivo.');return}
 const tot=ls.reduce((a,l)=>a+l.main.length,0);if(!tot){toast('No hay tareas pendientes nuevas en ese archivo.');return}
 modal(`<h2>Importar de Google Tasks</h2><p class="hint">Solo se traen las pendientes, con su fecha, notas y subtareas. Las repeticiones tendrás que ponerlas tú.</p><div class="pl">${ls.map((l,i)=>l.main.length?`<label><input type="checkbox" value="${i}" checked><span><b>${esc(l.name)}</b> <small class="hint">· ${l.main.length} pendientes</small></span></label>`:'').join('')}</div><div class="acts"><button type="button" class="btn ghost" id="g-c">Cancelar</button><button type="button" class="btn" id="g-ok">Importar</button></div>`,(m,close)=>{m.querySelector('#g-c').onclick=close;m.querySelector('#g-ok').onclick=()=>{const ids=[];
  m.querySelectorAll('.pl input:checked').forEach(c=>{const l=ls[+c.value];let L=S.meta.lists.find(x=>x.name.toLowerCase()===l.name.toLowerCase());if(!L){const n=S.meta.lists.length;L={id:nid(),name:l.name,color:LCOL[n%LCOL.length]};S.meta.lists=[...S.meta.lists,L]}
   for(const g of l.main){const id=nid();ids.push(id);const w=(Array.isArray(g.scheduled_time)?g.scheduled_time.find(x=>x?.current)||g.scheduled_time[0]:null)?.start;let date=/^\d{4}-\d\d-\d\d/.test(g.due||'')?g.due.slice(0,10):null,time='';if(w&&!/T00:00:00(\.0+)?Z$/.test(w)&&!isNaN(new Date(w))){const x=new Date(w);date=ds(x);time=p2(x.getHours())+':'+p2(x.getMinutes())}
    saveTask({id,gid:g.id,title:String(g.title).trim(),notes:String(g.notes||''),list:L.id,date,time,must:false,diff:1,repeat:null,subs:l.all.filter(x=>x.parent===g.id).map(x=>({id:nid(),t:String(x.title),done:x.status==='completed'})),comp:{},skips:[],done:false,doneAt:null,created:Date.now(),post:0},true)}});
  saveMeta(true);close();toast(ids.length+(ids.length===1?' tarea importada':' tareas importadas'),()=>ids.forEach(removeTask))}})}
async function importData(txt){let o;try{o=JSON.parse(txt)}catch{toast('Ese archivo no es una copia válida.');return}
 if(!o||typeof o.tasks!=='object'){toast('Ese archivo no es una copia válida.');return}
 const n=Object.keys(o.tasks).length;const c=await ask('Restaurar copia','Se sustituirán tus tareas actuales por las '+n+' de la copia.',[['ok','Restaurar','']]);if(!c)return;
 for(const id of Object.keys(S.tasks))if(!o.tasks[id])removeTask(id);
 for(const t of Object.values(o.tasks))if(t&&t.id)saveTask(clean(t),true);
 S.meta=normMeta(o.meta);saveMeta(true);toast('Copia restaurada: '+n+' tareas');}

function renderRight(){if(ui.view!=='hoy'||ui.q)return;
 const s=stats(),td=todayS(),a=allOn(td),dn=a.filter(x=>isDone(x.t,td)).length;
 $('#right').innerHTML=`<section><div class="stk">${flame(70,'var(--ac)','var(--bg)')}<div><b>${s.streak}</b><span>${s.streak===1?'día':'días'} de racha</span></div></div><p>${esc(streakMsg(s))}</p></section>
 <section><div class="two"><span>Hoy</span><span>${dn} de ${a.length}</span></div>${a.length>14?`<div class="bar12"><i style="width:${dn/a.length*100}%"></i></div>`:`<div class="segs">${a.map((_,i)=>`<i class="${i<dn?'on':''}"></i>`).join('')||'<i></i>'}</div>`}</section>
 <section><h2 class="h2">Tus rangos</h2><div class="rk2">${['dias','tareas'].map(k=>{const i=rankOf(k,s);return `<button type="button" class="tile" data-a="nav" data-v="progreso">${medal(k,Math.max(0,i),i>=0,32)}<span><b>${i<0?'Sin rango':RK[i][0]}</b><small>${k==='dias'?'Racha':'Tareas'}</small></span></button>`}).join('')}</div></section>
 ${soonHTML()}
 <section><h2 class="h2">Comodines</h2>${frzHTML(s)}<p class="hint">Salvan la racha si fallas un día</p></section>`;
}

/* ---------- post-it ---------- */
function postitHTML(){
 const td=todayS(),s=stats(),a=dayAll(td),dn=a.filter(x=>isDone(x.t,td)).length,it=[...overdue(),...a].sort((x,y)=>isDone(x.t,x.d)-isDone(y.t,y.d));
 return `<div class="postit" style="--pc:${esc(S.meta.settings.postit)}"><div class="ph"><strong>Hoy<small>${dn} de ${a.length}</small></strong><span class="fl">${flame(20,'#E2542A')}${s.streak}</span><button type="button" data-a="pcyc" title="Cambiar color" aria-label="Cambiar color">${ic('note')}</button><button type="button" data-a="full" title="Abrir Racha" aria-label="Abrir Racha">${ic('expand')}</button><button type="button" data-a="pclose" title="Ocultar post-it" aria-label="Ocultar post-it">${ic('x')}</button></div>
 <div class="pp"><i style="width:${a.length?dn/a.length*100:0}%"></i></div>
 ${alertsHTML()}${countdowns().slice(0,2).map(t=>`<div class="pcd"><span>${esc(t.title)}</span><span>${esc(leftTxt(t.date))}</span></div>`).join('')}
 <ul class="pul">${it.map(x=>{const t=x.t,d=isDone(t,x.d),sm=[x.over?'Atrasada':'',tm(t),t.must?'Imprescindible':''].filter(Boolean).join(' · ');return `<li class="${d?'d':''} ${isEv(t)?'e':''} ${isPast(t,x.d)?'past':''}"><button type="button" data-a="tg" data-id="${esc(t.id)}" data-d="${esc(x.d||'')}" aria-pressed="${d}" aria-label="${d?'Desmarcar':'Completar'}: ${esc(t.title)}"><i>${ic('check')}</i></button><span>${esc(t.title)}${sm?`<small>${esc(sm)}</small>`:''}${t.subs?.length&&!d&&!isEv(t)?subsHTML(t,x.d):''}</span></li>`}).join('')||'<li><span style="padding-left:10px">Nada pendiente para hoy</span></li>'}</ul>
 <form class="pf" id="pf"><input type="text" id="pi" placeholder="Añadir tarea" aria-label="Añadir tarea"></form></div>`}
function renderPostit(){
 const el0=$('#pdesk');
 if(ui.mode!=='postit'){el0&&el0.remove();document.body.classList.remove('m-postit');return}
 let el=el0;if(!el){el=document.createElement('div');el.id='pdesk';document.body.appendChild(el)}
 document.body.classList.add('m-postit');document.documentElement.style.setProperty('--pc',S.meta.settings.postit);
 const pi=$('#pi');const v=pi?pi.value:'',f=document.activeElement===pi;
 const sc=$('.pul')?.scrollTop||0;el.innerHTML=postitHTML();$('.pul').scrollTop=sc;
 const n=$('#pi');n.value=v;if(f)n.focus();
}

/* ---------- eventos ---------- */
let dragId=null;
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id,d=b.dataset.d;
 switch(a){
  case'tg':e.stopPropagation();toggle(id,d||(S.tasks[id]?.repeat?null:S.tasks[id]?.date));break;
  case'ts':toggleSub(id,b.dataset.s,d||null);break;
  case'fold':ui.fold[id]=!ui.fold[id];renderMain();break;
  case'om':{const t=S.tasks[id];if(!t)break;const before=clean(t);saveTask({...clean(t),omit:{...(t.omit||{}),[d]:1}});toast('Omitida esta vez',()=>saveTask(before));break}
  case'qtp':{const o=parseQuick($('#qi').value,$('#qa').dataset.base||null);ui.qo.tp=o.tp?'':'ev';updChips();$('#qi').focus();break}
  case'qcd':{const o=parseQuick($('#qi').value,$('#qa').dataset.base||null);ui.qo.cd=!o.cd;updChips();$('#qi').focus();break}
  case'slot':openEditor(null,null,{date:b.dataset.tl,time:hmOf(colMin(b,e.clientY,30)),dur:60,tp:'ev'});break;
  case'az':snooze(id,d,+b.dataset.m);break;
  case'ax':closeAlert(id,d);break;
  case'alarmtest':ringTest=true;ringN++;syncAlarm();break;
  case'ed':e.stopPropagation();openEditor(id,d||null);break;
  case'pp':postpone(id);break;
  case'fo':openFocus(id);break;
  case'nav':ui.view=b.dataset.v;ui.q='';ui.qo={};ui.day=null;ui.calD=todayS();ui.sec=null;ui.showDone=true;render();$('#main').scrollTop=0;break;
    case'new':newTask();break;
  case'day':ui.day=d===todayS()?null:d;renderMain();renderRight();break;
  case'wprev':case'wnext':{const n=addD(ui.day||todayS(),a==='wnext'?7:-7);ui.day=n===todayS()?null:n;renderMain();break}
  case'goday':ui.day=null;ui.calD=todayS();renderMain();break;
  case'mcell':if(narrow()){ui.calD=d;renderMain()}else openEditor(null,null,{date:d,tp:'ev'});break;
  case'sec':ui.sec=ui.sec===b.dataset.v?null:b.dataset.v;renderMain();break;
  case'sd':ui.showDone=!ui.showDone;renderMain();break;
  case'plan':openPlan();break;
  case'noplan':S.meta.planned={...S.meta.planned,[todayS()]:'skip'};saveMeta();break;
  case'examples':loadExamples();break;
  case'noex':for(const t of A())if(t.ex)removeTask(t.id);toast('Ejemplos quitados');break;
  case'wipe':{const c=await ask('Borrar todo','Se borrarán todas tus tareas, rachas y logros. No se puede deshacer.',[['ok','Borrar todo','danger']]);if(c){for(const t of A())removeTask(t.id);S.meta=normMeta(null);saveMeta(true);toast('Todo borrado')}break}
  case'cmode':ui.cal=b.dataset.m;lsSet('racha.cal',ui.cal);ui.tls=null;renderMain();$('#main').scrollTop=0;break;
  case'cprev':case'cnext':{const k=a==='cnext'?1:-1,dd=pd(ui.calD);if(ui.cal==='mes'){dd.setDate(1);dd.setMonth(dd.getMonth()+k)}else if(ui.cal==='ano')dd.setFullYear(dd.getFullYear()+k);else dd.setDate(dd.getDate()+(ui.cal==='semana'?7:1)*k);ui.calD=ds(dd);renderMain();break}
  case'ctoday':ui.calD=todayS();renderMain();break;
  case'cday':case'yday':ui.calD=d;ui.cal='dia';renderMain();break;
  case'newd':openEditor(null,null,{date:d,tp:'ev'});break;
  case'nlist':{const n=S.meta.lists.length;S.meta.lists=[...S.meta.lists,{id:'l'+Date.now().toString(36),name:'Lista '+(n+1),color:LCOL[n%LCOL.length]}];saveMeta(true);ui.view='ajustes';ui.q='';ui.sec='listas';render();$('#s-lists .lrow:last-child')?.scrollIntoView({block:'center'});toast('Lista creada: cámbiale el nombre aquí');break}
  case'dlist':{if(S.meta.lists.length<2){toast('Necesitas al menos una lista.');break}const l=listOf(id);const n=A().filter(t=>t.list===id).length;const c=await ask('Eliminar lista','Se eliminará «'+l.name+'». Sus '+n+' elementos pasan a «'+S.meta.lists.find(x=>x.id!==id).name+'».',[['ok','Eliminar','danger']]);if(!c)break;S.meta.lists=S.meta.lists.filter(x=>x.id!==id);for(const t of A())if(t.list===id){t.list=S.meta.lists[0].id;saveTask(t,true)}saveMeta(true);render();break}
  case'pcol':S.meta.settings.postit=b.dataset.c;saveMeta(true);renderMain();break;
  case'pcyc':{const i=PCOL.indexOf(S.meta.settings.postit);S.meta.settings.postit=PCOL[(i+1)%PCOL.length];saveMeta(true);break}
  case'exp':{const txt=JSON.stringify({app:'Racha',version:1,fecha:new Date().toISOString(),tasks:S.tasks,meta:S.meta});try{await navigator.clipboard.writeText(txt);toast('Copia copiada. Pégala en un archivo .json para guardarla.')}catch{const ta=$('#s-paste');if(ta){ta.value=txt;ta.select()}toast('No se pudo copiar: la tienes seleccionada en el cuadro de abajo.')}break}
  case'imppaste':{const v=$('#s-paste').value.trim();if(v)importData(v);break}
  case'postit':nat?.togglePostit(true);break;
  case'pclose':nat?.togglePostit(false);break;
  case'full':nat?.showMain();break;
  case'tema':lsSet('racha.tema',b.dataset.t);applyTheme();renderSide();renderMain();break;
  case'login':openLogin();break;
  case'logout':logout();break;
  case'restart':nat?.installUpdate();break;
  case'backups':nat?.openBackups();break;
  case'mperm':host.mobile.request().then(p=>{ui.nperm=p;if(p!=='granted')toast('Actívalos en los ajustes de Android: Aplicaciones → Racha → Notificaciones.');planMobile(true);renderMain()});break;
 }
});
document.addEventListener('submit',e=>{
 if(e.target.id==='qa'){e.preventDefault();const i=$('#qi');if(addQuick(i.value,e.target.dataset.base||null)){const n=$('#qi');if(n){n.value='';n.focus()}updChips()}}
 if(e.target.id==='pf'){e.preventDefault();const i=$('#pi');if(addQuick(i.value,todayS())){const n=$('#pi');if(n){n.value='';n.focus()}}}
});
function updChips(){const i=$('#qi'),c=$('#qc');if(!i||!c)return;if(!i.value.trim()){ui.qo={};c.innerHTML='';$('#qa').classList.remove('has');return}$('#qa').classList.add('has');const o=parseQuick(i.value,$('#qa').dataset.base||null);c.innerHTML=chipsFor(o)||'Sin fecha'}
let sqT=0;
document.addEventListener('input',e=>{if(e.target.id==='qi')updChips();if(e.target.id==='sq'){clearTimeout(sqT);const v=e.target.value;sqT=setTimeout(()=>{ui.q=v.trim();renderMain();const n=$('#sq');if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length)}},200)}});
document.addEventListener('dragstart',e=>{const el=e.target.closest?.('[data-drag]');if(!el)return;dragId=el.dataset.drag;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',dragId)}catch{}});
document.addEventListener('dragover',e=>{if(dragId&&e.target.closest?.('[data-drop],[data-tl]'))e.preventDefault()});
document.addEventListener('dragend',()=>dragId=null);
document.addEventListener('drop',e=>{const h=e.target.closest?.('[data-tl]');if(h&&dragId){e.preventDefault();const id=dragId;dragId=null;const t=S.tasks[id];if(t&&!t.repeat)moveTo(id,null,{date:h.dataset.tl,time:hmOf(colMin(h,e.clientY))});return}
 const c=e.target.closest?.('[data-drop]');if(!c||!dragId)return;e.preventDefault();const t=S.tasks[dragId];dragId=null;if(!t||t.repeat)return;const nd=c.dataset.drop;if(nd===t.date)return;const before=clean(t);if(!isEv(t)&&t.date&&nd>t.date)t.post=(t.post||0)+1;t.date=nd;saveTask(t);toast('Movida a '+fmtShort(nd).toLowerCase(),()=>saveTask(before))});
document.addEventListener('keydown',e=>{if(e.key==='n'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')&&!$('#layer').children.length){e.preventDefault();if(isPost)$('#pi').focus();else focusAdd()}});

/* ---------- ejemplos ---------- */
function loadExamples(){const td=todayS(),now=Date.now(),mk=(o)=>({id:nid(),notes:'',time:'',must:false,diff:1,repeat:null,subs:[],comp:{},skips:[],done:false,doneAt:null,created:now,post:0,ex:true,list:'personal',date:td,...o});
 const L=id=>S.meta.lists.find(l=>l.id===id)?id:S.meta.lists[0].id;
 [mk({title:'Repasar apuntes 30 minutos',list:L('uni'),must:true,time:'18:00',repeat:{type:'weekdays'},diff:2}),
  mk({title:'Ir al gimnasio',repeat:{type:'perweek',n:3},diff:2}),
  mk({title:'Entregar la práctica de laboratorio',list:L('uni'),date:addD(td,2),diff:3,must:true,subs:[{id:'s1',t:'Redactar resultados',done:true},{id:'s2',t:'Revisar los cálculos',done:false},{id:'s3',t:'Subir el PDF',done:false}]}),
  mk({title:'Comprar fruta y leche',list:L('casa')}),
  mk({title:'Leer 20 páginas',repeat:{type:'daily'},time:'22:30'}),
  mk({title:'Llamar a casa',repeat:{type:'weekly',days:[0]},date:addD(td,(7-dow(td))%7)}),
  mk({title:'Pagar la factura del móvil',list:L('casa'),repeat:{type:'monthly',day:5},date:td.slice(0,8)+'05'}),
  mk({title:'Ordenar el escritorio',list:L('casa'),date:addD(td,-1)}),
  mk({title:'Clase de Química Física',tp:'ev',list:L('uni'),time:'09:00',dur:120,repeat:{type:'weekly',days:[1,3]}}),
  mk({title:'Laboratorio',tp:'ev',list:L('uni'),time:'15:00',dur:180,repeat:{type:'weekly',days:[2],every:2}}),
  mk({title:'Examen de Inorgánica',tp:'ev',cd:true,pre:1440,list:L('uni'),date:addD(td,12),time:'10:00',dur:120}),
  mk({title:'Ideas para el trabajo de fin de grado',list:L('uni'),date:null})
 ].forEach(t=>saveTask(t,true));toast('Tareas de ejemplo cargadas. Puedes quitarlas en Ajustes.')}

/* ---------- escritorio: ventana, bandeja, avisos, atajo ---------- */
let snoozeUntil=0,lastNag=Date.now();
const notified=lsGet('racha.notified',{});
let alerts=lsGet('racha.alerts',[]);
const saveAlerts=()=>{if(!relay({op:'alerts',alerts})){lsSet('racha.alerts',alerts);shareState();planMobile()}};
const liveAlert=x=>{const t=S.tasks[x.id];return t&&!isDone(t,x.d)&&(t.repeat?occurs(t,x.d):t.date===x.d)};
const shown=()=>alerts.filter(x=>!x.until&&liveAlert(x)&&Date.now()-x.at<3*36e5);
const alertsHTML=()=>shown().slice(-3).map(x=>{const t=S.tasks[x.id],k=`data-id="${esc(x.id)}" data-d="${esc(x.d)}"`;return `<div class="alr" role="status"><p>${ic('bell')}<span>${esc(t.title)}${t.time?' · '+esc(tm(t)):''}</span></p><button type="button" class="ok" data-a="tg" ${k}>${isEv(t)?'Completado':'Hecha'}</button><button type="button" data-a="az" data-m="10" ${k} aria-label="Posponer 10 minutos">En 10 min</button><button type="button" data-a="az" data-m="60" ${k} aria-label="Posponer 1 hora">En 1 h</button><button type="button" data-a="ax" ${k} aria-label="Cerrar aviso">${ic('x')}</button></div>`}).join('');
function snooze(id,d,m){const x=alerts.find(x=>x.id===id&&x.d===d);if(!x)return;x.until=Date.now()+m*6e4;saveAlerts();toast('Te aviso otra vez a las '+hmOf(mins(hmNow())+m));if(!isPost)renderMain();renderPostit();updTray()}
function fire(id,d,msg){alerts=alerts.filter(x=>!(x.id===id&&x.d===d)&&liveAlert(x));alerts.push({id,d,at:Date.now(),until:0});saveAlerts();if(nat&&S.meta.settings.alarm){ringing.add(id+'|'+d);ringN++;syncAlarm()}else notify(msg);changed(true,true)}
/* Ventana de alarma del PC: enseña los avisos que han saltado y siguen sin atender. */
const ringing=new Set();let ringN=0,ringTest=false,ringSent='';
function syncAlarm(){if(!nat||isPost)return;
 const on=shown(),live=new Set(on.map(x=>x.id+'|'+x.d));for(const k of ringing)if(!live.has(k))ringing.delete(k);
 const items=on.filter(x=>ringing.has(x.id+'|'+x.d)).reverse().map(x=>{const t=S.tasks[x.id];return{id:x.id,d:x.d,title:t.title,done:isEv(t)?'Completado':'Hecha',at:t.time?atMs(x.d,t.time):0,label:[x.d!==todayS()||!t.time?fmtShort(x.d):'',tm(t)].filter(Boolean).join(' · ')}});
 if(ringTest)items.unshift({id:'',d:'',title:'Así te avisará Racha',done:'Hecha',at:0,label:'Alarma de prueba'});
 const m={items,ring:ringN,sound:S.meta.settings.alarmSound,theme:curTheme()},s=JSON.stringify(m);if(s!==ringSent){ringSent=s;nat.alarm(m)}}
function alarmAct({a,id,d}){
 if(a==='all'){ringing.clear();ringTest=false;ringSent='';syncAlarm();return}
 if(!id){ringTest=false;syncAlarm();return}
 ringing.delete(id+'|'+d);
 if(a==='done'){const t=S.tasks[id];if(t&&!isDone(t,d))toggle(id,d)}
 else if(a==='x')closeAlert(id,d);
 else snooze(id,d,+a);
 syncAlarm()}
function closeAlert(id,d){alerts=alerts.filter(x=>!(x.id===id&&x.d===d));saveAlerts();if(!isPost)renderMain();renderPostit();updTray()}
function markN(k){notified[k]=1;const keep=addD(todayS(),-1);for(const x of Object.keys(notified))if(x.slice(0,10)<keep)delete notified[x];lsSet('racha.notified',notified)}
function notify(body){if(!isPost)nat?.notify(String(body).slice(0,300))}
function drawIcon(v){const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');
 x.fillStyle='#00a86b';x.beginPath();x.arc(16,16,15,0,7);x.fill();x.fillStyle='#fff';
 if(v){x.font='bold '+(v>9?15:19)+'px Segoe UI, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(v>99?'99':String(v),16,17)}
 else{x.strokeStyle='#fff';x.lineWidth=3.5;x.lineCap='round';x.beginPath();x.moveTo(9,16);x.lineTo(14,21);x.lineTo(23,11);x.stroke()}return c.toDataURL('image/png')}
let trayT=0;
function updTray(){clearTimeout(trayT);trayT=setTimeout(()=>{if(!nat||isPost)return;syncAlarm();
 const td=todayS(),items=todayItems(),pend=items.filter(x=>!isDone(x.t,x.d)),ti=itemsOn(td),dn=ti.filter(x=>isDone(x.t,x.d)).length,s=stats();
 const menu=[{label:'Hoy: '+dn+' de '+ti.length+' hechas · racha '+s.streak,enabled:false},
  ...evOn(td).filter(x=>!isPast(x.t,td)&&!isDone(x.t,td)).slice(0,4).map(x=>({label:(tm(x.t)||'Todo el día')+'  '+x.t.title.slice(0,50),enabled:false})),{type:'separator'},
  ...shown().slice(-3).map(x=>({label:'Posponer «'+S.tasks[x.id].title.slice(0,40)+'»',submenu:[10,30,60].map(m=>({label:m<60?m+' minutos':'1 hora',click:()=>snooze(x.id,x.d,m)}))})),
  ...pend.slice(0,10).map(x=>({label:(x.over?'Atrasada: ':'')+(x.t.time?x.t.time+' ':'')+x.t.title.slice(0,60),type:'checkbox',checked:false,click:()=>toggle(x.t.id,x.d)})),
  ...(pend.length>10?[{label:'y '+(pend.length-10)+' más…',enabled:false}]:[]),...(pend.length?[{type:'separator'}]:[]),
  {label:'Añadir tarea…',click:()=>focusAdd()},{label:'Abrir Racha',click:()=>nat.showMain()},{label:'Mostrar u ocultar el post-it',click:()=>nat.togglePostit()},
  {label:snoozeUntil>Date.now()?'Reactivar avisos':'Silenciar avisos 1 hora',click:()=>{snoozeUntil=snoozeUntil>Date.now()?0:Date.now()+36e5;updTray();toast(snoozeUntil?'Avisos silenciados 1 hora':'Avisos reactivados')}},{type:'separator'},{label:'Salir de Racha',click:()=>nat.quit()}];
 const clicks={};let n=0;const ser=a=>a.map(({click,submenu,...m})=>{if(click){m.id='m'+n++;clicks[m.id]=click}if(submenu)m.submenu=ser(submenu);return m});
 trayClicks=clicks;nat.setTray({icon:drawIcon(pend.length),tip:pend.length?'Racha: te quedan '+pend.length+' tareas hoy':'Racha: todo hecho por hoy',menu:ser(menu)})},150)}
let trayClicks={};
function focusAdd(){nat?.showMain();setTimeout(()=>{if(narrow()){newTask();return}let i=$('#qi');if(!i){ui.view='hoy';ui.day=null;ui.q='';render();i=$('#qi')}i?.focus()},nat?120:0)}
function setupShortcut(){if(nat&&!isPost)nat.setShortcuts(!!S.meta.settings.shortcut)}
function inQuiet(hm){const{quietFrom:f,quietTo:t}=S.meta.settings;return f>t?(hm>=f||hm<t):(hm>=f&&hm<t)}
function tick(){syncAlarm();
 const now=Date.now(),td=todayS(),hm=hmNow(),st=S.meta.settings;if(snoozeUntil>now)return;
 for(const x of alerts.filter(x=>x.until&&x.until<=now)){if(liveAlert(x))fire(x.id,x.d,'Recordatorio: '+S.tasks[x.id].title);else{alerts=alerts.filter(y=>y!==x);saveAlerts()}}
 if(inQuiet(hm))return;
 for(const d of [td,addD(td,1)])for(const {t} of allOn(d)){const pre=preOf(t);if(isDone(t,d)||pre<0)continue;const k=d+'|'+t.id+'|'+(t.time||'')+'|';
  if(t.time){const at=atMs(d,t.time);
   const c0=t.created||0;if(at<=now&&now-at<18e5&&at>=c0){if(!notified[k+0]){markN(k+0);fire(t.id,d,(isEv(t)?'Empieza ahora: ':'Ahora: ')+t.title+(t.must?' (imprescindible)':''))}}
   else if(pre>0&&at-pre*6e4<=now&&now<at&&at-pre*6e4>=c0&&!notified[k+pre]){markN(k+pre);const m=Math.round((at-now)/6e4);fire(t.id,d,t.title+(d===td?(m<60?' en '+m+' min':' hoy a las '+t.time):' mañana a las '+t.time))}}
  else if(pre===1440&&d>td&&hm>=st.morning&&!notified[k+pre]){markN(k+pre);fire(t.id,d,'Mañana: '+t.title)}}
 if(!nat)return;
 const items=todayItems(),pend=items.filter(x=>!isDone(x.t,x.d));const s=stats();
 if(hm>=st.morning&&!notified[td+'|m']){markN(td+'|m');const ne=evOn(td).filter(x=>!isDone(x.t,td)).length,cd=countdowns().find(t=>t.date>td&&diffD(td,t.date)<=14);if(items.length||ne||cd)notify('Buenos días. Hoy tienes '+pend.length+(pend.length===1?' tarea':' tareas')+(ne?' y '+ne+(ne===1?' evento':' eventos'):'')+(cd?'. '+cd.title+': '+leftTxt(cd.date).toLowerCase():'')+(pend.length?': '+pend.slice(0,3).map(x=>x.t.title).join(', ')+(pend.length>3?'…':''):'')+'.');lastNag=now;return}
 if(hm>=st.evening&&!notified[td+'|e']&&pend.length){markN(td+'|e');notify('Te quedan '+pend.length+' tareas hoy.'+(s.atRisk&&s.streak>0?' Tu racha de '+s.streak+' días está en juego.':''));lastNag=now;return}
 if(+st.nag>0&&pend.length&&now-lastNag>=st.nag*6e4){lastNag=now;notify('Te quedan '+pend.length+(pend.length===1?' tarea':' tareas')+' hoy: '+pend.slice(0,3).map(x=>x.t.title).join(', ')+(pend.length>3?'…':''))}
}
function drawDeskSettings(){const el=$('#s-desk');if(!el)return;
 if(nat){el.innerHTML=`<label class="tg"><span>Abrir Racha al encender el PC<small>Se queda junto al reloj para poder avisarte</small></span><input type="checkbox" id="s-auto"></label><p class="hint">Versión ${esc(host.version)}. Se actualiza sola.</p><button type="button" class="btn ghost sm" data-a="backups">Abrir la carpeta de copias diarias</button>`;
  const c=$('#s-auto');nat.getAutostart().then(v=>c.checked=v);c.onchange=()=>nat.setAutostart(c.checked);return}
 const p={granted:'Activados',denied:'Bloqueados'}[ui.nperm]||'Sin activar';
 el.innerHTML=`<div class="perm"><span>Avisos</span><b>${p}</b></div>${ui.nperm!=='granted'?'<button type="button" class="btn sm" data-a="mperm">Activar avisos</button>':''}<p class="hint">Si algún aviso llega tarde, quita el ahorro de batería: Ajustes de Android → Aplicaciones → Racha → Batería → Sin restricciones.</p><p class="hint">Si completas algo en el PC, este móvil lo sabrá la próxima vez que abras Racha en él.</p><p class="hint">Versión ${esc(host.version)}</p>`}

/* ---------- avisos en Android: se dejan programados en el sistema ---------- */
function mobilePlan(){
 const now=Date.now(),td=todayS(),st=S.meta.settings,out=[],put=(key,at,body,type,extra)=>{if(at>now+2000&&!inQuiet(hmOf(new Date(at).getHours()*60+new Date(at).getMinutes())))out.push({key,at,title:'Racha',body,type,extra})};
 for(let i=0;i<15;i++){const d=addD(td,i);
  for(const {t} of allOn(d)){const pre=preOf(t);if(isDone(t,d)||pre<0)continue;const ty=isEv(t)?'evento':'tarea',x={id:t.id,d},k=d+'|'+t.id+'|';
   if(t.time){const at=atMs(d,t.time);put(k+0,at,(isEv(t)?'Empieza ahora: ':'Ahora: ')+t.title+(t.must?' (imprescindible)':''),ty,x);if(pre>0)put(k+'p',at-pre*6e4,t.title+(pre>=1440?' · '+fmtLong(d)+' a las '+t.time:' a las '+t.time),ty,x)}
   else if(pre>=1440)put(k+'p',atMs(addD(d,-1),st.morning),'Mañana: '+t.title,ty,x)}
  const its=(i?itemsOn(d):todayItems()).filter(x=>!isDone(x.t,x.d)),ne=evOn(d).filter(x=>!isDone(x.t,d)).length,names=its.slice(0,3).map(x=>x.t.title).join(', ')+(its.length>3?'…':'');
  if(its.length||ne)put(d+'|m',atMs(d,st.morning),'Buenos días. Hoy tienes '+its.length+(its.length===1?' tarea':' tareas')+(ne?' y '+ne+(ne===1?' evento':' eventos'):'')+(names?': '+names:'')+'.');
  if(its.length)put(d+'|e',atMs(d,st.evening),'Repasa tu día: '+names+'.')}
 for(const x of alerts)if(x.until&&liveAlert(x))put('s|'+x.id+'|'+x.d,x.until,'Recordatorio: '+S.tasks[x.id].title,isEv(S.tasks[x.id])?'evento':'tarea',{id:x.id,d:x.d});
 return out.sort((a,b)=>a.at-b.at).slice(0,200)}
let planT=0;
function planMobile(now){if(!host.mobile||ui.nperm!=='granted')return;clearTimeout(planT);const go=()=>host.mobile.schedule(mobilePlan());now?go():planT=setTimeout(go,800)}
function initMobile(){const m=host.mobile;if(!m)return;
 m.permission().then(p=>{ui.nperm=p;planMobile(true);renderMain()});
 m.onAction((a,x)=>{const t=S.tasks[x.id];if(!t)return;if(a==='hecha'){if(!isDone(t,x.d))toggle(x.id,x.d)}
  else if(a==='p10'||a==='p60'){alerts=alerts.filter(y=>!(y.id===x.id&&y.d===x.d));alerts.push({id:x.id,d:x.d,at:Date.now(),until:0});snooze(x.id,x.d,a==='p10'?10:60)}
  else{ui.view='hoy';ui.day=null;ui.q='';render()}});
 m.onActive(on=>{if(on){memo=null;render();tick();checkApk();m.permission().then(p=>{if(p!==ui.nperm){ui.nperm=p;renderMain()}planMobile(true)})}else{pushMeta();planMobile(true)}});
 m.onBack(()=>{const o=$('#layer').lastElementChild;if(o){document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));return true}if(ui.view!=='hoy'||ui.q||ui.day){ui.view='hoy';ui.day=null;ui.q='';render();return true}return false});
 checkApk()}
let apkT=0;
function checkApk(){if(Date.now()-apkT<36e5)return;apkT=Date.now();host.newApk().then(u=>{if(u){ui.upd=u;renderMain()}})}

/* ---------- Windows: dos ventanas, bandeja, atajos y copias ---------- */
function initDesktop(){if(!nat)return;
 host.peer.on(m=>{
  if(isPost){if(m.op==='state'){S.tasks=m.tasks;S.meta=m.meta;alerts=m.alerts;memo=null;renderPostit()}return}
  if(m.op==='hello')shareState();
  else if(m.op==='save')saveTask(m.t);
  else if(m.op==='remove')removeTask(m.id);
  else if(m.op==='meta'){S.meta=normMeta(m.meta);saveMeta(true)}
  else if(m.op==='alerts'){alerts=m.alerts;saveAlerts();renderMain();updTray()}
 });
 if(isPost){host.peer.send({op:'hello'});return}
 nat.on('tray',id=>trayClicks[id]?.());
 nat.on('add',focusAdd);nat.on('alarmAct',alarmAct);syncAlarm();
 nat.on('update',()=>{ui.upd={ready:true};renderMain()});
 setupShortcut();updTray();shareState();setTimeout(tick,4000);
 const bk=()=>{const d=todayS();if(lsGet('racha.bk',null)!==d&&A().length)nat.backup(d,JSON.stringify({app:'Racha',version:1,fecha:new Date().toISOString(),tasks:S.tasks,meta:S.meta})).then(()=>lsSet('racha.bk',d))};
 setTimeout(bk,60000);setInterval(bk,36e5)}

/* ---------- arranque ---------- */
window.addEventListener('pagehide',pushMeta);
let lastDay=todayS();
setInterval(()=>{const t=todayS();if(t!==lastDay){if(ui.calD===lastDay)ui.calD=t;lastDay=t;memo=null;if(!isPost)render();renderPostit();updTray();planMobile()}else{renderRight();const c=$('#nowc');if(c)c.innerHTML=nowHTML();const n=$('.now');if(n)n.style.top=mins(hmNow())/60*HP+'px';if(isPost)renderPostit()}},60000);
if(!isPost)setInterval(tick,nat?5000:30000);
if(isPost){renderPostit();initDesktop()}
else{render();checkAch(true);initDesktop();initMobile();host.cloud.onUser(u=>{ui.authReady=true;onUser(u)})}
}
