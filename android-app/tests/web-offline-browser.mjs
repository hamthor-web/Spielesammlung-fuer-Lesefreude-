// Run from the repository root in the web-offline GitHub workflow.
import assert from 'node:assert/strict';
import http from 'node:http';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
const root=process.cwd();
const prefix='/Spielesammlung-fuer-Lesefreude-/';
const manifest=await readFile(path.join(root,'sw.js'),'utf8');
const files=JSON.parse(manifest.match(/const FILES=(\[[^\n]*\]);/)[1]);
const alternatives={
 './assets/maerchen-spielfeld-kutsche.png':'./assets/offline-maerchen-spielfeld-kutsche.webp',
 './assets/bird-flight-atlas.png':'./assets/offline-bird-flight-atlas.webp'
};
const asset='assets/eule-ast-freizeit.webp';
assert.ok(files.includes('./'+asset));
let failures=0;
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.gif':'image/gif','.avif':'image/avif','.txt':'text/plain; charset=utf-8'};
const server=http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');
 if(!url.pathname.startsWith(prefix)){res.writeHead(404).end();return}
 const relative=decodeURIComponent(url.pathname.slice(prefix.length))||'index.html';
 const file=path.resolve(root,relative);
 if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
 if(relative==='seed.html'){res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><title>Cache test</title>');return}
 if(relative==='.nojekyll'){res.writeHead(404).end();return}
 if(relative===asset&&failures<3){failures++;res.writeHead(503).end('simulated transient network failure');return}
 try{
   let bytes=await readFile(file);
   if(relative==='sw.js')bytes=Buffer.concat([Buffer.from(
     'const realPut=Cache.prototype.put;Cache.prototype.put=function(request,response){if(String(request.url||request).endsWith("/wuerfeln-maerchen.html"))return Promise.reject(new DOMException("Test CacheStorage limit","QuotaExceededError"));return realPut.call(this,request,response)};\n'
   ),bytes]);
   res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':bytes.length,'Cache-Control':'no-cache'});
   res.end(bytes);
 }catch{res.writeHead(404).end()}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port+prefix;
const browser=await chromium.launch({headless:true});
try{
 const context=await browser.newContext({serviceWorkers:'allow'});
 const page=await context.newPage();
 page.on('console',message=>{if(message.type()==='error')console.log('browser:',message.text())});
 // Simulate an existing device with two duplicate earlier offline packages.
 await page.goto(base+'seed.html');
 // Verify every decoded pixel in the lossless substitutes BEFORE activating the worker.
 const pixelResults=await page.evaluate(async entries=>{
   async function load(file){const bitmap=await createImageBitmap(await(await fetch(file)).blob());const canvas=new OffscreenCanvas(bitmap.width,bitmap.height);const ctx=canvas.getContext('2d');ctx.drawImage(bitmap,0,0);const data=ctx.getImageData(0,0,bitmap.width,bitmap.height).data;return {w:bitmap.width,h:bitmap.height,data}}
   const result=[];
   for(const [a,b] of entries){const x=await load(a),y=await load(b);result.push(x.w===y.w&&x.h===y.h&&x.data.every((v,i)=>v===y.data[i]))}
   return result;
 },Object.entries(alternatives));
 assert.deepEqual(pixelResults,[true,true]);
 const seeded=['./icon-192.png','./start-wiese.png','./kachel-wuerfeln.webp','./kachel-geschichten.webp','./wuerfeln-sport.html',...Object.keys(alternatives)];
 await page.evaluate(async paths=>{
  const first=await caches.open('lesespiele-web-offline-20261219-v7');
  const second=await caches.open('lesespiele-web-offline-20261219-v6');
  for(const file of paths){const url=new URL(file,location.href);const response=await fetch(url);await first.put(url,response.clone());await second.put(url,response)}
  localStorage.setItem('offline-test-existing-profile','must survive');
 },seeded);
 await page.goto(base+'home.html',{waitUntil:'domcontentloaded'});
 // Real first installation: three identical HTTP failures must pause only the batch.
 await page.waitForFunction(()=>document.querySelector('#offlineStatus')?.textContent.includes('HTTP 503'),null,{timeout:120000});
 const failText=await page.locator('#offlineStatus').textContent();
 assert.ok(failText.includes(asset),failText);
 const partial=await page.evaluate(async()=>{
  const keys=await caches.keys();
  const cache=await caches.open(keys.find(k=>k==='lesespiele-web-offline-20261219-v10'));
  return (await cache.keys()).length;
 });
 assert.ok(partial>2&&partial<files.length,partial);
 // Close and reopen the page to prove completed files survive browser navigation.
 await page.reload({waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelector('#offlineStatus')?.textContent.includes('Alle Spiele sind auf diesem Gerät offline bereit.'),null,{timeout:120000});
 assert.equal(failures,3);
 const counts=await page.evaluate(async()=>{
  const seen=new Set();let duplicates=0,bytes=0,packed=0;
  for(const name of (await caches.keys()).filter(n=>n.startsWith('lesespiele-web-'))){
   const cache=await caches.open(name);
   for(const request of await cache.keys()){if(seen.has(request.url))duplicates++;seen.add(request.url);const res=await cache.match(request);bytes+=(await res.arrayBuffer()).byteLength;if(res.headers.get("X-Lesespiele-Cache-Encoding")==="gzip")packed++}
  }
  const current=await caches.open('lesespiele-web-offline-20261219-v10');
  const overflow=await new Promise((resolve,reject)=>{
   const open=indexedDB.open('lesespiele-offline-overflow:'+location.pathname.replace(/home\.html$/,''));
   open.onerror=()=>reject(open.error);
   open.onsuccess=()=>{const db=open.result,tx=db.transaction('files','readonly'),store=tx.objectStore('files');const keys=store.getAllKeys(),rows=store.getAll();tx.oncomplete=()=>{resolve({keys:keys.result,rows:rows.result});db.close()};tx.onabort=()=>reject(tx.error)}
  });
  for(let i=0;i<overflow.keys.length;i++){
    const url=overflow.keys[i].split('|')[1],row=overflow.rows[i];if(seen.has(url))duplicates++;seen.add(url);bytes+=row.body.byteLength;
    if(row.headers.some(([k,v])=>k==='x-lesespiele-cache-encoding'&&v==='gzip'))packed++;
  }
  return {total:seen.size,duplicates,bytes,packed,overflow:overflow.keys,current:(await current.keys()).length,profile:localStorage.getItem('offline-test-existing-profile')};
 });
 assert.equal(counts.total,files.length);
 assert.equal(counts.duplicates,0);
 assert.equal(counts.current+counts.overflow.length,files.length-seeded.length);
 assert.ok(counts.overflow.some(key=>key.endsWith("wuerfeln-maerchen.html")),JSON.stringify(counts));
 assert.equal(counts.profile,'must survive');
 assert.ok(counts.packed>0);
 assert.ok(counts.bytes<62_000_000,JSON.stringify(counts));
 console.log('Offline storage bytes:',counts.bytes,'compressed entries:',counts.packed,'IndexedDB overflow entries:',counts.overflow.length);
 // Network really disabled, not just a static list or mock: request every file from the active worker.
 await context.setOffline(true);
 const expected=await Promise.all(files.map(async file=>({file,hash:createHash("sha256").update(await readFile(path.join(root,alternatives[file]||file))).digest("hex")})));
 const results=await page.evaluate(async paths=>{
   const missing=[];let next=0;
   async function run(){while(next<paths.length){const {file,hash}=paths[next++];try{const res=await fetch(file);if(!res.ok)missing.push(file+' '+res.status);else {const actual=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await res.arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('');if(actual!==hash)missing.push(file+' byte mismatch')}}catch(error){missing.push(file+' '+error.message)}}}
   await Promise.all(Array.from({length:6},run));return missing;
 },expected);
 assert.deepEqual(results,[]);
 await page.goto(base+'?offline-test=1',{waitUntil:'domcontentloaded'});
 await page.waitForURL(/home\.html/,{timeout:15000});
 const nameInput=page.locator('.profile-create input');
 if(await nameInput.isVisible()){await nameInput.fill('Offline-Test');await page.locator('.profile-create button').click()}
 await page.locator('#appAdults').click();
 await page.waitForFunction(()=>document.querySelector('#offlineStatus')?.textContent.includes('Alle Spiele sind auf diesem Gerät offline bereit.'),null,{timeout:15000});
 console.log('PASS: duplicate cache cleanup, reusable old entries, profile retained, exact failing file, resume after reload, all '+files.length+' cached assets (PNG alternatives pixel-identical), app start with network disabled');
 await context.close();
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
