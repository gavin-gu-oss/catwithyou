# Cat With You 第三批素材 · 规格和出图提示词

这一批把房间里最后几样占位 SVG 换成和第二批同一风格的图：空房间（地板 + 两面墙）、猫窝、三种满盆、小帽、爱心。
做完以后房间里就没有占位图了。代码这边等图到了再接（换扩展名、调位置），规格按现在 PR #4 的房间写。

## 通用要求（和第二批一致）
- 格式：WebP，sRGB；物件图透明背景，四周留 4% 透明边；地板和墙不透明
- 风格：和 `cat-sleep-1.webp`、`bowl-empty-v2.webp`、`fountain.webp` 同一套。出图时把这几张当参考图一起喂进去，效果图（#3 里的 room.webp）也可以当整体氛围参考
- 光：左墙窗户进来的暖光，从左上方照过来
- 物件图：等距 3/4 俯视（水平 45°、俯角约 30°），只画物件本身 + 底下一小片淡淡的接地阴影；**底边中点 = 落地点**
- 体积预算：这一批合计 ≤ 600 KB（素材总预算 3 MB，现在用了约 1.9 MB）

## 文件清单

| 文件 | 尺寸 (px) | 大小上限 | 内容 | 替换的占位 |
|---|---|---|---|---|
| floor.webp | 1000×1000 | 180 KB | 木地板，正上方俯视的平铺贴图 | floor.svg |
| wall-left.webp | 1000×600 | 120 KB | 左墙正视图，带木窗 | wall-left.svg |
| wall-right.webp | 1000×600 | 120 KB | 右墙正视图，带软木板照片墙 | wall-right.svg |
| bed.webp | 1050×520 | 80 KB | 空的米白针织圆猫窝 | bed.svg |
| bowl-kibble.webp | 440×260 | 20 KB | 满盆猫粮 | bowl.svg |
| bowl-can.webp | 440×260 | 20 KB | 满盆主食罐头（肉泥） | bowl-can.svg |
| bowl-freeze.webp | 440×260 | 20 KB | 满盆冻干块 | bowl-freeze.svg |
| hat.webp | 240×176 | 15 KB | 粉色针织小毛线帽 | hat.svg |
| heart.webp | 96×88 | 5 KB | 小爱心 | heart.svg |

### 地板 floor.webp
- **正上方垂直俯视，没有透视**，代码会自己把它铺成斜着的地面
- 图的**左上角 = 两面墙相交的墙角**；左边缘挨着左墙（有窗那面），上边缘挨着右墙
- 浅蜂蜜色木地板，木条沿左右方向，接缝清晰但不粗
- 墙角附近稍暗；左边缘中段（大约从上往下 30%–75%）有一片从窗户斜照进来的暖光
- 不要画任何家具、猫或物件的影子，物件会单独摆上去
- 右下角是房间正前方的圆角，会被裁掉一点，那里别放重要细节

### 左墙 wall-left.webp
- 正视图，没有透视。**图的左边 = 墙角，右边 = 靠前**（我用渲染核对过，两面墙都是左边接墙角）
- 奶油色墙面，上浅下略深；靠左（墙角）一侧有一条淡淡的阴影
- 木窗：横向大约在 29%–75%，纵向大约在 7%–45%，窗外是逆光的绿树叶，带木窗台
- 墙底有一条细木踢脚线
- 下半部分会被饮水机挡住一些，别在那里画重要东西

### 右墙 wall-right.webp
- 正视图，没有透视。**图的左边 = 墙角，右边 = 靠前**
- 奶油色墙面，和左墙同一色调；靠左（墙角）一侧有淡阴影
- 软木板照片墙：横向大约在 56%–90%，纵向大约在 10%–64%，挂绳挂在钉子上，钉着 3 张拍立得（画芝麻的小照片，或者先留浅色画面也行）
- **不要画置物架**：罐头置物架是单独的物件（shelf-cans.webp），摆在横向约 37%、离地约一半高度的位置，那块墙面留空
- 墙底有一条细木踢脚线

### 猫窝 bed.webp
- 米白色粗针织圆形猫窝，空的，和效果图里那个一样：厚厚的一圈边，中间是软垫
- 等距 3/4 俯视，底边中点 = 落地点
- 芝麻会躺在里面：**软垫表面中心离图片底边大约 125 px**（芝麻的落地点画在这个高度），前沿别太高，不然会挡住猫

### 三种满盆 bowl-kibble / bowl-can / bowl-freeze
- **必须是 bowl-empty-v2.webp 那只碗**：同一个白色陶瓷碗、同一个爪印、同一个角度、同一个裁切框（440×260），只是碗里装满吃的。最稳的做法是拿 bowl-empty-v2.webp 做图生图，只改碗里面
- kibble：满满一碗棕色小颗粒猫粮
- can：主食罐头肉泥，粉棕色，表面有一点光泽和小块肉粒
- freeze：几块浅米色的冻干方块，堆得松一点
- 这三张同时用作换粮菜单里的图标

