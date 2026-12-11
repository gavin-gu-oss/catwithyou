# Gemini 任务卡｜Cat With You 全部素材

**给 Gemini 的总指令：请按这张卡把下面 21 张图一次全部做完，逐张对照文末的交付清单自查，一张不漏，再一次性交付。中途不要单独交几张，也不要问问题；拿不准的地方按卡里写的默认做法处理。**

这是游戏《Cat With You》最后一批图。做完这 21 张，游戏里所有计划中的画面就齐了，不会再有下一批。

---

## 一、交付要求

- **放哪里**：全部放进 Google 云盘「catwithyou-素材 / 交付-全部素材」文件夹，不要放别处，不要建子文件夹。
- **文件名**：完全按下表的文件名，小写英文加连字符，例如 `cat-play-1.png`。不要加日期、版本号或中文。
- **格式**：
  - 透明底的图：PNG，带真正的透明通道（不是白底，也不是棋盘格画在图上）。
  - 不透明的图（夜晚左墙、图标、封面）：PNG 或 JPG 都可以。
- **分辨率**：长边至少 1500 px。不用裁到精确尺寸，裁边和压缩由我们这边做，但**主体四周要留一点空**，不要贴边、不要被裁掉。
- **一张图只画一样东西**：不要拼图、不要多个角度排在一张里、不要加文字和水印。
- **同一组动画的几帧**：先画第 1 帧，后面几帧都**以第 1 帧为底图做图生图**，只改动作那一部分。猫的位置、大小、角度、光线和画布大小保持不变，这样连起来播放才不会跳。

## 二、通用风格（每张提示词前面都先接这一段）

```
Style: cozy miniature diorama, soft painterly digital illustration, warm cream and honey-wood palette, soft warm daylight from an upper-left window, gentle ambient occlusion, clean edges, high detail, same art style as the reference images.
```

画猫的图，再多接这一段：

```
The cat is Zhima: a small calico kitten with a white chest, white muzzle and white paws, orange and black patches on the back and head, an orange-and-black striped tail, big round amber eyes, pink nose. Exactly the same cat, the same proportions and the same painting style as the reference images. Isometric 3/4 view from slightly above (camera about 30 degrees down). The cat's head is on the LEFT side of the image. Same cat size as in the reference image. Transparent background, only a faint soft contact shadow directly under the cat, no floor, no furniture, no props unless stated.
```

## 三、参考图在哪里

都在云盘「catwithyou-素材」里：

| 参考图 | 位置 | 用来对什么 |
|---|---|---|
| 02-芝麻角色基准.jpg | 参考图 / | 芝麻长什么样（花色、脸） |
| 01-效果图.png | 参考图 / | 整体氛围、房间配色 |
| cat-sleep-1.png | 新生成 / | 画风、猫的大小 |
| bowl-empty-v2.png、fountain.png | 新生成 / | 物件画风 |
| cat-sit.png | 参考图 / 第四批补充参考 / | 坐姿动作的底图 |
| cat-blink-1.png | 参考图 / 第四批补充参考 / | 趴着醒来的底图 |
| cat-eat-1.png | 参考图 / 第四批补充参考 / | 低头吃东西的底图 |
| box.png | 参考图 / 第四批补充参考 / | 纸箱的底图 |
| collar.png | 参考图 / 第四批补充参考 / | 项圈的底图 |
| wall-left.jpg | 新生成 / | 左墙（白天）的底图 |

**每张猫的图都至少喂：02-芝麻角色基准.jpg + cat-sleep-1.png + 表里写的那张底图。**

## 四、全部 21 张

### A. 芝麻的新动作（13 张，全部透明底）

| # | 文件名 | 用在游戏哪里 | 底图（图生图） |
|---|---|---|---|
| 1 | cat-play-1.png | 点猫抓柱：坐着抬头盯着晃动的小老鼠 | cat-sit.png |
| 2 | cat-play-2.png | 同上：抬起一只前爪 | cat-play-1.png |
| 3 | cat-play-3.png | 同上：前爪往左上方拍出去 | cat-play-1.png |
| 4 | cat-rub-1.png | 摸芝麻：把脑袋往你手心里拱 | cat-blink-1.png |
| 5 | cat-rub-2.png | 同上：脸颊侧过来蹭 | cat-rub-1.png |
| 6 | cat-belly.png | 摸芝麻：翻身露出肚皮 | 只喂参考图 |
| 7 | cat-yawn.png | 摸完要睡时：打哈欠 | cat-blink-1.png |
| 8 | cat-drink-1.png | 去饮水机喝水：舌头伸出来舔水 | cat-eat-1.png |
| 9 | cat-drink-2.png | 同上：舌头收回，头微微抬起 | cat-drink-1.png |
| 10 | cat-chew-1.png | 剪猫草后：叼着几根猫草嚼 | cat-sit.png |
| 11 | cat-chew-2.png | 同上：嘴巴动了一下，眯眼 | cat-chew-1.png |
| 12 | cat-groom-1.png | 闲着时：舔前爪 | cat-sit.png |
| 13 | cat-groom-2.png | 同上：用前爪抹脸 | cat-groom-1.png |

