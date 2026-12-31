"use strict";
const CACHE="itil5notebook-shell-v31";
const ROOT=new URL(self.registration.scope);
const FILES=["./","./index.html","./?v=31","./notebook.css?v=31","./notebook.js?v=31","./next-steps.js?v=31","./concept-map.js?v=31","./value-stream-lab.js?v=31","./precision-clinic.js?v=31","./applied-exercises.js?v=31","./timed-forms.js?v=31","./timed-practice.js?v=31","./objective-questions.js?v=31","./deep-lessons.js?v=31","./glossary.js?v=31","./source-guide.js?v=31","./practice-atlas.js?v=31","./content.js?v=31","./diagram.js?v=31","./exam-focus-category4.js?v=31","./exam-focus-other.js?v=31","./module-recaps.js?v=31","./module-casebook.js?v=31","./module-visuals.js?v=31","./experience-cases.js?v=31","./manifest.webmanifest?v=31","./icon.svg","./icon-192.png","./icon-512.png"];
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

self.addEventListener("message",event=>{if(event.data?.type==="notebook-version")event.ports[0]?.postMessage({release:"31"})});
