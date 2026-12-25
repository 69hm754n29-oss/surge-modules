'use strict';
// Run: node bilibili/test_airborne.js. Offline: SponsorBlock 查询全部 mock。
// 验证空降助手已合并进 bilibili.protobuf.response.js：PlayViewUnite 先跑增强、
// 再注入 sponsor 片段；关闭/无片段/查询失败时响应与纯增强结果逐字节一致。
const fs = require('node:fs'), vm = require('node:vm'), zlib = require('node:zlib');
const assert = require('node:assert/strict');
const moduleText = fs.readFileSync(__dirname + '/bilibili.sgmodule', 'utf8');
const protobuf = new vm.Script(fs.readFileSync(__dirname + '/bilibili.protobuf.response.js', 'utf8'));
const cat = (...pieces) => Buffer.concat(pieces);
const vi = x => { const a = []; for (; x >= 128; x = Math.floor(x / 128)) a.push(128 + x % 128); return Buffer.from([...a, x]); };
const num = (k, v) => cat(vi(k * 8), vi(v));
const block = (k, v) => cat(vi(k * 8 + 2), vi(v.length), Buffer.from(v));
const parse = (data, k) => {
  const out = []; let i = 0;
  function read() { let b, v = 0, p = 1; do { assert.ok(i < data.length); b = data[i++]; v += (b % 128) * p; p *= 128; } while (b & 128); return v; }
  while (i < data.length) {
    const n = read(), tag = Math.floor(n / 8), wt = n % 8; let val;
    if (wt === 0) val = read();
    else { const len = wt === 2 ? read() : wt === 1 ? 8 : wt === 5 ? 4 : -1; assert.ok(len >= 0 && i + len <= data.length); val = data.subarray(i, i + len); i += len; }
    if (tag === k) out.push(val);
  }
  return out;
};
const get = (data, ...path) => path.reduce((xs, k) => xs.flatMap(x => parse(x, k)), [data]);

