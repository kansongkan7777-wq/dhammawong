/* Runs the MP3 encoder off the page's main thread so the app stays responsive. */
importScripts('lame.min.js');
let enc = null;
onmessage = e => {
 const d = e.data;
 try {
  if (d.t === 'init') { enc = new lamejs.Mp3Encoder(1, d.sr, d.kb); postMessage({ t: 'ok' }); return; }
  const r = d.t === 'pcm' ? enc.encodeBuffer(new Int16Array(d.buf)) : enc.flush();
  const u = new Uint8Array(r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength));
  postMessage({ t: 'out', buf: u.buffer }, [u.buffer]);
 } catch (err) { postMessage({ t: 'err', m: String(err && err.message || err) }); }
};
postMessage({ t: 'ready' });
