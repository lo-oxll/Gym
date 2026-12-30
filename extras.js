window.clips=CLIPS;
const get=()=>{try{return JSON.parse(localStorage.getItem('log'))||[]}catch(e){return[]}};
const put=v=>{try{localStorage.setItem('log',JSON.stringify(v))}catch(e){}};
const add=(h)=>{const e=document.createElement('template');e.innerHTML=h;return e.content.firstChild};
// tabs
[['التغذية',`<div class="card form"><label>النشاط<select id="act"><option value="1.2">قليل</option><option value="1.375">خفيف</option><option value="1.55" selected>متوسط</option><option value="1.725">عالٍ</option></select></label><button class="go" id="kcal">احسب</button></div><div id="food"></div>`],
['تقدمي',`<div class="card"><label>التمرين<select id="pick"></select></label><div id="chart"></div></div>`]].forEach(([t,h],i)=>{
 $('nav').append(add(`<button data-t="${i+3}" aria-selected="false">${t}</button>`));
 const s=add(`<section hidden>${h}</section>`);$('main').append(s)});
// calories: formula from height
$('#kcal').onclick=()=>{
 const w=+$('#w').value,h=+$('#h').value,a=+$('#age').value;
 if(!(w>=30&&h>=120&&a>=12)){$('#food').innerHTML='<div class="card">املأ الوزن والطول والعمر في تبويب «برنامج يناسبك».</div>';return}
 const ref=h-100+5,p=ref*2,f=ref*.5,g=a<18?'str':$('#goal').value;
 let c=ref*3.3+(g==='mass'?75:g==='fat'?-100:0);
 const k=4*p+4*c+9*f,tdee=(10*w+6.25*h-5*a+($('#sex').value==='f'?-161:5))*$('#act').value;
 $('#food').innerHTML=`<div class="card"><h2>${Math.round(k)} سعرة يوميًا</h2><ul><li>بروتين ${Math.round(p)} غم</li><li>كاربوهيدرات ${Math.round(c)} غم</li><li>دهون ${Math.round(f)} غم</li></ul>${a<18?'<p>أقل من 18: راجع مختص تغذية، فهذه المعادلة للبالغين.</p>':`<small>تقدير حرقك اليومي بمعادلة Mifflin: ${Math.round(tdee)} سعرة. إذا كان الفرق كبيرًا عن الرقم أعلاه فعدّل الكاربوهيدرات.</small>`}</div>`;
};
// per-exercise buttons
function deco(){
 document.querySelectorAll('#list li,#plan li,#course li').forEach(li=>{
  if(li.querySelector('.acts'))return;
  const b=li.querySelector('bdi'),name=b?b.textContent:li.firstChild.textContent.trim();
  const key=Object.keys(CLIPS).find(n=>norm(name).includes(norm(n)));
  const d=add('<div class="acts"></div>');
  if(key){const x=add('<button>عرض 3D</button>');x.onclick=()=>show3d(key);d.append(x)}
  const y=add('<button>سجّل جولة</button>');y.onclick=()=>logSet(key||name);d.append(y);li.append(d);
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
function logSet(n){cur=n;dlg.querySelector('h2').textContent=n;dlg.showModal()}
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
 $('#chart').innerHTML=`<svg viewBox="0 0 300 140" direction="ltr"><polyline fill="none" stroke="var(--hot)" stroke-width="3" points="${pt.join(' ')}"/>${pt.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--hot)"/><text x="${p[0]}" y="${p[1]-7}" font-size="9" text-anchor="middle" fill="var(--ink)">${v[i]}</text>`).join('')}</svg><ul>${L.slice(-10).reverse().map(x=>`<li>${x.w} كغم × ${x.r}<small>${x.d}</small></li>`).join('')}</ul>`;
}
$('#pick').onchange=charts;charts();deco();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
