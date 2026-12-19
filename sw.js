const version='bitbloom-2026-12-19-circuits-1',files=["electronics/lessons.js","electronics/models.js","electronics/figures.js","electronics/reader.js","electronics/reader.css", "Bitbloom.epub", "Bitbloom.html", "DMSans_400Regular.ttf", "DMSans_700Bold.ttf", "Fraunces_700Bold.ttf", "Lora_400Regular.ttf", "app.js", "app192.png", "app512.png", "apple.png", "course.js", "dm-sans-LICENSE.txt", "fraunces-LICENSE.txt", "index.html", "labs.js", "lora-LICENSE.txt", "manifest.webmanifest", "maskable.png", "robot.svg", "style.css"];
const local=name=>new URL(name,self.registration.scope).href;
self.addEventListener('install', event => event.waitUntil((async()=>{
 const c=await caches.open(version);
 for(const file of files){
   const url=local(file);
   const r=await fetch(url,{cache:'reload',credentials:'same-origin'});
   if(!r.ok||r.redirected||(!file.endsWith('.html')&&r.headers.get('content-type')?.includes('text/html')))throw Error('Unable to cache '+file);
   if(file==='index.html'&&!(await r.clone().text()).includes('electronics/reader.js'))throw Error('Unexpected page');
   await c.put(url,r);
 }
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(let k of await caches.keys())if(k.startsWith('bitbloom-')&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{
 if(event.data==='check'&&event.ports[0])event.waitUntil((async()=>{let c=await caches.open(version);let keys=new Set((await c.keys()).map(k=>k.url));event.ports[0].postMessage(files.every(f=>keys.has(local(f))))})())
});
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);if(event.request.method!=='GET'||u.origin!==location.origin)return;
 const path=u.origin+u.pathname;
 let file=path===local('./')?'index.html':files.find(f=>local(f)===path);
 if(!file)return;
 event.respondWith((async()=>{const c=await caches.open(version);return (await c.match(local(file)))||fetch(event.request)})())
})
