// THANG MATH STUDIO — service worker (1.21): giữ bản trang để mở được khi Wi-Fi lớp chập chờn.
// Chỉ đụng tới tệp cùng trang (index.html, nhac/*.ogg, anh/*.webp, nhanvat/*.webp). Mọi yêu cầu tới máy chủ THANG ARENA (Supabase) đi thẳng, không qua đây.
//  • Trang: lấy bản mới qua mạng; mạng treo quá 4 giây hoặc mất mạng thì mở bản đã lưu (lần tải sau tự cập nhật).
//  • Nhạc nền: lưu sau lần nghe đầu, lần sau không phải tải lại.
// Gỡ khẩn cấp: thay tệp này bằng bản chỉ gọi self.registration.unregister() rồi đưa lên.
const BUILD = '1.26.0-204c6ff1fb';
const SHELL = 'tms-shell-v1';
const MEDIA = `tms-media-${BUILD}`;
const PAGE_WAIT_MS = 4000;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  const scope = self.registration.scope;
  event.waitUntil(
    caches.open(SHELL)
      .then((c) => fetch(new Request(scope, { cache: 'reload' })).then((res) => (res.ok ? c.put(scope, res) : undefined)))
      .catch(() => undefined),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('tms-media-') && k !== MEDIA).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

function pageKey(url) {
  const u = new URL(url);
  return u.origin + u.pathname; // bỏ ?… và #… (liên kết vào phòng dùng #arena=…)
}

async function page(event) {
  const cache = await caches.open(SHELL);
  const key = pageKey(event.request.url);
  // Luôn hỏi lại máy chủ (no-cache: chỉ tốn một phản hồi 304 nếu trang chưa đổi) để có bản mới ngay sau mỗi lần đưa lên.
  const net = fetch(event.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then((res) => {
    if (res.redirected) return fetch(event.request); // trả trang bị chuyển hướng cho điều hướng sẽ lỗi: để trình duyệt tự xử lý
    // Lưu bản mới ở phía sau, không chờ: trang hiện ra ngay khi có phần đầu phản hồi (không phải đợi tải hết 2,7 MB mới lưu xong).
    if (res.ok && res.type === 'basic') event.waitUntil(cache.put(key, res.clone()).catch(() => undefined));
    return res;
  });
  event.waitUntil(net.then(() => undefined, () => undefined)); // tải nốt bản mới dù đã trả bản cũ
  const saved = await cache.match(key);
  if (!saved) return net;
  const late = new Promise((resolve) => setTimeout(() => resolve(saved), PAGE_WAIT_MS));
  return Promise.race([net, late]).catch(() => saved);
}

async function media(event) {
  const cache = await caches.open(MEDIA);
  const key = pageKey(event.request.url);
  const saved = await cache.match(key);
  if (saved) return saved;
  const res = await fetch(event.request);
  if (res.ok && res.type === 'basic') cache.put(key, res.clone()).catch(() => undefined);
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const scopePath = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scopePath)) return;
  if (req.mode === 'navigate') {
    event.respondWith(page(event));
  } else if (/\/(nhac\/[^/]+\.ogg|anh\/[^/]+\.webp|nhanvat\/[^/]+\.webp)$/i.test(url.pathname)) {
    event.respondWith(media(event));
  }
});
