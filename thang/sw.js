/* THANG – My Digital Universe: mở được khi mất mạng.
   Luôn lấy bản mới trước; mất mạng mới dùng bản đã lưu. Nhạc không lưu để khỏi tốn dung lượng.
   Gỡ khẩn cấp: thay cả tệp này bằng self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',()=>self.registration.unregister()); */
const KHO = 'thang-universe-2', GOC = ['./', 'du-lieu.js', 'chan-dung-tron.webp', 'chan-dung.webp', 'logo.svg'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(KHO).then(c => c.addAll(GOC)).catch(() => {})) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('thang-universe-') && x !== KHO).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || u.pathname.endsWith('.mp3')) return;
  const goc = new URL(self.registration.scope).pathname, trang = e.request.mode === 'navigate' && (u.pathname === goc || u.pathname === goc + 'index.html'), khoa = trang ? self.registration.scope : e.request;
  e.respondWith((async () => {
    const c = await caches.open(KHO);
    try {
      const r = await fetch(e.request);
      if (r.ok) { const b = r.clone(); e.waitUntil((async () => { if (u.search.startsWith('?v=')) for (const k of await c.keys()) { const x = new URL(k.url); if (x.pathname === u.pathname && x.search !== u.search) await c.delete(k) } await c.put(khoa, b) })().catch(() => {})) }
      return r;
    } catch (l) { const s = await c.match(khoa) || await c.match(e.request, { ignoreSearch: true }); if (s) return s; throw l }
  })());
});
