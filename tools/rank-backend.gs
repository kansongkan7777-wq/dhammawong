/**
 * ທັມມະວົງສ໌ / ธรรมะวงศ์ / Dhammawong : shared meditation ranking
 * Bound to one Google Sheet (Extensions > Apps Script). Deploy as Web app:
 * Execute as: Me, Who has access: Anyone.
 * To hide a bad entry: type x in the "hide" column of that row in the Sheet.
 *
 * @OnlyCurrentDoc
 */
var TAB = 'rank', MAXROWS = 3000, MAXDAY = 720, MAXSITS = 40;

function doGet() { return out_({ ok: true, app: 'dhammawong-rank', v: 1 }); }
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

function handle_(p) {
  var a = String(p.a || ''), id = String(p.id || '');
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
