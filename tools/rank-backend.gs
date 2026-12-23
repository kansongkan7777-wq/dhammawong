/**
 * ທັມມະວົງສ໌ / ธรรมะวงศ์ / Dhammawong : shared meditation ranking + anonymous usage totals for the owner
 * Bound to one Google Sheet (Extensions > Apps Script). Deploy as Web app:
 * Execute as: Me, Who has access: Anyone.
 * To hide a bad ranking entry: type x in the "hide" column of that row in the Sheet.
 * The code that opens the statistics page is in the "owner" tab (made on the first visit).
 * To change it, type a new one (12 characters or more) in that cell.
 *
 * @OnlyCurrentDoc
 */
var TAB = 'rank', MAXROWS = 3000, MAXDAY = 720, MAXSITS = 40;

/* opening the web app address once also creates the tabs and the owner code; the code is never returned */
function doGet() {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { sheet_(); statSheet_(); ownerKey_(); } finally { lock.releaseLock(); }
  return out_({ ok: true, app: 'dhammawong', v: 2 });
}
function doPost(e) {
  try { return out_(handle_(JSON.parse(e.postData.contents || '{}'))); }
  catch (err) { return out_({ ok: false, err: 'server' }); }
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(TAB);
  if (!sh) {
    sh = ss.insertSheet(TAB);
    sh.appendRow(['name', 'minutes 7 days', 'sits 7 days', 'updated', 'hide', 'days', 'id']);
    sh.setFrozenRows(1);
  }
  return sh;
}
function rows_(sh) {
  var n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 7).getValues().map(function (r, i) {
    var days = {};
    try { days = JSON.parse(r[5] || '{}'); } catch (x) {}
    return { row: i + 2, name: String(r[0]), hide: String(r[4]).trim() !== '', days: days, id: String(r[6]) };
  });
}
function dayKey_(ms) { return Utilities.formatDate(new Date(ms), 'Asia/Vientiane', 'yyyy-MM-dd'); }
/* last 7 calendar days, today included (one day ahead allowed for phones in a later time zone) */
function sum_(days) {
  var from = dayKey_(Date.now() - 6 * 864e5), to = dayKey_(Date.now() + 864e5), m = 0, s = 0;
  Object.keys(days).forEach(function (k) {
    if (k >= from && k <= to) { m += +days[k][0] || 0; s += +days[k][1] || 0; }
  });
  return { min: m, sits: s };
}
function cleanDays_(d) {
  var out = {};
  Object.keys(d || {}).filter(function (k) { return /^\d{4}-\d{2}-\d{2}$/.test(k); }).sort().slice(-8).forEach(function (k) {
    var m = Math.round(+d[k][0]), s = Math.round(+d[k][1]);
    if (m > 0 && s > 0) out[k] = [Math.min(m, MAXDAY), Math.min(s, MAXSITS)];
  });
  return out;
}
function cleanName_(s) {
  s = String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40);
  return s.replace(/^[=+\-@'\s]+/, ''); // never a formula in the Sheet
}
function board_(rows, me) {
  var list = rows.filter(function (r) { return !r.hide && r.name; }).map(function (r) {
    var t = sum_(r.days);
    return { n: r.name, m: t.min, s: t.sits, me: r.id === me };
  }).filter(function (x) { return x.m > 0 || x.me; });
  list.sort(function (a, b) { return b.m - a.m || b.s - a.s; });
  list.forEach(function (x, i) { x.r = i + 1; });
  var top = list.slice(0, 50);
  list.slice(50).forEach(function (x) { if (x.me) top.push(x); });
  var mine = rows.filter(function (r) { return r.id === me; })[0];
  return { ok: true, list: top, total: list.length, hidden: !!(mine && mine.hide) };
}

/* ---- anonymous usage totals: one row per day, no names, no device ids ---- */
var STAT = 'stats', OWN = 'owner', COLS = ['o', 'u', 'n', 'm', 'i', 't', 'l'];
var CAP = { o: 20, u: 1, n: 1, m: 1, i: 1, t: 1440, l: 1440 };
var PAGES = ['home', 'audio', 'books', 'yt', 'meditation', 'calendar', 'news', 'contact', 'groups', 'album', 'book', 'settings'];
function statSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(STAT);
  if (!sh) {
    sh = ss.insertSheet(STAT);
    sh.appendRow(['date', 'opens', 'devices that day', 'new devices', 'devices new to the month', 'installs', 'minutes on screen', 'minutes listening', 'by hour', 'by page']);
    sh.setFrozenRows(1);
  }
  return sh;
}
function ownerKey_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(OWN);
  if (!sh) {
    sh = ss.insertSheet(OWN);
    var k = Utilities.getUuid().replace(/-/g, '').slice(0, 12).toUpperCase();
    sh.getRange(1, 1, 1, 2).setNumberFormat('@').setValues([['statistics page code (keep it private)', k.slice(0, 4) + '-' + k.slice(4, 8) + '-' + k.slice(8)]]);
  }
  return String(sh.getRange(1, 2).getValues()[0][0]);
}
function norm_(k) { return String(k || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
function statRows_(sh) {
  var n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 10).getValues().map(function (r, i) {
    var o = { row: i + 2, date: String(r[0]), h: {}, p: {} };
    COLS.forEach(function (c, j) { o[c] = +r[j + 1] || 0; });
    try { o.h = JSON.parse(r[8] || '{}'); o.p = JSON.parse(r[9] || '{}'); } catch (x) {}
    return o;
  });
}
function num_(v, cap) { v = Math.round(+v); return v > 0 ? Math.min(v, cap) : 0; }
/* "using now": each active phone sends one unnamed pulse per 5 minutes; only the count per 5-minute slot is kept, briefly */
function slot_() { return Math.floor(Date.now() / 300000); }
function now_() { var c = CacheService.getScriptCache(), b = slot_(); return Math.max(+(c.get('now' + b) || 0), +(c.get('now' + (b - 1)) || 0)); }
function hit_(days, pulse) {
  var cache = CacheService.getScriptCache(), ck = 'hit' + dayKey_(Date.now()), n = +(cache.get(ck) || 0);
  if (n >= 20000) return { ok: false, err: 'busy' };
  cache.put(ck, String(n + 1), 21600);
  if (pulse) { var k = 'now' + slot_(); cache.put(k, String(+(cache.get(k) || 0) + 1), 900); }
  var from = dayKey_(Date.now() - 30 * 864e5), to = dayKey_(Date.now() + 864e5);
  var sh = statSheet_(), rows = statRows_(sh);
  Object.keys(days || {}).filter(function (k) { return /^\d{4}-\d{2}-\d{2}$/.test(k) && k >= from && k <= to; }).sort().slice(-31).forEach(function (date) {
    var d = days[date] || {}, row = rows.filter(function (r) { return r.date === date; })[0];
    if (!row) { row = { row: sh.getLastRow() + 1, date: date, h: {}, p: {} }; COLS.forEach(function (c) { row[c] = 0; }); rows.push(row); }
    COLS.forEach(function (c) { row[c] += num_(d[c], CAP[c]); });
    for (var h = 0; h < 24; h++) { var x = num_((d.h || {})[h], 20); if (x) row.h[h] = (row.h[h] || 0) + x; }
    PAGES.forEach(function (pg) { var x = num_((d.p || {})[pg], 200); if (x) row.p[pg] = (row.p[pg] || 0) + x; });
    if (row.row > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 100);
    sh.getRange(row.row, 1).setNumberFormat('@');
    sh.getRange(row.row, 1, 1, 10).setValues([[row.date].concat(COLS.map(function (c) { return row[c]; }), [JSON.stringify(row.h), JSON.stringify(row.p)])]);
  });
  return { ok: true };
}
function stats_(key) {
  if (norm_(key).length < 12 || norm_(key) !== norm_(ownerKey_())) return { ok: false, err: 'key' };
  var rows = statRows_(statSheet_()).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  var total = {};
  COLS.forEach(function (c) { total[c] = 0; });
  rows.forEach(function (r) { COLS.forEach(function (c) { total[c] += r[c]; }); delete r.row; });
  return { ok: true, now: now_(), today: dayKey_(Date.now()), since: rows.length ? rows[0].date : '', total: total, days: rows.slice(-90),
    ranking: rows_(sheet_()).filter(function (r) { return r.name && !r.hide; }).length };
}

function handle_(p) {
  var a = String(p.a || ''), id = String(p.id || '');
  if (a === 'stats') {
    var l0 = LockService.getScriptLock(); l0.waitLock(20000);
    try { return stats_(p.k); } finally { l0.releaseLock(); }
  }
  if (a === 'hit') {
    var l1 = LockService.getScriptLock(); l1.waitLock(20000);
    try { return hit_(p.days, p.now); } finally { l1.releaseLock(); }
  }
  if (!/^[a-f0-9]{32}$/.test(id)) return { ok: false, err: 'id' };
  if (a === 'list') return board_(rows_(sheet_()), id);

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = sheet_(), rows = rows_(sh), mine = rows.filter(function (r) { return r.id === id; })[0];
    if (a === 'leave') {
      if (mine) {
        // a hidden entry keeps only its id and the hide mark, so it stays hidden
        if (mine.hide) { sh.getRange(mine.row, 1, 1, 4).setValues([['', 0, 0, new Date()]]); sh.getRange(mine.row, 6).setValue(''); }
        else sh.deleteRow(mine.row);
      }
      return { ok: true };
    }
    if (a === 'put') {
      var name = cleanName_(p.name), days = cleanDays_(p.days), t = sum_(days);
      if (!name) return { ok: false, err: 'name' };
      if (!mine) {
        var cache = CacheService.getScriptCache(), k = 'new' + dayKey_(Date.now()), n = +(cache.get(k) || 0);
        if (n >= 300 || rows.length >= MAXROWS) return { ok: false, err: 'busy' };
        cache.put(k, String(n + 1), 21600);
      }
      var row = mine ? mine.row : sh.getLastRow() + 1, hide = mine && mine.hide;
      if (row > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 100);
      sh.getRange(row, 1, 1, 4).setValues([[name, t.min, t.sits, new Date()]]);
      sh.getRange(row, 6, 1, 2).setNumberFormat('@').setValues([[JSON.stringify(days), id]]);
      var next = { row: row, name: name, hide: !!hide, days: days, id: id };
      if (mine) rows[rows.indexOf(mine)] = next; else rows.push(next);
      return board_(rows, id);
    }
    return { ok: false, err: 'action' };
  } finally { lock.releaseLock(); }
}
