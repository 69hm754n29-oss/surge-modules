'use strict';
// Run: node bilibili/test_play_trial.js。离线验证 bili-play-trial.js：
// PlayViewUniteReq 的 vod(field 1) 加 field 11=1，其它字段逐字节保留；
// 关闭开关、非 PlayViewUnite、body 缺失/形状不对时原样 $done({})。
const fs = require('node:fs'), vm = require('node:vm'), zlib = require('node:zlib');
const assert = require('node:assert/strict');
const src = fs.readFileSync(__dirname + '/bili-play-trial.js', 'utf8');
const moduleText = fs.readFileSync(__dirname + '/bilibili.sgmodule', 'utf8');
const URL_PLAY = 'https://grpc.biliapi.net/bilibili.app.playerunite.v1.Player/PlayViewUnite';

const vi = x => { const a = []; for (; x >= 128; x = Math.floor(x / 128)) a.push(128 + x % 128); return Buffer.from([...a, x]); };
const num = (k, v) => Buffer.concat([vi(k * 8), vi(v)]);
const block = (k, v) => Buffer.concat([vi(k * 8 + 2), vi(v.length), Buffer.from(v)]);
const parse = (data, k) => {
  const out = []; let i = 0;
  function read() { let b, v = 0, p = 1; do { b = data[i++]; v += (b % 128) * p; p *= 128; } while (b & 128); return v; }
  while (i < data.length) {
    const n = read(), tag = Math.floor(n / 8), wt = n % 8; let val;
    if (wt === 0) val = read();
    else if (wt === 2) { const len = read(); val = data.subarray(i, i + len); i += len; }
    else assert.fail('wire ' + wt);
    if (tag === k) out.push(val);
  }
  return out;
};
const get = (data, ...path) => path.reduce((xs, k) => xs.flatMap(x => parse(x, k)), [data]);
function frame(data, gzip = false) {
  const body = gzip ? zlib.gzipSync(data) : data;
  const head = Buffer.alloc(5); head[0] = +gzip; head.writeUInt32BE(body.length, 1);
  return new Uint8Array(Buffer.concat([head, body]));
}
function run(body, arg = '画质试用=1', url = URL_PLAY, headers = {}) {
  let out = null, done = 0;
  const box = {
    Uint8Array, DataView, URL, TextDecoder, TextEncoder, $argument: arg,
    $request: { url, method: 'POST', headers, body },
    $utils: { ungzip: v => new Uint8Array(zlib.gunzipSync(Buffer.from(v))) },
    console, $done: x => { out = x; done++; },
  };
  vm.runInNewContext(src, box, { timeout: 5000 });
  assert.equal(done, 1, 'one $done only');
  return out;
}
const vod = Buffer.concat([num(1, 123456), num(2, 789012), num(3, 80), num(5, 84948), num(8, 1), num(10, 1), num(13, 2), num(14, 2)]);
const payload = Buffer.concat([block(1, vod), block(2, Buffer.from('united.player-video-detail.0.0')), block(4, Buffer.concat([block(1, Buffer.from('is_preview')), block(2, Buffer.from('0'))])), block(6, Buffer.from('hexdata'))]);

// 1) 正常：vod 里插入 field 11=1，其余字段原样保留。
{
  const out = run(frame(payload));
  assert.ok(out && out.body, 'must return body');
  const b = Buffer.from(out.body);
  assert.equal(b[0], 0); assert.equal(b.readUInt32BE(1), b.length - 5);
  const top = b.subarray(5);
  assert.deepEqual(get(top, 11, 1).length, 0, '只改 vod 里的 11，不碰顶层');
  const v = get(top, 1)[0];
  assert.deepEqual(get(v, 11).map(Number), [1], 'vod field 11=1');
  assert.deepEqual(get(v, 3).map(Number), [80], 'qn 不变');
  assert.deepEqual(get(v, 2).map(Number), [789012], 'cid 不变');
  assert.deepEqual(get(top, 2).map(String), ['united.player-video-detail.0.0'], '其它顶层字段原样');
  assert.deepEqual(get(top, 4, 1).map(String), ['is_preview'], 'extra kv 原样');
  assert.deepEqual(get(top, 6).map(String), ['hexdata'], 'field 6 hex 串原样');
}