### 小帽 hat.webp
- 粉色针织毛线帽，顶上一个白色毛线球，帽檐有一圈白色小点花纹（和现在的占位一样）
- 端正地画，**不要歪**，代码会把它歪 12° 戴在芝麻头上
- 3/4 微俯视，和猫的角度一致；帽口中心在图高大约 80% 的位置
- 透明背景，不要阴影

### 爱心 heart.webp
- 珊瑚粉色的小爱心，带一点柔和的高光，像毛毡或软陶质感
- 透明背景，不要阴影；会被放大缩小飘起来，边缘要干净

## 出图提示词（英文，出图模型通常对英文更稳）

每张都先接这段通用风格，再接各自的内容：

```
Style: cozy miniature diorama, soft painterly digital illustration, warm cream and honey-wood palette, soft warm daylight from an upper-left window, gentle ambient occlusion, clean edges, high detail, same art style as the reference images (calico cat, white ceramic bowl, white water fountain).
```

**floor.webp**
```
Seamless-looking wooden floor texture viewed straight from above, orthographic top-down, no perspective. Light honey-colored oak planks running left to right with subtle grain and thin seams. Slightly darker in the top-left corner (where two walls meet). A soft warm patch of window light falling across the left edge, from about one third to three quarters down. No furniture, no objects, no shadows of objects. Square 1000x1000.
```

**wall-left.webp**
```
Flat front view of an interior wall, orthographic, no perspective, 1000x600. Soft cream plaster wall, slightly darker toward the bottom, a faint shadow along the left edge (room corner). A wooden window frame with four panes, positioned horizontally between 29% and 75% of the width and vertically between 7% and 45% of the height, with a small wooden sill; outside the window, backlit green tree leaves. A thin wooden baseboard along the bottom. Nothing else on the wall.
```

**wall-right.webp**
```
Flat front view of an interior wall, orthographic, no perspective, 1000x600. Soft cream plaster wall matching the other wall, a faint shadow along the left edge (room corner). A cork board hanging from a string on a small nail, placed horizontally between 56% and 90% of the width and vertically between 10% and 64% of the height, with three small polaroid photos of a calico cat pinned with colored pins. A thin wooden baseboard along the bottom. Leave the area around 30%–45% of the width empty (a shelf will be placed there separately). No shelf, no other objects.
```

**bed.webp**
```
An empty round cat bed made of thick off-white chunky knit, plump rim and a soft cushion inside, isometric 3/4 top-down view (45 degrees, about 30 degrees down), on a transparent background with only a soft faint contact shadow under it. Centered, bottom center of the image is where it touches the floor. The front rim stays low so a cat lying inside is clearly visible. 1050x520.
```

**bowl-kibble.webp / bowl-can.webp / bowl-freeze.webp**（拿 bowl-empty-v2.webp 做图生图）
```
Keep the exact same white ceramic cat bowl, paw print, angle, lighting, size and framing as the reference image. Only change the inside of the bowl: fill it with [A] . Transparent background, same faint contact shadow.
```
[A] 分别换成：
- kibble：`a full heap of small round brown dry cat kibble`
- can：`smooth pinkish-brown wet cat food pâté with a slight sheen and a few small meat chunks`
- freeze：`a loose pile of pale beige freeze-dried meat cubes`

**hat.webp**
```
A tiny pink knitted beanie for a cat, with a white pom-pom on top and a band of small white dots around the brim, upright and centered, slight 3/4 top-down view, soft knitted texture, transparent background, no shadow. 240x176.
```

**heart.webp**
```
A small coral-pink heart with a soft highlight, felt or soft clay texture, centered, transparent background, no shadow, clean edges. 96x88.
```

## 交付
和第二批一样，放进 Drive「catwithyou-素材/新生成」，或者告诉我放在哪儿。我来去背景、统一裁切框和缩放、压成 WebP，接进游戏并跑打包检查。墙要是左右画反了，我处理时镜像一下就行。

## 处理结果（2026-12-11 接入）

9 张都到齐，质量可用，已接进游戏，占位 SVG 和生成占位图的脚本一起删掉了。

| 文件 | 实际尺寸 | 大小 | 处理 |
|---|---|---|---|
| floor.webp | 1000×1000 | 66 KB | 2048 原图直接缩小；左上角是墙角 |
| wall-left.webp | 1000×600 | 24 KB | 原图 16:9，裁掉左边一窄条相邻墙面，再裁成 5:3；墙角在左 |
| wall-right.webp | 1000×600 | 34 KB | 同上；照片墙在右，左边留空给置物架 |
| bed.webp | 600×438 | 40 KB | 原图透明底，按内容裁边，底边贴地。窝比规格高一些（宽高比约 1.37，规格是 2），游戏里位置不用改 |
| bowl-kibble / can / freeze.webp | 440×260 | 22 / 18 / 16 KB | 原图和 bowl-empty-v2 的构图完全一致，直接等比缩小，碗的位置和大小对得上 |
| hat.webp | 240×259 | 15 KB | 带毛球的针织帽，比规格高；照片墙画帽子时改为按图片实际比例 |
| heart.webp | 192×166 | 5 KB | 裁边后缩小 |

合计约 240 KB；全部素材 2.1 MB，打包 2.0 MB。
