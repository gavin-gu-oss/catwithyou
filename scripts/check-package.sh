#!/usr/bin/env bash
# 按小红书小工具规范自检 src/ 并打包到 dist/catwithyou.zip
# 规则：index.html 在根目录、无内联脚本/事件属性、无网络与禁用 API、无外部资源、单文件 < 2MB、zip < 5MB
set -euo pipefail
cd "$(dirname "$0")/../src"
fail=0
grep -nP '<script(?![^>]*\bsrc=)' index.html && { echo "✗ 发现内联脚本"; fail=1; } || echo "✓ 无内联脚本"
grep -nE '\son[a-z]+=' index.html && { echo "✗ 发现内联事件属性"; fail=1; } || echo "✓ 无内联事件属性"
grep -rnE 'fetch\(|XMLHttpRequest|WebSocket|eval\(|new Function|Worker\(|WebAssembly|geolocation|navigator\.clipboard|<iframe' . && { echo "✗ 发现禁用 API"; fail=1; } || echo "✓ 无禁用 API"
grep -rnE '(src|href)="(https?:)?//' . && { echo "✗ 发现外部资源引用"; fail=1; } || echo "✓ 无外部资源"
big=$(find . -type f -size +2M); [ -n "$big" ] && { echo "✗ 超过 2MB 的文件: $big"; fail=1; } || echo "✓ 单文件均 < 2MB"
[ $fail -eq 0 ] || exit 1
mkdir -p ../dist && rm -f ../dist/catwithyou.zip
zip -qr ../dist/catwithyou.zip . -x '.*'
size=$(stat -c%s ../dist/catwithyou.zip 2>/dev/null || stat -f%z ../dist/catwithyou.zip)
[ "$size" -lt 5242880 ] && echo "✓ dist/catwithyou.zip $((size/1024)) KB (< 5MB)" || { echo "✗ zip 超过 5MB"; exit 1; }
