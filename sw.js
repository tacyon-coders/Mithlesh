self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).catch(()=>new Response("You are offline. Connect to the internet and try again.",{status:503,headers:{"Content-Type":"text/plain"}})));
});
