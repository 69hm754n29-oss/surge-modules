#!/usr/bin/env python3
"""Fetch the current upstream module and apply only the WebView safety patch."""
from pathlib import Path
import hashlib
import json
import re
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
UPSTREAM = 'https://raw.githubusercontent.com/Hey-sayiwanna/Surge-Modules/main/JDPure.sgmodule'
OUT = ROOT / 'jd-webview.sgmodule'
NAME = '京东去广告（自动跟随上游·WebView）'
PATCH_VERSION = 1


def patch(text):
    if not text.startswith('#!name=') or '[Script]' not in text or '[MITM]' not in text:
        raise ValueError('Upstream is not a valid JD Surge module')
    digest = hashlib.sha256(text.encode()).hexdigest()
    result = []
    script_section = False
    seen = set()
    for line in text.splitlines():
        if line.startswith('#!name='):
            line = '#!name=' + NAME
        elif line.startswith('#!desc='):
            line = '#!desc=每6小时检查完整上游模块；仅将京东脚本改为WebView，保留原规则/参数/脚本地址。' + line[len('#!desc='):]
        elif line.startswith('#!version='):
            line += '-webview%d.%s' % (PATCH_VERSION, digest[:10])
        if re.fullmatch(r'\[[^\]]+\]', line.strip()):
            script_section = line.strip() == '[Script]'
        if script_section and line.strip() and not line.lstrip().startswith(('#', '[')):
            m = re.match(r'\s*(JDPure-[^=\s]+)\s*=\s*(.*)', line)
            if not m:
                raise ValueError('New/unrecognized upstream Script entry; review before publishing')
            seen.add(m[1])
            # Replace the engine token only; preserve pattern, body limits and all switches.
            if re.search(r'(?:^|,)\s*engine\s*=', m[2]):
                line = re.sub(r'((?:^|,)\s*engine\s*=)\s*[^,\s]+', r'\1webview', line)
            else:
                line += ',engine=webview'
        result.append(line)
    if not {'JDPure-Core', 'JDPure-H5', 'JDPure-Settings'} <= seen:
        raise ValueError('Core/H5/Settings entry changed; retain last working artifact')
    output = '\n'.join(result) + '\n'
    # Preserve the set of upstream argument declarations and references exactly.
    assert re.findall(r'\{\{\{[^}]+\}\}\}', output) == re.findall(r'\{\{\{[^}]+\}\}\}', text)
    assert re.findall(r'(?m)^#!arguments=.*$', output) == re.findall(r'(?m)^#!arguments=.*$', text)
    return output, digest, sorted(seen)


def main():
    req = urllib.request.Request(UPSTREAM, headers={'User-Agent': 'JD-WebView-module-builder/1'})
    with urllib.request.urlopen(req, timeout=60) as resp:
        upstream = resp.read().decode('utf-8-sig')
    output, digest, names = patch(upstream)
    OUT.write_text(output, encoding='utf-8')
    lock = {'upstream_url': UPSTREAM, 'upstream_sha256': digest,
            'patch_version': PATCH_VERSION, 'script_names': names,
            'output_sha256': hashlib.sha256(output.encode()).hexdigest()}
    (ROOT / 'jd' / 'upstream.lock.json').write_text(json.dumps(lock, ensure_ascii=False, indent=2) + '\n')
    print('OK:', OUT.name, 'upstream=' + digest[:12], 'scripts=' + str(len(names)))


if __name__ == '__main__':
    main()
