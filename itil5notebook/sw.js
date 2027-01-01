"use strict";
const RELEASE=45;
const CACHE="itil5notebook-shell-v"+RELEASE;
const ROOT=new URL(self.registration.scope);
const LAUNCH="./?v="+RELEASE;
const ALIASES=["./","./index.html",LAUNCH];
const ASSETS=["./notebook.css?v=45","./notebook.js?v=45","./readiness.js?v=45","./next-steps.js?v=45","./concept-map.js?v=45","./value-stream-lab.js?v=45","./precision-clinic.js?v=45","./applied-exercises.js?v=45","./timed-forms.js?v=45","./timed-practice.js?v=45","./objective-questions.js?v=45","./deep-lessons.js?v=45","./glossary.js?v=45","./source-guide.js?v=45","./practice-atlas.js?v=45","./content.js?v=45","./diagram.js?v=45","./exam-focus-category4.js?v=45","./exam-focus-other.js?v=45","./module-recaps.js?v=45","./module-casebook.js?v=45","./module-visuals.js?v=45","./experience-cases.js?v=45","./manifest.webmanifest?v=45","./icon.svg","./icon-192.png","./icon-512.png"];
const releaseOf=html=>Number(html.match(/<meta\s+name=["']notebook-release["']\s+content=["'](\d+)["']\s*\/?>/i)?.[1]||0);
// Deployment edges can temporarily serve older HTML at the unversioned path.
// Fetch one release-qualified launcher and verify it before staging any new shell.
// All offline aliases use that exact response, rather than independent network copies.
async function installShell(){
  const response=await fetch(new Request(new URL(LAUNCH,ROOT),{cache:"reload"}));
  if(!response.ok||releaseOf(await response.clone().text())!==RELEASE)throw Error("Notebook launcher release mismatch");
  const cache=await caches.open(CACHE);
  await cache.addAll(ASSETS.map(path=>new Request(new URL(path,ROOT),{cache:"reload"})));
  await Promise.all(ALIASES.map(path=>cache.put(new URL(path,ROOT),response.clone())));
  await self.skipWaiting();
}
self.addEventListener("install",event=>event.waitUntil(installShell()));
self.addEventListener("activate",event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("itil5notebook-shell-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())
));
// Network first permits a newer release to load, while an outdated or invalid response
// falls back to the coherent offline shell rather than downgrading the installed notebook.
async function navigation(request){
  const abort=new AbortController();
  const timer=setTimeout(()=>abort.abort(),2800);
  try{
    const response=await fetch(request,{cache:"no-store",signal:abort.signal});
    if(response.ok&&releaseOf(await response.clone().text())>=RELEASE)return response;
    throw Error("Notebook navigation unavailable or stale");
  }catch{
    return (await caches.open(CACHE)).match(new URL("./index.html",ROOT)).then(response=>response||Response.error());
  }finally{clearTimeout(timer)}
}
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET"||!event.request.url.startsWith(ROOT.href))return;
  if(event.request.mode==="navigate"){event.respondWith(navigation(event.request));return}
  event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request)).then(response=>response||fetch(event.request)));
});
self.addEventListener("message",event=>{if(event.data?.type==="notebook-version")event.ports[0]?.postMessage({release:String(RELEASE)})});
