"use strict";
const CACHE="itil5notebook-shell-v36";
const ROOT=new URL(self.registration.scope);
const FILES=["./","./index.html","./?v=36","./notebook.css?v=36","./notebook.js?v=36","./readiness.js?v=36","./next-steps.js?v=36","./concept-map.js?v=36","./value-stream-lab.js?v=36","./precision-clinic.js?v=36","./applied-exercises.js?v=36","./timed-forms.js?v=36","./timed-practice.js?v=36","./objective-questions.js?v=36","./deep-lessons.js?v=36","./glossary.js?v=36","./source-guide.js?v=36","./practice-atlas.js?v=36","./content.js?v=36","./diagram.js?v=36","./exam-focus-category4.js?v=36","./exam-focus-other.js?v=36","./module-recaps.js?v=36","./module-casebook.js?v=36","./module-visuals.js?v=36","./experience-cases.js?v=36","./manifest.webmanifest?v=36","./icon.svg","./icon-192.png","./icon-512.png"];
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

self.addEventListener("message",event=>{if(event.data?.type==="notebook-version")event.ports[0]?.postMessage({release:"36"})});
