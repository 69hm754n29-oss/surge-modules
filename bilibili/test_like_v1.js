'use strict';
// Run from any directory: node bilibili/test_like_v1.js. No live account, API calls or media required.
const fs = require('node:fs'), vm = require('node:vm'), zlib = require('node:zlib');
const assert = require('node:assert/strict');
const src = name => fs.readFileSync(__dirname + '/bilibili.' + name, 'utf8');
const moduleText = process.argv.includes('--no-cdn')
  ? src('sgmodule').replace('优化CDN:"bilibili.cdn"','优化CDN:"#"') : src('sgmodule');
const skin = new vm.Script(src('skin.js'));
const protobuf = new vm.Script(src('protobuf.response.js'));
const requestBundle = new vm.Script(src('protobuf.request.js'));
const cat = (...pieces) => Buffer.concat(pieces);
const vi = x => { const a=[]; for(; x>=128;x=Math.floor(x/128)) a.push(128+x%128);return Buffer.from([...a,x]); };
const num = (k,v) => cat(vi(k*8),vi(v));
const block = (k,v) => cat(vi(k*8+2),vi(v.length),Buffer.from(v));
const wrap = (path,v) => path.reduceRight((a,k)=>block(k,a),v);
const parse = (data,k) => {
  const out=[];let i=0;
  function read(){let b,v=0,p=1;do{assert.ok(i<data.length);b=data[i++];v+=(b%128)*p;p*=128;} while(b&128);return v;}
  while(i<data.length){const n=read(),tag=Math.floor(n/8),wt=n%8;let val;
    if(wt===0) val=read(); else { const len=wt===2?read():wt===1?8:wt===5?4:-1;assert.ok(len>=0 && i+len<=data.length);val=data.subarray(i,i+len);i+=len; }
    if(tag===k) out.push(val);
  }return out;
};
const get = (data,...path) => path.reduce((xs,k)=>xs.flatMap(x=>parse(x,k)),[data]);
function argsFor(url, setting, theme, type='http-response') {
  const args=Object.fromEntries(moduleText.match(/^#!arguments=(.*)$/m)[1].split(',').map(x=>[x.split(':')[0],x.split(':').slice(1).join(':').replace(/^"|"$/g,'')]));
  args['自定义装扮']=theme;args['点赞特效']=setting;
  // 模块默认已启用评论收尾（i0.hdslb.com）；无 --comment-play 时显式关闭以覆盖关闭路径。
  assert.equal(args['评论收尾域名'],'i0.hdslb.com','评论收尾域名默认应为 i0.hdslb.com');
  if(!process.argv.includes('--comment-play')) args['评论收尾域名']='off.invalid';
  const lines=moduleText.replace(/\{\{\{(.+?)\}\}\}/g,(_,key)=>args[key]).split('\n');
  const hit=lines.filter(l=>l.includes(`type=${type},pattern=`) && new RegExp(l.match(/pattern=([^,]+)/)[1]).test(url));
  assert.equal(hit.length,1,url);return hit[0].match(/,argument="(.+)"(?:,requires-body|$)/)[1];
}
async function run(script,url,arg,body,store,fetch) {
  const completions=[], errors=[], calls=[];
  const box={Uint8Array, TextEncoder, TextDecoder, URL, URLSearchParams,
    $environment:{'surge-version':'5.17.0'}, $argument:arg,
    $persistentStore:{read:k=>store[k],write:(v,k)=>{store[k]=v;return true;}},
    $httpClient:{get:(o,cb)=>{calls.push(o.url);const data=fetch?fetch(o.url):null; cb(null,{status:200},JSON.stringify(data||{code:0,data:null}));}},
    $request:{method:script===skin?'GET':'POST',url,headers:{}},$response:{body,headers:{},status:200},
    $utils:{ungzip:v=>new Uint8Array(zlib.gunzipSync(v))},console:{log:(...v)=>{if(v[0]==='[ERROR]')errors.push(v[1]);}}, $done:x=>completions.push(x)};
  script.runInNewContext(box,{timeout:5000});
  await new Promise(r=>setImmediate(r));
  assert.deepEqual(errors,[]);assert.equal(completions.length,1,'one $done only');
  return {done:completions[0],calls};
}
async function preload(setting,theme,store,fetch,object=false,other={}) {
  const url='https://app.bilibili.com/x/resource/show/skin?build=92400100';
  let arg=argsFor(url, setting,theme);
  if(object) arg=Object.assign(Object.fromEntries(arg.split('&').map(k=>k.split('='))),other);
  return run(skin,url,arg,'{"code":0,"data":{"keep":123}}',store,fetch);
}
async function reply(route,payload,store,setting='99',theme='0',gzip=false,object=false) {
  const url='https://grpc.biliapi.net/bilibili.'+(route==='reply.v1.Reply/MainList'?'main.community.':'app.')+route;
  const arg=argsFor(url,setting,theme), body=gzip?zlib.gzipSync(payload):payload;
  const head=Buffer.alloc(5);head[0]=+gzip;head.writeUInt32BE(body.length,1);
  const {done,calls}=await run(protobuf,url,object?JSON.parse(arg):arg,new Uint8Array(cat(head,body)),store);
  assert.deepEqual(calls,[],'displaying content may not make extra requests');
  const out=Buffer.from(done.body);assert.equal(out[0],0);assert.equal(out.readUInt32BE(1),out.length-5);return out.subarray(5);
}
const base='https://i0.hdslb.com/bfs/garb/', video=base+'video.bin', dynamic=base+'dyn.bin';
const thumb={part_id:3,item_id:1700000000001,properties:{image_ani:dynamic,image_ani_cut:video}};
const VIEW='viewunite.v1.View/View', REFRESH='viewunite.v1.View/ArcRefresh';
const buttonPath=[5,1,2,2,4,1];
// When 优化评论区加载 is active Surge never runs the response rule for View.
// Exercise the real generated request script, with an in-memory response only.
async function directReply(payload,store,setting='99',theme='0',opts={}) {
  const url='https://grpc.biliapi.net/bilibili.'+(opts.comment?'main.community.reply.v1.Reply/MainList':'app.'+VIEW);
  const arg=JSON.parse(argsFor(url,setting,theme,'http-request'));
  if (opts.legacy) { delete arg.likeEffect; delete arg.likeTheme; }
  const data=opts.gz?zlib.gzipSync(payload):payload;
  const header=Buffer.alloc(5); header[0]=+!!opts.gz; header.writeUInt32BE(data.length,1);
  const completed=[],calls=[],errors=[];
  const sb={URL,TextDecoder,TextEncoder,Uint8Array,URLSearchParams,$environment:{},
    $request:{method:'POST',url,headers:{},body:new Uint8Array(5)},$argument:opts.object?arg:JSON.stringify(arg),
    $persistentStore:{read:k=>store[k]},$utils:{ungzip:x=>new Uint8Array(zlib.gunzipSync(x))},
    $httpClient:{post:(o,cb)=>{calls.push(o.url);cb(null,{status:200,headers:{'content-type':'application/grpc'},trailers:{'grpc-status':'0'}},new Uint8Array(cat(header,data)));}},
    console:{log:(...v)=>{if(String(v[0]).includes('[ERROR]')) errors.push(String(v[0]).slice(0,80));}},
    $done:x=>completed.push(x)};
  requestBundle.runInNewContext(sb,{timeout:5000});
  await new Promise(r=>setImmediate(r));
  assert.deepEqual(errors,[]); assert.equal(completed.length,1); assert.deepEqual(calls,[url]);
  const resp=completed[0].response;
  assert.ok(resp?.body,'request script must finish with a direct reply');
  assert.equal(resp.headers['content-type'],'application/grpc');
  assert.equal(resp.trailers['grpc-status'],'0');
  const out=Buffer.from(resp.body);assert.equal(out[0],0);assert.equal(out.readUInt32BE(1),out.length-5);
  return out.subarray(5);
}
module.exports={preload,reply,directReply,get,VIEW,buttonPath};
async function test(){
  assert.ok(moduleText.includes('点赞特效:""'));
  const store={};
  const fixtures = url => {
    let data=null;
    if(url.includes('basic/v2?act_id=99')) data={lottery_list:[{lottery_id:15}]};
    if(url.includes('home_detail/v2?act_id=99&')) data={collect_list:[
      {redeem_item_type:5,redeem_item_name:'first',redeem_item_id:'20&1700000000001'},
      {redeem_item_type:5,redeem_item_name:'second',redeem_item_id:'21&1700000000002'}]};
    if(url.includes('item_id=21&')) data={part_id:9,item_id:21,properties:{},buy_link:'https://www.bilibili.com/?act_id=99'};
    if(url.includes('item_id=1700000000001&')) data=thumb;
    if(url.includes('item_id=1700000000002&')) data={...thumb,item_id:thumb.item_id+1};
    if(url.includes('item_id=401&')) data={part_id:6,item_id:401,properties:{},suit_items:{thumbup:[thumb]}};
    if(url.includes('home/search?') && url.includes('cat')) data={list:[{part_id:6,item_id:401,name:'cat'}]};
    return {code:0,data};
  };
  const cached=()=>JSON.parse(store.bili_like_v1||'null');
  for(const [key,expected] of [['21',1],['99|second',1],['cat',0],['401',0],['1700000000001',0],['99',0]]) {
    const p=await preload(key,'0',store,fixtures,true);
    assert.equal(cached()?.id,thumb.item_id+expected,key);
    assert.equal(JSON.parse(p.done.body).data.keep,123);
  }
  assert.equal((await preload('99','0',store,fixtures)).calls.length,0,'warm cache');
  const king=cat(block(1,cat(num(3,1),block(6,cat(block(1,'triple'),block(2,'old'),num(95,10))))),
    block(1,num(3,2)),block(1,cat(num(3,1),num(1,1))),block(1,num(3,3)));
  const view=cat(wrap(buttonPath.slice(0,-1),king),num(1002,745),wrap([3],num(2,1)));
  const baseline=await reply(VIEW,view,store,'0');
  const changed=await reply(VIEW,view,store,'99','0',true,true);
  assert.deepEqual(get(changed,...buttonPath,6,2).map(String),[video]);
  const direct=await directReply(view,store,'99','0',{legacy:true,gz:true});
  assert.deepEqual(get(direct,...buttonPath,6,2).map(String),[video],'comment acceleration skipped the animation');
  assert.deepEqual(direct,changed);
  assert.deepEqual(await directReply(view,store,'主题','99',{object:true}),changed);
  for (const key of ['','0','other']) assert.deepEqual(await directReply(view,store,key),baseline);
  assert.deepEqual(await directReply(view,{},'99','0',{legacy:true}),baseline);
  assert.deepEqual(await directReply(view,{bili_like_v1:'broken'}),baseline);
  const comment=num(1002,745);
  assert.deepEqual(await directReply(comment,store,'99','0',{comment:true}),await directReply(comment,store,'0','0',{comment:true}));
  console.log('PASS like-v3: direct View response, previous and current module parameters, disabled/missing/malformed cache, comment untouched.');
  const main='reply.v1.Reply/MainList', mockComment=cat(num(1,55),num(9,217),block(88,'nested'));
  const listing=cat(block(1,num(1,78)),block(2,mockComment),block(12,cat(block(1,'old'),num(87,9))),block(11,'ad'));
  const listResult=await directReply(listing,store,'99','0',{comment:true,gz:true,object:true});
  assert.deepEqual(listResult,await reply(main,listing,store,'主题','99',true));
  const commentURL=process.argv.includes('--comment-play')?'https://i1.hdslb.com/bfs/garb/video.bin?bili_comment_play=7':video;
  assert.ok(!moduleText.includes('bili-comment-edge') && !moduleText.includes('bili-comment-fx/'));
  assert.deepEqual(get(listResult,12,1).map(String),[commentURL]);
  assert.deepEqual(get(listResult,2),[mockComment]);
  assert.deepEqual(get(listResult,12,87),[9]);assert.deepEqual(get(listResult,11),[]);
  assert.deepEqual(get(await reply(main,block(2,mockComment),store),12,1).map(String),[commentURL]);
  assert.deepEqual(get(await directReply(listing,store,'0','0',{comment:true}),12,1).map(String),['old']);
  const action='https://api.bilibili.com/x/v2/reply/action';
  const effectScript=new vm.Script(src('comment-like.js'));
  function click(body,form='action=1',option='99',status=200,object=false,method='POST') {
    const results=[],url=action+'?build=92500100';
    const args=argsFor(url,option,'99');
    const installedV5=Object.assign(JSON.parse(args),{commentEdge:5});
    effectScript.runInNewContext({$request:{url,method,body:form},$response:{body,status},$argument:object?installedV5:args,
      $persistentStore:{read:k=>store[k]},$done:x=>results.push(x)},{timeout:2000});
    assert.equal(results.length,1); return results[0].body || body;
  }
  const typical='{"code":0,"message":"0","ttl":1}';
  assert.ok(argsFor(action,'99','0'));
  for(const data of [typical,'{"code":0,"data":null}','{"code":0,"data":{}}','{"code":0,"data":{"suc_pic":"old","is_folded_reply":1}}']) {
    const ok=click(data);assert.equal(JSON.parse(ok).data.suc_pic,commentURL);
    assert.equal(click(data,'action=0'),data);assert.equal(click(data,'action=1','0'),data);
    assert.equal(click(data,'action=1','no-such'),data);assert.equal(click(data,'action=1','99',403),data);
    assert.equal(click(data,'action=1','99',200,false,'GET'),data);
    assert.equal(click(ok),ok);
  }
  const big='{"code":0,"note":"data","data":{"other":{"suc_pic":"keep"},"id":9876543210123456789}}';
  const out=click(big,'','主题',200,true);assert.ok(out.includes('9876543210123456789'));
  assert.equal(JSON.parse(out).data.other.suc_pic,'keep');assert.equal(JSON.parse(out).data.suc_pic,commentURL);
  for(const data of ['oops','{"code":-101,"data":{}}','{"code":0,"data":{"action":0}}','{"code":0,"data":[]}']) assert.equal(click(data),data);
  console.log('PASS like-v4: MainList direct and normal path, native preloading, comment success, unlike/error/default and 64-bit fields.');
  assert.deepEqual(get(changed,...buttonPath,6,1).map(String),['triple']);
  assert.deepEqual(get(changed,...buttonPath,6,95),[10]);
  assert.deepEqual(get(changed,3,2),get(baseline,3,2));
  assert.deepEqual(get(changed,1002),[745]);
  for (const key of ['','0','nothing']) assert.deepEqual(await reply(VIEW,view,store,key),baseline);
  assert.deepEqual(await reply(VIEW,view,{bili_like_v1:'broken'}),baseline);
  assert.deepEqual(await reply(VIEW,view,store,'主题','99'),changed);
  assert.deepEqual(await reply(VIEW,view,store,'主题','98'),baseline);
  assert.deepEqual(get(await reply(REFRESH,block(1,num(1,7)),store),5,2).map(String),[video]);
  assert.deepEqual(get(await reply('view.v1.View/View',num(500,1),store),36,1).map(String),[video]);
  // 同一个点赞组件也可能由预加载卡片、旧详情或新的组件布局提供。
  assert.deepEqual(await reply(VIEW+'?prefetch=1',view,store),changed);
  const legacy=cat(block(36,block(2,'toast')),block(58,block(1,'icon')));
  const feed=await reply('view.v1.View/FeedView',wrap([1,1],legacy),store);
  assert.deepEqual(get(feed,1,1,36,1).map(String),[video]);
  assert.deepEqual(get(feed,1,1,36,2).map(String),['toast']);
  assert.deepEqual(get(feed,1,1,58,1).map(String),['icon']);
  assert.deepEqual(get(feed,1,1,58,3).map(String),[video]);
  const story=wrap([1,1],cat(block(1,'keep'),block(2,view)));
  const card=await reply('viewunite.v1.View/Story',story,store,'99','0',true);
  assert.deepEqual(get(card,1,1,2,...buttonPath,6,2).map(String),[video]);
  assert.deepEqual(get(card,1,1,1).map(String),['keep']);
  const sparse=wrap(buttonPath,block(6,''));
  assert.deepEqual(get(await reply(VIEW,sparse,store),...buttonPath,6,2).map(String),[video]);
  const mod=cat(num(1,5),block(90,king));
  const newLayout=wrap([5,1,2,2],mod);
  assert.deepEqual(get(await reply(VIEW,newLayout,store),5,1,2,2,90,1,6,2).map(String),[video]);
  const multi=wrap([5,1,2],cat(block(2,block(4,Buffer.from([0xff]))),block(2,block(4,king))));
  const siblings=get(await reply(VIEW,multi,store),5,1,2,2);
  assert.deepEqual(get(siblings[0],4),[Buffer.from([0xff])]);
  assert.deepEqual(get(siblings[1],4,1,6,2).map(String),[video]);
  function frame(data,flag=0) { const h=Buffer.alloc(5); h[0]=flag; h.writeUInt32BE(data.length,1);return cat(h,data); }
  const trail=frame(Buffer.from('grpc-status: 0\r\n'),128);
  const url='https://grpc.biliapi.net/bilibili.app.'+VIEW;
  const two=cat(frame(zlib.gzipSync(view),1),frame(sparse),trail);
  const wrapped=await run(protobuf,url,argsFor(url,'99','0'),new Uint8Array(two),store);
  const wire=Buffer.from(wrapped.done.body);
  assert.ok(wire.subarray(-trail.length).equals(trail));
  assert.equal(wire.toString().split(video).length-1,2);
  console.log('PASS like-v2: preload + legacy + variant + independent siblings + multiple frames with trailers.');
  for(const suffix of ['All','AllPersonal','Video','VideoPersonal']) {
    const path=suffix.endsWith('Personal')?[1,3,9]:[1,1,3,9];
    const route='dynamic.v2.Dynamic/Dyn'+suffix;
    const stat=cat(num(2,450),block(4,cat(num(2,1),block(1,cat(block(1,'before'),block(2,'previous'),block(3,'after'))))));
    const msg=wrap(path,stat);
    const result=await reply(route,msg,store);
    assert.deepEqual(get(result,...path,4,1,2).map(String),[dynamic]);
    assert.deepEqual(get(result,...path,4,1,4),[thumb.item_id]);
    assert.deepEqual(get(result,...path,4,1,3).map(String),['after']);
    assert.deepEqual(get(result,...path,4,2),[1]);
    assert.deepEqual(get(result,...path,2),[450]);
    assert.deepEqual(await reply(route,result,store),result,'idempotent');
  }
  await preload('bad-id','0',store,fixtures);assert.equal(cached(),null);
  await preload('主题','99',store,fixtures);assert.equal(cached()?.id,thumb.item_id);
  await preload('0','0',store,fixtures);assert.equal(cached(),null);
  console.log('PASS like-v1: suit/part/collection/paired name, follow/reset, video + refresh, 4 dynamic routes, gzip, state and unknown fields preserved.');
}
if (require.main===module) test().catch(err=>{console.error(err);process.exitCode=1;});
