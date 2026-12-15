/* ທັມມະວົງສ໌ service worker: app shell offline; book/audio files are kept by the app itself when the reader taps download */
const CACHE = 'dw-v20';
const SHELL = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'catalog.json', 'icons/logo.png', 'icons/splash-tree.png', 'icons/splash-wheel.png', 'icons/empty-bg.webp', 'fonts/serif-lao-700.woff2', 'fonts/serif-thai-700.woff2', 'fonts/serif-latin-700.woff2', 'icons/app-192.png', 'icons/app-512.png', 'icons/app-maskable-512.png', 'icons/app-apple-180.png', 'icons/app-favicon-64.png', 'icons/app-favicon-32.png', 'vendor/pdf.min.mjs', 'vendor/pdf.worker.min.mjs'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url); if (u.origin !== location.origin) return;
  const p = u.pathname;
  if (/\/files\/(books|audio)\//.test(p)) return; // big files: straight to network (app stores downloads itself)
  const fresh = req.mode === 'navigate' || /\/(index\.html|app\.js|catalog\.json|manifest\.webmanifest)$/.test(p) || p.endsWith('/');
  if (fresh) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req.mode === 'navigate' ? './' : req, c)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(n => { if (n.ok) { const c = n.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return n; })));
});
