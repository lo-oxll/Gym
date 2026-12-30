// كل تمارين talktofit: الفهرس والحركات تُجلب من المستودع عند الطلب.
(()=>{
const AR={Chest:'الصدر',Lats:'المجنص','Upper Back':'أعلى الظهر','Lower Back':'أسفل الظهر',Traps:'الترابيس',Biceps:'الباي',Triceps:'التراي',Forearms:'الساعد',Abs:'البطن',Obliques:'الخواصر',Quads:'الأفخاذ الأمامية',Quadriceps:'الأفخاذ الأمامية',Hamstrings:'الأفخاذ الخلفية',Glutes:'المؤخرة',Calves:'السمانة',Adductors:'الضامة',Abductors:'المبعدة'};
const TERMS={'بنج':'bench','ضغط':'press','سحب':'pull','تجديف':'row','سكوات':'squat','طعن':'lunge','رفرف':'raise','تفتيح':'fly','شناو':'push-up','عقل':'pull-up','بلانك':'plank','كيبل':'cable','دمبل':'dumbbell','بار':'barbell','جهاز':'machine','سمث':'smith','لاري':'preacher','مطرق':'hammer','ميت':'deadlift','كرنش':'crunch','متوازي':'dip','سمان':'calf','حوض':'hip','تمدد':'stretch'};
const box=document.createElement('div');box.className='card';
box.innerHTML='<h2>كل تمارين 3D</h2><select aria-label="العضلة"></select><input type="search" placeholder="بحث: bench أو سحب كيبل" aria-label="بحث في تمارين 3D"><small role="status">جارٍ تحميل الفهرس…</small><ul></ul><button class="btn" hidden>المزيد</button>';
$('.two').after(box);
const [sel,q,note,ul,more]=['select','input','small','ul','button'].map(s=>box.querySelector(s));
let all=[],n=30;
const NAMES={};for(const [a,[id]] of Object.entries(CLIPS))NAMES[id]??=a;
const label=x=>NAMES[x.id]||x.name;
const REG={elbows:'المرفقين',knees:'الركبتين',back:'الظهر',hips:'الورك',shoulders:'الكتفين',wrists:'الرسغين',head:'الرأس',neck:'الرقبة',feet:'القدمين',ankles:'الكاحلين',torso:'الجذع',arms:'الذراعين',legs:'الرجلين'};
const wrong=document.createElement('div');wrong.className='acts';wrong.style.flexWrap='wrap';
const look=document.createElement('button');look.textContent=window.SKIN?'المظهر العادي':'المظهر التشريحي';
look.onclick=()=>{try{localStorage.setItem('look',window.SKIN?'plain':'anatomy');location.reload()}catch(e){}};
$('#vbar').append(look);$('#vbar').after(wrong);
window.onClip=key=>{
 const x=all.find(y=>y.id===CLIPS[key]?.[0]),list=x?.mistakes||[];
 wrong.replaceChildren();
 const add=(text,m)=>{const b=document.createElement('button');b.textContent=text;b.setAttribute('aria-pressed',!m);
  b.onclick=()=>{try{window.viewer3d.compare(m,!!m);[...wrong.children].forEach(c=>c.setAttribute('aria-pressed',c===b))}catch(e){$('#vmsg').textContent='هذا الخطأ غير متوفر لهذا التمرين.'}};wrong.append(b)};
 if(list.length){add('الأداء الصحيح',null);list.forEach(m=>add('خطأ '+(REG[m.region]||'')+': '+m.label,m))}
};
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
  const r=await fetch(REPO+'data/catalog.json');if(!r.ok)throw new Error(r.status);
  const j=await r.json();
  all=(Array.isArray(j)?j:j.exercises||Object.values(j)).filter(x=>x?.id&&x.name);
  sel.innerHTML='<option value="">كل العضلات</option>'+[...new Set(all.map(main))].filter(Boolean).map(m=>`<option value="${esc(m)}">${esc(AR[m]||m)}</option>`).join('');
  draw();
 }catch(e){note.textContent='تعذّر تحميل الفهرس، تحقق من الإنترنت.';more.hidden=false;more.textContent='إعادة المحاولة'}
}
sel.onchange=q.oninput=()=>{n=30;draw()};
more.onclick=()=>{if(!all.length){more.textContent='المزيد';return load()}n+=30;draw()};
ul.onclick=e=>{
 const {id,add}=e.target.dataset,x=all.find(y=>y.id===(id||add));if(!x)return;
 if(add)return toCourse(label(x));
 CLIPS[label(x)]??=[x.id,(x.muscles||[]).map(m=>m.share)];
 show3d(label(x));
};
load();
})();
