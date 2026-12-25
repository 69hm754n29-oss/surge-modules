// Built at: 2026/12/10 22:23:41
var X=n=>async(e,t)=>{let i=r=>async()=>{let s=r===n.length?t:n[r];if(s)return await s(e,i(r+1))};return i(0)()};function fe(n){return n instanceof Uint8Array}function vn(n){return typeof n!="object"||n===null?String(n):n instanceof Error?`${n.toString()} ${JSON.stringify({stack:n.stack})}`:Array.isArray(n)?JSON.stringify(n):typeof n.toString=="function"&&n.toString!==Object.prototype.toString?n.toString():JSON.stringify(n)}function An(){let n="";return typeof $environment<"u"&&$environment["device-model"]?n=$environment["device-model"]:typeof $loon<"u"&&(n=$loon),n}function he(n){return $utils.ungzip(n)}var Un=(s=>(s[s.DEBUG=1]="DEBUG",s[s.INFO=2]="INFO",s[s.WARN=3]="WARN",s[s.ERROR=4]="ERROR",s[s.OFF=5]="OFF",s))(Un||{}),P=class{static level=4;static setLevel(e){this.level=Number(e)||Un[e.toUpperCase()]||4}static log(...e){console.log(e.map(t=>vn(t)).join(" "))}static debug(...e){this.level>1||this.log("[DEBUG]",...e)}static info(...e){this.level>2||this.log("[INFO]",...e)}static warn(...e){this.level>3||this.log("[WARN]",...e)}static error(...e){this.level>4||this.log("[ERROR]",...e)}};var z=class extends Error{constructor(t,i=`Process exited with code ${t}`){super(i);this.code=t}code;name="Exit";toString(){return`[${this.name}] ${this.message}`}},Y=class extends Error{name="Abort"};var F=class{static createInstance(){if(typeof $loon<"u")return new ye;if(typeof $task<"u")throw new Error("QuantumultX is not supported");return new $}request;response;state={};argument={};#e;get url(){return this.#e||(this.#e=new URL(this.request.url)),this.#e}get path(){return this.url.pathname}get method(){return this.request.method}constructor(){this.request=this.createRequest(typeof $request<"u"?$request:null),this.response=this.createResponse(typeof $response<"u"?$response:null)}getJSON(e){let t=this.getVal(e);return t?JSON.parse(t):null}setJSON(e,t){this.setVal(e,JSON.stringify(t))}exit(){$done({})}onerror(e){if(e instanceof Y){this.state.type="abort";return}if(this.state.type="exit",e instanceof z){e.code!==0&&P.error(e.toString());return}P.error(e,this.toString())}end(){let e=this.state.type;e==="response"?this.done(this.response):e==="fakeResponse"?this.done({response:this.response}):e==="request"?this.done(this.request):e==="abort"?this.abort():this.exit()}toString(){let{method:e,url:t}=this.request,{status:i,body:r}=this.response;return JSON.stringify({method:e,url:t,status:i,body:r})}},$=class extends F{createRequest(e){return Object.create(e,{bodyBytes:{get(){return this.body},set(t){this.body=t}}})}createResponse(e){return Object.create(e,{bodyBytes:{get(){return this.body},set(t){this.body=t}}})}setupArgument(e){if(Object.assign(this.argument,e),typeof $argument=="string")try{Object.assign(this.argument,JSON.parse($argument))}catch(t){P.log(t)}}getVal(e){return $persistentStore.read(e)}setVal(e,t){$persistentStore.write(t,e)}fetch(e){let{method:t,body:i,timeout:r=5,...s}=e;return new Promise((l,a)=>{$httpClient[t.toLowerCase()]({...s,body:i,"binary-mode":fe(i),timeout:r},(o,d,m)=>{if(o)return a(o);l(this.createResponse({...d,body:m}))})})}notify(e="",t="",i="",r={}){let{openUrl:s,clipboard:l,mediaUrl:a,dismiss:o,sound:d=!0}=r,m={url:s,text:l,"media-url":a,"auto-dismiss":o,sound:d};s?m.action="open-url":l&&(m.action="clipboard"),$notification.post(e,t,i,m)}done(e){$done({...e})}abort(){$done({abort:!0})}},ye=class extends ${createResponse(e){return Object.create(e,{bodyBytes:{get(){return this.body},set(t){this.body=t}},trailers:{get(){return this.h2_trailers},set(t){this.h2_trailers=t}}})}setupArgument(e){super.setupArgument(e),typeof $argument=="object"&&Object.assign(this.argument,$argument)}fetch(e){return e.timeout=(e.timeout??5)*1e3,e.alpn="h2",e.policy&&(e.node=e.policy),super.fetch(e)}notify(e="",t="",i="",r={}){let{openUrl:s,mediaUrl:l,clipboard:a,delay:o}=r,d={openUrl:s,mediaUrl:l,clipboard:a};$notification.post(e,t,i,d,o)}abort(){$done()}};var J=class{middleware=[];use(e){return this.middleware.push(e),this}run(){let e=F.createInstance();X(this.middleware)(e).catch(t=>e.onerror(t)).finally(()=>e.end())}};var Nn=(n,e)=>e().then(()=>{n.state.type="response"});var Dn=async(n,e)=>{let t=n.response.bodyBytes;n.response.bodyBytes=t[0]?he(t.subarray(5)):t.subarray(5),await e(),t=n.response.bodyBytes;let i=t.length,r=new Uint8Array(5+i);r[0]=0,r[1]=i>>>24,r[2]=i>>>16&255,r[3]=i>>>8&255,r[4]=i&255,r.set(t,5),n.response.bodyBytes=r};var En=(n,e)=>(t,i)=>(t.setupArgument(n),e?.switchKeys&&e.switchKeys.forEach(r=>{t.argument[r]=!!(t.argument[r]&&t.argument[r]!=="#")}),P.setLevel(String(t.argument.logLevel)),P.debug("[Argument]",t.argument),i());var On=En({displayUpList:"show",purifyComment:!0,optimizeCdn:!1,cdnHost:""},{switchKeys:["optimizeCdn"]}),be=(n,e)=>{n.state.biliVariant="universal",n.state.biliVersion=0;let i=(n.request.headers["user-agent"]||"").match(/bili-(?<variant>[^/]+)\/(?<version>\d+)/);return i?.groups&&(n.state.biliVariant=i.groups.variant,n.state.biliVersion=Number(i.groups.version)),e()};var W=class{path;methods;stack;constructor(e,t,i){this.path=e,this.methods=t,this.stack=i}};var Ei=(n,e)=>e.path===n.path,Mn=(n,e)=>e.request.url.endsWith(n.path);var Z=class{stack=[];matchPath;constructor(e={}){this.matchPath=e.matchPath||Ei}use(...e){return this.register("",[],e)}get(e,...t){return this.register(e,["GET"],t)}post(e,...t){return this.register(e,["POST"],t)}routes(){return(e,t)=>{let i=this.match(e);if(!i.route)return t();e.state.route=!0;let r=i.pathAndMethod.flatMap(s=>s.stack);return X(r)(e,t)}}notFound(){return(e,t)=>t().then(()=>{if(!e.state.route)throw new Error("Unexpected request")})}match(e){let t={path:[],pathAndMethod:[],route:!1};for(let i of this.stack)(i.path===""||this.matchPath(i,e))&&(t.path.push(i),(i.methods.length===0||i.methods.includes(e.method))&&(t.pathAndMethod.push(i),i.methods.length>0&&(t.route=!0)));return t}register(e,t,i){if(Array.isArray(e))for(let r of e)this.stack.push(new W(r,t,i));else this.stack.push(new W(e,t,i));return this}};var f;(function(n){n.symbol=Symbol.for("protobuf-ts/unknown"),n.onRead=(t,i,r,s,l)=>{(e(i)?i[n.symbol]:i[n.symbol]=[]).push({no:r,wireType:s,data:l})},n.onWrite=(t,i,r)=>{for(let{no:s,wireType:l,data:a}of n.list(i))r.tag(s,l).raw(a)},n.list=(t,i)=>{if(e(t)){let r=t[n.symbol];return i?r.filter(s=>s.no==i):r}return[]},n.last=(t,i)=>n.list(t,i).slice(-1)[0];let e=t=>t&&Array.isArray(t[n.symbol])})(f||(f={}));var u;(function(n){n[n.Varint=0]="Varint",n[n.Bit64=1]="Bit64",n[n.LengthDelimited=2]="LengthDelimited",n[n.StartGroup=3]="StartGroup",n[n.EndGroup=4]="EndGroup",n[n.Bit32=5]="Bit32"})(u||(u={}));function Cn(){let n=0,e=0;for(let i=0;i<28;i+=7){let r=this.buf[this.pos++];if(n|=(r&127)<<i,(r&128)==0)return this.assertBounds(),[n,e]}let t=this.buf[this.pos++];if(n|=(t&15)<<28,e=(t&112)>>4,(t&128)==0)return this.assertBounds(),[n,e];for(let i=3;i<=31;i+=7){let r=this.buf[this.pos++];if(e|=(r&127)<<i,(r&128)==0)return this.assertBounds(),[n,e]}throw new Error("invalid varint")}function ee(n,e,t){for(let s=0;s<28;s=s+7){let l=n>>>s,a=!(!(l>>>7)&&e==0),o=(a?l|128:l)&255;if(t.push(o),!a)return}let i=n>>>28&15|(e&7)<<4,r=e>>3!=0;if(t.push((r?i|128:i)&255),!!r){for(let s=3;s<31;s=s+7){let l=e>>>s,a=!!(l>>>7),o=(a?l|128:l)&255;if(t.push(o),!a)return}t.push(e>>>31&1)}}var Q=65536*65536;function ge(n){let e=n[0]=="-";e&&(n=n.slice(1));let t=1e6,i=0,r=0;function s(l,a){let o=Number(n.slice(l,a));r*=t,i=i*t+o,i>=Q&&(r=r+(i/Q|0),i=i%Q)}return s(-24,-18),s(-18,-12),s(-12,-6),s(-6),[e,i,r]}function te(n,e){if(e>>>0<=2097151)return""+(Q*e+(n>>>0));let t=n&16777215,i=(n>>>24|e<<8)>>>0&16777215,r=e>>16&65535,s=t+i*6777216+r*6710656,l=i+r*8147497,a=r*2,o=1e7;s>=o&&(l+=Math.floor(s/o),s%=o),l>=o&&(a+=Math.floor(l/o),l%=o);function d(m,g){let k=m?String(m):"";return g?"0000000".slice(k.length)+k:k}return d(a,0)+d(l,a)+d(s,1)}function we(n,e){if(n>=0){for(;n>127;)e.push(n&127|128),n=n>>>7;e.push(n)}else{for(let t=0;t<9;t++)e.push(n&127|128),n=n>>7;e.push(1)}}function Sn(){let n=this.buf[this.pos++],e=n&127;if((n&128)==0)return this.assertBounds(),e;if(n=this.buf[this.pos++],e|=(n&127)<<7,(n&128)==0)return this.assertBounds(),e;if(n=this.buf[this.pos++],e|=(n&127)<<14,(n&128)==0)return this.assertBounds(),e;if(n=this.buf[this.pos++],e|=(n&127)<<21,(n&128)==0)return this.assertBounds(),e;n=this.buf[this.pos++],e|=(n&15)<<28;for(let t=5;(n&128)!==0&&t<10;t++)n=this.buf[this.pos++];if((n&128)!=0)throw new Error("invalid varint");return this.assertBounds(),e>>>0}var y;function Oi(){let n=new DataView(new ArrayBuffer(8));y=globalThis.BigInt!==void 0&&typeof n.getBigInt64=="function"&&typeof n.getBigUint64=="function"&&typeof n.setBigInt64=="function"&&typeof n.setBigUint64=="function"?{MIN:BigInt("-9223372036854775808"),MAX:BigInt("9223372036854775807"),UMIN:BigInt("0"),UMAX:BigInt("18446744073709551615"),C:BigInt,V:n}:void 0}Oi();function Ln(n){if(!n)throw new Error("BigInt unavailable, see https://github.com/timostamm/protobuf-ts/blob/v1.0.8/MANUAL.md#bigint-support")}var _n=/^-?[0-9]+$/,ie=4294967296,ne=2147483648,re=class{constructor(e,t){this.lo=e|0,this.hi=t|0}isZero(){return this.lo==0&&this.hi==0}toNumber(){let e=this.hi*ie+(this.lo>>>0);if(!Number.isSafeInteger(e))throw new Error("cannot convert to safe number");return e}},B=class n extends re{static from(e){if(y)switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=="")throw new Error("string is no integer");e=y.C(e);case"number":if(e===0)return this.ZERO;e=y.C(e);case"bigint":if(!e)return this.ZERO;if(e<y.UMIN)throw new Error("signed value for ulong");if(e>y.UMAX)throw new Error("ulong too large");return y.V.setBigUint64(0,e,!0),new n(y.V.getInt32(0,!0),y.V.getInt32(4,!0))}else switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=e.trim(),!_n.test(e))throw new Error("string is no integer");let[t,i,r]=ge(e);if(t)throw new Error("signed value for ulong");return new n(i,r);case"number":if(e==0)return this.ZERO;if(!Number.isSafeInteger(e))throw new Error("number is no integer");if(e<0)throw new Error("signed value for ulong");return new n(e,e/ie)}throw new Error("unknown value "+typeof e)}toString(){return y?this.toBigInt().toString():te(this.lo,this.hi)}toBigInt(){return Ln(y),y.V.setInt32(0,this.lo,!0),y.V.setInt32(4,this.hi,!0),y.V.getBigUint64(0,!0)}};B.ZERO=new B(0,0);var x=class n extends re{static from(e){if(y)switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=="")throw new Error("string is no integer");e=y.C(e);case"number":if(e===0)return this.ZERO;e=y.C(e);case"bigint":if(!e)return this.ZERO;if(e<y.MIN)throw new Error("signed long too small");if(e>y.MAX)throw new Error("signed long too large");return y.V.setBigInt64(0,e,!0),new n(y.V.getInt32(0,!0),y.V.getInt32(4,!0))}else switch(typeof e){case"string":if(e=="0")return this.ZERO;if(e=e.trim(),!_n.test(e))throw new Error("string is no integer");let[t,i,r]=ge(e);if(t){if(r>ne||r==ne&&i!=0)throw new Error("signed long too small")}else if(r>=ne)throw new Error("signed long too large");let s=new n(i,r);return t?s.negate():s;case"number":if(e==0)return this.ZERO;if(!Number.isSafeInteger(e))throw new Error("number is no integer");return e>0?new n(e,e/ie):new n(-e,-e/ie).negate()}throw new Error("unknown value "+typeof e)}isNegative(){return(this.hi&ne)!==0}negate(){let e=~this.hi,t=this.lo;return t?t=~t+1:e+=1,new n(t,e)}toString(){if(y)return this.toBigInt().toString();if(this.isNegative()){let e=this.negate();return"-"+te(e.lo,e.hi)}return te(this.lo,this.hi)}toBigInt(){return Ln(y),y.V.setInt32(0,this.lo,!0),y.V.setInt32(4,this.hi,!0),y.V.getBigInt64(0,!0)}};x.ZERO=new x(0,0);var Fn={readUnknownField:!0,readerFactory:n=>new Re(n)};function Wn(n){return n?Object.assign(Object.assign({},Fn),n):Fn}var Re=class{constructor(e,t){this.varint64=Cn,this.uint32=Sn,this.buf=e,this.len=e.length,this.pos=0,this.view=new DataView(e.buffer,e.byteOffset,e.byteLength),this.textDecoder=t??new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0})}tag(){let e=this.uint32(),t=e>>>3,i=e&7;if(t<=0||i<0||i>5)throw new Error("illegal tag: field no "+t+" wire type "+i);return[t,i]}skip(e){let t=this.pos;switch(e){case u.Varint:for(;this.buf[this.pos++]&128;);break;case u.Bit64:this.pos+=4;case u.Bit32:this.pos+=4;break;case u.LengthDelimited:let i=this.uint32();this.pos+=i;break;case u.StartGroup:let r;for(;(r=this.tag()[1])!==u.EndGroup;)this.skip(r);break;default:throw new Error("cant skip wire type "+e)}return this.assertBounds(),this.buf.subarray(t,this.pos)}assertBounds(){if(this.pos>this.len)throw new RangeError("premature EOF")}int32(){return this.uint32()|0}sint32(){let e=this.uint32();return e>>>1^-(e&1)}int64(){return new x(...this.varint64())}uint64(){return new B(...this.varint64())}sint64(){let[e,t]=this.varint64(),i=-(e&1);return e=(e>>>1|(t&1)<<31)^i,t=t>>>1^i,new x(e,t)}bool(){let[e,t]=this.varint64();return e!==0||t!==0}fixed32(){return this.view.getUint32((this.pos+=4)-4,!0)}sfixed32(){return this.view.getInt32((this.pos+=4)-4,!0)}fixed64(){return new B(this.sfixed32(),this.sfixed32())}sfixed64(){return new x(this.sfixed32(),this.sfixed32())}float(){return this.view.getFloat32((this.pos+=4)-4,!0)}double(){return this.view.getFloat64((this.pos+=8)-8,!0)}bytes(){let e=this.uint32(),t=this.pos;return this.pos+=e,this.assertBounds(),this.buf.subarray(t,t+e)}string(){return this.textDecoder.decode(this.bytes())}};function M(n,e){if(!n)throw new Error(e)}var Mi=34028234663852886e22,Ci=-34028234663852886e22,Si=4294967295,Li=2147483647,_i=-2147483648;function se(n){if(typeof n!="number")throw new Error("invalid int 32: "+typeof n);if(!Number.isInteger(n)||n>Li||n<_i)throw new Error("invalid int 32: "+n)}function ke(n){if(typeof n!="number")throw new Error("invalid uint 32: "+typeof n);if(!Number.isInteger(n)||n>Si||n<0)throw new Error("invalid uint 32: "+n)}function jn(n){if(typeof n!="number")throw new Error("invalid float 32: "+typeof n);if(Number.isFinite(n)&&(n>Mi||n<Ci))throw new Error("invalid float 32: "+n)}var qn={writeUnknownFields:!0,writerFactory:()=>new xe};function Kn(n){return n?Object.assign(Object.assign({},qn),n):qn}var xe=class{constructor(e){this.stack=[],this.textEncoder=e??new TextEncoder,this.chunks=[],this.buf=[]}finish(){this.chunks.push(new Uint8Array(this.buf));let e=0;for(let r=0;r<this.chunks.length;r++)e+=this.chunks[r].length;let t=new Uint8Array(e),i=0;for(let r=0;r<this.chunks.length;r++)t.set(this.chunks[r],i),i+=this.chunks[r].length;return this.chunks=[],t}fork(){return this.stack.push({chunks:this.chunks,buf:this.buf}),this.chunks=[],this.buf=[],this}join(){let e=this.finish(),t=this.stack.pop();if(!t)throw new Error("invalid state, fork stack empty");return this.chunks=t.chunks,this.buf=t.buf,this.uint32(e.byteLength),this.raw(e)}tag(e,t){return this.uint32((e<<3|t)>>>0)}raw(e){return this.buf.length&&(this.chunks.push(new Uint8Array(this.buf)),this.buf=[]),this.chunks.push(e),this}uint32(e){for(ke(e);e>127;)this.buf.push(e&127|128),e=e>>>7;return this.buf.push(e),this}int32(e){return se(e),we(e,this.buf),this}bool(e){return this.buf.push(e?1:0),this}bytes(e){return this.uint32(e.byteLength),this.raw(e)}string(e){let t=this.textEncoder.encode(e);return this.uint32(t.byteLength),this.raw(t)}float(e){jn(e);let t=new Uint8Array(4);return new DataView(t.buffer).setFloat32(0,e,!0),this.raw(t)}double(e){let t=new Uint8Array(8);return new DataView(t.buffer).setFloat64(0,e,!0),this.raw(t)}fixed32(e){ke(e);let t=new Uint8Array(4);return new DataView(t.buffer).setUint32(0,e,!0),this.raw(t)}sfixed32(e){se(e);let t=new Uint8Array(4);return new DataView(t.buffer).setInt32(0,e,!0),this.raw(t)}sint32(e){return se(e),e=(e<<1^e>>31)>>>0,we(e,this.buf),this}sfixed64(e){let t=new Uint8Array(8),i=new DataView(t.buffer),r=x.from(e);return i.setInt32(0,r.lo,!0),i.setInt32(4,r.hi,!0),this.raw(t)}fixed64(e){let t=new Uint8Array(8),i=new DataView(t.buffer),r=B.from(e);return i.setInt32(0,r.lo,!0),i.setInt32(4,r.hi,!0),this.raw(t)}int64(e){let t=x.from(e);return ee(t.lo,t.hi,this.buf),this}sint64(e){let t=x.from(e),i=t.hi>>31,r=t.lo<<1^i,s=(t.hi<<1|t.lo>>>31)^i;return ee(r,s,this.buf),this}uint64(e){let t=B.from(e);return ee(t.lo,t.hi,this.buf),this}};var oe=Symbol.for("protobuf-ts/message-type");function Ie(n){let e=!1,t=[];for(let i=0;i<n.length;i++){let r=n.charAt(i);r=="_"?e=!0:/\d/.test(r)?(t.push(r),e=!0):e?(t.push(r.toUpperCase()),e=!1):i==0?t.push(r.toLowerCase()):t.push(r)}return t.join("")}var p;(function(n){n[n.DOUBLE=1]="DOUBLE",n[n.FLOAT=2]="FLOAT",n[n.INT64=3]="INT64",n[n.UINT64=4]="UINT64",n[n.INT32=5]="INT32",n[n.FIXED64=6]="FIXED64",n[n.FIXED32=7]="FIXED32",n[n.BOOL=8]="BOOL",n[n.STRING=9]="STRING",n[n.BYTES=12]="BYTES",n[n.UINT32=13]="UINT32",n[n.SFIXED32=15]="SFIXED32",n[n.SFIXED64=16]="SFIXED64",n[n.SINT32=17]="SINT32",n[n.SINT64=18]="SINT64"})(p||(p={}));var A;(function(n){n[n.BIGINT=0]="BIGINT",n[n.STRING=1]="STRING",n[n.NUMBER=2]="NUMBER"})(A||(A={}));var j;(function(n){n[n.NO=0]="NO",n[n.PACKED=1]="PACKED",n[n.UNPACKED=2]="UNPACKED"})(j||(j={}));function Gn(n){var e,t,i,r;return n.localName=(e=n.localName)!==null&&e!==void 0?e:Ie(n.name),n.jsonName=(t=n.jsonName)!==null&&t!==void 0?t:Ie(n.name),n.repeat=(i=n.repeat)!==null&&i!==void 0?i:j.NO,n.opt=(r=n.opt)!==null&&r!==void 0?r:n.repeat||n.oneof?!1:n.kind=="message",n}function U(n,e){switch(e){case A.BIGINT:return n.toBigInt();case A.NUMBER:return n.toNumber();default:return n.toString()}}function q(n,e=A.STRING){switch(n){case p.BOOL:return!1;case p.UINT64:case p.FIXED64:return U(B.ZERO,e);case p.INT64:case p.SFIXED64:case p.SINT64:return U(x.ZERO,e);case p.DOUBLE:case p.FLOAT:return 0;case p.BYTES:return new Uint8Array(0);case p.STRING:return"";default:return 0}}var ae=class{constructor(e){this.info=e}prepare(){var e;if(!this.fieldNoToField){let t=(e=this.info.fields)!==null&&e!==void 0?e:[];this.fieldNoToField=new Map(t.map(i=>[i.no,i]))}}read(e,t,i,r){this.prepare();let s=r===void 0?e.len:e.pos+r;for(;e.pos<s;){let[l,a]=e.tag(),o=this.fieldNoToField.get(l);if(!o){let k=i.readUnknownField;if(k=="throw")throw new Error(`Unknown field ${l} (wire type ${a}) for ${this.info.typeName}`);let E=e.skip(a);k!==!1&&(k===!0?f.onRead:k)(this.info.typeName,t,l,a,E);continue}let d=t,m=o.repeat,g=o.localName;switch(o.oneof&&(d=d[o.oneof],d.oneofKind!==g&&(d=t[o.oneof]={oneofKind:g})),o.kind){case"scalar":case"enum":let k=o.kind=="enum"?p.INT32:o.T,E=o.kind=="scalar"?o.L:void 0;if(m){let I=d[g];if(a==u.LengthDelimited&&k!=p.STRING&&k!=p.BYTES){let V=e.uint32()+e.pos;for(;e.pos<V;)I.push(this.scalar(e,k,E))}else I.push(this.scalar(e,k,E))}else d[g]=this.scalar(e,k,E);break;case"message":if(m){let I=d[g],V=o.T().internalBinaryRead(e,e.uint32(),i);I.push(V)}else d[g]=o.T().internalBinaryRead(e,e.uint32(),i,d[g]);break;case"map":let[h,b]=this.mapEntry(o,e,i);d[g][h]=b;break}}}mapEntry(e,t,i){let r=t.uint32(),s=t.pos+r,l,a;for(;t.pos<s;){let[o,d]=t.tag();switch(o){case 1:e.K==p.BOOL?l=t.bool().toString():l=this.scalar(t,e.K,A.STRING);break;case 2:switch(e.V.kind){case"scalar":a=this.scalar(t,e.V.T,e.V.L);break;case"enum":a=t.int32();break;case"message":a=e.V.T().internalBinaryRead(t,t.uint32(),i);break}break;default:throw new Error(`Unknown field ${o} (wire type ${d}) in map entry for ${this.info.typeName}#${e.name}`)}}if(l===void 0){let o=q(e.K);l=e.K==p.BOOL?o.toString():o}if(a===void 0)switch(e.V.kind){case"scalar":a=q(e.V.T,e.V.L);break;case"enum":a=0;break;case"message":a=e.V.T().create();break}return[l,a]}scalar(e,t,i){switch(t){case p.INT32:return e.int32();case p.STRING:return e.string();case p.BOOL:return e.bool();case p.DOUBLE:return e.double();case p.FLOAT:return e.float();case p.INT64:return U(e.int64(),i);case p.UINT64:return U(e.uint64(),i);case p.FIXED64:return U(e.fixed64(),i);case p.FIXED32:return e.fixed32();case p.BYTES:return e.bytes();case p.UINT32:return e.uint32();case p.SFIXED32:return e.sfixed32();case p.SFIXED64:return U(e.sfixed64(),i);case p.SINT32:return e.sint32();case p.SINT64:return U(e.sint64(),i)}}};var le=class{constructor(e){this.info=e}prepare(){if(!this.fields){let e=this.info.fields?this.info.fields.concat():[];this.fields=e.sort((t,i)=>t.no-i.no)}}write(e,t,i){this.prepare();for(let s of this.fields){let l,a,o=s.repeat,d=s.localName;if(s.oneof){let m=e[s.oneof];if(m.oneofKind!==d)continue;l=m[d],a=!0}else l=e[d],a=!1;switch(s.kind){case"scalar":case"enum":let m=s.kind=="enum"?p.INT32:s.T;if(o)if(M(Array.isArray(l)),o==j.PACKED)this.packed(t,m,s.no,l);else for(let g of l)this.scalar(t,m,s.no,g,!0);else l===void 0?M(s.opt):this.scalar(t,m,s.no,l,a||s.opt);break;case"message":if(o){M(Array.isArray(l));for(let g of l)this.message(t,i,s.T(),s.no,g)}else this.message(t,i,s.T(),s.no,l);break;case"map":M(typeof l=="object"&&l!==null);for(let[g,k]of Object.entries(l))this.mapEntry(t,i,s,g,k);break}}let r=i.writeUnknownFields;r!==!1&&(r===!0?f.onWrite:r)(this.info.typeName,e,t)}mapEntry(e,t,i,r,s){e.tag(i.no,u.LengthDelimited),e.fork();let l=r;switch(i.K){case p.INT32:case p.FIXED32:case p.UINT32:case p.SFIXED32:case p.SINT32:l=Number.parseInt(r);break;case p.BOOL:M(r=="true"||r=="false"),l=r=="true";break}switch(this.scalar(e,i.K,1,l,!0),i.V.kind){case"scalar":this.scalar(e,i.V.T,2,s,!0);break;case"enum":this.scalar(e,p.INT32,2,s,!0);break;case"message":this.message(e,t,i.V.T(),2,s);break}e.join()}message(e,t,i,r,s){s!==void 0&&(i.internalBinaryWrite(s,e.tag(r,u.LengthDelimited).fork(),t),e.join())}scalar(e,t,i,r,s){let[l,a,o]=this.scalarInfo(t,r);(!o||s)&&(e.tag(i,l),e[a](r))}packed(e,t,i,r){if(!r.length)return;M(t!==p.BYTES&&t!==p.STRING),e.tag(i,u.LengthDelimited),e.fork();let[,s]=this.scalarInfo(t);for(let l=0;l<r.length;l++)e[s](r[l]);e.join()}scalarInfo(e,t){let i=u.Varint,r,s=t===void 0,l=t===0;switch(e){case p.INT32:r="int32";break;case p.STRING:l=s||!t.length,i=u.LengthDelimited,r="string";break;case p.BOOL:l=t===!1,r="bool";break;case p.UINT32:r="uint32";break;case p.DOUBLE:i=u.Bit64,r="double";break;case p.FLOAT:i=u.Bit32,r="float";break;case p.INT64:l=s||x.from(t).isZero(),r="int64";break;case p.UINT64:l=s||B.from(t).isZero(),r="uint64";break;case p.FIXED64:l=s||B.from(t).isZero(),i=u.Bit64,r="fixed64";break;case p.BYTES:l=s||!t.byteLength,i=u.LengthDelimited,r="bytes";break;case p.FIXED32:i=u.Bit32,r="fixed32";break;case p.SFIXED32:i=u.Bit32,r="sfixed32";break;case p.SFIXED64:l=s||x.from(t).isZero(),i=u.Bit64,r="sfixed64";break;case p.SINT32:r="sint32";break;case p.SINT64:l=s||x.from(t).isZero(),r="sint64";break}return[i,r,s||l]}};function Hn(n){let e=n.messagePrototype?Object.create(n.messagePrototype):Object.defineProperty({},oe,{value:n});for(let t of n.fields){let i=t.localName;if(!t.opt)if(t.oneof)e[t.oneof]={oneofKind:void 0};else if(t.repeat)e[i]=[];else switch(t.kind){case"scalar":e[i]=q(t.T,t.L);break;case"enum":e[i]=0;break;case"map":e[i]={};break}}return e}function w(n,e,t){let i,r=t,s;for(let l of n.fields){let a=l.localName;if(l.oneof){let o=r[l.oneof];if(o?.oneofKind==null)continue;if(i=o[a],s=e[l.oneof],s.oneofKind=o.oneofKind,i==null){delete s[a];continue}}else if(i=r[a],s=e,i==null)continue;switch(l.repeat&&(s[a].length=i.length),l.kind){case"scalar":case"enum":if(l.repeat)for(let d=0;d<i.length;d++)s[a][d]=i[d];else s[a]=i;break;case"message":let o=l.T();if(l.repeat)for(let d=0;d<i.length;d++)s[a][d]=o.create(i[d]);else s[a]===void 0?s[a]=o.create(i):o.mergePartial(s[a],i);break;case"map":switch(l.V.kind){case"scalar":case"enum":Object.assign(s[a],i);break;case"message":let d=l.V.T();for(let m of Object.keys(i))s[a][m]=d.create(i[m]);break}break}}}var Xn=Object.getOwnPropertyDescriptors(Object.getPrototypeOf({})),Fi=Xn[oe]={},c=class{constructor(e,t,i){this.defaultCheckDepth=16,this.typeName=e,this.fields=t.map(Gn),this.options=i??{},Fi.value=this,this.messagePrototype=Object.create(null,Xn),this.refBinReader=new ae(this),this.refBinWriter=new le(this)}create(e){let t=Hn(this);return e!==void 0&&w(this,t,e),t}fromBinary(e,t){let i=Wn(t);return this.internalBinaryRead(i.readerFactory(e),e.byteLength,i)}toBinary(e,t){let i=Kn(t);return this.internalBinaryWrite(e,i.writerFactory(),i).finish()}internalBinaryWrite(e,t,i){return this.refBinWriter.write(e,t,i),t}internalBinaryRead(e,t,i,r){let s=r??this.create();return this.refBinReader.read(e,s,i,t),s}};var Be=class extends c{constructor(){super("bilibili.playershared.VodInfo",[{no:5,name:"stream_list",kind:"message",repeat:2,T:()=>de},{no:6,name:"dash_audio",kind:"message",repeat:2,T:()=>K},{no:7,name:"dolby",kind:"message",T:()=>Le},{no:9,name:"loss_less_item",kind:"message",T:()=>_e},{no:14,name:"solution",kind:"map",K:9,V:{kind:"message",T:()=>Ki}}])}},zn=new Be,Pe=class extends c{constructor(){super("bilibili.playershared.Stream",[{no:2,name:"dash_video",kind:"message",oneof:"content",T:()=>Yn},{no:3,name:"segment_video",kind:"message",oneof:"content",T:()=>Wi},{no:4,name:"multi_dash_video",kind:"message",oneof:"content",T:()=>qi}])}},de=new Pe;var Ve=class extends c{constructor(){super("bilibili.playershared.DashVideo",[{no:1,name:"base_url",kind:"scalar",T:9},{no:2,name:"backup_url",kind:"scalar",repeat:2,T:9}])}},Yn=new Ve,Te=class extends c{constructor(){super("bilibili.playershared.SegmentVideo",[{no:1,name:"segment",kind:"message",repeat:2,T:()=>ji}])}},Wi=new Te,ve=class extends c{constructor(){super("bilibili.playershared.ResponseUrl",[{no:4,name:"base_url",kind:"scalar",T:9},{no:5,name:"backup_url",kind:"scalar",repeat:2,T:9}])}},ji=new ve,Ae=class extends c{constructor(){super("bilibili.playershared.MultiDashVideo",[{no:1,name:"dash_videos",kind:"message",repeat:2,T:()=>Yn}])}},qi=new Ae,Ue=class extends c{constructor(){super("bilibili.playershared.DashItem",[{no:2,name:"base_url",kind:"scalar",T:9},{no:3,name:"backup_url",kind:"scalar",repeat:2,T:9}])}},K=new Ue,Ne=class extends c{constructor(){super("bilibili.playershared.DolbyItem",[{no:2,name:"audio",kind:"message",repeat:2,T:()=>K}])}},Le=new Ne,De=class extends c{constructor(){super("bilibili.playershared.LossLessItem",[{no:1,name:"is_lossless_audio",kind:"scalar",T:8},{no:2,name:"audio",kind:"message",T:()=>K},{no:3,name:"need_vip",kind:"scalar",T:8}])}},_e=new De,Ee=class extends c{constructor(){super("bilibili.playershared.StreamSolution",[{no:1,name:"stream_list",kind:"message",repeat:2,T:()=>de}])}},Ki=new Ee,Oe=class extends c{constructor(){super("bilibili.playershared.PlayArcConf",[{no:1,name:"arc_confs",kind:"map",K:5,V:{kind:"message",T:()=>ce}}])}},$n=new Oe,Me=class extends c{constructor(){super("bilibili.playershared.ArcConf",[{no:1,name:"is_support",kind:"scalar",T:8},{no:2,name:"disabled",kind:"scalar",T:8},{no:3,name:"extra_content",kind:"message",T:()=>Gi},{no:4,name:"unsupport_scene",kind:"scalar",repeat:2,T:12}])}},ce=new Me,Ce=class extends c{constructor(){super("bilibili.playershared.ExtraContent",[{no:1,name:"disable_reason",kind:"scalar",T:9},{no:2,name:"disable_code",kind:"scalar",T:3,L:0}])}},Gi=new Ce;var Se=class extends c{constructor(){super("bilibili.playershared.ViewInfo",[{no:2,name:"prompt_bar",kind:"scalar",opt:!0,T:12}])}},Jn=new Se;var Fe=class extends c{constructor(){super("bilibili.app.playerunite.v1.PlayViewUniteReply",[{no:1,name:"vod_info",kind:"message",T:()=>zn},{no:2,name:"play_arc_conf",kind:"message",T:()=>$n},{no:9,name:"view_info",kind:"message",T:()=>Jn}])}},We=new Fe;var je=class extends c{constructor(){super("bilibili.app.playurl.v1.PlayViewReply",[{no:1,name:"video_info",kind:"message",T:()=>Hi},{no:5,name:"play_arc",kind:"message",T:()=>Xi}])}},Ge=new je,qe=class extends c{constructor(){super("bilibili.app.playurl.v1.VideoInfo",[{no:5,name:"stream_list",kind:"message",repeat:2,T:()=>de},{no:6,name:"dash_audio",kind:"message",repeat:2,T:()=>K},{no:7,name:"dolby",kind:"message",T:()=>Le},{no:9,name:"loss_less_item",kind:"message",T:()=>_e}])}},Hi=new qe,Ke=class extends c{constructor(){super("bilibili.app.playurl.v1.PlayArcConf",[{no:1,name:"background_play_conf",kind:"message",T:()=>ce},{no:3,name:"cast_conf",kind:"message",T:()=>ce}])}},Xi=new Ke;var He=class extends c{constructor(){super("bilibili.pgc.gateway.player.v2.PlayViewReply",[{no:5,name:"view_info",kind:"message",T:()=>zi},{no:6,name:"play_ext_conf",kind:"message",T:()=>Yi}])}},$e=new He,Xe=class extends c{constructor(){super("bilibili.pgc.gateway.player.v2.ViewInfo",[{no:8,name:"try_watch_prompt_bar",kind:"scalar",opt:!0,T:12}])}},zi=new Xe,ze=class extends c{constructor(){super("bilibili.pgc.gateway.player.v2.PlayAbilityExtConf",[{no:1,name:"allow_close_subtitle",kind:"scalar",T:8},{no:3,name:"cast_tips",kind:"message",T:()=>$i}])}},Yi=new ze,Ye=class extends c{constructor(){super("bilibili.pgc.gateway.player.v2.CastTips",[{no:1,name:"code",kind:"scalar",T:5},{no:2,name:"message",kind:"scalar",T:9}])}},$i=new Ye;var Zn=(t=>(t[t.TAB_NONE=0]="TAB_NONE",t[t.TAB_INTRODUCTION=1]="TAB_INTRODUCTION",t))(Zn||{}),Pt=(o=>(o[o.UNKNOWN=0]="UNKNOWN",o[o.UGC_HEADLINE=3]="UGC_HEADLINE",o[o.ACTIVITY=18]="ACTIVITY",o[o.RELATED_RECOMMEND=28]="RELATED_RECOMMEND",o[o.PAY_BAR=29]="PAY_BAR",o[o.SPECIALTAG=37]="SPECIALTAG",o[o.MERCHANDISE=55]="MERCHANDISE",o[o.VIDEO_MENTIONS=63]="VIDEO_MENTIONS",o))(Pt||{}),Vt=(a=>(a[a.CARD_TYPE_UNKNOWN=0]="CARD_TYPE_UNKNOWN",a[a.AV=1]="AV",a[a.GAME=4]="GAME",a[a.CM_TYPE=5]="CM_TYPE",a[a.LIVE=6]="LIVE",a[a.AI_RECOMMEND=7]="AI_RECOMMEND",a[a.COURSE=11]="COURSE",a))(Vt||{}),at=class extends c{constructor(){super("bilibili.app.viewunite.v1.ViewReply",[{no:3,name:"req_user",kind:"message",T:()=>Je},{no:5,name:"tab",kind:"message",T:()=>Ze},{no:7,name:"cm",kind:"scalar",opt:!0,T:12}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 3:s.reqUser=Je.internalBinaryRead(e,e.uint32(),i,s.reqUser);break;case 5:s.tab=Ze.internalBinaryRead(e,e.uint32(),i,s.tab);break;case 7:s.cm=e.bytes();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.reqUser&&Je.internalBinaryWrite(e.reqUser,t.tag(3,u.LengthDelimited).fork(),i).join(),e.tab&&Ze.internalBinaryWrite(e.tab,t.tag(5,u.LengthDelimited).fork(),i).join(),e.cm!==void 0&&t.tag(7,u.LengthDelimited).bytes(e.cm);let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},Tt=new at,lt=class extends c{constructor(){super("bilibili.app.viewunite.v1.ReqUser",[{no:7,name:"elec_plus_btn",kind:"scalar",opt:!0,T:12}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 7:s.elecPlusBtn=e.bytes();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.elecPlusBtn!==void 0&&t.tag(7,u.LengthDelimited).bytes(e.elecPlusBtn);let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},Je=new lt,dt=class extends c{constructor(){super("bilibili.app.viewunite.v1.Tab",[{no:1,name:"tab_module",kind:"message",repeat:2,T:()=>Qe}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.tabModule=[],e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.tabModule.push(Qe.internalBinaryRead(e,e.uint32(),i));break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){for(let s=0;s<e.tabModule.length;s++)Qe.internalBinaryWrite(e.tabModule[s],t.tag(1,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},Ze=new dt,ct=class extends c{constructor(){super("bilibili.app.viewunite.v1.TabModule",[{no:1,name:"tab_type",kind:"enum",T:()=>["bilibili.app.viewunite.v1.TabType",Zn]},{no:2,name:"introduction",kind:"message",oneof:"tab",T:()=>et}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.tabType=0,t.tab={oneofKind:void 0},e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.tabType=e.int32();break;case 2:s.tab={oneofKind:"introduction",introduction:et.internalBinaryRead(e,e.uint32(),i,s.tab.introduction)};break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.tabType!==0&&t.tag(1,u.Varint).int32(e.tabType),e.tab.oneofKind==="introduction"&&et.internalBinaryWrite(e.tab.introduction,t.tag(2,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},Qe=new ct,ut=class extends c{constructor(){super("bilibili.app.viewunite.v1.IntroductionTab",[{no:2,name:"modules",kind:"message",repeat:2,T:()=>S}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.modules=[],e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 2:s.modules.push(S.internalBinaryRead(e,e.uint32(),i));break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){for(let s=0;s<e.modules.length;s++)S.internalBinaryWrite(e.modules[s],t.tag(2,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},et=new ut,pt=class extends c{constructor(){super("bilibili.app.viewunite.v1.Module",[{no:1,name:"type",kind:"enum",T:()=>["bilibili.app.viewunite.v1.ModuleType",Pt]},{no:5,name:"head_line",kind:"message",oneof:"data",T:()=>tt},{no:22,name:"relates",kind:"message",oneof:"data",T:()=>nt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.type=0,t.data={oneofKind:void 0},e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.type=e.int32();break;case 5:s.data={oneofKind:"headLine",headLine:tt.internalBinaryRead(e,e.uint32(),i,s.data.headLine)};break;case 22:s.data={oneofKind:"relates",relates:nt.internalBinaryRead(e,e.uint32(),i,s.data.relates)};break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.type!==0&&t.tag(1,u.Varint).int32(e.type),e.data.oneofKind==="headLine"&&tt.internalBinaryWrite(e.data.headLine,t.tag(5,u.LengthDelimited).fork(),i).join(),e.data.oneofKind==="relates"&&nt.internalBinaryWrite(e.data.relates,t.tag(22,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},S=new pt,mt=class extends c{constructor(){super("bilibili.app.viewunite.v1.Headline",[{no:1,name:"label",kind:"scalar",opt:!0,T:12}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.label=e.bytes();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.label!==void 0&&t.tag(1,u.LengthDelimited).bytes(e.label);let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},tt=new mt,ft=class extends c{constructor(){super("bilibili.app.viewunite.v1.Relates",[{no:1,name:"cards",kind:"message",repeat:2,T:()=>L}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.cards=[],e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.cards.push(L.internalBinaryRead(e,e.uint32(),i));break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){for(let s=0;s<e.cards.length;s++)L.internalBinaryWrite(e.cards[s],t.tag(1,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},nt=new ft,ht=class extends c{constructor(){super("bilibili.app.viewunite.v1.RelateCard",[{no:1,name:"relate_card_type",kind:"enum",T:()=>["bilibili.app.viewunite.v1.RelateCardType",Vt]},{no:11,name:"cm_stock",kind:"scalar",T:12},{no:12,name:"basic_info",kind:"message",T:()=>it}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.relateCardType=0,t.cmStock=new Uint8Array(0),e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.relateCardType=e.int32();break;case 11:s.cmStock=e.bytes();break;case 12:s.basicInfo=it.internalBinaryRead(e,e.uint32(),i,s.basicInfo);break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.relateCardType!==0&&t.tag(1,u.Varint).int32(e.relateCardType),e.cmStock.length&&t.tag(11,u.LengthDelimited).bytes(e.cmStock),e.basicInfo&&it.internalBinaryWrite(e.basicInfo,t.tag(12,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},L=new ht,yt=class extends c{constructor(){super("bilibili.app.viewunite.v1.CardBasicInfo",[{no:4,name:"uri",kind:"scalar",T:9},{no:6,name:"unique_id",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.uri="",t.uniqueId="",e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 4:s.uri=e.string();break;case 6:s.uniqueId=e.string();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.uri!==""&&t.tag(4,u.LengthDelimited).string(e.uri),e.uniqueId!==""&&t.tag(6,u.LengthDelimited).string(e.uniqueId);let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},it=new yt,bt=class extends c{constructor(){super("bilibili.app.viewunite.v1.AIRelateAsyncReply",[{no:1,name:"cm",kind:"scalar",opt:!0,T:12},{no:2,name:"module",kind:"message",T:()=>rt}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.cm=e.bytes();break;case 2:s.module=rt.internalBinaryRead(e,e.uint32(),i,s.module);break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.cm!==void 0&&t.tag(1,u.LengthDelimited).bytes(e.cm),e.module&&rt.internalBinaryWrite(e.module,t.tag(2,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},vt=new bt,gt=class extends c{constructor(){super("bilibili.app.viewunite.v1.AsyncModule",[{no:1,name:"modules",kind:"message",repeat:2,T:()=>S}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.modules=[],e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.modules.push(S.internalBinaryRead(e,e.uint32(),i));break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){for(let s=0;s<e.modules.length;s++)S.internalBinaryWrite(e.modules[s],t.tag(1,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},rt=new gt,wt=class extends c{constructor(){super("bilibili.app.viewunite.v1.RelatesFeedReply",[{no:1,name:"relates",kind:"message",repeat:2,T:()=>L}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.relates=[],e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.relates.push(L.internalBinaryRead(e,e.uint32(),i));break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){for(let s=0;s<e.relates.length;s++)L.internalBinaryWrite(e.relates[s],t.tag(1,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},At=new wt;var Rt=class extends c{constructor(){super("bilibili.app.viewunite.v1.ViewProgressReply",[{no:1,name:"video_guide",kind:"message",T:()=>st},{no:2,name:"chronos",kind:"message",T:()=>H},{no:4,name:"dm",kind:"scalar",opt:!0,T:12}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.videoGuide=st.internalBinaryRead(e,e.uint32(),i,s.videoGuide);break;case 2:s.chronos=H.internalBinaryRead(e,e.uint32(),i,s.chronos);break;case 4:s.dm=e.bytes();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.videoGuide&&st.internalBinaryWrite(e.videoGuide,t.tag(1,u.LengthDelimited).fork(),i).join(),e.chronos&&H.internalBinaryWrite(e.chronos,t.tag(2,u.LengthDelimited).fork(),i).join(),e.dm!==void 0&&t.tag(4,u.LengthDelimited).bytes(e.dm);let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},Ut=new Rt,kt=class extends c{constructor(){super("bilibili.app.viewunite.v1.VideoGuide",[{no:2,name:"video_point",kind:"message",T:()=>ot}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 2:s.videoPoint=ot.internalBinaryRead(e,e.uint32(),i,s.videoPoint);break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.videoPoint&&ot.internalBinaryWrite(e.videoPoint,t.tag(2,u.LengthDelimited).fork(),i).join();let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},st=new kt,xt=class extends c{constructor(){super("bilibili.app.viewunite.v1.VideoViewPoint",[{no:1,name:"points",kind:"message",repeat:2,T:()=>G},{no:3,name:"point_permanent",kind:"scalar",T:8}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.points=[],t.pointPermanent=!1,e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.points.push(G.internalBinaryRead(e,e.uint32(),i));break;case 3:s.pointPermanent=e.bool();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){for(let s=0;s<e.points.length;s++)G.internalBinaryWrite(e.points[s],t.tag(1,u.LengthDelimited).fork(),i).join();e.pointPermanent!==!1&&t.tag(3,u.Varint).bool(e.pointPermanent);let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},ot=new xt,It=class extends c{constructor(){super("bilibili.app.viewunite.v1.VideoPoint",[{no:1,name:"type",kind:"scalar",T:5},{no:2,name:"from",kind:"scalar",T:3,L:0},{no:3,name:"to",kind:"scalar",T:3,L:0},{no:4,name:"content",kind:"scalar",T:9},{no:5,name:"cover",kind:"scalar",T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.type=0,t.from=0n,t.to=0n,t.content="",t.cover="",e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.type=e.int32();break;case 2:s.from=e.int64().toBigInt();break;case 3:s.to=e.int64().toBigInt();break;case 4:s.content=e.string();break;case 5:s.cover=e.string();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.type!==0&&t.tag(1,u.Varint).int32(e.type),e.from!==0n&&t.tag(2,u.Varint).int64(e.from),e.to!==0n&&t.tag(3,u.Varint).int64(e.to),e.content!==""&&t.tag(4,u.LengthDelimited).string(e.content),e.cover!==""&&t.tag(5,u.LengthDelimited).string(e.cover);let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},G=new It,Bt=class extends c{constructor(){super("bilibili.app.viewunite.v1.Chronos",[{no:1,name:"md5",kind:"scalar",T:9},{no:2,name:"file",kind:"scalar",T:9},{no:3,name:"sign",kind:"scalar",opt:!0,T:9}])}create(e){let t=globalThis.Object.create(this.messagePrototype);return t.md5="",t.file="",e!==void 0&&w(this,t,e),t}internalBinaryRead(e,t,i,r){let s=r??this.create(),l=e.pos+t;for(;e.pos<l;){let[a,o]=e.tag();switch(a){case 1:s.md5=e.string();break;case 2:s.file=e.string();break;case 3:s.sign=e.string();break;default:let d=i.readUnknownField;if(d==="throw")throw new globalThis.Error(`Unknown field ${a} (wire type ${o}) for ${this.typeName}`);let m=e.skip(o);d!==!1&&(d===!0?f.onRead:d)(this.typeName,s,a,o,m)}}return s}internalBinaryWrite(e,t,i){e.md5!==""&&t.tag(1,u.LengthDelimited).string(e.md5),e.file!==""&&t.tag(2,u.LengthDelimited).string(e.file),e.sign!==void 0&&t.tag(3,u.LengthDelimited).string(e.sign);let r=i.writeUnknownFields;return r!==!1&&(r==!0?f.onWrite:r)(this.typeName,e,t),t}},H=new Bt;var Nt=class extends c{constructor(){super("bilibili.app.view.v1.ViewReply",[{no:4,name:"req_user",kind:"message",T:()=>Ji},{no:10,name:"relates",kind:"message",repeat:2,T:()=>Qn},{no:23,name:"label",kind:"scalar",opt:!0,T:12},{no:30,name:"cms",kind:"scalar",repeat:2,T:12},{no:31,name:"cm_config",kind:"scalar",opt:!0,T:12},{no:41,name:"cm_ipad",kind:"scalar",opt:!0,T:12},{no:50,name:"special_cell_new",kind:"scalar",repeat:2,T:12}])}},Ct=new Nt,Dt=class extends c{constructor(){super("bilibili.app.view.v1.ReqUser",[{no:9,name:"elec_plus_btn",kind:"scalar",opt:!0,T:12}])}},Ji=new Dt,Et=class extends c{constructor(){super("bilibili.app.view.v1.Relate",[{no:9,name:"uri",kind:"scalar",T:9},{no:28,name:"cm",kind:"scalar",T:12}])}},Qn=new Et,Ot=class extends c{constructor(){super("bilibili.app.view.v1.RelatesFeedReply",[{no:1,name:"list",kind:"message",repeat:2,T:()=>Qn}])}},St=new Ot;var Mt=class extends c{constructor(){super("bilibili.app.view.v1.ViewProgressReply",[{no:1,name:"video_guide",kind:"scalar",opt:!0,T:12},{no:2,name:"chronos",kind:"message",T:()=>H},{no:4,name:"points",kind:"message",repeat:2,T:()=>G},{no:6,name:"point_permanent",kind:"scalar",T:8}])}},Lt=new Mt;var Qt=(s=>(s[s.DYN_NONE=0]="DYN_NONE",s[s.AV=2]="AV",s[s.AD=15]="AD",s[s.LIVE_RCMD=18]="LIVE_RCMD",s[s.UGC_SEASON=20]="UGC_SEASON",s))(Qt||{}),ti=(t=>(t[t.MODULE_NONE=0]="MODULE_NONE",t[t.MODULE_DYNAMIC=4]="MODULE_DYNAMIC",t))(ti||{}),ni=(t=>(t[t.MDL_DYN_ARCHIVE=0]="MDL_DYN_ARCHIVE",t[t.MDL_DYN_UGC_SEASON=14]="MDL_DYN_UGC_SEASON",t))(ni||{}),_t=class extends c{constructor(){super("bilibili.app.dynamic.v2.DynAllReply",[{no:1,name:"dynamic_list",kind:"message",T:()=>Zi},{no:2,name:"up_list",kind:"message",T:()=>rr},{no:3,name:"topic_list",kind:"scalar",opt:!0,T:12}])}},en=new _t,Ft=class extends c{constructor(){super("bilibili.app.dynamic.v2.DynamicList",[{no:1,name:"list",kind:"message",repeat:2,T:()=>ue}])}},Zi=new Ft,Wt=class extends c{constructor(){super("bilibili.app.dynamic.v2.DynamicItem",[{no:1,name:"card_type",kind:"enum",T:()=>["bilibili.app.dynamic.v2.DynamicType",Qt]},{no:3,name:"modules",kind:"message",repeat:2,T:()=>Qi},{no:4,name:"extend",kind:"message",T:()=>ir}])}},ue=new Wt,jt=class extends c{constructor(){super("bilibili.app.dynamic.v2.Module",[{no:1,name:"module_type",kind:"enum",T:()=>["bilibili.app.dynamic.v2.DynModuleType",ti]},{no:5,name:"module_dynamic",kind:"message",oneof:"moduleItem",T:()=>er}])}},Qi=new jt,qt=class extends c{constructor(){super("bilibili.app.dynamic.v2.ModuleDynamic",[{no:1,name:"type",kind:"enum",T:()=>["bilibili.app.dynamic.v2.ModuleDynamicType",ni]},{no:2,name:"dyn_archive",kind:"message",oneof:"moduleItem",T:()=>tr},{no:16,name:"dyn_ugc_season",kind:"message",oneof:"moduleItem",T:()=>nr}])}},er=new qt,Kt=class extends c{constructor(){super("bilibili.app.dynamic.v2.MdlDynArchive",[{no:3,name:"uri",kind:"scalar",T:9}])}},tr=new Kt,Gt=class extends c{constructor(){super("bilibili.app.dynamic.v2.MdlDynUGCSeason",[{no:3,name:"uri",kind:"scalar",T:9}])}},nr=new Gt,Ht=class extends c{constructor(){super("bilibili.app.dynamic.v2.Extend",[{no:15,name:"card_url",kind:"scalar",T:9}])}},ir=new Ht,Xt=class extends c{constructor(){super("bilibili.app.dynamic.v2.CardVideoUpList",[{no:2,name:"list",kind:"message",repeat:2,T:()=>ei},{no:4,name:"show_live_num",kind:"scalar",T:5},{no:10,name:"list_second",kind:"message",repeat:2,T:()=>ei}])}},rr=new Xt,zt=class extends c{constructor(){super("bilibili.app.dynamic.v2.UpListItem",[{no:11,name:"separator",kind:"scalar",T:8}])}},ei=new zt,Yt=class extends c{constructor(){super("bilibili.app.dynamic.v2.DynAllPersonalReply",[{no:1,name:"list",kind:"message",repeat:2,T:()=>ue}])}},tn=new Yt,$t=class extends c{constructor(){super("bilibili.app.dynamic.v2.DynVideoReply",[{no:1,name:"dynamic_list",kind:"message",T:()=>sr}])}},nn=new $t,Jt=class extends c{constructor(){super("bilibili.app.dynamic.v2.CardVideoDynList",[{no:1,name:"list",kind:"message",repeat:2,T:()=>ue}])}},sr=new Jt,Zt=class extends c{constructor(){super("bilibili.app.dynamic.v2.DynVideoPersonalReply",[{no:1,name:"list",kind:"message",repeat:2,T:()=>ue}])}},rn=new Zt;var sn=class extends c{constructor(){super("bilibili.app.card.v1.Card",[{no:1,name:"small_cover_v5",kind:"message",oneof:"item",T:()=>or},{no:10,name:"rcmd_one_item",kind:"scalar",oneof:"item",T:12},{no:11,name:"small_cover_v5_ad",kind:"scalar",oneof:"item",T:12},{no:12,name:"topic_list",kind:"scalar",oneof:"item",T:12}])}},ii=new sn,on=class extends c{constructor(){super("bilibili.app.card.v1.SmallCoverV5",[{no:1,name:"base",kind:"message",T:()=>ar}])}},or=new on,an=class extends c{constructor(){super("bilibili.app.card.v1.Base",[{no:7,name:"uri",kind:"scalar",T:9},{no:12,name:"ad_info",kind:"scalar",T:12},{no:14,name:"from_type",kind:"scalar",T:9}])}},ar=new an;var ln=class extends c{constructor(){super("bilibili.app.show.popular.v1.PopularReply",[{no:1,name:"items",kind:"message",repeat:2,T:()=>ii}])}},dn=new ln;var gn=(o=>(o[o.UNKNOWN=0]="UNKNOWN",o[o.OGV_GRADE=1]="OGV_GRADE",o[o.UP_PROTECTION=2]="UP_PROTECTION",o[o.CM=3]="CM",o[o.UP_SELECTION=4]="UP_SELECTION",o[o.OPERATION=5]="OPERATION",o[o.VOTE=6]="VOTE",o[o.ESPORTS_GRADE=7]="ESPORTS_GRADE",o))(gn||{}),mn=class extends c{constructor(){super("bilibili.main.community.reply.v1.MainListReply",[{no:11,name:"cm",kind:"scalar",opt:!0,T:12},{no:14,name:"top_replies",kind:"message",repeat:2,T:()=>dr},{no:27,name:"mixed_cards",kind:"scalar",repeat:2,T:12},{no:28,name:"subject_top_cards",kind:"message",repeat:2,T:()=>pr}])}},wn=new mn,fn=class extends c{constructor(){super("bilibili.main.community.reply.v1.ReplyInfo",[{no:12,name:"content",kind:"message",T:()=>cr}])}},dr=new fn,hn=class extends c{constructor(){super("bilibili.main.community.reply.v1.Content",[{no:1,name:"message",kind:"scalar",T:9},{no:5,name:"urls",kind:"map",K:9,V:{kind:"message",T:()=>ur}}])}},cr=new hn,yn=class extends c{constructor(){super("bilibili.main.community.reply.v1.Url",[{no:1,name:"title",kind:"scalar",T:9},{no:5,name:"app_name",kind:"scalar",T:9},{no:6,name:"app_package_name",kind:"scalar",T:9}])}},ur=new yn,bn=class extends c{constructor(){super("bilibili.main.community.reply.v1.SubjectTopCard",[{no:1,name:"type",kind:"enum",T:()=>["bilibili.main.community.reply.v1.Type",gn]}])}},pr=new bn;var Rn=class extends c{constructor(){super("bilibili.polymer.app.search.v1.SearchAllResponse",[{no:4,name:"item",kind:"message",repeat:2,T:()=>mr}])}},xn=new Rn,kn=class extends c{constructor(){super("bilibili.polymer.app.search.v1.Item",[{no:1,name:"uri",kind:"scalar",T:9},{no:4,name:"linktype",kind:"scalar",T:9}])}},mr=new kn;var In=class extends c{constructor(){super("bilibili.app.interface.v1.CursorV2Reply",[{no:1,name:"items",kind:"message",repeat:2,T:()=>fr}])}},Pn=new In,Bn=class extends c{constructor(){super("bilibili.app.interface.v1.CursorItem",[{no:7,name:"uri",kind:"scalar",T:9}])}},fr=new Bn;var pe;function N(n,e){return pe??=ri(),pe.optimizeMediaUri(n,e||"upos-sz-mirrorcos.bilivideo.com")}function C(n,e){pe??=ri(),pe.optimizeMediaResource(n,e||"upos-sz-mirrorcos.bilivideo.com")}function ri(){let n=["upos-sz-mirror14b.bilivideo.com"],e=[".mountaintoys.cn"],t=["mcdn","302ppio","bcache"],i=/^https?:\/\/(?:upos-\w+-(?!302)[^/]+|(?:upos|proxy)-tf-[^/]+)\.(?:bilivideo|akamaized)\.(?:com|net)\/upgcxcode/,r=/^https?:\/\/(?:(?:\d{1,3}\.){3}\d{1,3}|[^/]+\.mcdn\.bilivideo\.(?:cn|com|net))(?::\d{1,5})?\/v\d\/resource/,s=/^upos-\w+-mirror(?!cos|ali)/,l={MIRROR:1,PCDN:2,OS:3,MCDN:4,UNKNOWN:5};function a(h){let b=h.hostname,I=h.pathname,V=h.href;if(I.startsWith("/upgcxcode/")){let v=h.searchParams.get("os")||"";return n.includes(b)||t.includes(v)?"PCDN":i.test(V)?b.includes("mirror")?"MIRROR":"OS":"PCDN"}return r.test(V)?"MCDN":e.some(v=>b.endsWith(v))&&I.startsWith("/v1/resource/")?(P.info(`[Bilibili] Forcing proxy for CDN url: ${h}`),"MCDN"):(P.info(`[Bilibili] Unknown CDN type, url: ${h}`),"UNKNOWN")}function o(h,b){return h.protocol="http:",h.port="",h.host=b,h.href}function d(h){let b=new URL("http://proxy-tf-all-ws.bilivideo.com/");return b.searchParams.set("url",h.href),b.href}function m(h,b,I){return b==="PCDN"||b==="MIRROR"&&s.test(h.hostname)?o(h,I):b==="MCDN"?d(h):h.href}function g(h,b){let I="base_url"in h,V=I?[h.base_url,...h.backup_url]:[h.baseUrl,...h.backupUrl],[v,..._]=V.map(D=>{let O=new URL(D),T=a(O);return{url:m(O,T,b),priority:l[T]}}).sort((D,O)=>D.priority-O.priority).map(({url:D})=>D);I?(h.base_url=v,h.backup_url=_):(h.baseUrl=v,h.backupUrl=_)}function k(h){let b=h.searchParams.get("player_preload");if(!b)return null;try{return JSON.parse(b)}catch{return null}}function E(h,b){if(!h?.startsWith("bilibili:"))return h;let I=new URL(h),V=k(I);if(!V?.dash)return h;let{video:v,audio:_,dolby:D,solution:O}=V.dash;return Array.isArray(v)&&v.forEach(T=>g(T,b)),Array.isArray(_)&&_.forEach(T=>g(T,b)),Array.isArray(D?.audio)&&D.audio.forEach(T=>g(T,b)),O&&Object.values(O).forEach(T=>{Array.isArray(T?.video)&&T.video.forEach(Ui=>g(Ui,b))}),I.searchParams.set("player_preload",JSON.stringify(V)),I.href}return{optimizeMediaUri:E,optimizeMediaResource:g}}var oi=(n,e)=>{let t=We.fromBinary(n.response.bodyBytes);return t.viewInfo&&(t.viewInfo.promptBar=void 0),t.playArcConf?.arcConfs&&Object.values(t.playArcConf.arcConfs).forEach(i=>{i.isSupport&&i.disabled&&(i.disabled=!1,i.extraContent=void 0,i.unsupportScene.length=0)}),n.argument.optimizeCdn&&t.vodInfo&&li(t.vodInfo,n.argument.cdnHost),n.response.bodyBytes=We.toBinary(t),e()},ai=(n,e)=>{let t=Ge.fromBinary(n.response.bodyBytes),{backgroundPlayConf:i,castConf:r}=t.playArc||{};return[i,r].forEach(s=>{s&&(!s.isSupport||s.disabled)&&(s.isSupport=!0,s.disabled=!1,s.extraContent=void 0,s.unsupportScene.length=0)}),n.argument.optimizeCdn&&t.videoInfo&&li(t.videoInfo,n.argument.cdnHost),n.response.bodyBytes=Ge.toBinary(t),e()};function li(n,e){n.dashAudio.forEach(t=>C(t,e)),si(n.streamList,e),n.dolby&&n.dolby.audio.forEach(t=>C(t,e)),n.lossLessItem?.audio&&C(n.lossLessItem.audio,e),"solution"in n&&Object.values(n.solution).forEach(t=>{si(t.streamList,e)})}function si(n,e){n.forEach(t=>{t.content.oneofKind==="dashVideo"&&C(t.content.dashVideo,e),t.content.oneofKind==="segmentVideo"&&t.content.segmentVideo.segment.forEach(i=>C(i,e)),t.content.oneofKind==="multiDashVideo"&&t.content.multiDashVideo.dashVideos.forEach(i=>C(i,e))})}var di=(n,e)=>{let t=$e.fromBinary(n.response.bodyBytes);return t.viewInfo&&(t.viewInfo.tryWatchPromptBar=void 0),t.playExtConf?.castTips&&(t.playExtConf.castTips={code:0,message:""}),n.response.bodyBytes=$e.toBinary(t),e()},ci=(n,e)=>{let t=Tt.fromBinary(n.response.bodyBytes);return t.cm=void 0,t.reqUser&&(t.reqUser.elecPlusBtn=void 0),t.tab?.tabModule.forEach(i=>{i.tab.oneofKind==="introduction"&&(i.tab.introduction.modules=mi(i.tab.introduction.modules,n.argument.optimizeCdn,n.argument.cdnHost))}),n.response.bodyBytes=biliPatchPlayerIcon(Tt.toBinary(t),JSON.parse($persistentStore.read("bili_play_icon")||"null")||{}),e()},ui=(n,e)=>{let t=vt.fromBinary(n.response.bodyBytes);return t.cm=void 0,t.module&&(t.module.modules=mi(t.module.modules,n.argument.optimizeCdn,n.argument.cdnHost)),n.response.bodyBytes=vt.toBinary(t),e()},pi=(n,e)=>{let t=At.fromBinary(n.response.bodyBytes);return t.relates=fi(t.relates,n.argument.optimizeCdn,n.argument.cdnHost),n.response.bodyBytes=At.toBinary(t),e()};function mi(n,e,t){let i=[18,29,37,55,63];return n.filter(r=>i.includes(r.type)?!1:(r.type===3&&r.data.oneofKind==="headLine"?r.data.headLine.label=void 0:r.type===28&&r.data.oneofKind==="relates"&&(r.data.relates.cards=fi(r.data.relates.cards,e,t)),!0))}function fi(n,e,t){let i=[4,5,6,7,11];return n.filter(r=>i.includes(r.relateCardType)||r.cmStock.length||r.basicInfo?.uniqueId?!1:(e&&r.basicInfo&&(r.basicInfo.uri=N(r.basicInfo.uri,t)),!0))}var hi=(n,e)=>{let t=Ut.fromBinary(n.response.bodyBytes);t.dm=void 0,n.response.bodyBytes=Ut.toBinary(t),e()},yi=(n,e)=>{let t=Ct.fromBinary(n.response.bodyBytes);return t.label=void 0,t.cmIpad=void 0,t.cmConfig=void 0,t.reqUser&&(t.reqUser.elecPlusBtn=void 0),t.cms.length=0,t.specialCellNew.length=0,t.relates=gi(t.relates,n.argument.optimizeCdn,n.argument.cdnHost),n.response.bodyBytes=Ct.toBinary(t),e()},bi=(n,e)=>{let t=St.fromBinary(n.response.bodyBytes);return t.list=gi(t.list,n.argument.optimizeCdn,n.argument.cdnHost),n.response.bodyBytes=St.toBinary(t),e()};function gi(n,e,t){return n.filter(i=>i.cm.length?!1:(e&&(i.uri=N(i.uri,t)),!0))}var wi=(n,e)=>{let t=Lt.fromBinary(n.response.bodyBytes);t.videoGuide=void 0,n.response.bodyBytes=Lt.toBinary(t),e()};var ki=(n,e)=>{let t=wn.fromBinary(n.response.bodyBytes);t.cm=void 0,t.mixedCards.length=0;let i=[3,5];if(t.subjectTopCards=t.subjectTopCards.filter(r=>!i.includes(r.type)),n.argument.purifyComment){let r=/https:\/\/b23\.tv\/(?:cm|mall)/,s=/淘宝|某宝|天猫|京东|狗东|拼多多|饿了么|美团|转转|妙界|神气小鹿/;t.topReplies=t.topReplies.filter(l=>{let a=l.content?.urls||{},o=l.content?.message||"";return!Object.keys(a).some(d=>r.test(d))&&!r.test(o)&&!s.test(o)})}return n.response.bodyBytes=wn.toBinary(t),e()},xi=(n,e)=>{let{displayUpList:t,optimizeCdn:i,cdnHost:r}=n.argument,s=en.fromBinary(n.response.bodyBytes);return s.topicList=void 0,s.dynamicList&&(s.dynamicList.list=me(s.dynamicList.list,i,r)),yr(s,t),n.response.bodyBytes=en.toBinary(s),e()};function yr(n,e){if(e==="show"||An().startsWith("iPad"))return;if(e==="hide"||!n.upList?.showLiveNum){n.upList=void 0;return}let{list:t,listSecond:i}=n.upList,r=i[i.length-1];r&&(r.separator=!0,n.upList.list=[...i,...t],i.length=0)}var Ii=(n,e)=>{let t=tn.fromBinary(n.response.bodyBytes);return t.list=me(t.list,!0,n.argument.cdnHost),n.response.bodyBytes=tn.toBinary(t),e()},Bi=(n,e)=>{let t=nn.fromBinary(n.response.bodyBytes);return t.dynamicList&&(t.dynamicList.list=me(t.dynamicList.list,!0,n.argument.cdnHost)),n.response.bodyBytes=nn.toBinary(t),e()},Pi=(n,e)=>{let t=rn.fromBinary(n.response.bodyBytes);return t.list=me(t.list,!0,n.argument.cdnHost),n.response.bodyBytes=rn.toBinary(t),e()};function me(n,e,t){let i=[15,18];return n.filter(r=>{if(i.includes(r.cardType))return!1;if(e&&(r.cardType===2||r.cardType===20)){let s;r.modules.forEach(l=>{l.moduleItem.oneofKind==="moduleDynamic"&&(l.moduleItem.moduleDynamic.moduleItem.oneofKind==="dynArchive"?(s=N(l.moduleItem.moduleDynamic.moduleItem.dynArchive.uri,t),l.moduleItem.moduleDynamic.moduleItem.dynArchive.uri=s):l.moduleItem.moduleDynamic.moduleItem.oneofKind==="dynUgcSeason"&&(s=N(l.moduleItem.moduleDynamic.moduleItem.dynUgcSeason.uri,t),l.moduleItem.moduleDynamic.moduleItem.dynUgcSeason.uri=s))}),r.extend&&(r.extend.cardUrl=s||N(r.extend.cardUrl,t))}return!0})}var Vi=(n,e)=>{let{optimizeCdn:t,cdnHost:i}=n.argument,r=dn.fromBinary(n.response.bodyBytes),s=["rcmdOneItem","smallCoverV5Ad","topicList"];return r.items=r.items.filter(l=>{if(s.includes(l.item.oneofKind))return!1;if(l.item.oneofKind==="smallCoverV5"){let a=l.item.smallCoverV5;if(!a.base||a.base.fromType!=="recommend"||a.base.adInfo.length)return!1;t&&(a.base.uri=N(a.base.uri,i))}return!0}),n.response.bodyBytes=dn.toBinary(r),e()},Ti=(n,e)=>{let{optimizeCdn:t,cdnHost:i}=n.argument,r=xn.fromBinary(n.response.bodyBytes),s=/_ad_?/;return r.item=r.item.filter(l=>s.test(l.linktype)?!1:(t&&(l.uri=N(l.uri,i)),!0)),n.response.bodyBytes=xn.toBinary(r),e()},vi=(n,e)=>{let{cdnHost:t}=n.argument,i=Pn.fromBinary(n.response.bodyBytes);return i.items.forEach(r=>{r.uri=N(r.uri,t)}),n.response.bodyBytes=Pn.toBinary(i),e()};function biliPatchPlayerIcon(buf, urls) {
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

// 装扮点赞 v1。按字段替换，保留重复模块、未知字段及所有实际点赞状态；大于 32 位的部件号不得用 >>>。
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
async function biliLikeFrame(n,next) {
  const path=String(n.request.url||'').split('?')[0];
  if (path.endsWith('/bilibili.main.community.reply.v1.Reply/MainList')) {
    const opts=(typeof $argument==='object' && $argument) || n.argument || {};
    const cached=String(opts.commentLike)==='1' && biliLikeCache(n);
    return cached ? biliDetailFrames(n,next,'reply.v1.Reply/MainList',cached,false) : Dn(n,next);
  }
  const match=/\/bilibili\.app\.(viewunite\.v1\.View\/(?:View|ArcRefresh|Story)|view\.v1\.View\/(?:View|FeedView)|dynamic\.v2\.Dynamic\/Dyn(?:All|Video)(?:Personal)?)$/.exec(path);
  if (!match) return Dn(n,next);
  const route=match[1], fx=biliLikeCache(n);
  if (route.startsWith('view')) {
    const extra=!route.endsWith('/View');
    if (!fx && extra) return;
    // 仅规范化脚本本地分发路径，不发送任何请求。
    if (n.request.url!==path) n.request=Object.assign(Object.create(n.request),{url:path});
    return fx ? biliDetailFrames(n,next,route,fx,extra) : Dn(n,next);
  }
  const onlyLike=!route.endsWith('/DynAll') && !n.argument.optimizeCdn && n.argument.likeEffect!==undefined;
  if (!fx) return onlyLike ? undefined : Dn(n,next);
  return Dn(n,async()=>{
    if (!onlyLike) await next();
    try { n.response.bodyBytes=biliLikeWire(n.response.bodyBytes,route,fx); }
    catch (_) { /* 原样保留上游结果 */ }
  });
}

// 空降助手（原 bilibili-tools/bili-op-ed.js V7）合并至此：Surge 同一 URL 只执行
// 第一个匹配脚本，PlayViewUnite 必须由本脚本一并处理。先跑原有增强链（next），
// 再把 SponsorBlock sponsor 片段注入增强后的响应；关闭、无片段或解析失败时
// 原样保留增强结果，绝不回退或破坏原响应。
function biliAirborneArg(n) {
  try {
    const a = (typeof $argument === 'object' && $argument) || n.argument || {};
    return a || {};
  } catch (_) { return {}; }
}
function biliAirborneEnabled(arg) {
  const sw = arg.airborneEnabled !== undefined ? arg.airborneEnabled
    : arg.enabled !== undefined ? arg.enabled : arg.bsbEnabled;
  if (sw === undefined || sw === null) return false; // 旧模块参数无空降键时不擅自联网
  return !(sw === false || /^(0|false|off|no|#)$/i.test(String(sw).trim()));
}
function biliAirborneReadVarint(a, p) {
  let v = 0, shift = 0;
  for (let i = 0; i < 10 && p < a.length; i++, shift += 7) {
    const x = a[p++]; v += (x & 127) * Math.pow(2, shift);
    if (!(x & 128)) return { value: v, end: p };
  }
  throw Error('bad varint');
}
function biliAirborneFields(a) {
  const out = []; let p = 0;
  while (p < a.length) {
    const st = p, tag = biliAirborneReadVarint(a, p); p = tag.end;
    const no = Math.floor(tag.value / 8), wt = tag.value % 8;
    if (!Number.isSafeInteger(tag.value) || no > 536870911 || !no) throw Error('bad tag');
    if (wt === 0) p = biliAirborneReadVarint(a, p).end;
    else if (wt === 1) p += 8;
    else if (wt === 2) { const n = biliAirborneReadVarint(a, p); if (n.value > a.length - n.end) throw Error('size'); p = n.end + n.value; }
    else if (wt === 5) p += 4;
    else throw Error('unsupported wire type');
    if (p > a.length) throw Error('truncated field');
    out.push({ no, wt, start: st, end: p, valueStart: wt === 2 ? biliAirborneReadVarint(a, tag.end).end : tag.end, valueEnd: p });
  }
  return out;
}
function biliAirborneEncVarint(n) { const a = []; do { let x = n & 127; n = Math.floor(n / 128); a.push(x | (n ? 128 : 0)); } while (n); return a; }
function biliAirborneWire(no, bytes) { return [...biliAirborneEncVarint(no * 8 + 2), ...biliAirborneEncVarint(bytes.length), ...bytes]; }
function biliAirborneVarintField(no, n) { return [...biliAirborneEncVarint(no * 8), ...biliAirborneEncVarint(n)]; }
function biliAirborneBv(n) {
  let e = 23442827791579n, t = 1n << 51n, i = 58n;
  const r = 'FcwAPNKTMug3GV5Lj7EJnHpWsx4tb8haYeviqBz6rkCy12mUSDQX9RdoZf';
  const o = ['B', 'V', '1', '0', '0', '0', '0', '0', '0', '0', '0', '0'];
  let l = o.length - 1, a = (t | BigInt(n)) ^ e;
  for (; a > 0n;) { o[l] = r[Number(a % i)]; a /= i; l -= 1; }
  [o[3], o[9]] = [o[9], o[3]];
  [o[4], o[7]] = [o[7], o[4]];
  return o.join('');
}
function biliAirborneMergeSegments(list) {
  const segs = list.slice().sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const s of segs) {
    if (merged.length && s[0] <= merged[merged.length - 1][1]) merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], s[1]);
    else merged.push([s[0], s[1]]);
  }
  return merged.filter(s => s[1] - s[0] >= 5);
}
function biliAirborneSegments(text) {
  let d; try { d = JSON.parse(text); } catch (_) { return []; }
  if (!Array.isArray(d) || !d.length) return [];
  const segs = [];
  for (const x of d) {
    if (!x || x.actionType !== 'skip' || !Array.isArray(x.segment) || x.segment.length !== 2) continue;
    const a = Number(x.segment[0]), b = Number(x.segment[1]);
    if (!Number.isFinite(a) || !Number.isFinite(b) || b <= a) continue;
    segs.push([Math.floor(a), Math.ceil(b)]);
  }
  return biliAirborneMergeSegments(segs);
}
function biliAirborneBuildAny(segments, seasonId) {
  const typeUrl = 'type.googleapis.com/bilibili.app.playerunite.pgcanymodel.PGCAnyModel';
  const clips = [];
  // Keep the verified E5 single-clip shape when one segment; append more f6 entries for additional sponsor segments.
  for (const [a, b] of segments) {
    // f6: start, end, clipType=1 (native leader/trailer timed skip). Omit toastText to suppress the pre-skip toast.
    const clip = [...biliAirborneVarintField(2, a), ...biliAirborneVarintField(3, b), ...biliAirborneVarintField(4, 1)];
    clips.push(...biliAirborneWire(6, clip));
  }
  const season = [...biliAirborneVarintField(1, seasonId)];
  const business = [...clips, ...biliAirborneWire(18, biliAirborneWire(5, season))];
  const value = [...biliAirborneWire(3, business), ...biliAirborneWire(5, [])];
  return Uint8Array.from([...biliAirborneWire(1, Array.from(typeUrl, c => c.charCodeAt(0))), ...biliAirborneWire(2, value)]);
}
// 解析单帧 gRPC body，返回 {src, zip}；多帧/尾帧/形状不对返回 null。
function biliAirborneFrameSrc(b) {
  if (!(b instanceof Uint8Array) || b.length < 6 || b[0] > 1) return null;
  if (new DataView(b.buffer, b.byteOffset, 5).getUint32(1, false) !== b.length - 5) return null;
  const src = b[0] ? he(b.subarray(5)) : b.subarray(5);
  if (!(src instanceof Uint8Array) || src.length > 4194304) return null;
  return { src, zip: b[0] };
}
function biliAirborneIds(b) {
  const f = biliAirborneFrameSrc(b);
  if (!f) return null;
  const top = biliAirborneFields(f.src);
  const f6 = top.filter(x => x.no === 6 && x.wt === 2);
  if (f6.length !== 1) return null;
  const arc = f.src.subarray(f6[0].valueStart, f6[0].end), af = biliAirborneFields(arc);
  const get = no => { const q = af.filter(x => x.no === no); return q.length === 1 && q[0].wt === 0 ? biliAirborneReadVarint(arc, q[0].valueStart).value : 0; };
  const aid = get(2), cid = get(3);
  if (!aid || !cid || get(1) !== 1) return null;
  return { aid, cid };
}
// 诊断版：只输出结构信息（类型/长度/字段号/关键标量），不打印 body 内容。
function biliAirborneDiag(b) {
  const parts = [];
  try {
    parts.push('type=' + (b instanceof Uint8Array ? 'Uint8Array' : b === null ? 'null' : typeof b));
    parts.push('len=' + (b && typeof b.length === 'number' ? b.length : 'n/a'));
    if (b && b.length) parts.push('head=' + Array.from(b.subarray ? b.subarray(0, 5) : b.slice(0, 5),
      x => Number(x).toString(16).padStart(2, '0')).join(''));
    const f = biliAirborneFrameSrc(b);
    if (!f) {
      if (b instanceof Uint8Array && b.length >= 5)
        parts.push('frame=bad flag=' + b[0] + ' declared=' +
          new DataView(b.buffer, b.byteOffset, 5).getUint32(1, false) + ' actual=' + (b.length - 5));
      else parts.push('frame=bad');
      return parts.join(' ');
    }
    parts.push('frame=ok zip=' + f.zip + ' srcLen=' + f.src.length);
    const top = biliAirborneFields(f.src);
    parts.push('fields=[' + top.map(x => x.no + ':' + x.wt).join(',') + ']');
    const f6 = top.filter(x => x.no === 6 && x.wt === 2);
    parts.push('f6=' + f6.length);
    if (f6.length === 1) {
      const arc = f.src.subarray(f6[0].valueStart, f6[0].end), af = biliAirborneFields(arc);
      const get = no => { const q = af.filter(x => x.no === no);
        return q.length === 1 && q[0].wt === 0 ? biliAirborneReadVarint(arc, q[0].valueStart).value : 'n/a'; };
      parts.push('arcFields=[' + af.map(x => x.no + ':' + x.wt).join(',') + ']');
      parts.push('videoType=' + get(1) + ' aid=' + get(2) + ' cid=' + get(3));
    }
  } catch (e) { parts.push('diagError=' + (e && e.message)); }
  return parts.join(' ');
}
// 在增强后的 frame 上注入；成功返回新 frame，任何不符返回 null（调用方保留原 body）。
function biliAirborneRewrite(b, segments, seasonId) {
  if (!segments || !segments.length) return null;
  const f = biliAirborneFrameSrc(b);
  if (!f) return null;
  const src = f.src, top = biliAirborneFields(src);
  const selected = top.filter(x => x.no === 5 || x.no === 6);
  if (selected.length !== 2 || selected[0].no === selected[1].no || selected.some(x => x.wt !== 2)) return null;
  const a = selected.find(x => x.no === 6), arc = src.subarray(a.valueStart, a.end), af = biliAirborneFields(arc);
  const id = no => { const q = af.filter(x => x.no === no); return q.length === 1 && q[0].wt === 0 ? biliAirborneReadVarint(arc, q[0].valueStart).value : -1; };
  if (!id(2) || !id(3) || id(1) !== 1) return null;
  const any = biliAirborneBuildAny(segments, seasonId);
  const newArc = arc.slice();
  const v = af.filter(x => x.no === 1 && x.wt === 0);
  if (v.length !== 1 || arc[v[0].valueStart] !== 1) return null;
  newArc[v[0].valueStart] = 2;
  const newArcField = Uint8Array.from([0x32, ...biliAirborneEncVarint(newArc.length), ...newArc]);
  const newAnyField = Uint8Array.from([0x2a, ...biliAirborneEncVarint(any.length), ...any]);
  const parts = []; let last = 0;
  for (const x of top) {
    if (x.no === 6 || x.no === 5) { parts.push(src.slice(last, x.start)); parts.push(x.no === 6 ? newArcField : newAnyField); last = x.end; }
  }
  parts.push(src.slice(last));
  const outLen = parts.reduce((n, x) => n + x.length, 0);
  const frame = new Uint8Array(outLen + 5); frame[0] = 0;
  new DataView(frame.buffer).setUint32(1, outLen, false);
  let at = 5;
  for (const x of parts) { frame.set(x, at); at += x.length; }
  return frame;
}
async function biliAirborneFrame(n, next) {
  const path = String(n.request.url || '').split('?')[0];
  if (!path.endsWith('/bilibili.app.playerunite.v1.Player/PlayViewUnite') || n.request.method !== 'POST') return next();
  const arg = biliAirborneArg(n);
  if (!biliAirborneEnabled(arg)) {
    console.log('[OPED-V7] bail=disabled airborneEnabled=' + JSON.stringify(arg.airborneEnabled) +
      ' argKeys=[' + Object.keys(arg).join(',') + ']');
    return next();
  }
  let ids = null, idsError = '';
  try { ids = biliAirborneIds(n.response.bodyBytes); }
  catch (e) { ids = null; idsError = ' error=' + (e && e.message); }
  if (!ids) {
    console.log('[OPED-V7] bail=no-ids ' + biliAirborneDiag(n.response.bodyBytes) + idsError);
    return next();
  }
  const cleanHost = v => String(v || '').trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '').trim();
  const hosts = [cleanHost(arg.bsbHost) || 'bsb.prts.cc',
    ...(cleanHost(arg.bsbBackupHost) || 'bsb-mesh01.mumudada.xyz').split(',').map(cleanHost)]
    .filter((h, i, a) => h && a.indexOf(h) === i);
  const policy = arg.bsbPolicy ? String(arg.bsbPolicy) : 'DIRECT';
  const seasonId = Number(arg.seasonId) || 33626;
  const bv = biliAirborneBv(ids.aid);
  console.log('[OPED-V7] query bv=' + bv + ' cid=' + ids.cid + ' hosts=' + hosts.join(',') + ' policy=' + policy);
  // 与增强链并行查询 sponsor 片段；查询失败只影响空降，不影响增强结果。
  const query = (typeof $httpClient !== 'undefined' && $httpClient && $httpClient.get)
    ? Promise.all(hosts.map(host => new Promise(resolve => {
        let settled = false;
        const finish = segs => { if (!settled) { settled = true; resolve(segs); } };
        if (typeof setTimeout === 'function') setTimeout(() => finish([]), 3500);
        try {
          $httpClient.get({
            url: 'https://' + host + '/api/skipSegments?videoID=' + encodeURIComponent(bv) +
              '&cid=' + encodeURIComponent(String(ids.cid)) + '&category=sponsor',
            headers: { 'accept-encoding': 'gzip, deflate, br', origin: 'https://github.com/kokoryh/Sparkle/blob/master/release/surge/module/bilibili.sgmodule', 'x-ext-version': '1.0.0' },
            timeout: 3, policy,
          }, (err, resp, data) => {
            if (!err && resp && Number(resp.status) === 200 && typeof data === 'string' && data) {
              try { finish(biliAirborneSegments(data)); return; } catch (_) {}
            }
            finish([]);
          });
        } catch (_) { finish([]); }
      }))).then(lists => biliAirborneMergeSegments([].concat(...lists))).catch(() => [])
    : Promise.resolve([]);
  await next();
  let state = 'no-sponsor-segments';
  try {
    const segments = await query;
    const frame = biliAirborneRewrite(n.response.bodyBytes, segments, seasonId);
    if (frame) {
      n.response.bodyBytes = frame;
      const headers = n.response.headers;
      if (headers) for (const key of Object.keys(headers)) if (/^content-length$/i.test(key)) delete headers[key];
      state = 'HIT ' + ids.aid + ' ' + ids.cid + ' segments=' + segments.length;
    } else if (segments.length) state = 'shape';
  } catch (_) { state = 'decode-error'; }
  try {
    const note = '[OPED-V7] ' + state + ' hosts=' + hosts.join(',');
    console.log(note);
    if (typeof $persistentStore !== 'undefined' && $persistentStore.write)
      $persistentStore.write(Date.now() + ' ' + note, 'OPED.V7.' + (state.startsWith('HIT') ? 'target' : 'error'));
  } catch (_) {}
}

var R=new Z({matchPath:Mn});R.post("viewunite.v1.View/ArcRefresh",(n,e)=>e());R.post("playerunite.v1.Player/PlayViewUnite",oi);R.post("playurl.v1.PlayURL/PlayView",ai);R.post("player.v2.PlayURL/PlayView",di);R.post("viewunite.v1.View/View",ci);R.post("viewunite.v1.View/AIRelateAsync",ui);R.post("viewunite.v1.View/RelatesFeed",pi);R.post("view.v1.View/View",yi);R.post("view.v1.View/RelatesFeed",bi);R.post("v1.Reply/MainList",ki);R.post("v2.Dynamic/DynAll",xi);R.post("v2.Dynamic/DynAllPersonal",Ii);R.post("v2.Dynamic/DynVideo",Bi);R.post("v2.Dynamic/DynVideoPersonal",Pi);R.post("v1.Popular/Index",Vi);R.post("v1.Search/SearchAll",Ti);R.post("v1.History/CursorV2",vi);var Tn=new J;Tn.use(Nn).use(On).use(biliAirborneFrame).use(biliLikeFrame).use(R.routes()).use(R.notFound());Tn.run();
