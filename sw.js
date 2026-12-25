/* ທັມມະວົງສ໌ service worker: app shell offline; book/audio files are kept by the app itself when the reader taps download */
const CACHE = 'dw-v101';
const SHELL = ['./', 'index.html', 'app.js', 'samadhi.html', 'samadhi.json', 'backend.js', 'count.js', 'stats.html', 'manifest.webmanifest', 'catalog.json', 'icons/logo.png', 'icons/splash-tree.png', 'icons/splash-wheel.png', 'icons/empty-bg.webp', 'fonts/serif-lao-700.woff2', 'fonts/serif-thai-700.woff2', 'fonts/serif-latin-700.woff2', 'fonts/tag-lao-400.woff2', 'icons/app-192.png', 'icons/app-512.png', 'icons/app-maskable-512.png', 'icons/app-apple-180.png', 'icons/app-favicon-64.png', 'icons/app-favicon-32.png', 'vendor/pdf.min.mjs', 'vendor/pdf.worker.min.mjs'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'dw-daily').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url); if (u.origin !== location.origin) return;
  const p = u.pathname;
  if (/\/files\/(books|audio)\//.test(p)) return; // big files: straight to network (app stores downloads itself)
  const fresh = req.mode === 'navigate' || /\/(index\.html|app\.js|catalog\.json|manifest\.webmanifest|samadhi\.html|samadhi\.json|backend\.js|count\.js|stats\.html)$/.test(p) || p.endsWith('/');
  if (fresh) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req.mode === 'navigate' && !/(samadhi|stats)\.html$/.test(p) ? './' : req, c)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(n => { if (n.ok) { const c = n.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return n; })));
});

/* daily reminder: the phone wakes this about once a day (Android, app on the home screen); the app leaves the plan in the 'dw-daily' cache */
self.addEventListener('periodicsync', e => { if (e.tag === 'dw-daily') e.waitUntil(daily()); });
async function daily() {
  const c = await caches.open('dw-daily'), r = await c.match('daily.json'); if (!r) return;
  const d = await r.json(); if (d.off) return;
  const n = new Date(), p = x => String(x).padStart(2, '0'), iso = n.getFullYear() + '-' + p(n.getMonth() + 1) + '-' + p(n.getDate());
  if (d.last === iso) return;
  const lines = d.days && d.days[iso] ? [d.days[iso]] : [];
  try {
    const cat = await (await fetch('catalog.json', { cache: 'no-store' })).json();
    const ns = ((cat.menu || {}).news || []).filter(x => (x.at || 0) > (d.seen || 0)).sort((a, b) => (b.at || 0) - (a.at || 0));
    if (ns.length) { lines.push(d.newsW + ': ' + ns.slice(0, 3).map(x => x.t).join(' · ')); d.seen = ns[0].at || d.seen; }
  } catch (e) {}
  d.last = iso;
  await c.put('daily.json', new Response(JSON.stringify(d), { headers: { 'content-type': 'application/json' } }));
  if (lines.length) await self.registration.showNotification(d.title || 'Dhammawong', { body: lines.join('\n'), tag: 'dw-daily', icon: 'icons/app-192.png', badge: 'icons/app-favicon-64.png', data: { u: './#news' } });
}
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const u = new URL((e.notification.data || {}).u || './', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if ('focus' in w) { w.postMessage({ open: 'news' }); return w.focus(); }
    return clients.openWindow(u);
  }));
});
