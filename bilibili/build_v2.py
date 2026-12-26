#!/usr/bin/env python3
"""从上游自动生成「哔哩哔哩 · 综合增强」合并模块。
上游：
  kokoryh/Sparkle  release/surge/module/bilibili.sgmodule、dist/bilibili.json.js
  ClydeTime/BiliBili  js/BiliBili.Modified.response.js
产物（与本脚本同目录）：
  bilibili.sgmodule / bilibili.allinone.js / bilibili.skin.js / upstream.lock.json
"""
import json, os, re, sys, urllib.request, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = 'https://raw.githubusercontent.com'
MY = f'{RAW}/69hm754n29-oss/surge-modules/main/bilibili'
SRC = {
    'module': f'{RAW}/kokoryh/Sparkle/master/release/surge/module/bilibili.sgmodule',
    'kk': f'{RAW}/kokoryh/Sparkle/master/dist/bilibili.json.js',
    'clyde': f'{RAW}/ClydeTime/BiliBili/main/js/BiliBili.Modified.response.js',
}

# 你的参数（安装后无需重填；Surge 参数表里仍可改）
MY_ARGS = [
    ('首页标签', '推荐|热门'), ('底部导航', '177|181'), ('动态最常访问', 'auto'), ('创作中心', '0'),
    ('过滤置顶评论广告', '1'), ('优化评论区加载', 'bilibili.protobuf.request'),
    ('屏蔽P2P', 'DEST-PORT'), ('日志等级', '4'), ('自定义装扮', ''), ('加载动画', ''), ('进度条', ''), ('点赞特效', ''), ('空间头图', ''),
    # 空降助手已合并进 bilibili.protobuf 响应脚本（同一 URL 只执行第一个匹配脚本，
    # 独立 OPED 脚本会被增强脚本挡住）；参数由本模块自己声明并注入。
    ('空降助手', '1'), ('空降助手域名', 'bsb.prts.cc'), ('备用空降域名', 'bsb-mesh01.mumudada.xyz'),
    ('空降助手策略', 'DIRECT'), ('季编号', '33626'),
    # 会员画质试用：PlayViewUnite 请求侧给 VideoVod 的 field 11 置 1，服务端下发会员档试看流。
    ('画质试用', '1'),
]
MY_ARG = '首页标签={{{首页标签}}}&底部导航={{{底部导航}}}&创作中心={{{创作中心}}}&日志等级={{{日志等级}}}&自定义装扮={{{自定义装扮}}}&加载动画={{{加载动画}}}&进度条={{{进度条}}}&空间头图={{{空间头图}}}'
MY_SCRIPTS = [
    'bili-play-trial = type=http-request,pattern=^https:\\/\\/grpc\\.biliapi\\.net\\/bilibili\\.app\\.playerunite\\.v1\\.Player\\/PlayViewUnite(?:\\?.*)?$,requires-body=1,binary-body-mode=1,max-size=-1,engine=webview,timeout=10,script-path=' + MY + '/bili-play-trial.js,argument="画质试用={{{画质试用}}}"',
    'bili-merge-json = type=http-response,pattern=^https?:\\/\\/(?:app\\.bilibili\\.com\\/x\\/(?:resource\\/show\\/tab\\/v2|v2\\/(?:account\\/(?:mine(?:\\/ipad)?|myinfo)|space))|api\\.bilibili\\.com\\/x\\/vip\\/(?:web\\/vip_center\\/combine|price\\/panel\\/lexi|top_panel_info))(?:\\?|$),requires-body=1,max-size=-1,timeout=20,engine=webview,script-path=' + MY + '/bilibili.allinone.js,argument="' + MY_ARG + '"',
    'bili-skin = type=http-response,pattern=^https?:\\/\\/app\\.bilibili\\.com\\/x\\/resource\\/show\\/skin(?:\\?|$),requires-body=1,max-size=-1,timeout=20,engine=webview,script-path=' + MY + '/bilibili.skin.js?v=like1,argument="' + MY_ARG + '&点赞特效={{{点赞特效}}}"',
]
DROP_UPSTREAM_SCRIPTS = {'bilibili.skin'}  # 皮肤改用 ClydeTime，由 bili-skin 负责

