# Cat With You 第二批素材 · 处理结果（2026-12-11）

来源：Drive「catwithyou-素材/新生成」里的 fountain.jpg、brush.jpg，加上 Drive 根目录临时文档「_tmp_cwy_batch_export_20261211」里的其余 38 张。
处理：透明底 WebP（sRGB，alpha 无损），四周留 4% 透明边，底边中点为落地点，保留淡接地阴影（黑色半透明层，换地板颜色也自然）。
同一物件的不同状态、同一组猫动画的各帧，共用同一个裁切框和缩放，替换时不会跳位。所有猫帧用同一缩放比（以 cat-sleep 860×540 为准）。
mouse：顶部中点 = 绳子挂点，上边不留边。

| 文件 | 输出尺寸 | 规格单尺寸 | 大小 |
|---|---|---|---|
| fountain.webp | 500×460 | 500×460 | 19 KB |
| fountain-empty.webp | 500×460 | 同 fountain | 17 KB |
| bowl-empty-v2.webp（本批新图） | 440×260 | 440×260 | 11 KB |
| brush.webp | 600×320 | 600×320 | 27 KB |
| brush-clean.webp | 600×320 | 同 brush | 25 KB |
| furball-m.webp | 260×208 | 规格单未定，自定 | 10 KB |
| furball-l.webp | 320×256 | 规格单未定，自定 | 13 KB |
| grass-0.webp | 300×430 | 300×430 | 13 KB |
| grass-1.webp | 300×430 | 300×430 | 14 KB |
| grass-2.webp | 300×430 | 300×430 | 32 KB |
| grass-3.webp | 300×430 | 300×430 | 21 KB |
| post.webp | 370×780 | 370×780 | 25 KB |
| mouse.webp | 120×280 | 120×280 | 5 KB |
| box.webp | 480×440 | 480×440 | 19 KB |
| collar.webp | 400×280 | 400×280 | 27 KB |
| shelf-cans.webp | 480×300 | 规格单未定，自定 | 20 KB |
| letter.webp | 360×270 | 规格单未定，自定 | 12 KB |
| cat-sleep-1.webp | 860×540 | 860×540 | 63 KB |
| cat-sleep-2.webp | 860×540 | 860×540 | 63 KB |
| cat-sleep-3.webp | 860×540 | 860×540 | 64 KB |
| cat-blink-1.webp | 802×592 | 规格单未定，自定 | 67 KB |
| cat-blink-2.webp | 802×592 | 规格单未定，自定 | 67 KB |
| cat-blink-3.webp | 802×592 | 规格单未定，自定 | 67 KB |
| cat-walk-1.webp | 644×590 | 规格单未定，自定 | 54 KB |
| cat-walk-2.webp | 644×590 | 规格单未定，自定 | 54 KB |
| cat-walk-3.webp | 644×590 | 规格单未定，自定 | 54 KB |
| cat-walk-4.webp | 644×590 | 规格单未定，自定 | 53 KB |
| cat-eat-1.webp | 786×470 | 规格单未定，自定 | 58 KB |
| cat-eat-2.webp | 786×470 | 规格单未定，自定 | 56 KB |
| cat-eat-3.webp | 786×470 | 规格单未定，自定 | 55 KB |
| cat-eat-4.webp | 786×470 | 规格单未定，自定 | 57 KB |
| cat-knead-1.webp | 702×600 | 规格单未定，自定 | 57 KB |
| cat-knead-2.webp | 702×600 | 规格单未定，自定 | 57 KB |
| cat-knead-3.webp | 702×600 | 规格单未定，自定 | 57 KB |
| cat-knead-4.webp | 702×600 | 规格单未定，自定 | 58 KB |
| cat-stretch-1.webp | 694×766 | 规格单未定，自定 | 61 KB |
| cat-stretch-2.webp | 694×766 | 规格单未定，自定 | 58 KB |
| cat-stretch-3.webp | 694×766 | 规格单未定，自定 | 57 KB |
| cat-stretch-4.webp | 694×766 | 规格单未定，自定 | 63 KB |
| cat-sit.webp | 508×628 | 规格单未定，自定 | 43 KB |
| **合计 40 张** | | | **1.62 MB** |

## 说明
- 文件直接放在 `src/assets/`，和占位 SVG 同名（扩展名 .webp）；代码还没改引用，接入时把 index.html / style.css / js 里的扩展名换成 .webp 即可。
- 空碗用 `bowl-empty-v2.webp`（这批新出的，2026-12-11 定）；第一批里旧的 bowl-empty 已删除。
- furball-m（260×208）、furball-l（320×256）、shelf-cans（480 宽）、letter（360 宽）以及除 sleep 外的猫动画画布尺寸，规格单没写，是按比例定的。
- 所有猫帧同一缩放比；同一组动画、同一物件的不同状态共用裁切框，替换不跳位。

## 接入游戏（batch2-layered-art 分支）
| 素材 | 用在哪里 |
|---|---|
| fountain / fountain-empty | 饮水机；水量低于 15% 换空的 |
| bowl-empty-v2 | 食盆吃空时；满盆的猫粮 / 罐头 / 冻干还是 SVG 占位（这批没有满盆图） |
| brush-clean + furball-m / furball-l | 托盘一直用干净的；梳下来的毛攒在托盘右上角，过半换大毛球，随毛量变大 |
| brush | 照片墙「第一次梳毛」 |
| grass-0 / 1 / 2 / 3 | 土盆 → 发芽 → 茂盛；剪过以后回到第 0 阶段时显示 grass-3（剪短的草茬） |
| post / mouse / box / collar | 直接替换；两只老鼠挂在剑麻柱顶盖两侧 |
| shelf-cans | 右墙置物架（原来画在 wall-right.svg 里的搁板去掉了） |
| letter | 亲密度 Lv.2「新的悄悄话」弹窗 |
| cat-* 全部 23 帧 | `src/js/cat.js` 逐帧动画：睡觉呼吸、偶尔睁眼、摸摸（Lv.3 起踩奶）、逗老鼠坐起来；添水 / 换粮 / 剪猫草时伸懒腰 → 走过去 → 低头吃喝 → 走回猫窝 → 坐一下 → 睡 |

猫帧都按 860 px = 地板 108 单位换算，换动作只改宽度，落地点不变；小帽按每组帧的头顶位置摆（`cat.js` 里的 `hat`）。
还在用 SVG 占位的：地板、两面墙、猫窝、满盆的三种食盆、小帽、爱心。
