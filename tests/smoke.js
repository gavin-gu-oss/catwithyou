// 冒烟测试：用 jsdom 加载 src/index.html 和全部脚本，驱动养成逻辑，检查分层素材的换图和芝麻的动作。
// 运行：npm install && npm test（只是逻辑测试，不渲染画面；画面和陀螺仪仍需真机看）
const { JSDOM, VirtualConsole } = require("jsdom");
const path = require('path');
const dir = path.resolve(process.argv[2] || path.join(__dirname, '..', 'src'));
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push('jsdomError: ' + (e.stack || e.message)));
vc.on('error', e => errors.push('console.error: ' + e));
const sleep = ms => new Promise(r => setTimeout(r, ms));
let fails = 0;
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fails++; };
(async () => {
  const dom = await JSDOM.fromFile(path.join(dir, 'index.html'), {
    runScripts: 'dangerously', resources: 'usable', pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} });
      // 任意 Web Audio 节点 / 参数都接受的桩
      const any = () => new Proxy(function () {}, { get: (t, k) => k === 'then' ? undefined : (k === 'value' || k === 'currentTime' || k === 'sampleRate') ? 0 : k === 'state' ? 'running' : k === 'getChannelData' ? () => new Float32Array(10) : any(), apply: () => any(), set: () => true });
      w.AudioContext = w.webkitAudioContext = function () { return any(); };
      w.navigator.vibrate = () => true;
    }
  });
  const w = dom.window, d = w.document, $ = id => d.getElementById(id);
  await new Promise(r => w.addEventListener('load', r));
  await sleep(300);
  const CWY = w.CWY, S = () => CWY.store.s;
  const src = id => $(id).getAttribute('src');
  const click = el => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
  ok(CWY && CWY.cat && CWY.game, 'cat.js 和 game.js 都加载了');
  ok(src('img-cat') === 'assets/cat-sleep-1.webp' || /cat-sleep-\d/.test(src('img-cat')), '初始是睡觉帧: ' + src('img-cat'));
  ok($('sp-cat').style.getPropertyValue('--w') === '108.0', '睡觉帧宽 108（和原来的猫一样大）');
  ok(src('img-fountain') === 'assets/fountain.webp', '饮水机用 fountain.webp');

  // 状态换图
  S().water = 0.05; S().bowl.food = 0; S().grass.stage = 1; S().fur = 6.5; CWY.game.render();
  ok(src('img-fountain') === 'assets/fountain-empty.webp', '水快没了 → fountain-empty.webp');
  ok(src('img-bowl') === 'assets/bowl-empty-v2.webp', '碗空了 → bowl-empty-v2.webp');
  ok(src('img-grass') === 'assets/grass-1.webp', '猫草第 1 阶段 → grass-1.webp');
  ok(src('fur') === 'assets/furball-l.webp' && !$('fur').hidden, '毛球过半 → furball-l.webp 显示');
  S().fur = 0; CWY.game.render();
  ok($('fur').hidden, '没有毛球时隐藏');

  // 剪猫草 → grass-3 草茬，芝麻走过去吃
  S().grass.stage = 2; CWY.game.render();
  ok(src('img-grass') === 'assets/grass-2.webp', '茂盛 → grass-2.webp');
  click($('sp-grass'));
  ok(S().grass.stage === 0 && S().grass.cut === true, '剪完回到第 0 阶段并记下剪过');
  ok(src('img-grass') === 'assets/grass-3.webp', '剪过 → grass-3.webp 草茬');
  ok(CWY.cat.state.anim === 'stretch', '剪猫草后芝麻先伸懒腰: ' + CWY.cat.state.anim);
  await sleep(1500);
  ok(CWY.cat.state.anim === 'walk' && CWY.cat.state.x === 225, '然后走向猫草: ' + JSON.stringify(CWY.cat.state));
  ok($('sp-cat').style.transitionDuration !== '0ms', '走路有过渡时间 ' + $('sp-cat').style.transitionDuration);

  // 换粮会打断，改去食盆
  click($('sp-bowl'));
  ok(!$('sheet').hidden, '点食盆打开换粮选单');
  click(d.querySelector('.food[data-food="kibble"]'));
  ok(S().bowl.food === 1 && src('img-bowl') === 'assets/bowl-kibble.webp', '倒了猫粮，碗满了');
  await sleep(1500);
  let st = CWY.cat.state;
  ok(st.anim === 'walk' && st.x === 102 && st.flip === true, '走向食盆，往左走时镜像: ' + JSON.stringify(st));
  // 等走到并开始吃
  for (let i = 0; i < 40 && CWY.cat.state.anim !== 'eat'; i++) await sleep(100);
  ok(CWY.cat.state.anim === 'eat', '到了食盆开始吃');
  ok(/cat-eat-\d\.webp/.test(src('img-cat')), '吃饭帧: ' + src('img-cat'));
  // 吃完走回窝里睡
  for (let i = 0; i < 120 && CWY.cat.state.anim !== 'sleep'; i++) await sleep(100);
  st = CWY.cat.state;
  ok(st.anim === 'sleep' && st.x === 117 && st.y === 113, '吃完回到猫窝睡觉: ' + JSON.stringify(st));

  // 摸猫：Lv<3 睁眼，之后睡回去
  click($('sp-cat'));
  ok(CWY.cat.state.anim === 'awake' && $('sp-cat').classList.contains('awake'), '摸摸 → 睁眼');
  for (let i = 0; i < 60 && CWY.cat.state.anim !== 'sleep'; i++) await sleep(100);
  ok(CWY.cat.state.anim === 'sleep', '摸完睡回去');

  // 小帽跟着头
  S().hat = true; S().worn = true; CWY.game.render();
  ok(!$('hat').hidden && $('hat').style.left === '24%' && $('hat').style.top === '33%', '小帽在睡姿的头顶: ' + $('hat').style.left + ' ' + $('hat').style.top);
  CWY.cat.react(1000, 'sit');
  ok($('hat').style.left === '38%', '坐着时小帽跟到 38%: ' + $('hat').style.left);
  CWY.cat.sleep();

  // 梳毛时芝麻待在窝里
  S().needs.clean = 20;
  click($('sp-brush'));
  ok(d.body.classList.contains('brushing') && CWY.cat.state.anim === 'awake' && CWY.cat.state.x === 117, '梳毛模式，芝麻在窝里醒着');
  click($('brush-done'));
  ok(!d.body.classList.contains('brushing'), '结束梳毛');

  // 缺水时芝麻自己走到饮水机前坐着等，摸一下会回应再回窝
  for (let i = 0; i < 60 && CWY.cat.busy; i++) await sleep(100);
  S().water = 0; S().needs.thirst = 20; S().bowl.food = 1; CWY.game.render();
  ok(CWY.game.needCheck(true) === true && CWY.cat.waiting, '缺水 → 芝麻起身去饮水机');
  ok(/饮水机/.test($('hint-text').textContent), '轻语条说明原因: ' + $('hint-text').textContent);
  for (let i = 0; i < 60 && CWY.cat.state.anim !== 'sit'; i++) await sleep(100);
  st = CWY.cat.state;
  ok(st.anim === 'sit' && st.x === 74 && st.y === 156, '在饮水机前坐着: ' + JSON.stringify(st));
  ok(CWY.game.needCheck(true) === false, '已经在等了，不会重复触发');
  click($('sp-cat'));
  ok(CWY.cat.state.anim === 'awake' && CWY.cat.state.x === 74, '在饮水机前被摸，原地回应');
  for (let i = 0; i < 80 && CWY.cat.state.anim !== 'sleep'; i++) await sleep(100);
  st = CWY.cat.state;
  ok(st.anim === 'sleep' && st.x === 117, '回应完走回窝里睡: ' + JSON.stringify(st));
  // 缺粮同理；加满以后不再触发
  S().water = 1; S().needs.thirst = 90; S().bowl.food = 0; S().needs.hunger = 20;
  ok(CWY.game.needCheck(true) === true && CWY.cat.waiting, '缺粮 → 芝麻起身去食盆');
  click($('sp-bowl'));
  click(d.querySelector('.food[data-food="kibble"]'));
  ok(!CWY.cat.waiting && CWY.cat.busy, '倒上猫粮，芝麻从等待改成去吃');
  for (let i = 0; i < 40 && CWY.cat.state.anim !== 'eat'; i++) await sleep(100);
  ok(CWY.cat.state.anim === 'eat' && CWY.cat.state.x === 102, '改去食盆吃起来');
  CWY.cat.sleep();
  S().needs.hunger = 90;
  ok(CWY.game.needCheck(true) === false, '吃饱喝足时不会去等');

  // 照片墙 HTML 里的图都换成了 webp（猫）
  const html = w.document.documentElement.outerHTML;
  ok(!/cat\.svg|cat-awake\.svg|fountain\.svg|grass\.svg/.test(html), '页面里不再引用旧的占位猫 / 饮水机 / 猫草');
  // 第三批素材接入后，页面、样式和脚本里都不再有占位 SVG
  const fs = require('fs');
  const code = [html, fs.readFileSync(path.join(dir, 'style.css'), 'utf8')]
    .concat(fs.readdirSync(path.join(dir, 'js')).map(f => fs.readFileSync(path.join(dir, 'js', f), 'utf8'))).join('\n');
  ok(!/assets\/[\w-]+\.svg/.test(code), '全部换成正式素材，不再引用占位 SVG');

  ok(errors.length === 0, '没有脚本报错' + (errors.length ? ':\n' + errors.join('\n') : ''));
  console.log(fails ? `\n${fails} 项失败` : '\n全部通过');
  w.close();
  process.exit(fails ? 1 : 0);
})();
