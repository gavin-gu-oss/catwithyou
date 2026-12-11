# Cat With You 咪伴

小红书小工具：陀螺仪 3D 微缩猫屋 + 场景直触养成。纯 HTML/CSS/JS，无构建、无依赖、完全离线。

## 运行
```bash
cd src && python3 -m http.server 8000   # 浏览器打开 http://localhost:8000
bash scripts/check-package.sh           # 按小工具规范自检并打包 dist/catwithyou.zip
python3 tools/gen_placeholder_assets.py # 重新生成占位 SVG 素材
```
真机陀螺仪需要 HTTPS。电脑上可用鼠标拖动转动小屋。

在线试玩（手机打开）：https://gavin-gu-oss.github.io/catwithyou/ ——合并到 `main` 后由 `.github/workflows/pages.yml` 自动发布到 `gh-pages`。

## 目录
| 路径 | 说明 |
|---|---|
| `src/index.html` `src/style.css` | 页面与样式 |
| `src/js/tilt.js` | 陀螺仪/拖拽输入、LERP 阻尼、iOS 权限、3D 小屋转动 |
| `src/js/store.js` | 养成数值、时间流逝、本地存档、等级与解锁、悄悄话 |
| `src/js/game.js` | 互动玩法：添水、换粮、梳毛、猫草、逗玩、纸箱、项圈、来信、打卡 |
| `src/js/photos.js` | 照片墙成长抓拍、悄悄话回信、分享明信片（canvas 生成）、存档码导出/恢复 |
| `src/js/fx.js` `src/js/audio.js` | 粒子特效；WebAudio 合成音效 + 震动 |
| `src/assets/` | 占位 SVG（替换规格见 `docs/asset-spec.md`） |
| `docs/` | 原型记录、素材规格 |

## 养成数值（第二阶段）
- 四项需求 0–100，按真实时间下降（饱腹 5/h、水分 6/h、毛发 2.5/h、心情 3/h；其他需求低时心情掉得更快），离线最多补算 48 小时
- 食盆和饮水机会被猫慢慢吃空、喝空；需要照料时物品才亮微光标签
- 亲密度：每个动作每天有次数上限，升级弹窗 + 解锁；梳毛攒满 10g 毛球解锁毛毡小帽（点项圈戴上）
- 猫草：每天浇一次水，浇两天长一阶（土盆 → 发芽 → 茂盛），茂盛后可剪
- 调试面板（顶部 ⚙）：时间快进 6 小时、重置存档、视差参数

## 照片墙与分享（第三阶段）
- 8 张成长抓拍按里程碑自动解锁（初到新家、第一顿饭、第一次梳毛、猫草丰收、Lv.2、摸头 10 次、毛毡小帽、连续打卡 3 天）
- 悄悄话按亲密度解锁，每封可选一句回话，芝麻会回应
- 点照片或信件生成 1080×1440 明信片，带完整存档码；换机后在照片墙底部输入存档码恢复（带校验位）
- 「发到小红书笔记」调用 `window.xhs.miniTool.postNote`（参数待按官方文档在真机确认）；不在小红书内时提示长按保存
