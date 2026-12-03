"""各 build.py 共用的小工具。"""
import hashlib, json, os, re, time, urllib.error, urllib.request

# Actions 里由 workflow 传 GITHUB_TOKEN，本地跑可省略
TOKEN = os.environ.get('GITHUB_TOKEN') or os.environ.get('GH_TOKEN') or ''


def _headers(url):
    h = {'User-Agent': 'surge-modules-builder'}
    if url.startswith('https://api.github.com'):
        h['Accept'] = 'application/vnd.github+json'
        if TOKEN:
            h['Authorization'] = 'Bearer ' + TOKEN
    return h


def get(url, min_size=200, tries=3):
    """带重试的取文本；403/429（限流）与 5xx 会退避重试。"""
    data = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=_headers(url))
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read().decode('utf-8')
            break
        except urllib.error.HTTPError as e:
            retryable = e.code in (403, 429, 500, 502, 503, 504)
            if retryable and i + 1 < tries:
                time.sleep(5 * (i + 1))
                continue
            hint = ''
            if e.code == 403 and url.startswith('https://api.github.com') and not TOKEN:
                hint = '（未认证的 GitHub API 每 IP 每小时只有 60 次，请在 workflow 里传 GITHUB_TOKEN）'
            raise SystemExit(f'上游请求失败 HTTP {e.code}：{url}{hint}')
        except Exception as e:
            if i + 1 < tries:
                time.sleep(3 * (i + 1))
                continue
            raise SystemExit(f'上游请求失败：{e}：{url}')
    if data is None or len(data) < min_size:
        raise SystemExit(f'上游内容异常（{len(data or "")} 字节）：{url}')
    return data


def sections(text):
    secs, order, cur = {}, [], None
    for line in text.splitlines():
        s = line.strip()
        m = re.match(r'^\[(.+)\]$', s)
        if m:
            cur = m.group(1); secs.setdefault(cur, []); order.append(cur); continue
        if cur and s:
            secs[cur].append(line)
    return secs, order


def meta(text, key):
    m = re.search(rf'^#!{re.escape(key)}=(.*)$', text, re.M)
    return m.group(1).strip() if m else ''


def write_lock(path, urls_text: dict, extra=None):
    d = {k: hashlib.sha256(v.encode()).hexdigest()[:16] for k, v in urls_text.items()}
    d.update(extra or {})
    open(path, 'w').write(json.dumps(d, ensure_ascii=False, indent=1) + '\n')
    return d


def version():
    import datetime
    return f'{datetime.datetime.now(datetime.timezone.utc):%Y-%m-%d.%H%M}'
