'use strict';

const cacheName = 'osce-kfr-app-v3';
const appRoot = new URL('./', self.location.href).pathname;
const appFiles = [
  appRoot,
  appRoot + 'install.js',
  appRoot + 'scene.js',
  appRoot + 'manifest.webmanifest',
  appRoot + 'icons/osce-kfr-v2-64.png',
  appRoot + 'icons/osce-kfr-v2-180.png',
  appRoot + 'icons/osce-kfr-v2-192.png',
  appRoot + 'icons/osce-kfr-v2-512.png',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(appFiles)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(
    names.filter(name => name.startsWith('osce-kfr-app-') && name !== cacheName)
      .map(name => caches.delete(name))
  )));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  const isHome = request.mode === 'navigate' && url.pathname === appRoot;
  if (!isHome && !appFiles.includes(url.pathname)) return;
  const cacheKey = isHome ? appRoot : url.pathname;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    try {
      const response = await fetch(request);
      if (response.ok) {
        await cache.put(cacheKey, response.clone()).catch(() => {});
      }
      return response;
    } catch (error) {
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
      throw error;
    }
  })());
});