# 上游自带的空降脚本行仍要移除（见 strip_airborne_*）：空降逻辑已合并进本仓库的
# bilibili.protobuf.response.js，由 bilibili.protobuf 同一个脚本处理 PlayViewUnite，
# 参数改由 MY_ARGS 声明、like_args 注入，避免双脚本同 URL 只执行第一个。
UPSTREAM_REQUEST_JS = f'{RAW}/kokoryh/Sparkle/refs/heads/master/dist/bilibili.protobuf.request.js'
UPSTREAM_RESPONSE_JS = f'{RAW}/kokoryh/Sparkle/refs/heads/master/dist/bilibili.protobuf.response.js'


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'surge-modules-builder'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode('utf-8')


def sections(text):
    meta, secs, cur = [], {}, None
    order = []
    for line in text.splitlines():
        s = line.strip()
        m = re.match(r'^\[(.+)\]$', s)
        if m:
            cur = m.group(1); secs.setdefault(cur, []); order.append(cur); continue
        if cur is None:
            meta.append(line)
        elif s:
            secs[cur].append(line)
    return meta, secs, order



def strip_airborne_lines(lines):
    """移除上游模块里的空降助手专用规则，保留并清理共享的 protobuf 规则。"""
    out = []
    for line in lines:
        stripped = line.lstrip()
        # 空降助手自己的命名脚本行是完整的空降功能，整行移除。
        if stripped.startswith('{{{空降助手}}} =') or stripped.startswith('{{{空降助手域名}}}') or stripped.startswith('{{{空降助手策略}}}'):
            continue
        # 共享的 protobuf 规则行删掉 bsb 参数后继续保留。
        line = line.replace(',"bsb":"{{{空降助手}}}"', '')
        line = line.replace(',空降助手:"bilibili.airborne"', '').replace(',空降助手域名:"bsb.prts.cc"', '').replace(',空降助手策略:"DIRECT"', '')
        line = line.replace('bsbHost:"{{{空降助手域名}}}"', '').replace('bsbPolicy:"{{{空降助手策略}}}"', '')
        # 弹幕/空降专用功能不保留：删除整行；共享行则清理其中的 dm 路由。
        if 'DmSegMobile' in line or 'DmView' in line or 'community.service.dm' in line:
            line = line.replace(r'|community\.service\.dm\.v1\.DM\/DmView', '').replace(r'|community\.service\.dm\.v1\.DM\/DmSegMobile', '')
            line = line.replace('|community.service.dm.v1.DM/DmView', '').replace('|community.service.dm.v1.DM/DmSegMobile', '')
            if 'DmSegMobile' in line or 'DmView' in line or 'community.service.dm' in line:
                continue
        if '空降助手' in line or 'bsbHost' in line or 'bsbPolicy' in line or 'bilibili.airborne' in line:
            continue
        out.append(line)
    return out

def strip_airborne_module_text(text):
    # 参数表与说明中移除空降助手相关条目，避免未声明占位符导致构建失败。
    text = text.replace('空降数据接入 BilibiliSponsorBlock/plugin（小电视空降助手），默认 bsb.prts.cc。', '')
    text = text.replace('\\n空降助手项目：https://github.com/BilibiliSponsorBlock/plugin；空降助手域名只填主机名，默认 bsb.prts.cc，备用 bsb.mugendaimewtype.com，勿填旧 bsbsb.top。仅查询 sponsor 广告片段，保留原客户端兼容逻辑，不会把浏览器插件注入 App。', '')
    # 参数表和上游说明中的空降条目按行/项过滤，兼容上游新增参数。
    out = []
    for line in text.splitlines():
        if line.startswith('#!arguments='):
            items = line[len('#!arguments='):].split(',')
            line = '#!arguments=' + ','.join(x for x in items if not any(k in x for k in ('空降助手', 'bsb.prts.cc', '空降助手策略')))
        elif line.startswith('#!arguments-desc='):
            line = line.replace('\\n空降助手: 默认开启，配置为"#"时关闭', '')
            line = line.replace('\\n空降助手策略: 默认直连，建议配置为代理策略', '')
            line = line.replace('\\n空降助手项目：https://github.com/BilibiliSponsorBlock/plugin；空降助手域名只填主机名，默认 bsb.prts.cc，备用 bsb.mugendaimewtype.com，勿填旧 bsbsb.top。仅查询 sponsor 广告片段，保留原客户端兼容逻辑，不会把浏览器插件注入 App。', '')
            # 不再保留任何弹幕相关参数说明
            line = '\\n'.join(x for x in line.split('\\n') if '弹幕' not in x and 'DmSeg' not in x and 'DmView' not in x)
        out.append(line)
    return '\n'.join(out)

