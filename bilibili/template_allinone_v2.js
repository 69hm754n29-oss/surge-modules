/* 哔哩哔哩：增强(kokoryh) + 皮肤(ClydeTime) 单入口合并
 * 两个来源各自独立作用域、独立 $argument、独立 $done；只有这里调用一次原生 $done。
 * 不含 Biliverse Enhanced：首页标签固定为「推荐 + 热门」。
 */
const BILI_BUILD = '/*__BILI_BUILD__*/';
const BILI_SOURCES = /*__BILI_SOURCES__*/;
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
