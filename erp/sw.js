/* Aplicação única: abre sem internet. Página: rede primeiro (3 s), depois a cópia. Leitor de código: guardado na primeira vez. Dados do Supabase nunca passam por aqui. */
const C='kom-app-5',CASCA=['./','./manifest.webmanifest','./icone.png','./supabase-2.45.4.js'];
const LIBS=['https://cdn.jsdelivr.net/npm/barcode-detector@3.2.5/dist/iife/ponyfill.js','https://cdn.jsdelivr.net/npm/zxing-wasm@3.1.8/dist/reader/zxing_reader.wasm'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(CASCA.map(u=>new Request(u,{cache:'reload'})));await Promise.allSettled(LIBS.map(async u=>{const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r)}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('kom-app-')&&k!==C)await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||(u.origin!==location.origin&&!LIBS.includes(r.url)))return;
if(u.origin===location.origin&&!u.href.startsWith(self.registration.scope))return;
e.respondWith((async()=>{const c=await caches.open(C);
if(r.mode==='navigate'){try{const a=new AbortController(),t=setTimeout(()=>a.abort(),3000),x=await fetch(r.url,{cache:'no-cache',signal:a.signal});clearTimeout(t);if(x.ok&&!x.redirected){if(u.pathname===new URL('./',self.registration.scope).pathname)await c.put('./',x.clone());return x}if(x.status===404)return x}catch{}return(await c.match('./'))||Response.error()}
const g=await c.match(r.url);if(g)return g;const x=await fetch(r);if(x.ok&&LIBS.includes(r.url))await c.put(r.url,x.clone());return x})())});
