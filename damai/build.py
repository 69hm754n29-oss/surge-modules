#!/usr/bin/env python3
"""大麦去广告（xingjiu29/Damai 的 Loon 插件）→ Surge 模块，跟随上游自动重建。

上游：Damai.plugin（Argument/Rule/Rewrite/Script/Mitm）、Damai.js
产物：damai/damai.js（兼容层 + 上游脚本）、damai.sgmodule、damai/upstream.lock.json
"""
import hashlib, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from _common import get, version


def sections(text):
    secs, cur = {}, None
    import re as _re
    for line in text.splitlines():
        st = line.strip()
        m = _re.match(r'^\[(.+)\]$', st)
        if m:
            cur = m.group(1); secs.setdefault(cur, []); continue
        if cur and st:
            secs[cur].append(line)
    return secs  # noqa: E402

BASE = 'https://raw.githubusercontent.com/xingjiu29/Damai/refs/heads/main/'
PLUGIN = BASE + 'Damai.plugin'
JS = BASE + 'Damai.js'


# 脚本补丁：(原文, 替换, 说明)，必须各命中一次
# 上游脚本本身就支持 Surge 的 "k=v&k2=v2" 字符串参数，且只用 $request/$response/$done，
# 三处 API 两端语义一致，因此不需要任何改动。模块固定传具名参数即可。
PATCHES = []


def parse_args(plugin):
    """[Argument] name = switch,true,tag=...,desc=..."""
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


def convert_rewrite(lines):
    """Loon: ^re header-replace HEADER VALUE / header-del H1 H2 ...  →  Surge [Header Rewrite]"""
    out = []
    for line in lines:
        m = re.match(r'^(\S+)\s+header-replace\s+(\S+)\s+(.*)$', line)
        if m:
            out.append('http-request %s header-replace %s %s' % m.groups())
            continue
        m = re.match(r'^(\S+)\s+header-del\s+(.+)$', line)
        if m:
            pat, fields = m.groups()
            for f in fields.split():
                out.append('http-request %s header-del %s' % (pat, f))
            continue
        print('WARN 未识别的 Rewrite 行：' + line, file=sys.stderr)
    return out


def convert_scripts(lines, arg_pass):
    out = []
    for line in lines:
        m = re.match(r'^http-response\s+(\S+)\s+script-path=(\S+?),\s*(.*)$', line)
        if not m:
            print('WARN 未识别的 Script 行：' + line, file=sys.stderr)
            continue
        pat, path, rest = m.groups()
        opts = []
        if re.search(r'requires[-_]body\s*=\s*(true|1)', rest):
            opts.append('requires-body=1')
            opts.append('max-size=-1')
        to = re.search(r'timeout\s*=\s*(\d+)', rest)
        opts.append('timeout=%s' % (to.group(1) if to else '10'))
        opts.append('engine=jsc')
        tag = re.search(r'tag=(\S+)', rest)
        name = 'damai.' + (tag.group(1) if tag else 'ad')
        out.append('%s = type=http-response,pattern=%s,%s,script-path=%s,script-update-interval=21600,argument="%s"'
                   % (name, pat, ','.join(opts), JS, arg_pass))
    return out


def main():
    plugin, js = get(PLUGIN, 500), get(JS, 500)
    os.makedirs(HERE, exist_ok=True)
    for old, new, _w in PATCHES:
        if js.count(old) != 1:
            sys.exit('补丁失配：' + old[:60])
        js = js.replace(old, new)


    args = parse_args(plugin)
    decl = ','.join('%s:"%s"' % (n, d) for n, d, _t, _g, _s in args)
    arg_pass = '&'.join('%s={{{%s}}}' % (a[0], a[0]) for a in args)
    adesc = []
    for n, d, typ, tag, desc in args:
        adesc.append('- %s: ["false","true"] %s' % (tag, desc) if typ == 'switch'
                     else '- %s: %s' % (tag, desc))

    secs = sections(plugin)
    rules = secs.get('Rule', [])
    header_rw = convert_rewrite(secs.get('Rewrite', []))
    scripts = convert_scripts(secs.get('Script', []), arg_pass)

    mitm = []
    for line in secs.get('Mitm', []):
        if '=' in line:
            mitm += [x.strip() for x in line.split('=', 1)[1].split(',') if x.strip()]

    mod = [
        '#!name=大麦去广告',
        '#!desc=移除开屏广告、弹窗广告、更新提示，精简首页/影院场馆/我的/搜索页，支持自定义首页。'
        '移植自杏九的 Loon 插件 xingjiu29/Damai，跟随上游自动更新。',
        '#!author=杏九 / Minis',
        '#!category=Minis',
        '#!system=ios',
        '#!version=' + version(),
    ]
    if args:
        mod += ['#!arguments=' + decl, '#!arguments-desc=' + '\\n'.join(adesc)]
    if rules:
        mod += ['', '[Rule]'] + rules
    if header_rw:
        mod += ['', '[Header Rewrite]'] + header_rw
    if scripts:
        mod += ['', '[Script]'] + scripts
    if mitm:
        mod += ['', '[MITM]', 'hostname = %APPEND% ' + ', '.join(mitm)]
    open(os.path.join(os.path.dirname(HERE), 'damai.sgmodule'), 'w', encoding='utf-8').write(
        '\n'.join(mod) + '\n')

    lock = {k: hashlib.sha256(v.encode()).hexdigest()[:16] for k, v in (('plugin', plugin), ('js', js))}
    open(os.path.join(HERE, 'upstream.lock.json'), 'w').write(
        json.dumps(lock, ensure_ascii=False, indent=1) + '\n')
    print('OK args=%d rules=%d hdr=%d scripts=%d mitm=%d'
          % (len(args), len(rules), len(header_rw), len(scripts), len(mitm)))


if __name__ == '__main__':
    main()
