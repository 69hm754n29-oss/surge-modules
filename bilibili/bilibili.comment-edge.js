// Only serve the already selected comment effect. No user data or request headers
// are forwarded. No artwork is bundled in this script or written to shared storage.
(() => {
  'use strict';
  const MAX_BIN=4*1024*1024, MAX_RAW=12*1024*1024;
  const requireOK = ok => { if(!ok) throw Error('unrecognized effect'); };
  async function transform(raw, unpack) {
    const stream=unpack?new DecompressionStream('deflate'):new CompressionStream('deflate');
    // WebKit can reject a Uint8Array chunk here even when it accepts ArrayBuffer.
    const bytes=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength);
    const input=typeof process!=='undefined' && process.versions && process.versions.node ? new Uint8Array(bytes) : bytes;
    const reader=new ReadableStream({start(c){c.enqueue(input);c.close();}}).pipeThrough(stream).getReader();
    const chunks=[]; let len=0;
    for (;;) {
      const {value,done}=await reader.read(); if (done) break;
      len+=value.length;
      if (len>(unpack?MAX_RAW:MAX_BIN)) { await reader.cancel(); throw Error('size'); }
      chunks.push(value);
    }
    const out=new Uint8Array(len);let pos=0;
    for (const c of chunks) { out.set(c,pos);pos+=c.length; }
    return out;
  }
  // In-place, fixed-width alpha only. A skipped alpha means zero per protobuf.
  // Never reserialize pictures, audio, transforms or unknown fields.
  function softenEdges(raw) {
    const view=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
    let budget=500000;
    function each(start,end,fn) {
      let p=start;
      function read() {
        let n=0,scale=1;
        for (let i=0;i<10 && p<end;i++) {
          const c=raw[p++];n+=(c&127)*scale;if (c<128) return n;scale*=128;
        }
        throw Error('varint');
      }
      while (p<end) {
        requireOK(--budget>0);
        const tag=read(),field=Math.floor(tag/8),wire=tag%8;
        requireOK(field>0 && field<=536870911);
        let a=p,number;
        if(wire===0) number=read();
        else if(wire===2) { const n=read();a=p;p+=n; }
        else if(wire===1) p+=8;
        else if(wire===5) p+=4;
        else throw Error('wire');
        requireOK(p<=end);
        fn(field,wire,a,p,number);
      }
    }
    let count=0,fps=0;const sprites=[];
    each(0,raw.length,(key,wire,a,b)=>{
      if(wire!==2) return;
      if(key===2) each(a,b,(k,w,_,end,n)=>{
        if(w===0 && k===3) fps=n;
        if(w===0 && k===4) count=n;
      });
      if(key===4) sprites.push([a,b]);
    });
    requireOK(count>=8 && count<=1500 && fps>=1 && fps<=125 && sprites.length>0 && sprites.length<=512);
    const pad=Math.min(Math.floor(count/6),Math.max(1,Math.ceil(fps*0.08)));
    const fade=Math.min(Math.floor(count/6),Math.max(1,Math.round(fps*0.1)));
    let visible=false, changes=0;
    for(const [start,end] of sprites) {
      let i=0;
      each(start,end,(k,w,a,b)=>{
        if(k!==2 || w!==2) return;
        const edge=Math.min(i,count-1-i); i++;
        const multiplier=Math.max(0,Math.min(1,(edge-pad+1)/(fade+1)));
        each(a,b,(f,t,at)=>{
          if(f!==1) return;
          requireOK(t===5);
          const alpha=view.getFloat32(at,true);
          requireOK(Number.isFinite(alpha));
          if(alpha>0 && multiplier===1) visible=true;
          if(alpha>0 && multiplier<1) {
            view.setFloat32(at,alpha*multiplier,true);changes++;
          }
        });
      });
      requireOK(i===count);
    }
    requireOK(visible);
    return changes;
  }
  const path='https://api.bilibili.com/.well-known/bili-comment-fx/v5/';
  function get(url) {
    return new Promise((ok,fail)=>{
      $httpClient.get({url,timeout:8,'binary-mode':true},(err,r,body)=>{
        if (err || !r || r.status!==200 || !body || !(body.byteLength>4 && body.byteLength<=MAX_BIN)) return fail(Error('fetch'));
        ok(body instanceof Uint8Array ? body : new Uint8Array(body));
      });
    });
  }
  async function run() {
    const fx=JSON.parse($persistentStore.read('bili_like_v1') || 'null');
    requireOK(fx && Number.isSafeInteger(fx.id) && fx.id>0 && typeof fx.video==='string');
    const file=/^https:\/\/i\d+\.hdslb\.com\/bfs\/garb\/(?:[\w-]+\/)*([\w-]+\.(?:bin|svga))$/i.exec(fx.video);
    requireOK(file && $request.url===path+fx.id+'-'+file[1]);
    const method=String($request.method||'').toUpperCase();
    requireOK(method==='GET'||method==='HEAD');
    const original=await get(fx.video);
    let bytes=original;
    if (original[0]===120) {
      const unpacked=await transform(original,true);
      if (softenEdges(unpacked)) bytes=await transform(unpacked,false);
    } else if (original[0]!==80 || original[1]!==75) throw Error('unsupported');
    const headers={'Content-Type':'application/octet-stream','Cache-Control':'private, max-age=86400','Accept-Ranges':'bytes'};
    let status=200,body=bytes;
    const h=$request.headers||{},range=h.Range||h.range;
    if (range) {
      const part=/^bytes=(\d+)-(\d*)$/i.exec(range);
      requireOK(part);
      const start=Number(part[1]),end=Math.min(bytes.length-1,part[2]?Number(part[2]):bytes.length-1);
      if (start>end) return {status:416,headers:{'Content-Range':'bytes */'+bytes.length}};
      status=206;headers['Content-Range']='bytes '+start+'-'+end+'/'+bytes.length;
      body=bytes.slice(start,end+1);
    }
    headers['Content-Length']=String(body.length);
    return method==='HEAD'?{status,headers}:{status,headers,body};
  }
  // Fail closed for the private virtual route; never forward it upstream on error.
  run().then(response=>$done({response}),()=>$done({response:{status:404,headers:{'Cache-Control':'no-store'}}}));
})();
