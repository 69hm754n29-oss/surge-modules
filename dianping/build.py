#!/usr/bin/env python3
"""大众点评去广告（xingjiu29/Dianping 的 Loon 插件）→ Surge 模块，跟随上游自动重建。

上游：Dianping.plugin（Argument/Rewrite/Script/Mitm）、四个 js
产物：dianping/*.js（打过 Surge 补丁）、dianping.sgmodule、dianping/upstream.lock.json

与 Loon 的差异只有两类，全部在构建期确定，运行时无兼容层开销：
  1. $argument：Loon 传数组/对象；Surge 只能传字符串。补丁让脚本把
     "k=v&k=v" 与 "[a,b,c]" 都解析成对象/数组再走原逻辑。
  2. $done：Loon 用 {response:{...}} 包一层，Surge 直接 {status,headers,body}。
     Surge 对多包一层不会生效，必须拍平。
"""
import hashlib, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from _common import get, version  # noqa: E402

BASE = 'https://raw.githubusercontent.com/xingjiu29/Dianping/refs/heads/main/'
PLUGIN = BASE + 'Dianping.plugin'
RAW_SELF = 'https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/dianping/'
SCRIPTS = ['Dianping-Home', 'Dianping-Halo', 'Dianping-Search', 'Dianping-Feed']
# Halo 全程按 UTF-8 字符串做 indexOf/replace，必须走文本模式；
# 其余三个读写二进制（AES+gunzip 或直接吐 Uint8Array），必须走 binary-body-mode
TEXT_SCRIPTS = {'Dianping-Halo'}

# 通用的参数解析注入：把 Surge 字符串还原成 Loon 期望的对象/数组
ARG_SHIM = """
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
"""

ARG_HOOK = '''
})(__surgeArg(typeof $argument !== 'undefined' ? $argument : undefined));
'''

PATCHES = {
    'Dianping-Feed': [
        ("""  $done({ response: { status: 200, headers: headers, body: b64decode(BODY_B64) } });""",
         """  $done({ status: 200, headers: headers, body: b64decode(BODY_B64) });""",
         '$done 拍平：Surge http-response 不接受嵌套 response'),
    ],
}


def sections(text):
    secs, cur = {}, None
    for line in text.splitlines():
        st = line.strip()
        m = re.match(r'^\[(.+)\]$', st)
        if m:
            cur = m.group(1); secs.setdefault(cur, []); continue
        if cur and st:
            secs[cur].append(line)
    return secs


def parse_args(plugin):
    out = []
    for line in sections(plugin).get('Argument', []):
        m = re.match(r'^(\w+)\s*=\s*(\w+)\s*,\s*(.*)$', line)
        if not m:
            continue
        name, typ, rest = m.groups()
        dm = re.match(r'^(true|false|"[^"]*"|\'[^\']*\'|\d+)', rest.strip())
        dflt = dm.group(1).strip('"\'') if dm else ''
        tag = re.search(r'tag=([^,]*)', rest)
        desc = re.search(r'desc=(.+?)(?:,tag=|$)', rest)
        out.append((name, dflt, typ, (tag.group(1) if tag else name).strip(),
                    (desc.group(1) if desc else '').strip()))
    return out


def convert_rewrite(lines, header_rw):
    """Loon: request if ${url} ~= /re/i then reject(404) → Surge [Map Local] 空 404"""
    out = []
    for line in lines:
        m = re.search(r'~=\s*/(.+?)/[a-z]*\s+then\s+reject\((\d+)\)', line)
        if m:
            pat, code = m.groups()
            # Loon 的 reject(404) 是「返回 404 响应」；Surge 的 reject 是「直接断连」。
            # 断连会让 App 判定网络异常并重试或走后备广告素材，所以统一回空 404。
            header_rw.append('%s data-type=text data="" status-code=%s' % (pat, code))
            continue
        print('WARN 未识别的 Rewrite：' + line, file=sys.stderr)
    return out


