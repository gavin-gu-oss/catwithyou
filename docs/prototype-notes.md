# Cat With You 陪伴版 · 3D 微缩小屋原型（MVP 第一阶段 v2）

按效果图重做：真 CSS 3D 等距小屋（地板 + 两面墙 + 玻璃罩），物件为始终面向镜头的 billboard。倾斜手机或拖动 = 转动小屋环顾。纯 HTML/CSS/JS，无构建、无依赖。

素材替换见 [asset-spec.md](asset-spec.md)，第二批素材的处理结果见 [assets-batch2.md](assets-batch2.md)。

## 运行
- 本地：在 `src/` 目录里 `python3 -m http.server 8000` 后用浏览器打开（电脑上可用鼠标拖动）
- 真机陀螺仪必须在 **HTTPS** 下（或 localhost），否则浏览器不发方向事件，会自动降级为拖拽
- 打包：`bash scripts/check-package.sh` → 自检规范（含引用素材是否存在、素材体积预算）并生成 `dist/catwithyou.zip`

## 交互
- 晃动手机：陀螺仪视差；双击屏幕：以当前姿势重新校准中心
- 手指拖动：任何模式下都可用；无陀螺仪/拒绝授权时为主输入
- 顶部 ⚙：调试面板（模式、原始角度、小屋角度、FPS；实时调最大倾角、转动幅度、阻尼、自动回中、XY 反向）
- 点物品标签 / 新来信 / 底部导航：第一阶段只弹提示

## 实现要点（app.js）
| 环节 | 做法 |
|---|---|
| 中性位 | 第一次读数为中心，相对它算倾角（用户怎么拿都从“正”开始） |
| 防抖 | 0.4° 死区 + 与帧率无关的 LERP（默认 0.10/帧） |
| 角度限幅 | 默认 ±18°，tanh 软限幅，边缘不“撞墙” |
| 自动回中 | 手机静止（角速度 < 4°/s）时中心缓慢跟随，换姿势后画面自己回正 |
| 屏幕方向 | 按 `screen.orientation.angle` 换算 beta/gamma |
| 权限 | 先直接监听；1 秒无数据且存在 `requestPermission`（iOS 13+）→ 弹引导卡片，在点击里申请；拒绝/无传感器 → 拖拽 + 提示 |
| 3D 输出 | 只更新 `#room` 上的 `--A`(俯仰，默认 60°) / `--B`(水平朝向，默认 45°)；物件用 `rotateZ(-B) rotateX(-A)` 抵消，永远正对镜头 |
| 转动幅度 | 左右 ±14°，俯仰 ±7.7°（调试面板可调） |
| 小细节 | 吊坠老鼠为阻尼弹簧摆；猫咪呼吸 + zzz；窗边浮尘；标签前移 90px 保证不被墙挡 |

## 小红书小工具约束（调研结果，2026-12）
- 运行在受限沙箱的纯 Web 页面；zip 根目录需有 `index.html`
- **禁止任何网络请求**（fetch / XHR / WebSocket），所有资源必须打进包里
- 禁止内联脚本；禁用 eval、Worker、WebAssembly、iframe、geolocation、clipboard
- zip < 5 MB，单个资源 < 2 MB
- 发布时可勾选权限（摄像头、麦克风、相册、本地存储等）；分享笔记走 `window.xhs.miniTool.postNote()`
- ⚠ **未查到**陀螺仪 / DeviceOrientation 在小工具容器内是否可用、是否需要单独勾权限。这正是第一阶段要在真机上验证的点；不可用时本 Demo 会自动降级为拖拽

来源：社区起步模板 [recohcity/xhs-minitool-starter](https://github.com/recohcity/xhs-minitool-starter)、[人人都是产品经理：小工具发布实践](https://www.woshipm.com/operate/6432615.html)、[博客园：笔记内嵌小工具限制](https://www.cnblogs.com/xiao-wang-blog/articles/23872212)。均非官方文档，以平台后台的官方校验为准。

## 物件坐标
地板是 250×250 的世界坐标，(0,0) 为墙角，(250,250) 为最前面的角。物件在 index.html 里用 `--x --y`（落地点）和 `--w`（宽度）摆放。