const URL_PLAY = 'https://grpc.biliapi.net/bilibili.app.playerunite.v1.Player/PlayViewUnite';
function argumentFor(overrides) {
  const args = Object.fromEntries(moduleText.match(/^#!arguments=(.*)$/m)[1].split(',')
    .map(x => [x.split(':')[0], x.split(':').slice(1).join(':').replace(/^"|"$/g, '')]));
  Object.assign(args, overrides);
  const lines = moduleText.replace(/\{\{\{(.+?)\}\}\}/g, (_, key) => args[key]).split('\n');
  const hit = lines.filter(l => l.includes('type=http-response,pattern=')
    && new RegExp(l.match(/pattern=([^,]+)/)[1]).test(URL_PLAY));
  assert.equal(hit.length, 1, 'PlayViewUnite 只能有一个脚本匹配（空降不得独立成行）');
  assert.ok(hit[0].startsWith('bilibili.protobuf ='), hit[0].slice(0, 60));
  return hit[0].match(/,argument="(.+)",requires-body/)[1];
}

const AID = 123456, CID = 789012;
const arc = cat(num(1, 1), num(2, AID), num(3, CID)); // videoType=1, aid, cid
const payload = cat(block(1, num(1, 1)), block(5, Buffer.from('oldany')), block(6, arc), num(100, 7));
function frame(data, gzip = false) {
  const body = gzip ? zlib.gzipSync(data) : data;
  const head = Buffer.alloc(5); head[0] = +gzip; head.writeUInt32BE(body.length, 1);
  return new Uint8Array(cat(head, body));
}

async function run(overrides, fetch, gzip = false) {
  const completions = [], errors = [], calls = [], store = {};
  const box = {
    Uint8Array, TextEncoder, TextDecoder, URL, URLSearchParams, setTimeout, clearTimeout,
    $environment: { 'surge-version': '5.17.0' }, $argument: argumentFor(overrides),
    $persistentStore: { read: k => store[k], write: (v, k) => { store[k] = v; return true; } },
    $httpClient: {
      get: (o, cb) => {
        calls.push(o);
        const r = fetch ? fetch(o.url) : null;
        if (r instanceof Error) cb(r);
        else cb(null, { status: r && r.status !== undefined ? r.status : 200 }, typeof r === 'string' ? r : JSON.stringify(r ?? []));
      },
    },
    $request: { method: 'POST', url: URL_PLAY, headers: {} },
    $response: { body: frame(payload, gzip), headers: { 'content-length': '999' }, status: 200 },
    $utils: { ungzip: v => new Uint8Array(zlib.gunzipSync(v)) },
    console: { log: (...v) => { if (v[0] === '[ERROR]') errors.push(v[1]); } },
    $done: x => completions.push(x),
  };
  protobuf.runInNewContext(box, { timeout: 5000 });
  for (let i = 0; i < 200 && !completions.length; i++) await new Promise(r => setImmediate(r));
  assert.deepEqual(errors, []);
  assert.equal(completions.length, 1, 'one $done only');
  const out = Buffer.from(completions[0].body);
  assert.equal(out[0], 0); assert.equal(out.readUInt32BE(1), out.length - 5);
  return { payload: out.subarray(5), calls, headers: completions[0].headers || {}, store };
}

const sponsor = JSON.stringify([{ actionType: 'skip', segment: [10.2, 39.6] }, { actionType: 'intro', segment: [0, 5] }]);

async function test() {
  assert.ok(moduleText.includes('空降助手:"1"') && moduleText.includes('空降助手域名:"bsb.prts.cc"'));
  assert.ok(!/^OPED/m.test(moduleText), '模块里不得再有独立空降脚本行');

  // 基线：空降关闭 = 纯增强结果，且不发任何查询。
  const baseline = await run({ '空降助手': '0' }, () => { throw Error('must not fetch'); });
  assert.equal(baseline.calls.length, 0);
  assert.deepEqual(get(baseline.payload, 6, 1), [1], '关闭时 videoType 不变');
  assert.deepEqual(get(baseline.payload, 5).map(String), ['oldany']);

  // 开启 + 有 sponsor 片段：field 5 换成含 clip 的 AnyModel，videoType 1->2。
  const hit = await run({}, url => url.includes('bsb.prts.cc') ? sponsor : []);
  assert.equal(hit.calls.length, 2, '主/备域名都查');
  assert.ok(hit.calls.every(c => c.url.includes('/api/skipSegments?videoID=BV') && c.url.includes('&cid=' + CID) && c.policy === 'DIRECT'));
  const any = get(hit.payload, 5);
  assert.equal(any.length, 1);
  assert.deepEqual(get(any[0], 1).map(String), ['type.googleapis.com/bilibili.app.playerunite.pgcanymodel.PGCAnyModel']);
  const clips = get(any[0], 2, 3, 6);
  assert.equal(clips.length, 1, '只注入 skip 片段');
  assert.deepEqual(get(clips[0], 2), [10]); assert.deepEqual(get(clips[0], 3), [40]); assert.deepEqual(get(clips[0], 4), [1]);
  assert.deepEqual(get(any[0], 2, 3, 18, 5, 1), [33626], '季编号');
  assert.deepEqual(get(hit.payload, 6, 1), [2], 'videoType 改为 2');
  assert.deepEqual(get(hit.payload, 6, 2), [AID]); assert.deepEqual(get(hit.payload, 6, 3), [CID]);
  assert.deepEqual(get(hit.payload, 100), [7], '未知字段保留');
  assert.deepEqual(get(hit.payload, 1, 1), get(baseline.payload, 1, 1), '增强处理结果保留');
  assert.ok(!('content-length' in hit.headers), '注入后删除 content-length');

  // gzip 输入同样注入。
  const gz = await run({}, url => url.includes('bsb.prts.cc') ? sponsor : [], true);
  assert.deepEqual(gz.payload, hit.payload);

  // 无片段 / 查询失败 / 非 200：与基线逐字节一致。
  for (const fetch of [() => [], () => new Error('down'), () => ({ status: 404 })]) {
    const r = await run({}, fetch);
    assert.deepEqual(r.payload, baseline.payload);
  }
  // 片段太短（<5 秒）被合并过滤后不注入。
  const short = await run({}, () => JSON.stringify([{ actionType: 'skip', segment: [10, 12] }]));
  assert.deepEqual(short.payload, baseline.payload);

  console.log('PASS airborne: merged into bilibili.protobuf, sponsor injected after enhancement, disabled/no-segment/error byte-identical to baseline, gzip ok.');
}
test().catch(err => { console.error(err); process.exitCode = 1; });
