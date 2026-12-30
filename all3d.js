// قسم «تمارين 3D»: كل تمارين talktofit مع الأداء الصحيح والأخطاء الشائعة.
(()=>{
const AR={Chest:'الصدر',Lats:'المجنص','Upper Back':'أعلى الظهر','Lower Back':'أسفل الظهر',Traps:'الترابيس',Biceps:'الباي',Triceps:'التراي',Forearms:'الساعد',Abs:'البطن',Obliques:'الخواصر',Quads:'الأفخاذ الأمامية',Quadriceps:'الأفخاذ الأمامية',Hamstrings:'الأفخاذ الخلفية',Glutes:'المؤخرة',Calves:'السمانة',Adductors:'الضامة',Abductors:'المبعدة'};
const TERMS={'بنج':'bench','ضغط':'press','سحب':'pull','تجديف':'row','سكوات':'squat','طعن':'lunge','رفرف':'raise','تفتيح':'fly','شناو':'push-up','عقل':'pull-up','بلانك':'plank','كيبل':'cable','دمبل':'dumbbell','بار':'barbell','جهاز':'machine','سمث':'smith','لاري':'preacher','مطرق':'hammer','ميت':'deadlift','كرنش':'crunch','متوازي':'dip','سمان':'calf','حوض':'hip','تمدد':'stretch'};
const sec=document.createElement('section');sec.className='two';sec.hidden=true;
sec.innerHTML='<div class="card"><div id="view2"><h2 id="vname2"></h2><canvas id="mcv2" role="img" aria-label="مجسم ثلاثي الأبعاد يؤدي التمرين"></canvas></div><small id="vmsg2" role="status"></small><div class="acts" id="vbar2"><button data-a="play">إيقاف / تشغيل</button><button data-a="slow" aria-pressed="false">حركة بطيئة</button><button data-a="sex">ذكر / أنثى</button></div><div class="acts" id="wrong"></div></div><div class="card"><h2>كل تمارين 3D</h2><select aria-label="العضلة"></select><input type="search" placeholder="بحث: bench أو سحب كيبل" aria-label="بحث في تمارين 3D"><small role="status">جارٍ تحميل الفهرس…</small><ul></ul><button class="btn" hidden>المزيد</button></div>';
$('main').append(sec);
const tab=document.createElement('button');tab.dataset.t=document.querySelectorAll('section').length-1;tab.setAttribute('aria-selected','false');tab.textContent='تمارين 3D';
$('nav [data-t="0"]').after(tab);
const card=sec.lastElementChild,[sel,q,note,ul,more]=['select','input','small','ul','.btn'].map(s=>card.querySelector(s));
const view=$('#view2'),msg=$('#vmsg2'),title=$('#vname2'),bar=$('#vbar2'),wrong=$('#wrong');
let all=[],n=30,viewer,current,sex,run=0;
const NAMES={};for(const [a,[id]] of Object.entries(CLIPS))NAMES[id]??=a;
const label=x=>NAMES[x.id]||x.name;
const REG={elbows:'المرفقين',knees:'الركبتين',back:'الظهر',hips:'الورك',shoulders:'الكتفين',wrists:'الرسغين',head:'الرأس',neck:'الرقبة',feet:'القدمين',ankles:'الكاحلين',torso:'الجذع',arms:'الذراعين',legs:'الرجلين'};
const retry=document.createElement('button');retry.textContent='إعادة المحاولة';retry.className='btn';retry.hidden=true;retry.onclick=()=>open(current);msg.after(retry);
const look=document.createElement('button');look.textContent=window.SKIN?'المظهر العادي':'المظهر التشريحي';
look.onclick=()=>{try{localStorage.setItem('look',window.SKIN?'plain':'anatomy');location.reload()}catch(e){}};
bar.append(look);
function mistakes(x){
 const list=x.mistakes||[];wrong.replaceChildren();
 const add=(text,m)=>{const b=document.createElement('button');b.textContent=text;b.setAttribute('aria-pressed',!m);
  b.onclick=()=>{try{viewer.compare(m,!!m);[...wrong.children].forEach(c=>c.setAttribute('aria-pressed',c===b))}catch(e){msg.textContent='هذا الخطأ غير متوفر لهذا التمرين.'}};wrong.append(b)};
 if(list.length){add('الأداء الصحيح',null);list.forEach(m=>add('خطأ'+(REG[m.region]?' '+REG[m.region]:'')+': '+m.label,m))}
}
async function open(x){
 current=x;sex??=$('#sex').value==='f'?'female':'male';
 const id=++run;retry.hidden=true;wrong.replaceChildren();
 title.textContent=label(x);msg.textContent='جارٍ التحميل…';view.classList.add('busy');
 try{
  viewer??=new Viewer3D($('#mcv2'),{data:'data'});viewer.play();
  await viewer.load(x.id,sex,(x.muscles||[]).map(m=>m.share));
  if(id!==run)return;
  mistakes(x);msg.textContent='اسحب للتدوير، وقرّب بإصبعين.';view.classList.remove('busy');
  if(sec.hidden)viewer.pause();
 }catch(e){
  if(id!==run)return;
  console.error(e);msg.textContent='تعذّر عرض المجسم. السبب: '+(e?.message||e);retry.hidden=false;view.classList.remove('busy');
 }
}
const start=()=>{if(!current&&all.length)open(all.find(x=>x.id==='barbell-bench-press')||all[0])};
bar.onclick=e=>{
 const a=e.target.dataset.a;if(!a||!viewer)return;
 if(a==='play')viewer.playing?viewer.pause():viewer.play();
 if(a==='slow'){viewer.speed=viewer.speed===1?.4:1;e.target.setAttribute('aria-pressed',viewer.speed!==1)}
 if(a==='sex'){sex=sex==='male'?'female':'male';open(current)}
};
$('#sex').addEventListener('change',()=>{sex=$('#sex').value==='f'?'female':'male';if(current)open(current)});
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-t]');if(!t)return;
 if(t!==tab)return viewer?.pause();
 viewer?.play();start();
});
const toCourse=name=>{
 const t=$('#txt'),old=t.value.trim();t.value=(old?old+'\n':'')+name+' 3×12';$('#sort').click();
 note.textContent='أُضيف «'+name+'» إلى كورسي.';
};
const main=x=>[...(x.muscles||[])].sort((a,b)=>b.share-a.share)[0]?.name||'';
function draw(){
 const words=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean).map(w=>(Object.entries(TERMS).find(([a])=>w.includes(a))||[,w])[1]);
 const hit=all.filter(x=>(!sel.value||main(x)===sel.value)&&words.every(w=>(x.name+' '+label(x)).toLowerCase().includes(w)));
 note.textContent=hit.length+' تمرين';
 ul.innerHTML=hit.slice(0,n).map(x=>`<li><bdi>${esc(label(x))}</bdi><small>${esc(AR[main(x)]||main(x))}</small><div class="acts"><button data-id="${esc(x.id)}">عرض 3D</button><button data-add="${esc(x.id)}">أضف إلى كورسي</button></div></li>`).join('');
 more.hidden=hit.length<=n;
}
async function load(){
 try{
  const r=await fetch('data/catalog.json');if(!r.ok)throw new Error(r.status);
  const j=await r.json();
  all=(Array.isArray(j)?j:j.exercises||Object.values(j)).filter(x=>x?.id&&x.name);
  sel.innerHTML='<option value="">كل العضلات</option>'+[...new Set(all.map(main))].filter(Boolean).map(m=>`<option value="${esc(m)}">${esc(AR[m]||m)}</option>`).join('');
  draw();if(!sec.hidden)start();
 }catch(e){note.textContent='تعذّر تحميل الفهرس، تحقق من الإنترنت.';more.hidden=false;more.textContent='إعادة المحاولة'}
}
sel.onchange=q.oninput=()=>{n=30;draw()};
more.onclick=()=>{if(!all.length){more.textContent='المزيد';return load()}n+=30;draw()};
ul.onclick=e=>{
 const {id,add}=e.target.dataset,x=all.find(y=>y.id===(id||add));if(!x)return;
 if(add)return toCourse(label(x));
 open(x);view.scrollIntoView({block:'nearest'});
};
load();
})();
