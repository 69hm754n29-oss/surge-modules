
/* ==== Surge 参数适配（构建时注入，勿手改）==== */
function __surgeArg(raw, order) {
  if (raw && typeof raw === 'object') return raw;
  var s = String(raw == null ? '' : raw).trim();
  if (!s) return undefined;
  if (s.charAt(0) === '[' && s.charAt(s.length - 1) === ']') {
    return s.slice(1, -1).split(',').map(function (x) {
      return x.trim().replace(/^["']|["']$/g, '');
    });
  }
  if (s.indexOf('=') >= 0) {
    var o = {}, pairs = s.split('&');
    for (var i = 0; i < pairs.length; i++) {
      var k = pairs[i].indexOf('=');
      if (k < 0) continue;
      var key = pairs[i].slice(0, k), val = pairs[i].slice(k + 1);
      try { key = decodeURIComponent(key); } catch (e) {}
      try { val = decodeURIComponent(val); } catch (e) {}
      o[key.trim()] = val.trim();
    }
    return o;
  }
  return { __raw: s };
}
/* 上游整段包进函数，用形参绑定参数，避免与 Surge 的只读全局 $argument 冲突 */
(function ($argument) {
/* ==== 上游脚本原文 ==== */
(function main() {
  try {
    var body = $response.body;
    if (typeof body !== 'string' || body.indexOf('expParam') === -1) { $done({}); return; }
    var from = 'my_favor_history\\":{\\"val\\":\\"s_a\\"}';
    var to = 'my_favor_history\\":{\\"val\\":\\"nothing\\"}';
    if (body.indexOf(from) !== -1) { $done({ body: body.replace(from, to) }); } else { $done({}); }
  } catch (e) { $done({}); }
})();

})(__surgeArg(typeof $argument !== 'undefined' ? $argument : undefined));
