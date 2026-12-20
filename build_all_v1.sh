#!/bin/sh
# v1 history: retained original automatic build behavior.
# The active build entry is build_all.sh (uses bilibili/build_v2.py).
set -e
cd "$(dirname "$0")"
for m in bilibili damai danmu didi tieba umetrip youtube xhs; do
  [ -f "$m/build.py" ] && { echo "== $m"; python3 "$m/build.py"; }
done
