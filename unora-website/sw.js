const CACHE = 'unora-1797186966086'
const FILES = ["./","assets/atkinson-hyperlegible-latin-400-normal-BrHNak5F.woff2","assets/atkinson-hyperlegible-latin-700-normal-GZI4o3u0.woff2","assets/atkinson-hyperlegible-latin-ext-400-normal-DRk46D-x.woff2","assets/atkinson-hyperlegible-latin-ext-700-normal-BoVPHkS0.woff2","assets/bricolage-grotesque-latin-ext-wght-normal-BzvOKk0a.woff2","assets/bricolage-grotesque-latin-wght-normal-CSj8YlpE.woff2","assets/bricolage-grotesque-vietnamese-wght-normal-CP_kUC2S.woff2","assets/index-Bf7KeFzz.js","assets/index-D-VDQKuj.css","assets/pdf.worker.min-CIqJB0yW.mjs","icon.svg","manifest.webmanifest"]
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match('./'))); return }
  e.respondWith(caches.match(e.request, { ignoreVary: true }).then(r => r || fetch(e.request)))
})
