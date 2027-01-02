// A página vem da rede primeiro: sempre pega a versão nova. Arquivos com o número desta versão não mudam e abrem direto do aparelho.
// Sem internet, abre a última cópia. Nunca guarda dados de clientes.
const V='saes-ds160-20270102.1249';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('saes-ds160')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.pathname.endsWith('versao.json')||u.origin!==location.origin)return;
 if(u.search==='?v='+V.slice(11)){e.respondWith(caches.open(V).then(c=>c.match(u.pathname).then(r=>r||fetch(e.request).then(r=>{if(r.ok)e.waitUntil(c.put(u.pathname,r.clone()));return r}))));return}
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(u.pathname,c)))}return r}).catch(()=>caches.match(u.pathname).then(r=>r||Response.error())))});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():self.clients.openWindow('./')))});

// na primeira visita, guarda o que a página já baixou, para a segunda abrir sem esperar a rede
self.addEventListener('message',e=>{const L=(e.data?.guarda||[]).filter(x=>{try{const u=new URL(x);return u.origin===location.origin&&u.search==='?v='+V.slice(11)}catch{return false}}).slice(0,60);e.waitUntil(caches.open(V).then(c=>Promise.all(L.map(async x=>{const p=new URL(x).pathname;if(await c.match(p))return;const r=await fetch(x);if(r.ok)await c.put(p,r)}))).catch(()=>{}))});