def js_literal(obj):
    s = json.dumps(obj, ensure_ascii=False)
    return s.replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')


def main():
    up = {k: get(u) for k, u in SRC.items()}
    for k in ('kk', 'clyde'):
        if len(up[k]) < 5000:
            sys.exit(f'上游 {k} 内容异常（{len(up[k])} 字节），中止')
    # v2: keep the observed modular member-benefit banner; guard against upstream drift.
    kk_delete = ',r.modular_vip_section=void 0'
    if up['kk'].count(kk_delete) == 1:
        up['kk'] = up['kk'].replace(kk_delete, '')   # 删除时连同前面的逗号一起删，避免留下 ,, 导致整段脚本 SyntaxError
    elif up['kk'].count('r.modular_vip_section=void 0') != 0:
        sys.exit('上游会员区块清理语句变化，需人工检查')
    up['module'] = strip_airborne_module_text(up['module'])
    meta, secs, order = sections(up['module'])
    if 'Script' not in secs or 'MITM' not in secs:
        sys.exit('上游模块结构变化（缺少 [Script]/[MITM]），中止，需人工检查')
    # protobuf 请求/响应脚本已托管为本仓库版本（评论净化/CDN/点赞 + 合并的空降助手），
    # 不再覆盖为上游原文；上游若新增空降逻辑，本仓库文件保持不变。
    for sec in secs:
        secs[sec] = strip_airborne_lines(secs[sec])
        secs[sec] = [l.replace('View|ViewProgress|RelatesFeed|AIRelateAsync', 'View|RelatesFeed|AIRelateAsync') for l in secs[sec]]
        secs[sec] = [l.replace(UPSTREAM_REQUEST_JS, MY + '/bilibili.protobuf.request.js')
                      .replace(UPSTREAM_RESPONSE_JS, MY + '/bilibili.protobuf.response.js') for l in secs[sec]]

    # 与进度条/净化共用原有响应脚本，避免同 URL 上第二个脚本被 Surge 跳过。
    # 透传选项，防止改设/停用后在下次皮肤请求之前读到其他主题的缓存。
    # 优化评论区加载开启时，View 在 http-request 阶段直接响应，不进 http-response。
    # 构建时打包同一份无网络的动画处理逻辑，避免两个入口再次出现行为差异。
    request_file = os.path.join(HERE, 'bilibili.protobuf.request.js')
    with open(os.path.join(HERE, 'bilibili.protobuf.response.js'), encoding='utf-8') as fp:
        response_js = fp.read()
    with open(request_file, encoding='utf-8') as fp:
        request_js = fp.read()
    begin, end = '/* LIKE_SHARED_BEGIN */', '/* LIKE_SHARED_END */'
    if request_js.count(begin) != 1 or request_js.count(end) != 1:
        sys.exit('请求脚本缺少唯一的 LIKE_SHARED 标记')
    shared = response_js[response_js.index('function biliLikeWire('):response_js.index('async function biliLikeFrame(')]
    if 'function biliLikeCache(' not in shared or 'function biliDetailFrames(' not in shared:
        sys.exit('视频详情点赞处理函数不完整')
    generated = request_js.split(begin)[0] + begin + '\n' + shared.rstrip() + '\n  ' + end + request_js.split(end)[1]
    if generated != request_js:
        with open(request_file, 'w', encoding='utf-8') as fp:
            fp.write(generated)

    req_url = MY + '/bilibili.protobuf.request.js'
    pb_url = MY + '/bilibili.protobuf.response.js'
    def like_args(line):
        if req_url in line and 'type=http-request' in line:
            if 'argument="{' not in line:
                sys.exit('请求脚本参数格式变化，请检查点赞参数')
            return line.replace(req_url, req_url + '?v=like16', 1).replace('argument="{',
                'argument="{"likeEffect":"{{{点赞特效}}}","likeTheme":"{{{自定义装扮}}}",', 1)
        if pb_url not in line:
            return line
        if 'argument="{' not in line:
            sys.exit('上游 protobuf 参数格式已变，请检查点赞特效参数')
        # 所有动态列表放到同一条响应规则：关 CDN 不会顺便关掉点赞，历史记录仍服从 CDN 开关。
        dyn = r'dynamic\.v2\.Dynamic\/Dyn'
        if line.startswith('{{{优化CDN}}}'):
            part = dyn + r'(?:AllPersonal|Video(?:Personal)?)|'
            if part not in line:
                sys.exit('上游 CDN 动态匹配已改变，请检查是否重叠')
            return line.replace(part, '', 1).replace(pb_url, pb_url + '?v=like16', 1)
        if line.startswith('bilibili.protobuf ='):
            line = line.replace(dyn + 'All|', dyn + r'(?:All|Video)(?:Personal)?|', 1)
            old = r'view(?:unite)?\.v1\.View\/(?:View|RelatesFeed|AIRelateAsync)'
            if old in line and 'ArcRefresh' not in line:
                # 兼容预加载/连播返回的内层 ViewReply，严格限定在详情接口。
                views = (r'view(?:unite)?\.v1\.View\/View(?:\?[^\s]*)?'
                         r'|view(?:unite)?\.v1\.View\/(?:RelatesFeed|AIRelateAsync)'
                         r'|viewunite\.v1\.View\/(?:ArcRefresh|Story)(?:\?[^\s]*)?'
                         r'|view\.v1\.View\/FeedView(?:\?[^\s]*)?')
                line = line.replace(old, views, 1)
        line = line.replace(pb_url, pb_url + '?v=like16', 1).replace('argument="{',
            'argument="{"likeEffect":"{{{点赞特效}}}","likeTheme":"{{{自定义装扮}}}",'
            '"airborneEnabled":"{{{空降助手}}}","bsbHost":"{{{空降助手域名}}}","bsbBackupHost":"{{{备用空降域名}}}",'
            '"bsbPolicy":"{{{空降助手策略}}}","seasonId":"{{{季编号}}}",', 1)
        # 空降查询最长约 3.5 秒，给 PlayViewUnite 所在脚本留足超时（上游行通常无 timeout）。
        if 'timeout=' not in line:
            line += ',timeout=15'
        return line
    secs['Script'] = [like_args(line) for line in secs['Script']]

    # 上游新增参数自动并入
    up_args = re.search(r'^#!arguments=(.*)$', up['module'], re.M)
    names = [a for a, _ in MY_ARGS]
    args = list(MY_ARGS)
    if up_args:
        for item in up_args.group(1).split(','):
            n, _, v = item.partition(':')
            n = n.strip()
            if n and n not in names and not any(k in n or k in v for k in ('空降', 'bsb', 'airborne')):
                args.append((n, v.strip().strip('"'))); names.append(n)
    used = set(re.findall(r'\{\{\{(.+?)\}\}\}', '\n'.join(l for sec in secs.values() for l in sec) + MY_ARG))
    missing = used - set(names)
    if missing:
        sys.exit(f'占位符未声明：{missing}')

    stamp = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d')
    build = f'{stamp}.like-v16'

    # 脚本：填入上游源码
    srcs = js_literal({'kk': up['kk'], 'clyde': up['clyde']})
    for tpl, out in (('template_allinone_v2.js', 'bilibili.allinone.js'), ('template_skin.js', 'bilibili.skin.js')):
        t = open(os.path.join(HERE, tpl), encoding='utf-8').read()
        t = t.replace('/*__BILI_SOURCES__*/', srcs).replace('/*__BILI_BUILD__*/', build)
        open(os.path.join(HERE, out), 'w', encoding='utf-8').write(t)

    # 模块
    up_desc = re.search(r'^#!desc=(.*)$', up['module'], re.M)
    # 每项单独维护。Surge 的参数说明只能占一行，换行用字面量反斜杠+n。
    help_lines = [
        '【首页与评论】',
        '首页标签、底部导航：用 | 排序，如 推荐|热门 或 177|181。留空保持原样。',
        '动态最常访问：auto 仅直播时显示，show 始终显示，hide 隐藏。',
        '创作中心：1 显示，0 隐藏。',
        '过滤置顶评论广告：1 开启，0 关闭。',
        '',
        '【装扮】',
        '自定义装扮：填套装名或 ID、收藏集 ID 或 收藏集ID|主题名。留空沿用原配置，填 0 关闭。',
        '加载动画、进度条、点赞特效：填部件 ID 或套装名。点赞特效也可填「主题」跟随装扮。',
        '空间头图：填「主题」、卡名或图片地址。',
        '单项留空或填 0 不替换。更换特效后重启哔哩哔哩。',
        '',
        '【播放】',
        '空降助手：1 跳过已标记的赞助片段，0 关闭。',
        '画质试用：1 开启，0 关闭。蜂窝网络也会请求高清，注意流量。',
        '',
        '【高级设置 · 一般无需修改】',
        '屏蔽热搜、优化评论区加载、屏蔽P2P、优化CDN：填 # 关闭，恢复默认值开启。',
        '自定义CDN、空降助手域名：只填主机名。多个备用空降域名用英文逗号分隔。',
        '空降助手策略：默认直连。季编号：建议保留默认值。',
        '日志等级：1 调试，2 信息，3 警告，4 错误，5 关闭。',
    ]
    lines = [
        '#!name=哔哩哔哩 · 综合增强',
        '#!desc=净化首页和评论区，自定义导航与装扮，支持画质试用和跳过赞助片段。',
        '#!author=Minis / kokoryh / ClydeTime',
        '#!category=Minis',
        '#!system=ios',
        f'#!version={build}.1',  # 仅模块文案更新，脚本版本保持原样
        '#!arguments=' + ','.join(f'{n}:"{v}"' for n, v in args),
        '#!arguments-desc=' + r'\n'.join(help_lines),
        '',
    ]
    if any(len(line.splitlines()) > 1 for line in lines):
        sys.exit('模块头部不能含真实换行')
    for sec in order:
        body = list(secs[sec])
        if sec == 'Script':
            kept = []
            for l in body:
                name = l.split('=', 1)[0].strip()
                if name in DROP_UPSTREAM_SCRIPTS:
                    continue
                kept.append(l)
            body = MY_SCRIPTS + kept  # 自定义脚本在前：同一 URL 只执行第一个匹配
        if sec == 'MITM':
            body = list(body)
            if not any(l.strip().startswith('h2') for l in body):
                body.append('h2 = true')
        lines += [f'[{sec}]'] + body + ['']
    mod = '\n'.join(lines)
    open(os.path.join(HERE, 'bilibili.sgmodule'), 'w', encoding='utf-8').write(mod)

    lock = {k: __import__('hashlib').sha256(v.encode()).hexdigest()[:16] for k, v in up.items()}
    lock['upstream_desc'] = up_desc.group(1) if up_desc else ''
    open(os.path.join(HERE, 'upstream.lock.json'), 'w').write(json.dumps(lock, ensure_ascii=False, indent=1) + '\n')
    print('OK', build, lock)


if __name__ == '__main__':
    main()
