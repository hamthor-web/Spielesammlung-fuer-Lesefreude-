import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const full=readFileSync(new URL('../../sw.js',import.meta.url),'utf8');
const files=['./home.html','./web-update-1.1.34.js','./failing.png','./icon-192.png','./start-wiese.png'];
const source=full.replace(/const FILES=\[[^\n]*\];/,'const FILES='+JSON.stringify(files)+';')
  .replace(/const CORE_FILES=\[[^\n]*\];/,'const CORE_FILES='+JSON.stringify(files.slice(0,2))+';')
  .replace('const BATCH_SIZE=16;','const BATCH_SIZE=2;');
const base='https://test.invalid/app/',other='https://test.invalid/other/unique.png';
const key=f=>new URL(f,base).href;
const newName=source.match(/const CACHE_NAME="([^"]+)"/)[1];
const [recent,older]=JSON.parse(source.match(/const PREVIOUS_CACHES=(\[[^\n]*?\]);/)[1]);
function harness(){
 const img={ok:true,status:200,body:'Bild'},icon={ok:true,status:200,body:'Icon'};
 const stores=new Map([[recent,new Map([[key('./home.html'),{ok:true,status:200,body:'alt'}],[key('./start-wiese.png'),img],[key('./icon-192.png'),icon]])],[older,new Map([[key('./start-wiese.png'),img],[key('./icon-192.png'),icon],[other,{ok:true,status:200,body:'Andere App'}]])]]);
 const size=()=>[...stores.values()].reduce((sum,m)=>sum+m.size,0);
 const max=6; // Full at start. Copying an entire old package would exceed quota.
 const caches={has:async name=>stores.has(name),keys:async()=>[...stores.keys()],delete:async name=>stores.delete(name),open:async name=>{
   if(!stores.has(name))stores.set(name,new Map());
   const m=stores.get(name);
   return {keys:async()=>[...m.keys()],match:async url=>m.get(url),delete:async url=>m.delete(url),put:async(url,r)=>{
     if(!m.has(url)&&size()>=max){const e=Error('quota');e.name='QuotaExceededError';throw e}
     m.set(url,r);
   }};
 }};
 const counts=new Map();
 let fail=true;
 const fetch=async url=>{
   counts.set(url,(counts.get(url)||0)+1);
   if(url.endsWith('failing.png')&&fail)return {ok:false,status:503};
   return {ok:true,status:200,body:'neu'};
 };
 function worker(){
  const listeners={},published=[];let skipped=false;
  const self={location:{href:base+'sw.js',pathname:'/app/sw.js'},addEventListener:(type,fn)=>listeners[type]=fn,skipWaiting:async()=>{skipped=true},clients:{claim:async()=>{},matchAll:async()=>[{url:base+'home.html',postMessage:info=>published.push(info)}]}};
  vm.runInNewContext(source,{URL,self,caches,fetch,AbortController,setTimeout:(fn,delay)=>delay<30000?fn():1,clearTimeout:()=>{}});
  async function send(type,data){
   let promise,info;
   listeners[type]({data,source:{postMessage:x=>{info=x}},waitUntil:p=>{promise=p}});
   await promise;return info;
  }
  return {send,published,get skipped(){return skipped}};
 }
 return {stores,counts,worker,setFail:value=>{fail=value},size,max};
}
test('Volles Cache-Kontingent wird durch Deduplizierung freigegeben; eindeutige Assets werden direkt wiederverwendet',async()=>{
 const h=harness(),w=h.worker();
 assert.equal(h.size(),h.max);
 await w.send('install');
 assert.equal(w.skipped,true);
 assert.equal(h.size(),h.max); // No extra space required to activate.
 await w.send('activate');
 assert.equal(h.size(),4);
 assert.equal(w.published.at(-1).completed,2);
 assert.equal(h.stores.get(older).get(other).body,'Andere App');
 let info=await w.send('message',{type:'OFFLINE_PREPARE'});
 assert.equal(info.completed,4);
 assert.equal(h.stores.get(newName).get(key('./home.html')).body,'neu');
 assert.equal(h.stores.get(recent).has(key('./home.html')),false);
 assert.equal(h.stores.get(newName).has(key('./icon-192.png')),false);
 info=await w.send('message',{type:'OFFLINE_PREPARE'});
 assert.equal(info.ready,false);assert.equal(info.errors[0].file,'./failing.png');assert.equal(info.errors[0].reason,'HTTP 503');
 h.setFail(false);
 const restarted=h.worker();
 info=await restarted.send('message',{type:'OFFLINE_PREPARE'});
 assert.equal(info.ready,true);assert.equal(info.completed,5);
 assert.equal(h.counts.get(key('./failing.png')),4);
 assert.equal(h.counts.has(key('./icon-192.png')),false);assert.equal(h.counts.has(key('./start-wiese.png')),false);
 assert.equal(h.stores.get(recent).get(key('./icon-192.png')).body,'Icon');
 assert.equal(h.stores.get(older).get(other).body,'Andere App');
 assert.equal(h.size(),h.max);
});
test('Vollständigkeitsliste enthält alle Grunddateien und keine GitHub-Deploymentmarker',()=>{
 const all=JSON.parse(full.match(/const FILES=(\[[^\n]*\]);/)[1]);
 const start=JSON.parse(full.match(/const CORE_FILES=(\[[^\n]*\]);/)[1]);
 assert.equal(new Set(all).size,all.length);assert.ok(!all.includes('./.nojekyll'));
 assert.ok(start.every(f=>all.includes(f)));assert.ok(all.includes('./web-update-1.1.34.js'));
});

test('Gzip im Cache gibt exakt die ursprünglichen Bytes und den MIME-Typ zurück',async()=>{
 const {packResponse,unpackResponse}=vm.runInNewContext(full+';({packResponse,unpackResponse})',{URL,self:{location:{href:base+'sw.js'},addEventListener(){}},CompressionStream,DecompressionStream,Response,Headers,Blob});
 const original=Buffer.from('Lesen, entdecken, erzählen – äöü! '.repeat(4000));
 const response=new Response(original,{headers:{'Content-Type':'text/html;charset=utf-8','Content-Length':original.length,'Content-Encoding':'gzip'}});
 const packed=await packResponse(response);
 assert.equal(packed.headers.get('X-Lesespiele-Cache-Encoding'),'gzip');
 assert.ok((await packed.clone().arrayBuffer()).byteLength<original.length/4);
 const restored=unpackResponse(packed);
 assert.equal(restored.headers.get('Content-Type'),'text/html;charset=utf-8');
 assert.equal(restored.headers.get('X-Lesespiele-Cache-Encoding'),null);
 assert.equal(restored.headers.get('Content-Encoding'),null);
 assert.deepEqual(Buffer.from(await restored.arrayBuffer()),original);
});
