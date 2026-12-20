(() => {
 const version="1.1.37",expected="lesespiele-web-offline-20261219-v10";
 let reg=null,reloaded=false,paused=false,timer=null,failed=false,retry=null,finished=false;
 const statusEl=()=>document.getElementById("offlineStatus");
 const tell=text=>{const el=statusEl();if(el)el.textContent=text};
 function ensureRetry(){
  const el=statusEl();
  if(!el||retry)return;
  retry=document.createElement("button");
  retry.type="button";retry.id="offlineRetry";retry.hidden=true;retry.style.display="none";
  retry.textContent="Offline-Download fortsetzen";
  retry.onclick=()=>resume();
  el.insertAdjacentElement("afterend",retry);
 }
 function showRetry(show){ensureRetry();if(retry){retry.hidden=!show;retry.style.display=show?"":"none"}}
 function failure(message){
  failed=true;paused=true;clearTimeout(timer);timer=null;
  tell("Offline-Download unterbrochen: "+message+". Bereits geladene Dateien bleiben erhalten.");
  showRetry(true);
  if(message.includes("Nicht genügend Offline-Speicher")&&navigator.storage?.estimate){
   navigator.storage.estimate().then(({usage,quota})=>{
    const el=statusEl();if(failed&&el?.textContent.includes(message)&&Number.isFinite(usage)&&Number.isFinite(quota))el.textContent+=" Browser-Speicher: ca. "+Math.round(usage/1e6)+" von "+Math.round(quota/1e6)+" MB belegt.";
   }).catch(()=>{});
  }
 }
 function schedule(){
  if(paused||finished||timer!==null)return;
  if(!navigator.onLine){paused=true;tell("Offline-Download pausiert. Bitte erneut mit dem Internet verbinden.");showRetry(true);return}
  timer=setTimeout(()=>{
   timer=null;
   if(!paused&&!finished)reg?.active?.postMessage({type:"OFFLINE_PREPARE"});
  },50);
 }
 function check(){reg?.active?.postMessage({type:"OFFLINE_STATUS"})}
 function watch(worker){
  if(!worker)return;
  worker.addEventListener("statechange",()=>{
   if(worker.state==="activated")check();
   if(worker.state==="redundant"&&!finished&&!failed)failure("Die App konnte das Offline-Grundpaket nicht installieren");
  });
 }
 async function start(){
  if(!("serviceWorker" in navigator)){failure("Dieser Browser unterstützt keine Service Worker");return}
  tell("Offline-Paket wird geprüft. Bitte die App geöffnet lassen.");
  try{
   if(!reg||(!reg.active&&!reg.installing&&!reg.waiting)){
    reg=await navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"});
    watch(reg.installing);
    reg.addEventListener("updatefound",()=>watch(reg.installing));
   }
   if(reg.active&&!reg.installing&&navigator.onLine){try{await reg.update()}catch(error){console.warn("Offline-Aktualisierung:",error)}}
   check();
  }catch(error){failure((error.name||"Fehler")+": "+(error.message||"Anmeldung fehlgeschlagen"))}
 }
 function resume(){
  paused=false;failed=false;finished=false;showRetry(false);
  start();
 }
 addEventListener("DOMContentLoaded",()=>{
  ensureRetry();
  const panel=document.getElementById("adultPanel");
  if(panel){const p=document.createElement("p");p.textContent="Web-Version "+version;panel.append(p)}
 });
 if("serviceWorker" in navigator){
  navigator.serviceWorker.addEventListener("message",event=>{
   const data=event.data;
   if(data?.version!==expected)return;
   if(data.type==="OFFLINE_ERROR"){failure(data.reason||"Unbekannter Fehler");return}
   if(data.type!=="OFFLINE_STATUS")return;
   if(data.errors?.length){
    const first=data.errors[0];failure(first.file+" ("+first.reason+")");return;
   }
   if(data.ready){finished=true;paused=false;failed=false;clearTimeout(timer);timer=null;showRetry(false);tell("Alle Spiele sind auf diesem Gerät offline bereit.");return}
   if(!paused){
    tell("Offline-Paket wird vorbereitet ("+data.completed+" von "+data.total+"). Bitte die App geöffnet lassen.");
    showRetry(false);schedule();
   }
  });
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
   paused=false;failed=false;finished=false;showRetry(false);check();
   // Never interrupt a running game or intro.
   if(!reloaded&&navigator.serviceWorker.controller&&!location.hash.startsWith("#spiel-")&&!location.hash.startsWith("#intro-")&&document.getElementById("home")){
    reloaded=true;location.reload();
   }
  });
 }
 addEventListener("online",()=>{if(!finished)resume()});
 addEventListener("offline",()=>{if(!finished){paused=true;clearTimeout(timer);timer=null;tell("Offline-Download pausiert. Bitte erneut mit dem Internet verbinden.");showRetry(true)}});
 if(document.readyState==="complete")start();
 else addEventListener("load",start,{once:true});
})();
