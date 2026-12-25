'use strict';
// Uses a synthetic SVGA with no embedded artwork. No network access needed.
const fs=require('node:fs'), vm=require('node:vm'), zlib=require('node:zlib'), assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(__dirname+'/bilibili.comment-play.js','utf8'));
const moduleText=fs.readFileSync(__dirname+'/bilibili.sgmodule','utf8');
const pattern=new RegExp(moduleText.match(/^bili-comment-play = .*?pattern=([^,]+)/m)[1]);
const origin='https://i0.hdslb.com/bfs/garb/item/test.bin';
const url=origin+'?bili_comment_play=7';
function run(input,opts={}){
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('no response')),6500);
    script.runInNewContext({Uint8Array,DataView,ReadableStream,CompressionStream,DecompressionStream,
      process:{versions:{node:process.versions.node}},
      $request:{url:opts.url||url,method:opts.method||'GET'},
      $response:{body:input,status:opts.status||200,headers:{'Content-Length':String(input.length),'Content-Type':'application/octet-stream',ETag:'old',...opts.headers}},
      $persistentStore:{read:k=>k==='bili_like_v1'?JSON.stringify({video:opts.selected||origin}):null},
      $done:r=>{clearTimeout(timer);resolve(r)}},{timeout:4000});
  });
}
module.exports={run};
function fixture(){
  const src=Buffer.alloc(84);for(let i=0;i<12;i++){
    src.set([18,5,13],7*i);src.writeFloatLE((i+1)/12,7*i+3);
  }
  return {src,encoded:zlib.deflateSync(Buffer.concat([Buffer.from([10,1,50,18,4,24,20,32,12,34,84]),src]))};
}
async function test(){
  assert.ok(pattern.test(url));assert.ok(pattern.test(origin)); // 无 marker 也观察，脚本内原样返回
  const mirror='https://i1.hdslb.com/bfs/garb/item/test.bin?bili_comment_play=7';
  assert.ok(pattern.test(mirror));assert.ok(pattern.test(mirror.split('?')[0]));
  assert.ok(!pattern.test(mirror.replace('i1.','i2.')));assert.ok(!pattern.test(url.replace('.bin','.png')));
  const {src,encoded}=fixture(); const out=await run(encoded);
  assert.equal(out.headers['Content-Type'],'application/octet-stream');
  assert.ok(!out.headers['Content-Length']&&!out.headers.ETag);
  const decoded=zlib.inflateSync(out.body);
  const expected=Buffer.concat([Buffer.from([10,1,50,18,4,24,20,32,14,34,88,18,0]),src,Buffer.from([18,0])]);
  assert.ok(decoded.equals(expected),'original display frames must be preserved bit for bit');
  const mirrored=await run(encoded,{url:mirror});
  assert.ok(zlib.inflateSync(mirrored.body).equals(expected),'i1 mirror marker URL must get rest frames');
  const whole=await run(encoded,{status:206,headers:{'content-range':`bytes 0-${encoded.length-1}/${encoded.length}`}});
  assert.ok(zlib.inflateSync(whole.body).equals(expected));
  assert.equal(whole.headers['content-range'],`bytes 0-${whole.body.length-1}/${whole.body.length}`);
  for(const options of [{url:origin},{selected:'other'},{status:206},{method:'HEAD'},{headers:{'Content-Range':'bytes 0-1/2'}}]) {
    assert.equal(Object.keys(await run(encoded,options)).length,0);
  }
  for(const input of [Buffer.from('not SVGA'),Buffer.from([120,156,0,5,4,0,0]),zlib.deflateSync(Buffer.from([3,4,99]))])
    assert.equal(Object.keys(await run(input)).length,0);
  console.log('PASS like-v7: unchanged original frames in order, independent resting states, official response fallback.');
}
if(require.main===module)test().catch(err=>{console.error(err);process.exitCode=1;});
