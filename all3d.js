// الأداء الصحيح والأخطاء الشائعة تحت المجسم.
(()=>{
const REG={elbows:'المرفقين',knees:'الركبتين',back:'الظهر',hips:'الورك',shoulders:'الكتفين',wrists:'الرسغين',head:'الرأس',neck:'الرقبة',feet:'القدمين',ankles:'الكاحلين',torso:'الجذع',arms:'الذراعين',legs:'الرجلين'};
const look=document.createElement('button');look.textContent=window.SKIN?'المظهر العادي':'المظهر التشريحي';
look.onclick=()=>{try{localStorage.setItem('look',window.SKIN?'plain':'anatomy');location.reload()}catch(e){}};
$('#vbar').append(look);
let byId={},failed=false;
const panels=[];
// زر «الحركات الخطأ» وقائمتها لكل عارض 3D
function panel(bar,status,getViewer){
 const wrong=document.createElement('div');wrong.className='acts wrong';wrong.hidden=true;
 const toggle=document.createElement('button');toggle.type='button';toggle.setAttribute('aria-expanded','false');toggle.disabled=true;
 bar.after(wrong);
 let id;
 function draw(){
  const list=byId[id]?.mistakes||[];
  wrong.replaceChildren();
  toggle.textContent=failed?'تعذّر تحميل الأخطاء، أعد المحاولة':'الحركات الخطأ';
  toggle.disabled=!failed&&!list.length;
  const add=(text,m)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.setAttribute('aria-pressed',!m);
   b.onclick=()=>{try{getViewer().compare(m,!!m);[...wrong.children].forEach(c=>c.setAttribute('aria-pressed',c===b))}catch(e){status.textContent='هذا الخطأ غير متوفر لهذا التمرين.'}};wrong.append(b)};
  if(list.length){add('الأداء الصحيح',null);list.forEach(m=>add('خطأ'+(REG[m.region]?' '+REG[m.region]:'')+': '+m.label,m))}
 }
 toggle.onclick=()=>{
  if(failed)return load();
  wrong.hidden=!wrong.hidden;toggle.setAttribute('aria-expanded',!wrong.hidden);
  if(wrong.hidden)wrong.firstChild?.click(); // عند الإخفاء يرجع الأداء الصحيح
 };
 draw();
 const p={toggle,draw,show(clip){id=clip;draw()}};
 panels.push(p);return p;
}
// تحت المجسم
const main=panel($('#vbar'),$('#vmsg'),()=>window.viewer3d);
$('#vbar').append(main.toggle);
window.onClip=key=>main.show(CLIPS[key]?.[0]);
// نافذة «عرض 3D»
const dlgBar=$('#cv').parentElement.querySelector('.acts');
const popup=panel(dlgBar,$('#cv').parentElement.querySelector('p'),()=>popupViewer);
dlgBar.querySelector('[data-a="x"]').before(popup.toggle);
let popupViewer;
const loadClip=Viewer3D.prototype.load;
Viewer3D.prototype.load=async function(clip,...args){
 const inPopup=this.canvas===$('#cv');
 if(inPopup){popupViewer=this;popup.show()}
 const done=await loadClip.call(this,clip,...args);
 if(inPopup&&done)popup.show(clip);
 return done;
};
const json=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(r.status+' for '+u);return r.json()});
function load(){
 failed=false;panels.forEach(p=>p.draw());
 json('data/catalog.json').catch(()=>json(window.REPO+'data/catalog.json')).then(j=>{
  byId=Object.fromEntries((Array.isArray(j)?j:j.exercises).map(x=>[x.id,x]));
  panels.forEach(p=>p.draw());
 }).catch(e=>{console.error(e);failed=true;panels.forEach(p=>p.draw())});
}
load();
// معاينة متحركة أمام كل تمرين
const PREV=new Map([["arnold-press",1],["back-extension",1],["barbell-bench-press",1],["barbell-bent-over-row",1],["barbell-close-grip-bench-press",1],["barbell-curl",1],["barbell-deadlift",1],["barbell-hip-thrust",1],["barbell-incline-bench-press",1],["barbell-overhead-press",1],["barbell-romanian-deadlift",1],["barbell-shrug",1],["barbell-squat",1],["barbell-upright-row",1],["barbell-wrist-curl",1],["bicycle-crunches",1],["bodyweight-alternating-lateral-lunge",1],["bodyweight-russian-twist",1],["bodyweight-squat",1],["cable-bar-curl",1],["cable-crossover-rear-delt-fly",1],["cable-front-raise",1],["cable-kickback",1],["cable-low-single-arm-lateral-raise",1],["cable-pec-fly",1],["cable-pull-through",1],["cable-rope-face-pulls",1],["cable-rope-hammer-curl",1],["cable-rope-overhead-tricep-extension",1],["cable-rope-pushdown",1],["cable-upright-row",1],["cable-wood-chopper",1],["captains-chair-knee-raise",1],["cat-camel",1],["chest-supported-t-bar-row",1],["crunches",1],["dead-bug",1],["dead-hang",1],["decline-barbell-bench-press",1],["decline-machine-chest-press",1],["decline-push-up",1],["diamond-push-ups",1],["dumbbell-bench-press",1],["dumbbell-bulgarian-split-squat",1],["dumbbell-chest-fly",1],["dumbbell-concentration-curl",1],["dumbbell-curl",1],["dumbbell-deadlift",1],["dumbbell-decline-bench-press",1],["dumbbell-farmer-carry",1],["dumbbell-front-raise",1],["dumbbell-goblet-squat",1],["dumbbell-hammer-curl",1],["dumbbell-incline-bench-press",1],["dumbbell-incline-curl",1],["dumbbell-lateral-raise",1],["dumbbell-pullover",1],["dumbbell-rear-delt-fly",1],["dumbbell-seated-overhead-press",1],["dumbbell-seated-overhead-tricep-extension",1],["dumbbell-shrug",1],["dumbbell-single-arm-row",1],["dumbbell-single-leg-calf-raise",1],["dumbbell-step-up-high",1],["dumbbell-stiff-leg-deadlift",1],["dumbbell-sumo-squat",1],["dumbbell-upright-row",1],["dumbbell-wrist-curl",1],["dumbbell-wrist-extension",1],["elbow-side-plank",1],["elliptical",1],["ez-bar-curl",1],["ez-bar-preacher-curl",1],["ez-bar-skullcrusher",1],["forward-lunge",1],["front-plank-on-elbows",1],["glute-bridge",1],["good-mornings",1],["hanging-leg-raise",1],["incline-machine-chest-press",1],["incline-push-up",1],["incline-treadmill-walk",1],["inverted-row",1],["jump-rope",1],["kneeling-cable-crunch",1],["lat-pulldown",1],["lying-leg-curl",1],["lying-straight-leg-raise",1],["machine-assisted-pull-up",1],["machine-back-extension",1],["machine-cable-v-bar-push-downs",1],["machine-chest-press",1],["machine-crunch",1],["machine-dips",1],["machine-hack-squat",1],["machine-hip-abduction",1],["machine-hip-adduction",1],["machine-hip-thrust",1],["machine-lat-pullover",1],["machine-lateral-raise",1],["machine-leg-extension",2],["machine-leg-press",2],["machine-neutral-row",2],["machine-pec-fly",2],["machine-preacher-curl",2],["machine-seated-cable-row",2],["machine-seated-calf-raise",2],["neutral-grip-lat-pulldown",2],["nordic-hamstring-curl",2],["parallel-bar-dips",2],["pike-push-up",2],["plate-front-raise",2],["pull-ups",2],["push-up",2],["reverse-grip-barbell-curl",2],["reverse-pec-deck",2],["romanian-deadlift-hamstring-sweeps",2],["seated-leg-curl",2],["selectorized-overhead-press-machine",2],["single-leg-standing-calf-raise",2],["single-legged-romanian-deadlifts",2],["sissy-squat",2],["smith-machine-bench-press",2],["smith-machine-incline-bench-press",2],["smith-machine-seated-overhead-press",2],["smith-machine-squat",2],["smith-machine-standing-shrugs",2],["stability-ball-leg-curl",2],["standing-calf-raise-machine",2],["steady-state-rowing-machine",2],["straight-arm-lat-pulldown",2],["supermans",2],["trap-bar-deadlift",2],["upright-stationary-bike",2]]);
function previews(){
 document.querySelectorAll('#found li,#list li,#plan li,#course li').forEach(li=>{
  if(li.querySelector('.pv'))return;
  const b=li.querySelector('bdi'),name=b?b.textContent:li.firstChild.textContent.trim();
  const hit=byName(name)||matchEx(name),id=hit&&CLIPS[hit.name]?.[0],dir=PREV.get(id);
  if(!dir)return;
  const img=new Image(96,96);img.className='pv';img.loading='lazy';img.alt='حركة تمرين '+hit.name;
  img.onerror=()=>{img.remove();li.classList.remove('has-pv')};
  img.src=`data/previews/${dir}/${id}.webp`;
  li.classList.add('has-pv');li.append(img);
 });
}
new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.matches('.pv'))))previews()}).observe($('main'),{childList:true,subtree:true});
previews();
// بدائل التمرين في «كورسي»: تمارين من نفس مجموعة الفائدة
const picker=document.createElement('dialog');picker.setAttribute('aria-label','بدائل التمرين');document.body.append(picker);
const exerciseOf=line=>ALL.filter(x=>line.startsWith(x.name)).sort((a,b)=>b.name.length-a.name.length)[0]||matchEx(line);
function swap(line,nth,old,name){
 // يبقي العدات كما هي، ويبدل الاسم فقط
 const rest=line.startsWith(old.name)?line.slice(old.name.length).trim():[/[إا]حماء/.test(line)?'إحماء':'',(line.match(/\d.*$/)||[''])[0]].filter(Boolean).join(' ');
 const lines=$('#txt').value.split('\n');let seen=0;
 const i=lines.findIndex(s=>s.trim()===line&&seen++===nth);
 if(i>=0)lines[i]=(name+' '+rest).trim();
 $('#txt').value=lines.join('\n');
 const y=scrollY;$('#sort').click();scrollTo(0,y);
}
function choose(li){
 const line=li.querySelector('bdi').textContent,old=exerciseOf(line);
 const nth=[...document.querySelectorAll('#course li bdi')].filter(b=>b.textContent===line).indexOf(li.querySelector('bdi'));
 const head=document.createElement('h2');head.textContent='بدائل «'+old.name+'»';
 const ul=document.createElement('ul');
 ALL.filter(x=>x.k===old.k&&x.g===old.g&&x.name!==old.name).forEach(x=>{
  const item=document.createElement('li'),b=document.createElement('button'),text=document.createElement('span'),eq=document.createElement('small');
  b.type='button';b.className='choice';
  const id=CLIPS[x.name]?.[0],dir=PREV.get(id);
  if(dir){const img=new Image(72,72);img.loading='lazy';img.alt='';img.src=`data/previews/${dir}/${id}.webp`;b.append(img)}
  eq.textContent=x.eq;text.append(x.name,eq);b.append(text);
  b.onclick=()=>{picker.close();swap(line,nth,old,x.name)};
  item.append(b);ul.append(item);
 });
 const close=document.createElement('button');close.type='button';close.className='btn';close.textContent='إلغاء';close.onclick=()=>picker.close();
 picker.replaceChildren(head,ul,close);picker.showModal();
}
function altButtons(){
 document.querySelectorAll('#course li').forEach(li=>{
  const acts=li.querySelector('.acts'),line=li.querySelector('bdi')?.textContent;
  if(!acts||!line||acts.querySelector('.alt'))return;
  const x=exerciseOf(line);
  if(!x||!ALL.some(y=>y.k===x.k&&y.g===x.g&&y!==x))return;
  const b=document.createElement('button');b.type='button';b.className='alt';b.textContent='بدائل التمرين';b.onclick=()=>choose(li);acts.append(b);
 });
}
new MutationObserver(altButtons).observe($('#course'),{childList:true,subtree:true});
altButtons();
// التحميل للعمل دون إنترنت. يُحفظ في مخزن مستقل لا يمسحه تحديث الموقع
if('caches' in window&&'serviceWorker' in navigator){
 const btn=document.createElement('button'),info=document.createElement('small');
 btn.type='button';btn.className='btn';info.setAttribute('role','status');
 const box=document.createElement('p');box.className='offline';box.append(btn,info);$('main').append(box);
 const FONT=document.querySelector('link[href*="fonts.googleapis"]')?.href;
 const files=['data/skins/male.jpg','data/skins/female.jpg','data/skins/male-anatomy.jpg','data/skins/female-anatomy.jpg',...[...PREV].map(([id,dir])=>`data/previews/${dir}/${id}.webp`)];
 const url=u=>new URL(u,location.href).href;
 const fetchOk=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(r.status+' for '+u);return r};
 async function missing(){
  const cache=await caches.open('offline-data'),have=new Set((await cache.keys()).map(r=>r.url));
  const data=await json('data/offline.json');
  return{cache,data:data.filter(p=>!have.has(url('offline/'+p))),files:files.filter(f=>!have.has(url(f)))};
 }
 function ready(){btn.hidden=true;info.textContent='الموقع جاهز للعمل دون إنترنت.'}
 async function download(){
  btn.disabled=true;info.textContent='جارٍ التحضير…';
  try{
   navigator.storage?.persist?.().catch(()=>{});
   await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;
   const{cache,data,files:rest}=await missing(),index=await json('data/packs/index.json');
   const packs=new Map();data.forEach(p=>{const e=index[p];if(!e)throw new Error('Not indexed: '+p);if(!packs.has(e[0]))packs.set(e[0],[]);packs.get(e[0]).push([p,e])});
   let done=0,failed=0;const total=packs.size+rest.length;
   const step=async job=>{try{await job()}catch(e){if(e.name==='QuotaExceededError')throw e;console.error(e);failed++}info.textContent=`جارٍ التحميل ${Math.round(++done/total*100)}%، أبقِ الصفحة مفتوحة.`};
   for(const[name,list]of packs)await step(async()=>{
    const buf=await(await fetchOk(`data/packs/${name}.bin?offline`)).arrayBuffer();
    for(const[p,[,start,length]]of list){if(buf.byteLength<start+length)throw new Error('Short pack '+name);await cache.put('offline/'+p,new Response(buf.slice(start,start+length)))}
   });
   for(const f of rest)await step(async()=>cache.put(f,await fetchOk(f)));
   if(FONT)try{ // الخط اختياري: يوجد خط بديل
    const css=await fetchOk(FONT),text=await css.clone().text();await cache.put(FONT,css);
    for(const[,u]of text.matchAll(/url\((https:[^)]+)\)/g))await cache.put(u,await fetchOk(u));
   }catch(e){console.error(e)}
   if(failed)throw new Error(failed+' failed');
   ready();
  }catch(e){
   console.error(e);
   info.textContent=e.name==='QuotaExceededError'?'مساحة الجهاز لا تكفي.':'لم يكتمل التحميل. تأكد من الإنترنت ثم أعد المحاولة، وسيكمل من حيث توقف.';
   btn.disabled=false;
  }
 }
 btn.textContent='تحميل للعمل دون إنترنت (نحو 170 ميغابايت)';
 btn.onclick=download;
 missing().then(m=>{if(!m.data.length&&!m.files.length)ready()}).catch(e=>console.error(e));
}
})();
