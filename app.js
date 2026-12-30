const $=s=>document.querySelector(s);
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const M=Object.fromEntries(Object.entries(LIB).map(([k,[t,kind,g]])=>[k,[t,kind,g.flatMap(x=>x[1])]]));
const ex=k=>M[k][2].map(s=>s.split('|'));

// figure
const E=(k,x,y,a,b,r=0)=>`<ellipse class="mu" data-m="${k}" cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})"/>`;
const P=(k,d)=>`<path class="mu" data-m="${k}" d="${d}"/>`;
const base=`<g stroke="var(--body)" fill="var(--body)" stroke-linecap="round" stroke-linejoin="round"><circle cx="100" cy="30" r="18"/><path d="M92 46h16v12l28 8-12 72 6 62H70l6-62-12-72 28-8z" stroke-width="6"/>${[0,200].map(x=>{const s=v=>x?x-v:v;return `<path fill="none" stroke-width="20" d="M${s(68)} 76L${s(53)} 140L${s(39)} 212"/><path fill="none" stroke-width="30" d="M${s(84)} 205L${s(81)} 295"/><path fill="none" stroke-width="20" d="M${s(81)} 295L${s(78)} 390"/>`}).join('')}</g>`;
const mirror=h=>h+`<g transform="matrix(-1 0 0 1 200 0)">${h}</g>`;
const arm=k=>E(k,59,115,9,23,17)+E('forearm',45,174,8,29,14)+E('calves',79,338,10,30);
$('#front').innerHTML=base+mirror(P('traps','M91 52L91 63L75 66Z')+E('shoulder',70,78,12,14,25)+P('chest','M99 68L79 69Q73 91 86 100Q96 103 99 97Z')+P('obliques','M86 105L77 103L81 168L86 178Z')+P('abs','M88 105h11v72q-9 0-11-8z')+E('quads',82,246,13,45,4)+E('adductor',95,232,4.5,28,4)+arm('biceps'));
$('#back').innerHTML=base+mirror(P('traps','M99 52L91 57L73 68L88 82L99 122Z')+E('rear',70,80,11,13,25)+P('back','M98 126L86 88L74 88Q77 125 88 154L98 162Z')+P('lower','M89 160L99 166V188L89 184Z')+E('glutes',87,205,12,17)+E('hams',83,260,13,37,3)+arm('triceps'));

