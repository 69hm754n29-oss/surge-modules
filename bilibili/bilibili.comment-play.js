// 评论点赞动画收尾已停用，本脚本不再被模块引用，保留仅作参考。
// Comment-only response patch. The URL is a real CDN resource: {} always
// returns the original bytes. No requests, mock responses, or persistent writes.
(() => {
  'use strict';
  const check=ok=>{if(!ok) throw Error('Unsupported comment effect');};
  const maxCompressed=3*1024*1024, maxInflated=10*1024*1024;
  async function codec(input,unpack) {
    const stream=unpack?new DecompressionStream('deflate'):new CompressionStream('deflate');
    // WebKit requires an ArrayBuffer here, not a Blob's typed array chunks.
    const buf=input.buffer.slice(input.byteOffset,input.byteOffset+input.byteLength);
    const block=typeof process!=='undefined' && process.versions?.node ? new Uint8Array(buf) : buf;
    const reader=new ReadableStream({start(c){c.enqueue(block);c.close();}}).pipeThrough(stream).getReader();
    const chunks=[]; let size=0;
    for(;;){
      const {value,done}=await reader.read(); if(done)break;
      size+=value.byteLength;
      if(size>(unpack?maxInflated:maxCompressed)){await reader.cancel();throw Error('Size');}
      chunks.push(value);
    }
    return concat(chunks);
  }
  function concat(parts){
    let size=0;for(const p of parts)size+=p.byteLength;
    check(size<=maxInflated);
    const bytes=new Uint8Array(size);let off=0;
    for(const p of parts){bytes.set(p,off);off+=p.byteLength;}
    return bytes;
  }
  function vi(n){
    const bytes=[];
    while(n>=128){bytes.push(128+n%128);n=Math.floor(n/128);}
    return Uint8Array.from(bytes.concat(n));
  }
  function bytesField(n,payload){return concat([vi(8*n+2),vi(payload.length),payload]);}
  function wrapOriginal(raw) {
    let budget=220000;
    function fields(a,visit){
      let i=0;
      function read(){
        let n=0,m=1;
        for(let k=0;k<10 && i<a.length;k++){
          const b=a[i++];n+=(b&127)*m;if(b<128)return n;m*=128;
        }
        throw Error('Truncated');
      }
      while(i<a.length){
        check(--budget>0);
        const start=i,key=read(),n=Math.floor(key/8),w=key%8;
        check(n>0 && n<=536870911);
        let v;
        if(w===0)v=read();
        else if(w===2){const len=read();check(len<=a.length-i);v=a.subarray(i,i+len);i+=len;}
        else if(w===1)i+=8;
        else if(w===5)i+=4;
        else throw Error('Wire type');
        check(i<=a.length);
        visit(n,w,v,a.subarray(start,i));
      }
    }
    const items=[];let count=0,fps=0,sprites=0;
    fields(raw,(n,w,v,b)=>{
      // Do not shift audio cue points, vector animation or unknown versions.
      check(n!==5);
      if(n===1)check(w===2 && v[0]===50);
      if(n===2){
        check(w===2 && !count);const params=[];
        fields(v,(k,t,x,part)=>{
          if(k===3){check(t===0 && !fps);fps=x;}
          if(k===4){check(t===0 && !count && x>=3 && x<=1000);count=x;params.push(vi(32),vi(count+2));}
          else params.push(part);
        });
        check(count && fps>=1 && fps<=120);items.push(bytesField(2,concat(params)));
      } else if(n===4){
        check(w===2 && ++sprites<=256);
        let frames=0,first=-1,last=-1;
        fields(v,(k,t,x,part)=>{
          if(k!==2)return;
          check(t===2);
          if(first<0)first=part.byteOffset-v.byteOffset;
          last=part.byteOffset-v.byteOffset+part.length;frames++;
          // Target the bitmap sequence format only. No original frame is edited.
          fields(x,(f,wt)=>check((f===1 && wt===5) || ((f===2||f===3) && wt===2)));
        });
        check(count && frames===count && first>=0);
        // Empty FrameEntity = sprite not present, as used by inactive source layers.
        // iOS resets the frame index to zero before notifying the delegate. Give
        // it a dedicated resting state, and an end state for forward-fill players.
        const rest=Uint8Array.of(18,0);
        items.push(bytesField(4,concat([v.subarray(0,first),rest,v.subarray(first,last),rest,v.subarray(last)])));
      } else items.push(b);
    });
    check(sprites && count);
    return concat(items);
  }
  async function run(){
    try{console.log('[BILI-COMMENT] comment-play url='+String($request.url||'').split('?')[0]+
      ' marker='+String($request.url||'').includes('bili_comment_play=7')+' status='+$response.status);}catch(_){}
    const status=Number($response.status);
    if (String($request.method||'GET').toUpperCase()!=='GET' || ![200,206].includes(status)) return;
    const body=$response.body;
    if (!(body instanceof Uint8Array) || body.length<6 || body.length>maxCompressed || body[0]!==120) return;
    const headers=$response.headers||{};
    const range=Object.keys(headers).find(k=>k.toLowerCase()==='content-range');
    if(status===206 || range) {
      if(status!==206 || !range || headers[range]!==`bytes 0-${body.length-1}/${body.length}`) return;
    }
    const fx=JSON.parse($persistentStore.read('bili_like_v1')||'null');
    if(!fx || !/^https:\/\/i0\.hdslb\.com\/bfs\/garb\/(?:[\w-]+\/)*[\w-]+\.(?:bin|svga)$/.test(fx.video))return;
    const mirror='https://i1.hdslb.com/'+fx.video.slice('https://i0.hdslb.com/'.length)+'?bili_comment_play=7';
    if($request.url!==mirror && $request.url!==fx.video+'?bili_comment_play=7')return;
    const payload=await codec(body,true);
    const output=await codec(wrapOriginal(payload),false);
    const next={};
    for(const k of Object.keys(headers)){
      if(!/^(?:content-length|content-md5|content-encoding|etag|digest|accept-ranges)$/i.test(k))next[k]=headers[k];
    }
    if(range) next[range]=`bytes 0-${output.length-1}/${output.length}`;
    next['Accept-Ranges']='none';
    return {headers:next,body:output};
  }
  run().then(r=>$done(r||{}),()=>$done({}));
})();
