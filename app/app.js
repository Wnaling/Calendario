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
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
week:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 14h.01M12 14h.01M16 14h.01"/>',
inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7z"/>',
trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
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
const THEMES=[['light','Día','#fff'],['medio','Intermedio','#c8d2cc'],['dark','Noche','#04140d'],['auto','Automático','linear-gradient(90deg,#fff 50%,#04140d 50%)']];
const curTheme=()=>{const t=lsGet('racha.tema','auto');return THEMES.some(x=>x[0]===t)?t:'auto'};
function applyTheme(){const t=curTheme(),r=document.documentElement;if(t==='auto')delete r.dataset.theme;else r.dataset.theme=t;if(!isPost)host.setTheme(t)}
applyTheme();window.addEventListener('storage',e=>{if(e.key==='racha.tema')applyTheme()});

/* ---------- estado ---------- */
const LCOL=['#00a86b','#3b6cff','#e4572e','#9b51e0','#f2a900','#0aa3b5','#d6336c','#5f6b66'];
const PCOL=['#ffd6e0','#fff1a8','#c9f2dc','#cfe3ff'];
const defMeta=()=>({lists:[{id:'personal',name:'Personal',color:'#00a86b'},{id:'uni',name:'Uni',color:'#3b6cff'},{id:'casa',name:'Casa',color:'#e4572e'}],
 settings:{rule:'must',pct:80,nag:30,quietFrom:'23:00',quietTo:'08:00',morning:'09:00',evening:'21:00',shortcut:true,postit:'#ffd6e0'},
 seen:[],planned:{},focus:0,created:todayS()});
const normMeta=m=>{const d=defMeta();m=m&&typeof m==='object'?JSON.parse(JSON.stringify(m)):{};delete m.kind;return{...d,...m,settings:{...d.settings,...(m.settings||{})},lists:Array.isArray(m.lists)&&m.lists.length?m.lists:d.lists,seen:m.seen||[],planned:m.planned||{}}};
const saved=lsGet('racha.v1',null);
const S={tasks:saved?.tasks||{},meta:normMeta(saved?.meta)};
if(!saved&&!isPost)lsSet('racha.v1',{tasks:{},meta:S.meta});
const ui={user:null,upd:null,view:'hoy',cal:lsGet('racha.cal','semana'),calD:todayS(),q:'',mode:isPost?'postit':'app',showDone:false,qo:{},fold:{},tls:null};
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

/* ---------- rachas, XP y estadísticas ---------- */
function dayEval(d){
 const its=[];for(const t of T()){if(t.repeat?.type==='perweek')continue;if(t.created&&ds(t.created)>d)continue;if(occurs(t,d))its.push(t)}
 if(!its.length)return null;
 const ok=t=>t.repeat?!!t.comp?.[d]:(t.done&&t.doneAt&&ds(t.doneAt)<=d);
 const done=its.filter(ok);const st=S.meta.settings;let res;
 if(st.rule==='pct')res=done.length/its.length*100>=st.pct;
 else{const m=its.filter(t=>t.must);res=m.length?m.every(ok):done.length>0}
 const all=done.length===its.length;
 let morning=false;if(all){morning=done.every(t=>{const ts=t.repeat?t.comp[d]:t.doneAt;return typeof ts==='number'&&ds(ts)===d&&new Date(ts).getHours()<12})}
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
 let xp=0,total=0,hard=0,hb=0;const per={};
 for(const t of T()){const pts=(t.diff||1)*10+(t.must?5:0);
  if(t.repeat){for(const k in t.comp||{}){xp+=pts;total++;per[k]=(per[k]||0)+1;if(t.diff===3)hard++}const h=habitStreak(t);if(h>hb)hb=h}
  else if(t.done){xp+=pts;total++;if(t.diff===3)hard++;const k=ds(t.doneAt||Date.now());per[k]=(per[k]||0)+1}}
 xp+=(S.meta.focus||0)*5;
 let level=1;while(xp>=50*level*(level+1))level++;
 const lvStart=50*(level-1)*level,lvEnd=50*level*(level+1);
 let wk=0;for(const k in per){if(dow(k)===6){const n=per[k]+(per[addD(k,1)]||0);if(n>wk)wk=n}else if(dow(k)===0&&!per[addD(k,-1)]){if(per[k]>wk)wk=per[k]}}
 memo={streak:cur,best,fr,used,frozen,okDays,okT,today:tr,atRisk:!!tr&&!okT,xp,level,lvStart,lvEnd,total,hard,habitBest:hb,per,morning,weekendMax:wk,planned:Object.keys(S.meta.planned||{}).length,focus:S.meta.focus||0};
 return memo;
}
const ACH=[
 ['primer','Primer paso','Completa tu primera tarea',s=>s.total>=1],['diez','En marcha','Completa 10 tareas',s=>s.total>=10],
 ['cien','Centenar','Completa 100 tareas',s=>s.total>=100],['quin','Medio millar','Completa 500 tareas',s=>s.total>=500],
 ['r3','Calentando','Racha de 3 días',s=>s.best>=3],['r7','Semana perfecta','Racha de 7 días',s=>s.best>=7],
 ['r14','Quincena','Racha de 14 días',s=>s.best>=14],['r30','Imparable','Racha de 30 días',s=>s.best>=30],
 ['r100','Leyenda','Racha de 100 días',s=>s.best>=100],['hab21','Hábito formado','21 seguidas en una tarea repetitiva',s=>s.habitBest>=21],
 ['madr','Madrugador','Termina todo el día antes de las 12',s=>s.morning>=1],['madr10','Alondra','10 días terminados antes de las 12',s=>s.morning>=10],
 ['finde','Fin de semana activo','5 tareas en un mismo fin de semana',s=>s.weekendMax>=5],['plan5','Planificador','Planifica tu día 5 veces',s=>s.planned>=5],
 ['foco1','Concentrado','Termina una sesión de foco',s=>s.focus>=1],['foco25','Modo monje','25 sesiones de foco',s=>s.focus>=25],
 ['comod','Salvado por la campana','Un comodín salva tu racha',s=>s.used>=1],['dur','Sin miedo','Completa 10 tareas difíciles',s=>s.hard>=10],
 ['n5','Nivel 5','Llega al nivel 5',s=>s.level>=5],['n10','Nivel 10','Llega al nivel 10',s=>s.level>=10]];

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
function chipsFor(o){const c=[];if(o.date)c.push(ic('cal')+esc(fmtShort(o.date)));if(o.time)c.push(ic('clock')+tm(o));if(o.pre>0)c.push(ic('bell')+preTxt(o.pre));if(o.repeat)c.push(ic('repeat')+esc(describeRep(o.repeat,{date:o.date||todayS()})));if(o.list)c.push('<i class="dot" style="background:'+esc(listOf(o.list).color)+'"></i>'+esc(listOf(o.list).name));if(o.must)c.push('Imprescindible');if(o.diff===3)c.push('Difícil');const b=o.date?`<button type="button" class="chip" data-a="qtp" title="Pulsa para cambiar entre tarea y evento">${ic(o.tp?'cal':'check')}${o.tp?'Evento':'Tarea'}</button>`:'';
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
let prevLevel=null;
function changed(quiet,remote){memo=null;shareState();planMobile();
 const ae=document.activeElement;const typing=remote&&ae&&ae.closest&&ae.closest('#main,#layer')&&ae.id!=='qi'&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName);
 if(isPost){}else if(!typing)render();else{ae.addEventListener('blur',()=>render(),{once:true})}
 renderPostit();updTray();if(!isPost)checkAch(quiet);
}
function toggle(id,d){
 const t=S.tasks[id];if(!t||isEv(t))return;if(t.repeat&&(!d||(!occurs(t,d)&&!t.comp?.[d])))return;const before=clean(t);const st0=stats();const wasOk=st0.okT;
 if(t.repeat){t.comp={...(t.comp||{})};if(t.comp[d])delete t.comp[d];else t.comp[d]=Date.now()}
 else{t.done=!t.done;t.doneAt=t.done?Date.now():null}
 alerts=alerts.filter(x=>!(x.id===id&&(!t.repeat||x.d===d)));saveAlerts();
 saveTask(t);
 const s=stats();
 if(isDone(t,d)){const pts=(t.diff||1)*10+(t.must?5:0);
  if(!wasOk&&s.okT){toast('Día completado. Racha: '+s.streak+(s.streak===1?' día':' días'),()=>saveTask(before));notify('Día completado. Tu racha sube a '+s.streak+'.');pulse()}
  else toast('+'+pts+' XP · '+t.title,()=>saveTask(before));
 }
}
function pulse(){document.querySelectorAll('.big,.ph .fl').forEach(e=>{e.classList.remove('pulse');void e.offsetWidth;e.classList.add('pulse')})}
function addQuick(txt,base){
 const o=parseQuick(txt,base);if(!o.title){toast('Escribe un título para la tarea.');return null}
 let list=o.list;if(!list&&ui.view.startsWith('lista:'))list=ui.view.slice(6);
 const t={id:nid(),title:o.title,notes:'',list:list||S.meta.lists[0].id,date:o.date||null,time:o.time,must:o.must,diff:o.diff,repeat:o.repeat,dur:o.dur||0,pre:o.pre,tp:o.tp,cd:o.cd,subs:[],comp:{},skips:[],done:false,doneAt:null,created:Date.now(),post:0};
 ui.qo={};saveTask(t);toast((o.tp?'Evento añadido':'Tarea añadida')+(t.date?' para '+fmtShort(t.date).toLowerCase():''),()=>removeTask(t.id));return t;
}
function postpone(id){const t=S.tasks[id];if(!t||t.repeat)return;const before=clean(t);const nd=addD(todayS()>t.date?todayS():t.date,1);t.date=nd;t.post=(t.post||0)+1;saveTask(t);toast('Movida a '+fmtShort(nd).toLowerCase(),()=>saveTask(before))}
function checkAch(quiet){const s=stats();const nw=ACH.filter(a=>a[3](s)&&!S.meta.seen.includes(a[0]));
 if(prevLevel!=null&&s.level>prevLevel){toast('Subes al nivel '+s.level);notify('Has subido al nivel '+s.level+'.')}prevLevel=s.level;
 if(!nw.length)return;S.meta.seen=[...S.meta.seen,...nw.map(a=>a[0])];
 if(!quiet)nw.slice(0,3).forEach(a=>{toast('Logro desbloqueado: '+a[1]);notify('Logro desbloqueado: '+a[1]+'. '+a[2]+'.')});
 saveMeta(true);
}

