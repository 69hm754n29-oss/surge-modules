// B站会员画质试用：PlayViewUnite 请求侧改写
// 1) 把 PlayViewUniteReq.vod（VideoVod，field 1）的 field 11 置 1：
//    服务端据此在响应 stream_list 里给会员档（4K / 1080P60 等）下发带地址的试看流，
//    同时 vod_info.quality 会回显请求的 qn（之前是 80，视频切了也显示 1080P）。
// 2) 把请求头 x-bili-network-bin 的 field 1 从 2（蜂窝）改成 1（WiFi）：
//    实测（2026-12-26）服务端只在 WiFi 下给会员画质试用；走 5G 时即使带 field 11=1，
//    响应也只有空壳档位、没有试看地址和 QnTrialInfo。
// 其余字段/请求头逐字节保留；非 PlayViewUnite / 无 body 原样放行。
(function () {
  let enabled = true;
  try {
    const a = typeof $argument === 'string' ? $argument
      : ($argument && typeof $argument === 'object'
        ? Object.keys($argument).map(k => k + '=' + $argument[k]).join('&') : '');
    const m = /(?:^|&)(?:enabled|画质试用)=([^&]*)/.exec(a);
    if (m) enabled = !/^(0|false|off|no)$/i.test(decodeURIComponent(m[1]));
  } catch (_) {}
  if (!enabled) return $done({});

  const url = ($request && $request.url) || '';
  if (!/\/bilibili\.app\.playerunite\.v1\.Player\/PlayViewUnite(?:\?|$)/.test(url)) return $done({});

  let raw = null;
  try { raw = typeof $request.body !== 'undefined' ? $request.body : $request.bodyBytes; } catch (_) {}
  if (raw === null || typeof raw === 'undefined') return $done({});
  if (typeof raw === 'string') {
    const u8 = new Uint8Array(raw.length);
    for (let k = 0; k < raw.length; k++) u8[k] = raw.charCodeAt(k) & 0xff;
    raw = u8;
  }
  if (!raw || typeof raw.length !== 'number' || raw.length < 6) return $done({});

  function readVarint(a, p) {
    let v = 0, shift = 0;
    for (let i = 0; i < 10 && p < a.length; i++, shift += 7) {
      const x = a[p++];
      v += (x & 127) * Math.pow(2, shift);
      if (!(x & 128)) return { value: v, end: p };
    }
    throw Error('varint');
  }
  function encVarint(n) {
    const out = [];
    do { const b = n & 127; n = Math.floor(n / 128); out.push(b | (n ? 128 : 0)); } while (n);
    return out;
  }
  function parseFields(a) {
    const out = [];
    let i = 0;
    while (i < a.length) {
      const start = i;
      const tag = readVarint(a, i);
      const no = Math.floor(tag.value / 8), wt = tag.value & 7;
      const i1 = tag.end;
      if (wt === 0) { const v = readVarint(a, i1); out.push({ no, wt: 0, start, end: v.end }); i = v.end; }
      else if (wt === 1) { i = i1 + 8; out.push({ no, wt: 1, start, end: i }); }
      else if (wt === 2) {
        const ln = readVarint(a, i1);
        const vs = ln.end, ve = vs + ln.value;
        if (ve > a.length) throw Error('len');
        out.push({ no, wt: 2, start, end: ve, valueStart: vs, valueEnd: ve });
        i = ve;
      } else if (wt === 5) { i = i1 + 4; out.push({ no, wt: 5, start, end: i }); }
      else throw Error('wt ' + wt);
    }
    return out;
  }
  // 纯 JS base64（不依赖 atob/btoa，jsc/webview 都能用）
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  function b64decode(s) {
    s = String(s).replace(/[^A-Za-z0-9+/=]/g, '');
    const out = [];
    let buf = 0, bits = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s.charAt(i);
      if (c === '=') break;
      const v = B64.indexOf(c);
      if (v < 0) continue;
      buf = (buf << 6) | v; bits += 6;
      if (bits >= 8) { bits -= 8; out.push((buf >> bits) & 0xff); }
    }
    return new Uint8Array(out);
  }
  function b64encode(u8) {
    let out = '';
    for (let i = 0; i < u8.length; i += 3) {
      const a = u8[i], b = i + 1 < u8.length ? u8[i + 1] : 0, c = i + 2 < u8.length ? u8[i + 2] : 0;
      out += B64.charAt(a >> 2) + B64.charAt(((a & 3) << 4) | (b >> 4));
      out += i + 1 < u8.length ? B64.charAt(((b & 15) << 2) | (c >> 6)) : '=';
      out += i + 2 < u8.length ? B64.charAt(c & 63) : '=';
    }
    return out;
  }
  // 把 x-bili-network-bin 的 field 1（varint，1=WiFi / 2=蜂窝）置 1；改不了就原样返回 null。
  function patchNetworkHeader(value) {
    try {
      const bin = b64decode(value);
      if (!bin.length) return null;
      const fs = parseFields(bin);
      const f1 = fs.filter(f => f.no === 1 && f.wt === 0);
      if (!f1.length) return null;
      const valStart = readVarint(bin, f1[0].start).end;
      const cur = readVarint(bin, valStart).value;
      if (cur !== 2) return null;
      // 通常 1 字节 varint，直接改值字节；长度变化时重编码。
      const nv = varintField(1, 1);
      const parts = [];
      for (let i = 0; i < fs.length; i++) {
        const f = fs[i];
        parts.push(f.no === 1 && f.wt === 0 ? nv : bin.subarray(f.start, f.end));
      }
      return b64encode(concat(parts));
    } catch (_) { return null; }
  }
  // 在 $request.headers 里找 x-bili-network-bin（大小写不敏感），返回改好的 headers 副本或 null。
  function patchHeaders(headers) {
    if (!headers || typeof headers !== 'object') return null;
    const keys = Object.keys(headers);
    for (let i = 0; i < keys.length; i++) {
      if (keys[i].toLowerCase() !== 'x-bili-network-bin') continue;
      const nv = patchNetworkHeader(headers[keys[i]]);
      if (!nv) return null;
      const copy = {};
      for (let j = 0; j < keys.length; j++) copy[keys[j]] = headers[keys[j]];
      copy[keys[i]] = nv;
      return copy;
    }
    return null;
  }
  function concat(list) {
    let len = 0;
    for (let i = 0; i < list.length; i++) len += list[i].length;
    const out = new Uint8Array(len);
    let p = 0;
    for (let j = 0; j < list.length; j++) { out.set(list[j], p); p += list[j].length; }
    return out;
  }
  function wire(no, bytes) {
    return concat([new Uint8Array(encVarint(no * 8 + 2)), new Uint8Array(encVarint(bytes.length)), bytes]);
  }
  function varintField(no, n) {
    return concat([new Uint8Array(encVarint(no * 8)), new Uint8Array(encVarint(n))]);
  }
  // VideoVod（PlayViewUniteReq field 1）：把 field 11 置 1，其它字段原样。
  function patchVod(vod) {
    const fs = parseFields(vod);
    const parts = [];
    let seen = false;
    for (let i = 0; i < fs.length; i++) {
      const f = fs[i];
      if (f.no === 11) { if (!seen) { parts.push(varintField(11, 1)); seen = true; } continue; }
      parts.push(vod.subarray(f.start, f.end));
    }
    if (!seen) parts.push(varintField(11, 1));
    return concat(parts);
  }
  try {
    // gRPC 帧：1 字节压缩标志 + 4 字节长度 + payload。多帧或形状不对原样放行。
    const compressed = raw[0];
    if (compressed > 1) return $done({});
    const declared = (raw[1] * 16777216) + (raw[2] * 65536) + (raw[3] * 256) + raw[4];
    if (declared !== raw.length - 5) return $done({});
    let payload = raw.subarray(5);
    let dropGzip = false;
    if (compressed === 1) {
      // 没有 gzip 压缩接口：解压后以未压缩帧（flag=0）回传，并去掉 grpc-encoding 头。
      if (typeof $utils === 'undefined' || !$utils || !$utils.ungzip) return $done({});
      payload = $utils.ungzip(payload);
      dropGzip = true;
    }
    if (!payload || payload.length < 4) return $done({});
    const top = parseFields(payload);
    const out = [];
    let hit = false;
    for (let i = 0; i < top.length; i++) {
      const f = top[i];
      if (f.no === 1 && f.wt === 2) {
        out.push(wire(1, patchVod(payload.subarray(f.valueStart, f.valueEnd))));
        hit = true;
      } else {
        out.push(payload.subarray(f.start, f.end));
      }
    }
    if (!hit) return $done({});
    const newPayload = concat(out);
    const frame = new Uint8Array(5 + newPayload.length);
    frame[0] = 0;
    new DataView(frame.buffer).setUint32(1, newPayload.length, false);
    frame.set(newPayload, 5);
    const result = { body: frame };
    try {
      const hdrs = ($request && $request.headers) || null;
      const patched = patchHeaders(hdrs);
      if (patched) { result.headers = patched; console.log('[bili-play-trial] network-bin field1 2->1 (WiFi)'); }
    } catch (_) {}
    $done(result);
  } catch (_) {
    $done({});
  }
})();
