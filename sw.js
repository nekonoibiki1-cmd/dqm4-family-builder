// This service worker handles only this app directory and known assets.
const ROOT = self.registration.scope;
const PREFIX = 'dqm4-family-builder:' + ROOT + ':';
const CACHE = PREFIX + 'v0.1.1';
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{
 const r=e.request; if(r.method!=='GET')return;
 const u=new URL(r.url); if(!ASSETS.includes(u.href))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(r);if(res.ok&&res.type==='basic')await c.put(r,res.clone());return res;}catch{const saved=await c.match(r);return saved||Response.error();}})());
});
