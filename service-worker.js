const CACHE_NAME = 'flowpro-v1';
const ASSETS = [
    '/',
    '/login',
    '/register',
    '/dashboard',
    '/tasks',
    '/pomodoro',
    '/notes',
    '/calendar',
    '/manifest.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .catch(err => console.error("SW Install error:", err))
    );
});

self.addEventListener('fetch', (event) => {
    // Only cache GET requests
    if (event.request.method !== 'GET') return;

    // Simple network-first strategy for dynamic content, fallback to cache
    event.respondWith(
        fetch(event.request).catch(() => {
            return caches.match(event.request);
        })
    );
});
