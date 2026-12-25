// 已合并：空降逻辑现位于 bilibili/bilibili.protobuf.response.js（biliAirborneFrame），
// 随「哔哩哔哩 · 增强 + 皮肤」模块分发。本文件保留作参考，不再被任何模块引用，
// 请勿单独启用——Surge 同一 URL 只执行第一个匹配脚本，会与增强脚本互相挡住。
// V7. Standalone SponsorBlock data -> PGC clipInfoArray for ordinary Bilibili videos.
// Does not inject danmaku, does not touch Chronos, does not alter playback start position.
(function () {
  'use strict';
  const targetRe = /^https:\/\/(?:grpc\.biliapi\.net|app\.bilibili\.com)(?::443)?\/bilibili\.app\.playerunite\.v1\.Player\/PlayViewUnite(?:\?.*)?$/;
  let ARG = {};
  try { if (typeof $argument !== 'undefined') ARG = typeof $argument === 'string' ? (JSON.parse($argument) || {}) : $argument; } catch (_) { if (typeof $argument === 'string') $argument.split('&').forEach(kv => { const p = kv.split('='); if (p.length === 2) ARG[decodeURIComponent(p[0])] = decodeURIComponent(p[1]); }); }
  const sw = ARG && (ARG.enabled !== undefined ? ARG.enabled : ARG.bsbEnabled);
  if (sw === false || /^(0|false|off|no)$/i.test(String(sw === undefined ? '' : sw))) { $done({}); return; }
  const cleanHost = v => String(v || '').trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '').trim();
  const bsbHost = cleanHost(ARG && ARG.bsbHost) || 'bsb.prts.cc';
  const bsbBackupHost = cleanHost(ARG && ARG.bsbBackupHost) || 'bsb-mesh01.mumudada.xyz';
  const bsbHosts = [bsbHost, ...bsbBackupHost.split(',')].map(cleanHost).filter((h, i, a) => h && a.indexOf(h) === i);
  const bsbPolicy = ARG && ARG.bsbPolicy ? String(ARG.bsbPolicy) : 'DIRECT';
  const seasonId = Number(ARG && ARG.seasonId) || 33626;
  let state = 'skip', target = false, zip = 0, response = {};

  function readVarint(a, p) {
    let v = 0, shift = 0;
    for (let i = 0; i < 10 && p < a.length; i++, shift += 7) {
      const x = a[p++]; v += (x & 127) * Math.pow(2, shift);
      if (!(x & 128)) return { value: v, end: p };
    }
    throw Error('bad varint');
  }
  function fields(a) {
    const out = []; let p = 0;
    while (p < a.length) {
      const st = p, tag = readVarint(a, p); p = tag.end;
      const no = Math.floor(tag.value / 8), wt = tag.value % 8;
      if (!Number.isSafeInteger(tag.value) || no > 536870911 || !no) throw Error('bad tag');
      if (wt === 0) p = readVarint(a, p).end;
      else if (wt === 1) p += 8;
      else if (wt === 2) { const n = readVarint(a, p); if (n.value > a.length - n.end) throw Error('size'); p = n.end + n.value; }
      else if (wt === 5) p += 4;
      else throw Error('unsupported wire type');
      if (p > a.length) throw Error('truncated field');
      out.push({ no, wt, start: st, end: p, valueStart: wt === 2 ? readVarint(a, tag.end).end : tag.end, valueEnd: p });
    }
    return out;
  }
  function encVarint(n) { const a = []; do { let x = n & 127; n = Math.floor(n / 128); a.push(x | (n ? 128 : 0)); } while (n); return a; }
  function wire(no, bytes) { return [...encVarint(no * 8 + 2), ...encVarint(bytes.length), ...bytes]; }
  function varintField(no, n) { return [...encVarint(no * 8), ...encVarint(n)]; }
  function lt(n) {
    let e = 23442827791579n, t = 1n << 51n, i = 58n;
    const r = 'FcwAPNKTMug3GV5Lj7EJnHpWsx4tb8haYeviqBz6rkCy12mUSDQX9RdoZf';
    const o = ['B', 'V', '1', '0', '0', '0', '0', '0', '0', '0', '0', '0'];
    let l = o.length - 1, a = (t | BigInt(n)) ^ e;
    for (; a > 0n;) { o[l] = r[Number(a % i)]; a /= i; l -= 1; }
    [o[3], o[9]] = [o[9], o[3]];
    [o[4], o[7]] = [o[7], o[4]];
    return o.join('');
  }
  function mergeSegments(list) {
    const segs = list.slice().sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const s of segs) {
      if (merged.length && s[0] <= merged[merged.length - 1][1]) merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], s[1]);
      else merged.push([s[0], s[1]]);
    }
    return merged.filter(s => s[1] - s[0] >= 5);
  }
  function bsbSegments(text) {
    let d; try { d = JSON.parse(text); } catch (_) { return []; }
    if (!Array.isArray(d) || !d.length) return [];
    const segs = [];
    for (const x of d) {
      if (!x || x.actionType !== 'skip' || !Array.isArray(x.segment) || x.segment.length !== 2) continue;
      const a = Number(x.segment[0]), b = Number(x.segment[1]);
      if (!Number.isFinite(a) || !Number.isFinite(b) || b <= a) continue;
      segs.push([Math.floor(a), Math.ceil(b)]);
    }
    return mergeSegments(segs);
  }
  function buildAny(segments) {
    const typeUrl = 'type.googleapis.com/bilibili.app.playerunite.pgcanymodel.PGCAnyModel';
    const clips = [];
    // Keep the verified E5 single-clip shape when one segment; append more f6 entries for additional sponsor segments.
    for (const [a, b] of segments) {
      // f6: start, end, clipType=1 (native leader/trailer timed skip). Omit toastText to suppress the pre-skip toast.
      const clip = [...varintField(2, a), ...varintField(3, b), ...varintField(4, 1)];
      clips.push(...wire(6, clip));
    }
    const season = [...varintField(1, seasonId)];
    const business = [...clips, ...wire(18, wire(5, season))];
    const value = [...wire(3, business), ...wire(5, [])];
    return Uint8Array.from([...wire(1, Array.from(typeUrl, c => c.charCodeAt(0))), ...wire(2, value)]);
  }
  function rewrite(req, rsp, segments) {
    if (!req || req.method !== 'POST' || !targetRe.test(req.url)) return 'route';
    if (!rsp || Number(rsp.status) !== 200) return 'status';
    const b = rsp.body;
    if (!(b instanceof Uint8Array)) return 'not-binary';
    if (b.length < 6 || b[0] > 1 || new DataView(b.buffer, b.byteOffset, 5).getUint32(1, false) !== b.length - 5) return 'frame';
    zip = b[0];
    const src = zip ? $utils.ungzip(b.subarray(5)) : b.subarray(5);
    if (!(src instanceof Uint8Array) || src.length > 4194304) return 'payload';
    const top = fields(src);
    const selected = top.filter(x => x.no === 5 || x.no === 6);
    if (selected.length !== 2 || selected[0].no === selected[1].no || selected.some(x => x.wt !== 2)) return 'shape';
    const a = selected.find(x => x.no === 6), arc = src.subarray(a.valueStart, a.end), af = fields(arc);
    function id(no) { const f = af.filter(x => x.no === no); return f.length === 1 && f[0].wt === 0 ? readVarint(arc, f[0].valueStart).value : -1; }
    const aid = id(2), cid = id(3);
    if (!aid || !cid) return 'ids';
    target = true;
    if (id(1) !== 1) return 'not-type1';
    if (!segments || !segments.length) return 'no-sponsor-segments';
    const any = buildAny(segments);
    const newArc = arc.slice();
    const v = af.filter(x => x.no === 1 && x.wt === 0);
    if (v.length !== 1 || arc[v[0].valueStart] !== 1) return 'videoType-shape';
    newArc[v[0].valueStart] = 2;
    const encLen = n => { const a = []; do { let x = n & 127; n = Math.floor(n / 128); a.push(x | (n ? 128 : 0)); } while (n); return a; };
    const newArcField = Uint8Array.from([0x32, ...encLen(newArc.length), ...newArc]);
    const newAnyField = Uint8Array.from([0x2a, ...encLen(any.length), ...any]);
    const parts = []; let last = 0;
    for (const x of top) { if (x.no === 6 || x.no === 5) { parts.push(src.slice(last, x.start)); parts.push(x.no === 6 ? newArcField : newAnyField); last = x.end; } }
    parts.push(src.slice(last));
    const outLen = parts.reduce((n, x) => n + x.length, 0);
    const outBody = new Uint8Array(outLen); let at = 0;
    for (const x of parts) { outBody.set(x, at); at += x.length; }
    const frame = new Uint8Array(outBody.length + 5); frame[0] = 0;
    new DataView(frame.buffer).setUint32(1, outBody.length, false); frame.set(outBody, 5);
    const headers = Object.assign({}, rsp.headers);
    for (const key of Object.keys(headers)) if (/^content-length$/i.test(key)) delete headers[key];
    response = { headers, body: frame };
    return 'HIT ' + aid + ' ' + cid + ' segments=' + segments.length + ' ' + src.length + '->' + (frame.length - 5);
  }
  try {
    if ($request && $request.method === 'POST' && targetRe.test($request.url) && $response && Number($response.status) === 200) {
      // Extract AID/CID before the async SponsorBlock query.
      const b = $response.body;
      if (b instanceof Uint8Array && b.length >= 6 && b[0] <= 1 && new DataView(b.buffer, b.byteOffset, 5).getUint32(1, false) === b.length - 5) {
        zip = b[0];
        const src0 = zip ? $utils.ungzip(b.subarray(5)) : b.subarray(5);
        const top0 = fields(src0), f6 = top0.filter(x => x.no === 6 && x.wt === 2);
        if (f6.length === 1) {
          const arc0 = src0.subarray(f6[0].valueStart, f6[0].end), af0 = fields(arc0);
          const get = no => { const q = af0.filter(x => x.no === no); return q.length === 1 && q[0].wt === 0 ? readVarint(arc0, q[0].valueStart).value : 0; };
          const aid = get(2), cid = get(3);
          if (aid && cid) {
            const bv = lt(aid);
            let pending = bsbHosts.length, finished = false, collected = [];
            const finish = () => {
              if (finished) return;
              finished = true;
              const segs = mergeSegments(collected);
              try { state = rewrite($request, $response, segs); } catch (e) { state = 'decode-error'; response = {}; }
              try { const note = '[OPED-V7] ' + state + ' gzip=' + zip + ' hosts=' + bsbHosts.join(','); console.log(note); if (target || state !== 'other') $persistentStore.write(Date.now() + ' ' + note, 'OPED.V7.' + (target ? 'target' : 'error')); } catch (_) {}
              $done(response);
            };
            bsbHosts.forEach(host => {
              const url = 'https://' + host + '/api/skipSegments?videoID=' + encodeURIComponent(bv) + '&cid=' + encodeURIComponent(String(cid)) + '&category=sponsor';
              $httpClient.get({ url, headers: { 'accept-encoding': 'gzip, deflate, br', origin: 'https://github.com/kokoryh/Sparkle/blob/master/release/surge/module/bilibili.sgmodule', 'x-ext-version': '1.0.0' }, timeout: 3, policy: bsbPolicy }, function (err, resp, data) {
                if (!err && resp && Number(resp.status) === 200 && typeof data === 'string' && data) {
                  try { collected = collected.concat(bsbSegments(data)); } catch (_) {}
                }
                pending -= 1;
                if (pending <= 0) finish();
              });
            });
            return;
          }
        }
      }
    }
    // Not target or couldn't prepare query: let original response pass unchanged.
    try { const note = '[OPED-V7] ' + state; if (target) console.log(note); } catch (_) {}
    $done({});
  } catch (e) {
    try { $persistentStore.write(Date.now() + ' [OPED-V7] decode-error ' + String(e), 'OPED.V7.error'); } catch (_) {}
    $done({});
  }
})();
