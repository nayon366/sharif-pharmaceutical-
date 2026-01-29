const CACHE_NAME = 'sharif-pharma-final-v1';
const assets = [
  '/',
  'index.html',
  'entry-form.html',
  'paid-entry.html',
  'details.html',
  'daily-hisab.html',
  'history.html',
  'payout.html',
  'manifest.json',
  'style.css',
  'script.js'
];

self.addEventListener('install', event => {
  self.skipWaiting(); // নতুন ভার্সন সাথে সাথে ইন্সটল হবে
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(assets))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
    })
  );
  self.clients.claim(); // সাথে সাথে কন্ট্রোল নেবে
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  // URL-এর সাথে GB-12 বা GB-23 এর মতো প্যারামিটার থাকলেও যাতে ফাইল খুঁজে পায়
  if (assets.includes(url.pathname.substring(1)) || url.pathname === '/') {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then(response => {
        return response || fetch(event.request);
      })
    );
  } else {
    event.respondWith(fetch(event.request).catch(() => caches.match('index.html')));
  }
});