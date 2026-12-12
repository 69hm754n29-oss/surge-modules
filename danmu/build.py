#!/usr/bin/env python3
"""弹幕本地优先（buyikun/myown 的 Loon 插件）→ Surge 模块，跟随上游自动重建。

上游：Plugin/Loon/danmu.lpx（参数表/拦截路径/MitM）、Plugin/Loon/Danmu/danmu.js（脚本）
产物：danmu/danmu.surge.js（兼容层 + 打过补丁的脚本）、danmu.sgmodule、danmu/upstream.lock.json
"""
import hashlib, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from _common import get, version  # noqa: E402

BASE = 'https://raw.githubusercontent.com/buyikun/myown/main/Plugin/Loon/'
LPX = BASE + 'danmu.lpx'
JS = BASE + 'Danmu/danmu.js'
RAW_SELF = 'https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/danmu/'
SHIM = os.path.join(HERE, 'surge_shim.js')
OUTDIR = HERE

# 默认虚拟地址用 TEST-NET-1：永远没有真实服务器，又不受「本机回环不进隧道」限制。
DEFAULT_VIRT = 'https://danmu.192.0.2.1.sslip.io'

# 上游脚本补丁：(原文, 替换, 说明)。每条都必须恰好命中一次，否则构建中止。
PATCHES = [
    ('var args = (typeof $argument!== "undefined" && $argument) || {};',
     'var args = __surgeArg(typeof $argument!== "undefined" ? $argument : "");',
     'Surge 的 $argument 是字符串，交给兼容层解析'),
    ('if (_groups.length && _groups.indexOf(proxyPolicy) < 0)',
     'if (false && _groups.length && _groups.indexOf(proxyPolicy) < 0)',
     'Surge 没有 $config.getConfig，策略组校验由 Loon 专有 API 提供，跳过'),
]


def sections(text):
    secs, cur = {}, None
    for line in text.splitlines():
        s = line.strip()
        m = re.match(r'^\[(.+)\]$', s)
        if m:
            cur = m.group(1); secs.setdefault(cur, []); continue
        if cur and s:
            secs[cur].append(line)
    return secs


def parse_args(lpx):
    out = []
    for line in sections(lpx).get('Argument', []):
        m = re.match(r'^(\w+)\s*=\s*(\w+)\s*,\s*(.*)$', line)
        if not m:
            continue
        name, typ, rest = m.groups()
        dm = re.match(r'^("(?:[^"\\]|\\.)*"|\'[^\']*\'|true|false|\d+)', rest.strip())
        dflt = dm.group(1).strip('"\'') if dm else ''
        tag = re.search(r'tag=([^,]*)', rest)
        desc = re.search(r'desc=(.+?)(?:,tag=|$)', rest)
        out.append((name, dflt, typ, (tag.group(1) if tag else name).strip(),
                    (desc.group(1) if desc else '').strip()))
    return out


def patch(js, name):
    for old, new, _why in PATCHES:
        n = js.count(old)
        if n != 1:
            sys.exit('补丁失配（%s 处）：%s' % (n, old[:60]))
        js = js.replace(old, new)
    return js


def main():
    lpx, js = get(LPX, 1000), get(JS, 10000)
    os.makedirs(OUTDIR, exist_ok=True)
    js = patch(js, 'danmu.js')
    shim = open(SHIM, encoding='utf-8').read()
    bundle = shim + '\n' + js
    open(os.path.join(OUTDIR, 'danmu.surge.js'), 'w', encoding='utf-8').write(bundle)

    args = parse_args(lpx)
    decl, adesc = [], ['- 播放器弹幕源填 ' + DEFAULT_VIRT + '（与「虚拟地址」保持一致）。']
    for name, dflt, typ, tag, desc in args:
        if name == 'VirtBase':
            dflt = DEFAULT_VIRT
        decl.append('%s:"%s"' % (name, dflt))
        if typ == 'switch':
            adesc.append('- %s: ["false","true"] %s' % (tag, desc))
        elif typ == 'select':
            adesc.append('- %s: ["直连","代理","关闭"] %s' % (tag, desc))
        else:
            adesc.append('- %s: %s' % (tag, desc))
    arg_pass = '&'.join('%s={{{%s}}}' % (a[0], a[0]) for a in args)

    patterns = [m.group(1) for line in sections(lpx).get('Script', [])
                for m in [re.search(r'http-request\s+(\S+)\s+script-path', line)] if m]
    pattern = patterns[0]

    mitm = []
    for line in sections(lpx).get('Mitm', []):
        if '=' in line:
            mitm += [x.strip() for x in line.split('=', 1)[1].split(',') if x.strip()]
    if 'danmu.192.0.2.1.sslip.io' not in mitm:
        mitm.insert(0, 'danmu.192.0.2.1.sslip.io')

    mod = [
        '#!name=弹幕本地优先（Surge）',
        '#!desc=把 buyikun 的 Loon 插件「弹幕本地优先」搬到 Surge：播放器弹幕源指向虚拟域名，'
        'Surge 拦截后由脚本用手机网络直连爱优腾芒B 取弹幕，避开机房 IP 风控；本地没中时可回源自建 danmu_api。'
        '本模块由上游自动转换，每 6 小时跟随更新。',
        '#!author=buyikun / Minis',
        '#!category=Minis',
        '#!system=ios',
        '#!version=' + version(),
        '#!arguments=' + ','.join(decl),
        '#!arguments-desc=' + '\\n'.join(adesc),
        '',
        '[Script]',
        'danmu.local = type=http-request,pattern=' + pattern + ',requires-body=1,max-size=-1,'
        'timeout=60,engine=jsc,script-update-interval=21600,'
        'script-path=' + RAW_SELF + 'danmu.surge.js,argument="' + arg_pass + '"',
        '',
        '[Rule]',
        'DOMAIN,' + re.sub(r'^https?://', '', DEFAULT_VIRT).rstrip('/') + ',DIRECT',
        '',
        '[MITM]',
        'hostname = %APPEND% ' + ', '.join(mitm),
    ]
    open(os.path.join(os.path.dirname(HERE), 'danmu.sgmodule'), 'w', encoding='utf-8').write('\n'.join(mod) + '\n')

    lock = {k: hashlib.sha256(v.encode()).hexdigest()[:16] for k, v in (('lpx', lpx), ('js', js))}
    open(os.path.join(OUTDIR, 'upstream.lock.json'), 'w').write(
        json.dumps(lock, ensure_ascii=False, indent=1) + '\n')
    print('OK args=%d js=%dB bundle=%dB' % (len(args), len(js), len(bundle)))


if __name__ == '__main__':
    main()
