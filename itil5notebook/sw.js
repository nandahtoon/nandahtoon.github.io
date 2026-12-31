"use strict";
const CACHE="itil5notebook-shell-v25";
const ROOT=new URL(self.registration.scope);
const FILES=["./","./index.html","./?v=25","./notebook.css?v=25","./notebook.js?v=25","./value-stream-lab.js?v=25","./precision-clinic.js?v=25","./applied-exercises.js?v=25","./timed-forms.js?v=25","./timed-practice.js?v=25","./objective-questions.js?v=25","./deep-lessons.js?v=25","./glossary.js?v=25","./source-guide.js?v=25","./practice-atlas.js?v=25","./content.js?v=25","./diagram.js?v=25","./exam-focus-category4.js?v=25","./exam-focus-other.js?v=25","./module-recaps.js?v=25","./module-casebook.js?v=25","./module-visuals.js?v=25","./experience-cases.js?v=25","./manifest.webmanifest?v=25","./icon.svg","./icon-192.png","./icon-512.png"];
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

self.addEventListener("message",event=>{if(event.data?.type==="notebook-version")event.ports[0]?.postMessage({release:"25"})});
