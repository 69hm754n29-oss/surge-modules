#!/usr/bin/env python3
"""黄豆短剧 VIP 解锁（跟随上游）→ 增加「额外域名」参数的自用版模块（v7：默认值改为占位哨兵 hd-extra.invalid，避免空参数在 hostname 行尾留下悬空逗号/未替换占位符）。

上游：https://huangdouduanju.pages.dev/modules/huangdou.sgmodule
做法：上游的两条脚本行原封不动，另加两条同脚本的「额外域名」规则，主机部分放开为任意主机。
1. #!arguments 末尾加「额外域名」（默认空），值是逗号分隔的域名，支持 *.example.com 通配。
   —— 只填一次，不用写正则：MITM 列表和脚本匹配都靠它。
2. [MITM] hostname 行尾加 , {{{额外域名}}}。
3. [Script] 新增两条规则（同一 script-path / argument）：
   黄豆短剧额外域名请求：path 同上游请求规则（drama/play 等 5 个），主机 ^https?:\\/\\/[^/]+
   黄豆短剧额外域名：path 用上游 huangdou.js 里实际处理的 41 个 /api/ 接口（构建时从 JS 提取），
   主机 ^https?:\\/\\/[^/]+ —— 比 /api/.+ 窄，避免误触发其它 App 的 /api/ 响应。
   上游域名规则保持原样，上游加域名/改路径都能跟随；额外域名命中这两条。
输出：huangdou.sgmodule + huangdou/upstream.lock.json
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from _common import get, write_lock

OUT = os.path.normpath(os.path.join(HERE, '..', 'huangdou.sgmodule'))
UP = 'https://huangdouduanju.pages.dev/modules/huangdou.sgmodule'
ARG = '额外域名'
DEFAULT = 'hd-extra.invalid'
PH = '{{{%s}}}' % ARG
DESC_ADD = ('；额外域名: 自己追加的短剧域名，英文逗号分隔，支持 *.example.com 通配（例：new1.cc, *.new2.top）；' +
            '默认 hd-extra.invalid 是占位符（.invalid 永不匹配真实域名），直接改成你的域名即可')


def handler_paths(js):
    """从上游 JS 提取它处理的所有 /api/ 路径（regex 字面量 \\/api\\/a\\/b 形式）。"""
    paths = set()
    for m in re.finditer(r'\\/api\\/((?:[A-Za-z0-9]+\\/)*[A-Za-z0-9_-]+)', js):
        p = m.group(1).replace('\\/', '/')
        if p.startswith('drama/hls/'):
            continue
        paths.add(p)
    return sorted(paths)


def extra_line(up_line, name, path_part):
    """把上游脚本行改成额外域名版本：换名字、换 pattern（主机任意，path 不变或收窄）。"""
    m = re.match(r'^(\S+)(\s*=\s*)type=(http-request|http-response),\s*pattern="([^"]+)"(.*)$', up_line.strip())
    if not m:
        raise SystemExit('上游脚本行格式变了：' + up_line[:120])
    _, _, typ, pat, rest = m.groups()
    start = pat.find('^https?:\\/\\/')
    i = pat.find(')\\/api\\/')
    if start < 0 or i < 0:
        raise SystemExit('上游 pattern 结构变了：' + pat[:120])
    suffix = pat[i + 1:]            # \/api\/...
    new_pat = '^https?:\\/\\/[^/]+' + path_part if path_part else ('^https?:\\/\\/[^/]+' + suffix)
    return '%s = type=%s, pattern="%s"%s' % (name, typ, new_pat, rest)


def main():
    up = get(UP, 500)
    lines = up.splitlines()
    js_url = ''
    for l in lines:
        m = re.search(r'script-path=(https?://\S+?)(?:,|\s|$)', l)
        if m:
            js_url = m.group(1).rstrip(',')
            break
    if not js_url:
        raise SystemExit('上游没有 script-path URL')
    js = get(js_url, 1000)
    paths = handler_paths(js)
    if len(paths) < 20:
        raise SystemExit('从 JS 提取的接口路径太少：%d' % len(paths))
    alt = '|'.join(p.replace('/', '\\/') for p in paths)
    resp_path = '\\/api\\/(?:' + alt + ')(?:[\\/?#]|$)'

    out, section = [], ''
    added_arg = added_mitm = False
    req_line = resp_line = None
    for line in lines:
        s = line.strip()
        if s.startswith('#!arguments='):
            if not added_arg:
                line = line.rstrip() + ', ' + ARG + ':' + DEFAULT
                added_arg = True
            out.append(line); continue
        if s.startswith('#!arguments-desc='):
            out.append(line.rstrip() + DESC_ADD); continue
        m = re.match(r'^\[(.+)\]$', s)
        if m:
            section = m.group(1).strip().lower(); out.append(line); continue
        if section == 'script' and s and not s.startswith('#'):
            if 'type=http-request' in s and s.startswith('黄豆'):
                req_line = line
            elif 'type=http-response' in s and s.startswith('黄豆'):
                resp_line = line
            out.append(line); continue
        if section == 'mitm' and re.match(r'^hostname\s*=', s):
            if not added_mitm and PH not in line:
                line = line.rstrip() + ', ' + PH
                added_mitm = True
            out.append(line); continue
        out.append(line)

    if not (added_arg and added_mitm and req_line and resp_line):
        raise SystemExit('上游模块结构变了：arg=%s mitm=%s req=%s resp=%s' % (added_arg, added_mitm, bool(req_line), bool(resp_line)))

    # 额外域名两条规则插在 [Script] 最后一条黄豆脚本后面
    idx = out.index(resp_line) + 1
    out[idx:idx] = [
        extra_line(req_line, '黄豆短剧额外域名请求', None),          # path 同上游请求规则
        extra_line(resp_line, '黄豆短剧额外域名', resp_path),        # path 收窄到 JS 实际处理的接口
    ]
    text = '\n'.join(out) + '\n'
    # 自检：每条脚本的 pattern 必须是合法正则，且额外两条规则确实存在
    pats = [re.search(r'pattern="([^"]+)"', l).group(1) for l in out if l.startswith('黄豆')]
    for pat in pats:
        re.compile(pat)
    assert len(pats) == 4 and '黄豆短剧额外域名' in text and PH in text, '生成结果自检失败'
    open(OUT, 'w').write(text)
    print('OK', OUT, 'bytes', os.path.getsize(OUT), 'paths', len(paths),
          write_lock(os.path.join(HERE, 'upstream.lock.json'), {'module': up, 'js': js}))


if __name__ == '__main__':
    main()