提示词（先接通用风格 + 画猫那段）：

**cat-play-1.png**
```
Zhima sits upright like in the cat-sit reference, same position and size, head tilted up toward the upper left, eyes wide and pupils big, ears pricked forward, watching a dangling toy that is NOT drawn. Front paws on the ground.
```
**cat-play-2.png**（以 cat-play-1 为底图）
```
Same image as the base, only change: Zhima lifts its right front paw to chest height, ready to swat, eyes still locked on the upper left. Everything else unchanged.
```
**cat-play-3.png**（以 cat-play-1 为底图）
```
Same image as the base, only change: Zhima stretches its right front paw high toward the upper left in a playful swat, toes spread, no visible claws, body leaning slightly forward. Everything else unchanged.
```
**cat-rub-1.png**（以 cat-blink-1 为底图）
```
Same lying pose and size as the base. Zhima pushes its head up and forward toward the upper left as if bumping into a hand that is NOT drawn, eyes closed happily, ears slightly back, a content smile.
```
**cat-rub-2.png**（以 cat-rub-1 为底图）
```
Same image as the base, only change: Zhima turns its head so its cheek faces forward, rubbing its cheek against the invisible hand, eyes closed, chin raised a little more. Everything else unchanged.
```
**cat-belly.png**
```
Zhima lies on its back, rolled slightly to one side, showing its soft white belly, front paws curled in the air, back legs relaxed, tail curled, eyes half closed, sleepy and trusting. Head on the left, about the same overall size as the cat-sleep reference.
```
**cat-yawn.png**（以 cat-blink-1 为底图）
```
Same lying pose and size as the base, only change: Zhima yawns with its mouth wide open, small pink tongue and tiny teeth visible, eyes squeezed shut, ears slightly back. Body unchanged.
```
**cat-drink-1.png**（以 cat-eat-1 为底图）
```
Same crouching pose, size and head position as the base. Zhima lowers its head toward the left as if lapping water from a fountain that is NOT drawn, a small pink tongue sticking out, eyes half closed. No bowl, no water, no fountain.
```
**cat-drink-2.png**（以 cat-drink-1 为底图）
```
Same image as the base, only change: tongue back inside the mouth and the head raised very slightly, a tiny water droplet on the chin. Everything else unchanged.
```
**cat-chew-1.png**（以 cat-sit 为底图）
```
Same sitting pose and size as the base. Zhima holds three or four fresh green wheatgrass blades sideways in its mouth and chews, head tilted a little, eyes happy. No pot, no other props.
```
**cat-chew-2.png**（以 cat-chew-1 为底图）
```
Same image as the base, only change: jaw moved mid-chew, the grass blades bent a little, eyes squinting with pleasure. Everything else unchanged.
```
**cat-groom-1.png**（以 cat-sit 为底图）
```
Same sitting pose and size as the base. Zhima raises its left front paw to its mouth and licks it, small pink tongue visible, eyes half closed.
```
**cat-groom-2.png**（以 cat-groom-1 为底图）
```
Same image as the base, only change: Zhima wipes the licked paw over its cheek and ear, head tilted, eyes closed. Everything else unchanged.
```

### B. 纸箱（3 张，透明底）

| # | 文件名 | 用在游戏哪里 | 底图 |
|---|---|---|---|
| 14 | box-cat-1.png | 点纸箱：洞里探出一对耳朵 | box.png |
| 15 | box-cat-2.png | 点纸箱：探出整个脑袋 | box.png |
| 16 | box-treasure.png | 亲密度 5 级：纸箱里的宝贝 | 只喂参考图 |

**box-cat-1.png**
```
The exact same cardboard box as the box reference: same shape, same angle, same cat-face-shaped hole, same size and position in the frame. Only change: the top of Zhima's head and its two calico ears peek out of the hole, eyes just visible above the edge, shy. Transparent background, faint contact shadow under the box.
```
**box-cat-2.png**
```
The exact same cardboard box as the box reference, same angle, size and position. Only change: Zhima's whole head pokes out of the cat-face-shaped hole, both front paws resting on the lower edge of the hole, curious big eyes looking at the viewer. Transparent background, faint contact shadow under the box.
```
**box-treasure.png**
```
A tiny still life of a cat's secret treasures, arranged together as one small group: a fluffy grey-and-orange ball of cat fur, a soft white feather, and a pink hair tie. Isometric 3/4 view from slightly above, transparent background, faint soft contact shadow, no box, no floor.
```

