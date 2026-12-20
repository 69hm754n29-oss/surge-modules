// 自动保存 B站 Cookie 里的 SESSDATA，供皮肤脚本查询收藏集主题（只写 Surge 本地持久化，不外传）
const h = $request.headers || {};
const k = Object.keys(h).find(x => x.toLowerCase() === 'cookie');
if (k) {
  const m = /(?:^|;\s*)SESSDATA=([^;]+)/.exec(String(h[k]));
  if (m && m[1]) $persistentStore.write(m[1], 'bili_sessdata');
}
$done({});
