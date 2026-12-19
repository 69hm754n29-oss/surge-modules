// B站分享菜单下载入口（原 Body Rewrite jq 逻辑改为 JS，支持 enabled 开关）
(function () {
  let enabled = true;
  try {
    const a = typeof $argument === 'string' ? $argument : '';
    const m = /(?:^|&)enabled=([^&]*)/.exec(a);
    if (m) enabled = !/^(0|false|off|no)$/i.test(decodeURIComponent(m[1]));
  } catch (_) {}
  if (!enabled) return $done({});
  try {
    const u = new URL($request.url);
    if (u.searchParams.get('panel_type') !== '1') return $done({});
    const shareId = u.searchParams.get('share_id') || '';
    if (!/^main\.ugc-video-detail(?:-vertical)?\.0\.0\.pv$/.test(shareId)) return $done({});
    const root = JSON.parse($response.body);
    if (!root || root.code !== 0 || !root.data || typeof root.data !== 'object') return $done({});
    const arr = root.data.above_channels;
    if (!Array.isArray(arr) || arr.length === 0) return $done({});
    if (arr.some(x => x && x.share_channel === 'SYS_DOWNLOAD')) return $done({});
    let i = arr.findIndex(x => x && x.share_channel === 'MARK_POINT');
    if (i < 0) i = arr.findIndex(x => x && x.share_channel === 'COPY');
    if (i < 0) i = arr.length;
    arr.splice(i, 0, {name: '下载分享', picture: 'https://i0.hdslb.com/bfs/share/26711df4a685b757b43199e67ed72be9f2ae71c5.png', share_channel: 'SYS_DOWNLOAD'});
    $done({body: JSON.stringify(root)});
  } catch (_) { $done({}); }
})();
