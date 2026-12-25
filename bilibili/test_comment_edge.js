// Node 20+. Only synthetic, empty-image SVGA is used in CI.
'use strict';
const fs=require('node:fs'),zlib=require('node:zlib'),vm=require('node:vm'), assert=require('node:assert/strict');
const source=new vm.Script(fs.readFileSync(__dirname+'/bilibili.comment-edge.js','utf8'));
const mod=fs.readFileSync(__dirname+'/bilibili.sgmodule','utf8');
const pattern=new RegExp(mod.match(/^bili-comment-edge = .*?pattern=([^,]+)/m)[1]);
const asset='https://i0.hdslb.com/bfs/garb/sample.bin';
const local='https://api.bilibili.com/.well-known/bili-comment-fx/v5/1789000000001-sample.bin';
function run(data,url=local,headers={}) {
  return new Promise((resolve,reject)=>{
    const ctx={Uint8Array,DataView,ReadableStream,CompressionStream,DecompressionStream,process:{versions:{node:process.versions.node}},
      $request:{url,method:'GET',headers},
      $persistentStore:{read:k=>{assert.equal(k,'bili_like_v1');return JSON.stringify({id:1789000000001,video:asset});}},
      $httpClient:{get:(opts,cb)=>{try{assert.equal(opts.url,asset);assert.equal(opts.headers,undefined);assert.ok(opts['binary-mode']);cb(null,{status:200},data);}catch(e){reject(e);}}},
      $done:r=>resolve(r.response)};
    source.runInNewContext(ctx,{timeout:4000});
  });
}
function movie() {
  const head=Buffer.from([18,4,24,20,32,12,34,84]);
  const frame=Buffer.from([18,5,13,0,0,128,63]);
  return Buffer.concat([head,...Array(12).fill(frame)]);
}
async function test() {
  assert.ok(pattern.test(local));assert.ok(!pattern.test(asset));
  const raw=movie(), input=zlib.deflateSync(raw);
  const out=await run(input); assert.equal(out.status,200);
  const decoded=zlib.inflateSync(out.body);assert.equal(decoded.length,raw.length);
  const alpha=Array.from({length:12},(_,i)=>decoded.readFloatLE(11+7*i));
  assert.deepEqual(alpha.slice(0,2),[0,0]);assert.deepEqual(alpha.slice(-2),[0,0]);
  assert.ok(alpha[2]>0 && alpha[2]<alpha[3] && alpha[3]<1);
  assert.deepEqual(alpha.slice(4,8),[1,1,1,1]);assert.deepEqual(alpha.slice().reverse(),alpha);
  const part=await run(input,local,{Range:'bytes=1-7'});assert.equal(part.status,206);
  assert.deepEqual(Buffer.from(part.body),Buffer.from(out.body).subarray(1,8));
  assert.equal((await run(input,local.replace('sample','different'))).status,404);
  assert.equal((await run(zlib.deflateSync(Buffer.from([0])))).status,404);
  console.log('PASS like-v5: both edges clear, fade symmetric, middle intact; invalid data, cache and byte ranges verified.');
}
module.exports={run};
if (require.main===module) {
  const watch=setTimeout(()=>{console.error('no edge response');process.exit(1);},10000);
  test().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>clearTimeout(watch));
}
