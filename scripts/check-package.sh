#!/usr/bin/env bash
# 按小红书小工具规范自检 src/ 并打包到 dist/catwithyou.zip
# 规则：index.html 在根目录、无内联脚本/事件属性、无网络与禁用 API、无外部资源、单文件 < 2MB、zip < 5MB
# 另查：html/css/js 里引用的 assets/ 文件都存在；素材合计 < 4MB（第四批接入后从 3MB 放宽；zip 仍须 < 5MB）
set -euo pipefail
cd "$(dirname "$0")/../src"
fail=0
[ -f index.html ] && echo "✓ 根目录有 index.html" || { echo "✗ 根目录缺 index.html"; exit 1; }
grep -nP '<script(?![^>]*\bsrc=)' index.html && { echo "✗ 发现内联脚本"; fail=1; } || echo "✓ 无内联脚本"
grep -nE '\son[a-z]+=' index.html && { echo "✗ 发现内联事件属性"; fail=1; } || echo "✓ 无内联事件属性"
grep -rnE 'fetch\(|XMLHttpRequest|WebSocket|eval\(|new Function|Worker\(|WebAssembly|geolocation|navigator\.clipboard|<iframe' . && { echo "✗ 发现禁用 API"; fail=1; } || echo "✓ 无禁用 API"
grep -rnE '(src|href)="(https?:)?//' . && { echo "✗ 发现外部资源引用"; fail=1; } || echo "✓ 无外部资源"
big=$(find . -type f -size +2M); [ -n "$big" ] && { echo "✗ 超过 2MB 的文件: $big"; fail=1; } || echo "✓ 单文件均 < 2MB"

# 引用的素材必须存在（只认写全的路径，例如 'assets/cat-sleep-1.webp'；拼接出来的路径查不到，所以帧列表要写全）
refs=$(grep -rhoE "assets/[A-Za-z0-9._/-]+\.(svg|webp|png|jpe?g|gif|mp3|ogg|wav)" --include='*.html' --include='*.css' --include='*.js' . | sort -u)
missing=""
for r in $refs; do [ -f "$r" ] || missing="$missing $r"; done
[ -z "$missing" ] && echo "✓ 引用的素材都存在（$(echo "$refs" | grep -c . || true) 个）" || { echo "✗ 引用了不存在的素材:$missing"; fail=1; }

# 没被引用的素材只提示，不算失败（会被打进包里，占体积）
if [ -d assets ]; then
  unused=""
  for f in $(cd assets && ls); do echo "$refs" | grep -qx "assets/$f" || unused="$unused $f"; done
  [ -n "$unused" ] && echo "· 未被引用的素材 $(echo $unused | wc -w) 个:$unused"
  asum=$(find assets -type f -exec cat {} + | wc -c)
  [ "$asum" -lt 4194304 ] && echo "✓ 素材合计 $((asum/1024)) KB (< 4MB)" || echo "! 素材合计 $((asum/1024)) KB，超过 4MB 预算"
fi

[ $fail -eq 0 ] || exit 1
mkdir -p ../dist && rm -f ../dist/catwithyou.zip
zip -qr ../dist/catwithyou.zip . -x '.*'
size=$(stat -c%s ../dist/catwithyou.zip 2>/dev/null || stat -f%z ../dist/catwithyou.zip)
[ "$size" -lt 5242880 ] && echo "✓ dist/catwithyou.zip $((size/1024)) KB (< 5MB)" || { echo "✗ zip 超过 5MB"; exit 1; }