/* ---------- toasts y modales ---------- */
function toast(msg,undo){const el=document.createElement('div');el.className='toast';el.innerHTML='<span></span>'+(undo?'<button type="button">Deshacer</button>':'');el.firstChild.textContent=msg;
 if(undo)el.querySelector('button').onclick=()=>{undo();el.remove()};$('#toasts').appendChild(el);setTimeout(()=>el.remove(),undo?6000:3500);
 const ts=$('#toasts');while(ts.children.length>2)ts.firstChild.remove()}
function modal(html,onMount){const ov=document.createElement('div');ov.className='ov';ov.innerHTML='<div class="mod" role="dialog" aria-modal="true">'+html+'</div>';
 ov.addEventListener('mousedown',e=>{if(e.target===ov)close()});const close=()=>{ov.remove();document.removeEventListener('keydown',k)};const k=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',k);
 $('#layer').appendChild(ov);onMount&&onMount(ov.firstChild,close);const f=ov.querySelector('[autofocus]');f&&f.focus();return close}
function ask(title,text,opts){return new Promise(res=>{modal('<h2>'+esc(title)+'</h2><p>'+esc(text)+'</p><div class="acts">'+opts.map((o,i)=>'<button type="button" class="btn '+(o[2]||'alt')+'" data-i="'+i+'">'+esc(o[1])+'</button>').join('')+'<button type="button" class="btn ghost" data-i="-1">Cancelar</button></div>',(m,close)=>{m.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;close();res(i<0?null:opts[i][0])})})})}

/* ---------- editor de tareas y eventos ---------- */
const single=(t,occ,extra)=>{const was=t.comp?.[occ];return{...clean(t),id:nid(),repeat:null,end:null,comp:{},skips:[],omit:{},sc:{},date:occ,done:!!was,doneAt:was||null,post:0,subs:(t.subs||[]).map(s=>({...s,done:subOn(t,s,occ)})),...extra}};
function detach(t0,occ,nt){const base=clean(t0);base.skips=[...(base.skips||[]),occ];if(base.comp)delete base.comp[occ];saveTask(base,true);saveTask(nt)}
function moveTo(id,occ,o){const t0=S.tasks[id];if(!t0)return;const before=clean(t0);const when=x=>fmtShort(x.date).toLowerCase()+(x.time?' · '+tm(x):'');
 if(t0.repeat){const nt=single(t0,occ,o);detach(t0,occ,nt);toast('Solo este día: '+when(nt),()=>{removeTask(nt.id);saveTask(before)});return}
 const t={...clean(t0),...o};if(!isEv(t)&&t0.date&&t.date>t0.date)t.post=(t.post||0)+1;saveTask(t);toast((isEv(t)?'Movido a ':'Movida a ')+when(t),()=>saveTask(before))}
function openEditor(id,occ,preset){
 const t0=id?S.tasks[id]:{id:null,title:'',notes:'',list:(ui.view.startsWith('lista:')?ui.view.slice(6):S.meta.lists[0].id),date:todayS(),time:'',must:false,diff:1,repeat:null,subs:[],comp:{},skips:[],...preset};
 if(!t0)return;const t=clean(t0);const r=t.repeat||{type:'none'};let days=r.days?[...r.days]:[dow(t.date||todayS())];
 let tp=t.tp||'',tpSet=!!id||!!t.tp;let subs=clean(t.subs||[]).map(s=>({...s,done:subOn(t,s,occ)}));const p0=t.pre;
 const html=`<div class="set" style="max-width:none">
 <div class="seg typ" role="group" aria-label="Tipo"><button type="button" data-tp="">${ic('check')}Tarea</button><button type="button" data-tp="ev">${ic('cal')}Evento</button></div>
 <label class="fld"><span>Título</span><input type="text" id="e-title" value="${esc(t.title)}" autofocus></label>
 ${t.repeat&&occ?`<small class="hint">Has abierto la del ${esc(fmtLong(occ).toLowerCase())}. Al guardar eliges si cambias solo ese día o toda la serie.</small>`:''}
 <div class="inl"><label class="fld"><span>${t.repeat?'Desde el día':'Fecha'}</span><input type="date" id="e-date" value="${esc(t.date||'')}"></label><label class="fld"><span>Empieza</span><input type="time" id="e-time" value="${esc(t.time||'')}"></label><label class="fld"><span>Termina</span><input type="time" id="e-fin" value="${t.time&&t.dur?hmOf(mins(t.time)+t.dur):''}"></label></div>
 <div class="inl"><label class="fld"><span>Repetir</span><select id="e-rep">
 <option value="none">No se repite</option><option value="daily">Cada día</option><option value="weekdays">Entre semana (L–V)</option><option value="weekly">Por semanas</option><option value="interval">Cada N días</option><option value="monthly">Cada mes</option><option value="perweek" data-task>X veces por semana</option></select></label>
 <label class="fld"><span>Aviso</span><select id="e-pre">${[...PRE,...(p0>0&&!PRE.some(p=>p[0]===p0)?[[p0,preTxt(p0)]]:[])].map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></label>
 <label class="fld"><span>Lista</span><select id="e-list">${S.meta.lists.map(l=>`<option value="${esc(l.id)}" ${l.id===t.list?'selected':''}>${esc(l.name)}</option>`).join('')}</select></label></div>
 <div id="e-repx"></div>
 <div><label class="tg" data-task><input type="checkbox" id="e-must" ${t.must?'checked':''}> <span>Imprescindible <small class="hint">cuenta para la racha</small></span></label>
 <label class="tg" id="e-cdl"><input type="checkbox" id="e-cd" ${t.cd?'checked':''}> <span>Cuenta atrás <small class="hint">muestra los días que faltan en Hoy y en el post-it</small></span></label></div>
 <div class="fld" data-task><span>Subtareas</span><ul class="subs" id="e-subs"></ul><input type="text" id="e-subn" placeholder="Añadir subtarea y pulsar Intro" aria-label="Añadir subtarea"></div>
 <details class="mo" ${t.notes||t.diff>1?'open':''}><summary>Más opciones</summary><div>
 <label class="fld" data-task><span>Dificultad</span><select id="e-diff"><option value="1">Fácil · 10 XP</option><option value="2">Media · 20 XP</option><option value="3">Difícil · 30 XP</option></select></label>
 <label class="fld"><span>Notas</span><textarea id="e-notes">${esc(t.notes||'')}</textarea></label></div></details>
 </div>
 <div class="acts">${id?'<button type="button" class="btn danger sp" id="e-del">Eliminar</button><button type="button" class="btn ghost" id="e-foc" data-task>'+ic('timer')+'Foco</button>':''}<button type="button" class="btn ghost" id="e-can">Cancelar</button><button type="button" class="btn" id="e-ok">Guardar</button></div>`;
 modal(html,(m,close)=>{
  const g=s=>m.querySelector(s);g('#e-diff').value=String(t.diff||1);g('#e-rep').value=r.type||'none';g('#e-pre').value=String(preOf(t));let preTouched=p0!=null;g('#e-pre').onchange=()=>preTouched=true;
  const drawTp=()=>{m.querySelectorAll('[data-tp]').forEach(b=>{b.classList.toggle('on',b.dataset.tp===tp);b.setAttribute('aria-pressed',b.dataset.tp===tp)});m.querySelectorAll('[data-task]').forEach(e=>{e.hidden=tp==='ev';e.style.display=tp==='ev'?'none':''});
   if(!preTouched)g('#e-pre').value=tp==='ev'?'10':'0';if(tp==='ev'&&g('#e-rep').value==='perweek'){g('#e-rep').value='weekly';repx()}
   g('#e-title').placeholder=tp==='ev'?'Clase, examen, cita…':'Qué tienes que hacer'};
  g('.typ').onclick=e=>{const b=e.target.closest('[data-tp]');if(b){tp=b.dataset.tp;tpSet=true;drawTp()}};
  g('#e-title').addEventListener('input',e=>{if(tpSet)return;const o=parseQuick(e.target.value,todayS());if((o.tp||'')!==tp){tp=o.tp||'';drawTp()}if(o.cd&&g('#e-rep').value==='none')g('#e-cd').checked=true});
  const repx=()=>{const v=g('#e-rep').value;const x=g('#e-repx');g('#e-cdl').style.display=v==='none'?'':'none';
   if(v==='weekly'){x.innerHTML='<div class="inl"><label class="fld" style="flex:0 1 190px"><span>Frecuencia</span><select id="e-ev">'+[1,2,3,4].map(n=>`<option value="${n}" ${(r.every||1)===n?'selected':''}>${n===1?'Todas las semanas':'Cada '+n+' semanas'}</option>`).join('')+(r.every>4?`<option value="${+r.every}" selected>Cada ${+r.every} semanas</option>`:'')+'</select></label><div class="fld"><span>Días</span><div class="days">'+[1,2,3,4,5,6,0].map(i=>`<button type="button" data-d="${i}" class="${days.includes(i)?'on':''}" aria-label="${DIA[i]}" aria-pressed="${days.includes(i)}">${DC[i]}</button>`).join('')+'</div></div></div>'}
   else if(v==='interval')x.innerHTML=`<label class="fld"><span>Cada cuántos días</span><input type="number" id="e-n" min="2" max="365" value="${r.type==='interval'?r.n:2}"></label>`;
   else if(v==='perweek')x.innerHTML=`<label class="fld"><span>Veces por semana</span><input type="number" id="e-n" min="1" max="7" value="${r.type==='perweek'?r.n:3}"></label><small class="hint">Aparece cada día hasta que la completes esas veces en la semana.</small>`;
   else if(v==='monthly')x.innerHTML='<small class="hint">Se repite el mismo día del mes que la fecha de inicio.</small>';
   else x.innerHTML='';
   if(v!=='none')x.insertAdjacentHTML('beforeend',`<label class="fld" style="margin-top:8px"><span>Hasta (opcional)</span><input type="date" id="e-end" value="${esc(t.end||'')}"></label>`)};
  repx();drawTp();g('#e-rep').onchange=repx;
  g('#e-date').onchange=e=>{if(!r.days&&e.target.value){days=[dow(e.target.value)];if(g('#e-rep').value==='weekly')repx()}};
  let lastT=g('#e-time').value;g('#e-time').onchange=e=>{const v=e.target.value,f=g('#e-fin');if(!v)f.value='';else if(f.value&&lastT)f.value=hmOf(mins(f.value)+mins(v)-mins(lastT));else if(tp==='ev')f.value=hmOf(mins(v)+60);lastT=v};
  g('#e-repx').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const d=+b.dataset.d;days=days.includes(d)?days.filter(x=>x!==d):[...days,d];b.classList.toggle('on');b.setAttribute('aria-pressed',days.includes(d))});
  const drawSubs=()=>{g('#e-subs').innerHTML=subs.map((s,i)=>`<li><input type="checkbox" data-si="${i}" ${s.done?'checked':''} aria-label="Hecha"><input type="text" data-st="${i}" value="${esc(s.t)}" aria-label="Subtarea"><button type="button" class="ib" data-sx="${i}" aria-label="Quitar">${ic('x')}</button></li>`).join('')};drawSubs();
  g('#e-subs').addEventListener('input',e=>{const i=e.target.dataset.st;if(i!=null)subs[i].t=e.target.value});
  g('#e-subs').addEventListener('change',e=>{const i=e.target.dataset.si;if(i!=null)subs[i].done=e.target.checked});
  g('#e-subs').addEventListener('click',e=>{const b=e.target.closest('[data-sx]');if(b){subs.splice(+b.dataset.sx,1);drawSubs()}});
  const addSub=()=>{const i=g('#e-subn');if(i.value.trim()){subs.push({id:nid(),t:i.value.trim(),done:false});i.value='';drawSubs()}};
  g('#e-subn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addSub()}});
  g('#e-title').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();g('#e-ok').click()}});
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
   const time=g('#e-time').value,fin=g('#e-fin').value;let date=g('#e-date').value||null;if((rep||ev||time)&&!date)date=todayS();
   if(rep?.type==='monthly')rep.day=+date.slice(8);
   const dur=time&&fin&&fin!==time?((mins(fin)-mins(time))+1440)%1440:0;
   const list=subs.filter(s=>s.t.trim());
   const nt={...t,tp:tp||null,title,notes:g('#e-notes').value,list:g('#e-list').value,date,time,dur,pre:preTouched?+g('#e-pre').value:null,must:!ev&&g('#e-must').checked,cd:!rep&&!!date&&g('#e-cd').checked,diff:ev?1:+g('#e-diff').value,repeat:rep,subs:list,end:rep?(g('#e-end')?.value||null):null};
   if(ev){nt.done=false;nt.doneAt=null;nt.comp={}}
   const added=()=>toast(ev?'Evento añadido':'Tarea añadida',()=>removeTask(nt.id));
   if(!id){nt.id=nid();nt.created=Date.now();nt.comp={};nt.skips=[];nt.done=false;nt.post=0;if(rep)nt.subs=list.map(s=>({...s,done:false}));saveTask(nt);close();added();return}
   if(!ev&&!t0.repeat&&t0.date&&date&&date>t0.date)nt.post=(t0.post||0)+1;
   const dayS=rep?{...(t0.sc||{}),...(occ?{[occ]:Object.fromEntries(list.filter(s=>s.done).map(s=>[s.id,1]))}:{})}:{};
   const repChanged=JSON.stringify(t0.repeat)!==JSON.stringify(rep);
   const K=['date','time','title','must','diff','list'],sched=K.some(k=>t0[k]!==nt[k])||(t0.dur||0)!==dur||(t0.tp||null)!==nt.tp||(t0.notes||'')!==nt.notes||preOf(t0)!==preOf(nt);
   const whole=()=>{const x={...nt};if(rep){x.sc=dayS;x.subs=list.map(s=>({...s,done:false}))}else x.sc={};if(!rep&&t0.repeat)x.comp={};if(rep&&!t0.repeat){x.comp={};x.done=false}saveTask(x)};
   if(t0.repeat&&occ&&sched&&!repChanged){
    const c=await ask('Se repite','¿A qué días aplicas el cambio?',[['one','Solo el '+fmtShort(occ).toLowerCase()],['next','Ese y los siguientes',''],['all','Toda la serie']]);if(!c)return;close();
    if(c==='one'){detach(t0,occ,{...single(t0,occ),...nt,id:nid(),repeat:null,date:date===t0.date?occ:date,end:null,comp:{},skips:[],omit:{},sc:{},done:!!t0.comp?.[occ],doneAt:t0.comp?.[occ]||null,created:t0.created,post:0});return}
    if(c==='all'||occ<=t0.date){whole();return}
    const old=clean(t0);old.end=addD(occ,-1);const moved={};for(const k in old.comp||{})if(k>=occ){moved[k]=old.comp[k];delete old.comp[k]}saveTask(old,true);
    saveTask({...nt,id:nid(),date:date===t0.date?occ:date,comp:moved,sc:dayS,subs:list.map(s=>({...s,done:false})),skips:(t0.skips||[]).filter(k=>k>=occ),created:t0.created});return}
   close();whole();
  };
 });
}

