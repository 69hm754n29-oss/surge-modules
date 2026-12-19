#!/usr/bin/env python3
"""从上游自动生成「哔哩哔哩 · 增强 + 皮肤」合并模块。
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
    # 只保留 ClydeTime 皮肤上游；增强/去广告/tab/评论/CDN 为本地脚本。
    'clyde': f'{RAW}/ClydeTime/BiliBili/main/js/BiliBili.Modified.response.js',
}

# 你的参数（安装后无需重填；Surge 参数表里仍可改）
MY_ARGS = [
    ('首页标签', '推荐|热门'), ('底部导航', '177|181'), ('动态最常访问', 'auto'), ('创作中心', '0'),
    ('过滤置顶评论广告', '1'), ('优化评论区加载', 'bilibili.protobuf.request'),
    ('屏蔽P2P', 'DEST-PORT'), ('日志等级', '4'), ('自定义装扮', ''),
]
MY_ARG = '首页标签={{{首页标签}}}&底部导航={{{底部导航}}}&创作中心={{{创作中心}}}&日志等级={{{日志等级}}}&自定义装扮={{{自定义装扮}}}'
MY_SCRIPTS = [
    'bili-merge-json = type=http-response,pattern=^https?:\\/\\/(?:app\\.bilibili\\.com\\/x\\/(?:resource\\/show\\/tab\\/v2|v2\\/(?:account\\/(?:mine(?:\\/ipad)?|myinfo)|space))|api\\.bilibili\\.com\\/x\\/vip\\/(?:web\\/vip_center\\/combine|price\\/panel\\/lexi|top_panel_info))(?:\\?|$),requires-body=1,max-size=-1,timeout=20,engine=webview,script-path=' + MY + '/bilibili.allinone.js,argument="' + MY_ARG + '"',
    'bili-skin = type=http-response,pattern=^https?:\\/\\/app\\.bilibili\\.com\\/x\\/resource\\/show\\/skin(?:\\?|$),requires-body=1,max-size=-1,timeout=20,engine=webview,script-path=' + MY + '/bilibili.skin.js,argument="' + MY_ARG + '"',
]
DROP_UPSTREAM_SCRIPTS = {'bilibili.skin'}  # 皮肤改用 ClydeTime，由 bili-skin 负责

# 空降助手已从本模块移除；保留上游的 protobuf 请求/响应脚本用于评论区净化和 CDN 优化。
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
        out.append(line)
    return '\n'.join(out)

def js_literal(obj):
    s = json.dumps(obj, ensure_ascii=False)
    return s.replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')


def main():
    clyde = get(SRC['clyde'])
    if len(clyde) < 5000:
        sys.exit('上游 clyde 内容异常')
    stamp = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d')
    build = f'{stamp}.local'
    for tpl, out, sources in (('template_allinone.js', 'bilibili.allinone.js', {}), ('template_skin.js', 'bilibili.skin.js', {'clyde': clyde})):
        t = open(os.path.join(HERE, tpl), encoding='utf-8').read()
        t = t.replace('/*__BILI_SOURCES__*/', js_literal(sources)).replace('/*__BILI_BUILD__*/', build)
        open(os.path.join(HERE, out), 'w', encoding='utf-8').write(t)
    # module: 本地增强 + ClydeTime 皮肤 + 本地 protobuf 评论/CDN；不引用 kokoryh 上游
    lines = [
        '#!name=哔哩哔哩 · 增强 + 皮肤（自动更新）',
        '#!desc=本地增强/去广告/首页标签与底栏/我的页精简，ClydeTime 皮肤，评论净化与 CDN 优化。',
        '#!author=Minis / ClydeTime',
        '#!category=Minis',
        '#!system=ios',
        f'#!version={build}',
        '#!arguments=首页标签:"推荐|热门",底部导航:"177|181",动态最常访问:"auto",创作中心:"0",过滤置顶评论广告:"1",优化评论区加载:"bilibili.protobuf.request",屏蔽P2P:"DEST-PORT",日志等级:"4",自定义装扮:"",屏蔽热搜:"^",优化CDN:"bilibili.cdn",自定义CDN:"upos-sz-mirrorcos.bilivideo.com"',
        '#!arguments-desc=首页标签/底部导航：用 | 分隔，可填名字或 id，例如 推荐|热门、177|181；留空保留服务器原样。\\n自定义装扮：装扮套装 id 或名字，留空用默认皮肤。\\n日志等级：1 DEBUG / 2 INFO / 3 WARN / 4 ERROR / 5 OFF。',
        '',
        '[Rule]',
        'DOMAIN,dns.google,REJECT,pre-matching,extended-matching',
        'DOMAIN,api.biliapi.com,REJECT,pre-matching,extended-matching',
        'DOMAIN,app.biliapi.com,REJECT,pre-matching,extended-matching',
        'DOMAIN,api.biliapi.net,REJECT,pre-matching,extended-matching',
        'DOMAIN,app.biliapi.net,REJECT,pre-matching,extended-matching',
        'AND,((DOMAIN-SUFFIX,chat.bilibili.com), (OR,((DOMAIN-KEYWORD,stun), (DOMAIN-KEYWORD,tracker), (DOMAIN-KEYWORD,p2p)))),REJECT,pre-matching',
        '{{{屏蔽P2P}}},4480,REJECT-NO-DROP,pre-matching',
        '{{{屏蔽P2P}}},4483,REJECT-NO-DROP,pre-matching',
        '{{{屏蔽P2P}}},9102,REJECT-NO-DROP,pre-matching',
        '',
        '[Map Local]',
        '^https:\\/\\/app\\.bilibili\\.com\\/x\\/v2\\/splash\\/list\\? header="content-type: application/json" data-type=text data="{"code":0,"message":"OK","ttl":1,"data":{"max_time":0,"min_interval":31536000,"pull_interval":31536000,"keep_ids":[],"show":[],"list":[{}],"splash_request_id":""}}"',
        '{{{屏蔽热搜}}}https:\\/\\/app\\.bilibili\\.com\\/x\\/v2\\/search\\/square\\? header="content-type: application/json" data-type=text data="{"code":-404,"message":"-404","ttl":1,"data":null}"',
        '^https:\\/\\/ap[ip]\\.bilibili\\.com\\/x\\/(?:resource\\/(?:top\\/activity|patch\\/tab(?:\\/v2)?)|vip\\/ads\\/materials)\\? header="content-type: application/json" data-type=text data="{"code":-404,"message":"-404","ttl":1,"data":null}"',
        '^https:\\/\\/api\\.bilibili\\.com\\/pgc\\/activity\\/deliver\\/material\\/receive\\? header="content-type: application/json" data-type=text data="{"code":0,"data":{"closeType":"close_win","container":[],"showTime":""},"message":"success"}"',
        '^https:\\/\\/api\\.live\\.bilibili\\.com\\/xlive\\/e-commerce-interface\\/v1\\/ecommerce-user\\/get_shopping_info\\? header="content-type: application/json" data-type=text data="{}"',
        '^https:\\/\\/line3-h5-mobile-api\\.biligame\\.com\\/game\\/live\\/large_card_material\\? header="content-type: application/json" data-type=text data="{"code":0,"message":"success"}"',
        '^https:\\/\\/grpc\\.biliapi\\.net\\/bilibili\\.app\\.interface\\.v1\\.Teenagers\\/ModeStatus$ header="content-type: application/grpc|grpc-status: 0" data-type=base64 data="AAAAABMKEQgCEgl0ZWVuYWdlcnMgAioA"',
        '^https:\\/\\/grpc\\.biliapi\\.net\\/bilibili\\.app\\.interface\\.v1\\.Search\\/DefaultWords$ header="content-type: application/grpc|grpc-status: 0" data-type=base64 data="AAAAACEaHeaQnOe0ouinhumikeOAgeeVquWJp+aIlnVw5Li7KAE="',
        '^https:\\/\\/grpc\\.biliapi\\.net\\/bilibili\\.app\\.(?:view\\.v1\\.View\\/TFInfo|viewunite\\.v1\\.View\\/(?:PlayPause|ViewEndPage))$ header="content-type: application/grpc|grpc-status: 0" data-type=base64 data="AAAAAAA="',
        '',
        '[Body Rewrite]',
        'http-response-jq ^http:\\/\\/[^?]+\\/resolve\\?host=(?:ap[ip]\\.bilibili\\.com|grpc\\.biliapi\\.net|api\\.live\\.bilibili\\.com) \'.dns[]? |= (.ips = [] | .ttl = 86400)\'',
        'http-response-jq ^https:\\/\\/api\\.live\\.bilibili\\.com\\/xlive\\/open-interface\\/v2\\/tracker\\/conf\\? \'.data.domains = ["wss://tracker.chat.bilibili.com"]\'',
        'http-response-jq ^https:\\/\\/api\\.bilibili\\.com\\/x\\/pd-proxy\\/tracker\\? \'.data[][]? = "stun.chat.bilibili.com:3478"\'',
        'http-response-jq ^https:\\/\\/api\\.bilibili\\.com\\/pgc\\/view\\/v2\\/app\\/season\\? \'del(.data.payment)\'',
        'http-response-jq ^https:\\/\\/api\\.bilibili\\.com\\/(?:pgc\\/page\\/channel|ogv\\/page\\/v2\\/(?:bangumi|cinema))\\? \'.data.modules |= map(select(.type | IN("TIP", "TIP_V2") | not) | if .type == "BANNER" then .module_data.items |= map(select(.url | startswith("https://www.bilibili.com/blackboard/era/") | not)) else . end)\'',
        '',
        '[Script]',
        'bili-merge-json = type=http-response,pattern=^https?:\\/\\/(?:app\\.bilibili\\.com\\/x\\/(?:resource\\/show\\/tab\\/v2|v2\\/(?:account\\/(?:mine(?:\\/ipad)?|myinfo)|space|feed\\/index(?:\\/story)?|splash\\/(?:show|event\\/list2)))|api\\.live\\.bilibili\\.com\\/xlive\\/(?:app-interface\\/v2\\/index\\/feed|app-room\\/v1\\/index\\/getInfoBy(?:Room|User)))(?:\\?|$),requires-body=1,max-size=-1,timeout=20,engine=webview,script-path=https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/bilibili/bilibili.allinone.js,argument="首页标签={{{首页标签}}}&底部导航={{{底部导航}}}&创作中心={{{创作中心}}}&日志等级={{{日志等级}}}&自定义装扮={{{自定义装扮}}}"',
        'bili-skin = type=http-response,pattern=^https?:\\/\\/app\\.bilibili\\.com\\/x\\/(?:resource\\/show\\/skin|v2\\/space)(?:\\?|$),requires-body=1,max-size=-1,timeout=20,engine=webview,script-path=https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/bilibili/bilibili.skin.js,argument="首页标签={{{首页标签}}}&底部导航={{{底部导航}}}&创作中心={{{创作中心}}}&日志等级={{{日志等级}}}&自定义装扮={{{自定义装扮}}}"',
        '{{{优化评论区加载}}} = type=http-request,pattern=^https:\\/\\/grpc\\.biliapi\\.net\\/bilibili\\.(?:app\\.viewunite\\.v1\\.View\\/View|main\\.community\\.reply\\.v1\\.Reply\\/MainList|community\\.service\\.dm\\.v1\\.DM\\/DmSegMobile)$,argument="{"purifyComment":{{{过滤置顶评论广告}}},"optimizeCdn":"{{{优化CDN}}}","cdnHost":"{{{自定义CDN}}}","logLevel":"{{{日志等级}}}"}",requires-body=1,binary-body-mode=1,max-size=-1,engine=webview,timeout=10,script-path=https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/bilibili/bilibili.protobuf.request.js',
        'bilibili.protobuf = type=http-response,pattern=^https:\\/\\/(?:grpc\\.biliapi\\.net|app\\.bilibili\\.com)\\/bilibili\\.(?:app\\.(?:show\\.v1\\.Popular\\/Index|dynamic\\.v2\\.Dynamic\\/DynAll|view(?:unite)?\\.v1\\.View\\/(?:View|RelatesFeed|AIRelateAsync)|playurl\\.v1\\.PlayURL\\/PlayView|playerunite\\.v1\\.Player\\/PlayViewUnite)|polymer\\.app\\.search\\.v1\\.Search\\/SearchAll|community\\.service\\.dm\\.v1\\.DM\\/DmView|main\\.community\\.reply\\.v1\\.Reply\\/MainList|pgc\\.gateway\\.player\\.v2\\.PlayURL\\/PlayView)$,argument="{"displayUpList":"{{{动态最常访问}}}","purifyComment":{{{过滤置顶评论广告}}},"optimizeCdn":"{{{优化CDN}}}","cdnHost":"{{{自定义CDN}}}","logLevel":"{{{日志等级}}}"}",requires-body=1,binary-body-mode=1,max-size=-1,engine=webview,script-path=https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/bilibili/bilibili.protobuf.response.js',
        '{{{优化CDN}}} = type=http-response,pattern=^https:\\/\\/(?:grpc\\.biliapi\\.net|app\\.bilibili\\.com)\\/bilibili\\.app\\.(?:dynamic\\.v2\\.Dynamic\\/Dyn(?:AllPersonal|Video(?:Personal)?)|interface\\.v1\\.History\\/CursorV2)$,argument="{"cdnHost":"{{{自定义CDN}}}","logLevel":"{{{日志等级}}}"}",requires-body=1,binary-body-mode=1,max-size=-1,engine=webview,script-path=https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/bilibili/bilibili.protobuf.response.js',
        '',
        '[MITM]',
        'hostname = %APPEND% grpc.biliapi.net, app.bilibili.com, api.bilibili.com, api.live.bilibili.com, www.bilibili.com, line3-h5-mobile-api.biligame.com',
        'h2 = true',
        '',
    ]
    open(os.path.join(HERE, 'bilibili.sgmodule'), 'w', encoding='utf-8').write('\n'.join(lines))
    print('OK', build)

if __name__ == '__main__':
    main()
