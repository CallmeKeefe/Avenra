// Avenra PWA Service Worker
// Minimal SW for PWA installability - no caching (live data only for learning integrity)

const CACHE_NAME = 'avenra-v1'
const urlsToCache = []

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('fetch', (event) => {
  // No caching - always fetch fresh for learning session integrity
  event.respondWith(fetch(event.request))
})