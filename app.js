const $=s=>document.querySelector(s);
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
// name|equipment|compound (1)
const M={
chest:['الصدر','push',['بنج برس بالبار|بار|1','ضغط دمبل مائل|دمبل|1','ضغط أرضي (شناو)|وزن الجسم|1','تفتيح دمبل|دمبل|0','تفتيح كيبل|كيبل|0']],
shoulder:['الكتف','push',['ضغط كتف عسكري|بار|1','ضغط كتف دمبل|دمبل|1','رفرفة جانبية|دمبل|0','رفع أمامي|دمبل|0']],
rear:['الكتف الخلفي','pull',['رفرفة خلفية|دمبل|0','فيس بول|كيبل|0','فراشة عكسية|جهاز|0']],
traps:['الترابيس','pull',['شرج بالبار|بار|0','شرج بالدمبل|دمبل|0','سحب للذقن|بار|1']],
back:['الظهر (المجنص)','pull',['عقلة|وزن الجسم|1','سحب عالي|جهاز|1','تجديف بالبار|بار|1','سحب أرضي كيبل|كيبل|1','منشار دمبل|دمبل|1']],
lower:['أسفل الظهر','pull',['رفعة ميتة|بار|1','قطنية (هايبر)|جهاز|0','سوبرمان|وزن الجسم|0']],
biceps:['الباي','pull',['باي بالبار|بار|0','باي دمبل|دمبل|0','باي مطرقة|دمبل|0','باي تركيز|دمبل|0']],
triceps:['التراي','push',['متوازي|وزن الجسم|1','بنج قبضة ضيقة|بار|1','تراي كيبل|كيبل|0','تراي خلف الرأس|دمبل|0']],
forearm:['الساعد','pull',['لف رسغ|بار|0','لف رسغ عكسي|بار|0','مشي المزارع|دمبل|1']],
abs:['البطن','core',['كرنش|وزن الجسم|0','رفع الأرجل معلق|عقلة|0','بلانك|وزن الجسم|0']],
obliques:['الخواصر','core',['تويست روسي|وزن الجسم|0','بلانك جانبي|وزن الجسم|0','حطاب بالكيبل|كيبل|0']],
quads:['الأفخاذ الأمامية','legs',['سكوات|بار|1','مكبس أرجل|جهاز|1','طعنات|دمبل|1','رفرفة أرجل أمامي|جهاز|0']],
adductor:['الفخذ الداخلي','legs',['ضم الأرجل|جهاز|0','سكوات سومو|دمبل|1']],
hams:['الأفخاذ الخلفية','legs',['رفعة ميتة رومانية|بار|1','رفرفة خلفية للأرجل|جهاز|0','نورديك|وزن الجسم|0']],
glutes:['المؤخرة','legs',['دفع الحوض|بار|1','سكوات بلغاري|دمبل|1','رفس خلفي|كيبل|0']],
calves:['البطات','legs',['رفع سمانة واقف|جهاز|0','رفع سمانة جالس|جهاز|0']]};
const ex=k=>M[k][2].map(s=>s.split('|'));

// figure
const E=(k,x,y,a,b,r=0)=>`<ellipse class="mu" data-m="${k}" cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})"/>`;
const P=(k,d)=>`<path class="mu" data-m="${k}" d="${d}"/>`;
const base=`<g stroke="var(--body)" fill="var(--body)" stroke-linecap="round" stroke-linejoin="round"><circle cx="100" cy="30" r="18"/><path d="M92 46h16v12l28 8-12 72 6 62H70l6-62-12-72 28-8z" stroke-width="6"/>${[0,200].map(x=>{const s=v=>x?x-v:v;return `<path fill="none" stroke-width="20" d="M${s(68)} 76L${s(53)} 140L${s(39)} 212"/><path fill="none" stroke-width="30" d="M${s(84)} 205L${s(81)} 295"/><path fill="none" stroke-width="20" d="M${s(81)} 295L${s(78)} 390"/>`}).join('')}</g>`;
const mirror=h=>h+`<g transform="matrix(-1 0 0 1 200 0)">${h}</g>`;
const arm=k=>E(k,59,115,9,23,17)+E('forearm',45,174,8,29,14)+E('calves',79,338,10,30);
$('#front').innerHTML=base+mirror(P('traps','M91 52L91 63L75 66Z')+E('shoulder',70,78,12,14,25)+P('chest','M99 68L79 69Q73 91 86 100Q96 103 99 97Z')+P('obliques','M86 105L77 103L81 168L86 178Z')+P('abs','M88 105h11v72q-9 0-11-8z')+E('quads',82,246,13,45,4)+E('adductor',95,232,4.5,28,4)+arm('biceps'));
$('#back').innerHTML=base+mirror(P('traps','M99 52L91 57L73 68L88 82L99 122Z')+E('rear',70,80,11,13,25)+P('back','M98 126L86 88L74 88Q77 125 88 154L98 162Z')+P('lower','M89 160L99 166V188L89 184Z')+E('glutes',87,205,12,17)+E('hams',83,260,13,37,3)+arm('triceps'));

