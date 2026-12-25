// 오프라인 사용: 한 번 연 화면과 파일을 기기에 담아 두었다가 인터넷이 없을 때 꺼내 쓴다
const CACHE = 'oreum-japanese-0.11.0';
const CORE = ['./', 'index.html', 'style.css?v=0.11.0', 'course.js?v=0.11.0', 'engine.js?v=0.11.0', 'icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
 const r = e.request; if (r.method !== 'GET') return;
 const u = new URL(r.url);
 if (r.mode === 'navigate') { // 화면은 인터넷 먼저, 안 되면 담아 둔 것
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put('index.html', cp)); return res; }).catch(() => caches.match('index.html')));
  return;
 }
 if (u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) { // 파일과 글꼴은 담아 둔 것 먼저
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })));
 }
});
