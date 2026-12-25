// Built at: 2026/12/10 22:43:08
var G=n=>async(e,t)=>{let i=r=>async()=>{let o=r===n.length?t:n[r];if(o)return await o(e,i(r+1))};return i(0)()};function de(n){return n instanceof Uint8Array}function pt(n){return typeof n!="object"||n===null?String(n):n instanceof Error?`${n.toString()} ${JSON.stringify({stack:n.stack})}`:Array.isArray(n)?JSON.stringify(n):typeof n.toString=="function"&&n.toString!==Object.prototype.toString?n.toString():JSON.stringify(n)}function F(n){return $utils.ungzip(n)}var mt=(o=>(o[o.DEBUG=1]="DEBUG",o[o.INFO=2]="INFO",o[o.WARN=3]="WARN",o[o.ERROR=4]="ERROR",o[o.OFF=5]="OFF",o))(mt||{}),B=class{static level=4;static setLevel(e){this.level=Number(e)||mt[e.toUpperCase()]||4}static log(...e){console.log(e.map(t=>pt(t)).join(" "))}static debug(...e){this.level>1||this.log("[DEBUG]",...e)}static info(...e){this.level>2||this.log("[INFO]",...e)}static warn(...e){this.level>3||this.log("[WARN]",...e)}static error(...e){this.level>4||this.log("[ERROR]",...e)}};var S=class extends Error{constructor(t,i=`Process exited with code ${t}`){super(i);this.code=t}code;name="Exit";toString(){return`[${this.name}] ${this.message}`}},H=class extends Error{name="Abort"};function K(n=0){throw new S(n)}var L=class{static createInstance(){if(typeof $loon<"u")return new ue;if(typeof $task<"u")throw new Error("QuantumultX is not supported");return new z}request;response;state={};argument={};#e;get url(){return this.#e||(this.#e=new URL(this.request.url)),this.#e}get path(){return this.url.pathname}get method(){return this.request.method}constructor(){this.request=this.createRequest(typeof $request<"u"?$request:null),this.response=this.createResponse(typeof $response<"u"?$response:null)}getJSON(e){let t=this.getVal(e);return t?JSON.parse(t):null}setJSON(e,t){this.setVal(e,JSON.stringify(t))}exit(){$done({})}onerror(e){if(e instanceof H){this.state.type="abort";return}if(this.state.type="exit",e instanceof S){e.code!==0&&B.error(e.toString());return}B.error(e,this.toString())}end(){let e=this.state.type;e==="response"?this.done(this.response):e==="fakeResponse"?this.done({response:this.response}):e==="request"?this.done(this.request):e==="abort"?this.abort():this.exit()}toString(){let{method:e,url:t}=this.request,{status:i,body:r}=this.response;return JSON.stringify({method:e,url:t,status:i,body:r})}},z=class extends L{createRequest(e){return Object.create(e,{bodyBytes:{get(){return this.body},set(t){this.body=t}}})}createResponse(e){return Object.create(e,{bodyBytes:{get(){return this.body},set(t){this.body=t}}})}setupArgument(e){if(Object.assign(this.argument,e),typeof $argument=="string")try{Object.assign(this.argument,JSON.parse($argument))}catch(t){B.log(t)}}getVal(e){return $persistentStore.read(e)}setVal(e,t){$persistentStore.write(t,e)}fetch(e){let{method:t,body:i,timeout:r=5,...o}=e;return new Promise((l,a)=>{$httpClient[t.toLowerCase()]({...o,body:i,"binary-mode":de(i),timeout:r},(s,d,f)=>{if(s)return a(s);l(this.createResponse({...d,body:f}))})})}notify(e="",t="",i="",r={}){let{openUrl:o,clipboard:l,mediaUrl:a,dismiss:s,sound:d=!0}=r,f={url:o,text:l,"media-url":a,"auto-dismiss":s,sound:d};o?f.action="open-url":l&&(f.action="clipboard"),$notification.post(e,t,i,f)}done(e){$done({...e})}abort(){$done({abort:!0})}},ue=class extends z{createResponse(e){return Object.create(e,{bodyBytes:{get(){return this.body},set(t){this.body=t}},trailers:{get(){return this.h2_trailers},set(t){this.h2_trailers=t}}})}setupArgument(e){super.setupArgument(e),typeof $argument=="object"&&Object.assign(this.argument,$argument)}fetch(e){return e.timeout=(e.timeout??5)*1e3,e.alpn="h2",e.policy&&(e.node=e.policy),super.fetch(e)}notify(e="",t="",i="",r={}){let{openUrl:o,mediaUrl:l,clipboard:a,delay:s}=r,d={openUrl:o,mediaUrl:l,clipboard:a};$notification.post(e,t,i,d,s)}abort(){$done()}};var X=class{middleware=[];use(e){return this.middleware.push(e),this}run(){let e=L.createInstance();G(this.middleware)(e).catch(t=>e.onerror(t)).finally(()=>e.end())}};var ht=(n,e)=>e().then(()=>{n.state.type="fakeResponse"});var v=async(n,e)=>{let t=n.response.bodyBytes;n.response.bodyBytes=t[0]?F(t.subarray(5)):t.subarray(5),await e(),t=n.response.bodyBytes;let i=t.length,r=new Uint8Array(5+i);r[0]=0,r[1]=i>>>24,r[2]=i>>>16&255,r[3]=i>>>8&255,r[4]=i&255,r.set(t,5),n.response.bodyBytes=r};var yt=(n,e)=>(t,i)=>(t.setupArgument(n),e?.switchKeys&&e.switchKeys.forEach(r=>{t.argument[r]=!!(t.argument[r]&&t.argument[r]!=="#")}),B.setLevel(String(t.argument.logLevel)),B.debug("[Argument]",t.argument),i());var bt=yt({displayUpList:"show",purifyComment:!0,optimizeCdn:!1,cdnHost:""},{switchKeys:["optimizeCdn"]}),J=(n,e)=>{n.state.biliVariant="universal",n.state.biliVersion=0;let i=(n.request.headers["user-agent"]||"").match(/bili-(?<variant>[^/]+)\/(?<version>\d+)/);return i?.groups&&(n.state.biliVariant=i.groups.variant,n.state.biliVersion=Number(i.groups.version)),e()};var W=class{path;methods;stack;constructor(e,t,i){this.path=e,this.methods=t,this.stack=i}};var Xt=(n,e)=>e.path===n.path,gt=(n,e)=>e.request.url.endsWith(n.path);var Y=class{stack=[];matchPath;constructor(e={}){this.matchPath=e.matchPath||Xt}use(...e){return this.register("",[],e)}get(e,...t){return this.register(e,["GET"],t)}post(e,...t){return this.register(e,["POST"],t)}routes(){return(e,t)=>{let i=this.match(e);if(!i.route)return t();e.state.route=!0;let r=i.pathAndMethod.flatMap(o=>o.stack);return G(r)(e,t)}}notFound(){return(e,t)=>t().then(()=>{if(!e.state.route)throw new Error("Unexpected request")})}match(e){let t={path:[],pathAndMethod:[],route:!1};for(let i of this.stack)(i.path===""||this.matchPath(i,e))&&(t.path.push(i),(i.methods.length===0||i.methods.includes(e.method))&&(t.pathAndMethod.push(i),i.methods.length>0&&(t.route=!0)));return t}register(e,t,i){if(Array.isArray(e))for(let r of e)this.stack.push(new W(r,t,i));else this.stack.push(new W(e,t,i));return this}};var p;(function(n){n.symbol=Symbol.for("protobuf-ts/unknown"),n.onRead=(t,i,r,o,l)=>{(e(i)?i[n.symbol]:i[n.symbol]=[]).push({no:r,wireType:o,data:l})},n.onWrite=(t,i,r)=>{for(let{no:o,wireType:l,data:a}of n.list(i))r.tag(o,l).raw(a)},n.list=(t,i)=>{if(e(t)){let r=t[n.symbol];return i?r.filter(o=>o.no==i):r}return[]},n.last=(t,i)=>n.list(t,i).slice(-1)[0];let e=t=>t&&Array.isArray(t[n.symbol])})(p||(p={}));var u;(function(n){n[n.Varint=0]="Varint",n[n.Bit64=1]="Bit64",n[n.LengthDelimited=2]="LengthDelimited",n[n.StartGroup=3]="StartGroup",n[n.EndGroup=4]="EndGroup",n[n.Bit32=5]="Bit32"})(u||(u={}));function wt(){let n=0,e=0;for(let i=0;i<28;i+=7){let r=this.buf[this.pos++];if(n|=(r&127)<<i,(r&128)==0)return this.assertBounds(),[n,e]}let t=this.buf[this.pos++];if(n|=(t&15)<<28,e=(t&112)>>4,(t&128)==0)return this.assertBounds(),[n,e];for(let i=3;i<=31;i+=7){let r=this.buf[this.pos++];if(e|=(r&127)<<i,(r&128)==0)return this.assertBounds(),[n,e]}throw new Error("invalid varint")}function Q(n,e,t){for(let o=0;o<28;o=o+7){let l=n>>>o,a=!(!(l>>>7)&&e==0),s=(a?l|128:l)&255;if(t.push(s),!a)return}let i=n>>>28&15|(e&7)<<4,r=e>>3!=0;if(t.push((r?i|128:i)&255),!!r){for(let o=3;o<31;o=o+7){let l=e>>>o,a=!!(l>>>7),s=(a?l|128:l)&255;if(t.push(s),!a)return}t.push(e>>>31&1)}}var Z=65536*65536;function ce(n){let e=n[0]=="-";e&&(n=n.slice(1));let t=1e6,i=0,r=0;function o(l,a){let s=Number(n.slice(l,a));r*=t,i=i*t+s,i>=Z&&(r=r+(i/Z|0),i=i%Z)}return o(-24,-18),o(-18,-12),o(-12,-6),o(-6),[e,i,r]}function ee(n,e){if(e>>>0<=2097151)return""+(Z*e+(n>>>0));let t=n&16777215,i=(n>>>24|e<<8)>>>0&16777215,r=e>>16&65535,o=t+i*6777216+r*6710656,l=i+r*8147497,a=r*2,s=1e7;o>=s&&(l+=Math.floor(o/s),o%=s),l>=s&&(a+=Math.floor(l/s),l%=s);function d(f,b){let y=f?String(f):"";return b?"0000000".slice(y.length)+y:y}return d(a,0)+d(l,a)+d(o,1)}function fe(n,e){if(n>=0){for(;n>127;)e.push(n&127|128),n=n>>>7;e.push(n)}else{for(let t=0;t<9;t++)e.push(n&127|128),n=n>>7;e.push(1)}}function Rt(){let n=this.buf[this.pos++],e=n&127;if((n&128)==0)return this.assertBounds(),e;if(n=this.buf[this.pos++],e|=(n&127)<<7,(n&128)==0)return this.assertBounds(),e;if(n=this.buf[this.pos++],e|=(n&127)<<14,(n&128)==0)return this.assertBounds(),e;if(n=this.buf[this.pos++],e|=(n&127)<<21,(n&128)==0)return this.assertBounds(),e;n=this.buf[this.pos++],e|=(n&15)<<28;for(let t=5;(n&128)!==0&&t<10;t++)n=this.buf[this.pos++];if((n&128)!=0)throw new Error("invalid varint");return this.assertBounds(),e>>>0}var g;function Jt(){let n=new DataView(new ArrayBuffer(8));g=globalThis.BigInt!==void 0&&typeof n.getBigInt64=="function"&&typeof n.getBigUint64=="function"&&typeof n.setBigInt64=="function"&&typeof n.setBigUint64=="function"?{MIN:BigInt("-9223372036854775808"),MAX:BigInt("9223372036854775807"),UMIN:BigInt("0"),UMAX:BigInt("18446744073709551615"),C:BigInt,V:n}:void 0}Jt();function Bt(n){if(!n)throw new Error("BigInt unavailable, see https://github.com/timostamm/protobuf-ts/blob/v1.0.8/MANUAL.md#bigint-support")}var kt=/^-?[0-9]+$/,ne=4294967296,te=2147483648,ie=class{constructor(e,t){this.lo=e|0,this.hi=t|0}isZero(){return this.lo==0&&this.hi==0}toNumber(){let e=this.hi*ne+(this.lo>>>0);if(!Number.isSafeInteger(e))throw new Error("cannot convert to safe number");return e}},x=class n extends ie{static from(e){if(g)switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=="")throw new Error("string is no integer");e=g.C(e);case"number":if(e===0)return this.ZERO;e=g.C(e);case"bigint":if(!e)return this.ZERO;if(e<g.UMIN)throw new Error("signed value for ulong");if(e>g.UMAX)throw new Error("ulong too large");return g.V.setBigUint64(0,e,!0),new n(g.V.getInt32(0,!0),g.V.getInt32(4,!0))}else switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=e.trim(),!kt.test(e))throw new Error("string is no integer");let[t,i,r]=ce(e);if(t)throw new Error("signed value for ulong");return new n(i,r);case"number":if(e==0)return this.ZERO;if(!Number.isSafeInteger(e))throw new Error("number is no integer");if(e<0)throw new Error("signed value for ulong");return new n(e,e/ne)}throw new Error("unknown value "+typeof e)}toString(){return g?this.toBigInt().toString():ee(this.lo,this.hi)}toBigInt(){return Bt(g),g.V.setInt32(0,this.lo,!0),g.V.setInt32(4,this.hi,!0),g.V.getBigUint64(0,!0)}};x.ZERO=new x(0,0);var k=class n extends ie{static from(e){if(g)switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=="")throw new Error("string is no integer");e=g.C(e);case"number":if(e===0)return this.ZERO;e=g.C(e);case"bigint":if(!e)return this.ZERO;if(e<g.MIN)throw new Error("signed long too small");if(e>g.MAX)throw new Error("signed long too large");return g.V.setBigInt64(0,e,!0),new n(g.V.getInt32(0,!0),g.V.getInt32(4,!0))}else switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=e.trim(),!kt.test(e))throw new Error("string is no integer");let[t,i,r]=ce(e);if(t){if(r>te||r==te&&i!=0)throw new Error("signed long too small")}else if(r>=te)throw new Error("signed long too large");let o=new n(i,r);return t?o.negate():o;case"number":if(e==0)return this.ZERO;if(!Number.isSafeInteger(e))throw new Error("number is no integer");return e>0?new n(e,e/ne):new n(-e,-e/ne).negate()}throw new Error("unknown value "+typeof e)}isNegative(){return(this.hi&te)!==0}negate(){let e=~this.hi,t=this.lo;return t?t=~t+1:e+=1,new n(t,e)}toString(){if(g)return this.toBigInt().toString();if(this.isNegative()){let e=this.negate();return"-"+ee(e.lo,e.hi)}return ee(this.lo,this.hi)}toBigInt(){return Bt(g),g.V.setInt32(0,this.lo,!0),g.V.setInt32(4,this.hi,!0),g.V.getBigInt64(0,!0)}};k.ZERO=new k(0,0);var It={readUnknownField:!0,readerFactory:n=>new pe(n)};function xt(n){return n?Object.assign(Object.assign({},It),n):It}var pe=class{constructor(e,t){this.varint64=wt,this.uint32=Rt,this.buf=e,this.len=e.length,this.pos=0,this.view=new DataView(e.buffer,e.byteOffset,e.byteLength),this.textDecoder=t??new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0})}tag(){let e=this.uint32(),t=e>>>3,i=e&7;if(t<=0||i<0||i>5)throw new Error("illegal tag: field no "+t+" wire type "+i);return[t,i]}skip(e){let t=this.pos;switch(e){case u.Varint:for(;this.buf[this.pos++]&128;);break;case u.Bit64:this.pos+=4;case u.Bit32:this.pos+=4;break;case u.LengthDelimited:let i=this.uint32();this.pos+=i;break;case u.StartGroup:let r;for(;(r=this.tag()[1])!==u.EndGroup;)this.skip(r);break;default:throw new Error("cant skip wire type "+e)}return this.assertBounds(),this.buf.subarray(t,this.pos)}assertBounds(){if(this.pos>this.len)throw new RangeError("premature EOF")}int32(){return this.uint32()|0}sint32(){let e=this.uint32();return e>>>1^-(e&1)}int64(){return new k(...this.varint64())}uint64(){return new x(...this.varint64())}sint64(){let[e,t]=this.varint64(),i=-(e&1);return e=(e>>>1|(t&1)<<31)^i,t=t>>>1^i,new k(e,t)}bool(){let[e,t]=this.varint64();return e!==0||t!==0}fixed32(){return this.view.getUint32((this.pos+=4)-4,!0)}sfixed32(){return this.view.getInt32((this.pos+=4)-4,!0)}fixed64(){return new x(this.sfixed32(),this.sfixed32())}sfixed64(){return new k(this.sfixed32(),this.sfixed32())}float(){return this.view.getFloat32((this.pos+=4)-4,!0)}double(){return this.view.getFloat64((this.pos+=8)-8,!0)}bytes(){let e=this.uint32(),t=this.pos;return this.pos+=e,this.assertBounds(),this.buf.subarray(t,t+e)}string(){return this.textDecoder.decode(this.bytes())}};function V(n,e){if(!n)throw new Error(e)}var Yt=34028234663852886e22,Zt=-34028234663852886e22,Qt=4294967295,en=2147483647,tn=-2147483648;function re(n){if(typeof n!="number")throw new Error("invalid int 32: "+typeof n);if(!Number.isInteger(n)||n>en||n<tn)throw new Error("invalid int 32: "+n)}function me(n){if(typeof n!="number")throw new Error("invalid uint 32: "+typeof n);if(!Number.isInteger(n)||n>Qt||n<0)throw new Error("invalid uint 32: "+n)}function Tt(n){if(typeof n!="number")throw new Error("invalid float 32: "+typeof n);if(Number.isFinite(n)&&(n>Yt||n<Zt))throw new Error("invalid float 32: "+n)}var Nt={writeUnknownFields:!0,writerFactory:()=>new he};function Ot(n){return n?Object.assign(Object.assign({},Nt),n):Nt}var he=class{constructor(e){this.stack=[],this.textEncoder=e??new TextEncoder,this.chunks=[],this.buf=[]}finish(){this.chunks.push(new Uint8Array(this.buf));let e=0;for(let r=0;r<this.chunks.length;r++)e+=this.chunks[r].length;let t=new Uint8Array(e),i=0;for(let r=0;r<this.chunks.length;r++)t.set(this.chunks[r],i),i+=this.chunks[r].length;return this.chunks=[],t}fork(){return this.stack.push({chunks:this.chunks,buf:this.buf}),this.chunks=[],this.buf=[],this}join(){let e=this.finish(),t=this.stack.pop();if(!t)throw new Error("invalid state, fork stack empty");return this.chunks=t.chunks,this.buf=t.buf,this.uint32(e.byteLength),this.raw(e)}tag(e,t){return this.uint32((e<<3|t)>>>0)}raw(e){return this.buf.length&&(this.chunks.push(new Uint8Array(this.buf)),this.buf=[]),this.chunks.push(e),this}uint32(e){for(me(e);e>127;)this.buf.push(e&127|128),e=e>>>7;return this.buf.push(e),this}int32(e){return re(e),fe(e,this.buf),this}bool(e){return this.buf.push(e?1:0),this}bytes(e){return this.uint32(e.byteLength),this.raw(e)}string(e){let t=this.textEncoder.encode(e);return this.uint32(t.byteLength),this.raw(t)}float(e){Tt(e);let t=new Uint8Array(4);return new DataView(t.buffer).setFloat32(0,e,!0),this.raw(t)}double(e){let t=new Uint8Array(8);return new DataView(t.buffer).setFloat64(0,e,!0),this.raw(t)}fixed32(e){me(e);let t=new Uint8Array(4);return new DataView(t.buffer).setUint32(0,e,!0),this.raw(t)}sfixed32(e){re(e);let t=new Uint8Array(4);return new DataView(t.buffer).setInt32(0,e,!0),this.raw(t)}sint32(e){return re(e),e=(e<<1^e>>31)>>>0,fe(e,this.buf),this}sfixed64(e){let t=new Uint8Array(8),i=new DataView(t.buffer),r=k.from(e);return i.setInt32(0,r.lo,!0),i.setInt32(4,r.hi,!0),this.raw(t)}fixed64(e){let t=new Uint8Array(8),i=new DataView(t.buffer),r=x.from(e);return i.setInt32(0,r.lo,!0),i.setInt32(4,r.hi,!0),this.raw(t)}int64(e){let t=k.from(e);return Q(t.lo,t.hi,this.buf),this}sint64(e){let t=k.from(e),i=t.hi>>31,r=t.lo<<1^i,o=(t.hi<<1|t.lo>>>31)^i;return Q(r,o,this.buf),this}uint64(e){let t=x.from(e);return Q(t.lo,t.hi,this.buf),this}};var oe=Symbol.for("protobuf-ts/message-type");function ye(n){let e=!1,t=[];for(let i=0;i<n.length;i++){let r=n.charAt(i);r=="_"?e=!0:/\d/.test(r)?(t.push(r),e=!0):e?(t.push(r.toUpperCase()),e=!1):i==0?t.push(r.toLowerCase()):t.push(r)}return t.join("")}var c;(function(n){n[n.DOUBLE=1]="DOUBLE",n[n.FLOAT=2]="FLOAT",n[n.INT64=3]="INT64",n[n.UINT64=4]="UINT64",n[n.INT32=5]="INT32",n[n.FIXED64=6]="FIXED64",n[n.FIXED32=7]="FIXED32",n[n.BOOL=8]="BOOL",n[n.STRING=9]="STRING",n[n.BYTES=12]="BYTES",n[n.UINT32=13]="UINT32",n[n.SFIXED32=15]="SFIXED32",n[n.SFIXED64=16]="SFIXED64",n[n.SINT32=17]="SINT32",n[n.SINT64=18]="SINT64"})(c||(c={}));var P;(function(n){n[n.BIGINT=0]="BIGINT",n[n.STRING=1]="STRING",n[n.NUMBER=2]="NUMBER"})(P||(P={}));var _;(function(n){n[n.NO=0]="NO",n[n.PACKED=1]="PACKED",n[n.UNPACKED=2]="UNPACKED"})(_||(_={}));function Pt(n){var e,t,i,r;return n.localName=(e=n.localName)!==null&&e!==void 0?e:ye(n.name),n.jsonName=(t=n.jsonName)!==null&&t!==void 0?t:ye(n.name),n.repeat=(i=n.repeat)!==null&&i!==void 0?i:_.NO,n.opt=(r=n.opt)!==null&&r!==void 0?r:n.repeat||n.oneof?!1:n.kind=="message",n}function E(n,e){switch(e){case P.BIGINT:return n.toBigInt();case P.NUMBER:return n.toNumber();default:return n.toString()}}function j(n,e=P.STRING){switch(n){case c.BOOL:return!1;case c.UINT64:case c.FIXED64:return E(x.ZERO,e);case c.INT64:case c.SFIXED64:case c.SINT64:return E(k.ZERO,e);case c.DOUBLE:case c.FLOAT:return 0;case c.BYTES:return new Uint8Array(0);case c.STRING:return"";default:return 0}}var se=class{constructor(e){this.info=e}prepare(){var e;if(!this.fieldNoToField){let t=(e=this.info.fields)!==null&&e!==void 0?e:[];this.fieldNoToField=new Map(t.map(i=>[i.no,i]))}}read(e,t,i,r){this.prepare();let o=r===void 0?e.len:e.pos+r;for(;e.pos<o;){let[l,a]=e.tag(),s=this.fieldNoToField.get(l);if(!s){let y=i.readUnknownField;if(y=="throw")throw new Error(`Unknown field ${l} (wire type ${a}) for ${this.info.typeName}`);let A=e.skip(a);y!==!1&&(y===!0?p.onRead:y)(this.info.typeName,t,l,a,A);continue}let d=t,f=s.repeat,b=s.localName;switch(s.oneof&&(d=d[s.oneof],d.oneofKind!==b&&(d=t[s.oneof]={oneofKind:b})),s.kind){case"scalar":case"enum":let y=s.kind=="enum"?c.INT32:s.T,A=s.kind=="scalar"?s.L:void 0;if(f){let I=d[b];if(a==u.LengthDelimited&&y!=c.STRING&&y!=c.BYTES){let T=e.uint32()+e.pos;for(;e.pos<T;)I.push(this.scalar(e,y,A))}else I.push(this.scalar(e,y,A))}else d[b]=this.scalar(e,y,A);break;case"message":if(f){let I=d[b],T=s.T().internalBinaryRead(e,e.uint32(),i);I.push(T)}else d[b]=s.T().internalBinaryRead(e,e.uint32(),i,d[b]);break;case"map":let[m,w]=this.mapEntry(s,e,i);d[b][m]=w;break}}}mapEntry(e,t,i){let r=t.uint32(),o=t.pos+r,l,a;for(;t.pos<o;){let[s,d]=t.tag();switch(s){case 1:e.K==c.BOOL?l=t.bool().toString():l=this.scalar(t,e.K,P.STRING);break;case 2:switch(e.V.kind){case"scalar":a=this.scalar(t,e.V.T,e.V.L);break;case"enum":a=t.int32();break;case"message":a=e.V.T().internalBinaryRead(t,t.uint32(),i);break}break;default:throw new Error(`Unknown field ${s} (wire type ${d}) in map entry for ${this.info.typeName}#${e.name}`)}}if(l===void 0){let s=j(e.K);l=e.K==c.BOOL?s.toString():s}if(a===void 0)switch(e.V.kind){case"scalar":a=j(e.V.T,e.V.L);break;case"enum":a=0;break;case"message":a=e.V.T().create();break}return[l,a]}scalar(e,t,i){switch(t){case c.INT32:return e.int32();case c.STRING:return e.string();case c.BOOL:return e.bool();case c.DOUBLE:return e.double();case c.FLOAT:return e.float();case c.INT64:return E(e.int64(),i);case c.UINT64:return E(e.uint64(),i);case c.FIXED64:return E(e.fixed64(),i);case c.FIXED32:return e.fixed32();case c.BYTES:return e.bytes();case c.UINT32:return e.uint32();case c.SFIXED32:return e.sfixed32();case c.SFIXED64:return E(e.sfixed64(),i);case c.SINT32:return e.sint32();case c.SINT64:return E(e.sint64(),i)}}};var ae=class{constructor(e){this.info=e}prepare(){if(!this.fields){let e=this.info.fields?this.info.fields.concat():[];this.fields=e.sort((t,i)=>t.no-i.no)}}write(e,t,i){this.prepare();for(let o of this.fields){let l,a,s=o.repeat,d=o.localName;if(o.oneof){let f=e[o.oneof];if(f.oneofKind!==d)continue;l=f[d],a=!0}else l=e[d],a=!1;switch(o.kind){case"scalar":case"enum":let f=o.kind=="enum"?c.INT32:o.T;if(s)if(V(Array.isArray(l)),s==_.PACKED)this.packed(t,f,o.no,l);else for(let b of l)this.scalar(t,f,o.no,b,!0);else l===void 0?V(o.opt):this.scalar(t,f,o.no,l,a||o.opt);break;case"message":if(s){V(Array.isArray(l));for(let b of l)this.message(t,i,o.T(),o.no,b)}else this.message(t,i,o.T(),o.no,l);break;case"map":V(typeof l=="object"&&l!==null);for(let[b,y]of Object.entries(l))this.mapEntry(t,i,o,b,y);break}}let r=i.writeUnknownFields;r!==!1&&(r===!0?p.onWrite:r)(this.info.typeName,e,t)}mapEntry(e,t,i,r,o){e.tag(i.no,u.LengthDelimited),e.fork();let l=r;switch(i.K){case c.INT32:case c.FIXED32:case c.UINT32:case c.SFIXED32:case c.SINT32:l=Number.parseInt(r);break;case c.BOOL:V(r=="true"||r=="false"),l=r=="true";break}switch(this.scalar(e,i.K,1,l,!0),i.V.kind){case"scalar":this.scalar(e,i.V.T,2,o,!0);break;case"enum":this.scalar(e,c.INT32,2,o,!0);break;case"message":this.message(e,t,i.V.T(),2,o);break}e.join()}message(e,t,i,r,o){o!==void 0&&(i.internalBinaryWrite(o,e.tag(r,u.LengthDelimited).fork(),t),e.join())}scalar(e,t,i,r,o){let[l,a,s]=this.scalarInfo(t,r);(!s||o)&&(e.tag(i,l),e[a](r))}packed(e,t,i,r){if(!r.length)return;V(t!==c.BYTES&&t!==c.STRING),e.tag(i,u.LengthDelimited),e.fork();let[,o]=this.scalarInfo(t);for(let l=0;l<r.length;l++)e[o](r[l]);e.join()}scalarInfo(e,t){let i=u.Varint,r,o=t===void 0,l=t===0;switch(e){case c.INT32:r="int32";break;case c.STRING:l=o||!t.length,i=u.LengthDelimited,r="string";break;case c.BOOL:l=t===!1,r="bool";break;case c.UINT32:r="uint32";break;case c.DOUBLE:i=u.Bit64,r="double";break;case c.FLOAT:i=u.Bit32,r="float";break;case c.INT64:l=o||k.from(t).isZero(),r="int64";break;case c.UINT64:l=o||x.from(t).isZero(),r="uint64";break;case c.FIXED64:l=o||x.from(t).isZero(),i=u.Bit64,r="fixed64";break;case c.BYTES:l=o||!t.byteLength,i=u.LengthDelimited,r="bytes";break;case c.FIXED32:i=u.Bit32,r="fixed32";break;case c.SFIXED32:i=u.Bit32,r="sfixed32";break;case c.SFIXED64:l=o||k.from(t).isZero(),i=u.Bit64,r="sfixed64";break;case c.SINT32:r="sint32";break;case c.SINT64:l=o||k.from(t).isZero(),r="sint64";break}return[i,r,o||l]}};function Et(n){let e=n.messagePrototype?Object.create(n.messagePrototype):Object.defineProperty({},oe,{value:n});for(let t of n.fields){let i=t.localName;if(!t.opt)if(t.oneof)e[t.oneof]={oneofKind:void 0};else if(t.repeat)e[i]=[];else switch(t.kind){case"scalar":e[i]=j(t.T,t.L);break;case"enum":e[i]=0;break;case"map":e[i]={};break}}return e}function R(n,e,t){let i,r=t,o;for(let l of n.fields){let a=l.localName;if(l.oneof){let s=r[l.oneof];if(s?.oneofKind==null)continue;if(i=s[a],o=e[l.oneof],o.oneofKind=s.oneofKind,i==null){delete o[a];continue}}else if(i=r[a],o=e,i==null)continue;switch(l.repeat&&(o[a].length=i.length),l.kind){case"scalar":case"enum":if(l.repeat)for(let d=0;d<i.length;d++)o[a][d]=i[d];else o[a]=i;break;case"message":let s=l.T();if(l.repeat)for(let d=0;d<i.length;d++)o[a][d]=s.create(i[d]);else o[a]===void 0?o[a]=s.create(i):s.mergePartial(o[a],i);break;case"map":switch(l.V.kind){case"scalar":case"enum":Object.assign(o[a],i);break;case"message":let d=l.V.T();for(let f of Object.keys(i))o[a][f]=d.create(i[f]);break}break}}}var Ut=Object.getOwnPropertyDescriptors(Object.getPrototypeOf({})),nn=Ut[oe]={},h=class{constructor(e,t,i){this.defaultCheckDepth=16,this.typeName=e,this.fields=t.map(Pt),this.options=i??{},nn.value=this,this.messagePrototype=Object.create(null,Ut),this.refBinReader=new se(this),this.refBinWriter=new ae(this)}create(e){let t=Et(this);return e!==void 0&&R(this,t,e),t}fromBinary(e,t){let i=xt(t);return this.internalBinaryRead(i.readerFactory(e),e.byteLength,i)}toBinary(e,t){let i=Ot(t);return this.internalBinaryWrite(e,i.writerFactory(),i).finish()}internalBinaryWrite(e,t,i){return this.refBinWriter.write(e,t,i),t}internalBinaryRead(e,t,i,r){let o=r??this.create();return this.refBinReader.read(e,o,i,t),o}};var Mt=(t=>(t[t.TAB_NONE=0]="TAB_NONE",t[t.TAB_INTRODUCTION=1]="TAB_INTRODUCTION",t))(Mt||{}),$e=(s=>(s[s.UNKNOWN=0]="UNKNOWN",s[s.UGC_HEADLINE=3]="UGC_HEADLINE",s[s.ACTIVITY=18]="ACTIVITY",s[s.RELATED_RECOMMEND=28]="RELATED_RECOMMEND",s[s.PAY_BAR=29]="PAY_BAR",s[s.SPECIALTAG=37]="SPECIALTAG",s[s.MERCHANDISE=55]="MERCHANDISE",s[s.VIDEO_MENTIONS=63]="VIDEO_MENTIONS",s))($e||{}),Ge=(a=>(a[a.CARD_TYPE_UNKNOWN=0]="CARD_TYPE_UNKNOWN",a[a.AV=1]="AV",a[a.GAME=4]="GAME",a[a.CM_TYPE=5]="CM_TYPE",a[a.LIVE=6]="LIVE",a[a.AI_RECOMMEND=7]="AI_RECOMMEND",a[a.COURSE=11]="COURSE",a))(Ge||{}),Pe=class extends h{constructor(){super("bilibili.app.viewunite.v1.ViewReply",[{no:3,name:"req_user",kind:"message",T:()=>be},{no:5,name:"tab",kind:"message",T:()=>ge},{no:7,name:"cm",kind:"scalar",opt:!0,T:12}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 3:o.reqUser=be.internalBinaryRead(e,e.uint32(),i,o.reqUser);break;case 5:o.tab=ge.internalBinaryRead(e,e.uint32(),i,o.tab);break;case 7:o.cm=e.bytes();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.reqUser&&be.internalBinaryWrite(e.reqUser,t.tag(3,u.LengthDelimited).fork(),i).join(),e.tab&&ge.internalBinaryWrite(e.tab,t.tag(5,u.LengthDelimited).fork(),i).join(),e.cm!==void 0&&t.tag(7,u.LengthDelimited).bytes(e.cm);let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},He=new Pe,Ee=class extends h{constructor(){super("bilibili.app.viewunite.v1.ReqUser",[{no:7,name:"elec_plus_btn",kind:"scalar",opt:!0,T:12}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 7:o.elecPlusBtn=e.bytes();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.elecPlusBtn!==void 0&&t.tag(7,u.LengthDelimited).bytes(e.elecPlusBtn);let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},be=new Ee,Ue=class extends h{constructor(){super("bilibili.app.viewunite.v1.Tab",[{no:1,name:"tab_module",kind:"message",repeat:2,T:()=>we}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.tabModule=[],e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.tabModule.push(we.internalBinaryRead(e,e.uint32(),i));break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){for(let o=0;o<e.tabModule.length;o++)we.internalBinaryWrite(e.tabModule[o],t.tag(1,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},ge=new Ue,Me=class extends h{constructor(){super("bilibili.app.viewunite.v1.TabModule",[{no:1,name:"tab_type",kind:"enum",T:()=>["bilibili.app.viewunite.v1.TabType",Mt]},{no:2,name:"introduction",kind:"message",oneof:"tab",T:()=>Re}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.tabType=0,t.tab={oneofKind:void 0},e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.tabType=e.int32();break;case 2:o.tab={oneofKind:"introduction",introduction:Re.internalBinaryRead(e,e.uint32(),i,o.tab.introduction)};break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.tabType!==0&&t.tag(1,u.Varint).int32(e.tabType),e.tab.oneofKind==="introduction"&&Re.internalBinaryWrite(e.tab.introduction,t.tag(2,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},we=new Me,Ae=class extends h{constructor(){super("bilibili.app.viewunite.v1.IntroductionTab",[{no:2,name:"modules",kind:"message",repeat:2,T:()=>Be}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.modules=[],e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 2:o.modules.push(Be.internalBinaryRead(e,e.uint32(),i));break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){for(let o=0;o<e.modules.length;o++)Be.internalBinaryWrite(e.modules[o],t.tag(2,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},Re=new Ae,De=class extends h{constructor(){super("bilibili.app.viewunite.v1.Module",[{no:1,name:"type",kind:"enum",T:()=>["bilibili.app.viewunite.v1.ModuleType",$e]},{no:5,name:"head_line",kind:"message",oneof:"data",T:()=>ke},{no:22,name:"relates",kind:"message",oneof:"data",T:()=>Ie}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.type=0,t.data={oneofKind:void 0},e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.type=e.int32();break;case 5:o.data={oneofKind:"headLine",headLine:ke.internalBinaryRead(e,e.uint32(),i,o.data.headLine)};break;case 22:o.data={oneofKind:"relates",relates:Ie.internalBinaryRead(e,e.uint32(),i,o.data.relates)};break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.type!==0&&t.tag(1,u.Varint).int32(e.type),e.data.oneofKind==="headLine"&&ke.internalBinaryWrite(e.data.headLine,t.tag(5,u.LengthDelimited).fork(),i).join(),e.data.oneofKind==="relates"&&Ie.internalBinaryWrite(e.data.relates,t.tag(22,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},Be=new De,Ve=class extends h{constructor(){super("bilibili.app.viewunite.v1.Headline",[{no:1,name:"label",kind:"scalar",opt:!0,T:12}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.label=e.bytes();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.label!==void 0&&t.tag(1,u.LengthDelimited).bytes(e.label);let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},ke=new Ve,ve=class extends h{constructor(){super("bilibili.app.viewunite.v1.Relates",[{no:1,name:"cards",kind:"message",repeat:2,T:()=>xe}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.cards=[],e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.cards.push(xe.internalBinaryRead(e,e.uint32(),i));break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){for(let o=0;o<e.cards.length;o++)xe.internalBinaryWrite(e.cards[o],t.tag(1,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},Ie=new ve,Ce=class extends h{constructor(){super("bilibili.app.viewunite.v1.RelateCard",[{no:1,name:"relate_card_type",kind:"enum",T:()=>["bilibili.app.viewunite.v1.RelateCardType",Ge]},{no:11,name:"cm_stock",kind:"scalar",T:12},{no:12,name:"basic_info",kind:"message",T:()=>Te}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.relateCardType=0,t.cmStock=new Uint8Array(0),e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.relateCardType=e.int32();break;case 11:o.cmStock=e.bytes();break;case 12:o.basicInfo=Te.internalBinaryRead(e,e.uint32(),i,o.basicInfo);break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.relateCardType!==0&&t.tag(1,u.Varint).int32(e.relateCardType),e.cmStock.length&&t.tag(11,u.LengthDelimited).bytes(e.cmStock),e.basicInfo&&Te.internalBinaryWrite(e.basicInfo,t.tag(12,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},xe=new Ce,Fe=class extends h{constructor(){super("bilibili.app.viewunite.v1.CardBasicInfo",[{no:4,name:"uri",kind:"scalar",T:9},{no:6,name:"unique_id",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.uri="",t.uniqueId="",e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 4:o.uri=e.string();break;case 6:o.uniqueId=e.string();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.uri!==""&&t.tag(4,u.LengthDelimited).string(e.uri),e.uniqueId!==""&&t.tag(6,u.LengthDelimited).string(e.uniqueId);let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},Te=new Fe;var Se=class extends h{constructor(){super("bilibili.app.viewunite.v1.ViewProgressReq",[{no:1,name:"aid",kind:"scalar",T:3,L:0},{no:2,name:"cid",kind:"scalar",T:3,L:0}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.aid=0n,t.cid=0n,e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.aid=e.int64().toBigInt();break;case 2:o.cid=e.int64().toBigInt();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.aid!==0n&&t.tag(1,u.Varint).int64(e.aid),e.cid!==0n&&t.tag(2,u.Varint).int64(e.cid);let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},At=new Se,Le=class extends h{constructor(){super("bilibili.app.viewunite.v1.ViewProgressReply",[{no:1,name:"video_guide",kind:"message",T:()=>Ne},{no:2,name:"chronos",kind:"message",T:()=>$},{no:4,name:"dm",kind:"scalar",opt:!0,T:12}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.videoGuide=Ne.internalBinaryRead(e,e.uint32(),i,o.videoGuide);break;case 2:o.chronos=$.internalBinaryRead(e,e.uint32(),i,o.chronos);break;case 4:o.dm=e.bytes();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.videoGuide&&Ne.internalBinaryWrite(e.videoGuide,t.tag(1,u.LengthDelimited).fork(),i).join(),e.chronos&&$.internalBinaryWrite(e.chronos,t.tag(2,u.LengthDelimited).fork(),i).join(),e.dm!==void 0&&t.tag(4,u.LengthDelimited).bytes(e.dm);let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},Ke=new Le,We=class extends h{constructor(){super("bilibili.app.viewunite.v1.VideoGuide",[{no:2,name:"video_point",kind:"message",T:()=>Oe}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 2:o.videoPoint=Oe.internalBinaryRead(e,e.uint32(),i,o.videoPoint);break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.videoPoint&&Oe.internalBinaryWrite(e.videoPoint,t.tag(2,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},Ne=new We,_e=class extends h{constructor(){super("bilibili.app.viewunite.v1.VideoViewPoint",[{no:1,name:"points",kind:"message",repeat:2,T:()=>q},{no:3,name:"point_permanent",kind:"scalar",T:8}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.points=[],t.pointPermanent=!1,e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.points.push(q.internalBinaryRead(e,e.uint32(),i));break;case 3:o.pointPermanent=e.bool();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){for(let o=0;o<e.points.length;o++)q.internalBinaryWrite(e.points[o],t.tag(1,u.LengthDelimited).fork(),i).join();e.pointPermanent!==!1&&t.tag(3,u.Varint).bool(e.pointPermanent);let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},Oe=new _e,je=class extends h{constructor(){super("bilibili.app.viewunite.v1.VideoPoint",[{no:1,name:"type",kind:"scalar",T:5},{no:2,name:"from",kind:"scalar",T:3,L:0},{no:3,name:"to",kind:"scalar",T:3,L:0},{no:4,name:"content",kind:"scalar",T:9},{no:5,name:"cover",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.type=0,t.from=0n,t.to=0n,t.content="",t.cover="",e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.type=e.int32();break;case 2:o.from=e.int64().toBigInt();break;case 3:o.to=e.int64().toBigInt();break;case 4:o.content=e.string();break;case 5:o.cover=e.string();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.type!==0&&t.tag(1,u.Varint).int32(e.type),e.from!==0n&&t.tag(2,u.Varint).int64(e.from),e.to!==0n&&t.tag(3,u.Varint).int64(e.to),e.content!==""&&t.tag(4,u.LengthDelimited).string(e.content),e.cover!==""&&t.tag(5,u.LengthDelimited).string(e.cover);let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},q=new je,qe=class extends h{constructor(){super("bilibili.app.viewunite.v1.Chronos",[{no:1,name:"md5",kind:"scalar",T:9},{no:2,name:"file",kind:"scalar",T:9},{no:3,name:"sign",kind:"scalar",opt:!0,T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.md5="",t.file="",e!==void 0&&R(this,t,e),t}internalBinaryRead(e,t,i,r){let o=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,s]=e.tag();switch(a){case 1:o.md5=e.string();break;case 2:o.file=e.string();break;case 3:o.sign=e.string();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${s}) for ${this.typeName}`);let f=e.skip(s);d!==!1&&(d===!0?p.onRead:d)(this.typeName,o,a,s,f)}}return o}internalBinaryWrite(e,t,i){e.md5!==""&&t.tag(1,u.LengthDelimited).string(e.md5),e.file!==""&&t.tag(2,u.LengthDelimited).string(e.file),e.sign!==void 0&&t.tag(3,u.LengthDelimited).string(e.sign);let r=i.writeUnknownFields;return r!==!1&&(r==!0?p.onWrite:r)(this.typeName,e,t),t}},$=new qe;var ze=class extends h{constructor(){super("bilibili.app.view.v1.ViewProgressReply",[{no:1,name:"video_guide",kind:"scalar",opt:!0,T:12},{no:2,name:"chronos",kind:"message",T:()=>$},{no:4,name:"points",kind:"message",repeat:2,T:()=>q},{no:6,name:"point_permanent",kind:"scalar",T:8}])}},Xe=new ze;var Qe=(t=>(t[t.NONE_TYPE=0]="NONE_TYPE",t[t.VIP_GRADUAL_COLOR=60001]="VIP_GRADUAL_COLOR",t))(Qe||{});var st=(s=>(s[s.UNKNOWN=0]="UNKNOWN",s[s.OGV_GRADE=1]="OGV_GRADE",s[s.UP_PROTECTION=2]="UP_PROTECTION",s[s.CM=3]="CM",s[s.UP_SELECTION=4]="UP_SELECTION",s[s.OPERATION=5]="OPERATION",s[s.VOTE=6]="VOTE",s[s.ESPORTS_GRADE=7]="ESPORTS_GRADE",s))(st||{}),tt=class extends h{constructor(){super("bilibili.main.community.reply.v1.MainListReply",[{no:11,name:"cm",kind:"scalar",opt:!0,T:12},{no:14,name:"top_replies",kind:"message",repeat:2,T:()=>on},{no:27,name:"mixed_cards",kind:"scalar",repeat:2,T:12},{no:28,name:"subject_top_cards",kind:"message",repeat:2,T:()=>ln}])}},at=new tt,nt=class extends h{constructor(){super("bilibili.main.community.reply.v1.ReplyInfo",[{no:12,name:"content",kind:"message",T:()=>sn}])}},on=new nt,it=class extends h{constructor(){super("bilibili.main.community.reply.v1.Content",[{no:1,name:"message",kind:"scalar",T:9},{no:5,name:"urls",kind:"map",K:9,V:{kind:"message",T:()=>an}}])}},sn=new it,rt=class extends h{constructor(){super("bilibili.main.community.reply.v1.Url",[{no:1,name:"title",kind:"scalar",T:9},{no:5,name:"app_name",kind:"scalar",T:9},{no:6,name:"app_package_name",kind:"scalar",T:9}])}},an=new rt,ot=class extends h{constructor(){super("bilibili.main.community.reply.v1.SubjectTopCard",[{no:1,name:"type",kind:"enum",T:()=>["bilibili.main.community.reply.v1.Type",st]}])}},ln=new ot;var vt;function Ft(n,e){return vt??=un(),vt.optimizeMediaUri(n,e||"upos-sz-mirrorcos.bilivideo.com")}function un(){let n=["upos-sz-mirror14b.bilivideo.com"],e=[".mountaintoys.cn"],t=["mcdn","302ppio","bcache"],i=/^https?:\/\/(?:upos-\w+-(?!302)[^/]+|(?:upos|proxy)-tf-[^/]+)\.(?:bilivideo|akamaized)\.(?:com|net)\/upgcxcode/,r=/^https?:\/\/(?:(?:\d{1,3}\.){3}\d{1,3}|[^/]+\.mcdn\.bilivideo\.(?:cn|com|net))(?::\d{1,5})?\/v\d\/resource/,o=/^upos-\w+-mirror(?!cos|ali)/,l={MIRROR:1,PCDN:2,OS:3,MCDN:4,UNKNOWN:5};function a(m){let w=m.hostname,I=m.pathname,T=m.href;if(I.startsWith("/upgcxcode/")){let O=m.searchParams.get("os")||"";return n.includes(w)||t.includes(O)?"PCDN":i.test(T)?w.includes("mirror")?"MIRROR":"OS":"PCDN"}return r.test(T)?"MCDN":e.some(O=>w.endsWith(O))&&I.startsWith("/v1/resource/")?(B.info(`[Bilibili] Forcing proxy for CDN url: ${m}`),"MCDN"):(B.info(`[Bilibili] Unknown CDN type, url: ${m}`),"UNKNOWN")}function s(m,w){return m.protocol="http:",m.port="",m.host=w,m.href}function d(m){let w=new URL("http://proxy-tf-all-ws.bilivideo.com/");return w.searchParams.set("url",m.href),w.href}function f(m,w,I){return w==="PCDN"||w==="MIRROR"&&o.test(m.hostname)?s(m,I):w==="MCDN"?d(m):m.href}function b(m,w){let I="base_url"in m,T=I?[m.base_url,...m.backup_url]:[m.baseUrl,...m.backupUrl],[O,...C]=T.map(U=>{let D=new URL(U),N=a(D);return{url:f(D,N,w),priority:l[N]}}).sort((U,D)=>U.priority-D.priority).map(({url:U})=>U);I?(m.base_url=O,m.backup_url=C):(m.baseUrl=O,m.backupUrl=C)}function y(m){let w=m.searchParams.get("player_preload");if(!w)return null;try{return JSON.parse(w)}catch{return null}}function A(m,w){if(!m?.startsWith("bilibili:"))return m;let I=new URL(m),T=y(I);if(!T?.dash)return m;let{video:O,audio:C,dolby:U,solution:D}=T.dash;return Array.isArray(O)&&O.forEach(N=>b(N,w)),Array.isArray(C)&&C.forEach(N=>b(N,w)),Array.isArray(U?.audio)&&U.audio.forEach(N=>b(N,w)),D&&Object.values(D).forEach(N=>{Array.isArray(N?.video)&&N.video.forEach(Ht=>b(Ht,w))}),I.searchParams.set("player_preload",JSON.stringify(T)),I.href}return{optimizeMediaUri:A,optimizeMediaResource:b}}var St=(n,e)=>{let t=He.fromBinary(n.response.bodyBytes);return t.cm=void 0,t.reqUser&&(t.reqUser.elecPlusBtn=void 0),t.tab?.tabModule.forEach(i=>{i.tab.oneofKind==="introduction"&&(i.tab.introduction.modules=cn(i.tab.introduction.modules,n.argument.optimizeCdn,n.argument.cdnHost))}),n.response.bodyBytes=biliPatchPlayerIcon(He.toBinary(t),JSON.parse($persistentStore.read("bili_play_icon")||"null")||{}),e()};function cn(n,e,t){let i=[18,29,37,55,63];return n.filter(r=>i.includes(r.type)?!1:(r.type===3&&r.data.oneofKind==="headLine"?r.data.headLine.label=void 0:r.type===28&&r.data.oneofKind==="relates"&&(r.data.relates.cards=fn(r.data.relates.cards,e,t)),!0))}function fn(n,e,t){let i=[4,5,6,7,11];return n.filter(r=>i.includes(r.relateCardType)||r.cmStock.length||r.basicInfo?.uniqueId?!1:(e&&r.basicInfo&&(r.basicInfo.uri=Ft(r.basicInfo.uri,t)),!0))}var qt=(n,e)=>{let t=at.fromBinary(n.response.bodyBytes);t.cm=void 0,t.mixedCards.length=0;let i=[3,5];if(t.subjectTopCards=t.subjectTopCards.filter(r=>!i.includes(r.type)),n.argument.purifyComment){let r=/https:\/\/b23\.tv\/(?:cm|mall)/,o=/淘宝|某宝|天猫|京东|狗东|拼多多|饿了么|美团|转转|妙界|神气小鹿/;t.topReplies=t.topReplies.filter(l=>{let a=l.content?.urls||{},s=l.content?.message||"";return!Object.keys(a).some(d=>r.test(d))&&!r.test(s)&&!o.test(s)})}return n.response.bodyBytes=at.toBinary(t),e()};var ct=async(n,e)=>(await le(n),e());async function le(n,e=2){let{method:t,url:i,headers:r,bodyBytes:o}=n.request,l=new URL(i),a=["grpc.biliapi.net","app.bilibili.com"],s=a.indexOf(l.hostname),d=Math.min(s+e,a.length);for(let f=s;f<d;f++){l.hostname=a[f];let b={method:t,url:l.toString(),headers:r,body:o,timeout:3};try{let y=await n.fetch(b);if(y.status===200&&y.bodyBytes){n.response.headers=y.headers,n.response.bodyBytes=y.bodyBytes,n.response.trailers=y.trailers;return}B.info("[Bilibili] Invalid response",{method:b.method,url:b.url,status:y.status,headers:y.headers,body:y.bodyBytes})}catch(y){B.info("[Bilibili]",y,{method:b.method,url:b.url})}}B.error("[Bilibili] All hosts failed",{method:n.method,url:n.request.url}),K(1)}function biliPatchPlayerIcon(buf, urls) {
  if (!urls || !urls.drag_left_png || !urls.middle_png || !urls.drag_right_png) return buf;
  try {
    function readV(a, i) {
      var n = 0, s = 0, c;
      do { c = a[i++]; n += (c & 127) * Math.pow(2, s); s += 7; } while (c & 128);
      return [n, i];
    }
    function varint(n) {
      var a = [];
      n = Number(n) >>> 0;
      while (n > 127) { a.push((n & 127) | 128); n = Math.floor(n / 128); }
      a.push(n); return a;
    }
    function fields(a) {
      var out = [], i = 0;
      while (i < a.length) {
        var start = i, k, q;
        q = readV(a, i); k = q[0]; i = q[1];
        var no = Math.floor(k / 8), wt = k & 7, ds = i, de;
        if (wt === 0) { q = readV(a, i); i = q[1]; de = i; }
        else if (wt === 1) { de = i + 8; i = de; }
        else if (wt === 2) { q = readV(a, i); i = q[1]; ds = i; de = i + q[0]; if (de > a.length) return out; i = de; }
        else if (wt === 5) { de = i + 4; i = de; }
        else return out;
        out.push({ no: no, wt: wt, start: start, ds: ds, de: de, end: i });
      }
      return out;
    }
    function concat(parts) {
      var len = 0; parts.forEach(function (p) { len += p.length; });
      var out = new Uint8Array(len), off = 0;
      parts.forEach(function (p) { out.set(p, off); off += p.length; });
      return out;
    }
    function encLen(no, payload) {
      var h = varint(no * 8 + 2), l = varint(payload.length);
      return concat([new Uint8Array(h), new Uint8Array(l), payload]);
    }
    function utf8(s) {
      var out = [];
      for (var i = 0; i < s.length; i++) {
        var c = s.charCodeAt(i);
        if (c < 128) out.push(c);
        else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
        else out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
      }
      return new Uint8Array(out);
    }
    function replaceNested(msg, fieldNo, patch) {
      var fs = fields(msg), found = false, out = [];
      fs.forEach(function (f) {
        if (f.no === fieldNo && f.wt === 2) { out.push(encLen(fieldNo, patch(msg.subarray(f.ds, f.de)))); found = true; }
        else out.push(msg.subarray(f.start, f.end));
      });
      if (!found) out.push(encLen(fieldNo, patch(new Uint8Array(0))));
      return concat(out);
    }
    function patchIcon(icon) {
      var fs = fields(icon), out = [], values = { 5: urls.drag_left_png, 6: urls.middle_png, 7: urls.drag_right_png }, seen = {};
      fs.forEach(function (f) {
        if (f.wt === 2 && values[f.no] !== undefined) { out.push(encLen(f.no, utf8(values[f.no]))); seen[f.no] = true; }
        else out.push(icon.subarray(f.start, f.end));
      });
      [5, 6, 7].forEach(function (no) { if (!seen[no]) out.push(encLen(no, utf8(values[no]))); });
      return concat(out);
    }
    // ViewReply field 1=view_base; ViewBase field 5=config; Config field 2=player_icon.
    return replaceNested(buf, 1, function (viewBase) {
      return replaceNested(viewBase, 5, function (config) {
        return replaceNested(config, 2, patchIcon);
      });
    });
  } catch (_) { return buf; }
}

