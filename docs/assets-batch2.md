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
- `bowl-empty.webp`：第一批「已完成」里原有的那张（440×260）；`bowl-empty-v2.webp`：这批 Gemini 新出的空碗。二选一后删掉另一张。
- furball-m（260×208）、furball-l（320×256）、shelf-cans（480 宽）、letter（360 宽）以及除 sleep 外的猫动画画布尺寸，规格单没写，是按比例定的。
- 所有猫帧同一缩放比；同一组动画、同一物件的不同状态共用裁切框，替换不跳位。
