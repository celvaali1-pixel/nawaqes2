const CACHE = 'nawaqes-3';
const SHELL = ['./', './index.html', './5-app.js', './4-style.css', './manifest.json', './6-icon-192.png', './7-icon-512.png', './1-plex-ar-400.woff2', './2-plex-ar-600.woff2', './3-plex-ar-700.woff2'];

self.addEventListener('install', (event) => {
      self.skipWaiting();
      event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).catch(() => undefined));
});

self.addEventListener('activate', (event) => {
      event.waitUntil(
                caches.keys()
                    .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
                    .then(() => self.clients.claim())
            );
});

self.addEventListener('fetch', (event) => {
      const request = event.request;
      if (request.method !== 'GET') return;
      if (request.mode === 'navigate') {
                event.respondWith(
                              fetch(request).then((response) => {
                                                if (response && response.ok) {
                                                                      const copy = response.clone();
                                                           request = event.request;
                                                      if (request.method !== 'GET') return;
                                                      if (request.mode === 'navigate') {
                                                                event.respondWith(
                                                                              fetch(request).then((response) => {
                                                                                                if (response && response.ok) {
                                                                                                                      const copy = response.clone();
                                                                                                                      caches.open(CACHE).then((cache) => cache.put('./index.html', copy)).catch(() => undefined);
                                                                                                  }
                                                                                                return response;
                                                                              }).catch(() => caches.match('./index.html'))
                                                                          );
                                                                return;
                                                      }
                                                      event.respondWith(
                                                                caches.match(request).then((hit) => hit || fetch(request).then((response) => {
                                                                              if (response && response.ok) {
                                                                                                const copy = response.clone();
                                                                                                caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined);
                                                                              }
                                                                              return response;
                                                                }))
                                                            );
                                                });
