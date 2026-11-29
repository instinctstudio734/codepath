/* CodePath service worker: offline-first for the app shell and built assets. */
const CACHE = 'codepath-v1'
const SHELL = ['/codepath/', '/codepath/index.html', '/codepath/manifest.webmanifest', '/codepath/icons/logo.svg', '/codepath/icons/icon-192.png']

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) {
    // Cache fonts for offline use.
    if (/fonts\.(googleapis|gstatic)\.com/.test(url.hostname)) {
      event.respondWith(
        caches.open(CACHE).then((cache) =>
          cache.match(req).then((hit) => {
            const fetching = fetch(req).then((res) => {
              if (res.ok) cache.put(req, res.clone())
              return res
            }).catch(() => hit)
            return hit || fetching
          })
        )
      )
    }
    return
  }
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone()
          caches.open(CACHE).then((cache) => cache.put('/codepath/index.html', copy))
          return res
        })
        .catch(() => caches.match('/codepath/index.html'))
    )
    return
  }
  event.respondWith(
    caches.match(req).then((hit) => {
      const fetching = fetch(req)
        .then((res) => {
          if (res.ok && url.pathname.startsWith('/codepath/')) {
            const copy = res.clone()
            caches.open(CACHE).then((cache) => cache.put(req, copy))
          }
          return res
        })
        .catch(() => hit)
      return hit || fetching
    })
  )
})
