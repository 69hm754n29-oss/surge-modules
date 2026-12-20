/* 哔哩哔哩：增强(kokoryh) + 皮肤(ClydeTime) 单入口合并
 * 两个来源各自独立作用域、独立 $argument、独立 $done；只有这里调用一次原生 $done。
 * 不含 Biliverse Enhanced：首页标签固定为「推荐 + 热门」。
 */
const BILI_BUILD = '2026-12-20.banner-v2';
const BILI_SOURCES = {"kk": "// Built at: 2026/12/19 19:38:46\nvar we=Object.defineProperty;var O=(t,e,i)=>()=>{if(i)throw i[0];try{return t&&(e=t(t=0)),e}catch(r){throw i=[r],r}};var I=(t,e)=>{for(var i in e)we(t,i,{get:e[i],enumerable:!0})};var K={};I(K,{default:()=>Oe});var Oe,G=O(()=>{\"use strict\";Oe={live:\"\\u76F4\\u64AD\",for_you:\"\\u63A8\\u8350\",trending:\"\\u70ED\\u95E8\",bangumi:\"\\u756A\\u5267\",film:\"\\u5F71\\u89C6\",messages:\"\\u6D88\\u606F\",home:\"\\u9996\\u9875\",categories:\"\\u5206\\u533A\",following:\"\\u52A8\\u6001\",me:\"\\u6211\\u7684\",downloads:\"\\u79BB\\u7EBF\\u7F13\\u5B58\",history:\"\\u5386\\u53F2\\u8BB0\\u5F55\",my_favorites:\"\\u6211\\u7684\\u6536\\u85CF\",watch_later:\"\\u7A0D\\u540E\\u518D\\u770B\",creator_hub:\"\\u521B\\u4F5C\\u4E2D\\u5FC3\",data_center:\"\\u6570\\u636E\\u4E2D\\u5FC3\",host_center:\"\\u4E3B\\u64AD\\u4E2D\\u5FC3\",live_data:\"\\u76F4\\u64AD\\u6570\\u636E\",upload:\"\\u53D1\\u5E03\",recommended_services:\"\\u63A8\\u8350\\u670D\\u52A1\",customization:\"\\u4E2A\\u6027\\u88C5\\u626E\",mall:\"\\u4F1A\\u5458\\u8D2D\",my_wallet:\"\\u6211\\u7684\\u94B1\\u5305\",live_studio:\"\\u6211\\u7684\\u76F4\\u64AD\",more_services:\"\\u66F4\\u591A\\u670D\\u52A1\",help_center:\"\\u8054\\u7CFB\\u5BA2\\u670D\",settings:\"\\u8BBE\\u7F6E\"}});var Q={};I(Q,{default:()=>Ie});var Ie,Y=O(()=>{\"use strict\";Ie={live:\"\\u76F4\\u64AD\",for_you:\"\\u63A8\\u85A6\",trending:\"\\u71B1\\u9580\",bangumi:\"\\u756A\\u5287\",film:\"\\u5F71\\u8996\",messages:\"\\u8A0A\\u606F\",home:\"\\u9996\\u9801\",categories:\"\\u5206\\u5340\",following:\"\\u95DC\\u6CE8\",me:\"\\u6211\\u7684\",downloads:\"\\u96E2\\u7DDA\\u5FEB\\u53D6\",history:\"\\u6B77\\u53F2\\u8A18\\u9304\",my_favorites:\"\\u6211\\u7684\\u6536\\u85CF\",watch_later:\"\\u7A0D\\u5F8C\\u518D\\u770B\",creator_hub:\"\\u5275\\u4F5C\\u4E2D\\u5FC3\",data_center:\"\\u8CC7\\u6599\\u4E2D\\u5FC3\",host_center:\"\\u4E3B\\u64AD\\u4E2D\\u5FC3\",live_data:\"\\u76F4\\u64AD\\u8CC7\\u6599\",upload:\"\\u767C\\u4F48\",recommended_services:\"\\u6211\\u7684\\u670D\\u52D9\",customization:\"\\u500B\\u6027\\u88DD\\u626E\",mall:\"\\u6703\\u54E1\\u8CFC\",my_wallet:\"\\u6211\\u7684\\u9322\\u5305\",live_studio:\"\\u6211\\u7684\\u76F4\\u64AD\",more_services:\"\\u66F4\\u591A\\u670D\\u52D9\",help_center:\"\\u806F\\u7D61\\u5BA2\\u670D\",settings:\"\\u8A2D\\u5B9A\"}});var Z={};I(Z,{default:()=>Se});var Se,ee=O(()=>{\"use strict\";Se={live:\"Live\",for_you:\"For You\",trending:\"Trending\",bangumi:\"Anime\",film:\"Film & TV\",messages:\"Messages\",home:\"Home\",categories:\"Categories\",following:\"Following\",me:\"Me\",downloads:\"Downloads\",my_favorites:\"My Favorites\",history:\"History\",watch_later:\"Watch Later\",creator_hub:\"Creator Hub\",data_center:\"Data Center\",host_center:\"Host Center\",live_data:\"Live Data\",upload:\"Upload\",recommended_services:\"Recommended Services\",customization:\"Customization\",mall:\"Mall\",my_wallet:\"My Wallet\",live_studio:\"Live Studio\",more_services:\"More Services\",help_center:\"Help Center\",settings:\"Settings\"}});var te={};I(te,{default:()=>Ce});var Ce,ie=O(()=>{\"use strict\";Ce={live:\"\\u30E9\\u30A4\\u30D6\",for_you:\"\\u304A\\u3059\\u3059\\u3081\",trending:\"\\u6025\\u4E0A\\u6607\",bangumi:\"\\u30A2\\u30CB\\u30E1\",film:\"\\u6620\\u753B\\u30FB\\u30C9\\u30E9\\u30DE\",messages:\"\\u30E1\\u30C3\\u30BB\\u30FC\\u30B8\",home:\"\\u30DB\\u30FC\\u30E0\",categories:\"\\u30AB\\u30C6\\u30B4\\u30EA\",following:\"\\u30D5\\u30A9\\u30ED\\u30FC\",me:\"\\u30DE\\u30A4\\u30DA\\u30FC\\u30B8\",downloads:\"\\u30AA\\u30D5\\u30E9\\u30A4\\u30F3\\u4FDD\\u5B58\",history:\"\\u5C65\\u6B74\",my_favorites:\"\\u304A\\u6C17\\u306B\\u5165\\u308A\",watch_later:\"\\u5F8C\\u3067\\u898B\\u308B\",creator_hub:\"\\u30AF\\u30EA\\u30A8\\u30A4\\u30BF\\u30FC\\u30BB\\u30F3\\u30BF\\u30FC\",data_center:\"\\u30C7\\u30FC\\u30BF\\u30BB\\u30F3\\u30BF\\u30FC\",host_center:\"\\u914D\\u4FE1\\u8005\\u30BB\\u30F3\\u30BF\\u30FC\",live_data:\"\\u30E9\\u30A4\\u30D6\\u30C7\\u30FC\\u30BF\",upload:\"\\u6295\\u7A3F\",recommended_services:\"\\u30DE\\u30A4\\u30B5\\u30FC\\u30D3\\u30B9\",customization:\"\\u30AB\\u30B9\\u30BF\\u30DE\\u30A4\\u30BA\",mall:\"\\u30E2\\u30FC\\u30EB\",my_wallet:\"\\u30A6\\u30A9\\u30EC\\u30C3\\u30C8\",live_studio:\"\\u914D\\u4FE1\\u30B9\\u30BF\\u30B8\\u30AA\",more_services:\"\\u305D\\u306E\\u4ED6\\u306E\\u30B5\\u30FC\\u30D3\\u30B9\",help_center:\"\\u30D8\\u30EB\\u30D7\\u30BB\\u30F3\\u30BF\\u30FC\",settings:\"\\u8A2D\\u5B9A\"}});var S=t=>async(e,i)=>{let r=o=>async()=>{let s=o===t.length?i:t[o];if(s)return await s(e,r(o+1))};return r(0)()};function k(t){return t instanceof Uint8Array}function z(t){return typeof t!=\"object\"||t===null?String(t):t instanceof Error?`${t.toString()} ${JSON.stringify({stack:t.stack})}`:Array.isArray(t)?JSON.stringify(t):typeof t.toString==\"function\"&&t.toString!==Object.prototype.toString?t.toString():JSON.stringify(t)}function j(){let t=\"\";return typeof $environment<\"u\"&&$environment[\"device-model\"]?t=$environment[\"device-model\"]:typeof $loon<\"u\"&&(t=$loon),t}var q=(s=>(s[s.DEBUG=1]=\"DEBUG\",s[s.INFO=2]=\"INFO\",s[s.WARN=3]=\"WARN\",s[s.ERROR=4]=\"ERROR\",s[s.OFF=5]=\"OFF\",s))(q||{}),d=class{static level=4;static setLevel(e){this.level=Number(e)||q[e.toUpperCase()]||4}static log(...e){console.log(e.map(i=>z(i)).join(\" \"))}static debug(...e){this.level>1||this.log(\"[DEBUG]\",...e)}static info(...e){this.level>2||this.log(\"[INFO]\",...e)}static warn(...e){this.level>3||this.log(\"[WARN]\",...e)}static error(...e){this.level>4||this.log(\"[ERROR]\",...e)}};var w=class extends Error{constructor(i,r=`Process exited with code ${i}`){super(r);this.code=i}code;name=\"Exit\";toString(){return`[${this.name}] ${this.message}`}},C=class extends Error{name=\"Abort\"};function V(t=0){throw new w(t)}var A=class{static createInstance(){if(typeof $loon<\"u\")return new E;if(typeof $task<\"u\")throw new Error(\"QuantumultX is not supported\");return new P}request;response;state={};argument={};#e;get url(){return this.#e||(this.#e=new URL(this.request.url)),this.#e}get path(){return this.url.pathname}get method(){return this.request.method}constructor(){this.request=this.createRequest(typeof $request<\"u\"?$request:null),this.response=this.createResponse(typeof $response<\"u\"?$response:null)}getJSON(e){let i=this.getVal(e);return i?JSON.parse(i):null}setJSON(e,i){this.setVal(e,JSON.stringify(i))}exit(){$done({})}onerror(e){if(e instanceof C){this.state.type=\"abort\";return}if(this.state.type=\"exit\",e instanceof w){e.code!==0&&d.error(e.toString());return}d.error(e,this.toString())}end(){let e=this.state.type;e===\"response\"?this.done(this.response):e===\"fakeResponse\"?this.done({response:this.response}):e===\"request\"?this.done(this.request):e===\"abort\"?this.abort():this.exit()}toString(){let{method:e,url:i}=this.request,{status:r,body:o}=this.response;return JSON.stringify({method:e,url:i,status:r,body:o})}},P=class extends A{createRequest(e){return Object.create(e,{bodyBytes:{get(){return this.body},set(i){this.body=i}}})}createResponse(e){return Object.create(e,{bodyBytes:{get(){return this.body},set(i){this.body=i}}})}setupArgument(e){if(Object.assign(this.argument,e),typeof $argument==\"string\")try{Object.assign(this.argument,JSON.parse($argument))}catch(i){d.log(i)}}getVal(e){return $persistentStore.read(e)}setVal(e,i){$persistentStore.write(i,e)}fetch(e){let{method:i,body:r,timeout:o=5,...s}=e;return new Promise((a,g)=>{$httpClient[i.toLowerCase()]({...s,body:r,\"binary-mode\":k(r),timeout:o},(m,_,y)=>{if(m)return g(m);a(this.createResponse({..._,body:y}))})})}notify(e=\"\",i=\"\",r=\"\",o={}){let{openUrl:s,clipboard:a,mediaUrl:g,dismiss:m,sound:_=!0}=o,y={url:s,text:a,\"media-url\":g,\"auto-dismiss\":m,sound:_};s?y.action=\"open-url\":a&&(y.action=\"clipboard\"),$notification.post(e,i,r,y)}done(e){$done({...e})}abort(){$done({abort:!0})}},E=class extends P{createResponse(e){return Object.create(e,{bodyBytes:{get(){return this.body},set(i){this.body=i}},trailers:{get(){return this.h2_trailers},set(i){this.h2_trailers=i}}})}setupArgument(e){super.setupArgument(e),typeof $argument==\"object\"&&Object.assign(this.argument,$argument)}fetch(e){return e.timeout=(e.timeout??5)*1e3,e.alpn=\"h2\",e.policy&&(e.node=e.policy),super.fetch(e)}notify(e=\"\",i=\"\",r=\"\",o={}){let{openUrl:s,mediaUrl:a,clipboard:g,delay:m}=o,_={openUrl:s,mediaUrl:a,clipboard:g};$notification.post(e,i,r,_,m)}abort(){$done()}};var U=class{middleware=[];use(e){return this.middleware.push(e),this}run(){let e=A.createInstance();S(this.middleware)(e).catch(i=>e.onerror(i)).finally(()=>e.end())}};var J=(t,e)=>e().then(()=>{t.state.type=\"response\"});var W=async(t,e)=>{t.state.message=JSON.parse(t.response.body),await e(),t.response.body=JSON.stringify(t.state.message)};var X=(t,e)=>(i,r)=>(i.setupArgument(t),e?.switchKeys&&e.switchKeys.forEach(o=>{i.argument[o]=!!(i.argument[o]&&i.argument[o]!==\"#\")}),d.setLevel(String(i.argument.logLevel)),d.debug(\"[Argument]\",i.argument),r());function re(t){let e={\"zh-Hans_CN\":()=>Promise.resolve().then(()=>(G(),K)),\"zh-Hant_HK\":()=>Promise.resolve().then(()=>(Y(),Q)),en:()=>Promise.resolve().then(()=>(ee(),Z)),ja:()=>Promise.resolve().then(()=>(ie(),te))};return(e[t]||e[\"zh-Hans_CN\"])().then(i=>i.default)}var D=X({showCreatorHub:!1,optimizeCdn:!1,cdnHost:\"\"},{switchKeys:[\"optimizeCdn\"]}),F=async(t,e)=>{let i=t.url.searchParams.get(\"s_locale\")||\"\";return t.state.i18n=await re(i),e()},oe=(t,e)=>(t.response.headers[\"bili-status-code\"]!==\"0\"&&V(),e());var M=class{path;methods;stack;constructor(e,i,r){this.path=e,this.methods=i,this.stack=r}};var Pe=(t,e)=>e.path===t.path;var ne=(t,e)=>e.path.endsWith(t.path),N=class{stack=[];matchPath;constructor(e={}){this.matchPath=e.matchPath||Pe}use(...e){return this.register(\"\",[],e)}get(e,...i){return this.register(e,[\"GET\"],i)}post(e,...i){return this.register(e,[\"POST\"],i)}routes(){return(e,i)=>{let r=this.match(e);if(!r.route)return i();e.state.route=!0;let o=r.pathAndMethod.flatMap(s=>s.stack);return S(o)(e,i)}}notFound(){return(e,i)=>i().then(()=>{if(!e.state.route)throw new Error(\"Unexpected request\")})}match(e){let i={path:[],pathAndMethod:[],route:!1};for(let r of this.stack)(r.path===\"\"||this.matchPath(r,e))&&(i.path.push(r),(r.methods.length===0||r.methods.includes(e.method))&&(i.pathAndMethod.push(r),r.methods.length>0&&(i.route=!0)));return i}register(e,i,r){if(Array.isArray(e))for(let o of e)this.stack.push(new M(o,i,r));else this.stack.push(new M(e,i,r));return this}};var se;function L(t,e){return se??=Ue(),se.optimizeMediaUri(t,e||\"upos-sz-mirrorcos.bilivideo.com\")}function Ue(){let t=[\"upos-sz-mirror14b.bilivideo.com\"],e=[\".mountaintoys.cn\"],i=[\"mcdn\",\"302ppio\",\"bcache\"],r=/^https?:\\/\\/(?:upos-\\w+-(?!302)[^/]+|(?:upos|proxy)-tf-[^/]+)\\.(?:bilivideo|akamaized)\\.(?:com|net)\\/upgcxcode/,o=/^https?:\\/\\/(?:(?:\\d{1,3}\\.){3}\\d{1,3}|[^/]+\\.mcdn\\.bilivideo\\.(?:cn|com|net))(?::\\d{1,5})?\\/v\\d\\/resource/,s=/^upos-\\w+-mirror(?!cos|ali)/,a={MIRROR:1,PCDN:2,OS:3,MCDN:4,UNKNOWN:5};function g(n){let c=n.hostname,u=n.pathname,h=n.href;if(u.startsWith(\"/upgcxcode/\")){let f=n.searchParams.get(\"os\")||\"\";return t.includes(c)||i.includes(f)?\"PCDN\":r.test(h)?c.includes(\"mirror\")?\"MIRROR\":\"OS\":\"PCDN\"}return o.test(h)?\"MCDN\":e.some(f=>c.endsWith(f))&&u.startsWith(\"/v1/resource/\")?(d.info(`[Bilibili] Forcing proxy for CDN url: ${n}`),\"MCDN\"):(d.info(`[Bilibili] Unknown CDN type, url: ${n}`),\"UNKNOWN\")}function m(n,c){return n.protocol=\"http:\",n.port=\"\",n.host=c,n.href}function _(n){let c=new URL(\"http://proxy-tf-all-ws.bilivideo.com/\");return c.searchParams.set(\"url\",n.href),c.href}function y(n,c,u){return c===\"PCDN\"||c===\"MIRROR\"&&s.test(n.hostname)?m(n,u):c===\"MCDN\"?_(n):n.href}function x(n,c){let u=\"base_url\"in n,h=u?[n.base_url,...n.backup_url]:[n.baseUrl,...n.backupUrl],[f,...R]=h.map(b=>{let v=new URL(b),p=g(v);return{url:y(v,p,c),priority:a[p]}}).sort((b,v)=>b.priority-v.priority).map(({url:b})=>b);u?(n.base_url=f,n.backup_url=R):(n.baseUrl=f,n.backupUrl=R)}function ve(n){let c=n.searchParams.get(\"player_preload\");if(!c)return null;try{return JSON.parse(c)}catch{return null}}function xe(n,c){if(!n?.startsWith(\"bilibili:\"))return n;let u=new URL(n),h=ve(u);if(!h?.dash)return n;let{video:f,audio:R,dolby:b,solution:v}=h.dash;return Array.isArray(f)&&f.forEach(p=>x(p,c)),Array.isArray(R)&&R.forEach(p=>x(p,c)),Array.isArray(b?.audio)&&b.audio.forEach(p=>x(p,c)),v&&Object.values(v).forEach(p=>{Array.isArray(p?.video)&&p.video.forEach(Re=>x(Re,c))}),u.searchParams.set(\"player_preload\",JSON.stringify(h)),u.href}return{optimizeMediaUri:xe,optimizeMediaResource:x}}var ae=t=>({tab:[{pos:1,id:731,name:t.live,tab_id:\"\\u76F4\\u64ADtab\",uri:\"bilibili://live/home\"},{pos:2,id:477,name:t.for_you,tab_id:\"\\u63A8\\u8350tab\",uri:\"bilibili://pegasus/promo\",default_selected:1},{pos:3,id:478,name:t.trending,tab_id:\"\\u70ED\\u95E8tab\",uri:\"bilibili://pegasus/hottopic\"},{pos:4,id:3502,name:t.bangumi,tab_id:\"bangumi\",uri:\"bilibili://pgc/bangumi_v2\"},{pos:5,id:3503,name:t.film,tab_id:\"film\",uri:\"bilibili://pgc/cinema_v2\"}],top:[{pos:1,id:176,name:t.messages,tab_id:\"\\u6D88\\u606FTop\",uri:\"bilibili://link/im_home\",icon:\"http://i0.hdslb.com/bfs/archive/d43047538e72c9ed8fd8e4e34415fbe3a4f632cb.png\"}],bottom:[{pos:1,id:177,name:t.home,tab_id:\"home\",uri:\"bilibili://main/home/\",icon:\"http://i0.hdslb.com/bfs/archive/63d7ee88d471786c1af45af86e8cb7f607edf91b.png\",icon_selected:\"http://i0.hdslb.com/bfs/archive/e5106aa688dc729e7f0eafcbb80317feb54a43bd.png\"},{pos:2,id:179,name:t.following,tab_id:\"dynamic\",uri:\"bilibili://following/home/\",icon:\"http://i0.hdslb.com/bfs/archive/86dfbe5fa32f11a8588b9ae0fccb77d3c27cedf6.png\",icon_selected:\"http://i0.hdslb.com/bfs/archive/25b658e1f6b6da57eecba328556101dbdcb4b53f.png\"},{pos:5,id:181,name:t.me,tab_id:\"\\u6211\\u7684Bottom\",uri:\"bilibili://user_center/\",icon:\"http://i0.hdslb.com/bfs/archive/4b0b2c49ffeb4f0c2e6a4cceebeef0aab1c53fe1.png\",icon_selected:\"http://i0.hdslb.com/bfs/archive/a54a8009116cb896e64ef14dcf50e5cade401e00.png\"}]}),ce=t=>({tab:[{pos:1,id:4175,name:t.live,tab_id:\"\\u76F4\\u64ADtab\",uri:\"bilibili://live/home\"},{pos:2,id:4176,name:t.for_you,tab_id:\"\\u63A8\\u8350tab\",uri:\"bilibili://pegasus/promo\",default_selected:1},{pos:3,id:4177,name:t.trending,tab_id:\"hottopic\",uri:\"bilibili://pegasus/hottopic\"},{pos:4,id:4178,name:t.bangumi,tab_id:\"bangumi\",uri:\"bilibili://pgc/home\"},{pos:5,id:4179,name:t.film,tab_id:\"bilibili://pgc/cinema-tab\",uri:\"bilibili://pgc/cinema\"}],bottom:[{pos:1,id:4180,name:t.home,tab_id:\"home\",uri:\"bilibili://main/home/\",icon:\"http://i0.hdslb.com/bfs/archive/1ab5459ccb18c7a996315327257375be3da19886.png\",icon_selected:\"http://i0.hdslb.com/bfs/archive/d6a45f06684562dd9cb6914007658c0cdb17bbff.png\"},{pos:2,id:4181,name:t.categories,tab_id:\"region\",uri:\"bilibili://pegasus/channel/\",icon:\"http://i0.hdslb.com/bfs/archive/b4f621f268c1f9eda501805135f132aa9498b0ba.png\",icon_selected:\"http://i0.hdslb.com/bfs/archive/94539249e59621214f7dc1226cf38a2b8fe4c64f.png\"},{pos:3,id:4182,name:t.following,tab_id:\"dynamic\",uri:\"bilibili://following/home/\",icon:\"http://i0.hdslb.com/bfs/archive/0f15d5f5be25af29eec6f002561d5000a77cc914.png\",icon_selected:\"http://i0.hdslb.com/bfs/archive/1d37925562cd3e7d2e5f0868f966b5b9a8b86cde.png\"},{pos:4,id:4183,name:t.me,tab_id:\"\\u6211\\u7684Bottom\",uri:\"bilibili://ipad_user_center/\",icon:\"http://i0.hdslb.com/bfs/archive/4b0b2c49ffeb4f0c2e6a4cceebeef0aab1c53fe1.png\",icon_selected:\"http://i0.hdslb.com/bfs/archive/a54a8009116cb896e64ef14dcf50e5cade401e00.png\"}]}),de=t=>({sections_v2:[{items:[{id:396,title:t.downloads,uri:\"bilibili://user_center/download\",icon:\"http://i0.hdslb.com/bfs/archive/5fc84565ab73e716d20cd2f65e0e1de9495d56f8.png\",common_op_item:{}},{id:397,title:t.history,uri:\"bilibili://user_center/history\",icon:\"http://i0.hdslb.com/bfs/archive/8385323c6acde52e9cd52514ae13c8b9481c1a16.png\",common_op_item:{}},{id:3072,title:t.my_favorites,uri:\"bilibili://user_center/favourite?version=2\",icon:\"http://i0.hdslb.com/bfs/archive/d79b19d983067a1b91614e830a7100c05204a821.png\",common_op_item:{}},{id:2830,title:t.watch_later,uri:\"bilibili://user_center/watch_later_v2\",icon:\"http://i0.hdslb.com/bfs/archive/63bb768caa02a68cb566a838f6f2415f0d1d02d6.png\",need_login:1,common_op_item:{}}],style:1,button:{}},{title:t.recommended_services,items:[{id:402,title:t.customization,uri:\"https://www.bilibili.com/h5/mall/home?navhide=1&f_source=shop&from=myservice\",icon:\"http://i0.hdslb.com/bfs/archive/0bcad10661b50f583969b5a188c12e5f0731628c.png\",common_op_item:{}},{id:622,title:t.mall,uri:\"bilibili://mall/home\",icon:\"http://i0.hdslb.com/bfs/archive/19c794f01def1a267b894be84427d6a8f67081a9.png\",common_op_item:{}},{id:404,title:t.my_wallet,uri:\"bilibili://bilipay/mine_wallet\",icon:\"http://i0.hdslb.com/bfs/archive/f416634e361824e74a855332b6ff14e2e7c2e082.png\",common_op_item:{}},{id:406,title:t.live_studio,uri:\"bilibili://user_center/live_center\",icon:\"http://i0.hdslb.com/bfs/archive/1db5791746a0112890b77a0236baf263d71ecb27.png\",common_op_item:{}}],style:1,button:{}},{title:t.more_services,items:[{id:407,title:t.help_center,uri:\"bilibili://user_center/feedback\",icon:\"http://i0.hdslb.com/bfs/archive/7ca840cf1d887a45ee1ef441ab57845bf26ef5fa.png\",common_op_item:{}},{id:410,title:t.settings,uri:\"bilibili://user_center/setting\",icon:\"http://i0.hdslb.com/bfs/archive/e932404f2ee62e075a772920019e9fbdb4b5656a.png\",common_op_item:{}}],style:2,button:{}}],ipad_sections:[{id:747,title:\"\\u79BB\\u7EBF\\u7F13\\u5B58\",uri:\"bilibili://user_center/download\",icon:\"http://i0.hdslb.com/bfs/feed-admin/9bd72251f7366c491cfe78818d453455473a9678.png\",mng_resource:{icon_id:0,icon:\"\"}},{id:748,title:\"\\u5386\\u53F2\\u8BB0\\u5F55\",uri:\"bilibili://user_center/history\",icon:\"http://i0.hdslb.com/bfs/feed-admin/83862e10685f34e16a10cfe1f89dbd7b2884d272.png\",mng_resource:{icon_id:0,icon:\"\"}},{id:749,title:\"\\u6211\\u7684\\u6536\\u85CF\",uri:\"bilibili://user_center/favourite\",icon:\"http://i0.hdslb.com/bfs/feed-admin/6ae7eff6af627590fc4ed80c905e9e0a6f0e8188.png\",mng_resource:{icon_id:0,icon:\"\"}},{id:750,title:\"\\u7A0D\\u540E\\u518D\\u770B\",uri:\"bilibili://user_center/watch_later\",icon:\"http://i0.hdslb.com/bfs/feed-admin/928ba9f559b02129e51993efc8afe95014edec94.png\",mng_resource:{icon_id:0,icon:\"\"}}],ipad_upper_sections:[{id:752,title:\"\\u521B\\u4F5C\\u9996\\u9875\",uri:\"/uper/homevc\",icon:\"http://i0.hdslb.com/bfs/feed-admin/d20dfed3b403c895506b1c92ecd5874abb700c01.png\",mng_resource:{icon_id:0,icon:\"\"}}],ipad_recommend_sections:[{id:755,title:\"\\u6211\\u7684\\u5173\\u6CE8\",uri:\"bilibili://user_center/myfollows\",icon:\"http://i0.hdslb.com/bfs/feed-admin/fdd7f676030c6996d36763a078442a210fc5a8c0.png\",mng_resource:{icon_id:0,icon:\"\"}},{id:756,title:\"\\u6211\\u7684\\u6D88\\u606F\",uri:\"bilibili://link/im_home\",icon:\"http://i0.hdslb.com/bfs/feed-admin/e1471740130a08a48b02a4ab29ed9d5f2281e3bf.png\",mng_resource:{icon_id:0,icon:\"\"}}],ipad_more_sections:[{id:763,title:\"\\u6211\\u7684\\u5BA2\\u670D\",uri:\"bilibili://user_center/feedback\",icon:\"http://i0.hdslb.com/bfs/feed-admin/7801a6180fb67cf5f8ee05a66a4668e49fb38788.png\",mng_resource:{icon_id:0,icon:\"\"}},{id:764,title:\"\\u8BBE\\u7F6E\",uri:\"bilibili://user_center/setting\",icon:\"http://i0.hdslb.com/bfs/feed-admin/34e8faea00b3dd78977266b58d77398b0ac9410b.png\",mng_resource:{icon_id:0,icon:\"\"}}]}),le=t=>({title:t.creator_hub,items:[{id:171,title:t.creator_hub,uri:\"bilibili://uper/homevc\",icon:\"http://i0.hdslb.com/bfs/archive/d3aad2d07538d2d43805f1fa14a412d7a45cc861.png\",need_login:1,global_red_dot:0,display:1,is_up_anchor:!0},{id:533,title:t.data_center,uri:\"https://member.bilibili.com/york/data-center?navhide=1&from=profile\",icon:\"http://i0.hdslb.com/bfs/feed-admin/367204ba56004b1a78211ba27eefbf5b4cc53a35.png\",need_login:1,global_red_dot:0,display:1},{id:707,title:t.host_center,uri:\"https://live.bilibili.com/p/html/live-app-anchor-center/index.html?is_live_webview=1#/\",icon:\"http://i0.hdslb.com/bfs/feed-admin/48e17ccd0ce0cfc9c7826422d5e47ce98f064c2a.png\",need_login:1,display:1},{id:2647,title:t.live_data,uri:\"https://live.bilibili.com/p/html/live-app-data/index.html?source_tag=0&foreground=pink&is_live_webview=1&hybrid_set_header=2#/\",icon:\"https://i0.hdslb.com/bfs/legacy/0566b128c51d85b7ec545f318e1fd437d172dfea.png\",display:1}],style:1,button:{text:t.upload,url:\"bilibili://uper/user_center/archive_selection\",icon:\"http://i0.hdslb.com/bfs/archive/205f47675eaaca7912111e0e9b1ac94cb985901f.png\",style:1},type:1,up_title:t.creator_hub});function B(){let t=De();return{status:1,type:2,vip_pay_type:0,due_date:90052704e5,tv_vip_status:1,tv_vip_pay_type:0,tv_due_date:90052704e5,role:15,theme_type:0,nickname_color:\"#FB7299\",avatar_subscript:1,avatar_subscript_url:\"\",avatar_icon:{icon_resource:{}},label:{path:\"\",text:\"\\u767E\\u5E74\\u5927\\u4F1A\\u5458\",label_theme:\"hundred_annual_vip\",text_color:\"#FFFFFF\",bg_style:1,bg_color:\"#FB7299\",border_color:\"\",use_img_label:!0,image:t,img_label_uri_hans:\"\",img_label_uri_hant:\"\",img_label_uri_hans_static:t,img_label_uri_hant_static:t}}}function De(){let t=new Date,e=t.getMonth()+1,i=t.getDate();return`${e}/${i}`===\"6/1\"?\"https://i0.hdslb.com/bfs/bangumi/kt/d2d09af98bd5aaead93493df9a20a73b474672f7.png\":\"https://i0.hdslb.com/bfs/vip/52f60c8bdae8d4440edbb96dad72916022adf126.png\"}var ue=(t,e)=>{let{data:i}=t.state.message,r=j().startsWith(\"iPad\");return T(i,r?ce(t.state.i18n):ae(t.state.i18n)),e()},pe=(t,e)=>{let{data:i}=t.state.message;return T(i,{account:void 0,event_list:void 0,preload:void 0,show:void 0,max_time:0,min_interval:31536e3,pull_interval:31536e3}),Array.isArray(i.list)&&T(i.list,{duration:0,begin_time:2524579200,end_time:2524665599,enable_pre_download:!1}),e()},fe=(t,e)=>{let{optimizeCdn:i,cdnHost:r}=t.argument,{data:o}=t.state.message;if(Array.isArray(o.items)){let s=[\"small_cover_v2\",\"large_cover_single_v9\",\"large_cover_v1\"];o.items=o.items.filter(a=>a.banner_item||a.ad_info||a.card_goto!==\"av\"||!s.includes(a.card_type)?!1:(i&&(a.uri=L(a.uri,r)),!0))}return e()},me=(t,e)=>{let{optimizeCdn:i,cdnHost:r}=t.argument,{data:o}=t.state.message;if(Array.isArray(o.items)){let s=[\"vertical_ad_av\",\"vertical_ad_live\",\"vertical_ad_picture\"];o.items=o.items.filter(a=>a.ad_info||!a.card_goto||s.includes(a.card_goto)?!1:(i&&(a.uri=L(a.uri,r)),a.story_cart_icon=void 0,a.free_flow_toast=void 0,a.image_infos=void 0,a.course_info=void 0,a.game_info=void 0,!0),[])}return e()},he=(t,e)=>{let{showCreatorHub:i}=t.argument,{data:r}=t.state.message,{i18n:o}=t.state;return T(r,de(o)),i&&r.sections_v2&&r.sections_v2.splice(1,0,le(o)),r.vip=B(),r.vip_type=2,r.answer=void 0,r.live_tip=void 0,r.vip_section=void 0,r.vip_section_v2=void 0,e()},be=(t,e)=>{let{data:i}=t.state.message;return i.vip=B(),e()},ge=(t,e)=>{let{data:i}=t.state.message;if(Array.isArray(i.card_list)){let r=[\"banner_v2\",\"activity_card_v1\"];i.card_list=i.card_list.filter(o=>!r.includes(o.card_type))}return e()},_e=(t,e)=>{let{data:i}=t.state.message;if(i.big_card_info=null,i.show_reserve_status=!1,i.reserve_info&&(i.reserve_info.show_reserve_status=!1),i.shopping_info&&(i.shopping_info.is_show=0),i.activity_banner_info&&H(i.activity_banner_info),i.function_card&&H(i.function_card),i.new_tab_info){let r=i.new_tab_info;if(Array.isArray(r.outer_list)&&(r.outer_list=r.outer_list.filter(o=>o.biz_id!==33)),Array.isArray(r.candidate_list)&&Array.isArray(r.v2_outer_list)){let o=[33,36,162,186];r.candidate_list=r.candidate_list.filter(s=>!o.includes(s.biz_id)),r.v2_outer_list.forEach(s=>{s.indices=s.indices.filter(a=>!o.includes(a))})}}return i.room_info.short_id===255&&(i.room_info.background_render_type=0,i.room_info.app_background=\"https://i0.hdslb.com/bfs/new_dyn/2dd8a4aa9fde3587b1a716957a07337013999324.png\"),e()},ye=(t,e)=>{let{data:i}=t.state.message;return i.play_together_info=void 0,i.play_together_info_v2=void 0,i.function_card&&H(i.function_card),e()};function T(t,e){let i=Object.keys(e);for(let r of Array.isArray(t)?t:[t])for(let o of i)Object.hasOwn(r,o)&&(r[o]=e[o])}function H(t){Object.keys(t).forEach(e=>t[e]=null)}var l=new N({matchPath:ne});l.get(\"/show/tab/v2\",F,ue);l.get([\"/splash/list\",\"/splash/show\",\"/splash/event/list2\"],pe);l.get(\"/feed/index\",D,fe);l.get(\"/feed/index/story\",D,me);l.get([\"/account/mine\",\"/account/mine/ipad\"],D,F,he);l.get(\"/account/myinfo\",be);l.get(\"/index/feed\",ge);l.get(\"/index/getInfoByRoom\",_e);l.get(\"/index/getInfoByUser\",ye);var $=new U;$.use(J).use(oe).use(W).use(l.routes()).use(l.notFound());$.run();\n", "clyde": "const $ = new Env(\"📺 BiliBili: 👘 Modified v0.0.1(2) response\");\nconst URL = new URLs();\nconst DataBase = {\n\t\"Modified\":{\n\t\t\"Settings\":{\n\t\t\t\"Switch\":true,\n\t\t\t\"Skin\":{\n\t\t\t\t\"user_equip\":1682863365001,\n\t\t\t\t\"load_equip\":32263\n\t\t\t},\n\t\t\t\"Private\":{\n\t\t\t\t\"coin\":\"\",\n\t\t\t\t\"bcoin\":\"\",\n\t\t\t\t\"follower\":\"\",\n\t\t\t\t\"level\":\"\",\n\t\t\t\t\"like\":\"\",\n\t\t\t\t\"vip\":false\n\t\t\t}\n\t\t},\n\t\t\"Configs\":{\n\t\t\t\"Skin\":{\n\t\t\t\t\"user_equip\":[\n\t\t\t\t\t{\"id\":2529,\"name\":\"初音未来-日版\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/2fa16380b31b3cee6c889d645f2699de8e9d9faf.jpg\",\"ver\":1625570999,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/bbd834e1f783cef686569ff3cf94bdc3bc57f9e8.zip\",\"package_md5\":\"b251980ad26b33b8c4a0a64049b14daf\",\"data\":{\"color_mode\":\"light\",\"color\":\"#212121\",\"color_second_page\":\"#fff2d2\",\"side_bg_color\":\"#ffe7ae\",\"tail_color\":\"#996c00\",\"tail_color_selected\":\"#0d6872\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"once\",\"pub_btn_shade_color_top\":\"#ffaf4c\",\"pub_btn_shade_color_bottom\":\"#ffc37a\",\"pub_btn_plus_color\":\"#fff6df\",\"tail_icon_mode\":\"img\"}},{\"id\":2530,\"name\":\"初音未来-夜版\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/51b5a4e7147c4fdcad1bb349e0b6ecd2ba6a82a6.jpg\",\"ver\":1625571046,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/14e2f377e601481e2befab34e0773c81886b7232.zip\",\"package_md5\":\"e10f4ff37f3d964c6ecb3f8f2c8434c9\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#4c4974\",\"side_bg_color\":\"#29244d\",\"tail_color\":\"#ffffff\",\"tail_color_selected\":\"#a2f3f7\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"once\",\"pub_btn_shade_color_top\":\"#40b7bb\",\"pub_btn_shade_color_bottom\":\"#8edfe3\",\"pub_btn_plus_color\":\"#4c4975\",\"tail_icon_mode\":\"img\"}},{\"id\":4124,\"name\":\"良辰美景·不问天\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/844860e8970ab045a4fd8e5c0923c902df25062f.jpg\",\"ver\":1625040105,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/5d83e72e2ca76b4c8c2b14dc7c5eb729d5c25e9a.zip\",\"package_md5\":\"d1ae5d6445a9f12f388a097fe1dde9ad\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#b22d43\",\"side_bg_color\":\"#8a2736\",\"tail_color\":\"#ffbcbc\",\"tail_color_selected\":\"#ffeaab\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"once\",\"pub_btn_shade_color_top\":\"#ffeaab\",\"pub_btn_shade_color_bottom\":\"#ffdbb8\",\"pub_btn_plus_color\":\"#c02e4b\",\"tail_icon_mode\":\"img\"}},{\"id\":32264,\"name\":\"EveOneCat2\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/af6ab166af22ed45d429bfde4e3962bb78f270c8.png\",\"ver\":1632051567,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/4f047ea64e0659dcbcf70092dd6e30c1eadb9390.zip\",\"package_md5\":\"0f81680da60b12d0ca9ebe869b81e1b1\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#32376b\",\"side_bg_color\":\"#32376b\",\"tail_color\":\"#e9e9e9\",\"tail_color_selected\":\"#fff57a\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":33459,\"name\":\"有栖mana\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/5d98f29bcada07b06e07bc7b61d379111dc70cd0.jpg\",\"ver\":1639638559,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/a1dc66b63b3e29c7b7b56a257d766cce42c5406b.zip\",\"package_md5\":\"e63c4df74b0337db58336b7cf4df5a08\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#d54358\",\"side_bg_color\":\"#d54358\",\"tail_color\":\"#2e0505\",\"tail_color_selected\":\"#ff0344\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"once\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":34813,\"name\":\"嘉然个性装扮2.0\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/4d280c3ac38059c7c528a629b7e043a90bf5ff91.jpg\",\"ver\":1655707875,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/6349c29877c87ffb6967a13e01c17a237380197d.zip\",\"package_md5\":\"80fbc07a421a3dd885b9ec7cf6884f66\",\"data\":{\"side_bg_color\":\"\",\"pub_btn_shade_color_top\":\"\",\"color_mode\":\"dark\",\"color_second_page\":\"#9cbcf5\",\"tail_color_selected\":\"#526fff\",\"color\":\"#ffffff\",\"tail_color\":\"#2648a8\",\"pub_btn_shade_color_bottom\":\"\",\"head_myself_mp4_play\":\"loop\",\"tail_icon_ani_mode\":\"once\",\"tail_icon_ani\":false,\"tail_icon_mode\":\"img\",\"pub_btn_plus_color\":\"\"}},{\"id\":34814,\"name\":\"嘉然个性装扮2.0\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/c45dd226c6eeee0dc43307995efb0b1529321e0a.jpg\",\"ver\":1655707892,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/14d71e4f8fda27e52a3aec6a93b358b5686cbada.zip\",\"package_md5\":\"3522719bc452ad2b0c4562dd8611734a\",\"data\":{\"side_bg_color\":\"\",\"pub_btn_shade_color_top\":\"\",\"color_mode\":\"light\",\"color_second_page\":\"#fec9dd\",\"tail_color_selected\":\"#155fe7\",\"color\":\"#212121\",\"tail_color\":\"#b93668\",\"pub_btn_shade_color_bottom\":\"\",\"head_myself_mp4_play\":\"loop\",\"tail_icon_ani_mode\":\"once\",\"tail_icon_ani\":false,\"tail_icon_mode\":\"img\",\"pub_btn_plus_color\":\"\"}},{\"id\":38342,\"name\":\"萌节六周年装扮\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/ac688b44a0ebf682b1640f9f63058da93910f79a.jpg\",\"ver\":1664203693,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/ceaa31ef56926928071b3c16a7b3752bb18e183e.zip\",\"package_md5\":\"71bc3d7ec18215d44d61fc49b31bf108\",\"data\":{\"side_bg_color\":\"\",\"pub_btn_shade_color_top\":\"\",\"color_mode\":\"light\",\"color_second_page\":\"#85c3fe\",\"tail_color_selected\":\"#8080ef\",\"color\":\"#212121\",\"tail_color\":\"#252525\",\"pub_btn_shade_color_bottom\":\"\",\"head_myself_mp4_play\":\"once\",\"tail_icon_ani_mode\":\"once\",\"tail_icon_ani\":true,\"tail_icon_mode\":\"img\",\"pub_btn_plus_color\":\"\"}},{\"id\":39859,\"name\":\"眠眠兔\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/aa6cc4ba42eb1ecb978c3c937852e89ea913ef0c.jpg\",\"ver\":1667550979,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/2bc9d734bd161ae80e29301952637c2aa9a15e62.zip\",\"package_md5\":\"0d6c7322a49775e73dc8463ae0822ecd\",\"data\":{\"color_mode\":\"light\",\"color\":\"#212121\",\"color_second_page\":\"#7b80ba\",\"side_bg_color\":\"\",\"tail_color\":\"#695785\",\"tail_color_selected\":\"#ffffff\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"once\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":49390,\"name\":\"提摩西小队第二弹\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/3f825654a20dc6a936f539ec0d79600422d4c435.jpg\",\"ver\":1677753583,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/0598e721e0a42904224d2813ae405da9d5453cf2.zip\",\"package_md5\":\"36a76686dfa20830c3ddb7dfb090db4f\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#819b50\",\"side_bg_color\":\"\",\"tail_color\":\"#fffbde\",\"tail_color_selected\":\"#eaff88\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"once\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":50107,\"name\":\"灰原哀\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/6a12360353e80c9e9b2396bf5ae4678eb597d22e.jpg\",\"ver\":1680087164,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/e53d3456e925aeb0b32d501fa9a81d9f0a6379d7.zip\",\"package_md5\":\"85ab095b4a27b3611de951f73f0d740a\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#4b2d8d\",\"side_bg_color\":\"\",\"tail_color\":\"#dad6d6\",\"tail_color_selected\":\"#5ce233\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":50605,\"name\":\"铃芽之旅\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/29fd3ec81a9d970cbc1c918eb9c256ef7442f24e.jpg\",\"ver\":1683363152,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/a1d0b1689f5803c2b5fe1015b8996075e5d77f02.zip\",\"package_md5\":\"b116708315b872acb28e33722077cea7\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#3789c0\",\"side_bg_color\":\"\",\"tail_color\":\"#ffffff\",\"tail_color_selected\":\"#00285a\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"once\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":50763,\"name\":\"有兽焉\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/60215faa57e4bc2a79a9109e5ced5ea9838f34e7.jpg\",\"ver\":1681406718,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/beda39e8106d37a5df698318457aea5057e005e9.zip\",\"package_md5\":\"7102438eb052ab6826e7f82b25526759\",\"data\":{\"color_mode\":\"light\",\"color\":\"#212121\",\"color_second_page\":\"#c5db9c\",\"side_bg_color\":\"\",\"tail_color\":\"#04191e\",\"tail_color_selected\":\"#005a70\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"once\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":50874,\"name\":\"樱花未来\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/f148a31f00c195d8f8403061d7a24f376c2ed5b7.jpg\",\"ver\":1681469869,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/b8faab964ae2f61671e416cca22bcba546799c6d.zip\",\"package_md5\":\"cb2b384cb6d8e7635a394f6f3100d53a\",\"data\":{\"color_mode\":\"light\",\"color\":\"#ffffff\",\"color_second_page\":\"#ffced1\",\"side_bg_color\":\"\",\"tail_color\":\"#881337\",\"tail_color_selected\":\"#ff3dc1\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"once\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":52484,\"name\":\"JDG坚定信仰\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/41e4ccbe678d1e91a58680c3884a1fb60a25d6f6.png\",\"ver\":1683352743,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/9bde3318fedc895962461c5582eed05300d40c44.zip\",\"package_md5\":\"08c8a6568afd338b15efcdf5b7798f95\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#c8102e\",\"side_bg_color\":\"\",\"tail_color\":\"#fff5f7\",\"tail_color_selected\":\"#c8102e\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"once\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":59580,\"name\":\"创作之翼个性主题\",\"preview\":\"https://i0.hdslb.com/bfs/garb/item/320186e70545079eb0f2bce7bea02dca9da4d7f2.png\",\"ver\":1695098318,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/23362a35bfdcc5f3e556689045c632c8bb126bb3.zip\",\"package_md5\":\"155279760465acbe213d21b6e4382ad3\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#1a7bbf\",\"side_bg_color\":\"\",\"tail_color\":\"#90ffee\",\"tail_color_selected\":\"#ebffe3\",\"tail_icon_ani\":true,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"#6dfff9\",\"tail_icon_mode\":\"img\"}},{\"id\":1679479030001,\"name\":\"奶蓝梦境\",\"preview\":\"https://i0.hdslb.com/bfs/garb/c8d384c60d5b32a0373f1c7544143faa79a1bcf7.jpg\",\"ver\":1679575410,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/1c55154e72c4557ac1e4395d7c4e980b75a52ec9.zip\",\"package_md5\":\"d06e78cc6330dec66db9c791677524af\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#FFFFFF\",\"side_bg_color\":\"\",\"tail_color\":\"#606D90\",\"tail_color_selected\":\"#E980A2\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1680162579001,\"name\":\"领结猫\",\"preview\":\"https://i0.hdslb.com/bfs/garb/1b8aedd4a4ea7dccbbecd08892aa311e5ea59f83.jpg\",\"ver\":1680233134,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/49f66876cef15333c0f73c3e054feb300b631383.zip\",\"package_md5\":\"41209e0d25a96ea61941f8fe92a9eeca\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#010046\",\"side_bg_color\":\"\",\"tail_color\":\"#8A9FC6\",\"tail_color_selected\":\"#051856\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1680348700001,\"name\":\"幻想乡的日常 第1弹\",\"preview\":\"https://i0.hdslb.com/bfs/garb/41f8974a016ccd8e47bc892d945316e227c6e94b.jpg\",\"ver\":1680573803,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/c5d3ceb305754e7b222d67b93ad3de21882c20c4.zip\",\"package_md5\":\"95806a78585ac34276a90d680a8f152a\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#99C9E3\",\"side_bg_color\":\"\",\"tail_color\":\"#7D4E28\",\"tail_color_selected\":\"#B6268C\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1680580240001,\"name\":\"乐正绫八周年生日纪念\",\"preview\":\"https://i0.hdslb.com/bfs/garb/0eb2b6c4575f231be90b16ae22f8454209ff8220.jpg\",\"ver\":1680597997,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/9becf2f86ac3073d22e607cc8a09263ef850d229.zip\",\"package_md5\":\"a5d13b485e47309411affeeeebbc4886\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#1F286D\",\"side_bg_color\":\"\",\"tail_color\":\"#E9E9E9\",\"tail_color_selected\":\"#FFE556\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1680591891001,\"name\":\"恬豆发芽了\",\"preview\":\"https://i0.hdslb.com/bfs/garb/8d0dfc3140709359fdc2c51cb1268dde4749d97e.jpg\",\"ver\":1682263027,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/d4bd126da21434ba31e35d3a7906e410f05c5559.zip\",\"package_md5\":\"409ee27c71a255f163c60321189e4312\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#9ED4FA\",\"side_bg_color\":\"\",\"tail_color\":\"#454433\",\"tail_color_selected\":\"#3283C8\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1682047060001,\"name\":\"生日快乐\",\"preview\":\"https://i0.hdslb.com/bfs/garb/73bf17dd1e22606a8f065b44f4efafcf0d02b71b.jpg\",\"ver\":1682066416,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/03238fa6749db7ba564bdb57ad45826f94ea30ac.zip\",\"package_md5\":\"2bd66f54a4b535fb5b5f9bbee1928fb2\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#FFEBD8\",\"side_bg_color\":\"\",\"tail_color\":\"#3F251B\",\"tail_color_selected\":\"#C23C52\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1682268079001,\"name\":\"仓鼠松鼠\",\"preview\":\"https://i0.hdslb.com/bfs/garb/9aa060fa3c16ecee3ae352cb3ac2d81fa5a9960f.jpg\",\"ver\":1682497086,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/514f50b0bf4654fa3f2c85445f7b95fc74072c93.zip\",\"package_md5\":\"039679403c3d29e8d7912793fb9c9155\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#F3C489\",\"side_bg_color\":\"\",\"tail_color\":\"#34200A\",\"tail_color_selected\":\"#FFFFFF\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1682400543001,\"name\":\"大耳狗 甜品时刻\",\"preview\":\"https://i0.hdslb.com/bfs/garb/1d988e88c9b63f422127f18b7168468d5b28303c.png\",\"ver\":1683163632,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/48ee0b0b5c8853de809801a220fa2bc317e8686e.zip\",\"package_md5\":\"901f2bb7e88449787b568e1fed2c396c\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#D7E7F5\",\"side_bg_color\":\"\",\"tail_color\":\"#ACA097\",\"tail_color_selected\":\"#745943\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1682588261001,\"name\":\"愿望成真 生日快乐2\",\"preview\":\"https://i0.hdslb.com/bfs/garb/a91e67b7ada4c2046ee90fa7f7a53d87f6fe4196.jpg\",\"ver\":1682601597,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/0b6363d79f070aa548fd1a7067851d2db76d5bd7.zip\",\"package_md5\":\"30f1cbf11c97daa0a2052a1469363790\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#FDE3C5\",\"side_bg_color\":\"\",\"tail_color\":\"#963040\",\"tail_color_selected\":\"#B63443\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1682863365001,\"name\":\"小猫咪金的没烦恼\",\"preview\":\"https://i0.hdslb.com/bfs/garb/beb223310a2a244e032aed3389d8d331c600011c.png\",\"ver\":1682913734,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/86913b45793d61fa134bc55a99577a7c1bc91c70.zip\",\"package_md5\":\"caaedf3c9a4903c3e3dc09fc83739a77\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#FFF1E1\",\"side_bg_color\":\"\",\"tail_color\":\"#A45100\",\"tail_color_selected\":\"#FFB113\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1683039767001,\"name\":\"章章梦工厂\",\"preview\":\"https://i0.hdslb.com/bfs/garb/555033074a243694e16f7ac26e30669920185fa3.jpg\",\"ver\":1683087502,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/4e658604421dca5c1f4bd081440d2c124c21df54.zip\",\"package_md5\":\"933f6c5cef56ce396ebd4e04fb11aa97\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#FEE5B4\",\"side_bg_color\":\"\",\"tail_color\":\"#BA6177\",\"tail_color_selected\":\"#782E41\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1683341615001,\"name\":\"星光六角螈\",\"preview\":\"https://i0.hdslb.com/bfs/garb/b8a910356879ecddf35705157dab18eb016b23b3.png\",\"ver\":1683353506,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/5259062476c4fb8731ce2d7031a0d1c9aa299a0d.zip\",\"package_md5\":\"75d4f03caeafa73fd6440485c9e4a053\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#FFFFFF\",\"side_bg_color\":\"\",\"tail_color\":\"#9465B7\",\"tail_color_selected\":\"#E485CF\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1683355602001,\"name\":\"脑洞波系列主题装扮-贝拉\",\"preview\":\"https://i0.hdslb.com/bfs/garb/7217b87aee2b2522f84970874307bab271db8b06.png\",\"ver\":1683630000,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/d87bf2d15462e2a00957593bb0a248e99448fae7.zip\",\"package_md5\":\"d5ad4ec45fb657ee2861de3107e3a849\",\"data\":{\"color_mode\":\"dark\",\"color\":\"#ffffff\",\"color_second_page\":\"#302C49\",\"side_bg_color\":\"\",\"tail_color\":\"#FFFFFF\",\"tail_color_selected\":\"#9AC8E2\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}},{\"id\":1683518214001,\"name\":\"蜜桃猫情侣篇\",\"preview\":\"https://i0.hdslb.com/bfs/garb/2cf56cdbaecc803804b6636b183b4e3f73c72338.jpg\",\"ver\":1683522964,\"package_url\":\"https://i0.hdslb.com/bfs/garb/zip/293a1db879bcbb6b13afd7913a74840fc2cdb3ee.zip\",\"package_md5\":\"c07353adfa361f061eeaf2e71f00478b\",\"data\":{\"color_mode\":\"light\",\"color\":\"#000000\",\"color_second_page\":\"#FFD6D6\",\"side_bg_color\":\"\",\"tail_color\":\"#FFFFFF\",\"tail_color_selected\":\"#FFE0B3\",\"tail_icon_ani\":false,\"tail_icon_ani_mode\":\"once\",\"head_myself_mp4_play\":\"loop\",\"pub_btn_shade_color_top\":\"\",\"pub_btn_shade_color_bottom\":\"\",\"pub_btn_plus_color\":\"\",\"tail_icon_mode\":\"img\"}}\n\t\t\t\t],\n\t\t\t\t\"load_equip\":[\n\t\t\t\t\t{\"id\":2531,\"name\":\"初音未来13周年\",\"ver\":\"1598602035\",\"loading_url\":\"https://i0.hdslb.com/bfs/garb/item/9b12e8b5cc16a4c2e71e91c43796f09d5e132847.webp\"},{\"id\":4125,\"name\":\"良辰美景·不问天\",\"ver\":\"1612771141\",\"loading_url\":\"https://i0.hdslb.com/bfs/garb/item/4d6ac226ba78cc4fe14c3c97f3bd0bb2e7166c73.webp\"},{\"id\":32263,\"name\":\"EveOneCat2\",\"ver\":\"1632046310\",\"loading_url\":\"https://i0.hdslb.com/bfs/garb/item/880560233ce3fe7bde792f619bc02ac7b59fb02a.webp\"},{\"id\":33460,\"name\":\"有栖mana\",\"ver\":\"1639638609\",\"loading_url\":\"https://i0.hdslb.com/bfs/garb/item/a6a0063cfb3855035191b50a5e8384911a83bf48.webp\"},{\"id\":34811,\"name\":\"嘉然个性装扮2.0\",\"ver\":1650337335,\"loading_url\":\"https://i0.hdslb.com/bfs/garb/item/fed79dceb1ea584a3f336e58689fbe5ae93f69a6.webp\"},{\"id\":49391,\"name\":\"提摩西小队第二弹\",\"ver\":\"1677753596\",\"loading_url\":\"https://i0.hdslb.com/bfs/garb/item/a248fb3fe86cf2009ce68e7e4d485b7c6229f6aa.webp\"},{\"id\":1680172285001,\"name\":\"豆豆摇头晃脑\",\"ver\":\"1682766010\",\"loading_url\":\"https://i0.hdslb.com/bfs/baselabs/op/0de868e5c679962dd4ef1187c6754ea4059eec4d89f0467dc0378b77eaf5c1c4.webp\"},{\"id\":1680280135001,\"name\":\"幻想乡的日常 第1弹\",\"ver\":\"1680606000\",\"loading_url\":\"https://i0.hdslb.com/bfs/baselabs/op/6f33bea9f45c5dac7468ab82065a66e3c1b415cb582a3d66a843d68b142f9ebd.webp\"}\n\t\t\t\t]\n\t\t\t},\n\t\t\t\"Private\":{\n\t\t\t}\n\t\t}\n\t},\n\t\"Default\": {\n\t\t\"Settings\":{\"Switch\":\"true\"}\n\t}\n};\n\n/***************** Processing *****************/\n(async () => {\n\tconst { Settings, Caches, Configs } = setENV(\"BiliBili\", \"Modified\", DataBase);\n\t$.log(`⚠ ${$.name}`, `Settings.Switch: ${Settings?.Switch}`, \"\");\n\tswitch (Settings?.Switch) {\n\t\tcase true:\n\t\tdefault:\n\t\t\tlet url = URL.parse($request?.url);\n\t\t\tconst METHOD = $request?.method, HOST = url?.host, PATH = url?.path, PATHs = PATH.split(\"/\");\n\t\t\t// 解析格式\n\t\t\tconst FORMAT = ($response?.headers?.[\"Content-Type\"] ?? $response?.headers?.[\"content-type\"])?.split(\";\")?.[0];\n\t\t\t$.log(`⚠ ${$.name}`, `METHOD: ${METHOD}`, `HOST: ${HOST}`, `PATH: ${PATH}`, `FORMAT: ${FORMAT}`, \"\");\n\t\t\t// 创建空数据\n\t\t\tlet body = { \"code\": 0, \"message\": \"0\", \"data\": {} };\n\t\t\t// 格式判断\n\t\t\tswitch (FORMAT) {\n\t\t\t\tcase undefined: // 视为无body\n\t\t\t\t\tbreak;\n\t\t\t\tcase \"application/x-www-form-urlencoded\":\n\t\t\t\tcase \"text/plain\":\n\t\t\t\tcase \"text/html\":\n\t\t\t\tdefault:\n\t\t\t\t\tbreak;\n\t\t\t\tcase \"text/xml\":\n\t\t\t\tcase \"text/plist\":\n\t\t\t\tcase \"application/xml\":\n\t\t\t\tcase \"application/plist\":\n\t\t\t\tcase \"application/x-plist\":\n\t\t\t\t\tbreak;\n\t\t\t\tcase \"text/json\":\n\t\t\t\tcase \"application/json\":\n\t\t\t\t\tbody = JSON.parse($response.body);\n\t\t\t\t\tlet data = body.data;\n\t\t\t\t\t// 解析链接\n\t\t\t\t\tswitch (HOST) {\n\t\t\t\t\t\tcase \"www.bilibili.com\":\n\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\tcase \"app.bilibili.com\":\n\t\t\t\t\t\tcase \"app.biliapi.net\":\n\t\t\t\t\t\t\tswitch (PATH) {\n\t\t\t\t\t\t\t\tcase \"x/v2/splash/show\": // 开屏页\n\t\t\t\t\t\t\t\tcase \"x/v2/splash/list\": // 开屏页\n\t\t\t\t\t\t\t\tcase \"x/v2/splash/brand/list\": // 开屏页\n\t\t\t\t\t\t\t\tcase \"x/v2/splash/event/list2\": // 开屏页\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/v2/feed/index\": // 推荐页\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/v2/feed/index/story\": // 推荐story页\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/v2/search/square\": // 搜索页\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/v2/account/myinfo\": // 信息页\n\t\t\t\t\t\t\t\t\tif (Settings?.Private?.coin) {\n\t\t\t\t\t\t\t\t\t\tdata.coins = Settings.Private.coin;\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tif (Settings?.Private.bcoin) {\n\t\t\t\t\t\t\t\t\t\tdata.bcoin = Settings.Private.bcoin;\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tif (Settings?.Private.level) {\n\t\t\t\t\t\t\t\t\t\tdata.level = Settings.Private.level;\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tif (Settings?.Private.vip) {\n\t\t\t\t\t\t\t\t\t\tdata.vip = {\n\t\t\t\t\t\t\t\t\t\t\ttype: 2,\n\t\t\t\t\t\t\t\t\t\t\tstatus: 1,\n\t\t\t\t\t\t\t\t\t\t\tdue_date: 4102329600000,\n\t\t\t\t\t\t\t\t\t\t\tvip_pay_type: 0,\n\t\t\t\t\t\t\t\t\t\t\ttheme_type: 0,\n\t\t\t\t\t\t\t\t\t\t\tlabel: {\n\t\t\t\t\t\t\t\t\t\t\t\tpath: \"\",\n\t\t\t\t\t\t\t\t\t\t\t\ttext: \"年度大会员\",\n\t\t\t\t\t\t\t\t\t\t\t\tlabel_theme: \"hundred_annual_vip\",\n\t\t\t\t\t\t\t\t\t\t\t\ttext_color: \"#FFFFFF\",\n\t\t\t\t\t\t\t\t\t\t\t\tbg_style: 1,\n\t\t\t\t\t\t\t\t\t\t\t\tbg_color: \"#FB7299\",\n\t\t\t\t\t\t\t\t\t\t\t\tborder_color: \"\",\n\t\t\t\t\t\t\t\t\t\t\t\tuse_img_label: true,\n\t\t\t\t\t\t\t\t\t\t\t\timg_label_uri_hans: \"\",\n\t\t\t\t\t\t\t\t\t\t\t\timg_label_uri_hant: \"\",\n\t\t\t\t\t\t\t\t\t\t\t\timg_label_uri_hans_static: \"https://i0.hdslb.com/bfs/vip/8d7e624d13d3e134251e4174a7318c19a8edbd71.png\",\n\t\t\t\t\t\t\t\t\t\t\t\timg_label_uri_hant_static: \"https://i0.hdslb.com/bfs/activity-plat/static/20220614/e369244d0b14644f5e1a06431e22a4d5/VEW8fCC0hg.png\"\n\t\t\t\t\t\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t\t\t\t\tavatar_subscript: 1,\n\t\t\t\t\t\t\t\t\t\t\tnickname_color: \"#FB7299\",\n\t\t\t\t\t\t\t\t\t\t\trole: 3,\n\t\t\t\t\t\t\t\t\t\t\tavatar_subscript_url: \"\",\n\t\t\t\t\t\t\t\t\t\t\ttv_vip_status: 1,\n\t\t\t\t\t\t\t\t\t\t\ttv_vip_pay_type: 0\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tbody.data = data;\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/v2/account/mine\": // 我的页\n\t\t\t\t\t\t\t\t\tif (Settings?.Private?.coin) {\n\t\t\t\t\t\t\t\t\t\tdata.coin = Settings.Private.coin;\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tif (Settings?.Private?.bcoin) {\n\t\t\t\t\t\t\t\t\t\tdata.bcoin = Settings.Private.bcoin;\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tif (Settings?.Private?.follower) {\n\t\t\t\t\t\t\t\t\t\tdata.follower = Settings.Private.follower;\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tif (Settings?.Private?.level) {\n\t\t\t\t\t\t\t\t\t\tdata.level = Settings.Private.level;\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tif (Settings?.Private?.vip) {\n\t\t\t\t\t\t\t\t\t\tdata.senior_gate.identity = 2;\n\t\t\t\t\t\t\t\t\t\tdata.senior_gate.member_text = \"硬核会员\";\n\t\t\t\t\t\t\t\t\t\tdata.vip_type = 2;\n\t\t\t\t\t\t\t\t\t\tdata.achievement = {\n\t\t\t\t\t\t\t\t\t\t\tsenior_gate_flash:\n\t\t\t\t\t\t\t\t\t\t\t\t\t{icon: \"https://i0.hdslb.com/bfs/activity-plat/static/20220818/367d27000e27de458c114d7ca4ded948/6TQojRgCjO.webp\"},\n\t\t\t\t\t\t\t\t\t\t\ttop_level_flash:\n\t\t\t\t\t\t\t\t\t\t\t\t\t{icon: \"https://i0.hdslb.com/bfs/activity-plat/static/20220818/367d27000e27de458c114d7ca4ded948/t5iD0zNIbM.webp\"}\n\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t\tdelete data.vip_section_v2;\n\t\t\t\t\t\t\t\t\t\tdelete data.vip_section;\n\t\t\t\t\t\t\t\t\t\tdata.vip = {\n\t\t\t\t\t\t\t\t\t\t\tstatus: 1,\n\t\t\t\t\t\t\t\t\t\t\tavatar_subscript: 1,\n\t\t\t\t\t\t\t\t\t\t\tnickname_color: \"#FB7299\",\n\t\t\t\t\t\t\t\t\t\t\tdue_date: 4102329600000,\n\t\t\t\t\t\t\t\t\t\t\trole: 3,\n\t\t\t\t\t\t\t\t\t\t\tvip_pay_type: 0,\n\t\t\t\t\t\t\t\t\t\t\tavatar_subscript_url: \"\",\n\t\t\t\t\t\t\t\t\t\t\tlabel: {\n\t\t\t\t\t\t\t\t\t\t\t\tbg_color: \"#FB7299\",\n\t\t\t\t\t\t\t\t\t\t\t\tbg_style: 1,\n\t\t\t\t\t\t\t\t\t\t\t\ttext: \"年度大会员\",\n\t\t\t\t\t\t\t\t\t\t\t\tborder_color: \"\",\n\t\t\t\t\t\t\t\t\t\t\t\tpath: \"\",\n\t\t\t\t\t\t\t\t\t\t\t\timage: \"https://i0.hdslb.com/bfs/vip/8d7e624d13d3e134251e4174a7318c19a8edbd71.png\",\n\t\t\t\t\t\t\t\t\t\t\t\tlabel_theme: \"hundred_annual_vip\",\n\t\t\t\t\t\t\t\t\t\t\t\ttext_color: \"#FFFFFF\"\n\t\t\t\t\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t\t\t\t\ttype: 2,\n\t\t\t\t\t\t\t\t\t\t\tthemeType: 0,\n\t\t\t\t\t\t\t\t\t\t\ttheme_type: 0\n\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tbody.data = data;\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/v2/space\": // 空间页\n\t\t\t\t\t\t\t\t\tif ($request.headers['x-bili-mid'] === data.card.mid) { //判断为用户本人，其他人不做修改\n\t\t\t\t\t\t\t\t\t\tif (Settings?.Private?.follower) {\n\t\t\t\t\t\t\t\t\t\t\tdata.card.fans = Settings.Private.follower;\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t\tif (Settings?.Private?.level) {\n\t\t\t\t\t\t\t\t\t\t\tdata.card.level_info.current_level = Settings.Private.level;\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t\tif (Settings?.Private?.vip) {\n\t\t\t\t\t\t\t\t\t\t\tdata.card.level_info.senior_inquiry.inquiry_text = \"硬核会员\";\n\t\t\t\t\t\t\t\t\t\t\tdata.card.vip = {\n\t\t\t\t\t\t\t\t\t\t\t\tvipStatusWarn: \"\",\n\t\t\t\t\t\t\t\t\t\t\t\tvipType: 2,\n\t\t\t\t\t\t\t\t\t\t\t\tdueRemark: \"\",\n\t\t\t\t\t\t\t\t\t\t\t\tvipDueDate: 4102329600000,\n\t\t\t\t\t\t\t\t\t\t\t\taccessStatus: 0,\n\t\t\t\t\t\t\t\t\t\t\t\tvipStatus: 1,\n\t\t\t\t\t\t\t\t\t\t\t\tthemeType: 0,\n\t\t\t\t\t\t\t\t\t\t\t\tlabel: {\n\t\t\t\t\t\t\t\t\t\t\t\t\tbg_color: \"#FB7299\",\n\t\t\t\t\t\t\t\t\t\t\t\t\tbg_style: 1,\n\t\t\t\t\t\t\t\t\t\t\t\t\ttext: \"年度大会员\",\n\t\t\t\t\t\t\t\t\t\t\t\t\tborder_color: \"\",\n\t\t\t\t\t\t\t\t\t\t\t\t\tpath: \"\",\n\t\t\t\t\t\t\t\t\t\t\t\t\timage: \"https://i0.hdslb.com/bfs/vip/8d7e624d13d3e134251e4174a7318c19a8edbd71.png\",\n\t\t\t\t\t\t\t\t\t\t\t\t\tlabel_theme: \"annual_vip\",\n\t\t\t\t\t\t\t\t\t\t\t\t\ttext_color: \"#FFFFFF\"\n\t\t\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t\tif (Settings?.Private?.like) {\n\t\t\t\t\t\t\t\t\t\t\tdata.card.likes.like_num = Settings.Private.like;\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tbody.data = data;\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/resource/show/skin\": // 皮肤页\n\t\t\t\t\t\t\t\t\tdata.user_equip = Configs.Skin.user_equip.find(e => {\n\t\t\t\t\t\t\t\t\t\tif (Settings.Skin.user_equip.toString() === e.id.toString()) {\n\t\t\t\t\t\t\t\t\t\t\t$.log(\"切换皮肤为: \"+ e.name);\n\t\t\t\t\t\t\t\t\t\t\treturn e;\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t});\n\t\t\t\t\t\t\t\t\tdata.load_equip = Configs.Skin.load_equip.find(e => {\n\t\t\t\t\t\t\t\t\t\tif (Settings.Skin.load_equip.toString() === e.id.toString()) {\n\t\t\t\t\t\t\t\t\t\t\t$.log(\"切换加载动画为: \"+ e.name);\n\t\t\t\t\t\t\t\t\t\t\treturn e;\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t});\n\t\t\t\t\t\t\t\t\tbody.data = data;\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\tcase \"api.bilibili.com\":\n\t\t\t\t\t\tcase \"api.biliapi.net\":\n\t\t\t\t\t\t\tswitch (PATH) {\n\t\t\t\t\t\t\t\tcase \"pgc/player/api/playurl\": // 番剧-播放地址-api\n\t\t\t\t\t\t\t\tcase \"pgc/player/web/playurl\": // 番剧-播放地址-web\n\t\t\t\t\t\t\t\tcase \"pgc/player/web/playurl/html5\":  // 番剧-播放地址-web-HTML5\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"pgc/view/v2/app/season\": // 番剧页面-内容-app\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"pgc/view/web/season\": // 番剧-内容-web\n\t\t\t\t\t\t\t\tcase \"pgc/view/pc/season\": // 番剧-内容-pc\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"pgc/page/bangumi\": // 观影页\n\t\t\t\t\t\t\t\tcase \"pgc/page/cinema/tab\": // 观影页\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/vip/web/vip_center/combine\": // 会员页\n\t\t\t\t\t\t\t\t\tif (Settings?.Private?.vip) {\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.theme_type = 0;\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.label = {\n\t\t\t\t\t\t\t\t\t\t\timg_label_uri_hans_static: \"https://i0.hdslb.com/bfs/vip/8d7e624d13d3e134251e4174a7318c19a8edbd71.png\",\n\t\t\t\t\t\t\t\t\t\t\tuse_img_label: true,\n\t\t\t\t\t\t\t\t\t\t\timg_label_uri_hant_static: \"https://i0.hdslb.com/bfs/vip/8d7e624d13d3e134251e4174a7318c19a8edbd71.png\",\n\t\t\t\t\t\t\t\t\t\t\tbg_color: \"#FB7299\",\n\t\t\t\t\t\t\t\t\t\t\tbg_style: 1,\n\t\t\t\t\t\t\t\t\t\t\ttext: \"年度大会员\",\n\t\t\t\t\t\t\t\t\t\t\tborder_color: \"\",\n\t\t\t\t\t\t\t\t\t\t\timg_label_uri_hans: \"\",\n\t\t\t\t\t\t\t\t\t\t\timg_label_uri_hant: \"\",\n\t\t\t\t\t\t\t\t\t\t\tlabel_theme: \"hundred_annual_vip\",\n\t\t\t\t\t\t\t\t\t\t\ttext_color: \"#FFFFFF\"\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.vip_pay_type = 0,\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.vip_due_date = 4102329600000,\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.avatar_subscript = 1,\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.is_new_user = false,\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.tip_material = null,\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.vip_type = 2,\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.avatar_subscript_url = \"https://i0.hdslb.com/bfs/vip/icon_Certification_big_member_22_3x.png\",\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.vip_status = 1,\n\t\t\t\t\t\t\t\t\t\tdata.user.vip.nickname_color = \"#FB7299\"\n\t\t\t\t\t\t\t\t\t\tdata.user.account_exception_text = \"\",\n\t\t\t\t\t\t\t\t\t\tdata.user.vip_keep_time = 946656000,\n\t\t\t\t\t\t\t\t\t\tdata.user.notice = {\n\t\t\t\t\t\t\t\t\t\t\ttv_text: \"\",\n\t\t\t\t\t\t\t\t\t\t\tsurplus_seconds: 0,\n\t\t\t\t\t\t\t\t\t\t\ttv_surplus_seconds: 0,\n\t\t\t\t\t\t\t\t\t\t\ttype: 0,\n\t\t\t\t\t\t\t\t\t\t\tcan_close: false,\n\t\t\t\t\t\t\t\t\t\t\ttext: \"\"\n\t\t\t\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t\t\t\tdata.user.background_image_small = \"\",\n\t\t\t\t\t\t\t\t\t\tdata.user.is_auto_renew = false,\n\t\t\t\t\t\t\t\t\t\tdata.user.panel_sub_title = \"\",\n\t\t\t\t\t\t\t\t\t\tdata.user.tv = {\n\t\t\t\t\t\t\t\t\t\t\tvip_pay_type: 0,\n\t\t\t\t\t\t\t\t\t\t\tstatus: 1,\n\t\t\t\t\t\t\t\t\t\t\ttype: 1,\n\t\t\t\t\t\t\t\t\t\t\tdue_date: 4102329600000\n\t\t\t\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t\t\t\tdata.user.background_image_big = \"\",\n\t\t\t\t\t\t\t\t\t\tdata.user.vip_overdue_explain = \"年度大会员有效期 2099/12/31\",\n\t\t\t\t\t\t\t\t\t\tdata.user.tv_overdue_explain = \"超级大会员有效期 2099/12/31\",\n\t\t\t\t\t\t\t\t\t\tdata.user.renew = {\n\t\t\t\t\t\t\t\t\t\t\tlink: \"\",\n\t\t\t\t\t\t\t\t\t\t\ttext: \"\"\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tbody.data = data;\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/vip/price/panel/lexi\": // 会员页\n\t\t\t\t\t\t\t\t\tif (Settings?.Private?.vip) {\n\t\t\t\t\t\t\t\t\t\tdata.basic.user_info = {\n\t\t\t\t\t\t\t\t\t\t\tvip_status: 1,\n\t\t\t\t\t\t\t\t\t\t\tvip_type: 2,\n\t\t\t\t\t\t\t\t\t\t\tvip_overdue_time: 4102329600000,\n\t\t\t\t\t\t\t\t\t\t\ttv_vip_overdue_time: 4102329600000,\n\t\t\t\t\t\t\t\t\t\t\ttv_vip_status: 1\n\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tbody.data = data;\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/vip/top_panel_info\": // 续费页\n\t\t\t\t\t\t\t\t\tif (Settings?.Private?.vip) {\n\t\t\t\t\t\t\t\t\t\tdata.ever_vip = false;\n\t\t\t\t\t\t\t\t\t\tdata.vip_overdue_time = 0;\n\t\t\t\t\t\t\t\t\t\tdata.vip_type = 2;\n\t\t\t\t\t\t\t\t\t\tdata.tv = \"超级大会员：有效期至2099-12-31\";\n\t\t\t\t\t\t\t\t\t\tdata.vip_status = 1;\n\t\t\t\t\t\t\t\t\t\tdata.vip = \"大会员：有效期至2099-12-31\";\n\t\t\t\t\t\t\t\t\t\tdata.tv_vip_status = 1;\n\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\tbody.data = data;\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/player/wbi/playurl\": // UGC-用户生产内容-播放地址\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase \"x/space/acc/info\": // 用户空间-账号信息-pc\n\t\t\t\t\t\t\t\tcase \"x/space/wbi/acc/info\": // 用户空间-账号信息-wbi\n\t\t\t\t\t\t\t\t\tswitch (url.params?.vmid || url.params?.mid) {\n\t\t\t\t\t\t\t\t\t\tcase \"11783021\": // 哔哩哔哩番剧出差\n\t\t\t\t\t\t\t\t\t\tcase \"1988098633\": // b站_戲劇咖\n\t\t\t\t\t\t\t\t\t\tcase \"2042149112\": // b站_綜藝咖\n\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\tdefault:\n\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\tcase \"api.live.bilibili.com\":\n\t\t\t\t\t\t\tswitch (PATH) {\n\t\t\t\t\t\t\t\tcase \"xlive/app-room/v1/index/getInfoByRoom\": // 直播\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t};\n\t\t\t\t\t$response.body = JSON.stringify(body);\n\t\t\t\t\tbreak;\n\t\t\t\tcase \"application/x-protobuf\":\n\t\t\t\tcase \"application/grpc\":\n\t\t\t\tcase \"application/grpc+proto\":\n\t\t\t\tcase \"applecation/octet-stream\":\n\t\t\t\t\tlet rawBody = $.isQuanX() ? new Uint8Array($response.bodyBytes) : $response.body;\n\t\t\t\t\t//$.log(`🚧 ${$.name}`, `isBuffer? ${ArrayBuffer.isView(rawBody)}: ${JSON.stringify(rawBody)}`, \"\");\n\t\t\t\t\t/******************  initialization start  *******************/\n\t\t\t\t\t/******************  initialization finish  ******************/\n\t\t\t\t\tswitch (FORMAT) {\n\t\t\t\t\t\tcase \"application/x-protobuf\":\n\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\tcase \"application/grpc\":\n\t\t\t\t\t\tcase \"application/grpc+proto\":\n\t\t\t\t\t\t\t/******************  initialization finish  ******************/\n\t\t\t\t\t\t\t// 先拆分B站gRPC校验头和protobuf数据体\n\t\t\t\t\t\t\tlet header = rawBody.slice(0, 5);\n\t\t\t\t\t\t\tbody = rawBody.slice(5);\n\t\t\t\t\t\t\t// 处理response压缩protobuf数据体\n\t\t\t\t\t\t\tswitch (header?.[0]) {\n\t\t\t\t\t\t\t\tcase 0: // unGzip\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\tcase 1: // Gzip\n\t\t\t\t\t\t\t\t\tbody = pako.ungzip(body);\n\t\t\t\t\t\t\t\t\theader[0] = 0; // unGzip\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t// 解析链接并处理protobuf数据\n\t\t\t\t\t\t\tswitch (HOST) {\n\t\t\t\t\t\t\t\tcase \"grpc.biliapi.net\": // HTTP/2\n\t\t\t\t\t\t\t\tcase \"app.bilibili.com\": // HTTP/1.1\n\t\t\t\t\t\t\t\t\t/******************  initialization finish  ******************/\n\t\t\t\t\t\t\t\t\tswitch (PATHs?.[0]) {\n\t\t\t\t\t\t\t\t\t\tcase \"bilibili.app.playurl.v1.PlayURL\": // 普通视频\n\t\t\t\t\t\t\t\t\t\t\tswitch (PATHs?.[1]) {\n\t\t\t\t\t\t\t\t\t\t\t\tcase \"PlayView\": // 播放地址\n\t\t\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\t\t\tcase \"PlayConf\": // 播放配置\n\t\t\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\tcase \"bilibili.app.dynamic.v2.Dynamic\": // 动态\n\t\t\t\t\t\t\t\t\t\t\tswitch (PATHs?.[1]) {\n\t\t\t\t\t\t\t\t\t\t\t\tcase \"DynAll\": // 视频动态\n\t\t\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\tcase \"bilibili.app.view.v1.View\": // 视频\n\t\t\t\t\t\t\t\t\t\t\tswitch (PATHs?.[1]) {\n\t\t\t\t\t\t\t\t\t\t\t\tcase \"View\": // 视频播放页\n\t\t\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\tcase \"bilibili.pgc.gateway.player.v2.PlayURL\": // 番剧\n\n\t\t\t\t\t\t\t\t\t\t\tswitch (PATHs?.[1]) {\n\t\t\t\t\t\t\t\t\t\t\t\tcase \"PlayView\": { // 播放地址\n\t\t\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t\t\t\tcase \"PlayConf\": // 播放配置\n\t\t\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\tcase \"bilibili.app.nativeact.v1.NativeAct\": // 活动-节目、动画、韩综（港澳台）\n\t\t\t\t\t\t\t\t\t\t\tswitch (PATHs?.[1]) {\n\t\t\t\t\t\t\t\t\t\t\t\tcase \"Index\": // 首页\n\t\t\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\tcase \"bilibili.app.interface.v1.Search\": // 搜索框\n\t\t\t\t\t\t\t\t\t\t\tswitch (PATHs?.[1]) {\n\t\t\t\t\t\t\t\t\t\t\t\tcase \"Suggest3\": // 搜索建议\n\t\t\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\tcase \"bilibili.polymer.app.search.v1.Search\": // 搜索结果\n\t\t\t\t\t\t\t\t\t\t\t/******************  initialization start  *******************/\n\t\t\t\t\t\t\t\t\t\t\t/******************  initialization finish  *******************/\n\t\t\t\t\t\t\t\t\t\t\tswitch (PATHs?.[1]) {\n\t\t\t\t\t\t\t\t\t\t\t\tcase \"SearchAll\": { // 全部结果（综合）\n\t\t\t\t\t\t\t\t\t\t\t\t\t/******************  initialization start  *******************/\n\t\t\t\t\t\t\t\t\t\t\t\t\t/******************  initialization finish  *******************/\n\t\t\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t\t\t\tcase \"SearchByType\": { // 分类结果（番剧、用户、影视、专栏）\n\t\t\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\t// protobuf部分处理完后，重新计算并添加B站gRPC校验头\n\t\t\t\t\t\t\trawBody = newRawBody({ header, body }); // gzip压缩有问题，别用\n\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t};\n\t\t\t\t\t// 写入二进制数据\n\t\t\t\t\tif ($.isQuanX()) $response.bodyBytes = rawBody\n\t\t\t\t\telse $response.body = rawBody;\n\t\t\t\t\tbreak;\n\t\t\t};\n\t\t\tbreak;\n\t\tcase \"false\":\n\t\t\tbreak;\n\t}\n})()\n\t.catch((e) => $.logErr(e))\n\t.finally(() => {\n\t\tswitch ($response) {\n\t\t\tdefault: { // 有回复数据，返回回复数据\n\t\t\t\tconst FORMAT = ($response?.headers?.[\"Content-Type\"] ?? $response?.headers?.[\"content-type\"])?.split(\";\")?.[0];\n\t\t\t\t$.log(`🎉 ${$.name}, finally`, `$response`, `FORMAT: ${FORMAT}`, \"\");\n\t\t\t\t//$.log(`🚧 ${$.name}, finally`, `$response: ${JSON.stringify($response)}`, \"\");\n\t\t\t\tif ($response?.headers?.[\"Content-Encoding\"]) $response.headers[\"Content-Encoding\"] = \"identity\";\n\t\t\t\tif ($response?.headers?.[\"content-encoding\"]) $response.headers[\"content-encoding\"] = \"identity\";\n\t\t\t\tif ($.isQuanX()) {\n\t\t\t\t\tswitch (FORMAT) {\n\t\t\t\t\t\tcase undefined: // 视为无body\n\t\t\t\t\t\t\t// 返回普通数据\n\t\t\t\t\t\t\t$.done({ headers: $response.headers });\n\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\tcase \"application/x-www-form-urlencoded\":\n\t\t\t\t\t\tcase \"text/plain\":\n\t\t\t\t\t\tcase \"text/html\":\n\t\t\t\t\t\tcase \"text/xml\":\n\t\t\t\t\t\tcase \"text/plist\":\n\t\t\t\t\t\tcase \"application/xml\":\n\t\t\t\t\t\tcase \"application/plist\":\n\t\t\t\t\t\tcase \"application/x-plist\":\n\t\t\t\t\t\tcase \"text/json\":\n\t\t\t\t\t\tcase \"application/json\":\n\t\t\t\t\t\tdefault:\n\t\t\t\t\t\t\t// 返回普通数据\n\t\t\t\t\t\t\t$.done({ headers: $response.headers, body: $response.body });\n\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t\tcase \"application/x-protobuf\":\n\t\t\t\t\t\tcase \"application/grpc\":\n\t\t\t\t\t\tcase \"application/grpc+proto\":\n\t\t\t\t\t\tcase \"applecation/octet-stream\":\n\t\t\t\t\t\t\t// 返回二进制数据\n\t\t\t\t\t\t\t//$.log(`${$response.bodyBytes.byteLength}---${$response.bodyBytes.buffer.byteLength}`);\n\t\t\t\t\t\t\t$.done({ headers: $response.headers, bodyBytes: $response.bodyBytes.buffer.slice($response.bodyBytes.byteOffset, $response.bodyBytes.byteLength + $response.bodyBytes.byteOffset) });\n\t\t\t\t\t\t\tbreak;\n\t\t\t\t\t};\n\t\t\t\t} else $.done($response);\n\t\t\t\tbreak;\n\t\t\t};\n\t\t\tcase undefined: { // 无回复数据\n\t\t\t\tbreak;\n\t\t\t};\n\t\t};\n\t})\n\n/***************** Function *****************/\n/**\n * Set Environment Variables\n * @author VirgilClyne\n * @param {String} name - Persistent Store Key\n * @param {Array} platforms - Platform Names\n * @param {Object} database - Default DataBase\n * @return {Object} { Settings, Caches, Configs }\n */\nfunction setENV(name, platforms, database) {\n\t$.log(`☑️ ${$.name}, Set Environment Variables`, \"\");\n\tlet { Settings, Caches, Configs } = getENV(name, platforms, database);\n\t/***************** Settings *****************/\n\t$.log(`✅ ${$.name}, Set Environment Variables`, `Settings: ${typeof Settings}`, `Settings内容: ${JSON.stringify(Settings)}`, \"\");\n\t/***************** Caches *****************/\n\t//$.log(`✅ ${$.name}, Set Environment Variables`, `Caches: ${typeof Caches}`, `Caches内容: ${JSON.stringify(Caches)}`, \"\");\n\t/***************** Configs *****************/\n\treturn { Settings, Caches, Configs };\n};\n/**\n * Create New Raw Body\n * @author app2smile\n * @param {ArrayBuffer} header - unGzip Header\n * @param {ArrayBuffer} body - unGzip Body\n * @param {String} type - encoding type\n * @return {ArrayBuffer} new raw Body with Checksum Header\n */\nfunction newRawBody({ header, body }, encoding = undefined) {\n\t//$.log(`⚠ ${$.name}, Create New Raw Body`, \"\");\n\t// Header: 1位：是否校验数据 （0或者1） + 4位:校验值（数据长度）\n\tconst flag = (encoding == \"gzip\") ? 1 : (encoding == \"identity\") ? 0 : (encoding == undefined) ? 0 : header?.[0] ?? 0; // encoding flag\n\tconst checksum = Checksum(body.length); // 校验值为未压缩情况下的数据长度, 不是压缩后的长度\n\tif (encoding == \"gzip\") body = pako.gzip(body); // gzip压缩（有问题，别压）\n\tlet rawBody = new Uint8Array(header.length + body.length);\n\trawBody.set([flag], 0) // 0位：Encoding类型，当为1的时候, app会校验1-4位的校验值是否正确\n\trawBody.set(checksum, 1) // 1-4位： 校验值(4位)\n\trawBody.set(body, 5); // 5-end位：protobuf数据\n\t//$.log(`🎉 ${$.name}, Create New Raw Body`, \"\");\n\treturn rawBody;\n\n\t// 计算校验和 (B站为数据本体字节数)\n\tfunction Checksum(num) {\n\t\tlet arr = new ArrayBuffer(4); // an Int32 takes 4 bytes\n\t\tlet view = new DataView(arr);\n\t\t// 首位填充计算过的新数据长度\n\t\tview.setUint32(0, num, false); // byteOffset = 0; litteEndian = false\n\t\treturn new Uint8Array(arr);\n\t};\n};\n\n/***************** Env *****************/\n// prettier-ignore\n// https://github.com/chavyleung/scripts/blob/master/Env.min.js\nfunction Env(t,e){class s{constructor(t){this.env=t}send(t,e=\"GET\"){t=\"string\"==typeof t?{url:t}:t;let s=this.get;return\"POST\"===e&&(s=this.post),new Promise((e,a)=>{s.call(this,t,(t,s,r)=>{t?a(t):e(s)})})}get(t){return this.send.call(this.env,t)}post(t){return this.send.call(this.env,t,\"POST\")}}return new class{constructor(t,e){this.name=t,this.http=new s(this),this.data=null,this.dataFile=\"box.dat\",this.logs=[],this.isMute=!1,this.isNeedRewrite=!1,this.logSeparator=\"\\n\",this.encoding=\"utf-8\",this.startTime=(new Date).getTime(),Object.assign(this,e),this.log(\"\",`\\ud83d\\udd14${this.name}, \\u5f00\\u59cb!`)}getEnv(){return\"undefined\"!=typeof $environment&&$environment[\"surge-version\"]?\"Surge\":\"undefined\"!=typeof $environment&&$environment[\"stash-version\"]?\"Stash\":\"undefined\"!=typeof module&&module.exports?\"Node.js\":\"undefined\"!=typeof $task?\"Quantumult X\":\"undefined\"!=typeof $loon?\"Loon\":\"undefined\"!=typeof $rocket?\"Shadowrocket\":void 0}isNode(){return\"Node.js\"===this.getEnv()}isQuanX(){return\"Quantumult X\"===this.getEnv()}isSurge(){return\"Surge\"===this.getEnv()}isLoon(){return\"Loon\"===this.getEnv()}isShadowrocket(){return\"Shadowrocket\"===this.getEnv()}isStash(){return\"Stash\"===this.getEnv()}toObj(t,e=null){try{return JSON.parse(t)}catch{return e}}toStr(t,e=null){try{return JSON.stringify(t)}catch{return e}}getjson(t,e){let s=e;const a=this.getdata(t);if(a)try{s=JSON.parse(this.getdata(t))}catch{}return s}setjson(t,e){try{return this.setdata(JSON.stringify(t),e)}catch{return!1}}getScript(t){return new Promise(e=>{this.get({url:t},(t,s,a)=>e(a))})}runScript(t,e){return new Promise(s=>{let a=this.getdata(\"@chavy_boxjs_userCfgs.httpapi\");a=a?a.replace(/\\n/g,\"\").trim():a;let r=this.getdata(\"@chavy_boxjs_userCfgs.httpapi_timeout\");r=r?1*r:20,r=e&&e.timeout?e.timeout:r;const[i,o]=a.split(\"@\"),n={url:`http://${o}/v1/scripting/evaluate`,body:{script_text:t,mock_type:\"cron\",timeout:r},headers:{\"X-Key\":i,Accept:\"*/*\"},timeout:r};this.post(n,(t,e,a)=>s(a))}).catch(t=>this.logErr(t))}loaddata(){if(!this.isNode())return{};{this.fs=this.fs?this.fs:require(\"fs\"),this.path=this.path?this.path:require(\"path\");const t=this.path.resolve(this.dataFile),e=this.path.resolve(process.cwd(),this.dataFile),s=this.fs.existsSync(t),a=!s&&this.fs.existsSync(e);if(!s&&!a)return{};{const a=s?t:e;try{return JSON.parse(this.fs.readFileSync(a))}catch(t){return{}}}}}writedata(){if(this.isNode()){this.fs=this.fs?this.fs:require(\"fs\"),this.path=this.path?this.path:require(\"path\");const t=this.path.resolve(this.dataFile),e=this.path.resolve(process.cwd(),this.dataFile),s=this.fs.existsSync(t),a=!s&&this.fs.existsSync(e),r=JSON.stringify(this.data);s?this.fs.writeFileSync(t,r):a?this.fs.writeFileSync(e,r):this.fs.writeFileSync(t,r)}}lodash_get(t,e,s){const a=e.replace(/\\[(\\d+)\\]/g,\".$1\").split(\".\");let r=t;for(const t of a)if(r=Object(r)[t],void 0===r)return s;return r}lodash_set(t,e,s){return Object(t)!==t?t:(Array.isArray(e)||(e=e.toString().match(/[^.[\\]]+/g)||[]),e.slice(0,-1).reduce((t,s,a)=>Object(t[s])===t[s]?t[s]:t[s]=Math.abs(e[a+1])>>0==+e[a+1]?[]:{},t)[e[e.length-1]]=s,t)}getdata(t){let e=this.getval(t);if(/^@/.test(t)){const[,s,a]=/^@(.*?)\\.(.*?)$/.exec(t),r=s?this.getval(s):\"\";if(r)try{const t=JSON.parse(r);e=t?this.lodash_get(t,a,\"\"):e}catch(t){e=\"\"}}return e}setdata(t,e){let s=!1;if(/^@/.test(e)){const[,a,r]=/^@(.*?)\\.(.*?)$/.exec(e),i=this.getval(a),o=a?\"null\"===i?null:i||\"{}\":\"{}\";try{const e=JSON.parse(o);this.lodash_set(e,r,t),s=this.setval(JSON.stringify(e),a)}catch(e){const i={};this.lodash_set(i,r,t),s=this.setval(JSON.stringify(i),a)}}else s=this.setval(t,e);return s}getval(t){switch(this.getEnv()){case\"Surge\":case\"Loon\":case\"Stash\":case\"Shadowrocket\":return $persistentStore.read(t);case\"Quantumult X\":return $prefs.valueForKey(t);case\"Node.js\":return this.data=this.loaddata(),this.data[t];default:return this.data&&this.data[t]||null}}setval(t,e){switch(this.getEnv()){case\"Surge\":case\"Loon\":case\"Stash\":case\"Shadowrocket\":return $persistentStore.write(t,e);case\"Quantumult X\":return $prefs.setValueForKey(t,e);case\"Node.js\":return this.data=this.loaddata(),this.data[e]=t,this.writedata(),!0;default:return this.data&&this.data[e]||null}}initGotEnv(t){this.got=this.got?this.got:require(\"got\"),this.cktough=this.cktough?this.cktough:require(\"tough-cookie\"),this.ckjar=this.ckjar?this.ckjar:new this.cktough.CookieJar,t&&(t.headers=t.headers?t.headers:{},void 0===t.headers.Cookie&&void 0===t.cookieJar&&(t.cookieJar=this.ckjar))}get(t,e=(()=>{})){switch(t.headers&&(delete t.headers[\"Content-Type\"],delete t.headers[\"Content-Length\"],delete t.headers[\"content-type\"],delete t.headers[\"content-length\"]),this.getEnv()){case\"Surge\":case\"Loon\":case\"Stash\":case\"Shadowrocket\":default:this.isSurge()&&this.isNeedRewrite&&(t.headers=t.headers||{},Object.assign(t.headers,{\"X-Surge-Skip-Scripting\":!1})),$httpClient.get(t,(t,s,a)=>{!t&&s&&(s.body=a,s.statusCode=s.status?s.status:s.statusCode,s.status=s.statusCode),e(t,s,a)});break;case\"Quantumult X\":this.isNeedRewrite&&(t.opts=t.opts||{},Object.assign(t.opts,{hints:!1})),$task.fetch(t).then(t=>{const{statusCode:s,statusCode:a,headers:r,body:i,bodyBytes:o}=t;e(null,{status:s,statusCode:a,headers:r,body:i,bodyBytes:o},i,o)},t=>e(t&&t.error||\"UndefinedError\"));break;case\"Node.js\":let s=require(\"iconv-lite\");this.initGotEnv(t),this.got(t).on(\"redirect\",(t,e)=>{try{if(t.headers[\"set-cookie\"]){const s=t.headers[\"set-cookie\"].map(this.cktough.Cookie.parse).toString();s&&this.ckjar.setCookieSync(s,null),e.cookieJar=this.ckjar}}catch(t){this.logErr(t)}}).then(t=>{const{statusCode:a,statusCode:r,headers:i,rawBody:o}=t,n=s.decode(o,this.encoding);e(null,{status:a,statusCode:r,headers:i,rawBody:o,body:n},n)},t=>{const{message:a,response:r}=t;e(a,r,r&&s.decode(r.rawBody,this.encoding))})}}post(t,e=(()=>{})){const s=t.method?t.method.toLocaleLowerCase():\"post\";switch(t.body&&t.headers&&!t.headers[\"Content-Type\"]&&!t.headers[\"content-type\"]&&(t.headers[\"content-type\"]=\"application/x-www-form-urlencoded\"),t.headers&&(delete t.headers[\"Content-Length\"],delete t.headers[\"content-length\"]),this.getEnv()){case\"Surge\":case\"Loon\":case\"Stash\":case\"Shadowrocket\":default:this.isSurge()&&this.isNeedRewrite&&(t.headers=t.headers||{},Object.assign(t.headers,{\"X-Surge-Skip-Scripting\":!1})),$httpClient[s](t,(t,s,a)=>{!t&&s&&(s.body=a,s.statusCode=s.status?s.status:s.statusCode,s.status=s.statusCode),e(t,s,a)});break;case\"Quantumult X\":t.method=s,this.isNeedRewrite&&(t.opts=t.opts||{},Object.assign(t.opts,{hints:!1})),$task.fetch(t).then(t=>{const{statusCode:s,statusCode:a,headers:r,body:i,bodyBytes:o}=t;e(null,{status:s,statusCode:a,headers:r,body:i,bodyBytes:o},i,o)},t=>e(t&&t.error||\"UndefinedError\"));break;case\"Node.js\":let a=require(\"iconv-lite\");this.initGotEnv(t);const{url:r,...i}=t;this.got[s](r,i).then(t=>{const{statusCode:s,statusCode:r,headers:i,rawBody:o}=t,n=a.decode(o,this.encoding);e(null,{status:s,statusCode:r,headers:i,rawBody:o,body:n},n)},t=>{const{message:s,response:r}=t;e(s,r,r&&a.decode(r.rawBody,this.encoding))})}}time(t,e=null){const s=e?new Date(e):new Date;let a={\"M+\":s.getMonth()+1,\"d+\":s.getDate(),\"H+\":s.getHours(),\"m+\":s.getMinutes(),\"s+\":s.getSeconds(),\"q+\":Math.floor((s.getMonth()+3)/3),S:s.getMilliseconds()};/(y+)/.test(t)&&(t=t.replace(RegExp.$1,(s.getFullYear()+\"\").substr(4-RegExp.$1.length)));for(let e in a)new RegExp(\"(\"+e+\")\").test(t)&&(t=t.replace(RegExp.$1,1==RegExp.$1.length?a[e]:(\"00\"+a[e]).substr((\"\"+a[e]).length)));return t}queryStr(t){let e=\"\";for(const s in t){let a=t[s];null!=a&&\"\"!==a&&(\"object\"==typeof a&&(a=JSON.stringify(a)),e+=`${s}=${a}&`)}return e=e.substring(0,e.length-1),e}msg(e=t,s=\"\",a=\"\",r){const i=t=>{switch(typeof t){case void 0:return t;case\"string\":switch(this.getEnv()){case\"Surge\":case\"Stash\":default:return{url:t};case\"Loon\":case\"Shadowrocket\":return t;case\"Quantumult X\":return{\"open-url\":t};case\"Node.js\":return}case\"object\":switch(this.getEnv()){case\"Surge\":case\"Stash\":case\"Shadowrocket\":default:{let e=t.url||t.openUrl||t[\"open-url\"];return{url:e}}case\"Loon\":{let e=t.openUrl||t.url||t[\"open-url\"],s=t.mediaUrl||t[\"media-url\"];return{openUrl:e,mediaUrl:s}}case\"Quantumult X\":{let e=t[\"open-url\"]||t.url||t.openUrl,s=t[\"media-url\"]||t.mediaUrl,a=t[\"update-pasteboard\"]||t.updatePasteboard;return{\"open-url\":e,\"media-url\":s,\"update-pasteboard\":a}}case\"Node.js\":return}default:return}};if(!this.isMute)switch(this.getEnv()){case\"Surge\":case\"Loon\":case\"Stash\":case\"Shadowrocket\":default:$notification.post(e,s,a,i(r));break;case\"Quantumult X\":$notify(e,s,a,i(r));break;case\"Node.js\":}if(!this.isMuteLog){let t=[\"\",\"==============\\ud83d\\udce3\\u7cfb\\u7edf\\u901a\\u77e5\\ud83d\\udce3==============\"];t.push(e),s&&t.push(s),a&&t.push(a),console.log(t.join(\"\\n\")),this.logs=this.logs.concat(t)}}log(...t){t.length>0&&(this.logs=[...this.logs,...t]),console.log(t.join(this.logSeparator))}logErr(t,e){switch(this.getEnv()){case\"Surge\":case\"Loon\":case\"Stash\":case\"Shadowrocket\":case\"Quantumult X\":default:this.log(\"\",`\\u2757\\ufe0f${this.name}, \\u9519\\u8bef!`,t);break;case\"Node.js\":this.log(\"\",`\\u2757\\ufe0f${this.name}, \\u9519\\u8bef!`,t.stack)}}wait(t){return new Promise(e=>setTimeout(e,t))}done(t={}){const e=(new Date).getTime(),s=(e-this.startTime)/1e3;switch(this.log(\"\",`\\ud83d\\udd14${this.name}, \\u7ed3\\u675f! \\ud83d\\udd5b ${s} \\u79d2`),this.log(),this.getEnv()){case\"Surge\":case\"Loon\":case\"Stash\":case\"Shadowrocket\":case\"Quantumult X\":default:$done(t);break;case\"Node.js\":process.exit(1)}}}(t,e)}\n\n/**\n * Get Environment Variables\n * @link https://github.com/VirgilClyne/GetSomeFries/blob/main/function/getENV/getENV.min.js\n * @author VirgilClyne\n * @param {String} key - Persistent Store Key\n * @param {Array} names - Platform Names\n * @param {Object} database - Default Database\n * @return {Object} { Settings, Caches, Configs }\n */\nfunction getENV(key,names,database){let BoxJs=$.getjson(key,database),Argument={};if(\"undefined\"!=typeof $argument&&Boolean($argument)){let arg=Object.fromEntries($argument.split(\"&\").map((item=>item.split(\"=\"))));for(let item in arg)setPath(Argument,item,arg[item])}const Store={Settings:database?.Default?.Settings||{},Configs:database?.Default?.Configs||{},Caches:{}};Array.isArray(names)||(names=[names]);for(let name of names)Store.Settings={...Store.Settings,...database?.[name]?.Settings,...BoxJs?.[name]?.Settings,...Argument},Store.Configs={...Store.Configs,...database?.[name]?.Configs},BoxJs?.[name]?.Caches&&\"string\"==typeof BoxJs?.[name]?.Caches&&(BoxJs[name].Caches=JSON.parse(BoxJs?.[name]?.Caches)),Store.Caches={...Store.Caches,...BoxJs?.[name]?.Caches};return function traverseObject(o,c){for(var t in o){var n=o[t];o[t]=\"object\"==typeof n&&null!==n?traverseObject(n,c):c(t,n)}return o}(Store.Settings,((key,value)=>(\"true\"===value||\"false\"===value?value=JSON.parse(value):\"string\"==typeof value&&(value?.includes(\",\")?value=value.split(\",\"):value&&!isNaN(value)&&(value=parseInt(value,10))),value))),Store;function setPath(object,path,value){path.split(\".\").reduce(((o,p,i)=>o[p]=path.split(\".\").length===++i?value:o[p]||{}),object)}}\n\n// https://github.com/VirgilClyne/GetSomeFries/blob/main/function/URL/URLs.embedded.min.js\nfunction URLs(t){return new class{constructor(t=[]){this.name=\"URL v1.2.2\",this.opts=t,this.json={scheme:\"\",host:\"\",path:\"\",type:\"\",query:{}}}parse(t){let s=t.match(/(?:(?<scheme>.+):\\/\\/(?<host>[^/]+))?\\/?(?<path>[^?]+)?\\??(?<query>[^?]+)?/)?.groups??null;return s?.path?s.paths=s?.path?.split(\"/\"):s.path=\"\",s?.paths&&(s.type=s?.paths?.[s?.paths?.length-1]?.split(\".\")?.[1]),s?.query&&(s.query=Object.fromEntries(s.query.split(\"&\").map((t=>t.split(\"=\"))))),s}stringify(t=this.json){let s=\"\";return t?.scheme&&t?.host&&(s+=t.scheme+\"://\"+t.host),t?.path&&(s+=t?.host?\"/\"+t.path:t.path),t?.query&&(s+=\"?\"+Object.entries(t.query).map((t=>t.join(\"=\"))).join(\"&\")),s}}(t)}"};
const GARB_DB = null;  // 只有皮肤脚本里有数据，主脚本为 null
const nativeReq = $request;
const nativeResp = $response;
const nativeDone = $done;
const nativeArgument = typeof $argument === 'string' ? $argument : ($argument && typeof $argument === 'object' ? $argument : '');
const log = console;

function parseArgs(s) {
  if (s && typeof s === 'object') { const o = {}; Object.keys(s).forEach(k => { o[k] = String(s[k]); }); return o; }
  const out = {};
  (s || '').split('&').forEach(pair => {
    const i = pair.indexOf('='); if (i < 0) return;
    const k = pair.slice(0, i).trim(); let v = pair.slice(i + 1).trim();
    if ((v[0] === '"' && v.endsWith('"')) || (v[0] === "'" && v.endsWith("'"))) v = v.slice(1, -1);
    out[k] = v;
  });
  return out;
}
const opts = parseArgs(nativeArgument);

function stage(name, arg, input) {
  return new Promise(resolve => {
    let settled = false;
    const finish = result => {
      if (settled) return; settled = true;
      if (!result || result.abort || result.response) return resolve(input);
      resolve(Object.assign({}, input, result));
    };
    try {
      const script = new Function('$request', '$response', '$argument', '$done', BILI_SOURCES[name]);
      script(Object.assign({}, nativeReq, { headers: Object.assign({}, nativeReq.headers) }),
        Object.assign({}, input, { headers: Object.assign({}, input.headers) }), arg, finish);
    } catch (e) {
      log.log('[Bili] ' + name + ' 跳过: ' + String(e)); finish({});
    }
  });
}

const parseIds = s => String(s || '')
  .replace(/["'\s]/g, '')
  .replace(/，/g, ',')
  .split(',').map(x => Number(x)).filter(n => Number.isFinite(n) && n > 0);
// 参数既可以是 id，也可以是名字（推荐/热门/首页/我的），名字对中英文都做包含匹配。
// 分隔符用 |：Surge 的模块参数本身用逗号分隔，值里再写逗号会被截断。
const parseTokens = s => String(s || '')
  .replace(/["'\s]/g, '')
  .split(/[|,，、]/).filter(Boolean);
function matchToken(pool, token) {
  const id = Number(token);
  if (Number.isFinite(id) && id > 0) return pool.find(x => Number(x.id) === id);
  const t = token.toLowerCase();
  return pool.find(x => String(x.name || '').toLowerCase() === t)
    || pool.find(x => String(x.tab_id || '').toLowerCase() === t)
    || pool.find(x => String(x.name || '').toLowerCase().includes(t));
}
// 候选池 = 服务器原始列表 ∪ 增强模板；服务器 id 才是当前 App 版本认的。
function fixNav(response, rawTab, rawBottom) {
  try {
    const root = JSON.parse(response.body); const d = root.data;
    if (!d) return response;
    const build = (tokens, serverList, currentList, isTab) => {
      const server = Array.isArray(serverList) ? serverList : [];
      const current = Array.isArray(currentList) ? currentList : [];
      const pool = server.slice();
      current.forEach(x => { if (!pool.some(y => Number(y.id) === Number(x.id))) pool.push(x); });
      let kept = tokens.map(tk => matchToken(pool, tk)).filter(Boolean);
      if (!kept.length) {
        // 一个都没对上：优先回落到服务器真实列表（一定能渲染），而不是保留可能失效的旧模板
        if (server.length) return server.map((x, i) => Object.assign({}, x, { pos: i + 1 }));
        return null;
      }
      const out = kept.map((x, i) => Object.assign({}, x, { pos: i + 1 }));
      if (isTab) out.forEach((t, i) => { if (i === 0) t.default_selected = 1; else delete t.default_selected; });
      return out;
    };
    const tokensTab = parseTokens(opts['首页标签']);
    if (tokensTab.length) { const out = build(tokensTab, rawTab, d.tab, true); if (out) d.tab = out; }
    const tokensBottom = parseTokens(opts['底部导航']);
    if (tokensBottom.length) { const out = build(tokensBottom, rawBottom, d.bottom, false); if (out) d.bottom = out; }
    return Object.assign({}, response, { body: JSON.stringify(root) });
  } catch (e) { log.log('[Bili] 导航处理跳过: ' + String(e)); return response; }
}
function listChoices(pool, list, label) {
  const seen = new Set(); const out = [];
  [...(list || []), ...(pool || [])].forEach(x => {
    const id = Number(x.id); if (!id || seen.has(id)) return;
    seen.add(id); out.push(id + ' ' + (x.name || x.tab_id || ''));
  });
  if (out.length) log.log('[Bili] ' + label + '可选: ' + out.join(' | '));
}

const CREATOR = { title: '创作中心', style: 1, type: 1, up_title: '创作中心',
  button: { text: '投稿', url: 'bilibili://uper/user_center/archive_selection', icon: 'http://i0.hdslb.com/bfs/archive/205f47675eaaca7912111e0e9b1ac94cb985901f.png', style: 1 },
  items: [
    { id: 171, title: '创作中心', uri: 'bilibili://uper/homevc', icon: 'http://i0.hdslb.com/bfs/archive/d3aad2d07538d2d43805f1fa14a412d7a45cc861.png', need_login: 1, global_red_dot: 0, display: 1, is_up_anchor: true },
    { id: 533, title: '数据中心', uri: 'https://member.bilibili.com/york/data-center?navhide=1&from=profile', icon: 'http://i0.hdslb.com/bfs/feed-admin/367204ba56004b1a78211ba27eefbf5b4cc53a35.png', need_login: 1, global_red_dot: 0, display: 1 },
    { id: 707, title: '主播中心', uri: 'https://live.bilibili.com/p/html/live-app-anchor-center/index.html?is_live_webview=1#/', icon: 'http://i0.hdslb.com/bfs/feed-admin/48e17ccd0ce0cfc9c7826422d5e47ce98f064c2a.png', need_login: 1, display: 1 },
    { id: 2647, title: '直播数据', uri: 'https://live.bilibili.com/p/html/live-app-data/index.html?source_tag=0&foreground=pink&is_live_webview=1&hybrid_set_header=2#/', icon: 'https://i0.hdslb.com/bfs/legacy/0566b128c51d85b7ec545f318e1fd437d172dfea.png', display: 1 }] };

// 我的页只留：离线缓存 / 历史记录 / 我的收藏 / 稍后再看 / 设置（+ 可选创作中心）
function trimMine(response, ipad) {
  try {
    const root = JSON.parse(response.body); const d = root.data;
    if (root.code !== 0 || !d) return response;
    const keep = i => /user_center\/(download|history|favourite|watch_later|setting)/.test(i.uri || '');
    if (!ipad && Array.isArray(d.sections_v2)) {
      d.sections_v2 = d.sections_v2.map(s => {
        const c = Object.assign({}, s);
        c.items = (s.items || []).filter(keep);
        delete c.button; delete c.up_title;
        return c;
      }).filter(s => s.items.length);
      if (opts['创作中心'] === '1' && !d.sections_v2.some(s => s.title === CREATOR.title)) {
        d.sections_v2.splice(Math.min(1, d.sections_v2.length), 0, JSON.parse(JSON.stringify(CREATOR)));
      }
    }
    if (ipad) {
      ['ipad_upper_sections', 'ipad_recommend_sections', 'ipad_more_sections'].forEach(k => {
        if (Array.isArray(d[k])) d[k] = d[k].filter(keep);
      });
    }
    ['vip_section', 'vip_section_v2', 'live_tip', 'answer'].forEach(k => delete d[k]); // modular_vip_section supplies the member-benefit banner
    return Object.assign({}, response, { body: JSON.stringify(root) });
  } catch (e) { log.log('[Bili] 我的页精简跳过: ' + String(e)); return response; }
}

function doneResponse(output) {
  const result = { body: output.body };
  if (output.body !== nativeResp.body) {
    const headers = Object.assign({}, output.headers || nativeResp.headers);
    Object.keys(headers).forEach(k => {
      if (/^(content-length|content-encoding)$/i.test(k)) delete headers[k];
    });
    result.headers = headers;
  }
  nativeDone(result);
}

// ===== 自定义装扮：主题(自定义装扮)/加载动画/进度条 分开设置，留空则该项不介入 =====
const GARB_API = 'https://api.bilibili.com/x/garb/v2/mall/';
const GARB_CACHE = 'bili_custom_garb_v4';      // 主题解析缓存（含空间头图）
const PART_CACHE = 'bili_custom_part_v1';      // 加载动画/进度条解析缓存
const PLAY_ICON_STORE = 'bili_play_icon';      // 给 protobuf 响应脚本注入 View 用
const SKIN_KEYS = ['color_mode','color','color_second_page','side_bg_color','tail_color','tail_color_selected',
  'tail_icon_ani','tail_icon_ani_mode','head_myself_mp4_play','pub_btn_shade_color_top',
  'pub_btn_shade_color_bottom','pub_btn_plus_color','tail_icon_mode'];
function httpJSON(url) {
  return new Promise(resolve => {
    try {
      $httpClient.get({ url, timeout: 5, headers: { 'User-Agent': 'Mozilla/5.0' } }, (err, resp, body) => {
        if (err) return resolve(null);
        try { resolve(JSON.parse(body)); } catch (_) { resolve(null); }
      });
    } catch (_) { resolve(null); }
  });
}
function readStore(key) {
  try { return JSON.parse($persistentStore.read(key) || '{}') || {}; } catch (_) { return {}; }
}
function writeStore(key, obj) {
  try { $persistentStore.write(JSON.stringify(obj), key); } catch (_) {}
}
async function garbDetail(id) {                 // 商城套装详情（含 suit_items）
  const j = await httpJSON(GARB_API + 'suit/detail?item_id=' + encodeURIComponent(id));
  return j && j.code === 0 && j.data && j.data.item_id ? j.data : null;
}
async function partBenefit(id) {                // 部件详情：主题/加载动画/进度条都走它，未拥有也返回 properties
  const j = await httpJSON('https://api.bilibili.com/x/garb/v2/user/suit/benefit?item_id=' + encodeURIComponent(id) + '&part=cards');
  const d = j && j.code === 0 && j.data;
  return d && d.properties ? d : null;
}
function skinFromProps(id, name, pr) {
  if (!pr || !pr.package_url) return null;
  const data = {};
  SKIN_KEYS.forEach(k => { if (pr[k] !== undefined) data[k] = pr[k] === 'true' ? true : pr[k] === 'false' ? false : pr[k]; });
  if (!data.tail_icon_mode) data.tail_icon_mode = 'img';
  return { id: Number(id) || id, name: name || '', preview: pr.image_preview || pr.image_cover || '',
    ver: Number(pr.ver) || pr.ver, package_url: pr.package_url, package_md5: pr.package_md5 || '', data };
}
function loadingFromProps(id, name, pr) {
  if (!pr || !pr.loading_url) return null;
  return { id: Number(id) || id, name: name || '', ver: pr.ver || '', loading_url: pr.loading_url };
}
function playIconFromProps(id, pr) {
  if (!pr || !pr.drag_left_png) return null;
  return { id: Number(id) || id, drag_left_png: pr.drag_left_png, middle_png: pr.middle_png || pr.drag_left_png,
    drag_right_png: pr.drag_right_png || pr.drag_left_png, ver: pr.ver || '' };
}
async function dlcThemes(actId) {                // 收藏集 act_id → 各卡池里可领的主题 id 列表
  const out = [];
  const b = await httpJSON('https://api.bilibili.com/x/vas/dlc_act/act/basic/v2?act_id=' + encodeURIComponent(actId));
  const lots = (b && b.code === 0 && b.data && b.data.lottery_list) || [];
  for (const l of lots.slice(0, 8)) {
    const h = await httpJSON('https://api.bilibili.com/x/vas/dlc_act/lottery/home_detail/v2?act_id=' + encodeURIComponent(actId) + '&lottery_id=' + l.lottery_id);
    const cl = (h && h.code === 0 && h.data && h.data.collect_list) || [];
    cl.forEach(c => {
      if (c.redeem_item_type !== 5) return;
      String(c.redeem_item_id || '').split('&').forEach(x => { if (/^\d+$/.test(x)) out.push({ id: x, name: c.redeem_item_name || '' }); });
    });
  }
  return out;
}
async function dlcParts(actId) {                 // 收藏集 act_id → 同套装的加载动画/进度条（兑换串逐个查 part_id）
  const ids = new Set();
  const b = await httpJSON('https://api.bilibili.com/x/vas/dlc_act/act/basic/v2?act_id=' + encodeURIComponent(actId));
  const lots = (b && b.code === 0 && b.data && b.data.lottery_list) || [];
  for (const l of lots.slice(0, 8)) {
    const h = await httpJSON('https://api.bilibili.com/x/vas/dlc_act/lottery/home_detail/v2?act_id=' + encodeURIComponent(actId) + '&lottery_id=' + l.lottery_id);
    const cl = (h && h.code === 0 && h.data && h.data.collect_list) || [];
    cl.forEach(c => {
      if (c.redeem_item_type !== 5 && !/主题/.test(c.redeem_item_type_name || '')) return;
      String(c.redeem_item_id || '').split('&').forEach(x => { if (/^\d+$/.test(x)) ids.add(x); });
    });
  }
  const out = {};
  for (const id of ids) {
    const d = await partBenefit(id);
    if (!d) continue;
    const pr = d.properties || {};
    if (d.part_id === 10 && !out.load) out.load = loadingFromProps(id, d.name, pr);
    else if (d.part_id === 11 && !out.playIcon) out.playIcon = playIconFromProps(id, pr);
  }
  return out;
}
function actFromBuyLink(b) {                     // benefit 主题的 buy_link 带 act_id
  const m = /[?&]act_id=(\d+)/.exec(String((b && b.buy_link) || ''));
  return m ? m[1] : '';
}
function lookupLocal(token) {
  if (!GARB_DB) return null;
  let key = GARB_DB.I[token] ? token : null;
  if (!key && !/^\d+$/.test(token)) {
    const ks = Object.keys(GARB_DB.I);
    key = ks.find(k => GARB_DB.I[k][2] === token) || ks.find(k => (GARB_DB.I[k][2] || '').includes(token)) || null;
  }
  if (!key) return null;
  const [sid, lid, name] = GARB_DB.I[key];
  const skin = sid && GARB_DB.S[sid] ? Object.assign({ preview: '' }, GARB_DB.S[sid]) : null;
  if (skin && skin.data && !skin.data.tail_icon_mode) skin.data.tail_icon_mode = 'img';
  const load = lid && GARB_DB.L[lid] ? GARB_DB.L[lid] : null;
  const space = GARB_DB.B && GARB_DB.B[key] ? GARB_DB.B[key] : null;
  return (skin || load) ? { name: name || (skin && skin.name) || token, suit: key, skin, load, space, from: '本地库' } : null;
}
function suitGarb(d) {
  const out = { name: d.name, suit: String(d.item_id || ''), from: '商城套装' };
  const si = d.suit_items || {};
  const skinItem = d.part_id === 9 ? d : (si.skin && si.skin[0]);
  if (skinItem) { const sk = skinFromProps(skinItem.item_id, skinItem.name, skinItem.properties); if (sk) out.skin = sk; }
  const sb = si.space_bg && si.space_bg[0];
  if (sb && sb.properties) out.space = spaceImg(sb.properties, sb.item_id);
  return out.skin ? out : null;
}
async function resolveThemeByName(actId, want) {  // 收藏集 id + 主题名字
  const cache = readStore(GARB_CACHE);
  const key = actId + ' ' + want;
  if (cache[key]) return cache[key];
  const list = await dlcThemes(actId);
  const hits = list.filter(x => (x.name || '').includes(want));
  for (const it of hits) {
    const bb = await partBenefit(it.id);
    if (!bb || bb.part_id !== 9) continue;
    const sk = skinFromProps(it.id, bb.name, bb.properties);
    if (!sk) continue;
    const out = { name: sk.name, suit: String(actId), skin: sk, from: '收藏集' };
    cache[key] = out; writeStore(GARB_CACHE, cache);
    return out;
  }
  return null;
}
async function resolveGarb(token) {              // 主题：套装 id/名字 · 收藏集主题 id · 收藏集 id · 收藏集id|主题名
  const raw = String(token || '').replace(/["']/g, '').trim();
  const pair = /^(\d+)[\s,，|｜]+(.+)$/.exec(raw);
  if (pair) return resolveThemeByName(pair[1], pair[2].trim());
  token = raw.replace(/\s/g, '');
  if (!token) return null;
  const cache = readStore(GARB_CACHE);
  if (cache[token]) return cache[token];
  const local = lookupLocal(token);
  if (local) return local;
  let out = null;
  if (/^\d+$/.test(token)) {
    const b = await partBenefit(token);
    if (b && b.part_id === 9) {
      const sk = skinFromProps(token, b.name, b.properties);
      if (sk) out = { name: sk.name, suit: String(token), skin: sk, from: '主题详情' };
    } else if (b && b.part_id === 6) {
      const d = await garbDetail(b.item_id || token);
      if (d) out = suitGarb(d);
    }
    if (!out) {
      const list = await dlcThemes(token);
      for (const it of list) {
        const bb = await partBenefit(it.id);
        if (!bb || bb.part_id !== 9) continue;
        const sk = skinFromProps(it.id, bb.name, bb.properties);
        if (sk) { out = { name: sk.name, suit: String(token), skin: sk, from: '收藏集' }; break; }
      }
    }
  } else {
    const j = await httpJSON(GARB_API + 'home/search?pn=1&ps=20&key_word=' + encodeURIComponent(token));
    const hit = j && j.data && (j.data.list || []).find(x => x.part_id === 6);
    if (hit) { const d = await garbDetail(hit.item_id); if (d) out = suitGarb(d); }
  }
  if (!out || !out.skin) return null;
  cache[token] = out; writeStore(GARB_CACHE, cache);
  return out;
}
async function resolveLoading(token) {           // 加载动画：部件 id · 主题 id · 收藏集 id · 套装 id/名字
  token = String(token || '').replace(/["']/g, '').trim().replace(/\s/g, '');
  if (!token) return null;
  const cache = readStore(PART_CACHE);
  if (cache['load:' + token]) return cache['load:' + token];
  let out = null;
  if (/^\d+$/.test(token)) {
    const b = await partBenefit(token);
    if (b) {
      if (b.part_id === 10) out = loadingFromProps(token, b.name, b.properties);
      else if (b.part_id === 6) { const it = b.suit_items && b.suit_items.loading && b.suit_items.loading[0]; if (it) out = loadingFromProps(it.item_id, it.name, it.properties); }
      else if (b.part_id === 9) { const act = actFromBuyLink(b); if (act) out = (await dlcParts(act)).load || null; }
    }
    if (!out) out = (await dlcParts(token)).load || null;
  } else {
    const j = await httpJSON(GARB_API + 'home/search?pn=1&ps=20&key_word=' + encodeURIComponent(token));
    const hit = j && j.data && (j.data.list || []).find(x => x.part_id === 6);
    if (hit) { const b = await partBenefit(hit.item_id); const it = b && b.suit_items && b.suit_items.loading && b.suit_items.loading[0]; if (it) out = loadingFromProps(it.item_id, it.name, it.properties); }
  }
  if (out) { cache['load:' + token] = out; writeStore(PART_CACHE, cache); }
  return out;
}
async function resolvePlayIcon(token) {          // 进度条：部件 id · 主题 id · 收藏集 id · 套装 id/名字
  token = String(token || '').replace(/["']/g, '').trim().replace(/\s/g, '');
  if (!token) return null;
  const cache = readStore(PART_CACHE);
  if (cache['play:' + token]) return cache['play:' + token];
  let out = null;
  if (/^\d+$/.test(token)) {
    const b = await partBenefit(token);
    if (b) {
      if (b.part_id === 11) out = playIconFromProps(token, b.properties);
      else if (b.part_id === 6) { const it = b.suit_items && b.suit_items.play_icon && b.suit_items.play_icon[0]; if (it) out = playIconFromProps(it.item_id, it.properties); }
      else if (b.part_id === 9) { const act = actFromBuyLink(b); if (act) out = (await dlcParts(act)).playIcon || null; }
    }
    if (!out) out = (await dlcParts(token)).playIcon || null;
  } else {
    const j = await httpJSON(GARB_API + 'home/search?pn=1&ps=20&key_word=' + encodeURIComponent(token));
    const hit = j && j.data && (j.data.list || []).find(x => x.part_id === 6);
    if (hit) { const b = await partBenefit(hit.item_id); const it = b && b.suit_items && b.suit_items.play_icon && b.suit_items.play_icon[0]; if (it) out = playIconFromProps(it.item_id, it.properties); }
  }
  if (out) { cache['play:' + token] = out; writeStore(PART_CACHE, cache); }
  return out;
}
function nativeAccessKey() {
  const m = /[?&]access_key=([^&#]+)/.exec(String(nativeReq.url || ''));
  if (!m) return '';
  try { return decodeURIComponent(m[1]); } catch (_) { return m[1]; }
}
async function spaceFromCard(actId, want) {     // 收藏集卡片：取账号收藏集里的官方 entry（卡号/动画/标题图标），否则退回 card_list 卡面
  const full = await ownedCardEntry(actId, want);
  if (full) return { cardEntry: full, card: true, def: (full.item && full.item.cover) || '', long: (full.item && full.item.cover) || '', sid: String(full.item_id || (full.item || {}).item_id || ''), name: (full.title && full.title.title) || want, suit: String(actId) };
  const b = await httpJSON('https://api.bilibili.com/x/vas/dlc_act/act/basic/v2?act_id=' + encodeURIComponent(actId));
  const lots = (b && b.code === 0 && b.data && b.data.lottery_list) || [];
  for (const l of lots.slice(0, 8)) {
    const h = await httpJSON('https://api.bilibili.com/x/vas/dlc_act/lottery/home_detail/v2?act_id=' + encodeURIComponent(actId) + '&lottery_id=' + l.lottery_id);
    const cl = (h && h.code === 0 && h.data && h.data.card_list) || [];
    const hit = cl.find(c => (c.card_name || '').includes(want));
    if (hit && hit.card_img) return { def: hit.card_img, long: hit.card_img, sid: String(hit.card_type_id || ''), name: hit.card_name || want, suit: String(actId), card: true, width: 1242, height: 1863, location: '0-0-1079-1079' };
  }
  return null;
}
async function findCardTypeId(actId, want) {    // 卡名 → card_type_id（该收藏集卡池 card_list）
  if (!actId || !want) return '';
  const b = await httpJSON('https://api.bilibili.com/x/vas/dlc_act/act/basic/v2?act_id=' + encodeURIComponent(actId));
  const lots = (b && b.code === 0 && b.data && b.data.lottery_list) || [];
  for (const l of lots.slice(0, 8)) {
    const h = await httpJSON('https://api.bilibili.com/x/vas/dlc_act/lottery/home_detail/v2?act_id=' + encodeURIComponent(actId) + '&lottery_id=' + l.lottery_id);
    const cl = (h && h.code === 0 && h.data && h.data.card_list) || [];
    const c = cl.find(x => (x.card_name || '').includes(want));
    if (c) return String(c.card_type_id || '');
  }
  return '';
}
async function ownedCardEntry(actId, want) {     // 账号收藏集里该卡的官方完整 entry（卡号/动画/配色/标题图标）
  const ak = nativeAccessKey();
  if (!ak) return null;
  const mid = hdr('x-bili-mid') || $persistentStore.read('bili_my_mid') || '';
  const q = 'access_key=' + encodeURIComponent(ak) + (mid ? '&mid=' + encodeURIComponent(mid) + '&vmid=' + encodeURIComponent(mid) : '') + '&mobi_app=iphone&platform=ios&build=92400100&appkey=27eb53fc9058f8c3';
  const j = await httpJSON('https://api.bilibili.com/x/garb/right/collection/aggregation_info?' + q);
  const res = (j && j.code === 0 && j.data && ((j.data.top || {}).result || []).concat((j.data.all || {}).result || [])) || [];
  const same = res.filter(it => String(it.biz_id) === String(actId) && it.item && it.item.item_type === 2);
  if (!same.length) return null;
  const idWanted = want ? await findCardTypeId(actId, want) : '';
  if (idWanted) {
    const hit = same.find(it => String(it.item_id) === idWanted || String(it.item.item_id) === idWanted);
    if (hit) return hit;
  }
  return same.find(it => ((it.item.card_extra || {}).card_number || 0) > 0) || null;
}
async function spaceFromCardName(want) {         // 只填卡名：在已拥有的收藏集卡片里按名字找
  const ak = nativeAccessKey();
  const mid = hdr('x-bili-mid') || $persistentStore.read('bili_my_mid') || '';
  if (!ak || !mid) return null;
  const q = 'access_key=' + encodeURIComponent(ak) + '&mid=' + encodeURIComponent(mid) + '&vmid=' + encodeURIComponent(mid) + '&mobi_app=iphone&platform=ios&build=92400100&appkey=27eb53fc9058f8c3';
  const j = await httpJSON('https://api.bilibili.com/x/garb/right/collection/aggregation_info?' + q);
  const res = (j && j.code === 0 && j.data && ((j.data.top || {}).result || []).concat((j.data.all || {}).result || [])) || [];
  const acts = [];
  res.forEach(it => { const ce = (it.item && it.item.card_extra) || {}; if (ce.card_number && it.biz_id && acts.indexOf(String(it.biz_id)) < 0) acts.push(String(it.biz_id)); });
  for (const act of acts.slice(0, 6)) {
    const sp = await spaceFromCard(act, want);
    if (sp) return sp;
  }
  return null;
}
async function spaceFromSuitId(id) {             // 商城套装/主题 id → suit_items.space_bg
  const b = await partBenefit(id);
  if (!b) return null;
  if (b.part_id === 6 || b.part_id === 9) {
    const d = await garbDetail(b.item_id || id);
    if (d) { const g = suitGarb(d); if (g && g.space) return Object.assign({ name: g.name, suit: g.suit || '' }, g.space); }
  }
  return null;
}
async function resolveSpace(token, themeTok) {  // 空间头图：主题/套装 id 或名字 · 收藏集id|卡名 · 卡名 · 图片 URL
  token = String(token || '').replace(/["']/g, '').trim();
  if (!token) return null;
  if (token === '主题') {                       // 跟随「自定义装扮」解析出的主题自带空间头图
    if (!themeTok) return null;
    const g = await resolveGarb(themeTok);
    return g && g.space ? Object.assign({ name: g.name, suit: g.suit || '' }, g.space) : null;
  }
  if (/^https?:\/\//i.test(token)) return { def: token, long: token, sid: '0', name: '自定义图片' };
  const pair = /^(\d+)[\s,，|｜]+(.+)$/.exec(token);
  let out = null;
  if (pair) out = await spaceFromCard(pair[1], pair[2].trim());
  else if (/^\d+$/.test(token)) out = await spaceFromSuitId(token);
  else {
    const j = await httpJSON(GARB_API + 'home/search?pn=1&ps=20&key_word=' + encodeURIComponent(token));
    const hit = j && j.data && (j.data.list || []).find(x => x.part_id === 6);
    if (hit) out = await spaceFromSuitId(hit.item_id);
    if (!out) out = await spaceFromCardName(token);
  }
  return out;
}
const SPACE_STORE = 'bili_custom_space_v1';
function spaceImg(pr, sid) {
  const def = pr.image1_landscape || pr.image1_portrait || '';
  const lng = pr.image1_portrait || pr.image1_landscape || '';
  return def ? { def, long: lng, sid: String(sid || '') } : null;
}
function hdr(name) {
  const h = nativeReq.headers || {}; const k = Object.keys(h).find(x => x.toLowerCase() === name);
  return k ? String(h[k]) : '';
}
function applySpace(r) {
  try {
    const spaceTok = normOpt(opts['空间头图']);
    if (!spaceTok || spaceTok === '0') return r;   // 未设置：不覆盖 App 自己设的头图
    const root = JSON.parse(r.body); const d = root.data || {};
    const myMid = hdr('x-bili-mid') || $persistentStore.read('bili_my_mid') || '';
    const cardMid = String((d.card && d.card.mid) || '');
    if (!myMid || cardMid !== String(myMid)) return r;            // 只改自己的空间
    let sp = null; try { sp = JSON.parse($persistentStore.read(SPACE_STORE) || 'null'); } catch (_) {}
    if (!sp || !sp.def) { log.log('[Bili] 空间背景: 当前装扮没有空间背景，保持原样'); return r; }
    const img = d.images = Object.assign({}, d.images);
    img.imgUrl = sp.def; img.night_imgurl = sp.def; img.has_garb = true;
    const sid = sp.sid || '0';
    const isCard = sp.card === true;   // 收藏集卡片在空间走 item_type=2 + animation，image 为 null
    const entry = sp.cardEntry ? sp.cardEntry : {
      biz_type: isCard ? 2 : 1, biz_id: Number(sp.suit || sid) || 0, item_id: sid + '-0',
      item: {
        item_type: isCard ? 2 : 1, item_id: sid + '-0',
        image: isCard ? null : { default_image: sp.def, long_image: sp.long || sp.def, shape_type: 1, gyroscope: null,
          width: 1242, height: 1988, scaling_factor: 0, location: '' },
        animation: isCard ? { is_silence: true, animation_video_urls: [], animation_backup_image: sp.def, animation_first_frame: sp.def,
          width: sp.width || 1242, height: sp.height || 1863, duration: 0, loop_mode: '', trial_duration: 0, show_subtitles: false,
          subtitle_url: '', show_progress_bar: false, scaling_factor: 0, location: sp.location || '0-0-1079-1079', compressed_w_h: '' } : null,
        music_album: null,
        extra: { show_in_collection: true, show_in_space: true, unusable_reason: '', space_expire_time: 0 },
        garb_extra: isCard ? null : { space_item_id: Number(sid) || 0, space_item_index: 0 },
        card_extra: null, additional_animation: isCard ? { is_silence: true, animation_video_urls: [], animation_backup_image: sp.def, animation_first_frame: sp.def,
          width: 0, height: 0, duration: 0, loop_mode: '', trial_duration: 0, show_subtitles: false, subtitle_url: '', show_progress_bar: false,
          scaling_factor: 0, location: sp.location || '0-0-1079-1079', compressed_w_h: '' } : null,
        cover: isCard ? sp.def : (sp.long || sp.def), item_sub_type: 0, render_type: 0
      },
      title: { title: sp.name || '', title_color: '', title_background_url: '', title_icon: '', sub_title: '',
        sub_title_background_color: '', sub_title_color_format: null },
      extra: { owned: 1, total: 1, detail_jump_url: '', duration: 5000, sort: 0, collection_completed: false,
        fetch_time: 0, benefit_jump_url: '', hidden: false, item_count: 1, click_guide: true },
      cover: sp.long || sp.def,
      digital_extra: { region_type: 0, region_icon: '', region_title: sp.name || '', entrance_jump_url: '', region_subtitle: '' },
      scaling_factor: 0
    };
    const cts = img.collection_top_simple = Object.assign({ max: 15 }, img.collection_top_simple);
    cts.top = Object.assign({}, cts.top, { result: [entry], click_guide: true, empty_guide: null });
    root.data = d;
    log.log('[Bili] 空间背景已替换: ' + (sp.name || '') + ' 部件=' + sid);
    return Object.assign({}, r, { body: JSON.stringify(root) });
  } catch (e) { log.log('[Bili] 空间背景跳过: ' + String(e)); return r; }
}

function normOpt(v) { return String(v === undefined ? '' : v).replace(/["']/g, '').trim(); }

async function applyCustomGarb(r) {
  const themeTok = normOpt(opts['自定义装扮']);
  const loadTok = normOpt(opts['加载动画']);
  const playTok = normOpt(opts['进度条']);
  try {
    const root = JSON.parse(r.body); root.data = root.data || {};
    // 加载动画：留空/0 不改；值 → 注入 load_equip
    let load = null;
    if (loadTok && loadTok !== '0') {
      load = await resolveLoading(loadTok);
      if (load) { root.data.load_equip = load; log.log('[Bili] 加载动画: ' + (load.name || '') + ' ' + load.id); }
      else log.log('[Bili] 加载动画未找到: ' + loadTok);
    }
    // 进度条：写本地 store，由 protobuf 响应脚本改写 View 的 player_icon；留空/0 清掉
    const pi = (playTok && playTok !== '0') ? await resolvePlayIcon(playTok) : null;
    if (playTok && playTok !== '0') {
      if (pi) log.log('[Bili] 进度条: ' + pi.id);
      else log.log('[Bili] 进度条未找到: ' + playTok);
    }
    try { $persistentStore.write(pi ? JSON.stringify(pi) : 'null', PLAY_ICON_STORE); } catch (_) {}
    // 主题：留空 = 用模块自带（ClydeTime/BoxJS）；0 = 不干预；值 → 注入 user_equip
    if (themeTok && themeTok !== '0') {
      const g = await resolveGarb(themeTok);
      if (g && g.skin) {
        root.data.user_equip = g.skin;
        log.log('[Bili] 自定义装扮(' + (g.from || '') + '): ' + g.name + ' 皮肤=' + g.skin.id);
      } else {
        log.log('[Bili] 自定义装扮未找到: ' + themeTok);
      }
    } else if (!themeTok) {
      log.log('[Bili] 自定义装扮: 未填写，用模块自带皮肤');
    }
    // 空间头图：留空/0 = 不覆盖（清掉脚本覆盖，保留 App 自己设的头图）；值 = 主题自带/其它主题/收藏集卡面/图片 URL
    const spaceTok = normOpt(opts['空间头图']);
    if (!spaceTok || spaceTok === '0') {
      try { $persistentStore.write('null', SPACE_STORE); } catch (_) {}
    } else {
      let sp = null;
      try { sp = await resolveSpace(spaceTok, (themeTok && themeTok !== '0') ? themeTok : ''); } catch (_) {}
      try { $persistentStore.write(sp ? JSON.stringify(sp) : 'null', SPACE_STORE); } catch (_) {}
      if (sp) log.log('[Bili] 空间头图: ' + (sp.name || ''));
      else log.log('[Bili] 空间头图未找到: ' + spaceTok);
    }
    return Object.assign({}, r, { body: JSON.stringify(root) });
  } catch (e) { log.log('[Bili] 装扮注入失败: ' + String(e)); return r; }
}

(async () => {
  const p = new URL(nativeReq.url).pathname;
  const skinEnabled = normOpt(opts['自定义装扮']) !== '0';
  const partsOn = !!(normOpt(opts['加载动画']) && normOpt(opts['加载动画']) !== '0') || !!(normOpt(opts['进度条']) && normOpt(opts['进度条']) !== '0');
  const spaceOn = !!(normOpt(opts['空间头图']) && normOpt(opts['空间头图']) !== '0');
  let r = Object.assign({}, nativeResp, { headers: Object.assign({}, nativeResp.headers) });
  let parsed;
  try { parsed = JSON.parse(r.body); } catch (_) { return nativeDone({}); }
  if (parsed && typeof parsed.code === 'number' && parsed.code !== 0) return nativeDone({});
  const mimeKey = Object.keys(r.headers).find(k => k.toLowerCase() === 'content-type');
  r.headers['content-type'] = 'application/json';
  if (mimeKey && mimeKey !== 'content-type') delete r.headers[mimeKey];
  const statusKey = Object.keys(r.headers).find(k => k.toLowerCase() === 'bili-status-code');
  if (statusKey) r.headers['bili-status-code'] = String(r.headers[statusKey]);
  else if (parsed && parsed.code === 0) r.headers['bili-status-code'] = '0';

  const kkArg = JSON.stringify({ showCreatorHub: opts['创作中心'] === '1', logLevel: opts['日志等级'] || '4' });
  const runKK = /^\/x\/(resource\/show\/tab\/v2|v2\/account\/(?:mine(?:\/ipad)?|myinfo))$/.test(p);
  const runSkin = /^\/x\/resource\/show\/skin$/.test(p)
    || /^\/x\/v2\/(account\/(myinfo|mine)|space)(\/|$)/.test(p)
    || /^\/x\/vip\/(web\/vip_center\/combine|price\/panel\/lexi|top_panel_info)/.test(p);

  if (!runKK && !runSkin) return nativeDone({});   // 不归本脚本管，零改动
  const rawTab = parsed && parsed.data ? parsed.data.tab : null;      // 服务器原始 tab
  const rawBottom = parsed && parsed.data ? parsed.data.bottom : null;
  if (runKK) r = await stage('kk', kkArg, r);
  if (runSkin && skinEnabled) r = await stage('clyde', '', r);
  if ((skinEnabled || partsOn || spaceOn) && /^\/x\/resource\/show\/skin$/.test(p)) r = await applyCustomGarb(r);
  if (/^\/x\/resource\/show\/tab\/v2$/.test(p)) {
    r = fixNav(r, rawTab, rawBottom);
    try {
      const d = JSON.parse(r.body).data || {};
      log.log('[Bili] 服务器 tab=' + ((rawTab || []).length) + ' 项, 模板 tab=' + ((d.tab || []).length)
        + ' 项, 最终=' + ((d.tab || []).map(t => t.id + (t.name ? '(' + t.name + ')' : '')).join(',')));
      listChoices(rawTab, d.tab, '首页标签');
      listChoices(rawBottom, d.bottom, '底部导航');
    } catch (_) {}
  }
  if (/^\/x\/v2\/account\/mine(\/ipad)?$/.test(p)) r = trimMine(r, /\/ipad$/.test(p));
  if (/^\/x\/v2\/account\/mine(\/ipad)?$/.test(p)) { try { const m = (JSON.parse(r.body).data || {}).mid; if (m) $persistentStore.write(String(m), 'bili_my_mid'); } catch (_) {} }
  if ((skinEnabled || spaceOn) && /^\/x\/v2\/space$/.test(p)) r = applySpace(r);

  log.log('[Bili ' + BILI_BUILD + '] ' + p + ' ' + [runKK && '净化', runSkin && '皮肤'].filter(Boolean).join(' → '));
  doneResponse(r);
})().catch(e => { log.log('[Bili] 原样放行: ' + String(e)); nativeDone({}); });
