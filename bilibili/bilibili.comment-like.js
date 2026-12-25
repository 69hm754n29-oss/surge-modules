// 评论列表 MainList.effects.preloading 与点击成功后 data.suc_pic 使用同一个 URL。
// 仅调整成功响应的外观，不发送请求、不记录数据、不改变业务状态。
(function () {
  'use strict';
  function apply() {
    if (String($request.method || '').toUpperCase() !== 'POST' ||
        !/^https:\/\/api\.bilibili\.com\/x\/v2\/reply\/action(?:\?|$)/.test($request.url || '')) return;
    const arg=typeof $argument==='string'?JSON.parse($argument):$argument;
    if (!arg || String(arg.commentLike)!=='1') return;
    const norm=v=>v==null?'':String(v).replace(/["']/g,'').trim();
    const setting=norm(arg.likeEffect);
    const token=/^(?:主题|跟随主题)$/.test(setting)?norm(arg.likeTheme):setting;
    if (!token || token==='0') return;
    const fx=JSON.parse($persistentStore.read('bili_like_v1') || 'null');
    if (!fx || fx.token!==token || !(Number.isSafeInteger(fx.id) && fx.id>0) ||
        typeof fx.video!=='string' || !/^https:\/\/i\d+\.hdslb\.com\/bfs\/garb\/[\w./-]+\.(?:bin|svga)$/i.test(fx.video)) return;
    if (String(arg.commentEdge)==='5') {
      const file=/^https:\/\/i\d+\.hdslb\.com\/bfs\/garb\/(?:[\w-]+\/)*([\w-]+\.(?:bin|svga))$/i.exec(fx.video);
      if (file) fx.video='https://api.bilibili.com/.well-known/bili-comment-fx/v5/'+fx.id+'-'+file[1];
    }
    if ($response.status!=null && Number($response.status)!==200) return;
    const raw=$response.body;
    if (typeof raw!=='string' || raw.length>131072) return;
    // 某些运行环境的 response 事件不提供请求体。只检查可见的操作标志，不解析其他参数。
    const act=/(?:^|[?&])action=([^&]*)/.exec($request.url)||
      (typeof $request.body==='string' && /(?:^|&)action=([^&]*)/.exec($request.body));
    if (act && act[1]!=='1') return;
    const root=JSON.parse(raw);
    if (!root || root.code!==0 || (root.data!=null && (typeof root.data!=='object' || Array.isArray(root.data)))) return;
    const data=root.data || {};
    if ((data.action!=null && String(data.action)!=='1') || data.suc_pic===fx.video) return;
    // 只替换目标键值或追加一个键，不重编码回包中的 64 位数字。
    const media=JSON.stringify(fx.video);
    function member(key,base) {
      const re=/"(?:\\.|[^"\\])*"|[{}\[\]]/g; re.lastIndex=base;
      let depth=0, piece;
      while ((piece=re.exec(raw))) {
        const s=piece[0];
        if (s==='{' || s==='[') depth++;
        else if (s==='}' || s===']') { if (--depth===0) break; }
        else if (depth===1 && s==='"'+key+'"') {
          const sep=/^\s*:\s*/.exec(raw.slice(re.lastIndex));
          if (sep) return re.lastIndex+sep[0].length;
        }
      }
      return -1;
    }
    let result;
    const d=member('data',0);
    if (d<0 && !Object.prototype.hasOwnProperty.call(root,'data')) {
      const p=raw.indexOf('{')+1;
      result=raw.slice(0,p)+'"data":{"suc_pic":'+media+'},'+raw.slice(p);
    } else if (d>=0 && raw.slice(d,d+4)==='null') {
      result=raw.slice(0,d)+'{"suc_pic":'+media+'}'+raw.slice(d+4);
    } else if (d>=0 && raw[d]==='{') {
      const p=member('suc_pic',d);
      if (p<0 && !Object.prototype.hasOwnProperty.call(data,'suc_pic')) {
        result=raw.slice(0,d+1)+'"suc_pic":'+media+(Object.keys(data).length?',':'')+raw.slice(d+1);
      } else if (p>=0) {
        const prev=/^(?:null|"(?:\\.|[^"\\])*")/.exec(raw.slice(p));
        if (prev) result=raw.slice(0,p)+media+raw.slice(p+prev[0].length);
      }
    }
    if (result && JSON.parse(result).data.suc_pic===fx.video) return {body:result};
  }
  let patch;
  try { patch=apply(); } catch (_) { /* pass through */ }
  $done(patch || {});
})();
