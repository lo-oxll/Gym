const $=s=>document.querySelector(s);
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const M=Object.fromEntries(Object.entries(LIB).map(([k,[t,kind,g]])=>[k,[t,kind,g.flatMap(x=>x[1])]]));
const ex=k=>M[k][2].map(s=>s.split('|'));

// figure: نصف أيسر يُعكس، مع تضييق وتوسيع حسب الجنس
const BODY='M100 12C89 12 85 21 86 31C87 40 90 45 92 48L91 60C85 66 76 66 69 70C59 73 55 83 55 94C54 108 50 116 49 128C47 138 46 144 43 154C38 168 35 188 34 208C29 214 27 226 30 232C34 238 39 232 39 226L43 231C47 228 46 218 45 212C50 196 57 178 60 165C63 153 66 144 68 134L73 112C75 130 79 148 80 165C79 180 73 190 72 204C68 228 70 262 76 292C77 300 76 304 75 310C71 326 74 346 80 370L81 386C79 392 73 396 75 399C81 402 90 400 91 396L90 384C92 364 97 340 95 316C94 306 94 300 95 292C98 268 99 236 100 212Z';
const ARM=[['shoulder','M76 70C65 70 57 78 56 90C55 98 57 103 60 105C66 100 70 94 73 90C76 83 79 75 76 70Z'],['forearm','M51 141C57 138 65 143 64 150C62 164 54 182 45 208L36 207C37 188 40 169 45 156C47 149 48 144 51 141Z']];
const LEG=['calves','M76 308C70 326 74 348 82 366C87 354 87 332 84 314C82 306 79 303 76 308ZM89 312C86 326 87 344 90 356C96 340 96 322 92 312Z'];
const FRONT=[['traps','M92 52L91 62L77 68L93 68Z'],...ARM,
 ['chest','M99 70C92 68 82 69 77 72C74 81 70 91 72 98C77 108 92 110 99 104Z'],
 ['biceps','M61 107C68 98 74 98 72 110C70 124 66 134 59 139C52 141 50 136 52 128C54 118 57 111 61 107Z'],
 ['abs','M99 111C94 109 89 111 89 116L90 126C93 128 97 127 99 126ZM99 130C96 129 91 130 90 133L90 143C93 145 97 144 99 143ZM99 147C96 146 91 147 90 150L91 161C94 163 97 162 99 161ZM99 165L91 166C91 180 94 193 99 200Z'],
 ['obliques','M74 107C78 110 83 112 86 112L87 150C88 168 90 180 94 192C88 188 82 182 80 176C83 158 76 128 74 107Z'],
 ['quads','M77 196C70 220 71 256 78 282C82 270 83 250 83 232C84 218 81 204 77 196ZM81 194C86 210 90 232 87 266L84 282C91 278 90 250 92 232C91 218 87 204 81 194ZM92 252C88 264 86 280 89 290C96 292 97 270 95 256Z'],
 ['adductor','M84 193L99 209C98 224 97 238 93 248C92 228 89 210 84 193Z'],LEG];
const BACK=[['traps','M99 49L93 52L91 62L72 70C82 74 87 78 90 88C93 104 96 118 99 128Z'],
 ['rear','M74 72C64 71 57 79 56 90C55 98 57 103 60 105C68 98 76 89 80 80Z'],
 ['back','M82 79C88 90 93 112 98 134L98 148L87 166C84 150 76 132 73 112C72 100 74 90 82 79Z'],
 ['triceps','M63 102C72 96 76 102 73 112C71 126 66 136 58 141C52 142 51 134 53 124C55 114 58 106 63 102Z'],ARM[1],
 ['lower','M99 151L90 166C87 176 88 184 93 188L99 191Z'],
 ['glutes','M86 176C76 182 71 196 73 210C80 218 94 218 99 208L99 194C94 190 89 184 86 176Z'],
 ['hams','M76 219C72 240 74 268 79 296C84 286 85 268 85 252C85 238 82 226 76 219ZM85 220C90 236 88 262 89 280L93 296C97 272 99 244 98 218C94 222 89 222 85 220Z'],LEG];
// خطوط الألياف
const FIBF='M97 75L78 77M97 83L74 88M97 91L74 98M97 98L82 104M70 76L60 101M73 79L65 99M63 112L56 134M81 205L86 262M75 215L78 268';
const FIBB='M97 60L80 71M97 75L88 77M97 92L91 89M96 135L76 105M95 146L79 122M91 155L82 143M97 196L77 205M96 203L80 213M67 108L58 134M81 234L82 282M93 232L92 280';
let female=false;
function figures(){
 const sc=y=>female?(y<46?.94:y<100?.86:y<165?.84:y<190?1:y<250?1.14:1):1;
 const warp=d=>d.replace(/([\d.]+) ([\d.]+)/g,(m,x,y)=>(100+(x-100)*(Math.abs(x-100)<44?sc(+y):sc(Math.min(+y,100)))).toFixed(1)+' '+y);
 const flip=h=>h+`<g transform="matrix(-1 0 0 1 200 0)">${h}</g>`;
 [['#front',FRONT,FIBF],['#back',BACK,FIBB]].forEach(([id,list,fib])=>{
  const on=document.querySelector('#chips .on')?.dataset.m||document.querySelector('.mu.on')?.dataset.m;
  $(id).innerHTML=flip(`<path class="skin" d="${warp(BODY)}"/>`+list.map(([k,d])=>`<path class="mu${k===on?' on':''}" data-m="${k}" d="${warp(d)}"/>`).join('')+`<path class="fib" d="${warp(fib)}"/>`);
 });
}
figures();setTimeout(()=>{female=$("#sex").value==="f";figures()});
document.addEventListener('change',e=>{if(e.target.id==='sex'){female=e.target.value==='f';figures()}});
document.addEventListener('click',e=>{if(e.target.dataset?.a==='sex'){female=!female;figures()}});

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