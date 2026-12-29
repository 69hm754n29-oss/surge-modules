#!/bin/sh
# B 站：保留会员福利横幅和可选点赞动画，每次重新构建后离线回归。
# 每个模块独立构建：一个上游挂了（404/限流/格式变）只冻结它自己，
# 其余模块照常更新；失败模块改动的文件回滚到构建前，脚本最后以非零
# 退出，让 Actions 标红、盯梢能报出来，而不是整仓悄悄停更。
cd "$(dirname "$0")" || exit 1

FAILURES_FILE=${BUILD_FAILURES_FILE:-/tmp/build-failures.txt}
: > "$FAILURES_FILE"
failed=""

changed_files() {
  git diff --name-only 2>/dev/null
  git ls-files --others --exclude-standard 2>/dev/null
}

run_module() {
  name=$1
  shift
  echo "== $name"
  before=$(changed_files | sort -u)
  if "$@"; then
    return 0
  fi
  echo "!! $name 构建失败，回滚它改动的文件，继续其余模块"
  failed="$failed $name"
  echo "$name" >> "$FAILURES_FILE"
  after=$(changed_files | sort -u)
  # 只回滚这个模块新改动的文件，不动前面已成功模块的更新
  printf '%s\n' "$after" | while IFS= read -r f; do
    [ -n "$f" ] || continue
    case "
$before
" in
      *"
$f
"*) continue ;;
    esac
    if git ls-files --error-unmatch -- "$f" >/dev/null 2>&1; then
      git checkout -- "$f"
    else
      rm -f -- "$f"
    fi
  done
}

build_bilibili() {
  python3 bilibili/build_v2.py &&
    node bilibili/test_banner_v2.js &&
    node bilibili/test_like_v1.js &&
    node bilibili/test_like_v1.js --no-cdn &&
    node bilibili/test_airborne.js &&
    node bilibili/test_play_trial.js
}

run_module bilibili build_bilibili
for m in damai danmu didi tieba umetrip youtube xhs; do
  [ -f "$m/build.py" ] && run_module "$m" python3 "$m/build.py"
done
[ -f huangdou/build_v7.py ] && run_module huangdou python3 huangdou/build_v7.py

if [ -n "$failed" ]; then
  echo "构建失败模块:$failed（其余模块已照常构建）"
  exit 1
fi
echo "全部模块构建成功"
