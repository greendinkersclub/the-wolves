function wolvesPwaShouldIntercept(r,base,URLCtor){const u=new URLCtor(r.url);return r.method==='GET'&&r.mode==='navigate'&&u.origin===base.origin&&u.pathname.startsWith(base.pathname);}
(function wolvesPwaWorker(self,caches,fetch){
 const prefix='the-wolves-pwa-offline-',key=prefix+'421',base=new URL(self.registration.scope),offline=new URL('wolves-offline.html',base).href;
 self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(key);const r=await fetch(offline,{cache:'reload',credentials:'omit'});if(!r.ok)throw Error('Offline page unavailable');await cache.put(offline,r);await self.skipWaiting();})()));
 self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k);await self.clients.claim();})()));
 self.addEventListener('fetch',e=>{const r=e.request;if(!wolvesPwaShouldIntercept(r,base,URL))return;e.respondWith((async()=>{try{return await fetch(r,{cache:'no-store'});}catch{const cache=await caches.open(key);return await cache.match(offline)||new Response('THE WOLVES: cần kết nối Internet.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());});
})(self,caches,fetch);
