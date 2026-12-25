#!/bin/sh
# B 站：保留会员福利横幅和可选点赞动画，每次重新构建后离线回归。
set -e
cd "$(dirname "$0")"
echo '== bilibili (like-v1)'; python3 bilibili/build_v2.py
node bilibili/test_banner_v2.js
node bilibili/test_like_v1.js
node bilibili/test_like_v1.js --no-cdn
node bilibili/test_like_v1.js --comment-play --no-cdn
node bilibili/test_comment_play.js
node bilibili/test_airborne.js
for m in damai danmu didi tieba umetrip youtube xhs; do
  [ -f "$m/build.py" ] && { echo "== $m"; python3 "$m/build.py"; }
done
[ -f huangdou/build_v7.py ] && { echo "== huangdou"; python3 huangdou/build_v7.py; }
