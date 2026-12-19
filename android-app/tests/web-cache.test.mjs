import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

test('Web-Update lädt neue Skripte und nutzt bei fehlenden alten Assets einen vollständigen Vorgängercache', async () => {
  const full = readFileSync(new URL('../../sw.js',import.meta.url), 'utf8');
  const files = ['./home.html','./native-runtime-1.1.30.js','./web-update-1.1.30.js','./start-wiese.png','./icon-192.png'];
  const source = full.replace(/const FILES=\[[^\n]*\];/, 'const FILES='+JSON.stringify(files)+';');
  const base='https://test.invalid/app/';
  const key=f=>new URL(f,base).href;
  const newName=source.match(/const CACHE_NAME="([^"]+)"/)[1];
  const [recent,older]=JSON.parse(source.match(/const PREVIOUS_CACHES=(\[[^\n]*?\]);/)[1]);
  const stores=new Map([[recent,new Map([[key('./home.html'),{ok:true,body:'alt'}],[key('./start-wiese.png'),{ok:true,body:'Bild'}]])],[older,new Map([[key('./icon-192.png'),{ok:true,body:'Icon'}]])]]);
  const caches={has:async name=>stores.has(name),open:async name=>{
    if(!stores.has(name))stores.set(name,new Map());
    const m=stores.get(name);
    return {match:async url=>m.get(url),put:async(url,r)=>m.set(url,r)};
  }};
  const listeners={},counts=new Map();
  let skipped=false;
  const self={location:{href:base+'sw.js',pathname:'/app/sw.js'},addEventListener:(type,fn)=>listeners[type]=fn,skipWaiting:async()=>{skipped=true}};
  const fetch=async url=>{
    counts.set(url,(counts.get(url)||0)+1);
    // Ein einmalig fehlgeschlagener Download darf die Offline-Installation nicht blockieren.
    if(url.endsWith('web-update-1.1.30.js')&&counts.get(url)===1)throw Error('Netz kurz getrennt');
    return {ok:true,body:'neu'};
  };
  vm.runInNewContext(source,{URL,self,caches,fetch,setTimeout:fn=>fn()});
  let install; listeners.install({waitUntil:p=>{install=p}});
  await install;
  assert.equal(skipped,true);
  const updated=stores.get(newName);
  for(const name of files.slice(0,3))assert.equal(updated.get(key(name)).body,'neu');
  assert.equal(updated.get(key('./start-wiese.png')).body,'Bild');
  assert.equal(updated.get(key('./icon-192.png')).body,'Icon');
  assert.equal(counts.get(key('./web-update-1.1.30.js')),2);
  assert.equal(counts.has(key('./start-wiese.png')),false);
  assert.equal(counts.has(key('./icon-192.png')),false);
});
