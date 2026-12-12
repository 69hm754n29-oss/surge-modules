/* ==== Surge 兼容层（构建时自动前置，勿手改） ====
 * 上游 danmu.js 是 Loon 插件，Loon 与 Surge 的运行时差异只有这几处，这里一次抹平：
 *  1. 出口：Loon 用 node，Surge 只认 policy → node 搬到 policy
 *  2. 超时：Loon 的 timeout 是毫秒，Surge 是秒 → 统一 /1000
 *  3. Loon 的 data-type=arraybuffer → Surge 的 binary-mode
 *  4. 参数：Loon 的 $argument 是对象，Surge 是 "a=1&b=2" 字符串 → 用 __surgeArg 解析
 *     （构建脚本会把上游的 `var args = $argument || {}` 改成 `__surgeArg($argument)`）
 */
function __surgeArg(raw) {
  if (raw && typeof raw === "object") return raw;
  var s = String(raw == null ? "" : raw).trim();
  if (!s) return {};
  if (s.charAt(0) === "{") { try { return JSON.parse(s) || {}; } catch (e) {} }
  var out = {};
  s.split("&").forEach(function (kv) {
    var i = kv.indexOf("=");
    if (i < 0) return;
    var k = kv.slice(0, i), v = kv.slice(i + 1);
    try { k = decodeURIComponent(k.replace(/\+/g, " ")); } catch (e) {}
    try { v = decodeURIComponent(v.replace(/\+/g, " ")); } catch (e) {}
    out[k] = v;
  });
  return out;
}

(function (client) {
  function mapOpts(o) {
    if (!o || typeof o !== "object") return o;
    var t = Number(o.timeout);
    if (isFinite(t) && t > 0) o.timeout = Math.max(1, Math.ceil(t / 1000));
    else delete o.timeout;
    if (o.node !== undefined) { if (o.policy === undefined) o.policy = o.node; delete o.node; }
    var dt = String(o["data-type"] || "").toLowerCase();
    if (dt === "arraybuffer" || dt === "buffer") { delete o["data-type"]; o["binary-mode"] = true; }
    return o;
  }
  function wrap(m) {
    var fn = client[m];
    if (typeof fn !== "function") return;
    client[m] = function (opts, cb) { return fn.call(client, mapOpts(opts), cb); };
  }
  ["get", "post", "put", "delete", "head"].forEach(wrap);
})($httpClient);

/* ==== 以下为上游 buyikun/myown Plugin/Loon/Danmu/danmu.js 原文（已按 PATCHES 打补丁） ==== */