function show(k){
 document.querySelectorAll('[data-m]').forEach(e=>e.classList.toggle('on',e.dataset.m===k));
 $('#list').innerHTML=`<h2>تمارين ${M[k][0]}</h2><ul>${ex(k).map(e=>`<li>${e[0]}<small>${e[1]}، ${e[2]==='1'?'مركب: 4×8 إلى 10':'عزل: 3×12 إلى 15'}</small></li>`).join('')}</ul>`;
}
$('#chips').innerHTML=Object.keys(M).map(k=>`<button data-m="${k}">${M[k][0]}</button>`).join('');
document.addEventListener('click',e=>{
 const m=e.target.closest('[data-m]');if(m)show(m.dataset.m);
 const t=e.target.closest('[data-t]');if(t){document.querySelectorAll('section').forEach((s,i)=>s.hidden=i!=t.dataset.t);document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-selected',b===t))}
});

// suggested plan
$('#make').onclick=()=>{
 const w=+$('#w').value,h=+$('#h').value,a=+$('#age').value,f=$('#sex').value==='f',g=$('#goal').value,l=+$('#lvl').value;
 if(!(w>=30&&w<=250&&h>=120&&h<=230&&a>=12&&a<=90)){$('#plan').innerHTML='<div class="card">أدخل وزنًا وطولًا وعمرًا ضمن الحدود الصحيحة.</div>';return}
 const bmi=w/(h/100)**2,young=a<18,soft=young||a>=55||bmi>=30;
 const sets=young||!l?3:4, reps=young?'10 إلى 15':{mass:'8 إلى 12',fat:'12 إلى 15',str:soft?'8 إلى 10':'4 إلى 6'}[g];
 const full=['quads:0','chest:0','back:1','shoulder:1','hams:1','abs:2'];
 let days=!l?[['جسم كامل أ',full],['جسم كامل ب',['glutes:0','chest:1','back:2','quads:1','biceps:1','triceps:2','obliques:1']]]
 :l==1?[['علوي',['chest:0','back:2','shoulder:1','back:1','biceps:0','triceps:2']],['سفلي',['quads:0','hams:0','glutes:0','quads:1','calves:0','abs:1']]]
 :[['دفع',['chest:0','shoulder:0','chest:1','shoulder:2','triceps:2','triceps:0']],['سحب',['back:0','back:2','back:1','rear:1','biceps:0','biceps:2']],['أرجل',['quads:0','hams:0','quads:1','glutes:0','calves:0','abs:1']]];
 if(f&&l<2)days[days.length-1][1].splice(1,0,'glutes:2');
 const notes=[`مؤشر كتلة الجسم ${bmi.toFixed(1)}`];
 if(young)notes.push('عمرك أقل من 18: تمرّن بإشراف مدرب وبأوزان متوسطة');
 if(soft&&!young)notes.push('ابدأ بأوزان خفيفة وتجنّب القفز، واستشر طبيبًا قبل البدء');
 if(g==='fat'||bmi>=25)notes.push('أضف مشيًا 20 إلى 30 دقيقة');
 $('#plan').innerHTML=`<div class="card">${notes.map(n=>`<p>${n}</p>`).join('')}<small>${!l?'3 أيام بالأسبوع بالتناوب':l==1?'4 أيام: يومان تمرين ثم راحة':'3 أيام تمرين ثم راحة'}. اقتراح عام وليس وصفة طبية.</small></div>`+days.map(([n,L])=>`<div class="card"><h2>${n}</h2><ul>${L.map(s=>{const[k,i]=s.split(':');return `<li>${ex(k)[i][0]}<small>${M[k][0]}، ${k==='abs'||k==='obliques'?'3 جولات':sets+'×'+reps}</small></li>`}).join('')}</ul></div>`).join('');
};

// custom course
const norm=s=>s.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase();
const keys=[['rear','خلفي كتف|رفرفه خلفيه$|فيس بول|فراشه عكسيه'],['hams','رومان|خلفيه للارجل|رجل خلفي|افخاذ خلف|نورديك'],['calves','سمانه|بطات|calf'],['glutes','حوض|بلغاري|مؤخره|رفس|hip'],['quads','سكوات|مكبس|طعن|رجل امامي|ارجل امامي|squat|leg press'],['adductor','ضم'],['abs','بطن|كرنش|بلانك|رفع الارجل|crunch|plank'],['obliques','خواصر|تويست|حطاب'],['lower','ميته|قطنيه|سوبرمان|deadlift'],['traps','ترابيس|شرج|للذقن'],['forearm','ساعد|رسغ|مزارع'],['triceps','تراي|متوازي|قبضه ضيقه|tricep|dip'],['biceps','باي|مطرقه|curl'],['shoulder','كتف|رفرفه جانب|رفع امامي|عسكري|shoulder'],['back','ظهر|سحب|عقله|تجديف|منشار|row|pull'],['chest','صدر|بنج|تفتيح|شناو|bench|press|fly']];
function parse(line){
 const n=norm(line);
 let k=Object.keys(M).find(k=>ex(k).some(e=>n.includes(norm(e[0]))));
 if(!k)k=(keys.find(([,r])=>new RegExp(r).test(n))||[])[0];
 const c=k?ex(k).find(e=>n.includes(norm(e[0]))):null;
 const big=c?c[2]==='1':/سكوات|بنج|ضغط|رفعه|تجديف|عقله|سحب|مكبس|press|squat|deadlift|row/.test(n);
 return {line,k,big};
}
const rank=x=>(x.k&&M[x.k][1]==='core')?3:x.big?(['chest','back','quads','lower','glutes','hams'].includes(x.k)?0:1):2;
function split(items,on){
 const by=t=>items.filter(x=>(x.k?M[x.k][1]:'other')===t);
 let d=[by('push'),by('pull'),by('legs')];
 if(on===1)d=[d.flat()];else if(on===2)d=[[...d[0],...d[1]],d[2]];
 d=d.filter(a=>a.length);
 while(d.length<on){d.sort((a,b)=>b.length-a.length);if(!d[0]||d[0].length<4)break;const a=d.shift();d.push(a.filter((_,i)=>!(i%2)),a.filter((_,i)=>i%2))}
 [...by('core'),...by('other')].forEach(x=>{if(!d.length)d.push([]);d.reduce((a,b)=>b.length<a.length?b:a).push(x)});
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
 let n=0,cal='';
 for(let i=0;i<14;i++){const work=i%(on+off)<on;cal+=`<span class="${work?'w':''}">${i+1}<br>${work?'تمرين '+(n++%days.length+1):'راحة'}</span>`}
 $('#course').innerHTML=`<div class="card"><h2>جدول أسبوعين</h2><div class="cal">${cal}</div></div>`+days.map((d,i)=>`<div class="card"><h2>تمرين ${i+1}</h2><ul>${d.sort((a,b)=>rank(a)-rank(b)).map((x,j)=>`<li>${j+1}. <bdi>${esc(x.line)}</bdi><small>${x.k?M[x.k][0]:'غير معروف العضلة'}</small></li>`).join('')}</ul></div>`).join('');
};
try{const s=JSON.parse(localStorage.getItem('course'));if(s){$('#txt').value=s[0];$('#on').value=s[1];$('#off').value=s[2]}}catch(e){}