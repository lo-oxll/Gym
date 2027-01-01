// Serves the original data/<dir>/<file> paths from the bundles in data/packs.
(()=>{
window.REPO='https://raw.githubusercontent.com/cihataykas/talktofit-3d-exercises/main/';
try{window.SKIN=localStorage.getItem('look')==='plain'?'':'-anatomy'}catch(e){window.SKIN='-anatomy'}
const cache=new Map(),KEEP=8;
let index;
const load=url=>fetch(url).then(r=>{if(!r.ok)throw new Error(r.status+' for '+url);return r.arrayBuffer()});
function get(url){
  const p=cache.get(url)??load(url);
  cache.delete(url);cache.set(url,p); // newest last
  if(cache.size>KEEP)cache.delete(cache.keys().next().value);
  p.catch(()=>{if(cache.get(url)===p)cache.delete(url)});
  return p;
}
window.packFetch=async(path,signal)=>{
  index??=load('data/packs/index.json').then(b=>JSON.parse(new TextDecoder().decode(b)));
  index.catch(()=>index=undefined);
  const saved=await globalThis.caches?.match('offline/'+path).catch(()=>{}); // محمّل للعمل دون إنترنت
  if(saved){signal?.throwIfAborted();return saved}
  const entry=(await index)[path];
  if(!entry){ // ليس في الحزم المحلية: نجلبه من المستودع
    const r=await fetch(window.REPO+path,{signal});
    if(!r.ok)throw new Error('Missing '+path);
    return r;
  }
  const [name,start,length]=entry,buf=await get('data/packs/'+name+'.bin');
  signal?.throwIfAborted();
  return new Response(buf.slice(start,start+length));
};
})();
