/* Anonymous usage totals for the app owner: how often the app is opened, for how long, at what hour, which sections.
   No name, no device id. The phone only remembers whether it was already counted today / this month / ever.
   The owner's own phone (owner key set) is not counted. Does nothing while backend.js has no address. */
(() => {
  const API = window.DW_API; if (!API) return;
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const skip = () => !!get('dw.tok', '') || !put('dw.stat.ok', 1); // owner, or a phone that cannot remember (would count twice)
  const p2 = n => String(n).padStart(2, '0'), today = () => { const d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); };
  let q = get('dw.stat.q', {});
  const day = () => q[today()] || (q[today()] = {});
  const add = (k, n = 1) => { if (skip()) return; const d = day(); d[k] = (d[k] || 0) + n; put('dw.stat.q', q); };
  const sub = (k, key) => { if (skip()) return; const d = day(); d[k] = d[k] || {}; d[k][key] = (d[k][key] || 0) + 1; put('dw.stat.q', q); };
  const page = name => sub('p', name);

  function opened() {
    if (skip()) return;
    const seen = get('dw.stat.seen', {}), t = today();
    add('o'); sub('h', new Date().getHours());
    if (!seen.first) { seen.first = t; add('n'); }
    if (seen.day !== t) { seen.day = t; add('u'); }
    if (seen.month !== t.slice(0, 7)) { seen.month = t.slice(0, 7); add('m'); }
    put('dw.stat.seen', seen);
    if (matchMedia('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://')) installed();
  }
  function installed() { if (skip() || get('dw.stat.inst', 0)) return; put('dw.stat.inst', 1); add('i'); }

  /* "using now": at most one pulse per phone per 5 minutes, carrying no id */
  const slot = () => Math.floor(Date.now() / 300000);
  const players = new Set();
  const listening = () => [...players].some(a => !a.paused && !a.ended);
  const active = () => document.visibilityState === 'visible' || listening();
  let busy = false;
  async function send() {
    if (busy || skip() || !navigator.onLine) return;
    const pulse = active() && get('dw.stat.slot', 0) !== slot() ? 1 : 0;
    const old = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    for (const k in q) if (k < old) delete q[k];
    if (!pulse && !Object.keys(q).length) return;
    busy = true; const sent = q; q = {}; put('dw.stat.q', q);
    try {
      const r = await fetch(API, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ a: 'hit', days: sent, now: pulse }) });
      const j = await r.json(); if (!j.ok) throw new Error(j.err);
      if (pulse) put('dw.stat.slot', slot());
    } catch (e) { // keep the numbers and try again later
      for (const k in sent) { const to = q[k] || (q[k] = {}); for (const f in sent[k]) {
        if (typeof sent[k][f] === 'object') { to[f] = to[f] || {}; for (const x in sent[k][f]) to[f][x] = (to[f][x] || 0) + sent[k][f][x]; }
        else to[f] = (to[f] || 0) + sent[k][f]; } }
      put('dw.stat.q', q);
    }
    busy = false;
  }

  /* minutes: on screen, and listening (also with the screen off) */
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function (...a) { players.add(this); return play.apply(this, a); };
  setInterval(() => {
    if (document.visibilityState === 'visible') add('t');
    if (listening()) add('l');
    if (active() && get('dw.stat.slot', 0) !== slot()) send();
  }, 60000);
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); send(); }
    else if (hiddenAt && Date.now() - hiddenAt > 30 * 60000) opened();
  });
  addEventListener('appinstalled', installed);
  addEventListener('online', send);

  /* which section: count the app's own page functions as they are used */
  const wrap = (fn, name) => { const f = window[fn]; if (typeof f === 'function') window[fn] = function (...a) { try { const n = name(a); if (n) page(n); } catch (e) {} return f.apply(this, a); }; };
  wrap('goTab', a => ['home', 'audio', 'books', 'yt'].includes(a[0]) && a[0]);
  wrap('openCal', () => 'calendar');
  wrap('newsSheet', () => 'news');
  wrap('linksSheet', a => a[0] === 'groups' ? 'groups' : 'contact');
  wrap('settingsSheet', () => 'settings');
  wrap('openAlbum', () => 'album');
  wrap('openBook', () => 'book');
  const med = document.querySelector('nav a.navlink'); if (med) med.addEventListener('click', () => page('meditation'));

  opened();
  setTimeout(send, 8000);
})();
