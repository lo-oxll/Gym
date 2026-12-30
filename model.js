// Inline 3D figure for the first tab.
(()=>{
const view=$('#view'),msg=$('#vmsg'),title=$('#vname'),bar=$('#vbar');
const dialogShow=window.show3d;
const retry=document.createElement('button');
retry.textContent='إعادة المحاولة';retry.className='btn';retry.hidden=true;retry.onclick=()=>open3d(name);msg.after(retry);
let viewer,name,sex=$('#sex').value==='f'?'female':'male',run=0;
async function open3d(key){
  name=key;title.textContent=key;msg.textContent='جارٍ التحميل…';view.classList.add('busy');
  const id=++run;retry.hidden=true;
  try{
    viewer??=new Viewer3D($('#mcv'),{data:'data'});window.viewer3d=viewer;
    viewer.play();
    const [clip,levels]=CLIPS[key];
    await viewer.load(clip,sex,levels);
    if(id!==run)return;
    window.onClip?.(key);
    msg.textContent='اسحب للتدوير، وقرّب بإصبعين.';view.classList.remove('busy');
  }catch(e){
    if(id!==run)return;
    msg.textContent='تعذّر عرض المجسم. تحقق من الاتصال ودعم المتصفح للرسوم ثلاثية الأبعاد. السبب: '+(e?.message||e);retry.hidden=false;console.error(e);view.classList.remove('busy');
  }
}
window.show3d=key=>$('#view').closest('section').hidden?dialogShow(key):(open3d(key),view.scrollIntoView({block:'nearest'}));
function muscle(k){const e=ex(k).find(x=>CLIPS[x[0]]);if(e)open3d(e[0])}
bar.onclick=e=>{
  const a=e.target.dataset.a;if(!a||!viewer)return;
  if(a==='play')viewer.playing?viewer.pause():viewer.play();
  if(a==='slow'){viewer.speed=viewer.speed===1?.4:1;e.target.setAttribute('aria-pressed',viewer.speed!==1)}
  if(a==='sex'){sex=sex==='male'?'female':'male';open3d(name)}
};
$('#sex').addEventListener('change',()=>{sex=$('#sex').value==='f'?'female':'male';if(name)open3d(name)});
document.addEventListener('click',e=>{
  const m=e.target.closest('[data-m]');if(m)muscle(m.dataset.m);
  const t=e.target.closest('[data-t]');if(t&&viewer)t.dataset.t==='0'?viewer.play():viewer.pause();
});
show('chest');muscle('chest');
})();
