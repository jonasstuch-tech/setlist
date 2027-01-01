// Läuft ohne Internet: erst die gespeicherte Fassung zeigen, im Hintergrund die neue für den nächsten Start holen.
const LAGER = 'setlist', DATEIEN = ['./', 'schrift.woff2', 'manifest.webmanifest', 'symbol-192.png', 'symbol-512.png']
addEventListener('install', e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' })))).then(() => skipWaiting())))
addEventListener('activate', e => e.waitUntil(clients.claim()))
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return
  const key = e.request.mode === 'navigate' ? registration.scope : e.request
  // no-cache: beim Server nachfragen, sonst bleibt eine alte Fassung aus dem Zwischenspeicher hängen
  const neu = fetch(e.request, { cache: 'no-cache' }).then(async r => { if (r.ok) await (await caches.open(LAGER)).put(key, r.clone()); return r })
  e.waitUntil(neu.catch(() => {}))
  e.respondWith(caches.match(key).then(r => r ?? neu))
})
