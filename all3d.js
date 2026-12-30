// الأداء الصحيح والأخطاء الشائعة تحت المجسم.
(()=>{
const REG={elbows:'المرفقين',knees:'الركبتين',back:'الظهر',hips:'الورك',shoulders:'الكتفين',wrists:'الرسغين',head:'الرأس',neck:'الرقبة',feet:'القدمين',ankles:'الكاحلين',torso:'الجذع',arms:'الذراعين',legs:'الرجلين'};
const wrong=document.createElement('div');wrong.className='acts';wrong.style.flexWrap='wrap';
const look=document.createElement('button');look.textContent=window.SKIN?'المظهر العادي':'المظهر التشريحي';
look.onclick=()=>{try{localStorage.setItem('look',window.SKIN?'plain':'anatomy');location.reload()}catch(e){}};
$('#vbar').append(look);$('#vbar').after(wrong);
let byId={},current;
function draw(){
 const list=byId[CLIPS[current]?.[0]]?.mistakes||[];
 wrong.replaceChildren();
 const add=(text,m)=>{const b=document.createElement('button');b.textContent=text;b.setAttribute('aria-pressed',!m);
  b.onclick=()=>{try{window.viewer3d.compare(m,!!m);[...wrong.children].forEach(c=>c.setAttribute('aria-pressed',c===b))}catch(e){$('#vmsg').textContent='هذا الخطأ غير متوفر لهذا التمرين.'}};wrong.append(b)};
 if(list.length){add('الأداء الصحيح',null);list.forEach(m=>add('خطأ'+(REG[m.region]?' '+REG[m.region]:'')+': '+m.label,m))}
}
window.onClip=key=>{current=key;draw()};
fetch('data/catalog.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(j=>{
 byId=Object.fromEntries((Array.isArray(j)?j:j.exercises).map(x=>[x.id,x]));
 if(current)draw();
}).catch(e=>console.error(e));
})();
