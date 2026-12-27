// Doggregator service worker: keeps the page itself on the phone so it opens without a
// connection and starts fast. Photos and searches always come fresh from the network.
const SHELL = 'doggregator-shell-v14';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'posts.txt', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(SHELL).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;      // other sites: straight to the network
  // Own files: answer from the saved copy at once, and refresh that copy in the background.
  event.respondWith(caches.open(SHELL).then(cache => cache.match(event.request, { ignoreSearch: true }).then(saved => {
    const fresh = fetch(event.request).then(res => { if (res.ok) cache.put(event.request, res.clone()); return res; }).catch(() => saved);
    return saved || fresh;
  })));
});
