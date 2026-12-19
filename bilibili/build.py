#!/usr/bin/env python3
"""Build the Bilibili module offline. Never embed external scripts in the local templates."""
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
CLYDE = 'https://raw.githubusercontent.com/ClydeTime/BiliBili/main/js/BiliBili.Modified.response.js'


def main():
    build = '2026-12-19.local.skinfix'
    for tpl, out in (('template_allinone.js', 'bilibili.allinone.js'), ('template_skin.js', 'bilibili.skin.js')):
        t = (HERE / tpl).read_text(encoding='utf-8').replace('/*__BILI_BUILD__*/', build)
        if any(x in t for x in ('BILI_SOURCES', 'new Function(', 'stage(', 'Sparkle/', 'DEFAULT_SKIN_DB')):
            raise ValueError('unexpected script embedding in ' + tpl)
        if tpl == 'template_skin.js' and 'runKK' in t:
            raise ValueError('skin script depends on ad filter')
        (HERE / out).write_text(t, encoding='utf-8')
    # After matching the full URL the remaining input is empty. Surge substitutes the
    # configured suit before compiling the pattern. Mutually exclusive guards select
    # either the BoxJS upstream URL or our custom skin, never a chain of handlers.
    lines = [
        '#!name=哔哩哔哩 · 增强 + 皮肤（自动更新）',
        '#!desc=本地增强/去广告/首页标签与底栏/我的页精简，ClydeTime 皮肤，评论净化与 CDN 优化。',
        '#!author=Minis / ClydeTime',
        '#!category=Minis',
        '#!system=ios',
        f'#!version={build}',
        '#!arguments=首页标签:"推荐|热门",底部导航:"177|181",动态最常访问:"auto",创作中心:"0",过滤置顶评论广告:"1",优化评论区加载:"bilibili.protobuf.request",屏蔽P2P:"DEST-PORT",日志等级:"4",自定义装扮:"",屏蔽热搜:"^",优化CDN:"bilibili.cdn",自定义CDN:"upos-sz-mirrorcos.bilivideo.com"',
        '#!arguments-desc=首页标签/底部导航：用 | 分隔，可填名字或 id，例如 推荐|热门、177|181；留空保留服务器原样。\\n自定义装扮：套装 ID 或名称；填写用自定义装扮，留空由 ClydeTime 原脚本读取 BoxJS。\\n日志等级：1 DEBUG / 2 INFO / 3 WARN / 4 ERROR / 5 OFF。',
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
        'bili-merge-json = type=http-response,pattern=^https?:\\/\\/(?:app\\.bilibili\\.com\\/x\\/(?:resource\\/show\\/tab\\/v2|v2\\/(?:account\\/(?:mine(?:\\/ipad)?|myinfo)|feed\\/index(?:\\/story)?|splash\\/(?:show|event\\/list2)))|api\\.live\\.bilibili\\.com\\/xlive\\/(?:app-interface\\/v2\\/index\\/feed|app-room\\/v1\\/index\\/getInfoBy(?:Room|User)))(?:\\?|$),requires-body=1,max-size=-1,timeout=20,engine=webview,script-path=https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/bilibili/bilibili.allinone.js,argument="首页标签={{{首页标签}}}&底部导航={{{底部导航}}}&创作中心={{{创作中心}}}&日志等级={{{日志等级}}}"',
        r'bili-skin-boxjs = type=http-response,pattern=^https?://app\.bilibili\.com/x/resource/show/skin(?:\?.*)?$(?=(?:{{{自定义装扮}}})$),requires-body=1,max-size=-1,timeout=20,engine=webview,script-path=' + CLYDE,
        r'bili-skin = type=http-response,pattern=^https?://app\.bilibili\.com/x/(?:resource/show/skin|v2/space)(?:\?.*)?$(?!(?:{{{自定义装扮}}})$),requires-body=1,max-size=-1,timeout=20,engine=webview,script-path=https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/bilibili/bilibili.skin.js,argument="自定义装扮={{{自定义装扮}}}"',
        '{{{优化评论区加载}}} = type=http-request,pattern=^https:\\/\\/grpc\\.biliapi\\.net\\/bilibili\\.(?:app\\.viewunite\\.v1\\.View\\/View|main\\.community\\.reply\\.v1\\.Reply\\/MainList|community\\.service\\.dm\\.v1\\.DM\\/DmSegMobile)$,argument="{"purifyComment":{{{过滤置顶评论广告}}},"optimizeCdn":"{{{优化CDN}}}","cdnHost":"{{{自定义CDN}}}","logLevel":"{{{日志等级}}}"}",requires-body=1,binary-body-mode=1,max-size=-1,engine=webview,timeout=10,script-path=https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/bilibili/bilibili.protobuf.request.js',
        'bilibili.protobuf = type=http-response,pattern=^https:\\/\\/(?:grpc\\.biliapi\\.net|app\\.bilibili\\.com)\\/bilibili\\.(?:app\\.(?:show\\.v1\\.Popular\\/Index|dynamic\\.v2\\.Dynamic\\/DynAll|view(?:unite)?\\.v1\\.View\\/(?:View|RelatesFeed|AIRelateAsync)|playurl\\.v1\\.PlayURL\\/PlayView|playerunite\\.v1\\.Player\\/PlayViewUnite)|polymer\\.app\\.search\\.v1\\.Search\\/SearchAll|community\\.service\\.dm\\.v1\\.DM\\/DmView|main\\.community\\.reply\\.v1\\.Reply\\/MainList|pgc\\.gateway\\.player\\.v2\\.PlayURL\\/PlayView)$,argument="{"displayUpList":"{{{动态最常访问}}}","purifyComment":{{{过滤置顶评论广告}}},"optimizeCdn":"{{{优化CDN}}}","cdnHost":"{{{自定义CDN}}}","logLevel":"{{{日志等级}}}"}",requires-body=1,binary-body-mode=1,max-size=-1,engine=webview,script-path=https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/bilibili/bilibili.protobuf.response.js',
        '{{{优化CDN}}} = type=http-response,pattern=^https:\\/\\/(?:grpc\\.biliapi\\.net|app\\.bilibili\\.com)\\/bilibili\\.app\\.(?:dynamic\\.v2\\.Dynamic\\/Dyn(?:AllPersonal|Video(?:Personal)?)|interface\\.v1\\.History\\/CursorV2)$,argument="{"cdnHost":"{{{自定义CDN}}}","logLevel":"{{{日志等级}}}"}",requires-body=1,binary-body-mode=1,max-size=-1,engine=webview,script-path=https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/bilibili/bilibili.protobuf.response.js',
        '',
        '[MITM]',
        'hostname = %APPEND% grpc.biliapi.net, app.bilibili.com, api.bilibili.com, api.live.bilibili.com, www.bilibili.com, line3-h5-mobile-api.biligame.com',
        'h2 = true',
        '',
    ]
    for token, expected in [('', 'bili-skin-boxjs'), ('211660301', 'bili-skin'), ('明前奶绿', 'bili-skin')]:
        rules = [(l.split(' =')[0], re.compile(l.split('pattern=', 1)[1].split(',requires-body=')[0].replace('{{{自定义装扮}}}', token))) for l in lines if l.startswith('bili-')]
        for query in ['', '?build=92400100']:
            matches = [name for name,rx in rules if rx.search('https://app.bilibili.com/x/resource/show/skin' + query)]
            if matches != [expected]:
                raise ValueError(f'conflicting skin handlers: {matches}')
    (HERE / 'bilibili.sgmodule').write_text('\n'.join(lines), encoding='utf-8')
    print('OK', build)

if __name__ == '__main__':
    main()
