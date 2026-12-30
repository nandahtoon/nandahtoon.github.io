"use strict";
const CACHE="itil-learn-shell-v21";
const FILES=["./","./index.html","./theme.js","./data.js","./visual-data.js","./syllabus.js","./coverage.js","./syllabus-view.js","./exam.js","./coverage-view.js","./training.js","./modes.js","./state.js","./ui.js","./home.js","./study.js","./flashcards.js","./practice.js","./exam-view.js","./memory.js","./progress.js","./visual-diagram.js","./visual-lessons.js","./book.js","./pwa.js","./app.js","./style.css","./visual.css","./book.css","./icon.svg","./icon-192.png","./icon-512.png","./manifest.webmanifest"];
const SCOPE=new URL(self.registration.scope),SHELL=new Set(FILES.map(p=>new URL(p,SCOPE).href));
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(p=>new Request(new URL(p,SCOPE),{cache:"reload"}))))));
self.addEventListener("message",e=>{if(e.data?.type==="ACTIVATE_UPDATE")self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("itil-learn-shell-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==SCOPE.origin||!u.pathname.startsWith(SCOPE.pathname))return;
 if(e.request.mode==="navigate"&&(u.pathname===SCOPE.pathname||u.pathname===new URL("index.html",SCOPE).pathname)){e.respondWith(caches.open(CACHE).then(c=>c.match(new URL("index.html",SCOPE))).then(r=>r||fetch(e.request)));return}
 if(SHELL.has(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
