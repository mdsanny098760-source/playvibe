// Only page loads are cached, never private video or thumbnail URLs.
self.addEventListener('install', e => e.waitUntil(caches.open('playvibe').then(c => c.add('./index.html'))));
self.addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./index.html'))); });
