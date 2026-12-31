"use strict";
const CACHE="itil5notebook-shell-v19";
const ROOT=new URL(self.registration.scope);
const FILES=["./","./index.html","./?v=19","./notebook.css?v=19","./notebook.js?v=19","./timed-forms.js?v=19","./timed-practice.js?v=19","./objective-questions.js?v=19","./deep-lessons.js?v=19","./glossary.js?v=19","./source-guide.js?v=19","./practice-atlas.js?v=19","./content.js?v=19","./diagram.js?v=19","./exam-focus-category4.js?v=19","./exam-focus-other.js?v=19","./module-recaps.js?v=19","./module-casebook.js?v=19","./module-visuals.js?v=19","./experience-cases.js?v=19","./manifest.webmanifest?v=19","./icon.svg","./icon-192.png","./icon-512.png"];
// A release is activated only after its complete, versioned offline shell was fetched fresh.
self.addEventListener("install",event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(FILES.map(path=>new Request(new URL(path,ROOT),{cache:"reload"})))).then(()=>self.skipWaiting())
));
self.addEventListener("activate",event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("itil5notebook-shell-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())
));
// A new navigation must try the live page instead of getting stuck on an old cached shell.
// The exact release's precached index is a stable offline fallback.
async function navigation(request){
  const abort=new AbortController();
  const timer=setTimeout(()=>abort.abort(),2800);
  try{
    const response=await fetch(request,{cache:"no-store",signal:abort.signal});
    if(response.ok)return response;
    throw new Error("Navigation unavailable");
  }catch{
    return (await caches.open(CACHE)).match(new URL("./index.html",ROOT)).then(response=>response||Response.error());
  }finally{clearTimeout(timer)}
}
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET"||!event.request.url.startsWith(ROOT.href))return;
  if(event.request.mode==="navigate"){event.respondWith(navigation(event.request));return}
  event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request)).then(response=>response||fetch(event.request)));
});

self.addEventListener("message",event=>{if(event.data?.type==="notebook-version")event.ports[0]?.postMessage({release:"19"})});
