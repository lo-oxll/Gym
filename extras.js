window.clips=CLIPS;
const get=()=>{try{return JSON.parse(localStorage.getItem('log'))||[]}catch(e){return[]}};
const put=v=>{try{localStorage.setItem('log',JSON.stringify(v))}catch(e){}};
const add=(h)=>{const e=document.createElement('template');e.innerHTML=h;return e.content.firstChild};
// tabs
$('nav').append(add('<button data-t="3" aria-selected="false">تقدمي</button>'));
$('main').append(add('<section hidden><div class="card"><label>التمرين<select id="pick"></select></label><div id="chart"></div></div></section>'));
// nutrition lives in the plan tab and uses the same button
$('#cycle').closest('label').before(add('<label>النشاط<select id="act"><option value="1.2">قليل</option><option value="1.375">خفيف</option><option value="1.55" selected>متوسط</option><option value="1.725">عالٍ</option></select></label>'));
$('#plan').before(add('<div id="food"></div>'));
// calories: Mifflin-St Jeor, activity, then goal
$('#make').addEventListener('click',()=>{
 const w=+$('#w').value,h=+$('#h').value,a=+$('#age').value,box=t=>$('#food').innerHTML=`<div class="card">${t}</div>`;
 if(!(w>=30&&w<=250&&h>=120&&h<=230&&a>=12&&a<=90))return $('#food').replaceChildren(); // the plan shows the input error
 if(a<18)return box('لمن هم دون 18 لا نعرض أرقام سعرات. راجع طبيبًا أو مختص تغذية.');
 const f=$('#sex').value==='f',g=$('#goal').value;
 const bmi=w/(h/100)**2;
 const bmr=10*w+6.25*h-5*a+(f?-161:5),tdee=bmr*$('#act').value;
 const kcal=Math.round(Math.max(tdee*{mass:1.1,fat:bmi<18.5?1:.8,fit:1,str:1.05}[g],bmr,f?1200:1500));
 // protein uses weight capped at BMI 27.5 so high body weight does not inflate it
 const protein=Math.round(Math.min(w,27.5*(h/100)**2)*({fat:2,fit:1.6}[g]||1.8));
 const fat=Math.round(kcal*.25/9),carbs=Math.max(0,Math.round((kcal-protein*4-fat*9)/4));
 box(`<h2>${kcal} سعرة يوميًا</h2><ul><li>بروتين ${protein} غم</li><li>كاربوهيدرات ${carbs} غم</li><li>دهون ${fat} غم</li></ul><small>حرقك اليومي المقدّر: ${Math.round(tdee)} سعرة. تقدير عام وليس وصفة طبية، واستشر مختصًا عند الحمل أو الرضاعة أو وجود مرض.</small>`);
});
// per-exercise buttons
function deco(){
 document.querySelectorAll('#found li,#list li,#plan li,#course li').forEach(li=>{
  if(li.querySelector('.acts'))return;
  const b=li.querySelector('bdi'),name=b?b.textContent:li.firstChild.textContent.trim();
  const hit=byName(name)||matchEx(name),key=hit&&CLIPS[hit.name]?hit.name:undefined;
  const d=add('<div class="acts"></div>');
  if(key){const x=add('<button>عرض 3D</button>');x.onclick=()=>show3d(key);d.append(x)}
  const y=add('<button>سجّل جولة</button>');y.onclick=()=>logSet(hit?hit.name:name);d.append(y);li.append(d);
 });
 // export buttons
 const c=$('#course');
 if(c.querySelector('li')&&!c.querySelector('.exp')){
  const d=add('<div class="acts exp"><button>حفظ PDF</button><button>حفظ صورة</button></div>');
  d.children[0].onclick=()=>print();d.children[1].onclick=png;c.prepend(d)}
}
new MutationObserver(deco).observe($('main'),{childList:true,subtree:true});
function png(){
 const rows=[];document.querySelectorAll('#course .card').forEach(k=>{const l=k.querySelectorAll('li');if(!l.length)return;rows.push(['b',k.querySelector('h2').textContent]);l.forEach(x=>rows.push(['',x.firstChild.textContent+(x.querySelector('bdi')?.textContent||'')]))});
 const c=document.createElement('canvas');c.width=900;c.height=80+rows.length*48;const g=c.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.fillStyle='#17202b';g.direction='rtl';g.textAlign='right';
 rows.forEach(([b,t],i)=>{g.font=(b?'bold 30px':'24px')+' Alexandria,Tahoma';g.fillText(t,860,70+i*48)});
 const a=document.createElement('a');a.download='course.png';a.href=c.toDataURL();a.click();
}
// log + rest timer
const dlg=add('<dialog><h2></h2><div class="form"><label>الوزن (كغم)<input id="lw" type="number" min="0" step="0.5"></label><label>العدات<input id="lr" type="number" min="1"></label><label>الراحة (ثانية)<input id="ls" type="number" value="90" min="10"></label></div><div class="acts"><button>حفظ وابدأ الراحة</button><button>إلغاء</button></div></dialog>');
document.body.append(dlg);let cur;
function nextTip(n){
 const L=get().filter(x=>x.n===n);if(!L.length)return '';
 const d=L.map(x=>x.d).sort().pop(),S=L.filter(x=>x.d===d),w=Math.max(...S.map(x=>x.w)),r=Math.min(...S.filter(x=>x.w===w).map(x=>x.r));
 if(!w)return 'المقترح: وزن الجسم × '+(r+1);
 const step=w<20?1:2.5,[nw,nr]=r>=12?[w+step,8]:r<8?[Math.max(0,w-step),8]:[w,r+1];
 return 'المقترح: '+nw+' كغم × '+nr+' (آخر مرة '+w+' × '+r+')';
}
const tip=document.createElement('small');dlg.querySelector('h2').after(tip);
function logSet(n){cur=n;tip.textContent=nextTip(n);dlg.querySelector('h2').textContent=n;dlg.showModal()}
const [ok,no]=dlg.querySelectorAll('button');no.onclick=()=>dlg.close();
ok.onclick=()=>{const w=$('#lw').value,r=+$('#lr').value;if(w===''||!r)return;put([...get(),{n:cur,w:+w,r,d:new Date().toLocaleDateString('en-CA')}]);dlg.close();rest(+$('#ls').value||90);charts()};
const bar=add('<div id="timer" hidden><button class="btn">+15</button><b></b><button class="btn">✕</button></div>');
document.body.append(bar);let end,tick;
function rest(s){end=Date.now()+s*1000;bar.hidden=false;clearInterval(tick);const run=()=>{const l=Math.ceil((end-Date.now())/1000);bar.children[1].textContent=l>0?l+' s':'ابدأ!';if(l<=0){clearInterval(tick);navigator.vibrate?.([200,100,200])}};run();tick=setInterval(run,250)}
bar.children[0].onclick=()=>rest(Math.max(0,(end-Date.now())/1000)+15);
bar.children[2].onclick=()=>{clearInterval(tick);bar.hidden=true};
function charts(){
 const log=get(),names=[...new Set(log.map(x=>x.n))],sel=$('#pick'),old=sel.value;
 sel.innerHTML=names.map(n=>`<option>${esc(n)}</option>`).join('');if(names.includes(old))sel.value=old;
 const L=log.filter(x=>x.n===sel.value);if(!L.length){$('#chart').innerHTML='<p>لا يوجد تسجيل بعد.</p>';return}
 const best={};L.forEach(x=>best[x.d]=Math.max(best[x.d]??0,x.w));
 const v=Object.values(best),max=Math.max(...v)||1,pt=v.map((y,i)=>[v.length>1?10+i*280/(v.length-1):150,130-y/max*110]);
 $('#chart').innerHTML=`<p><b>${nextTip(sel.value)}</b></p><svg viewBox="0 0 300 140" direction="ltr"><polyline fill="none" stroke="var(--hot)" stroke-width="3" points="${pt.join(' ')}"/>${pt.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--hot)"/><text x="${p[0]}" y="${p[1]-7}" font-size="9" text-anchor="middle" fill="var(--ink)">${v[i]}</text>`).join('')}</svg><ul>${L.slice(-10).reverse().map(x=>`<li>${x.w} كغم × ${x.r}<small>${x.d}</small></li>`).join('')}</ul>`;
}
// log backup
const backup=add('<div class="card"><div class="acts"><button>تصدير السجل</button><button>استيراد السجل</button></div><input type="file" accept=".json,application/json" hidden><small role="status">السجل محفوظ في هذا المتصفح فقط، فاحتفظ بنسخة منه.</small></div>');
$('#chart').closest('section').append(backup);
const [out,inp]=backup.querySelectorAll('button'),file=backup.querySelector('input'),note=backup.querySelector('small');
out.onclick=()=>{
 const log=get();if(!log.length){note.textContent='لا يوجد تسجيل لتصديره.';return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(log)],{type:'application/json'}));
 a.download='training-log.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
inp.onclick=()=>file.click();
const valid=x=>x&&typeof x.n==='string'&&x.n.length>0&&x.n.length<=200&&Number.isFinite(x.w)&&x.w>=0&&Number.isFinite(x.r)&&x.r>0&&/^\d{4}-\d{2}-\d{2}$/.test(x.d);
file.onchange=async()=>{
 const f=file.files[0];file.value='';if(!f)return;
 try{
  if(f.size>2e6)throw 0;
  const data=JSON.parse(await f.text());
  if(!Array.isArray(data)||!data.every(valid))throw 0;
  // merge: identical sets are kept, but re-importing the same file adds nothing
  const log=get(),have={},id=x=>JSON.stringify([x.n,x.w,x.r,x.d]);
  log.forEach(x=>have[id(x)]=(have[id(x)]||0)+1);
  const fresh=data.filter(x=>have[id(x)]?(have[id(x)]--,false):true).map(({n,w,r,d})=>({n,w,r,d}));
  localStorage.setItem('log',JSON.stringify([...log,...fresh].sort((a,b)=>a.d.localeCompare(b.d))));
  note.textContent='أُضيف '+fresh.length+' من السجلات.';charts();
 }catch(e){note.textContent='تعذّر الاستيراد: الملف غير صالح أو مساحة التخزين ممتلئة.'}
};
$('#pick').onchange=charts;charts();deco();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