const reptext=x=>x.k==='cardio'?'10 إلى 20 دقيقة':x.k==='stretch'?'4×20 ثانية':x.big?'مركب: 4×8 إلى 10':'عزل: 3×12 إلى 15';
function show(k){
 document.querySelectorAll('[data-m]').forEach(e=>e.classList.toggle('on',e.dataset.m===k));
 $('#list').innerHTML=`<h2>تمارين ${M[k][0]}</h2>`+LIB[k][2].map(([gt],g)=>`<h3>${gt}</h3><small>بدائل بنفس الفائدة، اختر ما يعجبك</small><ul>${ALL.filter(x=>x.k===k&&x.g===g).map(x=>`<li><bdi>${x.name}</bdi><small>${x.eq}، ${reptext(x)}</small></li>`).join('')}</ul>`).join('');
}
$('#q').oninput=()=>{
 const q=$('#q').value.trim(),r=findEx(q);
 $('#found').innerHTML=!q?'':`<div class="card">${r.length?`<small>${r.length} نتيجة</small><ul>${r.slice(0,15).map(x=>{
  const alt=ALL.filter(y=>y.k===x.k&&y.g===x.g&&y!==x).map(y=>`<button data-q="${y.name}">${y.name}</button>`).join('');
  return `<li><bdi>${x.name}</bdi><small>${x.mt} · ${x.gt} · ${x.eq} · ${reptext(x)}</small><details><summary>بدائل بنفس الفائدة</summary><div class="alts">${alt}</div></details></li>`}).join('')}</ul>`:'لا يوجد تمرين بهذا الاسم. جرّب كلمة واحدة مثل: سحب، بنج، فراشة.'}</div>`;
};
$('#chips').innerHTML=Object.keys(M).map(k=>`<button data-m="${k}">${M[k][0]}</button>`).join('');
document.addEventListener('click',e=>{
 const m=e.target.closest('[data-m]');if(m)show(m.dataset.m);
 const qb=e.target.closest('[data-q]');if(qb){$('#q').value=qb.dataset.q;$('#q').oninput();scrollTo(0,0)}
 const t=e.target.closest('[data-t]');if(t){document.querySelectorAll('section').forEach((s,i)=>s.hidden=i!=t.dataset.t);document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-selected',b===t))}
});

// on = training days in a row, off = rest days, repeated over 4 weeks
function calendar(on,off,names){
 let n=0,h='';
 for(let i=0;i<28;i++){const work=i%(on+off)<on;h+=`<span class="${work?'w':''}">${i+1}<br>${work?names[n++%names.length]:'راحة'}</span>`}
 return `<div class="cal">${h}</div>`;
}

// suggested plan: each slot is a group of equivalent exercises and the user picks one
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let picks=read('picks',{}),plan=[];
const EQ={gym:null,db:['دمبل','وزن الجسم','قرص'],body:['وزن الجسم','عقلة','حبل']};
const PREF=['w','h','age','sex','goal','lvl','cycle','equip'];
$('#make').onclick=()=>{
 const w=+$('#w').value,h=+$('#h').value,a=+$('#age').value,f=$('#sex').value==='f',g=$('#goal').value,l=+$('#lvl').value;
 if(!(w>=30&&w<=250&&h>=120&&h<=230&&a>=12&&a<=90)){$('#plan').innerHTML='<div class="card">أدخل وزنًا وطولًا وعمرًا ضمن الحدود الصحيحة.</div>';return}
 write('prefs2',PREF.map(id=>$('#'+id).value));
 const bmi=w/(h/100)**2,young=a<18,soft=young||a>=55||bmi>=30;
 const sets=young||!l?3:4, reps=young?'10 إلى 15':{mass:'8 إلى 12',fat:'12 إلى 15',fit:'12 إلى 20',str:soft?'8 إلى 10':'4 إلى 6'}[g];
 const [on,off]=$('#cycle').value.split('-').map(Number),n=[2,4,6][l];
 // slot = muscle:group:default choice
 const split=n<=3?[['جسم كامل أ',['quads:0:0','chest:0:0','back:1:1','shoulder:0:1','hams:1:0','abs:0:0']],['جسم كامل ب',['glutes:0:0','chest:1:0','back:0:0','quads:1:0','biceps:0:1','triceps:0:0','obliques:0:0']]]
 :n===4?[['علوي',['chest:0:0','back:0:0','shoulder:0:1','back:1:1','chest:3:2','biceps:0:0','triceps:0:1']],['سفلي',['quads:0:0','hams:0:0','glutes:0:0','quads:2:0','calves:0:0','abs:0:1']]]
 :[['دفع',['chest:0:0','chest:1:0','chest:3:2','shoulder:0:1','shoulder:1:0','triceps:0:1','triceps:1:1']],['سحب',['back:0:0','back:1:3','back:0:1','rear:0:2','traps:0:1','biceps:1:0','biceps:2:0']],['أرجل',['quads:0:0','hams:1:0','quads:0:1','hams:0:0','quads:2:0','calves:0:0','abs:1:1']]];
 if(f&&n<5)split[split.length-1][1].splice(1,0,'glutes:1:2');
 const allow=EQ[$('#equip').value];
 const slot=(s,day)=>{
  const [k,gi,d]=s.split(':'),all=ALL.filter(x=>x.k===k&&x.g==gi),opts=all.filter(x=>(!allow||allow.includes(x.eq))&&!(soft&&x.eq==='حبل'));
  if(!opts.length)return;
  const id=day+'|'+k+':'+gi,want=picks[id]||all[d%all.length].name;
  return {id,opts,name:(opts.find(x=>x.name===want)||opts[0]).name,dose:k==='abs'||k==='obliques'?'3 جولات':k==='cardio'?(g==='fat'?'20 دقيقة':g==='fit'?'15 دقيقة':'5 دقائق'):k==='stretch'?'4×20 ثانية':sets+'×'+reps};
 };
 plan=split.map(([name,L])=>({name,slots:['cardio:0:0',...L,...(g==='fat'||g==='fit'?['cardio:0:1']:[]),'stretch:0:0'].map((s,i)=>{const x=slot(s,name);if(x&&s.startsWith('cardio')){if(!i){x.dose='إحماء 5 دقائق'}else x.id+='-end'}if(x&&i&&s.startsWith('cardio')){x.name=(x.opts.find(o=>o.name===picks[x.id])||x.opts[1]||x.opts[0]).name}return x}).filter(Boolean)}));
 const notes=[`مؤشر كتلة الجسم ${bmi.toFixed(1)}`,{mass:'بناء عضل: زد الوزن تدريجيًا عندما تكمل كل العدات.',fat:'تخفيف الوزن: مقاومة مع كارديو، وراحة 45 إلى 60 ثانية.',fit:'لياقة: نفّذ التمارين بشكل دائري وبراحة قصيرة.',str:'قوة: أوزان أثقل وراحة 2 إلى 3 دقائق.'}[g]];
 if(young)notes.push('عمرك أقل من 18: تمرّن بإشراف مدرب وبأوزان متوسطة');
 if(soft&&!young)notes.push('ابدأ بأوزان خفيفة وتجنّب القفز، واستشر طبيبًا قبل البدء');
 if(g==='fat'&&bmi<18.5)notes.push('وزنك أقل من الطبيعي، لا ننصح بهدف تخفيف الوزن. راجع مختصًا.');
 const week={'2-1':'يومان تمرين ثم يوم راحة','1-1':'يوم تمرين ثم يوم راحة','3-1':'3 أيام تمرين ثم يوم راحة'}[on+'-'+off];
 draw(`<div class="card">${notes.map(x=>`<p>${x}</p>`).join('')}<small>${week}. اضغط على أي بديل لاختياره. اقتراح عام وليس وصفة طبية.</small><button class="go" id="tocourse">انقل اختياراتي إلى «كورسي»</button></div><div class="card"><h2>جدول 4 أسابيع</h2>${calendar(on,off,plan.map(d=>d.name))}</div>`);
};
function draw(head){
 $('#plan').innerHTML=head+plan.map(d=>`<div class="card"><h2>${d.name}</h2><ul>${d.slots.map(s=>{const x=byName(s.name);return `<li><bdi>${s.name}</bdi><small>${x.gt}، ${s.dose}</small><div class="alts">${s.opts.map(o=>`<button data-pick="${s.id}" data-n="${o.name}" aria-pressed="${o.name===s.name}">${o.name}</button>`).join('')}</div></li>`}).join('')}</ul></div>`).join('');
}
$('#plan').addEventListener('click',e=>{
 const b=e.target.closest('[data-pick]');
 if(b){
  picks[b.dataset.pick]=b.dataset.n;write('picks',picks);
  plan.forEach(d=>d.slots.forEach(s=>{if(s.id===b.dataset.pick)s.name=b.dataset.n}));
  const y=scrollY;draw([...$('#plan').children].slice(0,2).map(c=>c.outerHTML).join(''));scrollTo(0,y);
 }
 if(e.target.id==='tocourse'){
  if($('#txt').value.trim()&&!confirm('سيُستبدل الكورس المكتوب في «كورسي» باختياراتك. هل تريد المتابعة؟'))return;
  $('#txt').value=plan.map(d=>'يوم '+d.name+'\n'+d.slots.map(s=>s.name+' '+s.dose.replace(' إلى ','-')).join('\n')).join('\n');
  [$('#on').value,$('#off').value]=$('#cycle').value.split('-');
  $('#sort').click();document.querySelector('[data-t="2"]').click();scrollTo(0,0);
 }
});
const saved=read('prefs2');if(saved)PREF.forEach((id,i)=>{if(saved[i]!=null)$('#'+id).value=saved[i]});

// custom course
const norm=s=>s.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase();
const keys=[['cardio','كارديو|احماء|cardio'],['rear','خلفي كتف|رفرفه خلفيه$|فيس بول|فراشه عكسيه'],['hams','رومان|خلفيه للارجل|رجل خلفي|افخاذ خلف|نورديك'],['calves','سمانه|بطات|calf'],['glutes','حوض|بلغاري|مؤخره|رفس|hip'],['quads','سكوات|مكبس|طعن|رجل امامي|ارجل امامي|squat|leg press'],['adductor','ضم'],['abs','بطن|كرنش|بلانك|رفع الارجل|crunch|plank'],['obliques','خواصر|تويست|حطاب'],['lower','ميته|قطنيه|سوبرمان|deadlift'],['traps','ترابيس|شرج|للذقن'],['forearm','ساعد|رسغ|مزارع'],['triceps','تراي|متوازي|قبضه ضيقه|tricep|dip'],['biceps','باي|مطرقه|curl'],['shoulder','كتف|رفرفه جانب|رفع امامي|عسكري|shoulder'],['back','ظهر|سحب|عقله|تجديف|منشار|row|pull'],['chest','صدر|بنج|تفتيح|شناو|bench|press|fly']];
function parse(line){
 const c=matchEx(line),n=norm(line);
 const k=c?c.k:(keys.find(([,r])=>new RegExp(r).test(n))||[])[0];
 const big=c?c.big:/سكوات|بنج|ضغط|رفعه|تجديف|عقله|سحب|مكبس|press|squat|deadlift|row/.test(n);
 return {line,k,big};
}
const rank=x=>/[إا]حماء/.test(x.line)?-1:(x.k==='cardio'||x.k==='stretch')?4:(x.k&&M[x.k][1]==='core')?3:x.big?(['chest','back','quads','lower','glutes','hams'].includes(x.k)?0:1):2;
function split(items,on){
 const by=t=>items.filter(x=>(x.k?M[x.k][1]:'other')===t);
 let d=[by('push'),by('pull'),by('legs')];
 if(on===1)d=[d.flat()];else if(on===2)d=[[...d[0],...d[1]],d[2]];
 d=d.filter(a=>a.length);
 while(d.length<on){d.sort((a,b)=>b.length-a.length);if(!d[0]||d[0].length<4)break;const a=d.shift();d.push(a.filter((_,i)=>!(i%2)),a.filter((_,i)=>i%2))}
 [...by('core'),...by('cardio'),...by('other')].forEach(x=>{if(!d.length)d.push([]);d.reduce((a,b)=>b.length<a.length?b:a).push(x)});
 return d;
}
$('#sort').onclick=()=>{
 const raw=$('#txt').value,on=Math.min(6,Math.max(1,+$('#on').value||1)),off=Math.min(3,Math.max(0,+$('#off').value||0));
 try{localStorage.setItem('course',JSON.stringify([raw,on,off]))}catch(e){}
 const lines=raw.split('\n').map(s=>s.trim()).filter(Boolean);
 const isDay=s=>/^(ال)?يوم/.test(s);
 let days;
 if(lines.some(isDay)){days=[];lines.forEach(s=>{if(isDay(s))days.push([]);else{if(!days.length)days.push([]);days[days.length-1].push(parse(s))}});days=days.filter(a=>a.length)}
 else days=split(lines.map(parse),on);
 if(!days.length){$('#course').innerHTML='<div class="card">اكتب تمرينًا واحدًا على الأقل.</div>';return}
 $('#course').innerHTML=`<div class="card"><h2>جدول 4 أسابيع</h2>${calendar(on,off,days.map((d,i)=>'تمرين '+(i+1)))}</div>`+days.map((d,i)=>`<div class="card"><h2>تمرين ${i+1}</h2><ul>${d.sort((a,b)=>rank(a)-rank(b)).map((x,j)=>`<li>${j+1}. <bdi>${esc(x.line)}</bdi><small>${x.k?M[x.k][0]:'غير معروف العضلة'}</small></li>`).join('')}</ul></div>`).join('');
};
try{const s=JSON.parse(localStorage.getItem('course'));if(s){$('#txt').value=s[0];$('#on').value=s[1];$('#off').value=s[2]}}catch(e){}