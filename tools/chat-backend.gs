/**
 * ທັມມະວົງສ໌ – ຫ້ອງສົນທະນາ (chat room backend)
 * Viewers send messages to the app owner; the owner reads and replies.
 * Messages are kept in a Google Sheet called "Dhammawong chat" in the owner's Drive.
 * Deploy: Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
 */
var MAXLEN = 600;

function doGet(e) { return out_({ ok: true, app: 'dhammawong-chat', v: 1 }); }
function doPost(e) {
  var p = {};
  try { p = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (x) {}
  try { return out_(handle_(p)); } catch (err) { return out_({ ok: false, err: 'server' }); }
}

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function props_() { return PropertiesService.getScriptProperties(); }
function isOwner_(k) { var s = props_().getProperty('OWNER'); return !!(s && k && String(k) === s); }
function clean_(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, n); }
function safe_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; } // keep text as text in the sheet
function okCid_(c) { return /^[a-z0-9]{16,40}$/.test(c); }

function sheet_() {
  var P = props_(), id = P.getProperty('SHEET'), ss = null;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (x) { ss = null; } }
  if (!ss) {
    ss = SpreadsheetApp.create('Dhammawong chat');
    P.setProperty('SHEET', ss.getId());
    var first = ss.getSheets()[0]; first.setName('msgs');
    first.appendRow(['time', 'device', 'name', 'from', 'text', 'id']);
    first.setFrozenRows(1);
  }
  return ss.getSheetByName('msgs');
}
function rows_() {
  var sh = sheet_(), n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 6).getValues().map(function (r, i) {
    return { row: i + 2, t: +r[0], c: String(r[1]), n: String(r[2]), f: String(r[3]), x: String(r[4]), id: String(r[5]) };
  });
}
function pub_(m) { return { t: m.t, f: m.f, x: m.x, id: m.id }; }

function handle_(p) {
  var a = String(p.a || '');
  if (a === 'ping') return { ok: true, claimed: !!props_().getProperty('OWNER'), owner: isOwner_(p.k) };

  if (a === 'claim') {
    var lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      if (props_().getProperty('OWNER')) return isOwner_(p.k) ? { ok: true } : { ok: false, err: 'claimed' };
      var k = clean_(p.k, 128);
      if (k.length < 32) return { ok: false, err: 'key' };
      props_().setProperty('OWNER', k); sheet_();
      return { ok: true };
    } finally { lock.releaseLock(); }
  }

  if (a === 'send') {
    var own = isOwner_(p.k), cid = clean_(p.cid, 40), text = clean_(p.text, MAXLEN);
    if (p.hp) return { ok: true };                    // filled hidden field = robot
    if (!okCid_(cid) || !text) return { ok: false, err: 'bad' };
    if (!own) {
      var c = CacheService.getScriptCache(), rk = 'r' + cid;
      if (c.get(rk)) return { ok: false, err: 'slow' };   // one message per 8 s per device
      c.put(rk, '1', 8);
      var day = 'd' + Utilities.formatDate(new Date(), 'UTC', 'yyyyMMdd'), cnt = +(c.get(day) || 0);
      if (cnt >= 1500) return { ok: false, err: 'busy' }; // daily ceiling for everybody
      c.put(day, String(cnt + 1), 21600);
    }
    var lk = LockService.getScriptLock(); lk.waitLock(10000);
    try {
      var id = Utilities.getUuid().slice(0, 8), t = Date.now();
      sheet_().appendRow([t, cid, own ? '' : safe_(clean_(p.name, 40)), own ? 'o' : 'v', safe_(text), id]);
      return { ok: true, m: { t: t, f: own ? 'o' : 'v', x: text, id: id } };
    } finally { lk.releaseLock(); }
  }

  if (a === 'list') {                                 // one device's conversation
    var cid2 = clean_(p.cid, 40);
    if (!okCid_(cid2)) return { ok: false, err: 'bad' };
    if (p.k && !isOwner_(p.k)) return { ok: false, err: 'key' };
    return { ok: true, msgs: rows_().filter(function (m) { return m.c === cid2; }).map(pub_) };
  }

  if (a === 'inbox') {                                // owner: all conversations
    if (!isOwner_(p.k)) return { ok: false, err: 'key' };
    var th = {};
    rows_().forEach(function (m) {
      var x = th[m.c] || (th[m.c] = { cid: m.c, name: '', n: 0, last: null });
      if (m.f === 'v' && m.n) x.name = m.n;
      x.n++; x.last = pub_(m);
    });
    var list = Object.keys(th).map(function (k) { return th[k]; }).sort(function (a, b) { return b.last.t - a.last.t; });
    return { ok: true, threads: list };
  }

  if (a === 'del') {                                  // owner: delete one conversation
    if (!isOwner_(p.k)) return { ok: false, err: 'key' };
    var cid3 = clean_(p.cid, 40), lk2 = LockService.getScriptLock(); lk2.waitLock(10000);
    try {
      var sh = sheet_(), rs = rows_().filter(function (m) { return m.c === cid3; });
      for (var i = rs.length - 1; i >= 0; i--) sh.deleteRow(rs[i].row);
      return { ok: true, n: rs.length };
    } finally { lk2.releaseLock(); }
  }
  return { ok: false, err: 'action' };
}
