// Serves the original data/<dir>/<file> paths from the bundles in data/packs.
(()=>{
const cache=new Map();
function get(url){
  let p=cache.get(url);
  if(!p){
    p=fetch(url).then(r=>{if(!r.ok)throw new Error(r.status+' for '+url);return r.arrayBuffer()});
    p.catch(()=>cache.delete(url));
    cache.set(url,p);
  }
  return p;
}
window.packFetch=async(path,signal)=>{
  const index=JSON.parse(new TextDecoder().decode(await get('data/packs/index.json')));
  const entry=index[path];
  if(!entry)throw new Error('Missing '+path);
  const [name,start,length]=entry,buf=await get('data/packs/'+name+'.bin');
  signal?.throwIfAborted();
  return new Response(buf.slice(start,start+length));
};
})();