// 开启「优化评论区加载」时，View 和 MainList 都在这里直接返回。
// 只处理取回的详情及评论预加载字段，网络请求和原有净化逻辑保持不变。
const biliDirectView = (() => {
  const he=F, P=B;
  /* LIKE_SHARED_BEGIN */
function biliLikeWire(raw, route, fx) {
  if (!raw || !raw.length) return raw;
  function vi(n) {
    if (!Number.isSafeInteger(n) || n < 0) throw Error('uint');
    const a = [];
    while (n >= 128) { a.push(128 + n%128); n = Math.floor(n/128); }
    a.push(n); return new Uint8Array(a);
  }
  function join(chunks) {
    const out = new Uint8Array(chunks.reduce((n, s) => n + s.length, 0));
    let p = 0;
    for (const s of chunks) { out.set(s,p); p += s.length; }
    return out;
  }
  function parts(a) {
    let i=0;
    function read() {
      let v=0, m=1;
      for (let n=0; n<10 && i<a.length; n++) {
        const c=a[i++]; v += (c&127)*m;
        if (c<128) return v;
        m *= 128;
      }
      throw Error('varint');
    }
    const fields=[];
    while (i<a.length) {
      const start=i, k=read(), num=Math.floor(k/8), wt=k%8;
      if (!num || num>536870911) throw Error('tag');
      let value;
      if (wt===0) value=read();
      else if (wt===1) i+=8;
      else if (wt===5) i+=4;
      else if (wt===2) {
        const n=read(); if (n>a.length-i) throw Error('len');
        value=a.subarray(i,i+n); i+=n;
      } else throw Error('wire');
      if (i>a.length) throw Error('short');
      fields.push({num,wt,value,raw:a.subarray(start,i)});
    }
    return fields;
  }
  function field(no, wt, value) {
    return wt===0 ? join([vi(no*8),vi(value)]) : join([vi(no*8+2),vi(value.length),value]);
  }
  function set(a,no,v) {
    const wt=typeof v==='number'?0:2, chunks=[];
    for (const f of parts(a)) {
      if (f.num!==no) chunks.push(f.raw);
      else if (f.wt!==wt) throw Error('type changed');
    }
    chunks.push(field(no,wt,v)); return join(chunks);
  }
  // 数组路径只遍历原本存在的容器；只有明确为点赞的叶子消息可以新建。
  function descend(a, path, fn, create) {
    if (!path.length) return fn(a);
    const key=path[0], chunks=[];
    let found=false, dirty=false;
    for (const f of parts(a)) {
      if (Array.isArray(key) ? !key.includes(f.num) : key!==f.num) { chunks.push(f.raw); continue; }
      // 一个新版本的同级组件不能让其他合法的按钮一起回退。
      if (f.wt!==2) { if (create) throw Error('type changed'); chunks.push(f.raw); continue; }
      found=true;
      let next;
      try { next=descend(f.value,path.slice(1),fn,create); }
      catch (e) { if (create) throw e; next=f.value; }
      if (next===f.value) chunks.push(f.raw);
      else { chunks.push(field(f.num,2,next)); dirty=true; }
    }
    if (create && !found) {
      chunks.push(field(key,2,descend(new Uint8Array(0),path.slice(1),fn,true)));
      dirty=true;
    }
    return dirty ? join(chunks) : a;
  }
  const ascii = s => Uint8Array.from(s, c => c.charCodeAt(0));
  const video=ascii(fx.video), dynamic=ascii(fx.dynamic);
  const cut = a => set(a,2,video);
  function button(a) {
    const fs=parts(a);
    // 缺省 type 时仅接受有明确 like oneof 的按钮；不推断其他按钮的类别。
    const types=fs.filter(f=>f.num===3);
    const like=types.length ? types.every(f=>f.wt===0 && f.value===1) :
      fs.some(f=>f.num===6 && f.wt===2);
    if (!like || fs.some(f=>f.num===7 || (f.num===1 && f.value))) return a;
    return descend(a,[6],cut,true);
  }
  function detail(view) {
    // ViewReply.tab → introduction.modules → king_position → king_pos/extend。
    return descend(view,[5,1,2,2],mod=>{
      const position=bar=>descend(bar,[[1,2]],button);
      const result=descend(mod,[4],position);
      if (result!==mod) return result;
      // 仅在明确标为 KING_POSITION 的模块内兼容变更的容器号；
      // 第二道检查是同一个按钮同时存在 LIKE 的 type 和 like 扩展。
      const fields=parts(mod);
      if (!fields.some(f=>f.num===1 && f.wt===0 && f.value===5)) return mod;
      for (const child of fields) {
        if (child.wt!==2 || child.num===4) continue;
        try {
          const anchored=parts(child.value).some(f=>{
            if (f.wt!==2 || (f.num!==1 && f.num!==2)) return false;
            const b=parts(f.value);
            return b.some(x=>x.num===3 && x.value===1) && b.some(x=>x.num===6 && x.wt===2);
          });
          if (anchored) return descend(mod,[child.num],position);
        } catch (_) { /* not the native action row */ }
      }
      return mod;
    });
  }
  function legacy(view) {
    // 旧详情的用户装扮和已下发的图标动画字段保持一致，不新增图标或改点赞结果。
    const withGarb=descend(view,[36],v=>set(v,1,video),true);
    return descend(withGarb,[58],v=>set(v,3,video));
  }
  function stat(a) {
    // ModuleStat.like_info.animation.proc + like_icon_id；is_like 属于另一个字段。
    return descend(a,[4,1],v=>set(set(v,2,dynamic),4,fx.id),true);
  }
  function dynModule(a) {
    const r=descend(a,[[9,21]],stat);
    return descend(r,[20,1],stat);
  }
  // MainListReply.effects(12).preloading(1). 仅在列表里有评论、游标或已有预下载描述时处理。
  // 必须和点赞成功 JSON 的 suc_pic 完全相同；iOS 以 URL 定位本地 SVGA。
  if (route==='reply.v1.Reply/MainList') {
    try{console.log('[BILI-COMMENT] MainList commentPlay='+fx.commentPlay+' fx.video='+fx.video+
      ' marker='+!!fx.commentPlay);}catch(_){}
    if (!parts(raw).some(f=>f.wt===2 && [1,2,3,4,5,6,12,14].includes(f.num))) {
      try{console.log('[BILI-COMMENT] MainList bail=no-fields');}catch(_){}
      return raw;
    }
    const commentSrc=fx.commentPlay ? ascii(fx.commentVideo) : video;
    return descend(raw,[12],v=>set(v,1,commentSrc),true);
  }
  if (route==='viewunite.v1.View/View') return detail(raw);
  if (route==='viewunite.v1.View/ArcRefresh') return descend(raw,[5],cut,true);
  // StoryReply.storyCardWrappers[].videoCard.viewContent，绝不改 playData。
  if (route==='viewunite.v1.View/Story') return descend(raw,[1,1,2],detail);
  if (route==='view.v1.View/View') return legacy(raw);
  if (route==='view.v1.View/FeedView') return descend(raw,[1,1],v=>v.length ? legacy(v) : v);
  if (route.startsWith('dynamic.v2.Dynamic/')) return descend(raw,route.endsWith('Personal')?[1,3]:[1,1,3],dynModule);
  return raw;
}

function biliLikeCache(n,olderRequest=false) {
  try {
    const arg=(typeof $argument==='object' && $argument) || n.argument || {};
    const norm=v=>v==null?'':String(v).replace(/["']/g,'').trim();
    // like-v1/v2 的请求端没有传此参数；只在该路径复用皮肤脚本已激活的部件。
    // 显式留空、0、切换主题、没有缓存，均不得兜底到旧装扮。
    const legacy=olderRequest && !Object.prototype.hasOwnProperty.call(arg,'likeEffect');
    const setting=norm(arg.likeEffect);
    if (!legacy && (!setting || setting==='0')) return;
    const fx=JSON.parse($persistentStore.read('bili_like_v1') || 'null');
    const token=legacy ? norm(fx && fx.token) : /^(?:主题|跟随主题)$/.test(setting)?norm(arg.likeTheme):setting;
    if (!token || token==='0') return;
    const valid=u=>typeof u==='string' && /^https:\/\/i\d+\.hdslb\.com\/bfs\/garb\/[\w./-]+\.(?:bin|svga)$/i.test(u);
    if (!fx || token!==fx.token || !Number.isSafeInteger(fx.id) || fx.id<1 || !valid(fx.video) || !valid(fx.dynamic)) return;
    fx.commentPlay=norm(arg.commentCDN)==='i0.hdslb.com' && fx.video.startsWith('https://i0.hdslb.com/');
    // 评论动画走 i1 镜像换缓存键（App 缓存忽略 query）；fx.video 保持 i0 原 URL 供详情/动态用。
    fx.commentVideo=fx.commentPlay ? 'https://i1.hdslb.com/'+fx.video.slice('https://i0.hdslb.com/'.length)+'?bili_comment_play=7' : fx.video;
    try{const note='[BILI-COMMENT] cache commentCDN='+norm(arg.commentCDN)+' commentPlay='+fx.commentPlay+' fx.video='+fx.video;
      if (globalThis.__biliCommentDiag!==note){globalThis.__biliCommentDiag=note;console.log(note);}}catch(_){}
    return fx;
  } catch (_) { return null; }
}
// Native video detail. 仅重封被改动的帧，尾帧和其他帧原样保留。
async function biliDetailFrames(n, next, route, fx, extra) {
  const input=n.response.bodyBytes;
  if (!input || input.length<5 || typeof input.subarray!=='function') return;
  const segments=[];
  for (let i=0; i<input.length;) {
    if (i+5>input.length || segments.length>=64) return;
    const flag=input[i], len=input[i+1]*16777216+input[i+2]*65536+input[i+3]*256+input[i+4];
    const end=i+5+len;
    if (end>input.length || ![0,1,128].includes(flag)) return;
    segments.push(input.subarray(i,end)); i=end;
  }
  let replaced=false, ran=false;
  const chunks=[];
  for (const frame of segments) {
    if (frame[0]===128 || frame.length===5) { chunks.push(frame); continue; }
    let raw=frame.subarray(5);
    if (frame[0]===1) {
      try { raw=he(raw); } catch (_) { chunks.push(frame); continue; }
    }
    if (!raw || !raw.length || typeof raw.subarray!=='function') { chunks.push(frame); continue; }
    let base=raw;
    if (!extra && !ran) {
      // 不让已知字段的旧解码器失败导致整个装扮逻辑被跳过。
      ran=true; n.response.bodyBytes=raw;
      try { await next(); base=n.response.bodyBytes || raw; }
      catch (_) { base=raw; P.debug('[BiliLike v2] fallback: original view'); }
    }
    let out=base;
    try {
      out=biliLikeWire(base,route,fx);
      if (out===base && base!==raw) {
        // 某些版本的上游序列化会丢掉旧 schema 不认识的模块。只有原包确有可改按钮才回退。
        const direct=biliLikeWire(raw,route,fx);
        if (direct!==raw) out=direct;
      }
    } catch (_) { P.debug('[BiliLike v2] unknown video layout'); }
    if (out===raw) { chunks.push(frame); continue; }
    const result=new Uint8Array(out.length+5);
    new DataView(result.buffer).setUint32(1,out.length,false); result.set(out,5);
    chunks.push(result); replaced=true;
  }
  if (!replaced) { if (ran) n.response.bodyBytes=input; return; }
  if (chunks.length===1) { n.response.bodyBytes=chunks[0]; return; }
  const joined=new Uint8Array(chunks.reduce((s,x)=>s+x.length,0)); let pos=0;
  for (const chunk of chunks) { joined.set(chunk,pos); pos+=chunk.length; }
  n.response.bodyBytes=joined;
}
  /* LIKE_SHARED_END */
  return async function(n,next) {
    const comment=n.request.url.endsWith('/bilibili.main.community.reply.v1.Reply/MainList');
    // 未更新到 v4 的旧模块没有评论动作回包规则，避免只预载不播放。
    const fx=biliLikeCache(n,!comment);
    const opts=(typeof $argument==='object' && $argument) || n.argument || {};
    if (!fx || (comment && String(opts.commentLike)!=='1')) return v(n,next);
    return biliDetailFrames(n,next,comment?'reply.v1.Reply/MainList':'viewunite.v1.View/View',fx,false);
  };
})();

var M=new Y({matchPath:gt});M.post("viewunite.v1.View/View",ct,biliDirectView,St);M.post("v1.Reply/MainList",ct,biliDirectView,qt);var ft=new X;ft.use(ht).use(bt).use(M.routes()).use(M.notFound());ft.run();
