#!/bin/sh
# B 站使用版本化构建器：仅恢复 modular_vip_section 会员福利横幅。
set -e
cd "$(dirname "$0")"
echo '== bilibili (banner-v2)'; python3 bilibili/build_v2.py
node bilibili/test_banner_v2.js
for m in damai danmu didi tieba umetrip youtube xhs; do
  [ -f "$m/build.py" ] && { echo "== $m"; python3 "$m/build.py"; }
done
[ -f huangdou/build_v5.py ] && { echo "== huangdou"; python3 huangdou/build_v5.py; }