### C. 项圈换款（2 张，透明底）

| # | 文件名 | 用在游戏哪里 | 底图 |
|---|---|---|---|
| 17 | collar-2.png | 项圈第二款 | collar.png |
| 18 | collar-3.png | 项圈第三款 | collar.png |

**collar-2.png**
```
Same shape, angle, size and position as the collar reference, laid flat in a loose ring. Change the collar into a soft red leather collar with a shiny round gold bell and a small gold heart-shaped name tag. Transparent background, faint contact shadow.
```
**collar-3.png**
```
Same angle, size and position as the collar reference. Change it into a light-blue cotton bandana collar with a small white flower print, tied in a little triangle, with a small silver bell. Transparent background, faint contact shadow.
```

### D. 夜晚左墙（1 张，不透明）

| # | 文件名 | 用在游戏哪里 | 底图 |
|---|---|---|---|
| 19 | wall-left-night.png | 晚上（当地时间 19 点到 6 点）换掉白天的左墙 | 新生成 / wall-left.jpg |

**wall-left-night.png**
```
The exact same wall as the base image: same size and aspect ratio (16:9), same framing, same window in exactly the same position and size, same baseboard, same narrow strip of the side wall on the left. Only change the time of day to a calm night: through the window a deep blue night sky with a few small stars and a thin crescent moon behind dark leaf silhouettes; the wall is lit softly by warm indoor lamp light, a little dimmer and warmer than the daytime version; no sunlight patches. No furniture, no cat.
```

### E. 图标和封面（2 张，不透明）

| # | 文件名 | 用在哪里 | 画面比例 |
|---|---|---|---|
| 20 | icon.png | 小红书小工具图标 | 1:1 正方形 |
| 21 | cover.png | 小工具封面、分享笔记首图 | 3:4 竖版 |

**icon.png**
```
App icon, square 1:1. Close-up of Zhima's face peeking over the rim of a cream chunky-knit cat bed, sleepy happy eyes, on a soft warm cream background. Centered, simple, readable at small size, all important content inside the central 80% (corners will be rounded). No text, no border.
```
**cover.png**
```
Vertical 3:4 cover image. The cozy isometric miniature room from the effect reference (wooden floor, cream walls, window on the left wall, cork photo board on the right wall, knitted cat bed, water fountain, food bowl, scratching post, cardboard box, cat grass) with Zhima curled up asleep in the knitted bed, warm afternoon light. Keep the top 25% of the image as calm empty cream background for a title that will be added later. No text, no watermark.
```

---

## 五、交付清单（交付前逐项打勾）

**动作（透明底 PNG）**
- [ ] 1 cat-play-1.png
- [ ] 2 cat-play-2.png
- [ ] 3 cat-play-3.png
- [ ] 4 cat-rub-1.png
- [ ] 5 cat-rub-2.png
- [ ] 6 cat-belly.png
- [ ] 7 cat-yawn.png
- [ ] 8 cat-drink-1.png
- [ ] 9 cat-drink-2.png
- [ ] 10 cat-chew-1.png
- [ ] 11 cat-chew-2.png
- [ ] 12 cat-groom-1.png
- [ ] 13 cat-groom-2.png

**物件（透明底 PNG）**
- [ ] 14 box-cat-1.png
- [ ] 15 box-cat-2.png
- [ ] 16 box-treasure.png
- [ ] 17 collar-2.png
- [ ] 18 collar-3.png

**不透明**
- [ ] 19 wall-left-night.png（16:9，窗户位置和白天那张一样）
- [ ] 20 icon.png（1:1）
- [ ] 21 cover.png（3:4，上方 25% 留空）

**每张都再看一遍**
- [ ] 文件名和清单完全一致，一共 21 个文件
- [ ] 透明底的图真的是透明的，不是白底
- [ ] 芝麻的花色、脸和参考图是同一只猫，头朝左（图标、封面除外）
- [ ] 同一组动画的几帧，猫的位置和大小没变
- [ ] 没有文字、水印、边框，主体没被裁到

---

## 六、我们这边收到后做的事（Gemini 不用管）

- 全部裁边、统一缩放、压成 WebP，接进游戏，一次推到 main。
- 猫窝前沿遮挡层（让芝麻看着陷在窝里）不需要出图，我们用 bed.webp 直接切出来。
- 粒子（水滴、草叶、星星）、按钮和导航图标都是代码画的，不需要出图。