def convert_scripts(lines, names):
    out = []
    for line in lines:
        m = re.match(r'^http-response\s+(\S+)\s+script-path=(\S+?),\s*(.*)$', line)
        if not m:
            print('WARN 未识别的 Script：' + line, file=sys.stderr)
            continue
        pat, path, rest = m.groups()
        name = re.sub(r'\.js$', '', path.rsplit('/', 1)[-1])
        target = RAW_SELF + name + '.js'
        opts = []
        if re.search(r'requires[-_]body\s*=\s*(true|1)', rest):
            opts.append('requires-body=1')
            opts.append('max-size=-1')
        if re.search(r'binary[-_]body[-_]mode\s*=\s*(true|1)', rest) and name not in TEXT_SCRIPTS:
            opts.append('binary-body-mode=1')
        to = re.search(r'timeout\s*=\s*(\d+)', rest)
        opts.append('timeout=%s' % (to.group(1) if to else '10'))
        opts.append('engine=jsc')
        tag = re.search(r'tag=(\S+)', rest)
        # 参数逐行解析：同一脚本在不同 URL 上可以带不同参数
        am = re.search(r'argument=\[([^\]]*)\]', rest)
        arg = ''
        if am:
            keys = [x.strip('{} ') for x in am.group(1).split(',')]
            arg = '&'.join('%s={{{%s}}}' % (k, k) for k in keys if k in names)
        line_out = '%s = type=http-response,pattern=%s,%s,script-path=%s' % (
            tag.group(1) if tag else name, pat, ','.join(opts), target)
        if arg:
            line_out += ',argument="%s"' % arg
        out.append(line_out)
    return out


def main():
    plugin = get(PLUGIN, 500)
    os.makedirs(HERE, exist_ok=True)
    args = parse_args(plugin)
    names = [a[0] for a in args]
    sources = {}
    for name in SCRIPTS:
        sources[name] = get(BASE + name + '.js', 200)

    for name, js in sources.items():
        for old, new, _why in PATCHES.get(name, []):
            if js.count(old) != 1:
                sys.exit('%s 补丁失配：%s' % (name, old[:60]))
            js = js.replace(old, new)
        open(os.path.join(HERE, name + '.js'), 'w', encoding='utf-8').write(
            ARG_SHIM + js + ARG_HOOK)

    secs = sections(plugin)
    header_rw = []
    url_rw = convert_rewrite(secs.get('Rewrite', []), header_rw)
    scripts = convert_scripts(secs.get('Script', []), names)

    mitm = []
    for line in secs.get('Mitm', []):
        if '=' in line:
            mitm += [x.strip() for x in line.split('=', 1)[1].split(',') if x.strip()]
    # 点评首页/开屏的真实流量会走 meituan.net 系 CDN 与 QUIC；不拦 QUIC 就完全绕开 MITM
    for extra in ('*.dianping.com', '*.meituan.net', '*.meituan.com', 'appsec-mobile.meituan.com'):
        if extra not in mitm:
            mitm.append(extra)

    # 强制回退标准 HTTPS：QUIC 走 UDP，Surge 不解析也就无法改写
    quic_rules = []
    for suffix in ('dianping.com', 'meituan.com', 'meituan.net'):
        quic_rules.append(
            'AND,((DOMAIN-SUFFIX,%s,extended-matching),(PROTOCOL,QUIC)),REJECT' % suffix)

    decl = ','.join('%s:"%s"' % (n, d) for n, d, _t, _g, _s in args)
    adesc = ['- %s: ["false","true"] %s' % (tag, desc) if typ == 'switch'
             else '- %s: %s' % (tag, desc) for _n, _d, typ, tag, desc in args]

    mod = [
        '#!name=大众点评去广告',
        '#!desc=移除开屏广告，精简首页/我的页/搜索页，去掉搜索框填充词，支持自定义首页频道。'
        '含 QUIC 阻断（否则点评会绕开 MITM 直取广告素材）。'
        '移植自 @SummerSun @杏九 的 Loon 插件 xingjiu29/Dianping，跟随上游自动更新。',
        '#!author=@SummerSun @杏九 / Minis',
        '#!category=Minis',
        '#!system=ios',
        '#!version=' + version(),
        '#!arguments=' + decl,
        '#!arguments-desc=' + '\\n'.join(adesc),
    ]
    if quic_rules:
        mod += ['', '[Rule]'] + quic_rules
    if url_rw:
        mod += ['', '[URL Rewrite]'] + url_rw
    if header_rw:
        mod += ['', '[Map Local]'] + header_rw
    if scripts:
        mod += ['', '[Script]'] + scripts
    if mitm:
        mod += ['', '[MITM]', 'hostname = %APPEND% ' + ', '.join(mitm)]
    open(os.path.join(os.path.dirname(HERE), 'dianping.sgmodule'), 'w', encoding='utf-8').write(
        '\n'.join(mod) + '\n')

    lock = {'plugin': hashlib.sha256(plugin.encode()).hexdigest()[:16]}
    for k, v in sources.items():
        lock[k] = hashlib.sha256(v.encode()).hexdigest()[:16]
    open(os.path.join(HERE, 'upstream.lock.json'), 'w').write(
        json.dumps(lock, ensure_ascii=False, indent=1) + '\n')
    print('OK args=%d urlrw=%d scripts=%d mitm=%d' % (len(args), len(url_rw), len(scripts), len(mitm)))


if __name__ == '__main__':
    main()