// 2) 已有 field 11：不重复、改成 1。
{
  const v2 = Buffer.concat([vod, num(11, 0), num(15, 9)]);
  const out = run(frame(Buffer.concat([block(1, v2), num(100, 5)])));
  const b = Buffer.from(out.body).subarray(5);
  assert.deepEqual(get(b, 1, 11).map(Number), [1]);
  assert.deepEqual(get(b, 1, 15).map(Number), [9], 'field 15 保留');
  assert.deepEqual(get(b, 100).map(Number), [5]);
}

// 3) gzip 帧：解压后改写，输出未压缩帧。
{
  const out = run(frame(payload, true));
  const b = Buffer.from(out.body).subarray(5);
  assert.equal(Buffer.from(out.body)[0], 0, '输出未压缩帧');
  assert.deepEqual(get(b, 1, 11).map(Number), [1]);
}

// 4) 开关关闭：原样 $done({})。
{
  const out = run(frame(payload), '画质试用=0');
  assert.deepEqual(Object.keys(out).length, 0, 'pass through');
}

// 5) 非 PlayViewUnite / 无 body / 形状不对：原样 $done({})。
{
  assert.deepEqual(Object.keys(run(frame(payload), '画质试用=1', 'https://grpc.biliapi.net/bilibili.app.viewunite.v1.View/View')).length, 0);
  assert.deepEqual(Object.keys(run(undefined)).length, 0);
  assert.deepEqual(Object.keys(run(new Uint8Array([1, 2, 3]))).length, 0);
  const bad = frame(payload); bad[1] ^= 0xff;
  assert.deepEqual(Object.keys(run(bad)).length, 0);
}

// 6) 模块里 http-request 匹配 PlayViewUnite 的只有 bili-play-trial 一行。
{
  const args = Object.fromEntries(moduleText.match(/^#!arguments=(.*)$/m)[1].split(',')
    .map(x => [x.split(':')[0], x.split(':').slice(1).join(':').replace(/^"|"$/g, '')]));
  assert.ok('画质试用' in args && args['画质试用'] === '1', '默认开启画质试用');
  const lines = moduleText.replace(/\{\{\{(.+?)\}\}\}/g, (_, key) => args[key]).split('\n');
  const req = lines.filter(l => l.includes('type=http-request,pattern=') && new RegExp(l.match(/pattern=([^,]+)/)[1]).test(URL_PLAY));
  assert.equal(req.length, 1, 'PlayViewUnite 只能有一个 http-request 脚本');
  assert.ok(req[0].startsWith('bili-play-trial ='), req[0].slice(0, 60));
  assert.ok(req[0].includes('binary-body-mode=1') && req[0].includes('requires-body=1'));
}
// 7) x-bili-network-bin field1=2（蜂窝）改成 1（WiFi），其它头原样；本来就是 1 或没有该头时不出 headers。
{
  const bin = Buffer.concat([num(1, 2), block(3, Buffer.from('unicom')), block(5, Buffer.from([0x10, 0xac, 0x4d, 0x18]))]).toString('base64');
  const out = run(frame(payload), '画质试用=1', URL_PLAY, { 'x-bili-network-bin': bin, 'user-agent': 'grpc-c++/1.66.2 bili-universal/92500100' });
  assert.ok(out.headers && out.headers['x-bili-network-bin'], 'headers returned');
  const hb = Buffer.from(out.headers['x-bili-network-bin'], 'base64');
  assert.deepEqual([...hb.slice(0, 2)], [8, 1], 'field1 2->1');
  assert.equal(out.headers['user-agent'], 'grpc-c++/1.66.2 bili-universal/92500100', 'other headers preserved');
  assert.equal(get(hb, 3)[0].toString(), 'unicom', 'other header fields kept');
  // already wifi -> no headers returned
  const wifi = Buffer.concat([num(1, 1), block(3, Buffer.from('unicom'))]).toString('base64');
  const out2 = run(frame(payload), '画质试用=1', URL_PLAY, { 'x-bili-network-bin': wifi });
  assert.equal(out2.headers, undefined, 'wifi header untouched');
  // no header -> no headers
  const out3 = run(frame(payload));
  assert.equal(out3.headers, undefined);
}
console.log('PASS play-trial: vod field 11=1 inserted, network-bin 2->1, other fields/headers preserved, gzip frame decoded, off/non-playview/bad body untouched.');