/* ---------- foco ---------- */
let focusT=null;
function openFocus(id){
 const t=S.tasks[id];let mins=25,left=mins*60,run=false,end=0;
 const close=modal(`<h2>Foco</h2><p class="hint">${t?esc(t.title):'Sesión libre'}</p><div class="seg" id="f-seg">${[15,25,50].map(n=>`<button type="button" data-m="${n}" class="${n===25?'on':''}">${n} min</button>`).join('')}</div><div class="timer" id="f-t">25:00</div><div class="acts" style="justify-content:center"><button type="button" class="btn" id="f-go">Empezar</button><button type="button" class="btn ghost" id="f-re">Reiniciar</button><button type="button" class="btn ghost" id="f-cl">Cerrar</button></div>`,(m,cl)=>{
  const g=s=>m.querySelector(s);const draw=()=>{const s=Math.max(0,Math.round(left));g('#f-t').textContent=p2(Math.floor(s/60))+':'+p2(s%60)};
  const stop=()=>{clearInterval(focusT);focusT=null};
  g('#f-seg').onclick=e=>{const b=e.target.closest('[data-m]');if(!b||run)return;mins=+b.dataset.m;left=mins*60;m.querySelectorAll('#f-seg button').forEach(x=>x.classList.toggle('on',x===b));draw()};
  g('#f-go').onclick=()=>{if(run){run=false;stop();left=(end-Date.now())/1000;g('#f-go').textContent='Seguir';return}
   run=true;end=Date.now()+left*1000;g('#f-go').textContent='Pausar';
   focusT=setInterval(()=>{left=(end-Date.now())/1000;draw();if(left<=0){stop();run=false;S.meta.focus=(S.meta.focus||0)+1;saveMeta();notify('Sesión de foco terminada'+(t?': '+t.title:'')+'. Tómate 5 minutos.');
    g('#f-t').textContent='Hecho';g('#f-go').textContent='Otra sesión';left=mins*60;
    if(t&&!isDone(t,todayS()))g('.acts').insertAdjacentHTML('afterbegin','<button type="button" class="btn pink" id="f-dn">Marcar tarea como hecha</button>'),g('#f-dn').onclick=()=>{toggle(t.id,t.repeat?todayS():t.date);cl()}}},250)};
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
function rowHTML(it,opt={}){
 const t=it.t,d=it.d,dn=isDone(t,d),l=listOf(t.list),h=t.repeat?habitStreak(t):0,sd=(t.subs||[]).filter(s=>subOn(t,s,d)).length;
 const c=esc(l.color);
 if(isEv(t)){const mt=[];if((opt.showDate||t.repeat)&&!d){const n=t.repeat?nextOcc(t):t.date;if(n)mt.push('<span>'+ic('cal')+esc(fmtShort(n))+'</span>')}else if(opt.showDate)mt.push('<span>'+ic('cal')+esc(fmtShort(d))+'</span>');
  mt.push('<span>'+(t.time?ic('clock')+esc(tm(t)):'Todo el día')+'</span>');if(t.repeat)mt.push('<span>'+ic('repeat')+esc(describeRep(t.repeat,t))+'</span>');if(t.cd&&d>todayS())mt.push('<span>'+ic('flag')+esc(leftTxt(d))+'</span>');mt.push('<span><i class="dot" style="background:'+c+'"></i>'+esc(l.name)+'</span>');if(t.ex)mt.push('<span class="ex">ejemplo</span>');
  return `<li class="row ev ${isPast(t,d)?'past':''}" style="--c:${c}"><span class="evi">${ic('cal')}</span><div class="rb" data-a="ed" data-id="${esc(t.id)}" data-d="${esc(d||'')}"><div class="rt">${esc(t.title)}</div><div class="rm">${mt.join('')}</div></div></li>`}
 const off=t.repeat&&!d,open=!dn&&!off&&!ui.fold[t.id],nx=off?nextOcc(t):null;
 const meta=[];
 if(nx)meta.push('<span>'+ic('cal')+'Próxima: '+esc(fmtShort(nx).toLowerCase())+'</span>');
 if(it.over)meta.push('<span class="must">'+ic('cal')+'Atrasada · '+esc(fmtShort(d))+'</span>');
 else if(opt.showDate&&t.date)meta.push('<span>'+ic('cal')+esc(fmtShort(t.date))+'</span>');
 if(t.time)meta.push('<span>'+ic('clock')+esc(tm(t))+'</span>');
 if(t.cd&&!dn&&t.date>todayS())meta.push('<span>'+ic('flag')+esc(leftTxt(t.date))+'</span>');
 if(t.must)meta.push('<span class="must">Imprescindible</span>');
 if(t.repeat)meta.push('<span>'+ic('repeat')+esc(describeRep(t.repeat,t))+'</span>');
 if(h>=2)meta.push('<span class="fl">'+ic('flame')+h+(t.repeat.type==='perweek'?' sem.':'')+'</span>');
 if(t.subs?.length)meta.push(off?'<span>'+ic('sub')+t.subs.length+' subtareas</span>':`<button type="button" class="sbt" data-a="fold" data-id="${esc(t.id)}" aria-expanded="${open}" aria-label="Subtareas: ${sd} de ${t.subs.length} hechas">${ic('sub')}${sd}/${t.subs.length}${dn?'':ic(open?'down':'right')}</button>`);
 if(t.diff===3)meta.push('<span>Difícil</span>');
 meta.push('<span><i class="dot" style="background:'+esc(l.color)+'"></i>'+esc(l.name)+'</span>');
 if(t.ex)meta.push('<span class="ex">ejemplo</span>');
 return `<li class="row ${dn?'done':''}" style="--c:${esc(l.color)}"><button type="button" class="ck" data-a="tg" data-id="${esc(t.id)}" data-d="${esc(d||'')}" ${off?'disabled title="Hoy no toca"':''} aria-label="${dn?'Desmarcar':'Completar'}: ${esc(t.title)}">${ic('check')}</button>
 <div class="rb" data-a="ed" data-id="${esc(t.id)}" data-d="${esc(d||'')}"><div class="rt">${esc(t.title)}</div><div class="rm">${meta.join('')}</div>${t.subs?.length&&open?subsHTML(t,d):''}</div>
 <div class="ra">${it.over&&t.repeat?`<button type="button" class="ib" data-a="om" data-id="${esc(t.id)}" data-d="${esc(d)}" title="Omitir esta vez" aria-label="Omitir esta vez">${ic('x')}</button>`:''}${!t.repeat&&!dn?`<button type="button" class="ib" data-a="pp" data-id="${esc(t.id)}" title="Pasar a mañana" aria-label="Pasar a mañana">${ic('arrow')}</button>`:''}${!dn?`<button type="button" class="ib" data-a="fo" data-id="${esc(t.id)}" title="Foco" aria-label="Empezar foco">${ic('timer')}</button>`:''}</div></li>`;
}
const qaHTML=(ph,base)=>`<form class="qa" id="qa" data-base="${esc(base||'')}"><span aria-hidden="true">${ic('plus')}</span><input id="qi" type="text" autocomplete="off" placeholder="${esc(ph)}" aria-label="Añadir tarea"><button class="btn" type="submit">Añadir</button></form><div class="chips" id="qc"><span class="hint">Prueba: «clase de Física de 9 a 11 cada martes» o «entregar práctica el viernes #uni !»</span></div>`;
function stripHTML(){const s=stats();return `<div class="strip"><span class="chip">${ic('flame','fl')}<b>${s.streak}</b> ${s.streak===1?'día':'días'} de racha</span><span class="chip">Nivel ${s.level} · ${s.xp} XP</span><span class="chip">${ic('snow')}${s.fr} comodines</span></div>`}

function render(){$('#app').classList.toggle('wide',ui.view==='cal'&&!ui.q);renderSide();renderMain();renderRight()}
function renderSide(){
 const td=todayS(),nT=todayItems().filter(x=>!isDone(x.t,x.d)).length,nOver=overdue().length;
 const nav=(v,i,l,n)=>`<button type="button" class="nav ${ui.view===v?'on':''}" data-a="nav" data-v="${v}">${ic(i)}<span>${l}</span>${n?`<span class="n">${n}</span>`:''}</button>`;
 $('#side').innerHTML=`<div class="brand"><b>${ic('check')}</b><span>Racha</span></div>
 ${nav('hoy','sun','Hoy',nT||'')}${nav('semana','week',host.mobile?'7 días':'Próximos 7 días')}${nav('cal','cal','Calendario')}${nav('sinfecha','inbox','Sin fecha',T().filter(t=>!t.date&&!t.done).length||'')}${nav('progreso','trophy','Progreso')}${nav('ajustes','gear','Ajustes')}
 <div class="sh"><span>Listas</span><button type="button" data-a="nlist" aria-label="Nueva lista">${ic('plus')}</button></div>
 ${S.meta.lists.map(l=>`<button type="button" class="nav ${ui.view==='lista:'+l.id?'on':''}" data-a="nav" data-v="lista:${esc(l.id)}"><i class="dot" style="background:${esc(l.color)};outline:2px solid rgb(255 255 255 / .6)"></i><span>${esc(l.name)}</span><span class="n">${T().filter(t=>t.list===l.id&&!t.done&&!(t.repeat&&t.end&&t.end<td)).length||''}</span></button>`).join('')}
 <div class="sidefoot">${nat?`<button type="button" class="btn pink sm" data-a="postit">${ic('note')}Post-it de hoy</button>`:''}<div class="sync" id="sync"></div></div>`;
 drawSync();
}
function keepQA(fn){const qi=$('#qi');const v=qi?qi.value:'';const f=document.activeElement===qi;fn();const n=$('#qi');if(n){n.value=v;if(f){n.focus();}updChips()}}
function renderMain(){keepQA(()=>{const v=ui.view;let h='';
 if(ui.q)h=vSearch();else if(v==='hoy')h=vHoy();else if(v==='semana')h=vSemana();else if(v==='cal')h=vCal();else if(v==='sinfecha')h=vSinFecha();else if(v==='progreso')h=vProg();else if(v==='ajustes')h=vAjustes();else if(v.startsWith('lista:'))h=vLista(v.slice(6));
 $('#main').innerHTML=hostBanner()+alertsHTML()+h;mountTl();if(v==='ajustes'&&!ui.q)mountAjustes()})}
const searchBox=()=>`<label class="search">${ic('search')}<input type="text" id="sq" placeholder="Buscar" value="${esc(ui.q)}" aria-label="Buscar tareas"></label>`;
const cdHTML=()=>{const c=countdowns().slice(0,4);return c.length?`<div class="cds" aria-label="Cuenta atrás">${c.map(t=>`<button type="button" class="cdw" data-a="ed" data-id="${esc(t.id)}" data-d="${esc(t.date)}"><b>${esc(leftTxt(t.date))}</b><span>${esc(t.title)}</span><small>${esc(fmtLong(t.date))}${t.time?' · '+esc(t.time):''}</small></button>`).join('')}</div>`:''};
function vHoy(){
 const td=todayS(),items=todayItems(),s=stats(),pending=items.filter(x=>!isDone(x.t,x.d)),done=items.filter(x=>isDone(x.t,x.d));
 const ti=itemsOn(td),tdn=ti.filter(x=>isDone(x.t,x.d)).length,pct=ti.length?Math.round(tdn/ti.length*100):0;
 const over=pending.filter(x=>x.over),rest=pending.filter(x=>!x.over);
 const hr=new Date().getHours();
 let h=`<div class="top"><div><h1>Hoy</h1><div class="sub">${esc(fmtLong(td))} · ${tdn} de ${ti.length} hechas</div></div>${searchBox()}</div>${stripHTML()}
 <div class="prog" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progreso de hoy"><i style="width:${pct}%"></i></div>`;
 h+=cdHTML();
 if(!S.meta.planned?.[td]&&hr>=5&&T().length)h+=`<div class="banner"><p>Planifica tu día: decide qué haces hoy de entre lo atrasado, lo que no tiene fecha y lo próximo.</p><button type="button" class="btn sm" data-a="plan">Planificar</button><button type="button" class="btn ghost sm" data-a="noplan">Ahora no</button></div>`;
 if(s.atRisk&&hr>=18)h+=`<div class="banner"><p>${s.streak>0?'Tu racha de '+(s.streak)+' días sigue viva si terminas lo imprescindible hoy.':'Completa lo de hoy para empezar una racha.'}</p></div>`;
 h+=qaHTML('Añadir tarea para hoy…',td);
 const evs=evOn(td);if(evs.length)h+=`<section class="grp"><h3>Eventos · ${evs.length}</h3><ul class="tl">${evs.map(x=>rowHTML(x)).join('')}</ul></section>`;
 if(!A().length)return h+`<div class="empty"><h3>Empieza con tu primera tarea</h3><p>Escribe arriba lo que tienes que hacer. Puedes poner la fecha, la hora y cada cuánto se repite con palabras normales.</p><button type="button" class="btn alt" data-a="examples">Cargar tareas de ejemplo</button></div>`;
 if(over.length)h+=`<section class="grp"><h3 class="warn">Atrasadas · ${over.length}</h3><ul class="tl">${over.map(x=>rowHTML(x)).join('')}</ul></section>`;
 h+=`<section class="grp"><h3>Pendientes · ${rest.length}</h3><ul class="tl">${rest.map(x=>rowHTML(x)).join('')||'<li class="empty" style="padding:20px">'+(ti.length?'Todo hecho por hoy. Buen trabajo.':'No hay nada para hoy. Añade algo arriba.')+'</li>'}</ul></section>`;
 if(done.length)h+=`<section class="grp"><h3><button type="button" data-a="sd">${ic(ui.showDone?'left':'right')} Hechas · ${done.length}</button></h3>${ui.showDone?`<ul class="tl">${done.map(x=>rowHTML(x)).join('')}</ul>`:''}</section>`;
 return h;
}
function vSemana(){const td=todayS();let h=`<div class="top"><div><h1>Próximos 7 días</h1><div class="sub">Lo que viene esta semana</div></div>${searchBox()}</div>${stripHTML()}${qaHTML('Añadir tarea (escribe la fecha: «el viernes», «15 de enero»…)',td)}`;
 for(let i=0;i<7;i++){const d=addD(td,i),it=[...evOn(d),...sortItems(itemsOn(d))];h+=`<div class="dayh"><h3>${i===0?'Hoy':i===1?'Mañana':cap(DIA[dow(d)])}</h3><span>${esc(fmtLong(d))}</span></div><ul class="tl">${it.map(x=>rowHTML(x)).join('')||'<li class="hint" style="padding:8px">Nada previsto</li>'}</ul>`}
 return h}
function vSinFecha(){const it=T().filter(t=>!t.date&&!t.repeat).sort((a,b)=>a.done-b.done||a.created-b.created).map(t=>({t,d:null}));
 return `<div class="top"><div><h1>Sin fecha</h1><div class="sub">Ideas y cosas por hacer algún día</div></div>${searchBox()}</div>${qaHTML('Añadir tarea sin fecha…','')}<ul class="tl" style="margin-top:12px">${it.map(x=>rowHTML(x)).join('')||'<li class="empty">Nada por aquí.</li>'}</ul>`}
function vLista(id){const l=listOf(id),td=todayS();const ts=T().filter(t=>t.list===l.id);
 const rec=ts.filter(t=>t.repeat&&!(t.end&&t.end<td&&!missed(t))).map(t=>{const m=missed(t);return{t,d:occurs(t,td)?td:m,over:!!m}});
 const evs=A().filter(t=>isEv(t)&&t.list===l.id&&(t.repeat?nextOcc(t):t.date>=td)).sort((a,b)=>(a.repeat?nextOcc(a):a.date)<(b.repeat?nextOcc(b):b.date)?-1:1).map(t=>({t,d:t.repeat?null:t.date}));
 const one=ts.filter(t=>!t.repeat&&!t.done).sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:1).map(t=>({t,d:t.date,over:t.date&&t.date<td}));
 const dn=ts.filter(t=>!t.repeat&&t.done).map(t=>({t,d:t.date}));
 return `<div class="top"><div><h1 style="display:flex;gap:12px;align-items:center"><i class="dot" style="width:18px;height:18px;background:${esc(l.color)}"></i>${esc(l.name)}</h1><div class="sub">${one.length} pendientes · ${rec.length} repetitivas</div></div>${searchBox()}</div>${qaHTML('Añadir a '+l.name+'…','')}
 <section class="grp"><h3>Pendientes</h3><ul class="tl">${one.map(x=>rowHTML(x,{showDate:true})).join('')||'<li class="hint" style="padding:8px">Nada pendiente</li>'}</ul></section>
 ${evs.length?`<section class="grp"><h3>Eventos</h3><ul class="tl">${evs.map(x=>rowHTML(x,{showDate:true})).join('')}</ul></section>`:''}
 ${rec.length?`<section class="grp"><h3>Repetitivas</h3><ul class="tl">${rec.map(x=>rowHTML(x)).join('')}</ul></section>`:''}
 ${dn.length?`<section class="grp"><h3><button type="button" data-a="sd">${ic(ui.showDone?'left':'right')} Hechas · ${dn.length}</button></h3>${ui.showDone?`<ul class="tl">${dn.map(x=>rowHTML(x,{showDate:true})).join('')}</ul>`:''}</section>`:''}`}
function vSearch(){const q=ui.q.toLowerCase();const it=A().filter(t=>(t.title+' '+(t.notes||'')).toLowerCase().includes(q)).map(t=>({t,d:t.repeat?(occurs(t,todayS())?todayS():null):t.date}));
 return `<div class="top"><div><h1>Buscar</h1><div class="sub">${it.length} resultados para «${esc(ui.q)}»</div></div>${searchBox()}</div><ul class="tl">${it.map(x=>rowHTML(x,{showDate:true})).join('')||'<li class="empty">Sin resultados</li>'}</ul>`}

function vCal(){
 const m=ui.cal,d=ui.calD,td=todayS(),dd=pd(d);let title='',body='';
 if(m==='mes'){title=cap(MES[dd.getMonth()])+' '+dd.getFullYear();const first=d.slice(0,8)+'01',start=wkStart(first);
  body='<div class="mgrid">'+['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(x=>`<div class="wd">${x}</div>`).join('');
  for(let i=0;i<42;i++){const x=addD(start,i);if(i===35&&x.slice(5,7)!==d.slice(5,7))break;const it=byTime(allOn(x));const ev=x<td?dayEval(x):null;
   body+=`<div class="cell ${x.slice(5,7)!==d.slice(5,7)?'out':''} ${x===td?'tod':''}" data-a="cday" data-d="${x}" data-drop="${x}"><span class="dn">${+x.slice(8)}</span>${it.slice(0,3).map(o=>`<div class="cc ${isEv(o.t)?'ev':''} ${isDone(o.t,x)?'dn2':''}" style="--c:${esc(listOf(o.t.list).color)}" ${!o.t.repeat?`draggable="true" data-drag="${esc(o.t.id)}"`:''} data-a="ed" data-id="${esc(o.t.id)}" data-d="${x}">${o.t.time?esc(o.t.time)+' ':''}${esc(o.t.title)}</div>`).join('')}${it.length>3?`<span class="more">+${it.length-3} más</span>`:''}${ev&&stats().okDays.has(x)?`<span class="more" style="color:var(--emi)">${ic('flame')}</span>`:''}</div>`}
  body+='</div><p class="hint">Arrastra una tarea o un evento a otro día para moverlo. Pulsa un día para ver su horario.</p>'}
 else if(m==='semana'){const ws=wkStart(d),we=addD(ws,6);title=+ws.slice(8)+' '+MES[pd(ws).getMonth()].slice(0,3)+' – '+(+we.slice(8))+' '+MES[pd(we).getMonth()].slice(0,3);
  body=tlHTML([0,1,2,3,4,5,6].map(i=>addD(ws,i)))}
 else if(m==='dia'){title=fmtLong(d);const it=sortItems(itemsOn(d)).filter(x=>!x.t.time);if(d===td)it.unshift(...overdue());
  body=qaHTML('Añadir para este día…',d)+`<div class="dayg ${it.length?'two':''}">${it.length?`<ul class="tl">${it.map(x=>rowHTML(x)).join('')}</ul>`:''}<div>${tlHTML([d])}</div></div>`}
 else{title=String(dd.getFullYear());const y=dd.getFullYear();const s=stats();
  body='<div class="ygrid">'+MES.map((mn,mi)=>{const f=y+'-'+p2(mi+1)+'-01';const off=(dow(f)+6)%7;const n=dim(f);let c='';for(let k=0;k<off;k++)c+='<b class="e"></b>';
   for(let k=1;k<=n;k++){const x=y+'-'+p2(mi+1)+'-'+p2(k);let lv='';if(x<=td){const p=s.per[x]||0;lv=p>=5?'l3':p>=3?'l2':p>=1?'l1':''}else{const q=allOn(x).length;lv=q?'l1':''}c+=`<b class="${lv} ${x===td?'t':''}" data-a="yday" data-d="${x}" title="${esc(fmtLong(x))}">${k}</b>`}
   return `<div class="ym"><h4>${cap(mn)}</h4><div class="yd">${['L','M','X','J','V','S','D'].map(z=>`<b class="e" style="font-weight:700;color:var(--mut)">${z}</b>`).join('')}${c}</div></div>`}).join('')+'</div><p class="hint">Días pasados: más verde, más tareas completadas. Días futuros: verde claro si hay algo previsto.</p>'}
 return `<div class="top"><div><h1>${esc(title)}</h1><div class="sub">Calendario</div></div>${searchBox()}</div>
 <div class="calbar"><div class="seg">${[['dia','Día'],['semana','Semana'],['mes','Mes'],['ano','Año']].map(([k,l])=>`<button type="button" class="${m===k?'on':''}" data-a="cmode" data-m="${k}">${l}</button>`).join('')}</div>
 <button type="button" class="ib" data-a="cprev" aria-label="Anterior">${ic('left')}</button><button type="button" class="btn ghost sm" data-a="ctoday">Hoy</button><button type="button" class="ib" data-a="cnext" aria-label="Siguiente">${ic('right')}</button>
 <button type="button" class="btn sm" data-a="newd" data-d="${d}" style="margin-left:auto">${ic('plus')}Nuevo</button></div>${body}`;
}
/* horario por horas */
const HP=48;
function tlHTML(ds7){const td=todayS(),one=ds7.length===1,nowY=mins(hmNow())/60*HP;
 const chip=(o,x)=>`<div class="cc ${isEv(o.t)?'ev':''} ${isDone(o.t,x)?'dn2':''}" style="--c:${esc(listOf(o.t.list).color)};flex:none" ${!o.t.repeat?`draggable="true" data-drag="${esc(o.t.id)}"`:''} data-a="ed" data-id="${esc(o.t.id)}" data-d="${x}">${esc(o.t.title)}</div>`;
 const col=x=>{const it=byTime(allOn(x).filter(o=>o.t.time)).map(o=>{const a=mins(o.t.time);return{...o,a,b:Math.min(1440,a+Math.max(30,o.t.dur||(isEv(o.t)?60:30)))}});
  let grp=[],end=-1;const flush=()=>{const n=Math.max(1,...grp.map(g=>g.c+1));grp.forEach(g=>g.n=n);grp=[]};
  for(const o of it){if(o.a>=end){flush();end=-1}const used=new Set(grp.filter(g=>g.b>o.a).map(g=>g.c));o.c=0;while(used.has(o.c))o.c++;grp.push(o);end=Math.max(end,o.b)}flush();
  return it.map(o=>{const t=o.t,dn=isDone(t,x),e=isEv(t),h=(o.b-o.a)/60*HP-2;return `<div class="bk ${e?'':'tk'} ${dn||isPast(t,x)?(dn?'dn2':''):''}" style="--c:${esc(listOf(t.list).color)};top:${o.a/60*HP+1}px;height:${h}px;left:calc(${o.c/o.n*100}% + 2px);width:calc(${100/o.n}% - 5px)" data-bl data-a="ed" data-id="${esc(t.id)}" data-d="${x}" title="${esc(t.title+' · '+tm(t))}">${e?'':`<button type="button" class="bc" data-a="tg" data-id="${esc(t.id)}" data-d="${x}" aria-label="${dn?'Desmarcar':'Completar'}: ${esc(t.title)}"></button>`}<div class="bt">${esc(t.title)}${h>34?`<small>${esc(tm(t))}</small>`:''}</div><div class="rz" data-rz></div></div>`}).join('')};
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
 if(g.k==='new')openEditor(null,null,{date:d,time:hmOf(g.na),dur:g.nd,});
 else if(g.all)moveTo(g.t.id,g.occ,{date:g.all,time:'',dur:0});
 else if(g.k==='size')moveTo(g.t.id,g.occ,{date:g.occ,dur:g.nd});
 else if(d!==g.occ||g.na!==g.a)moveTo(g.t.id,g.occ,{date:d,time:hmOf(g.na)})});
document.addEventListener('click',e=>{if(noClick){noClick=false;e.stopPropagation();e.preventDefault()}},true);

function vProg(){
 const s=stats(),td=todayS();const pctLv=Math.round((s.xp-s.lvStart)/(s.lvEnd-s.lvStart)*100);
 let heat='';const start=addD(wkStart(td),-52*7);for(let i=0;i<53*7;i++){const x=addD(start,i);if(x>td){heat+='<i style="visibility:hidden"></i>';continue}const p=s.per[x]||0;heat+=`<i class="${p>=7?'l4':p>=5?'l3':p>=3?'l2':p>=1?'l1':''}" title="${esc(fmtShort(x))}: ${p} tareas"></i>`}
 const last7=[...Array(7)].map((_,i)=>addD(td,i-6)).map(x=>[x,s.per[x]||0]);const mx=Math.max(1,...last7.map(x=>x[1]));
 const byW=[0,0,0,0,0,0,0];for(const k in s.per)byW[(dow(k)+6)%7]+=s.per[k];const mw=Math.max(1,...byW);const bestW=byW.indexOf(Math.max(...byW));
 const post=T().filter(t=>t.post>0).sort((a,b)=>b.post-a.post).slice(0,5);
 const habits=T().filter(t=>t.repeat&&!(t.end&&t.end<td)).map(t=>[t,habitStreak(t)]).sort((a,b)=>b[1]-a[1]);
 const week=last7.reduce((a,b)=>a+b[1],0);
 return `<div class="top"><div><h1>Progreso</h1><div class="sub">Nivel ${s.level} · ${s.xp} XP en total</div></div></div>
 <div class="cards"><div class="card pk"><b>${s.streak}</b><span>${s.streak===1?'día':'días'} de racha</span></div><div class="card"><b>${s.best}</b><span>mejor racha</span></div><div class="card"><b>${s.fr}<small style="font-size:16px">/3</small></b><span>comodines</span></div><div class="card"><b>${s.total}</b><span>tareas completadas</span></div><div class="card"><b>${week}</b><span>esta semana</span></div></div>
 <div class="card"><div style="display:flex;justify-content:space-between;font-weight:700"><span>Nivel ${s.level}</span><span>${s.xp-s.lvStart} / ${s.lvEnd-s.lvStart} XP para el nivel ${s.level+1}</span></div><div class="prog"><i style="width:${pctLv}%"></i></div><small class="hint">Fácil 10 XP · Media 20 · Difícil 30 · +5 si es imprescindible · +5 por sesión de foco</small></div>
 <section class="sec"><h2>Tu año</h2><div class="scroll"><div class="heat">${heat}</div></div><p class="hint">Cada cuadrado es un día. Más oscuro, más tareas completadas.</p></section>
 <section class="sec"><h2>Últimos 7 días</h2><div class="bars">${last7.map(([x,n])=>`<div class="bar"><span>${x===td?'Hoy':cap(DIA[dow(x)]).slice(0,3)+' '+(+x.slice(8))}</span><div><i style="width:${n/mx*100}%"></i></div><b>${n}</b></div>`).join('')}</div></section>
 <section class="sec"><h2>${s.total?'Tu día más productivo: '+DIA[[1,2,3,4,5,6,0][bestW]]:'Días más productivos'}</h2><div class="bars">${byW.map((n,i)=>`<div class="bar"><span>${cap(DIA[[1,2,3,4,5,6,0][i]])}</span><div><i style="width:${n/mw*100}%"></i></div><b>${n}</b></div>`).join('')}</div></section>
 ${habits.length?`<section class="sec"><h2>Rachas de tus hábitos</h2><div class="bars">${habits.map(([t,n])=>`<div class="bar" style="grid-template-columns:minmax(0,1fr) 120px 60px"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.title)}</span><div><i style="width:${Math.min(100,n/30*100)}%;background:#e4572e"></i></div><b>${n}${t.repeat.type==='perweek'?' sem':''}</b></div>`).join('')}</div></section>`:''}
 ${post.length?`<section class="sec"><h2>Lo que más pospones</h2><ul class="tl">${post.map(t=>`<li class="row"><div class="rb" data-a="ed" data-id="${esc(t.id)}"><div class="rt">${esc(t.title)}</div><div class="rm"><span>Pospuesta ${t.post} ${t.post===1?'vez':'veces'}</span></div></div></li>`).join('')}</ul></section>`:''}
 <section class="sec"><h2>Logros · ${ACH.filter(a=>a[3](s)).length} de ${ACH.length}</h2><div class="achs">${ACH.map(a=>{const on=a[3](s);return `<div class="ach ${on?'on':''}"><span class="md">${ic(on?'star':'trophy')}</span><div><b>${esc(a[1])}</b><small>${esc(a[2])}</small></div></div>`}).join('')}</div></section>`;
}

function vAjustes(){const st=S.meta.settings;
 return `<div class="top"><div><h1>Ajustes</h1><div class="sub">Aspecto, racha, avisos, listas y copia de seguridad</div></div></div>
 <div class="set">
 <section class="sec"><h2>Aspecto</h2><div class="seg temas" role="group" aria-label="Aspecto">${THEMES.map(([k,n,c])=>`<button type="button" data-a="tema" data-t="${k}" class="${curTheme()===k?'on':''}" aria-pressed="${curTheme()===k}"><i class="tsw" style="background:${c}"></i>${n}</button>`).join('')}</div><p class="hint">Automático sigue el modo claro u oscuro de ${nat?'Windows':'tu móvil'}. Se elige por separado en cada dispositivo.</p></section>
 <section class="sec"><h2>Cuándo cuenta un día para la racha</h2>
 <label class="radio"><input type="radio" name="rule" value="must" ${st.rule==='must'?'checked':''}><div><b>Completar todas las imprescindibles</b><br><small class="hint">Si un día no tiene ninguna marcada, basta con completar una tarea.</small></div></label>
 <label class="radio" style="margin-top:8px"><input type="radio" name="rule" value="pct" ${st.rule==='pct'?'checked':''}><div style="flex:1"><b>Completar un porcentaje de las tareas del día</b><div class="inl" style="margin-top:6px"><input type="range" id="s-pct" min="50" max="100" step="5" value="${st.pct}" style="accent-color:var(--em)"><b id="s-pctv" style="flex:0 0 50px">${st.pct}%</b></div></div></label>
 <p class="hint">Los días sin tareas no rompen la racha. Cada 7 días seguidos ganas un comodín (máximo 3): si fallas un día, se gasta solo y la racha sigue.</p></section>
 <section class="sec"><h2>Avisos</h2>
 <label class="fld"><span>Recordatorio mientras queden tareas de hoy</span><select id="s-nag">${[[0,'Desactivado'],[15,'Cada 15 minutos'],[30,'Cada 30 minutos'],[45,'Cada 45 minutos'],[60,'Cada hora'],[90,'Cada hora y media'],[120,'Cada 2 horas']].map(([v,l])=>`<option value="${v}" ${+st.nag===v?'selected':''}>${l}</option>`).join('')}</select></label>
 <div class="inl"><label class="fld"><span>Resumen de la mañana</span><input type="time" id="s-mor" value="${esc(st.morning)}"></label><label class="fld"><span>Aviso de la noche</span><input type="time" id="s-eve" value="${esc(st.evening)}"></label></div>
 <div class="inl"><label class="fld"><span>Silencio desde</span><input type="time" id="s-qf" value="${esc(st.quietFrom)}"></label><label class="fld"><span>hasta</span><input type="time" id="s-qt" value="${esc(st.quietTo)}"></label></div>
 <p class="hint">El aviso de cada tarea o evento se elige al editarlo. Cuando salta uno, puedes posponerlo desde la app, el post-it o el icono de la bandeja. ${host.mobile?'En el móvil los avisos llegan aunque la app esté cerrada. El recordatorio repetido solo funciona en el PC.':'En el PC, Racha avisa mientras está abierta o en la bandeja, aunque cierres la ventana.'}</p></section>
 <section class="sec"><h2>Cuenta y nube</h2>${ui.user?`<p>Has entrado como <b>${esc(ui.user.email)}</b>.</p>`:'<p>No has entrado. Las tareas se guardan solo en este dispositivo.</p>'}<p class="hint" id="sync2"></p><button type="button" class="btn alt" data-a="${ui.user?'logout':'login'}" style="align-self:flex-start">${ui.user?'Cerrar sesión':'Entrar'}</button></section>
 <section class="sec"><h2>${nat?'Windows':'Este móvil'}</h2><div id="s-desk"></div>
 <label class="tg" ${nat?'':'hidden style="display:none"'}><input type="checkbox" id="s-sc" ${st.shortcut?'checked':''}> Atajos desde cualquier sitio: Alt+Mayús+T añade una tarea, Alt+Mayús+P muestra u oculta el post-it</label>
 <div class="fld" ${nat?'':'style="display:none"'}><span>Color del post-it</span><div class="pcol" style="padding:0">${PCOL.map(c=>`<button type="button" data-a="pcol" data-c="${c}" style="background:${c};width:36px;height:36px;${st.postit===c?'outline:3px solid var(--ink)':''}" aria-label="Color ${c}"></button>`).join('')}</div></div></section>
 <section class="sec"><h2>Listas</h2><div id="s-lists" style="display:flex;flex-direction:column;gap:8px">${S.meta.lists.map(l=>`<div class="lrow"><input type="color" data-lc="${esc(l.id)}" value="${esc(l.color)}" aria-label="Color de ${esc(l.name)}"><input type="text" data-ln="${esc(l.id)}" value="${esc(l.name)}" aria-label="Nombre de la lista"><button type="button" class="ib" data-a="dlist" data-id="${esc(l.id)}" aria-label="Eliminar lista ${esc(l.name)}">${ic('x')}</button></div>`).join('')}</div><button type="button" class="btn ghost sm" data-a="nlist" style="margin-top:8px;align-self:flex-start">${ic('plus')}Nueva lista</button></section>
 <section class="sec"><h2>Traer tareas de Google Tasks</h2><ol class="hint" style="padding-left:20px;margin:0 0 12px;font-size:15px">
 <li>Entra en <a href="https://takeout.google.com" target="_blank" rel="noopener" style="color:var(--emi)">takeout.google.com</a>, desmarca todo y deja solo «Tasks».</li><li>Pide la exportación y descarga el archivo .zip que te manda Google.</li><li>Elígelo aquí, sin descomprimir. Verás qué hay antes de importar nada.</li></ol>
 <label class="btn alt" style="cursor:pointer;align-self:flex-start">${ic('download')}Elegir archivo de Google<input type="file" id="s-gt" accept=".zip,.json,application/json,application/zip" hidden></label></section>
 <section class="sec"><h2>Copia de seguridad</h2><p class="hint">Tus tareas se guardan solas. Además puedes copiar una copia de seguridad, o pegar aquí la de tu Racha de Claude para traer tus tareas.${nat?' En este PC se guarda también una copia automática cada día.':''}</p>
 <div class="inl"><button type="button" class="btn alt" data-a="exp">${ic('download')}Copiar copia de seguridad</button><label class="btn alt" style="cursor:pointer">Restaurar desde archivo<input type="file" id="s-imp" accept=".json,application/json" hidden></label></div>
 <label class="fld" style="margin-top:10px"><span>O pega aquí una copia</span><textarea id="s-paste" placeholder='{"tasks":…}'></textarea></label><button type="button" class="btn ghost sm" data-a="imppaste" style="align-self:flex-start">Restaurar lo pegado</button></section>
 <section class="sec"><h2>Datos</h2><div class="inl"><button type="button" class="btn alt" data-a="examples">Cargar tareas de ejemplo</button><button type="button" class="btn alt" data-a="noex">Quitar tareas de ejemplo</button><button type="button" class="btn danger" data-a="wipe">Borrar todo</button></div></section>
 </div>`}
function mountAjustes(){
 const st=S.meta.settings,m=$('#main');
 const set=(k,v)=>{st[k]=v;saveMeta(true)};
 m.querySelectorAll('input[name=rule]').forEach(r=>r.onchange=()=>{set('rule',r.value);memo=null;renderRight()});
 const pc=$('#s-pct');pc.oninput=()=>{$('#s-pctv').textContent=pc.value+'%'};pc.onchange=()=>{set('pct',+pc.value);memo=null;renderRight()};
 $('#s-nag').onchange=e=>set('nag',+e.target.value);
 [['#s-mor','morning'],['#s-eve','evening'],['#s-qf','quietFrom'],['#s-qt','quietTo']].forEach(([s,k])=>$(s).onchange=e=>e.target.value&&set(k,e.target.value));
 $('#s-sc').onchange=e=>{set('shortcut',e.target.checked);setupShortcut()};
 m.querySelectorAll('[data-ln]').forEach(i=>i.onchange=()=>{const l=S.meta.lists.find(x=>x.id===i.dataset.ln);if(l&&i.value.trim()){l.name=i.value.trim();saveMeta(true);renderSide()}});
 m.querySelectorAll('[data-lc]').forEach(i=>i.onchange=()=>{const l=S.meta.lists.find(x=>x.id===i.dataset.lc);if(l){l.color=i.value;saveMeta(true);renderSide()}});
 $('#s-imp').onchange=async e=>{const f=e.target.files[0];if(f)importData(await f.text())};
 $('#s-gt').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)importGoogle(f)};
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

function renderRight(){
 const s=stats(),td=todayS(),ti=itemsOn(td),dn=ti.filter(x=>isDone(x.t,x.d)).length,pct=ti.length?dn/ti.length:0,C=2*Math.PI*32;
 const pctLv=Math.round((s.xp-s.lvStart)/(s.lvEnd-s.lvStart)*100);
 const next=ACH.find(a=>!a[3](s));
 $('#right').innerHTML=`<div><div class="lbl">Racha actual</div><div class="big">${ic('flame')}${s.streak}</div><div class="lbl" style="margin-top:6px">${s.okT?'Hoy ya cuenta':s.today?'Hoy aún no cuenta':'Hoy no tienes tareas'} · mejor: ${s.best}</div></div>
 <div class="ring"><svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="32" fill="none" stroke="currentColor" stroke-opacity=".15" stroke-width="9"/><circle cx="38" cy="38" r="32" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct)}"/></svg><div><b>${dn}/${ti.length}</b><span class="lbl">tareas de hoy</span></div></div>
 <div><div class="lbl" style="display:flex;justify-content:space-between"><span>Nivel ${s.level}</span><span>${s.xp} XP</span></div><div class="xp"><i style="width:${pctLv}%"></i></div></div>
 <div><div class="lbl">Comodines</div><div class="frz">${[0,1,2].map(i=>`<span class="${i<s.fr?'on':''}">${ic('snow')}</span>`).join('')}</div></div>
 ${next?`<div class="nexta"><div class="lbl">Próximo logro</div><b>${esc(next[1])}</b><div>${esc(next[2])}</div></div>`:''}`;
}

/* ---------- post-it ---------- */
function postitHTML(){
 const td=todayS(),items=todayItems(),s=stats(),ti=itemsOn(td),dn=ti.filter(x=>isDone(x.t,x.d)).length;
 return `<div class="postit" style="--pc:${esc(S.meta.settings.postit)}"><div class="ph"><strong>Hoy · ${dn}/${ti.length}</strong><span class="fl">${ic('flame')}${s.streak}</span><button type="button" data-a="pcyc" title="Cambiar color" aria-label="Cambiar color">${ic('note')}</button><button type="button" data-a="full" title="Abrir app completa" aria-label="Abrir app completa">${ic('expand')}</button><button type="button" data-a="pclose" title="Ocultar post-it" aria-label="Ocultar post-it">${ic('x')}</button></div>
 <div class="pp"><i style="width:${ti.length?dn/ti.length*100:0}%"></i></div>
 ${alertsHTML()}${countdowns().slice(0,2).map(t=>`<div class="pcd"><span>${esc(t.title)}</span><span>${esc(leftTxt(t.date))}</span></div>`).join('')}
 <ul class="pul">${evOn(td).filter(x=>!isPast(x.t,td)).map(x=>`<li class="e">${ic('cal')}<span>${esc(x.t.title)}<small>${esc(tm(x.t)||'Todo el día')}</small></span></li>`).join('')}${items.map(x=>{const d=isDone(x.t,x.d);return `<li class="${d?'d':''}"><button type="button" data-a="tg" data-id="${esc(x.t.id)}" data-d="${esc(x.d||'')}" aria-label="${d?'Desmarcar':'Completar'}: ${esc(x.t.title)}"></button><span>${esc(x.t.title)}${x.over||x.t.time||x.t.must?`<small>${[x.over?'Atrasada':'',tm(x.t),x.t.must?'Imprescindible':''].filter(Boolean).join(' · ')}</small>`:''}${x.t.subs?.length&&!d?subsHTML(x.t,x.d):''}</span></li>`}).join('')||'<li style="border:0;opacity:.7">Nada pendiente para hoy</li>'}</ul>
 <form class="pf" id="pf"><input type="text" id="pi" placeholder="Añadir tarea…" aria-label="Añadir tarea"></form></div>`}
function renderPostit(){
 const el0=$('#pdesk');
 if(ui.mode!=='postit'){el0&&el0.remove();document.body.classList.remove('m-postit');return}
 let el=el0;if(!el){el=document.createElement('div');el.id='pdesk';document.body.appendChild(el)}
 const inApp=true;document.body.classList.toggle('m-postit',inApp);document.documentElement.style.setProperty('--pc',S.meta.settings.postit);
 el.className=inApp?'':'pdesk';const pi=$('#pi');const v=pi?pi.value:'',f=document.activeElement===pi;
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
  case'slot':openEditor(null,null,{date:b.dataset.tl,time:hmOf(colMin(b,e.clientY,30)),dur:60});break;
  case'az':snooze(id,d,+b.dataset.m);break;
  case'ax':alerts=alerts.filter(x=>!(x.id===id&&x.d===d));saveAlerts();if(!isPost)renderMain();renderPostit();updTray();break;
  case'ed':e.stopPropagation();openEditor(id,d||null);break;
  case'pp':postpone(id);break;
  case'fo':openFocus(id);break;
  case'nav':ui.view=b.dataset.v;ui.q='';ui.qo={};ui.showDone=false;render();window.scrollTo(0,0);break;
  case'sd':ui.showDone=!ui.showDone;renderMain();break;
  case'plan':openPlan();break;
  case'noplan':S.meta.planned={...S.meta.planned,[todayS()]:'skip'};saveMeta();break;
  case'examples':loadExamples();break;
  case'noex':for(const t of A())if(t.ex)removeTask(t.id);toast('Ejemplos quitados');break;
  case'wipe':{const c=await ask('Borrar todo','Se borrarán todas tus tareas, rachas y logros. No se puede deshacer.',[['ok','Borrar todo','danger']]);if(c){for(const t of A())removeTask(t.id);S.meta=normMeta(null);saveMeta(true);toast('Todo borrado')}break}
  case'cmode':ui.cal=b.dataset.m;lsSet('racha.cal',ui.cal);renderMain();break;
  case'cprev':case'cnext':{const k=a==='cnext'?1:-1,dd=pd(ui.calD);if(ui.cal==='mes'){dd.setDate(1);dd.setMonth(dd.getMonth()+k)}else if(ui.cal==='ano')dd.setFullYear(dd.getFullYear()+k);else dd.setDate(dd.getDate()+(ui.cal==='semana'?7:1)*k);ui.calD=ds(dd);renderMain();break}
  case'ctoday':ui.calD=todayS();renderMain();break;
  case'cday':case'yday':ui.calD=d;ui.cal='dia';renderMain();break;
  case'newd':openEditor(null,null,{date:d});break;
  case'nlist':{const n=S.meta.lists.length;S.meta.lists=[...S.meta.lists,{id:'l'+Date.now().toString(36),name:'Lista '+(n+1),color:LCOL[n%LCOL.length]}];saveMeta(true);if(ui.view!=='ajustes'){ui.view='ajustes';ui.q=''}render();toast('Lista creada: cámbiale el nombre aquí');break}
  case'dlist':{if(S.meta.lists.length<2){toast('Necesitas al menos una lista.');break}const l=listOf(id);const n=A().filter(t=>t.list===id).length;const c=await ask('Eliminar lista','Se eliminará «'+l.name+'». Sus '+n+' elementos pasan a «'+S.meta.lists.find(x=>x.id!==id).name+'».',[['ok','Eliminar','danger']]);if(!c)break;S.meta.lists=S.meta.lists.filter(x=>x.id!==id);for(const t of A())if(t.list===id){t.list=S.meta.lists[0].id;saveTask(t,true)}saveMeta(true);render();break}
  case'pcol':S.meta.settings.postit=b.dataset.c;saveMeta(true);renderMain();break;
  case'pcyc':{const i=PCOL.indexOf(S.meta.settings.postit);S.meta.settings.postit=PCOL[(i+1)%PCOL.length];saveMeta(true);break}
  case'exp':{const txt=JSON.stringify({app:'Racha',version:1,fecha:new Date().toISOString(),tasks:S.tasks,meta:S.meta});try{await navigator.clipboard.writeText(txt);toast('Copia copiada. Pégala en un archivo .json para guardarla.')}catch{const ta=$('#s-paste');if(ta){ta.value=txt;ta.select()}toast('No se pudo copiar: la tienes seleccionada en el cuadro de abajo.')}break}
  case'imppaste':{const v=$('#s-paste').value.trim();if(v)importData(v);break}
  case'postit':nat?.togglePostit(true);break;
  case'pclose':nat?.togglePostit(false);break;
  case'full':nat?.showMain();break;
  case'tema':lsSet('racha.tema',b.dataset.t);applyTheme();renderMain();break;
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
function updChips(){const i=$('#qi'),c=$('#qc');if(!i||!c)return;if(!i.value.trim()){ui.qo={};c.innerHTML='<span class="hint">Prueba: «clase de Física de 9 a 11 cada martes» o «entregar práctica el viernes #uni !»</span>';return}const o=parseQuick(i.value,$('#qa').dataset.base||null);c.innerHTML=chipsFor(o)||'<span class="hint">Sin fecha</span>'}
let sqT=0;
document.addEventListener('input',e=>{if(e.target.id==='qi')updChips();if(e.target.id==='sq'){clearTimeout(sqT);const v=e.target.value;sqT=setTimeout(()=>{ui.q=v.trim();renderMain();const n=$('#sq');if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length)}},200)}});
document.addEventListener('dragstart',e=>{const el=e.target.closest?.('[data-drag]');if(!el)return;dragId=el.dataset.drag;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',dragId)}catch{}});
document.addEventListener('dragover',e=>{if(dragId&&e.target.closest?.('[data-drop],[data-tl]'))e.preventDefault()});
document.addEventListener('dragend',()=>dragId=null);
document.addEventListener('drop',e=>{const h=e.target.closest?.('[data-tl]');if(h&&dragId){e.preventDefault();const id=dragId;dragId=null;const t=S.tasks[id];if(t&&!t.repeat)moveTo(id,null,{date:h.dataset.tl,time:hmOf(colMin(h,e.clientY))});return}
 const c=e.target.closest?.('[data-drop]');if(!c||!dragId)return;e.preventDefault();const t=S.tasks[dragId];dragId=null;if(!t||t.repeat)return;const nd=c.dataset.drop;if(nd===t.date)return;const before=clean(t);if(!isEv(t)&&t.date&&nd>t.date)t.post=(t.post||0)+1;t.date=nd;saveTask(t);toast('Movida a '+fmtShort(nd).toLowerCase(),()=>saveTask(before))});
document.addEventListener('keydown',e=>{if(e.key==='n'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')&&!$('#layer').children.length){const i=isPost?$('#pi'):$('#qi');if(i){e.preventDefault();i.focus()}}});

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
const alertsHTML=()=>shown().slice(-3).map(x=>{const t=S.tasks[x.id],k=`data-id="${esc(x.id)}" data-d="${esc(x.d)}"`;return `<div class="alr" role="status"><p>${ic('bell')}<span>${esc(t.title)}${t.time?' · '+esc(tm(t)):''}</span></p>${isEv(t)?'':`<button type="button" class="ok" data-a="tg" ${k}>Hecha</button>`}<button type="button" data-a="az" data-m="10" ${k} aria-label="Posponer 10 minutos">En 10 min</button><button type="button" data-a="az" data-m="60" ${k} aria-label="Posponer 1 hora">En 1 h</button><button type="button" data-a="ax" ${k} aria-label="Cerrar aviso">${ic('x')}</button></div>`}).join('');
function snooze(id,d,m){const x=alerts.find(x=>x.id===id&&x.d===d);if(!x)return;x.until=Date.now()+m*6e4;saveAlerts();toast('Te aviso otra vez a las '+hmOf(mins(hmNow())+m));if(!isPost)renderMain();renderPostit();updTray()}
function fire(id,d,msg){alerts=alerts.filter(x=>!(x.id===id&&x.d===d)&&liveAlert(x));alerts.push({id,d,at:Date.now(),until:0});saveAlerts();notify(msg);changed(true,true)}
function markN(k){notified[k]=1;const keep=addD(todayS(),-1);for(const x of Object.keys(notified))if(x.slice(0,10)<keep)delete notified[x];lsSet('racha.notified',notified)}
function notify(body){if(!isPost)nat?.notify(String(body).slice(0,300))}
function drawIcon(v){const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');
 x.fillStyle='#00a86b';x.beginPath();x.arc(16,16,15,0,7);x.fill();x.fillStyle='#fff';
 if(v){x.font='bold '+(v>9?15:19)+'px Segoe UI, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(v>99?'99':String(v),16,17)}
 else{x.strokeStyle='#fff';x.lineWidth=3.5;x.lineCap='round';x.beginPath();x.moveTo(9,16);x.lineTo(14,21);x.lineTo(23,11);x.stroke()}return c.toDataURL('image/png')}
let trayT=0;
function updTray(){clearTimeout(trayT);trayT=setTimeout(()=>{if(!nat||isPost)return;
 const td=todayS(),items=todayItems(),pend=items.filter(x=>!isDone(x.t,x.d)),ti=itemsOn(td),dn=ti.filter(x=>isDone(x.t,x.d)).length,s=stats();
 const menu=[{label:'Hoy: '+dn+' de '+ti.length+' hechas · racha '+s.streak,enabled:false},
  ...evOn(td).filter(x=>!isPast(x.t,td)).slice(0,4).map(x=>({label:(tm(x.t)||'Todo el día')+'  '+x.t.title.slice(0,50),enabled:false})),{type:'separator'},
  ...shown().slice(-3).map(x=>({label:'Posponer «'+S.tasks[x.id].title.slice(0,40)+'»',submenu:[10,30,60].map(m=>({label:m<60?m+' minutos':'1 hora',click:()=>snooze(x.id,x.d,m)}))})),
  ...pend.slice(0,10).map(x=>({label:(x.over?'Atrasada: ':'')+(x.t.time?x.t.time+' ':'')+x.t.title.slice(0,60),type:'checkbox',checked:false,click:()=>toggle(x.t.id,x.d)})),
  ...(pend.length>10?[{label:'y '+(pend.length-10)+' más…',enabled:false}]:[]),...(pend.length?[{type:'separator'}]:[]),
  {label:'Añadir tarea…',click:()=>focusAdd()},{label:'Abrir Racha',click:()=>nat.showMain()},{label:'Mostrar u ocultar el post-it',click:()=>nat.togglePostit()},
  {label:snoozeUntil>Date.now()?'Reactivar avisos':'Silenciar avisos 1 hora',click:()=>{snoozeUntil=snoozeUntil>Date.now()?0:Date.now()+36e5;updTray();toast(snoozeUntil?'Avisos silenciados 1 hora':'Avisos reactivados')}},{type:'separator'},{label:'Salir de Racha',click:()=>nat.quit()}];
 const clicks={};let n=0;const ser=a=>a.map(({click,submenu,...m})=>{if(click){m.id='m'+n++;clicks[m.id]=click}if(submenu)m.submenu=ser(submenu);return m});
 trayClicks=clicks;nat.setTray({icon:drawIcon(pend.length),tip:pend.length?'Racha: te quedan '+pend.length+' tareas hoy':'Racha: todo hecho por hoy',menu:ser(menu)})},150)}
let trayClicks={};
function focusAdd(){nat?.showMain();setTimeout(()=>{let i=$('#qi');if(!i){ui.view='hoy';ui.q='';render();i=$('#qi')}i?.focus()},120)}
function setupShortcut(){if(nat&&!isPost)nat.setShortcuts(!!S.meta.settings.shortcut)}
function inQuiet(hm){const{quietFrom:f,quietTo:t}=S.meta.settings;return f>t?(hm>=f||hm<t):(hm>=f&&hm<t)}
function tick(){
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
 if(hm>=st.morning&&!notified[td+'|m']){markN(td+'|m');const ne=evOn(td).length,cd=countdowns().find(t=>t.date>td&&diffD(td,t.date)<=14);if(items.length||ne||cd)notify('Buenos días. Hoy tienes '+pend.length+(pend.length===1?' tarea':' tareas')+(ne?' y '+ne+(ne===1?' evento':' eventos'):'')+(cd?'. '+cd.title+': '+leftTxt(cd.date).toLowerCase():'')+(pend.length?': '+pend.slice(0,3).map(x=>x.t.title).join(', ')+(pend.length>3?'…':''):'')+'.');lastNag=now;return}
 if(hm>=st.evening&&!notified[td+'|e']&&pend.length){markN(td+'|e');notify('Te quedan '+pend.length+' tareas hoy.'+(s.atRisk&&s.streak>0?' Tu racha de '+s.streak+' días está en juego.':''));lastNag=now;return}
 if(+st.nag>0&&pend.length&&now-lastNag>=st.nag*6e4){lastNag=now;notify('Te quedan '+pend.length+(pend.length===1?' tarea':' tareas')+' hoy: '+pend.slice(0,3).map(x=>x.t.title).join(', ')+(pend.length>3?'…':''))}
}
function addMin(hm,n){let[h,m]=hm.split(':').map(Number);m+=n;h+=Math.floor(m/60);m=((m%60)+60)%60;if(h<0)return'00:00';return p2(h)+':'+p2(m)}
function drawDeskSettings(){const el=$('#s-desk');if(!el)return;
 if(nat){el.innerHTML=`<label class="tg"><input type="checkbox" id="s-auto"> Abrir Racha al encender el PC, en la bandeja</label><p class="hint">Versión ${esc(host.version)}. Se actualiza sola.</p><button type="button" class="btn ghost sm" data-a="backups" style="margin-bottom:8px">Abrir la carpeta de copias diarias</button>`;
  const c=$('#s-auto');nat.getAutostart().then(v=>c.checked=v);c.onchange=()=>nat.setAutostart(c.checked);return}
 const p={granted:'Activados',denied:'Bloqueados'}[ui.nperm]||'Sin activar';
 el.innerHTML=`<div class="perm"><span>Avisos</span><b>${p}</b></div>${ui.nperm!=='granted'?'<button type="button" class="btn sm" data-a="mperm" style="margin-top:8px">Activar avisos</button>':''}<p class="hint">Si algún aviso llega tarde, quita el ahorro de batería: Ajustes de Android → Aplicaciones → Racha → Batería → Sin restricciones.</p><p class="hint">Si completas algo en el PC, este móvil lo sabrá la próxima vez que abras Racha en él.</p><p class="hint">Versión ${esc(host.version)}</p>`}

/* ---------- avisos en Android: se dejan programados en el sistema ---------- */
function mobilePlan(){
 const now=Date.now(),td=todayS(),st=S.meta.settings,out=[],put=(key,at,body,type,extra)=>{if(at>now+2000&&!inQuiet(hmOf(new Date(at).getHours()*60+new Date(at).getMinutes())))out.push({key,at,title:'Racha',body,type,extra})};
 for(let i=0;i<15;i++){const d=addD(td,i);
  for(const {t} of allOn(d)){const pre=preOf(t);if(isDone(t,d)||pre<0)continue;const ty=isEv(t)?'evento':'tarea',x={id:t.id,d},k=d+'|'+t.id+'|';
   if(t.time){const at=atMs(d,t.time);put(k+0,at,(isEv(t)?'Empieza ahora: ':'Ahora: ')+t.title+(t.must?' (imprescindible)':''),ty,x);if(pre>0)put(k+'p',at-pre*6e4,t.title+(pre>=1440?' · '+fmtLong(d)+' a las '+t.time:' a las '+t.time),ty,x)}
   else if(pre>=1440)put(k+'p',atMs(addD(d,-1),st.morning),'Mañana: '+t.title,ty,x)}
  const its=(i?itemsOn(d):todayItems()).filter(x=>!isDone(x.t,x.d)),ne=evOn(d).length,names=its.slice(0,3).map(x=>x.t.title).join(', ')+(its.length>3?'…':'');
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
  else{ui.view='hoy';ui.q='';render()}});
 m.onActive(on=>{if(on){memo=null;render();tick();checkApk();m.permission().then(p=>{if(p!==ui.nperm){ui.nperm=p;renderMain()}planMobile(true)})}else{pushMeta();planMobile(true)}});
 m.onBack(()=>{const o=$('#layer').lastElementChild;if(o){document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));return true}if(ui.view!=='hoy'||ui.q){ui.view='hoy';ui.q='';render();return true}return false});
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
 nat.on('add',focusAdd);
 nat.on('update',()=>{ui.upd={ready:true};renderMain()});
 setupShortcut();updTray();shareState();setTimeout(tick,4000);
 const bk=()=>{const d=todayS();if(lsGet('racha.bk',null)!==d&&A().length)nat.backup(d,JSON.stringify({app:'Racha',version:1,fecha:new Date().toISOString(),tasks:S.tasks,meta:S.meta})).then(()=>lsSet('racha.bk',d))};
 setTimeout(bk,60000);setInterval(bk,36e5)}

/* ---------- arranque ---------- */
window.addEventListener('pagehide',pushMeta);
let lastDay=todayS();
setInterval(()=>{const t=todayS();if(t!==lastDay){lastDay=t;memo=null;if(!isPost)render();renderPostit();updTray();planMobile()}else{renderRight();const n=$('.now');if(n)n.style.top=mins(hmNow())/60*HP+'px';if(isPost)renderPostit()}},60000);
if(!isPost)setInterval(tick,30000);
if(isPost){renderPostit();initDesktop()}
else{render();prevLevel=stats().level;checkAch(true);initDesktop();initMobile();host.cloud.onUser(u=>{ui.authReady=true;onUser(u)})}
}
