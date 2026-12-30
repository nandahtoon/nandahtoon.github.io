/* Retire the legacy /learning/ service worker when a browser is online.
   The canonical ITIL-learn cache and localStorage progress are untouched. */
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{await self.clients.claim();const keys=await caches.keys();await Promise.all(keys.filter(key=>/^public-learning-v[1-5]$/.test(key)).map(key=>caches.delete(key)));await self.registration.unregister()})()));
