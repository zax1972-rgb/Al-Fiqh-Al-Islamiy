// Works without internet: the site is saved on first visit, Lane's Lexicon when the reader installs or opens a word
const APP='zfiqh-app-c10d9d96',LEX='zfiqh-lex-47c429db';
const CORE=["index.html", "app.js", "lex.js", "style.css", "issues.json", "chapters.json", "headings.json", "offline.json", "manifest.webmanifest", "icons/apple-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/mask-512.png", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/amiri-latin-400-normal.woff2", "fonts/amiri-latin-700-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", "fonts/ibm-plex-sans-latin-400-normal.woff2", "fonts/ibm-plex-sans-latin-600-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>Promise.all(CORE.map(u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(u);return c.put(u,r)})))).then(()=>self.skipWaiting()))});
// other sites share this address, so only this site's own old copies are removed
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zfiqh-')&&x!==APP&&x!==LEX).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 const p=q.url.slice(self.registration.scope.length).split(/[?#]/)[0]||'index.html',lex=p.startsWith('lex/');
 if(!lex&&!CORE.includes(p))return;
 e.respondWith(caches.open(lex?LEX:APP).then(async c=>{const h=await c.match(p);if(h)return h;const r=await fetch(q);if(r.ok)c.put(p,r.clone());return r}));
});
