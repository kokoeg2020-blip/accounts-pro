/* نظام إدارة الحسابات والمبيعات — العمل بدون إنترنت */
const CACHE = 'accounts-pro-v1.0.1';
const ASSETS = [
  './', './index.html', './app.css', './app.js', './manifest.json',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './cairo-ar.woff2', './cairo-la.woff2'
];

/* التثبيت: لا ينتظر نجاح كل الملفات حتى لا يتعطل التطبيق */
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE);
      await Promise.allSettled(ASSETS.map(async url => {
        try {
          const res = await fetch(url, { cache: 'reload' });
          if (res && (res.ok || res.type === 'opaque')) await cache.put(url, res);
        } catch (err) { /* تجاهل الملف الفاشل */ }
      }));
    } catch (err) { /* تجاهل */ }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
      await self.clients.claim();
    } catch (err) { /* تجاهل */ }
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* صفحات: الشبكة أولاً ثم النسخة المحفوظة */
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE);
          cache.put('./index.html', fresh.clone());
        }
        return fresh;
      } catch (err) {
        const cache = await caches.open(CACHE);
        return (await cache.match('./index.html')) || (await cache.match('./')) ||
          new Response('أنت غير متصل بالإنترنت. افتح التطبيق مرة واحدة وأنت متصل ليعمل بعد ذلك بدون إنترنت.', {
            headers: { 'Content-Type': 'text/html; charset=utf-8' }
          });
      }
    })());
    return;
  }

  /* الملفات: النسخة المحفوظة أولاً مع تحديث في الخلفية */
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    if (hit) {
      fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); }).catch(() => { });
      return hit;
    }
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return new Response('', { status: 504, statusText: 'offline' });
    }
  })());
});
